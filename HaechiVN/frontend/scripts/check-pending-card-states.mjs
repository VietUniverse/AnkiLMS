// Self-check hàng đợi lượt ôn chưa lưu: node scripts/check-pending-card-states.mjs
import assert from "node:assert/strict";
import { enqueueCardState, flushCardStates, readPendingCardStates } from "../src/lib/pendingCardStates.ts";

const memory = () => {
  const map = new Map();
  return { getItem: (k) => map.get(k) ?? null, setItem: (k, v) => map.set(k, String(v)), removeItem: (k) => map.delete(k), map };
};

// Server lỗi 500: giữ cả hàng, đúng thứ tự.
const s = memory();
enqueueCardState(s, "u1", { n: 1 });
enqueueCardState(s, "u1", { n: 2 });
assert.equal(await flushCardStates(s, "u1", async () => 500), false);
assert.deepEqual(readPendingCardStates(s, "u1"), [{ n: 1 }, { n: 2 }]);

// Mất mạng (fetch ném lỗi): cũng giữ.
assert.equal(await flushCardStates(s, "u1", async () => { throw new Error("offline"); }), false);
assert.equal(readPendingCardStates(s, "u1").length, 2);

// Server chạy lại: gửi theo thứ tự rồi xoá khoá.
const sent = [];
assert.equal(await flushCardStates(s, "u1", async (b) => { sent.push(b.n); return 200; }), true);
assert.deepEqual(sent, [1, 2]);
assert.equal(s.map.size, 0);

// 400 (dữ liệu hỏng) bị bỏ để không kẹt; 401 dừng lại giữ phần còn lại.
enqueueCardState(s, "u1", { n: 3 });
enqueueCardState(s, "u1", { n: 4 });
enqueueCardState(s, "u1", { n: 5 });
const statuses = [400, 401];
assert.equal(await flushCardStates(s, "u1", async () => statuses.shift()), false);
assert.deepEqual(readPendingCardStates(s, "u1"), [{ n: 4 }, { n: 5 }]);

// Lượt mới thêm vào trong lúc đang gửi không bị mất.
const s2 = memory();
enqueueCardState(s2, "u1", { n: 1 });
const got = [];
await flushCardStates(s2, "u1", async (b) => {
  got.push(b.n);
  if (b.n === 1) enqueueCardState(s2, "u1", { n: 2 });
  return 200;
});
assert.deepEqual(got, [1, 2]);

// Hàng của user khác tách riêng; dữ liệu hỏng trong storage không làm vỡ.
enqueueCardState(s2, "u2", { n: 9 });
assert.equal(readPendingCardStates(s2, "u1").length, 0);
s2.setItem("haechivn_pending_card_states_u3", "{oops");
assert.deepEqual(readPendingCardStates(s2, "u3"), []);

console.log("check-pending-card-states: ok");
