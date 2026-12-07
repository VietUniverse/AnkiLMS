import { Env, jsonResponse, errorResponse, isSameOriginRequest } from "../_utils";
import { rateKey, recordAttempt } from "./_rateLimit";

/**
 * Trang đăng nhập hỏi trước email đã có tài khoản chưa để biết hiện ô mật khẩu hay ô đăng ký.
 * Trả `hasPassword = false` cho tài khoản tạo bằng Google (không có mật khẩu) để giao diện chỉ sang nút Google.
 */
export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { request, env } = context;
  const origin = request.headers.get("Origin");
  const contentType = request.headers.get("Content-Type")?.split(";", 1)[0].trim().toLowerCase();
  if (contentType !== "application/json") return errorResponse("Chỉ chấp nhận nội dung JSON.", 415);
  // `next dev` chuyển tiếp /api nên host của Functions khác origin của trình duyệt (giống login.ts).
  const devSiteOrigin = (() => {
    try {
      const siteOrigin = env.SITE_URL ? new URL(env.SITE_URL).origin : "";
      return /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(siteOrigin) ? siteOrigin : "";
    } catch {
      return "";
    }
  })();
  const fromLocalDevProxy = !!devSiteOrigin && origin === devSiteOrigin;
  if (!origin || (!fromLocalDevProxy && (!isSameOriginRequest(request) || origin !== new URL(request.url).origin)) || request.headers.get("Sec-Fetch-Site") === "cross-site") {
    return errorResponse("Yêu cầu không hợp lệ.", 403);
  }
  if (Number(request.headers.get("Content-Length") || 0) > 2_048) return errorResponse("Nội dung gửi lên quá lớn.", 413);

  let body: { email?: string };
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return errorResponse("Yêu cầu không hợp lệ.", 400);
    body = parsed as { email?: string };
  } catch {
    return errorResponse("Yêu cầu không hợp lệ.", 400);
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return errorResponse("Email không hợp lệ.", 400);

  // Chặn dò danh sách email: 30 lượt/phút mỗi IP.
  try {
    const clientIp = request.headers.get("CF-Connecting-IP") || "unknown";
    if ((await recordAttempt(env, `check-email:ip:${await rateKey(clientIp)}`, 60)) > 30) {
      return jsonResponse({ error: "Bạn thử quá nhiều lần. Vui lòng đợi một phút." }, 429, { "Retry-After": "60" });
    }
  } catch (e) {
    console.warn("Rate limit check bypassed:", e);
  }

  const user = await env.DB.prepare("SELECT password_hash FROM users WHERE email = ?").bind(email).first<{ password_hash: string }>();
  return jsonResponse({ exists: !!user, hasPassword: !!user?.password_hash });
};
