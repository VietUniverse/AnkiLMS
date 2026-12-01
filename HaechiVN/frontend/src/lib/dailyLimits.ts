import { useMemo } from "react";
import { readLocal, useLocalRaw, writeLocal } from "./localStore";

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
  if (typeof window !== "undefined") window.dispatchEvent(new Event("haechivn:daily-progress-updated"));
  return next;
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
  return next;
}

export function addExtraReview(count: number, limits: DailyLimits): DailyProgress {
  const p = loadProgress();
  const next = { ...p, extraReview: topUpExtra(p.extraReview ?? 0, p.reviewDone, limits.reviewPerDay, count) };
  writeLocal(PROGRESS_KEY, JSON.stringify({ date: today(), ...next }));
  return next;
}

/**
 * Lưu hạn mức người dùng nhập trong hộp "Hạn mức mỗi ngày". Hộp hiện hạn mức hôm nay (gồm phần xin thêm),
 * nên ô nào bị đổi thì số đó là hạn mức mới và bỏ phần xin thêm; ô giữ nguyên thì không đụng tới.
 * Trước đây hộp hiện 5 trong khi ô ngoài ghi /8, nhập 10 thành /13.
 */
export function saveTodayLimits(draft: DailyLimits) {
  const limits = loadLimits();
  const p = loadProgress();
  const next = { ...limits };
  const progress = { ...p };
  if (draft.newPerDay !== effectiveNewLimit(limits, p)) { next.newPerDay = draft.newPerDay; progress.extraNew = 0; }
  if (draft.reviewPerDay !== effectiveReviewLimit(limits, p)) { next.reviewPerDay = draft.reviewPerDay; progress.extraReview = 0; }
  saveLimits(next);
  writeLocal(PROGRESS_KEY, JSON.stringify({ date: today(), ...progress }));
}

/** Giới hạn ôn thực tế hôm nay (0 = không giới hạn). */
export const effectiveReviewLimit = (limits: DailyLimits, progress: DailyProgress) => (limits.reviewPerDay === 0 ? 0 : limits.reviewPerDay + (progress.extraReview ?? 0));

/** Giới hạn từ mới thực tế hôm nay (0 = không giới hạn). */
export const effectiveNewLimit = (limits: DailyLimits, progress: DailyProgress) => (limits.newPerDay === 0 ? 0 : limits.newPerDay + progress.extraNew);

/** Số thẻ còn được học hôm nay (Infinity nếu không giới hạn). */
export const remaining = (limit: number, done: number) => (limit === 0 ? Infinity : Math.max(0, limit - done));
