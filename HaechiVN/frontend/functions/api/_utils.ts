export interface Env {
  DB: D1Database;
  SESSIONS: KVNamespace;
  MEDIA: R2Bucket;
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
  CLOVA_VOICE_CLIENT_ID?: string;
  CLOVA_VOICE_CLIENT_SECRET?: string;
  SITE_URL?: string;
  RESEND_API_KEY?: string;
  EMAIL_FROM?: string;
}

const SESSION_COOKIE = "__Host-haechivn_session";
const LEGACY_SESSION_COOKIE = "haechivn_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 30;

export interface UserRow {
  id: string;
  email: string;
  password_hash: string | null;
  name: string;
  avatar_url: string | null;
  bio?: string | null;
  profile_public?: number;
  translation_language?: "vi" | "en" | "ja";
  last_lesson_id?: string | null;
  last_lesson_title?: string | null;
  streak: number;
  longest_streak: number;
  xp: number;
  gems: number;
  level: number;
  active_badge: string | null;
  active_frame?: string | null;
  active_background?: string | null;
  role: "student" | "teacher" | "admin";
  is_vip?: number;
  last_checkin_date: string | null;
  created_at: string;
  email_verified?: number;
  session_epoch?: number;
}

/**
 * Only a qualified check-in counts toward the attendance streak. A short
 * study session can earn XP without satisfying the ten-card requirement.
 * All dates are evaluated in HaechiVN's Vietnam timezone (UTC+7).
 */
/** Mốc streak có huy hiệu trong /api/achievements (streak_<m>). */
export const STREAK_BADGE_MILESTONES = [7, 21, 30, 60, 90, 180, 365] as const;

/** Gửi thông báo "có huy hiệu để nhận" đúng một lần cho mỗi huy hiệu. */
export async function notifyAchievement(env: Env, userId: string, badgeId: string, title: string, body: string) {
  const link = `/achievements?claim=${badgeId}`;
  const seen = await env.DB.prepare(
    "SELECT 1 AS ok FROM notifications WHERE user_id = ? AND kind = 'achievement' AND link = ? LIMIT 1",
  ).bind(userId, link).first<{ ok: number }>();
  if (seen) return;
  await env.DB.prepare(
    "INSERT INTO notifications (id, user_id, kind, title, body, link) VALUES (?, ?, 'achievement', ?, ?, ?)",
  ).bind(`ntf_${crypto.randomUUID()}`, userId, title, body, link).run();
}

