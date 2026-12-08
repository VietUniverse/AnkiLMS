import { Env, authenticateRequest, errorResponse, isSameOriginRequest, jsonResponse } from "./_utils";

type NotificationRow = {
  id: string;
  kind: string;
  title: string;
  body: string | null;
  link: string | null;
  readAt: string | null;
  createdAt: string;
};

type NotificationSettings = {
  emailNotifications: boolean;
  pushEnabled: boolean;
};

async function listNotifications(env: Env, userId: string) {
  const rows = await env.DB.prepare(
    `SELECT id, kind, title, body, link, read_at AS readAt, created_at AS createdAt
     FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 50`,
  )
    .bind(userId)
    .all<NotificationRow>();
  return rows.results || [];
}

async function countUnread(env: Env, userId: string) {
  const row = await env.DB.prepare("SELECT COUNT(*) AS count FROM notifications WHERE user_id = ? AND read_at IS NULL")
    .bind(userId).first<{ count: number }>();
  return row?.count || 0;
}

async function loadSettings(env: Env, userId: string): Promise<NotificationSettings> {
  const [prefs, push] = await Promise.all([
    env.DB.prepare("SELECT email_notifications AS emailNotifications FROM users WHERE id = ?")
      .bind(userId).first<{ emailNotifications: number | null }>(),
    env.DB.prepare("SELECT COUNT(*) AS n FROM push_subscriptions WHERE user_id = ?")
      .bind(userId).first<{ n: number }>(),
  ]);
  return {
    emailNotifications: prefs?.emailNotifications !== 0,
    pushEnabled: Number(push?.n) > 0,
  };
}

function unsubscribePage(success: boolean) {
  const message = success
    ? "Bạn đã tắt email thông báo từ HaechiVN. Bạn vẫn có thể bật lại trong trang Cài đặt thông báo."
    : "Liên kết hủy nhận không hợp lệ hoặc đã hết hạn.";
  const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>HaechiVN - Hủy nhận email</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0b1733;color:#fff;font-family:system-ui,sans-serif;padding:24px;box-sizing:border-box}main{max-width:520px;text-align:center;background:#101a32;border:1px solid #1e3466;border-radius:20px;padding:32px}h1{font-size:1.35rem;margin:0 0 12px}p{color:#cbd5e1;line-height:1.6;margin:0 0 20px}a{display:inline-block;padding:12px 20px;border-radius:12px;background:#2563eb;color:#fff;text-decoration:none;font-weight:700}</style></head><body><main><h1>${success ? "Đã hủy nhận email" : "Không thể hủy nhận"}</h1><p>${message}</p><a href="https://haechivn.com/notifications">Mở cài đặt thông báo</a></main></body></html>`;
  const headers = {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Robots-Tag": "noindex",
    "Referrer-Policy": "no-referrer",
  };
  return new Response(html, { status: success ? 200 : 400, headers });
}

/** GET /api/notifications — danh sách + số chưa đọc + cài đặt. POST — đánh dấu đã đọc. PATCH — bật/tắt email. */
export const onRequestGet: PagesFunction<Env> = async (context) => {
  const url = new URL(context.request.url);
  const token = url.searchParams.get("unsubscribe");
  if (token) {
    // Liên kết trong email không cần đăng nhập; token ngẫu nhiên dùng một lần cho mỗi tài khoản.
    if (!/^[a-f0-9]{24,64}$/i.test(token)) return unsubscribePage(false);
    const result = await context.env.DB.prepare("UPDATE users SET email_notifications = 0 WHERE notification_token = ?")
      .bind(token).run();
    return unsubscribePage(Boolean(result.meta.changes));
  }
  const user = await authenticateRequest(context.request, context.env);
  if (!user) return errorResponse("Bạn cần đăng nhập.", 401);
  const [notifications, unread, settings] = await Promise.all([
    listNotifications(context.env, user.id),
    countUnread(context.env, user.id),
    loadSettings(context.env, user.id),
  ]);
  return jsonResponse({ notifications, unread, settings });
};

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const user = await authenticateRequest(context.request, context.env);
  if (!user) return errorResponse("Bạn cần đăng nhập.", 401);
  const body = await context.request.json().catch(() => ({})) as { id?: string; all?: boolean };
  if (body.all) {
    await context.env.DB.prepare("UPDATE notifications SET read_at = CURRENT_TIMESTAMP WHERE user_id = ? AND read_at IS NULL")
      .bind(user.id)
      .run();
  } else if (typeof body.id === "string" && body.id) {
    await context.env.DB.prepare("UPDATE notifications SET read_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?")
      .bind(body.id, user.id)
      .run();
  } else {
    return errorResponse("Thiếu thông báo cần đánh dấu.");
  }
  const [notifications, unread, settings] = await Promise.all([
    listNotifications(context.env, user.id),
    countUnread(context.env, user.id),
    loadSettings(context.env, user.id),
  ]);
  return jsonResponse({ success: true, notifications, unread, settings });
};

export const onRequestPatch: PagesFunction<Env> = async (context) => {
  if (!isSameOriginRequest(context.request)) return errorResponse("Yêu cầu không hợp lệ.", 403);
  const user = await authenticateRequest(context.request, context.env);
  if (!user) return errorResponse("Bạn cần đăng nhập.", 401);
  const body = await context.request.json().catch(() => ({})) as { emailNotifications?: unknown };
  if (typeof body.emailNotifications !== "boolean") return errorResponse("Tuỳ chọn nhận email không hợp lệ.");
  if (body.emailNotifications && !user.is_vip && user.role !== "admin") return errorResponse("Thông báo qua email chỉ dành cho tài khoản VIP.", 403);
  await context.env.DB.prepare("UPDATE users SET email_notifications = ? WHERE id = ?")
    .bind(body.emailNotifications ? 1 : 0, user.id)
    .run();
  return jsonResponse({ success: true, settings: await loadSettings(context.env, user.id) });
};
