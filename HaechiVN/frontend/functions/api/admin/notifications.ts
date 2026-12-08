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
  channels: string | null;
  push_sent: number;
  push_total: number;
  email_total: number;
  email_sent: number;
  email_failed: number;
  created_by: string | null;
  created_at: string;
};

type Channels = { inApp: boolean; push: boolean; email: boolean };

// Giới hạn số lần gọi push trong một request để không vượt hạn mức subrequest của Worker.
const MAX_PUSH_PER_REQUEST = 45;
const PUSH_BATCH = 10;
const EMAIL_BATCH = 100;
const MAX_EMAIL_PER_REQUEST = 1000;

const channelsOf = (raw: unknown): Channels => {
  const value = (raw || {}) as Record<string, unknown>;
  return {
    inApp: value.inApp !== false,
    push: value.push !== false,
    email: value.email === true,
  };
};

const escapeHtml = (text: string) => text
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#39;");

function emailContent(title: string, body: string, link: string, unsubscribeUrl: string, siteUrl: string) {
  const safeTitle = escapeHtml(title);
  const paragraphs = escapeHtml(body).split(/\n{2,}/).map((part) => `<p>${part.replace(/\n/g, "<br>")}</p>`).join("");
  const action = link
    ? `<p><a href="${escapeHtml(new URL(link, siteUrl).toString())}" style="display:inline-block;padding:12px 20px;border-radius:10px;background:#2563eb;color:#ffffff;text-decoration:none;font-weight:700">Mở HaechiVN</a></p>`
    : "";
  const html = `<div style="font-family:Arial,sans-serif;line-height:1.6;color:#172033;max-width:560px;margin:0 auto">
    <h2 style="margin:0 0 12px">${safeTitle}</h2>
    ${paragraphs}
    ${action}
    <hr style="border:none;border-top:1px solid #e2e8f0;margin:24px 0">
    <p style="font-size:12px;color:#64748b">Bạn nhận email này vì đã bật thông báo email tại HaechiVN.</p>
    <p style="font-size:12px"><a href="${escapeHtml(unsubscribeUrl)}" style="color:#64748b">Hủy nhận email thông báo</a></p>
  </div>`;
  const text = `${title}\n\n${body}${link ? `\n\nMở HaechiVN: ${new URL(link, siteUrl).toString()}` : ""}\n\nHủy nhận email: ${unsubscribeUrl}`;
  return { html, text };
}

async function sendEmails(
  env: AdminNotificationEnv,
  rows: Array<{ email: string; name: string | null; token: string }>,
  title: string,
  body: string,
  link: string,
) {
  if (!rows.length) return { sent: 0, failed: 0, skipped: 0 };
  if (!env.RESEND_API_KEY || !env.EMAIL_FROM) return { sent: 0, failed: 0, skipped: rows.length };

  const siteUrl = env.SITE_URL || "https://haechivn.com";
  const subject = `[HaechiVN] ${title}`;
  const limited = rows.slice(0, MAX_EMAIL_PER_REQUEST);
  let sent = 0;
  let failed = 0;
  for (let i = 0; i < limited.length; i += EMAIL_BATCH) {
    const chunk = limited.slice(i, i + EMAIL_BATCH);
    const emails = chunk.map((row) => {
      const unsubscribeUrl = `${siteUrl}/api/notifications?unsubscribe=${row.token}`;
      const content = emailContent(title, body, link, unsubscribeUrl, siteUrl);
      return { from: env.EMAIL_FROM, to: [row.email], subject, ...content };
    });
    try {
      const response = await fetch("https://api.resend.com/emails/batch", {
        method: "POST",
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify(emails),
      });
      if (response.ok) {
        const data = await response.json().catch(() => ({})) as { data?: unknown[] };
        sent += Array.isArray(data.data) ? data.data.length : chunk.length;
      } else {
        failed += chunk.length;
        console.error("Notification email batch failed", { status: response.status });
      }
    } catch {
      failed += chunk.length;
    }
  }
  return { sent, failed, skipped: Math.max(0, rows.length - limited.length) };
}

