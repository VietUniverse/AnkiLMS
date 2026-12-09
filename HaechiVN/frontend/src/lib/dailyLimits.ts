import { useMemo } from "react";
import { readLocal, useLocalRaw, writeLocal } from "./localStore.ts";

// Giới hạn số thẻ học mỗi ngày (lưu cục bộ trên thiết bị). 0 = không giới hạn.
export type DailyLimits = { newPerDay: number; reviewPerDay: number };
// extraNew: số từ mới người học xin học thêm trong hôm nay (cộng vào giới hạn, hết ngày thì mất).
// newWordIds: từ mới đã tính hôm nay, để thẻ Review và Typing của cùng một từ chỉ trừ 1 suất kể cả khi học ở 2 lượt khác nhau.
export type DailyProgress = { newDone: number; reviewDone: number; extraNew: number; extraReview?: number; newWordIds?: string[]; reviewedCardIds?: string[]; reviewedDueCardIds?: string[] };

const LIMITS_KEY = "haechivn_daily_limits";
const PROGRESS_KEY = "haechivn_daily_progress";
// Mặc định: 5 từ mới/ngày, ôn lại 9999 (thực tế là không chặn). 0 = không giới hạn.
export const DEFAULT_LIMITS: DailyLimits = { newPerDay: 5, reviewPerDay: 9999 };
/** Số thẻ khác nhau cần học trong ngày để được điểm danh. */
export const CARDS_FOR_CHECKIN = 10;

/** Ngày hiện tại theo múi giờ Việt Nam (GMT+7), khớp với API điểm danh. */
export const vietnamToday = () => new Date(Date.now() + 7 * 60 * 60 * 1000).toISOString().slice(0, 10);

const today = vietnamToday;

const clamp = (value: unknown, fallback: number) => {
  const n = Math.floor(Number(value));
  return Number.isFinite(n) && n >= 0 ? Math.min(n, 9999) : fallback;
};

const parseLimits = (text: string | null): DailyLimits => {
  try {
    const raw = JSON.parse(text || "null");
    // reviewPerDay trước đây bị ép 0 (chưa cho sửa) nên 0 = giá trị cũ, dùng mặc định mới.
    const review = Number(raw?.reviewPerDay);
    return {
      newPerDay: clamp(raw?.newPerDay, DEFAULT_LIMITS.newPerDay),
      reviewPerDay: review > 0 ? clamp(review, DEFAULT_LIMITS.reviewPerDay) : DEFAULT_LIMITS.reviewPerDay,
    };
  } catch {
    return DEFAULT_LIMITS;
  }
};

const parseProgress = (text: string | null): DailyProgress => {
  try {
    const raw = JSON.parse(text || "null");
    if (raw?.date === today()) {
      const newWordIds = Array.isArray(raw.newWordIds) ? raw.newWordIds.filter((id: unknown): id is string => typeof id === "string") : [];
      const reviewedCardIds = Array.isArray(raw.reviewedCardIds) ? raw.reviewedCardIds.filter((id: unknown): id is string => typeof id === "string") : [];
      const reviewedDueCardIds = Array.isArray(raw.reviewedDueCardIds) ? raw.reviewedDueCardIds.filter((id: unknown): id is string => typeof id === "string") : [];
      return { newDone: clamp(raw.newDone, 0), reviewDone: clamp(raw.reviewDone, 0), extraNew: clamp(raw.extraNew, 0), extraReview: clamp(raw.extraReview, 0), newWordIds, reviewedCardIds, reviewedDueCardIds };
    }
  } catch { /* dùng giá trị mặc định */ }
  return { newDone: 0, reviewDone: 0, extraNew: 0 };
};

export const loadLimits = (): DailyLimits => parseLimits(readLocal(LIMITS_KEY));
export const loadProgress = (): DailyProgress => parseProgress(readLocal(PROGRESS_KEY));

export function saveLimits(limits: DailyLimits) {
  writeLocal(LIMITS_KEY, JSON.stringify(limits));
  schedulePush();
}

/** Mục tiêu và tiến độ hôm nay, tự cập nhật khi được ghi (server/hydrate: mặc định). */
export function useDailyLimits(): DailyLimits {
  const raw = useLocalRaw(LIMITS_KEY);
  return useMemo(() => parseLimits(raw), [raw]);
}

export function useDailyProgress(): DailyProgress {
  const raw = useLocalRaw(PROGRESS_KEY);
  return useMemo(() => parseProgress(raw), [raw]);
}

