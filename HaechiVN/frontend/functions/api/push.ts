import { Env, authenticateRequest, errorResponse, isSameOriginRequest, jsonResponse } from "./_utils";
import { dueTodayCount, sendEmptyPush, type PushEnv } from "./_webpush";

type PushRouteEnv = Env & PushEnv;

// GET ?key=1      → khoá công khai VAPID để trình duyệt đăng ký.
// GET ?summary=1&endpoint=… → nội dung thông báo (service worker gọi khi nhận push, không có cookie chắc chắn).
// GET             → đăng ký của người dùng hiện tại có đang bật không.
export const onRequestGet: PagesFunction<PushRouteEnv> = async ({ request, env }) => {
  const url = new URL(request.url);
  if (url.searchParams.get("key")) {
    if (!env.VAPID_PUBLIC_KEY) return errorResponse("Máy chủ chưa bật thông báo.", 503);
    return jsonResponse({ publicKey: env.VAPID_PUBLIC_KEY });
  }
  if (url.searchParams.get("summary")) {
    // Endpoint là URL bí mật trình duyệt cấp; chỉ dùng nó để tra số thẻ, không lộ gì khác.
    const endpoint = url.searchParams.get("endpoint") || "";
    const sub = endpoint
      ? await env.DB.prepare("SELECT user_id AS userId FROM push_subscriptions WHERE endpoint = ?").bind(endpoint).first<{ userId: string }>()
      : null;
    // Thông báo quản trị gửi trong 24 giờ qua được ưu tiên hiện thay cho lời nhắc ôn tập.
    const adminNotification = sub
      ? await env.DB.prepare(
        `SELECT title, body, link FROM notifications
         WHERE user_id = ? AND kind = 'admin' AND read_at IS NULL AND created_at >= datetime('now', '-24 hours')
         ORDER BY created_at DESC LIMIT 1`,
      ).bind(sub.userId).first<{ title: string; body: string | null; link: string | null }>()
      : null;
    if (adminNotification) {
      return jsonResponse({
        count: 0,
        title: adminNotification.title,
        body: adminNotification.body || "Bạn có thông báo mới từ HaechiVN.",
        url: adminNotification.link || "/notifications",
        tag: "admin-notification",
      });
    }
    const count = sub ? await dueTodayCount(env, sub.userId) : 0;
    return jsonResponse({
      count,
      title: count ? `Hôm nay có ${count} thẻ cần ôn` : "Ôn tập với HaechiVN",
      body: count ? "Ôn vài phút buổi sáng để không quên từ đã học." : "Vào học vài từ mới hôm nay nhé.",
      url: "/flashcards?review=true",
    });
  }
  const user = await authenticateRequest(request, env);
  if (!user) return errorResponse("Chưa đăng nhập.", 401);
  const row = await env.DB.prepare("SELECT COUNT(*) AS n FROM push_subscriptions WHERE user_id = ?").bind(user.id).first<{ n: number }>();
  return jsonResponse({ enabled: Number(row?.n) > 0 });
};

// POST { subscription } → lưu; POST { subscription, test: true } → lưu rồi gửi thử ngay.
export const onRequestPost: PagesFunction<PushRouteEnv> = async ({ request, env }) => {
  if (!isSameOriginRequest(request)) return errorResponse("Yêu cầu không hợp lệ.", 403);
  const user = await authenticateRequest(request, env);
  if (!user) return errorResponse("Chưa đăng nhập.", 401);
  const body = await request.json().catch(() => null) as { subscription?: { endpoint?: string; keys?: { p256dh?: string; auth?: string } }; test?: boolean } | null;
  const endpoint = body?.subscription?.endpoint || "";
  const p256dh = body?.subscription?.keys?.p256dh || "";
  const auth = body?.subscription?.keys?.auth || "";
  let host = "";
  try { host = new URL(endpoint).protocol === "https:" ? new URL(endpoint).hostname : ""; } catch { host = ""; }
  if (!host || endpoint.length > 1000 || !p256dh || !auth || p256dh.length > 200 || auth.length > 100) {
    return errorResponse("Đăng ký thông báo không hợp lệ.");
  }
  await env.DB.prepare(
    `INSERT INTO push_subscriptions (endpoint, user_id, p256dh, auth) VALUES (?, ?, ?, ?)
     ON CONFLICT(endpoint) DO UPDATE SET user_id = excluded.user_id, p256dh = excluded.p256dh, auth = excluded.auth`,
  ).bind(endpoint, user.id, p256dh, auth).run();
  if (body?.test) {
    try {
      await sendEmptyPush(env, endpoint);
    } catch (error) {
      return errorResponse(error instanceof Error ? error.message : "Không gửi được thông báo thử.", 502);
    }
  }
  return jsonResponse({ enabled: true });
};

// DELETE { endpoint } → tắt nhắc trên trình duyệt này.
export const onRequestDelete: PagesFunction<PushRouteEnv> = async ({ request, env }) => {
  if (!isSameOriginRequest(request)) return errorResponse("Yêu cầu không hợp lệ.", 403);
  const user = await authenticateRequest(request, env);
  if (!user) return errorResponse("Chưa đăng nhập.", 401);
  const body = await request.json().catch(() => null) as { endpoint?: string } | null;
  if (body?.endpoint) {
    await env.DB.prepare("DELETE FROM push_subscriptions WHERE endpoint = ? AND user_id = ?").bind(body.endpoint, user.id).run();
  }
  return jsonResponse({ enabled: false });
};
