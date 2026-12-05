// Phân loại từ của một bài tập cho giáo viên xem: đến hạn > đang học > đã thuộc; chưa có thẻ nào đã học là chưa học.
// Thẻ Review (id dương) và Typing (id âm) của cùng một từ gộp làm một; từ lấy trạng thái theo thẻ "tệ" nhất.

export type WordStateRow = { cardId: number | string; state: string; reps: number; dueDate: string | null; dueAt: string | null };
export type WordStatus = "due" | "learning" | "known";
export type WordCounts = { due: number; learning: number; known: number; unseen: number };

const RANK: Record<WordStatus, number> = { known: 0, learning: 1, due: 2 };

/** Trạng thái một thẻ đã học. Thẻ learning/relearning xét giờ (due_at), thẻ review xét ngày (giờ VN) như màn học. */
export function cardStatus(row: WordStateRow, now: Date, today: string): WordStatus | null {
  if (row.state === "new" || !(Number(row.reps) > 0)) return null;
  const shortTerm = row.state === "learning" || row.state === "relearning";
  const dueAt = shortTerm && row.dueAt ? Date.parse(row.dueAt) : NaN;
  const due = Number.isFinite(dueAt) ? dueAt <= now.getTime() : Boolean(row.dueDate) && String(row.dueDate) <= today;
  return due ? "due" : shortTerm ? "learning" : "known";
}

/** Trạng thái từng từ (theo id dương) trong tập `wordIds`; thẻ ngoài bài bị bỏ. */
export function wordStatuses(rows: WordStateRow[], wordIds: Set<number>, now: Date, today: string): Map<number, WordStatus> {
  const byWord = new Map<number, WordStatus>();
  for (const row of rows) {
    const id = Math.abs(Number(row.cardId));
    if (!wordIds.has(id)) continue;
    const status = cardStatus(row, now, today);
    if (!status) continue;
    const prev = byWord.get(id);
    if (!prev || RANK[status] > RANK[prev]) byWord.set(id, status);
  }
  return byWord;
}

export function classifyWords(rows: WordStateRow[], wordIds: Set<number>, now: Date, today: string): WordCounts {
  const counts: WordCounts = { due: 0, learning: 0, known: 0, unseen: 0 };
  const statuses = wordStatuses(rows, wordIds, now, today);
  for (const status of statuses.values()) counts[status] += 1;
  counts.unseen = wordIds.size - statuses.size;
  return counts;
}
