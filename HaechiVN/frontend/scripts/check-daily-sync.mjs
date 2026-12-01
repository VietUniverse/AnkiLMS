// Self-check: `node scripts/check-daily-sync.mjs` — gộp tiến độ hôm nay giữa máy và server, suất xin thêm.
import assert from "node:assert/strict";
import { mergeProgress, topUpExtra } from "../src/lib/dailyLimits.ts";

const local = { newDone: 2, reviewDone: 1, extraNew: 0, extraReview: 0, newWordIds: ["a", "b"], reviewedDueCardIds: ["x"] };
const server = { newDone: 2, reviewDone: 2, extraNew: 3, extraReview: 1, newWordIds: ["b", "c"], reviewedDueCardIds: ["x", "y"] };
const m = mergeProgress(local, server);
assert.deepEqual(m.newWordIds, ["a", "b", "c"]);
assert.equal(m.newDone, 3);
assert.equal(m.reviewDone, 2);
assert.equal(m.extraNew, 3);
assert.equal(m.extraReview, 1);
assert.equal(mergeProgress(local, null), local);

// Đã học 5, hạn mức hạ còn 3: xin thêm 2 phải ra đúng 2 suất (3 + 4 - 5).
assert.equal(3 + topUpExtra(0, 5, 3, 2) - 5, 2);
assert.equal(5 + topUpExtra(0, 5, 5, 3) - 5, 3);
assert.equal(5 + topUpExtra(3, 8, 5, 2) - 8, 2);
console.log("ok: daily sync merge + top-up");
