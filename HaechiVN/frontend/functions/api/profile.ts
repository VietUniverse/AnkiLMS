import { ACCOUNT_DELETION_GRACE_DAYS } from "./_deleteUser";
import { SENTENCE_DECK_IDS, sentenceDeckPlaceholders } from "./_sentenceDecks";
import { Env, authenticateRequest, clearLegacySessionCookie, clearSessionCookie, errorResponse, getSessionToken, isSameOriginRequest, jsonResponse } from "./_utils";

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const userId = new URL(request.url).searchParams.get("id")?.slice(0, 100);
  if (!userId) return errorResponse("Thiếu mã hồ sơ.", 400);
  try {
    const profile = await env.DB.prepare(
      `SELECT id, name, bio, avatar_url, profile_public, streak, longest_streak, xp, level,
              active_badge, active_frame, active_background, created_at, role, is_vip
       FROM users WHERE id = ? AND deletion_requested_at IS NULL`,
    ).bind(userId).first<any>();
    if (!profile) return errorResponse("Không tìm thấy hồ sơ này.", 404);
    const viewer = await authenticateRequest(request, env);
    if (!profile.profile_public && viewer?.id !== profile.id) return errorResponse("Hồ sơ này đang ở chế độ riêng tư.", 404);

    const [summary, days, sessions] = await Promise.all([
      env.DB.prepare(
        `SELECT COUNT(*) AS session_count, COALESCE(SUM(cards_reviewed), 0) AS cards_reviewed,
                COALESCE(SUM(correct_count), 0) AS correct_count,
                COALESCE(SUM(CASE WHEN module = 'srs' THEN cards_reviewed ELSE 0 END), 0) AS srs_cards_reviewed,
                COALESCE(SUM(CASE WHEN module = 'srs' THEN correct_count ELSE 0 END), 0) AS srs_correct_count,
                COALESCE(SUM(CASE WHEN module = 'srs' AND duration_seconds >= 14400 THEN 0 ELSE duration_seconds END), 0) AS duration_seconds,
                (SELECT COUNT(*) FROM card_states WHERE user_id = ? AND reps > 0) AS cards_learned,
                -- Vốn từ = từ đã chín: thẻ Review (card_id dương) có khoảng ôn >= 21 ngày, như bảng xếp hạng và biểu đồ vốn từ.
                (SELECT COUNT(*) FROM card_states WHERE user_id = ? AND state != 'new' AND interval >= 21 AND CAST(card_id AS INTEGER) > 0
                   AND deck_id NOT IN (${sentenceDeckPlaceholders()})) AS vocab_count,
                (SELECT COUNT(*) FROM card_states WHERE user_id = ? AND state != 'new' AND interval >= 21 AND CAST(card_id AS INTEGER) > 0
                   AND deck_id IN (${sentenceDeckPlaceholders()})) AS sentence_count
         FROM study_sessions WHERE user_id = ?`,
      ).bind(userId, userId, ...SENTENCE_DECK_IDS, userId, ...SENTENCE_DECK_IDS, userId).first(),
      env.DB.prepare(
        `WITH session_days AS (
           SELECT date(created_at, '+7 hours') AS day,
                  SUM(CASE WHEN module = 'srs' AND duration_seconds >= 14400 THEN 0 ELSE duration_seconds END) AS duration_seconds,
                  SUM(cards_reviewed) AS cards_reviewed,
                  SUM(xp_earned) AS session_xp
           FROM study_sessions
           WHERE user_id = ? AND date(created_at, '+7 hours') >= date('now', '+7 hours', '-27 days')
           GROUP BY date(created_at, '+7 hours')
         ), active_days AS (
           SELECT checkin_date AS day FROM checkins
           WHERE user_id = ? AND checkin_date >= date('now', '+7 hours', '-27 days')
           UNION SELECT day FROM session_days
         )
         SELECT active_days.day AS day,
                COALESCE(CAST((session_days.duration_seconds + 59) / 60 AS INTEGER), 0) AS minutes,
                COALESCE(session_days.cards_reviewed, 0) AS cards,
                COALESCE(session_days.session_xp, 0) + CASE WHEN checkins.id IS NULL THEN 0 ELSE 1 END AS xp,
                CASE WHEN checkins.id IS NULL THEN 0 ELSE 1 END AS checked_in
         FROM active_days
         LEFT JOIN checkins ON checkins.user_id = ? AND checkins.checkin_date = active_days.day
         LEFT JOIN session_days ON session_days.day = active_days.day
         ORDER BY active_days.day ASC`,
      ).bind(userId, userId, userId).all(),
      env.DB.prepare(
        `SELECT module, cards_reviewed, correct_count,
                CASE WHEN module = 'srs' AND duration_seconds >= 14400 THEN NULL ELSE duration_seconds END AS duration_seconds,
                created_at
         FROM study_sessions WHERE user_id = ? ORDER BY created_at DESC LIMIT 8`,
      ).bind(userId).all(),
    ]);
    // Không trả role ra ngoài, chỉ cờ VIP (admin vẫn giữ diện mạo VIP như trước).
    const { role, is_vip, ...publicProfile } = profile;
    return jsonResponse({ profile: { ...publicProfile, vip: is_vip === 1 || role === "admin" }, summary, days: days.results || [], sessions: sessions.results || [] });
  } catch {
    return errorResponse("Không tải được hồ sơ.", 500);
  }
};

