// Hàng đợi lượt ôn chưa lưu được lên server (mất mạng, D1 lỗi): giữ trong localStorage theo user, gửi lại đúng thứ tự.
type KeyValueStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;

const PREFIX = "haechivn_pending_card_states_";
// shortcut: quá mức này thì bỏ lượt cũ nhất cho khỏi đầy localStorage; cần hơn thì chuyển sang IndexedDB.
const MAX_PENDING = 5000;

const keyOf = (userId: string) => PREFIX + userId;

export function readPendingCardStates(storage: KeyValueStorage, userId: string): unknown[] {
  try {
    const parsed = JSON.parse(storage.getItem(keyOf(userId)) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writePending(storage: KeyValueStorage, userId: string, queue: unknown[]) {
  if (queue.length) storage.setItem(keyOf(userId), JSON.stringify(queue.slice(-MAX_PENDING)));
  else storage.removeItem(keyOf(userId));
}

export function enqueueCardState(storage: KeyValueStorage, userId: string, body: unknown) {
  writePending(storage, userId, [...readPendingCardStates(storage, userId), body]);
}

/** Gửi lần lượt từ đầu hàng. Trả true khi hàng trống, false khi phải dừng chờ lần sau. */
export async function flushCardStates(storage: KeyValueStorage, userId: string, post: (body: unknown) => Promise<number>): Promise<boolean> {
  for (;;) {
    const queue = readPendingCardStates(storage, userId);
    if (!queue.length) return true;
    let status: number;
    try {
      status = await post(queue[0]);
    } catch {
      return false;
    }
    // Server/mạng/phiên lỗi: giữ nguyên để gửi lại. 4xx khác là dữ liệu hỏng, gửi lại cũng không qua nên bỏ cho khỏi kẹt cả hàng.
    if (status === 401 || status === 408 || status === 429 || status >= 500) return false;
    // Đọc lại: trong lúc gửi có thể đã thêm lượt mới vào cuối hàng.
    writePending(storage, userId, readPendingCardStates(storage, userId).slice(1));
  }
}