export async function refreshUserStreak(env: Env, userId: string): Promise<{ streak: number; longest_streak: number }> {
  const rows = await env.DB.prepare(
    "SELECT checkin_date AS day FROM checkins WHERE user_id = ? ORDER BY checkin_date DESC",
  ).bind(userId).all<{ day: string }>();

  const dates = [...new Set((rows.results || [])
    .map((row) => row.day)
    .filter((day) => /^\d{4}-\d{2}-\d{2}$/.test(day)))].sort();
  const dateSet = new Set(dates);
  const today = new Date(Date.now() + 7 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const shiftDate = (day: string, offset: number) => {
    const [year, month, date] = day.split("-").map(Number);
    return new Date(Date.UTC(year, month - 1, date + offset)).toISOString().slice(0, 10);
  };

  // The current streak remains active through the rest of today, or until
  // yesterday if the user has not studied yet today.
  let streak = 0;
  let cursor: string | null = dateSet.has(today) ? today : shiftDate(today, -1);
  if (cursor && !dateSet.has(cursor)) cursor = null;
  while (cursor && dateSet.has(cursor)) {
    streak += 1;
    cursor = shiftDate(cursor, -1);
  }

  let longest = 0;
  let run = 0;
  let previousOrdinal: number | null = null;
  for (const day of dates) {
    const ordinal = Date.parse(`${day}T00:00:00Z`);
    run = previousOrdinal !== null && ordinal - previousOrdinal === 86_400_000 ? run + 1 : 1;
    longest = Math.max(longest, run);
    previousOrdinal = ordinal;
  }

  const previousLongest = (await env.DB.prepare("SELECT longest_streak FROM users WHERE id = ?")
    .bind(userId).first<{ longest_streak: number | null }>())?.longest_streak || 0;

  await env.DB.prepare(
    "UPDATE users SET streak = ?, longest_streak = ? WHERE id = ?",
  ).bind(streak, longest, userId).run();

  // Vừa chạm mốc streak lần đầu -> mời vào Thông báo nhận huy hiệu.
  for (const milestone of STREAK_BADGE_MILESTONES) {
    if (previousLongest < milestone && longest >= milestone) {
      await notifyAchievement(
        env, userId, `streak_${milestone}`,
        `Chuỗi ${milestone} ngày: có huy hiệu mới`,
        `Bạn đã học ${milestone} ngày liên tiếp. Vào Thông báo để nhận huy hiệu streak_${milestone}.`,
      ).catch(() => undefined);
    }
  }
  const saved = await env.DB.prepare("SELECT streak, longest_streak FROM users WHERE id = ?")
    .bind(userId).first<{ streak: number; longest_streak: number }>();
  return { streak: saved?.streak ?? streak, longest_streak: saved?.longest_streak ?? longest };
}

/**
 * Ghi điểm danh ngay trên server khi đã có đủ 10 thẻ khác nhau trong ngày,
 * không phải chờ client mở app hay bấm nút. Gọi sau mỗi lần lưu thẻ.
 */
export async function autoCheckinIfEligible(env: Env, user: UserRow): Promise<void> {
  const today = new Date(Date.now() + 7 * 60 * 60 * 1000).toISOString().slice(0, 10);
  if (user.last_checkin_date === today) return;

  const studied = await env.DB.prepare(
    `SELECT COUNT(*) AS total FROM (
       SELECT deck_id, card_id FROM review_logs
       WHERE user_id = ? AND date(review_time, '+7 hours') = ?
       GROUP BY deck_id, card_id
     )`,
  ).bind(user.id, today).first<{ total: number }>();
  if ((studied?.total || 0) < 10) return;

  const newXp = user.xp + 1;
  const newGems = user.gems + 1;
  const newLevel = Math.floor(newXp / 300) + 1;
  try {
    await env.DB.batch([
      env.DB.prepare(
        `INSERT INTO checkins (id, user_id, checkin_date, xp_earned, time_spent_minutes, cards_reviewed)
         VALUES (?, ?, ?, 1, 0, 0)`,
      ).bind("chk_" + crypto.randomUUID().substring(0, 8), user.id, today),
      env.DB.prepare(
        `UPDATE users SET xp = ?, gems = ?, level = ?, last_checkin_date = ? WHERE id = ?`,
      ).bind(newXp, newGems, newLevel, today, user.id),
    ]);
  } catch {
    // Request khác đã ghi điểm danh hôm nay trước (unique user/date).
    return;
  }
  await refreshUserStreak(env, user.id);
}

/** Recalculate current streaks together for leaderboard rows without N+1 queries. */
export async function refreshUserStreaks(env: Env, userIds: string[]): Promise<Map<string, number>> {
  const ids = [...new Set(userIds)].filter(Boolean).slice(0, 100);
  if (!ids.length) return new Map();

  const placeholders = ids.map(() => "?").join(", ");
  const activity = await env.DB.prepare(
    `SELECT user_id, checkin_date AS day FROM checkins WHERE user_id IN (${placeholders}) ORDER BY user_id, checkin_date DESC`,
  ).bind(...ids).all<{ user_id: string; day: string }>();

  const daysByUser = new Map<string, Set<string>>(ids.map((id) => [id, new Set<string>()]));
  for (const row of activity.results || []) {
    if (/^\d{4}-\d{2}-\d{2}$/.test(row.day)) daysByUser.get(row.user_id)?.add(row.day);
  }

  const today = new Date(Date.now() + 7 * 60 * 60 * 1000).toISOString().slice(0, 10);
  const shiftDate = (day: string, offset: number) => {
    const [year, month, date] = day.split("-").map(Number);
    return new Date(Date.UTC(year, month - 1, date + offset)).toISOString().slice(0, 10);
  };
  const streaks = new Map<string, number>();
  const updates = ids.map((id) => {
    const days = daysByUser.get(id)!;
    let cursor: string | null = days.has(today) ? today : shiftDate(today, -1);
    if (!days.has(cursor)) cursor = null;
    let streak = 0;
    while (cursor && days.has(cursor)) {
      streak += 1;
      cursor = shiftDate(cursor, -1);
    }
    streaks.set(id, streak);
    return env.DB.prepare("UPDATE users SET streak = ? WHERE id = ?").bind(streak, id);
  });
  await env.DB.batch(updates);
  return streaks;
}

export function jsonResponse(data: unknown, status = 200, headers: Record<string, string> = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "DENY",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
      ...headers,
    },
  });
}

export function errorResponse(message: string, status = 400) {
  return jsonResponse({ error: message }, status);
}

const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

export function isSameOriginRequest(request: Request): boolean {
  const origin = request.headers.get("Origin");
  const url = new URL(request.url);
  if (!origin || origin === url.origin) return true;
  // Dev: Next (localhost:3000) chuyển /api sang wrangler (127.0.0.1:8788) nên origin khác cổng.
  // Chỉ chấp nhận khi cả hai đầu đều là máy local; production không bao giờ chạy trên loopback.
  try {
    return LOOPBACK_HOSTS.has(url.hostname) && LOOPBACK_HOSTS.has(new URL(origin).hostname);
  } catch {
    return false;
  }
}

