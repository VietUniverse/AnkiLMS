// Self-check mốc đếm hạn bài tập (functions/api/_dueDate.ts). Chạy: node scripts/check-due-anchor.mjs
import assert from "node:assert/strict";
import { resolveAssignmentDueDate as due } from "../functions/api/_dueDate.ts";

const base = { dueMode: "duration", durationDays: 3, createdAt: "2026-11-10 08:00:00" };
const none = () => null;

// Nhận bài: lúc giao; học viên vào sau thì từ ngày vào lớp.
assert.equal(due({ ...base, dueAnchor: "assigned" }, "2026-11-01 00:00:00", none), "2026-11-13");
assert.equal(due({ ...base, dueAnchor: "assigned" }, "2026-11-20 00:00:00", none), "2026-11-23");

// Xong bài mốc: chưa xong thì chưa có hạn, xong rồi thì +N ngày.
const anchored = { ...base, dueAnchor: "completed", dueAnchorId: "asg_a" };
assert.equal(due(anchored, "2026-11-01", none), "");
assert.equal(due(anchored, "2026-11-01", (id) => (id === "asg_a" ? "2026-11-15T09:00:00Z" : null)), "2026-11-18");

// Mốc độc lập với điều kiện: mở ngay (không điều kiện) nhưng hạn đếm từ lúc xong bài khác.
assert.equal(due({ ...anchored, requiresId: null }, "2026-11-01", () => "2026-11-16 10:00:00"), "2026-11-19");

// Bài cũ chưa có mốc: có điều kiện → đếm từ lúc xong bài điều kiện; không → từ lúc nhận bài.
assert.equal(due({ ...base, requiresId: "asg_r" }, "2026-11-01", (id) => (id === "asg_r" ? "2026-11-12" : null)), "2026-11-15");
assert.equal(due({ ...base }, "2026-11-01", none), "2026-11-13");

// Không phải "số ngày": giữ ngày cố định / không hạn.
assert.equal(due({ dueMode: "date", dueDate: "2026-12-01" }, null, none), "2026-12-01");
assert.equal(due({ dueMode: "none", dueDate: "" }, null, none), "");

console.log("check-due-anchor: OK");
