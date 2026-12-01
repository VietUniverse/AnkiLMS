import { Env, authenticateRequest, errorResponse, isSameOriginRequest, jsonResponse } from "./_utils";

// Hạn mức Mới/Ôn + tiến độ hôm nay (JSON do client tự kiểm khi đọc); giới hạn cỡ để không ghi rác lớn.
const MAX_DAILY_STATE = 100_000;

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const user = await authenticateRequest(request, env);
  if (!user) return errorResponse("Đăng nhập để xem hạn mức.", 401);
  const row = await env.DB.prepare("SELECT daily_state FROM users WHERE id = ?").bind(user.id).first<{ daily_state: string | null }>();
  let dailyState: unknown = null;
  try { dailyState = row?.daily_state ? JSON.parse(row.daily_state) : null; } catch { /* hỏng thì coi như chưa có */ }
  return jsonResponse({ dailyState });
};

export const onRequestPatch: PagesFunction<Env> = async ({ request, env }) => {
  if (!isSameOriginRequest(request)) return errorResponse("Yêu cầu không hợp lệ.", 403);
  const user = await authenticateRequest(request, env);
  if (!user) return errorResponse("Đăng nhập để lưu ngôn ngữ học.", 401);
  try {
    const body = await request.json() as { translationLanguage?: unknown; lastLesson?: { id?: unknown; title?: unknown }; dailyState?: unknown };
    if (body.dailyState !== undefined) {
      const text = JSON.stringify(body.dailyState);
      if (!body.dailyState || typeof body.dailyState !== "object" || Array.isArray(body.dailyState) || text.length > MAX_DAILY_STATE) return errorResponse("Hạn mức không hợp lệ.");
      await env.DB.prepare("UPDATE users SET daily_state = ? WHERE id = ?").bind(text, user.id).run();
      return jsonResponse({ success: true });
    }
    if (body.lastLesson !== undefined) {
      const id = typeof body.lastLesson?.id === "string" ? body.lastLesson.id.trim() : "";
      const title = typeof body.lastLesson?.title === "string" ? body.lastLesson.title.trim() : "";
      if (!id || !title || id.length > 300 || title.length > 300) return errorResponse("Bài học không hợp lệ.");
      await env.DB.prepare("UPDATE users SET last_lesson_id = ?, last_lesson_title = ? WHERE id = ?").bind(id, title, user.id).run();
      return jsonResponse({ success: true, last_lesson_id: id, last_lesson_title: title });
    }
    if (!["vi", "en", "ja"].includes(String(body.translationLanguage))) return errorResponse("Ngôn ngữ học không hợp lệ.");
    await env.DB.prepare("UPDATE users SET translation_language = ? WHERE id = ?")
      .bind(body.translationLanguage, user.id).run();
    return jsonResponse({ success: true, translation_language: body.translationLanguage });
  } catch {
    return errorResponse("Không lưu được ngôn ngữ học.", 500);
  }
};
