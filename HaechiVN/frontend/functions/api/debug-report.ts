import { Env, authenticateRequest, errorResponse, isSameOriginRequest, jsonResponse } from "./_utils";

// Báo cáo chẩn đoán do chính người học bấm gửi: chụp localStorage của web để admin tìm lỗi lưu tiến độ.
// Chỉ ghi vào R2 (debug-reports/<userId>/...), không đụng D1 hay lịch ôn.
const MAX_BYTES = 20 * 1024 * 1024;

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!isSameOriginRequest(request)) return errorResponse("Yêu cầu không hợp lệ.", 403);
  const user = await authenticateRequest(request, env);
  if (!user) return errorResponse("Bạn cần đăng nhập.", 401);
  const text = await request.text();
  if (text.length > MAX_BYTES) return errorResponse("Báo cáo quá lớn.", 413);
  try { JSON.parse(text); } catch { return errorResponse("Báo cáo không hợp lệ."); }
  const key = `debug-reports/${user.id}/${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
  await env.MEDIA.put(key, text, { httpMetadata: { contentType: "application/json" } });
  return jsonResponse({ success: true, key });
};