/** Ghi một từ mới (theo id từ); từ đã tính hôm nay thì bỏ qua. */
export function recordNewWord(wordId: string): DailyProgress {
  const p = loadProgress();
  const ids = p.newWordIds || [];
  if (ids.includes(wordId)) return p;
  const next = { ...p, newDone: p.newDone + 1, newWordIds: [...ids, wordId] };
  writeLocal(PROGRESS_KEY, JSON.stringify({ date: today(), ...next }));
  schedulePush();
  if (typeof window !== "undefined") window.dispatchEvent(new Event("haechivn:daily-progress-updated"));
  return next;
}

export function recordCard(isNew: boolean, cardKey?: string): DailyProgress {
  const p = loadProgress();
  if (!isNew && cardKey && p.reviewedDueCardIds?.includes(cardKey)) return p;
  const next = isNew ? { ...p, newDone: p.newDone + 1 } : {
    ...p,
    reviewDone: p.reviewDone + 1,
    reviewedDueCardIds: cardKey ? [...(p.reviewedDueCardIds || []), cardKey] : p.reviewedDueCardIds,
  };
  writeLocal(PROGRESS_KEY, JSON.stringify({ date: today(), ...next }));
  schedulePush();
  if (typeof window !== "undefined") window.dispatchEvent(new Event("haechivn:daily-progress-updated"));
  return next;
}

/** Hoàn tác lượt chấm: ghi lại tiến độ ngày đã chụp trước lượt đó (chỉ khi vẫn cùng ngày). */
export function restoreProgress(snapshot: DailyProgress): void {
  writeLocal(PROGRESS_KEY, JSON.stringify({ date: today(), ...snapshot }));
  schedulePush();
  if (typeof window !== "undefined") window.dispatchEvent(new Event("haechivn:daily-progress-updated"));
}

/** Count each rated SRS card once per Vietnam calendar day for check-in. */
export function recordReviewedCard(cardKey: string): DailyProgress {
  const progress = loadProgress();
  const ids = progress.reviewedCardIds || [];
  if (ids.includes(cardKey)) return progress;
  const next = { ...progress, reviewedCardIds: [...ids, cardKey] };
  writeLocal(PROGRESS_KEY, JSON.stringify({ date: today(), ...next }));
  return next;
}

/**
 * Suất thêm mới sau khi xin thêm `count`: tính từ số đã học, không từ hạn mức cũ. Trước đây đã học 5 mà hạn mức
 * bị hạ còn 3 thì xin thêm 2 vẫn ra 3+2-5 = 0, bấm Thêm mà không có thẻ nào.
 */
export const topUpExtra = (extra: number, done: number, base: number, count: number) =>
  Math.min(9999, Math.max(extra, done - base) + Math.max(0, Math.floor(count)));

/** Cho phép học thêm `count` từ mới trong hôm nay. */
export function addExtraNew(count: number, limits: DailyLimits): DailyProgress {
  const p = loadProgress();
  const next = { ...p, extraNew: topUpExtra(p.extraNew, p.newDone, limits.newPerDay, count) };
  writeLocal(PROGRESS_KEY, JSON.stringify({ date: today(), ...next }));
  schedulePush();
  return next;
}

export function addExtraReview(count: number, limits: DailyLimits): DailyProgress {
  const p = loadProgress();
  const next = { ...p, extraReview: topUpExtra(p.extraReview ?? 0, p.reviewDone, limits.reviewPerDay, count) };
  writeLocal(PROGRESS_KEY, JSON.stringify({ date: today(), ...next }));
  schedulePush();
  return next;
}

/**
 * Lưu hộp "Hạn mức mỗi ngày": hạn mức mặc định (mọi ngày) và phần thêm riêng hôm nay (hết ngày thì mất), tách riêng
 * để ô ngoài hiện "5 (+5)". Trước đây hộp gộp hai phần thành một số nên sửa một ô là mất phần học thêm.
 */
export function saveTodayLimits(limits: DailyLimits, extra: { extraNew: number; extraReview: number }) {
  writeLocal(PROGRESS_KEY, JSON.stringify({ date: today(), ...loadProgress(), extraNew: extra.extraNew, extraReview: extra.extraReview }));
  saveLimits(limits);
}

/** Giới hạn ôn thực tế hôm nay (0 = không giới hạn). */
export const effectiveReviewLimit = (limits: DailyLimits, progress: DailyProgress) => (limits.reviewPerDay === 0 ? 0 : limits.reviewPerDay + (progress.extraReview ?? 0));

/** Giới hạn từ mới thực tế hôm nay (0 = không giới hạn). */
export const effectiveNewLimit = (limits: DailyLimits, progress: DailyProgress) => (limits.newPerDay === 0 ? 0 : limits.newPerDay + progress.extraNew);

