import { Env, authenticateRequest, errorResponse, isSameOriginRequest, jsonResponse } from "./_utils";

type NotificationRow = {
  id: string;
  kind: string;
  title: string;
  body: string | null;
  link: string | null;
  readAt: string | null;
  createdAt: string;
  // Đã xử lý xong, client không mời bấm nữa: yêu cầu vào lớp "approved" đã duyệt, "closed" đã từ chối
  // hoặc học viên rút; thông báo huy hiệu "claimed" đã nhận.
  resolved?: "approved" | "closed" | "claimed";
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
  return markClaimedBadges(env, userId, await markJoinRequests(env, rows.results || []));
}

/** Thông báo huy hiệu (link /achievements?claim=<badgeId>) mà user đã nhận. */
async function markClaimedBadges(env: Env, userId: string, rows: NotificationRow[]) {
  const badgeOf = (row: NotificationRow) => {
    if (row.kind !== "achievement" || !row.link) return "";
    try { return new URL(row.link, "https://haechivn.com").searchParams.get("claim") || ""; } catch { return ""; }
  };
  if (!rows.some(badgeOf)) return rows;
  const claims = await env.DB.prepare("SELECT badge_id FROM achievements WHERE user_id = ?")
    .bind(userId).all<{ badge_id: string }>().catch(() => ({ results: [] as { badge_id: string }[] }));
  const claimed = new Set((claims.results || []).map((c) => c.badge_id));
  for (const row of rows) if (claimed.has(badgeOf(row))) row.resolved = "claimed";
  return rows;
}

/** Gắn trạng thái cho thông báo "xin vào lớp" để client không còn mời duyệt người đã được xử lý. */
async function markJoinRequests(env: Env, rows: NotificationRow[]) {
  const byClass = new Map<string, Promise<Map<string, string>>>();
  // Thành viên lớp theo user_id → status, đọc mỗi lớp một lần (khoá class_id).
  const membersOf = (classKey: string, byCode: boolean) => {
    if (!byClass.has(classKey)) {
      byClass.set(classKey, env.DB.prepare(
        `SELECT cm.user_id AS userId, cm.status AS status, u.name AS name FROM classroom_members cm
         JOIN users u ON u.id = cm.user_id
         WHERE cm.class_id = ${byCode ? "(SELECT id FROM classrooms WHERE code = ?)" : "?"}`,
      ).bind(classKey).all<{ userId: string; status: string; name: string | null }>()
        .then((res) => {
          const map = new Map<string, string>();
          for (const m of res.results || []) {
            map.set(m.userId, m.status);
            if (m.name) map.set(`name:${m.name}`, m.status);
          }
          return map;
        })
        .catch(() => new Map<string, string>()));
    }
    return byClass.get(classKey)!;
  };
  await Promise.all(rows.map(async (row) => {
    if (row.kind !== "class_join_request" || !row.link) return;
    let url: URL;
    try { url = new URL(row.link, "https://haechivn.com"); } catch { return; }
    const classId = url.searchParams.get("classId");
    const member = url.searchParams.get("member");
    const code = url.pathname.match(/^\/classes\/([^/]+)/)?.[1];
    if (!classId && !code) return;
    const members = await membersOf(classId || decodeURIComponent(code!), !classId);
    // Thông báo cũ không có id học viên: so theo tên ở đầu nội dung ("<tên> muốn tham gia lớp ...").
    const status = member
      ? members.get(member)
      : members.get(`name:${(row.body || "").split(" muốn tham gia lớp")[0]}`);
    if (status === "approved") row.resolved = "approved";
    else if (status !== "pending" && (member || members.size > 0)) row.resolved = "closed";
  }));
  return rows;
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
