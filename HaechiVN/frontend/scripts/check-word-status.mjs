// Self-check: node scripts/check-word-status.mjs
import assert from "node:assert/strict";
import { classifyWords } from "../functions/api/_wordStatus.ts";

const now = new Date("2026-12-05T03:00:00Z"); // 10:00 giờ VN
const today = "2026-12-05";
const ids = new Set([1, 2, 3, 4, 5]);
const row = (cardId, state, dueDate, dueAt = null, reps = 1) => ({ cardId, state, reps, dueDate, dueAt });
const total = (c) => c.due + c.learning + c.known + c.unseen;

// Không học gì: cả 5 từ chưa học.
assert.deepEqual(classifyWords([], ids, now, today), { due: 0, learning: 0, known: 0, unseen: 5 });

const rows = [
  row(1, "review", "2026-12-30"), row(-1, "review", "2026-12-04"), // Review thuộc, Typing quá hạn -> đến hạn
  row(2, "learning", "2026-12-05", "2026-12-05T03:10:00Z"), // learning 10 phút nữa -> đang học
  row(3, "relearning", "2026-12-05", "2026-12-05T02:50:00Z"), // đã tới giờ -> đến hạn
  row(4, "review", "2026-12-20"), row(-4, "review", "2026-12-21"), // cả hai thuộc -> 1 từ đã thuộc
  row(5, "new", null, null, 0), // chưa học
  row(99, "review", "2026-12-01"), // thẻ ngoài bài -> bỏ
  row(6, "learning", "2026-12-05", null), // ngoài bài
];
const c = classifyWords(rows, ids, now, today);
assert.deepEqual(c, { due: 2, learning: 1, known: 1, unseen: 1 });
assert.equal(total(c), ids.size);

// Learning thiếu due_at: xét due_date theo ngày.
assert.deepEqual(classifyWords([row(1, "learning", "2026-12-05", null)], new Set([1]), now, today), { due: 1, learning: 0, known: 0, unseen: 0 });
assert.deepEqual(classifyWords([row(1, "learning", "2026-12-06", null)], new Set([1]), now, today), { due: 0, learning: 1, known: 0, unseen: 0 });
// Review hạn hôm nay là đến hạn dù due_at còn vài giờ (màn học xét theo ngày).
assert.deepEqual(classifyWords([row(1, "review", "2026-12-05", "2026-12-05T09:00:00Z")], new Set([1]), now, today).due, 1);
// card_id dạng chuỗi (D1 trả TEXT) vẫn khớp.
assert.equal(classifyWords([row("-2", "review", "2026-12-01")], new Set([2]), now, today).due, 1);

console.log("word status: ok");
