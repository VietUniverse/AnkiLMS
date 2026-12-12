import { Env, authenticateRequest, errorResponse, isSameOriginRequest, jsonResponse } from "../_utils";

// Số người đã thêm từng bộ Explore vào Kho thẻ (mỗi người chỉ tính một lần).
export const onRequestGet: PagesFunction<Env> = async ({ env }) => {
  try {
    const result = await env.DB.prepare("SELECT deck_id AS deckId, COUNT(*) AS adds FROM explore_deck_adds GROUP BY deck_id LIMIT 1000")
      .all<{ deckId: string; adds: number }>();
    const counts = Object.fromEntries((result.results || []).map((row) => [row.deckId, row.adds]));
    return jsonResponse({ counts }, 200, { "Cache-Control": "public, max-age=60, s-maxage=60" });
  } catch { return errorResponse("Không tải được số lượt thêm.", 500); }
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!isSameOriginRequest(request)) return errorResponse("Yêu cầu không hợp lệ.", 403);
  const user = await authenticateRequest(request, env);
  if (!user) return errorResponse("Vui lòng đăng nhập.", 401);
  const body = await request.json().catch(() => null) as { deckId?: unknown } | null;
  const deckId = typeof body?.deckId === "string" ? body.deckId.trim() : "";
  if (!deckId || deckId.length > 200) return errorResponse("Thiếu mã bộ thẻ.");
  try {
    await env.DB.prepare("INSERT OR IGNORE INTO explore_deck_adds (deck_id, user_id) VALUES (?, ?)").bind(deckId, user.id).run();
    return jsonResponse({ success: true });
  } catch { return errorResponse("Không ghi được lượt thêm.", 500); }
};