export const onRequestPatch: PagesFunction<Env> = async ({ request, env }) => {
  if (!isSameOriginRequest(request)) return errorResponse("Yêu cầu không hợp lệ.", 403);
  const user = await authenticateRequest(request, env);
  if (!user) return errorResponse("Đăng nhập để chỉnh sửa hồ sơ.", 401);
  try {
    const body = await request.json() as { name?: unknown; bio?: unknown; profilePublic?: unknown; translationLanguage?: unknown };
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const bio = typeof body.bio === "string" ? body.bio.trim() : "";
    if (name.length < 2 || name.length > 32) return errorResponse("Tên hiển thị cần từ 2 đến 32 ký tự.");
    if (bio.length > 300) return errorResponse("Tiểu sử tối đa 300 ký tự.");
    if (typeof body.profilePublic !== "boolean") return errorResponse("Cài đặt quyền riêng tư không hợp lệ.");
    if (!["vi", "en", "ja"].includes(String(body.translationLanguage))) return errorResponse("Ngôn ngữ học không hợp lệ.");

    await env.DB.prepare("UPDATE users SET name = ?, bio = ?, profile_public = ?, translation_language = ? WHERE id = ?")
      .bind(name, bio || null, body.profilePublic ? 1 : 0, body.translationLanguage, user.id).run();
    const updated = await env.DB.prepare(
      `SELECT id, email, name, bio, avatar_url, profile_public, translation_language, streak, longest_streak, xp, gems, level,
              active_badge, active_frame, active_background, role, last_checkin_date
       FROM users WHERE id = ?`,
    ).bind(user.id).first();
    return jsonResponse({ success: true, user: updated });
  } catch {
    return errorResponse("Không thể lưu thay đổi hồ sơ.", 500);
  }
};

export const onRequestPut: PagesFunction<Env> = async ({ request, env }) => {
  if (!isSameOriginRequest(request)) return errorResponse("Yêu cầu không hợp lệ.", 403);
  const user = await authenticateRequest(request, env);
  if (!user) return errorResponse("Đăng nhập để đổi ảnh đại diện.", 401);
  const contentType = (request.headers.get("Content-Type") || "").split(";")[0].trim().toLowerCase();
  if (!["image/jpeg", "image/png", "image/webp"].includes(contentType)) return errorResponse("Chỉ nhận ảnh JPG, PNG hoặc WebP.", 415);
  const length = Number(request.headers.get("Content-Length") || 0);
  if (length > 2_000_000) return errorResponse("Ảnh đại diện tối đa 2 MB.", 413);
  try {
    const bytes = await request.arrayBuffer();
    if (!bytes.byteLength || bytes.byteLength > 2_000_000) return errorResponse("Ảnh đại diện tối đa 2 MB.", 413);
    const data = new Uint8Array(bytes);
    const valid = contentType === "image/jpeg"
      ? data[0] === 0xff && data[1] === 0xd8 && data[data.length - 2] === 0xff && data[data.length - 1] === 0xd9
      : contentType === "image/png"
        ? data.length >= 8 && [137, 80, 78, 71, 13, 10, 26, 10].every((value, index) => data[index] === value)
        : data.length >= 12 && String.fromCharCode(...data.slice(0, 4)) === "RIFF" && String.fromCharCode(...data.slice(8, 12)) === "WEBP";
    if (!valid) return errorResponse("Nội dung file không phải ảnh hợp lệ.", 415);
    const key = `profile-avatars/${user.id}/avatar`;
    await env.MEDIA.put(key, bytes, { httpMetadata: { contentType, cacheControl: "no-store" } });
    const avatarUrl = `/api/profile/avatar?id=${encodeURIComponent(user.id)}&v=${Date.now()}`;
    await env.DB.prepare("UPDATE users SET avatar_url = ? WHERE id = ?").bind(avatarUrl, user.id).run();
    return jsonResponse({ success: true, user: { avatar_url: avatarUrl } });
  } catch {
    return errorResponse("Không tải được ảnh đại diện lên.", 500);
  }
};

// Người dùng tự xoá tài khoản: phải gõ lại đúng email đăng ký; xoá hẳn sau 30 ngày nếu không đăng nhập lại.
export const onRequestDelete: PagesFunction<Env> = async ({ request, env }) => {
  if (!isSameOriginRequest(request)) return errorResponse("Yêu cầu không hợp lệ.", 403);
  const user = await authenticateRequest(request, env);
  if (!user) return errorResponse("Đăng nhập để xoá tài khoản.", 401);
  const body = (await request.json().catch(() => ({}))) as { email?: unknown };
  const typed = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!typed || typed !== String(user.email || "").trim().toLowerCase()) return errorResponse("Email không khớp với tài khoản.", 400);
  if (user.role === "admin") return errorResponse("Tài khoản quản trị không thể tự xoá.", 409);
  try {
    // Chưa xoá ngay: đánh dấu, đăng xuất mọi thiết bị (tăng session_epoch); cron xoá hẳn sau 30 ngày.
    await env.DB.prepare(
      "UPDATE users SET deletion_requested_at = datetime('now'), session_epoch = COALESCE(session_epoch, 0) + 1 WHERE id = ?",
    ).bind(String(user.id)).run();
    const token = getSessionToken(request);
    if (token) await env.SESSIONS.delete(token).catch(() => undefined);
    const response = jsonResponse({ success: true, graceDays: ACCOUNT_DELETION_GRACE_DAYS }, 200, { "Set-Cookie": clearSessionCookie() });
    response.headers.append("Set-Cookie", clearLegacySessionCookie());
    return response;
  } catch {
    return errorResponse("Không thể xoá tài khoản. Vui lòng thử lại.", 500);
  }
};
