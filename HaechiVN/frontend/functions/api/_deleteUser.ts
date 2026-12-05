import type { Env } from "./_utils";

type DeleteEnv = Pick<Env, "DB" | "MEDIA">;

/** Số ngày từ lúc người dùng bấm xoá tới lúc xoá hẳn; đăng nhập lại trong khoảng này thì huỷ. */
export const ACCOUNT_DELETION_GRACE_DAYS = 30;

// Xoá tài khoản và dữ liệu do tài khoản sở hữu; dùng chung cho admin xoá người khác và cron xoá tài khoản hết hạn chờ.
// Phần lớn bảng con (card_states, study_sessions, ...) tự xoá theo ON DELETE CASCADE của users.
export async function deleteUserData(env: DeleteEnv, userId: string): Promise<{ failedMediaCleanup: number }> {
  const media = await env.DB.prepare(
    `SELECT m.assignment_id AS assignmentId, m.asset_id AS assetId
     FROM class_assignment_media m
     JOIN class_assignments a ON a.id = m.assignment_id
     LEFT JOIN classrooms c ON c.id = a.class_id
     WHERE a.created_by = ? OR c.owner_id = ?`,
  ).bind(userId, userId).all<{ assignmentId: string; assetId: string }>();

  await env.DB.batch([
    env.DB.prepare("DELETE FROM managed_lessons WHERE created_by = ?").bind(userId),
    env.DB.prepare("DELETE FROM class_assignments WHERE created_by = ?").bind(userId),
    env.DB.prepare("DELETE FROM classrooms WHERE owner_id = ?").bind(userId),
    env.DB.prepare("UPDATE users SET referred_by = NULL WHERE referred_by = ?").bind(userId),
    env.DB.prepare("DELETE FROM users WHERE id = ?").bind(userId),
  ]);

  const keys = [
    ...(media.results || []).map((asset) => `class-assignments/${asset.assignmentId}/${asset.assetId}`),
    `profile-avatars/${userId}/avatar`,
  ];
  const cleanupResults = await Promise.allSettled(keys.map((key) => env.MEDIA.delete(key)));
  return { failedMediaCleanup: cleanupResults.filter((result) => result.status === "rejected").length };
}

/** Cron: xoá hẳn tài khoản đã yêu cầu xoá quá 30 ngày mà không đăng nhập lại. */
export async function purgeExpiredDeletions(env: DeleteEnv) {
  // shortcut: tối đa 10 tài khoản mỗi lần chạy vì cron free chỉ có 50 subrequest; còn lại để hôm sau.
  const due = await env.DB.prepare(
    `SELECT id FROM users WHERE deletion_requested_at IS NOT NULL AND role != 'admin'
       AND datetime(deletion_requested_at) <= datetime('now', ?) LIMIT 10`,
  ).bind(`-${ACCOUNT_DELETION_GRACE_DAYS} days`).all<{ id: string }>();
  let deleted = 0;
  for (const { id } of due.results || []) {
    try { await deleteUserData(env, id); deleted += 1; } catch (error) { console.error("purge", id, error); }
  }
  return { deleted };
}
