import { Env, authenticateAdminRequest, errorResponse, isSameOriginRequest, jsonResponse } from "../_utils";
import { sendEmptyPush, type PushEnv } from "../_webpush";

type AdminNotificationEnv = Env & PushEnv;

type BroadcastRow = {
  id: string;
  title: string;
  body: string | null;
  link: string | null;
  audience: string;
  recipient_count: number;
  push_sent: number;
  push_total: number;
  created_by: string | null;
  created_at: string;
};

// Giới hạn số lần gọi push trong một request để không vượt hạn mức subrequest của Worker.
const MAX_PUSH_PER_REQUEST = 45;
const PUSH_BATCH = 10;

async function listBroadcasts(env: Env) {
  const rows = await env.DB.prepare(
    `SELECT id, title, body, link, audience, recipient_count, push_sent, push_total, created_by, created_at
     FROM notification_broadcasts ORDER BY created_at DESC LIMIT 40`,
  ).all<BroadcastRow>();
  const [users, students, subscriptions] = await Promise.all([
    env.DB.prepare("SELECT COUNT(*) AS n FROM users").first<{ n: number }>(),
    env.DB.prepare("SELECT COUNT(*) AS n FROM users WHERE role = 'student'").first<{ n: number }>(),
    env.DB.prepare("SELECT COUNT(*) AS n FROM push_subscriptions").first<{ n: number }>(),
  ]);
  return {
    broadcasts: rows.results || [],
    stats: {
      users: Number(users?.n) || 0,
      students: Number(students?.n) || 0,
      subscriptions: Number(subscriptions?.n) || 0,
    },
  };
}

/** GET /api/admin/notifications — lịch sử gửi + số người/thiết bị. */
export const onRequestGet: PagesFunction<AdminNotificationEnv> = async ({ request, env }) => {
  const admin = await authenticateAdminRequest(request, env);
  if (!admin) return errorResponse("Chỉ quản trị viên mới được truy cập.", 403);
  return jsonResponse(await listBroadcasts(env));
};

/**
 * POST /api/admin/notifications — gửi thông báo trong ứng dụng và push (best-effort).
 * body: { title, body?, link?, audience?: "all" | "students" }
 */
export const onRequestPost: PagesFunction<AdminNotificationEnv> = async ({ request, env }) => {
  if (!isSameOriginRequest(request)) return errorResponse("Yêu cầu không hợp lệ.", 403);
  const admin = await authenticateAdminRequest(request, env);
  if (!admin) return errorResponse("Chỉ quản trị viên mới được truy cập.", 403);

  const payload = await request.json().catch(() => null) as
    | { title?: unknown; body?: unknown; link?: unknown; audience?: unknown }
    | null;
  const title = typeof payload?.title === "string" ? payload.title.trim() : "";
  const body = typeof payload?.body === "string" ? payload.body.trim() : "";
  const link = typeof payload?.link === "string" ? payload.link.trim() : "";
  const audience = payload?.audience === "students" ? "students" : "all";
  if (!title) return errorResponse("Nhập tiêu đề thông báo.");
  if (title.length > 120) return errorResponse("Tiêu đề tối đa 120 ký tự.");
  if (body.length > 500) return errorResponse("Nội dung tối đa 500 ký tự.");
  if (link && (!link.startsWith("/") || link.startsWith("//") || link.length > 300)) {
    return errorResponse("Liên kết phải là đường dẫn nội bộ, ví dụ /flashcards.");
  }

  const filterSql = audience === "students" ? "WHERE role = 'student'" : "";
  const recipients = await env.DB.prepare(`SELECT id FROM users ${filterSql}`).all<{ id: string }>();
  const recipientIds = (recipients.results || []).map((row) => row.id);
  if (!recipientIds.length) return errorResponse("Không có người nhận phù hợp.");

  const broadcastId = "bc_" + crypto.randomUUID();
  // Một câu INSERT..SELECT để tạo thông báo cho mọi người nhận, tránh batch quá lớn.
  await env.DB.prepare(
    `INSERT INTO notifications (id, user_id, kind, title, body, link)
     SELECT lower(hex(randomblob(16))), id, 'admin', ?, ?, ? FROM users ${filterSql}`,
  ).bind(title, body || null, link || null).run();

  // Push chỉ gửi cho người có đăng ký trình duyệt; không chặn nếu vượt hạn mức.
  const endpoints = await env.DB.prepare(
    `SELECT ps.endpoint FROM push_subscriptions ps JOIN users u ON u.id = ps.user_id ${filterSql ? "WHERE u.role = 'student'" : ""}
     LIMIT ?`,
  ).bind(MAX_PUSH_PER_REQUEST).all<{ endpoint: string }>();
  const targets = (endpoints.results || []).map((row) => row.endpoint);
  let pushSent = 0;
  let pushFailed = 0;
  if (env.VAPID_PUBLIC_KEY && env.VAPID_PRIVATE_KEY) {
    for (let i = 0; i < targets.length; i += PUSH_BATCH) {
      await Promise.all(targets.slice(i, i + PUSH_BATCH).map(async (endpoint) => {
        try {
          if (await sendEmptyPush(env, endpoint)) pushSent += 1;
          else {
            pushFailed += 1;
            await env.DB.prepare("DELETE FROM push_subscriptions WHERE endpoint = ?").bind(endpoint).run();
          }
        } catch {
          pushFailed += 1;
        }
      }));
    }
  }
  const pushTotal = await env.DB.prepare(
    `SELECT COUNT(*) AS n FROM push_subscriptions ps JOIN users u ON u.id = ps.user_id ${filterSql ? "WHERE u.role = 'student'" : ""}`,
  ).first<{ n: number }>();

  const record = env.DB.prepare(
    `INSERT INTO notification_broadcasts (id, title, body, link, audience, recipient_count, push_sent, push_total, created_by)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  ).bind(broadcastId, title, body || null, link || null, audience, recipientIds.length, pushSent, Number(pushTotal?.n) || 0, admin.id);
  const recent = env.DB.prepare(
    `SELECT id, title, body, link, audience, recipient_count, push_sent, push_total, created_by, created_at
     FROM notification_broadcasts WHERE id = ?`,
  ).bind(broadcastId);
  const [inserted] = await env.DB.batch([record, recent]);

  return jsonResponse({
    success: true,
    broadcast: (inserted?.results?.[0] as BroadcastRow | undefined) || null,
    recipients: recipientIds.length,
    pushSent,
    pushFailed,
    pushSkipped: Math.max(0, (Number(pushTotal?.n) || 0) - targets.length),
  });
};