/** Số thẻ còn được học hôm nay (Infinity nếu không giới hạn). */
export const remaining = (limit: number, done: number) => (limit === 0 ? Infinity : Math.max(0, limit - done));

// ---- Đồng bộ theo tài khoản (cột users.daily_state). localStorage vẫn là bản làm việc, server là bản theo tài khoản.
const OWNER_KEY = "haechivn_daily_owner";
let syncUserId: string | null = null;
let pushTimer: ReturnType<typeof setTimeout> | null = null;

type ServerDaily = { limits?: unknown; progress?: unknown } | null;

/**
 * Gộp tiến độ máy này với bản trên server (cùng ngày): id từ/thẻ đã học lấy hợp, số đếm lấy lớn nhất;
 * suất xin thêm lấy theo server vì máy nào đổi cũng đã đẩy lên ngay.
 * shortcut: hai máy học cùng lúc thì suất xin thêm của máy đẩy sau thắng, nếu cần chính xác thì gộp ở server.
 */
export function mergeProgress(local: DailyProgress, server: DailyProgress | null): DailyProgress {
  if (!server) return local;
  const union = (a?: string[], b?: string[]) => [...new Set([...(a || []), ...(b || [])])];
  const newWordIds = union(local.newWordIds, server.newWordIds);
  const reviewedDueCardIds = union(local.reviewedDueCardIds, server.reviewedDueCardIds);
  return {
    ...local,
    newWordIds,
    reviewedDueCardIds,
    newDone: Math.max(local.newDone, server.newDone, newWordIds.length),
    reviewDone: Math.max(local.reviewDone, server.reviewDone, reviewedDueCardIds.length),
    extraNew: server.extraNew,
    extraReview: server.extraReview ?? 0,
  };
}

const parseServerProgress = (raw: unknown) => {
  const p = parseProgress(JSON.stringify(raw ?? null));
  // parseProgress trả mặc định khi khác ngày: không có date hôm nay thì coi như server chưa có gì.
  return (raw as { date?: unknown } | null)?.date === today() ? p : null;
};

function pushNow() {
  pushTimer = null;
  if (!syncUserId) return;
  const { reviewedCardIds: _skip, ...progress } = loadProgress(); // danh sách điểm danh không cần đồng bộ
  void _skip;
  void fetch("/api/preferences", {
    method: "PATCH", credentials: "same-origin", keepalive: true,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ dailyState: { limits: loadLimits(), progress: { date: today(), ...progress } } }),
  }).catch(() => {});
}

function schedulePush() {
  if (!syncUserId || typeof window === "undefined") return;
  if (pushTimer) clearTimeout(pushTimer);
  // Gom các lần chấm thẻ liên tiếp thành một lần ghi D1.
  pushTimer = setTimeout(pushNow, 3000);
}

/** Đẩy ngay phần còn chờ (gọi khi rời trang/ẩn tab). */
export function flushDailySync() {
  if (pushTimer) { clearTimeout(pushTimer); pushNow(); }
}

/** Bật đồng bộ cho tài khoản đã đăng nhập: tải bản server, gộp với máy này, rồi đẩy lại bản đã gộp. null = tắt. */
let syncRun = 0;
export async function startDailySync(userId: string | null) {
  // Chưa gộp xong thì chưa đẩy, kẻo ghi đè bản server bằng số của riêng máy này.
  syncUserId = null;
  const run = ++syncRun;
  if (!userId) return;
  let server: ServerDaily = null;
  try {
    const res = await fetch("/api/preferences", { credentials: "same-origin" });
    if (!res.ok) return;
    server = (await res.json()).dailyState ?? null;
  } catch { return; }
  if (run !== syncRun) return; // đã đổi tài khoản trong lúc chờ
  // Máy này đang giữ số của tài khoản khác: bỏ, chỉ lấy của tài khoản này.
  // Chưa có chủ (lần đầu sau khi có đồng bộ): giữ số đang có trên máy cho tài khoản này.
  const owner = readLocal(OWNER_KEY);
  const sameOwner = owner === null || owner === userId;
  writeLocal(OWNER_KEY, userId);
  if (server?.limits) writeLocal(LIMITS_KEY, JSON.stringify(parseLimits(JSON.stringify(server.limits))));
  else if (!sameOwner) writeLocal(LIMITS_KEY, JSON.stringify(DEFAULT_LIMITS));
  const local = sameOwner ? loadProgress() : parseProgress(null);
  writeLocal(PROGRESS_KEY, JSON.stringify({ date: today(), ...mergeProgress(local, parseServerProgress(server?.progress)) }));
  if (typeof window !== "undefined") window.dispatchEvent(new Event("haechivn:daily-progress-updated"));
  syncUserId = userId;
  pushNow();
}
