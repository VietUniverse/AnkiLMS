import type { Env } from "./_utils";

/**
 * Tiến độ bài tập lớp phải tính cả những thẻ đã được ôn ngoài phiên bài tập.
 * Trạng thái FSRS dùng chung theo (user, deck, thẻ), nên nếu chỉ ghi tiến độ khi
 * mở đúng link bài tập thì thẻ đã học ở tab Ôn tập sẽ không bao giờ được cộng,
 * khiến bài không thể hoàn thành và bài sau bị khoá vĩnh viễn.
 */

type AssignmentRow = {
  id: string;
  deckJson: string;
  totalCards: number;
  assignedUserIds: string | null;
};

export type AssignmentProgressCounts = {
  reviewedCards: number;
  totalCards: number;
  correctCards: number;
  lastStudiedAt: string | null;
  completed: boolean;
};

function parseAssignedUserIds(raw: string | null): string[] | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === "string") : null;
  } catch {
    return null;
  }
}

export async function syncAssignmentProgress(
  env: Env,
  assignmentId: string,
  userId: string,
  totalCards: number,
): Promise<AssignmentProgressCounts> {
  const counts = await env.DB.prepare(
    `SELECT COUNT(*) AS reviewedCards, COALESCE(SUM(correct), 0) AS correctCards, MAX(reviewed_at) AS lastStudiedAt
     FROM class_assignment_card_progress WHERE assignment_id = ? AND user_id = ?`,
  ).bind(assignmentId, userId).first<{ reviewedCards: number; correctCards: number; lastStudiedAt: string | null }>();
  const reviewedCards = Number(counts?.reviewedCards) || 0;
  const correctCards = Number(counts?.correctCards) || 0;
  const lastStudiedAt = counts?.lastStudiedAt || null;
  const total = totalCards > 0 ? totalCards : 0;
  await env.DB.prepare(
    `INSERT INTO assignment_progress (assignment_id, user_id, xp_earned, reviewed_cards, total_cards, correct_cards, last_studied_at, completed_at)
     VALUES (?, ?, 0, ?, ?, ?, ?, CASE WHEN ? >= ? AND ? > 0 THEN CURRENT_TIMESTAMP ELSE NULL END)
     ON CONFLICT(assignment_id, user_id) DO UPDATE SET
       reviewed_cards = excluded.reviewed_cards, total_cards = excluded.total_cards,
       correct_cards = excluded.correct_cards, last_studied_at = excluded.last_studied_at,
       completed_at = CASE WHEN excluded.reviewed_cards >= excluded.total_cards AND excluded.total_cards > 0
         THEN COALESCE(assignment_progress.completed_at, CURRENT_TIMESTAMP) ELSE NULL END`,
  ).bind(
    assignmentId, userId, reviewedCards, total, correctCards, lastStudiedAt,
    reviewedCards, total, total,
  ).run();
  return {
    reviewedCards,
    totalCards: total,
    correctCards,
    lastStudiedAt,
    completed: total > 0 && reviewedCards >= total,
  };
}

/**
 * Gọi sau mỗi lần lưu trạng thái thẻ: nếu thẻ thuộc một bài tập lớp mà học viên
 * được giao (và tên bộ thẻ khớp), cộng ngay vào tiến độ bài để việc ôn ngoài
 * phiên bài tập không bị mất.
 */
export async function recordStudiedCardForAssignments(
  env: Env,
  userId: string,
  deckId: string,
  cardId: number,
  correct: boolean,
): Promise<void> {
  if (!deckId || !Number.isSafeInteger(cardId) || cardId <= 0) return;
  const rows = await env.DB.prepare(
    `SELECT a.id, a.deck_json AS deckJson, a.total_cards AS totalCards, a.assigned_user_ids AS assignedUserIds
     FROM class_assignments a
     JOIN classroom_members cm ON cm.class_id = a.class_id AND cm.user_id = ? AND cm.status = 'approved'
     JOIN users u ON u.id = cm.user_id
     WHERE a.deck_name = ? AND u.role = 'student'`,
  ).bind(userId, deckId).all<AssignmentRow>();
  const assignments = rows.results || [];
  if (!assignments.length) return;
  for (const assignment of assignments) {
    let deck: Array<{ id?: number | string }> = [];
    try {
      deck = JSON.parse(assignment.deckJson || "[]");
    } catch {
      continue;
    }
    if (!deck.some((card) => Number(card.id) === cardId)) continue;
    const recipients = parseAssignedUserIds(assignment.assignedUserIds);
    if (recipients && !recipients.includes(userId)) continue;
    await env.DB.prepare(
      `INSERT INTO class_assignment_card_progress (assignment_id, user_id, card_id, correct, reviewed_at)
       VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP)
       ON CONFLICT(assignment_id, user_id, card_id) DO UPDATE SET
         correct = MAX(class_assignment_card_progress.correct, excluded.correct), reviewed_at = CURRENT_TIMESTAMP`,
    ).bind(assignment.id, userId, cardId, correct ? 1 : 0).run();
    await syncAssignmentProgress(env, assignment.id, userId, assignment.totalCards || deck.length);
  }
}