// PBKDF2 keeps password hashes slow to crack if the database is ever exposed.
export async function hashPassword(password: string): Promise<string> {
  // Cloudflare Workers WebCrypto supports up to 100,000 PBKDF2 iterations.
  const iterations = 100_000;
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const hash = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations, hash: "SHA-256" }, key, 256);
  return `pbkdf2_sha256$${iterations}$${toHex(salt)}$${toHex(new Uint8Array(hash))}`;
}

export async function verifyPassword(password: string, storedHash: string): Promise<{ valid: boolean; needsUpgrade: boolean }> {
  if (storedHash.startsWith("pbkdf2_sha256$")) {
    const [, iterationsText, saltHex, hashHex] = storedHash.split("$");
    const iterations = Number(iterationsText);
    if (!Number.isInteger(iterations) || iterations < 50_000 || iterations > 100_000 || !/^[a-f0-9]{32}$/i.test(saltHex || "") || !/^[a-f0-9]{64}$/i.test(hashHex || "")) {
      return { valid: false, needsUpgrade: false };
    }
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
    const hash = await crypto.subtle.deriveBits(
      { name: "PBKDF2", salt: fromHex(saltHex), iterations, hash: "SHA-256" },
      key,
      256,
    );
    return { valid: constantTimeEqual(toHex(new Uint8Array(hash)), hashHex.toLowerCase()), needsUpgrade: false };
  }

  // Upgrade accounts created with the original fixed-salt SHA-256 on next login.
  if (/^[a-f0-9]{64}$/i.test(storedHash)) {
    const legacy = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(password + "_haechivn_salt"));
    return { valid: constantTimeEqual(toHex(new Uint8Array(legacy)), storedHash.toLowerCase()), needsUpgrade: true };
  }
  return { valid: false, needsUpgrade: false };
}

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function fromHex(value: string): Uint8Array {
  return new Uint8Array(value.match(/.{2}/g)!.map((byte) => Number.parseInt(byte, 16)));
}

function constantTimeEqual(left: string, right: string): boolean {
  if (left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) difference |= left.charCodeAt(index) ^ right.charCodeAt(index);
  return difference === 0;
}

export function getSessionToken(request: Request): string | null {
  const cookieHeader = request.headers.get("Cookie") || "";
  try {
    const cookieToken = cookieHeader
      .split(";")
      .map((part) => part.trim())
      .find((part) => part.startsWith(`${SESSION_COOKIE}=`))
      ?.slice(SESSION_COOKIE.length + 1);
    if (cookieToken) {
      const decoded = decodeURIComponent(cookieToken);
      if (decoded.length > 0 && decoded.length <= 256) return decoded;
      return null;
    }
  } catch {
    return null;
  }
  return null;
}

export function sessionCookie(token: string, maxAge = SESSION_TTL_SECONDS): string {
  // __Host cookies must be Secure, host-only, and scoped to the root path.
  return `${SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`;
}

export function clearSessionCookie(): string {
  return sessionCookie("", 0);
}

export function clearLegacySessionCookie(): string {
  return `${LEGACY_SESSION_COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`;
}

export async function createSession(env: Env, user: Pick<UserRow, "id" | "email" | "name"> & { session_epoch?: number }): Promise<string> {
  const token = `hcv_${toHex(crypto.getRandomValues(new Uint8Array(32)))}`;
  // Đăng nhập lại trong 30 ngày chờ xoá thì giữ tài khoản (huỷ yêu cầu xoá).
  await env.DB.prepare("UPDATE users SET deletion_requested_at = NULL WHERE id = ? AND deletion_requested_at IS NOT NULL").bind(user.id).run();
  await env.SESSIONS.put(token, JSON.stringify({ userId: user.id, sessionEpoch: user.session_epoch ?? 0 }), { expirationTtl: SESSION_TTL_SECONDS });
  return token;
}

// Session Auth Helper
export async function authenticateRequest(request: Request, env: Env): Promise<UserRow | null> {
  const token = getSessionToken(request);
  if (!token) return null;

  const sessionDataStr = await env.SESSIONS.get(token);
  if (!sessionDataStr) return null;
  let sessionData: { userId?: string; sessionEpoch?: number };
  try {
    sessionData = JSON.parse(sessionDataStr);
  } catch {
    return null;
  }
  // Lỗi KV/D1 (vd D1 hết lượt đọc) phải ném ra thành 500: trả null sẽ thành 401 và client tưởng đã đăng xuất, xoá user trên máy.
  const user = await env.DB.prepare("SELECT * FROM users WHERE id = ?").bind(sessionData.userId).first<UserRow>();
  return user && (sessionData.sessionEpoch ?? 0) === (user.session_epoch ?? 0) ? user : null;
}

export async function authenticateAdminRequest(request: Request, env: Env): Promise<UserRow | null> {
  const user = await authenticateRequest(request, env);
  return user?.role === "admin" ? user : null;
}
