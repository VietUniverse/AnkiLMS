// Web Push tối giản: gửi push KHÔNG có nội dung (không cần mã hoá aes128gcm), chỉ ký VAPID.
// Service worker nhận push rồi tự hỏi /api/push?summary=1 để biết hôm nay cần ôn bao nhiêu thẻ.

export interface PushEnv {
  DB: D1Database;
  VAPID_PUBLIC_KEY?: string;
  VAPID_PRIVATE_KEY?: string;
  VAPID_SUBJECT?: string;
}

const b64url = (bytes: ArrayBuffer | Uint8Array) =>
  btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const fromB64url = (text: string) => {
  const pad = text.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((text.length + 3) % 4);
  return Uint8Array.from(atob(pad), (c) => c.charCodeAt(0));
};

async function vapidAuthorization(env: PushEnv, endpoint: string) {
  const pub = fromB64url(env.VAPID_PUBLIC_KEY || "");
  if (pub.length !== 65 || !env.VAPID_PRIVATE_KEY) throw new Error("Thiếu khoá VAPID.");
  const key = await crypto.subtle.importKey(
    "jwk",
    { kty: "EC", crv: "P-256", x: b64url(pub.slice(1, 33)), y: b64url(pub.slice(33, 65)), d: env.VAPID_PRIVATE_KEY, ext: true },
    { name: "ECDSA", namedCurve: "P-256" },
    false,
    ["sign"],
  );
  const enc = (obj: unknown) => b64url(new TextEncoder().encode(JSON.stringify(obj)));
  const unsigned = `${enc({ typ: "JWT", alg: "ES256" })}.${enc({
    aud: new URL(endpoint).origin,
    exp: Math.floor(Date.now() / 1000) + 12 * 3600,
    sub: env.VAPID_SUBJECT || "mailto:noreply@haechivn.com",
  })}`;
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, new TextEncoder().encode(unsigned));
  return `vapid t=${unsigned}.${b64url(sig)}, k=${env.VAPID_PUBLIC_KEY}`;
}

/** Gửi một push rỗng. Trả về false khi đăng ký đã hết hạn (404/410) để xoá khỏi DB. */
export async function sendEmptyPush(env: PushEnv, endpoint: string): Promise<boolean> {
  const res = await fetch(endpoint, {
    method: "POST",
    // Urgency high: Android (nhất là Samsung tiết kiệm pin) giữ lại push "normal" khi máy ngủ, có khi tới lúc hết TTL.
    headers: { Authorization: await vapidAuthorization(env, endpoint), TTL: "21600", Urgency: "high", "Content-Length": "0" },
  });
  if (res.status === 404 || res.status === 410) return false;
  if (!res.ok) throw new Error(`Push lỗi ${res.status}`);
  return true;
}

/** Số thẻ ôn đến hạn hôm nay (giờ Việt Nam, gồm thẻ quá hạn). */
export async function dueTodayCount(env: PushEnv, userId: string) {
  const today = new Date(Date.now() + 7 * 3_600_000).toISOString().slice(0, 10);
  const row = await env.DB.prepare("SELECT COUNT(*) AS n FROM card_states WHERE user_id = ? AND state != 'new' AND due_date <= ?")
    .bind(userId, today).first<{ n: number }>();
  return Number(row?.n) || 0;
}

/** Cron 5h30 sáng: gửi nhắc cho mọi đăng ký có thẻ đến hạn hôm nay. */
export async function sendDailyReminders(env: PushEnv) {
  const subs = await env.DB.prepare("SELECT p.endpoint, p.user_id AS userId FROM push_subscriptions p JOIN users u ON u.id = p.user_id WHERE u.deletion_requested_at IS NULL").all<{ endpoint: string; userId: string }>();
  const counts = new Map<string, number>();
  let sent = 0;
  // shortcut: gửi tuần tự từng lô 20; cron free chỉ có 50 subrequest, nhiều người dùng thì cần Queue.
  const rows = subs.results || [];
  for (let i = 0; i < rows.length; i += 20) {
    await Promise.all(rows.slice(i, i + 20).map(async (sub) => {
      if (!counts.has(sub.userId)) counts.set(sub.userId, await dueTodayCount(env, sub.userId));
      if (!counts.get(sub.userId)) return;
      try {
        if (await sendEmptyPush(env, sub.endpoint)) sent += 1;
        else await env.DB.prepare("DELETE FROM push_subscriptions WHERE endpoint = ?").bind(sub.endpoint).run();
      } catch (error) {
        console.error("Gửi nhắc ôn lỗi", error instanceof Error ? error.message : error);
      }
    }));
  }
  return { subscriptions: rows.length, sent };
}