async function listBroadcasts(env: Env) {
  const rows = await env.DB.prepare(
    `SELECT id, title, body, link, audience, recipient_count, channels, push_sent, push_total,
            email_total, email_sent, email_failed, created_by, created_at
     FROM notification_broadcasts ORDER BY created_at DESC LIMIT 40`,
  ).all<BroadcastRow>();
  const [users, students, subscriptions, emailEligible] = await Promise.all([
    env.DB.prepare("SELECT COUNT(*) AS n FROM users").first<{ n: number }>(),
    env.DB.prepare("SELECT COUNT(*) AS n FROM users WHERE role = 'student'").first<{ n: number }>(),
    env.DB.prepare("SELECT COUNT(*) AS n FROM push_subscriptions").first<{ n: number }>(),
    env.DB.prepare("SELECT COUNT(*) AS n FROM users WHERE email_verified = 1 AND email_notifications = 1 AND (is_vip = 1 OR role = 'admin') AND email <> '' AND deletion_requested_at IS NULL")
      .first<{ n: number }>(),
  ]);
  return {
    broadcasts: rows.results || [],
    stats: {
      users: Number(users?.n) || 0,
      students: Number(students?.n) || 0,
      subscriptions: Number(subscriptions?.n) || 0,
      emailEligible: Number(emailEligible?.n) || 0,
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
 * POST /api/admin/notifications — gửi thông báo đa kênh.
 * body: { title, body?, link?, audience?: "all" | "students", channels?: { inApp, push, email } }
 */
export const onRequestPost: PagesFunction<AdminNotificationEnv> = async ({ request, env }) => {
  if (!isSameOriginRequest(request)) return errorResponse("Yêu cầu không hợp lệ.", 403);
  const admin = await authenticateAdminRequest(request, env);
  if (!admin) return errorResponse("Chỉ quản trị viên mới được truy cập.", 403);

  const payload = await request.json().catch(() => null) as
    | { title?: unknown; body?: unknown; link?: unknown; audience?: unknown; channels?: unknown }
    | null;
  const title = typeof payload?.title === "string" ? payload.title.trim() : "";
  const body = typeof payload?.body === "string" ? payload.body.trim() : "";
  const link = typeof payload?.link === "string" ? payload.link.trim() : "";
  const audience = payload?.audience === "students" ? "students" : "all";
  const channels = channelsOf(payload?.channels);
  if (!title) return errorResponse("Nhập tiêu đề thông báo.");
  if (title.length > 120) return errorResponse("Tiêu đề tối đa 120 ký tự.");
  if (body.length > 2000) return errorResponse("Nội dung tối đa 2000 ký tự.");
  if (link && (!link.startsWith("/") || link.startsWith("//") || link.length > 300)) {
    return errorResponse("Liên kết phải là đường dẫn nội bộ, ví dụ /flashcards.");
  }
  if (!channels.inApp && !channels.push && !channels.email) return errorResponse("Chọn ít nhất một kênh gửi.");
  if (channels.email && (!env.RESEND_API_KEY || !env.EMAIL_FROM)) {
    return errorResponse("Chưa cấu hình dịch vụ email. Hãy bật email trước khi gửi kênh này.", 503);
  }

  const whereOf = (alias: string) => audience === "students" ? `${alias}.role = 'student'` : "1 = 1";
  const recipients = await env.DB.prepare(`SELECT id FROM users WHERE ${whereOf("users")}`).all<{ id: string }>();
  const recipientIds = (recipients.results || []).map((row) => row.id);
  if (!recipientIds.length) return errorResponse("Không có người nhận phù hợp.");

  const broadcastId = "bc_" + crypto.randomUUID();
  if (channels.inApp) {
    // Một câu INSERT..SELECT để tạo thông báo cho mọi người nhận, tránh batch quá lớn.
    await env.DB.prepare(
      `INSERT INTO notifications (id, user_id, kind, title, body, link)
       SELECT lower(hex(randomblob(16))), id, 'admin', ?, ?, ? FROM users WHERE ${whereOf("users")}`,
    ).bind(title, body || null, link || null).run();
  }

  const pushTotalRow = await env.DB.prepare(
    `SELECT COUNT(*) AS n FROM push_subscriptions ps JOIN users u ON u.id = ps.user_id WHERE ${whereOf("u")}`,
  ).first<{ n: number }>();
  const pushTotal = Number(pushTotalRow?.n) || 0;
  let pushSent = 0;
  let pushFailed = 0;
  let pushSkipped = pushTotal;
  if (channels.push) {
    const endpoints = await env.DB.prepare(
      `SELECT ps.endpoint FROM push_subscriptions ps JOIN users u ON u.id = ps.user_id
       WHERE ${whereOf("u")} LIMIT ?`,
    ).bind(MAX_PUSH_PER_REQUEST).all<{ endpoint: string }>();
    const targets = (endpoints.results || []).map((row) => row.endpoint);
    pushSkipped = Math.max(0, pushTotal - targets.length);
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
  }

  let emailResult = { sent: 0, failed: 0, skipped: 0 };
  let emailTotal = 0;
  if (channels.email) {
    await env.DB.prepare("UPDATE users SET notification_token = lower(hex(randomblob(16))) WHERE notification_token IS NULL").run();
    const emailRows = await env.DB.prepare(
      `SELECT email, name, notification_token AS token FROM users
       WHERE ${whereOf("users")} AND email_verified = 1 AND email_notifications = 1 AND (is_vip = 1 OR role = 'admin') AND email <> '' AND deletion_requested_at IS NULL`,
    ).all<{ email: string; name: string | null; token: string }>();
    const rows = emailRows.results || [];
    emailTotal = rows.length;
    emailResult = await sendEmails(env, rows, title, body, link);
  }

  const record = env.DB.prepare(
    `INSERT INTO notification_broadcasts
       (id, title, body, link, audience, recipient_count, channels, push_sent, push_total, email_total, email_sent, email_failed, created_by)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  ).bind(
    broadcastId, title, body || null, link || null, audience, recipientIds.length,
    JSON.stringify(channels), pushSent, pushTotal, emailTotal, emailResult.sent, emailResult.failed, admin.id,
  );
  const recent = env.DB.prepare(
    `SELECT id, title, body, link, audience, recipient_count, channels, push_sent, push_total,
            email_total, email_sent, email_failed, created_by, created_at
     FROM notification_broadcasts WHERE id = ?`,
  ).bind(broadcastId);
  const [inserted] = await env.DB.batch([record, recent]);

  return jsonResponse({
    success: true,
    broadcast: (inserted?.results?.[0] as BroadcastRow | undefined) || null,
    recipients: recipientIds.length,
    pushSent,
    pushFailed,
    pushSkipped: channels.push ? pushSkipped : 0,
    emailSent: emailResult.sent,
    emailFailed: emailResult.failed,
    emailSkipped: emailResult.skipped,
    emailTotal,
  });
};
