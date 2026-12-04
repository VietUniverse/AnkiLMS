import { Env } from "./_utils";

// Xoá tài khoản và dữ liệu do tài khoản sở hữu; dùng chung cho admin xoá người khác và người dùng tự xoá.
// Phần lớn bảng con (card_states, study_sessions, ...) tự xoá theo ON DELETE CASCADE của users.
export async function deleteUserData(env: Env, userId: string): Promise<{ failedMediaCleanup: number }> {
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
