import { createEmptyCard, dateChrono, default_w, defineScheduler, fsrs, Rating, State, type StepUnit } from "ts-fsrs";
import {
  schedulerDesiredRetentionMiddleware,
  schedulerFuzzingMiddleware,
  schedulerStatsMiddleware,
  schedulerScheduledDaysMiddleware,
  schedulerLearningStepsMiddleware,
  schedulerMaximumIntervalMiddleware,
  schedulerMonotonicIntervalMiddleware,
} from "ts-fsrs/middlewares";
import { FSRS7Model, migrateFSRS7Parameters } from "ts-fsrs/models/fsrs-7";
import type { AnkiScheduleMetadata } from "./ankiParser";

export type FSRSRating = "again" | "hard" | "good" | "easy";
export type FSRSModel = "fsrs-6" | "fsrs-7";

export interface FSRSReviewLog {
  rating: number;
  state: number;
  due: string;
  stability: number;
  difficulty: number;
  elapsed_days: number;
  last_elapsed_days: number;
  scheduled_days: number;
  review: string;
}

/** Persisted adapter shape kept stable so existing local and server review data migrates in place. */
export interface FSRSState {
  interval: number;
  easeFactor: number;
  reps: number;
  lapses: number;
  state: "new" | "learning" | "review" | "relearning";
  dueDate: string;
  stability: number;
  difficulty: number;
  /** FSRS-7 dual-trace fast memory. Only meaningful when fsrsModel is "fsrs-7". */
  stabilityFast?: number;
  /** Which scheduler produced this state. Existing cards stay "fsrs-6". */
  fsrsModel?: FSRSModel;
  lastReview: string | null;
  /** Last persisted change, used to reconcile progress across devices. */
  updatedAt?: string;
  dueAt?: string;
  /** Index of the current learning step (0-based). Persisted so "Good" can graduate a card. */
  learningSteps?: number;
  fsrsVersion?: string;
  /** Original Anki preset retained for subsequent scheduling after import. */
  schedulerConfig?: Record<string, unknown>;
  /** Review log generated on the latest rating, used for FSRS training/optimization. */
  lastReviewLog?: FSRSReviewLog;
}

export const FSRS45_DEFAULTS = {
  version: "ts-fsrs@6.0.1/fsrs-6",
  desiredRetention: 0.9,
  maxInterval: 36_500,
  // Fuzz như Anki: xê dịch nhẹ khoảng ôn từ 2,5 ngày trở lên (±5–15%) để thẻ học cùng buổi
  // không dồn về cùng một ngày. ts-fsrs lấy hạt giống từ thời điểm chấm + reps + trí nhớ
  // nên cùng một lần chấm luôn ra cùng một ngày (tải lại trang không nhảy ngày).
  enableFuzz: true,
} as const;

export const FSRS7_DEFAULTS = {
  version: "ts-fsrs@6.0.1/fsrs-7",
  desiredRetention: 0.9,
  maxInterval: 36_500,
  enableFuzz: true,
  learningSteps: ["1m", "10m"] as StepUnit[],
  relearningSteps: ["10m"] as StepUnit[],
  // Keep the familiar 1m/10m first-day flow instead of letting the model jump
  // straight to a multi-day interval on the first "Good".
  allowModelOverride: false,
} as const;

const scheduler = fsrs({
  request_retention: FSRS45_DEFAULTS.desiredRetention,
  maximum_interval: FSRS45_DEFAULTS.maxInterval,
  enable_fuzz: FSRS45_DEFAULTS.enableFuzz,
  enable_short_term: true,
});

const ratingMap = {
  again: Rating.Again,
  hard: Rating.Hard,
  good: Rating.Good,
  easy: Rating.Easy,
} as const;

const fsrs7Definition = defineScheduler({ model: FSRS7Model, chrono: dateChrono }).use(
  schedulerDesiredRetentionMiddleware,
  schedulerFuzzingMiddleware,
  schedulerStatsMiddleware,
  schedulerScheduledDaysMiddleware,
  schedulerLearningStepsMiddleware,
  schedulerMaximumIntervalMiddleware,
  schedulerMonotonicIntervalMiddleware,
);

type Fsrs7Scheduler = ReturnType<typeof fsrs7Definition.create>;
const fsrs7Cache = new Map<string, Fsrs7Scheduler>();

function normalizeSteps(value: unknown, fallback: StepUnit[]): StepUnit[] {
  if (!Array.isArray(value) || !value.length) return fallback;
  const steps = value
    .map((step) => (typeof step === "string" ? step.trim() : `${Math.max(1, Number(step) || 1)}m`))
    .filter((step): step is StepUnit => Boolean(step) && /^\d+(\.\d+)?[mhd]$/.test(step));
  return steps.length ? steps : fallback;
}

function fsrs7Scheduler(options: {
  desiredRetention: number;
  maximumInterval: number;
  learningSteps: StepUnit[];
  relearningSteps: StepUnit[];
  weights?: number[];
  enableFuzz: boolean;
}): Fsrs7Scheduler {
  const key = JSON.stringify(options);
  const cached = fsrs7Cache.get(key);
  if (cached) return cached;
  const weights = options.weights && options.weights.length === 34
    ? migrateFSRS7Parameters(options.weights)
    : migrateFSRS7Parameters(undefined);
  const created = fsrs7Definition.create({
    config: {
      fractionalDays: true,
      weights,
      enableShortTerm: true,
      desiredRetention: options.desiredRetention,
      learningSteps: options.learningSteps,
      relearningSteps: options.relearningSteps,
      allowModelOverride: FSRS7_DEFAULTS.allowModelOverride,
      enableFuzz: options.enableFuzz,
      maximumInterval: options.maximumInterval,
      clearStatsOnForget: true,
    },
  });
  if (fsrs7Cache.size > 24) fsrs7Cache.clear();
  fsrs7Cache.set(key, created);
  return created;
}

export function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Learning steps can be due later today; compare their exact time, not only the calendar day. */
export function isFSRSCardDue(state: FSRSState, now = new Date()): boolean {
  if ((state.state === "learning" || state.state === "relearning") && state.dueAt) {
    const dueAt = new Date(state.dueAt).getTime();
    if (Number.isFinite(dueAt)) return dueAt <= now.getTime();
  }
  return state.dueDate <= formatLocalDate(now);
}

function legacyStateToFsrs(state: FSRSState["state"] | undefined): State {
  if (state === "review") return State.Review;
  if (state === "relearning") return State.Relearning;
  if (state === "learning") return State.Learning;
  return State.New;
}

function resumeLearningStep(current: Partial<FSRSState>): number {
  if (current.learningSteps !== undefined) {
    return Math.max(0, Math.floor(Number(current.learningSteps) || 0));
  }
  // Records written before the step index was persisted always restarted at
  // step 0, which is why cards never graduated. Those cards already repeated
  // that step at least `reps` times, so resume them at the following step and
  // let one more "Good" promote them to Review.
  return current.state === "learning" && (current.reps ?? 0) > 0 ? 1 : 0;
}

/** lastReview thường là chuỗi ngày "YYYY-MM-DD". new Date() hiểu nó là 00:00 UTC, tức là có thể nằm SAU "bây giờ"
 * ở múi giờ lệch về phía đông (ví dụ GMT+9 rạng sáng), làm ts-fsrs báo "Invalid delta_t -1". Đọc theo giờ địa phương và không cho vượt quá now. */
function parseLastReviewDate(current: Partial<FSRSState>, now: Date): Date | undefined {
  const parsedReview = current.lastReview
    ? /^\d{4}-\d{2}-\d{2}$/.test(current.lastReview)
      ? new Date(Number(current.lastReview.slice(0, 4)), Number(current.lastReview.slice(5, 7)) - 1, Number(current.lastReview.slice(8, 10)))
      : new Date(current.lastReview)
    : undefined;
  return parsedReview && parsedReview.getTime() > now.getTime() ? new Date(now) : parsedReview;
}

function toFsrsCard(current: Partial<FSRSState>, now: Date) {
  const emptyCard = createEmptyCard(now);
  const lastReview = parseLastReviewDate(current, now);
  const due = current.dueAt
    ? new Date(current.dueAt)
    : current.dueDate
      ? new Date(`${current.dueDate}T23:59:00`)
      : now;
  const state = legacyStateToFsrs(current.state);
  const stability = Number.isFinite(current.stability) && (current.stability ?? 0) > 0
    ? current.stability!
    : Math.max(0, current.interval || 0);
  // ts-fsrs rejects a New card that carries memory values (difficulty > 0 with
  // stability 0). Imported Anki cards that were never studied map to exactly
  // that shape, so keep a fresh card's memory empty until the first rating.
  const emptyMemory = state === State.New && stability <= 0;

  return {
    ...emptyCard,
    due: Number.isNaN(due.getTime()) ? now : due,
    stability,
    difficulty: emptyMemory
      ? 0
      : Number.isFinite(current.difficulty) && (current.difficulty ?? 0) > 0
        ? current.difficulty!
        : 5,
    elapsed_days: lastReview && !Number.isNaN(lastReview.getTime())
      ? Math.max(0, Math.floor((now.getTime() - lastReview.getTime()) / 86_400_000))
      : Math.max(0, current.interval || 0),
    scheduled_days: Math.max(0, current.interval || 0),
    learning_steps: resumeLearningStep(current),
    reps: Math.max(0, current.reps || 0),
    lapses: Math.max(0, current.lapses || 0),
    state,
    ...(lastReview && !Number.isNaN(lastReview.getTime()) ? { last_review: lastReview } : {}),
  };
}

function presetNumber(config: Record<string, unknown> | undefined, keys: string[], fallback: number): number {
  for (const key of keys) {
    const value = Number(config?.[key]);
    if (Number.isFinite(value) && value > 0) return value;
  }
  return fallback;
}

function presetSteps(config: Record<string, unknown> | undefined, key: "new" | "lapse"): string[] | undefined {
  const section = config?.[key] as Record<string, unknown> | undefined;
  const raw = section?.delays;
  if (!Array.isArray(raw)) return undefined;
  return raw.map((value) => {
    const minutes = Math.max(1, Number(value) || 1);
    if (minutes % 1440 === 0) return `${minutes / 1440}d`;
    if (minutes % 60 === 0) return `${minutes / 60}h`;
    return `${minutes}m`;
  });
}

/** Convert Anki's collection-day / learning-second scheduler values to this app's date shape. */
export function ankiScheduleToFSRSState(schedule: AnkiScheduleMetadata, now = new Date()): FSRSState {
  const latestReviewDate = schedule.data ? parseFsrsData(schedule.data) : undefined;
  const preset = schedule.schedulerConfig;
  const nestedFsrs = (preset?.config as Record<string, unknown> | undefined) || (preset?.fsrs as Record<string, unknown> | undefined) || preset;
  const presetConfig = (preset?.config as Record<string, unknown> | undefined) || preset;
  const rawData = schedule.data ? safeJson(schedule.data) : undefined;
  const stability = finitePositive(rawData?.s) || Math.max(0, schedule.interval);
  const difficulty = finitePositive(rawData?.d) || 5;
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const collectionDay = schedule.collectionCreatedAt
    ? Math.floor((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(new Date(schedule.collectionCreatedAt).getFullYear(), new Date(schedule.collectionCreatedAt).getMonth(), new Date(schedule.collectionCreatedAt).getDate())) / 86_400_000)
    : schedule.due;
  const effectiveDue = schedule.queue < 0 ? schedule.originalDue || schedule.due : schedule.due;
  let dueAt: Date;
  if ((schedule.queue === 1 || schedule.queue < 0 && schedule.cardType === 1) && effectiveDue > 0) dueAt = new Date(effectiveDue * 1000);
  else if (schedule.queue === 2 || schedule.queue === 3 || schedule.queue < 0 && schedule.cardType === 2) {
    dueAt = new Date(today);
    dueAt.setDate(dueAt.getDate() + Math.max(-36500, Math.min(36500, effectiveDue - collectionDay)));
    dueAt.setHours(23, 59, 0, 0);
  } else dueAt = today;
  const history = (schedule as AnkiScheduleMetadata & { lastReview?: string }).lastReview;
  const retention = Number(nestedFsrs?.desired_retention ?? nestedFsrs?.desiredRetention ?? nestedFsrs?.requestRetention ?? nestedFsrs?.request_retention ?? preset?.desiredRetention ?? preset?.request_retention);
  const maxInterval = presetNumber(presetConfig, ["maximum_review_interval", "maximum_interval", "maxInterval"], presetNumber(presetConfig?.rev as Record<string, unknown> | undefined, ["maxIvl"], FSRS45_DEFAULTS.maxInterval));
  const params = nestedFsrs?.fsrs_params_5 ?? nestedFsrs?.fsrs_params_4 ?? nestedFsrs?.fsrs_params_6 ?? nestedFsrs?.parameters ?? nestedFsrs?.params ?? nestedFsrs?.w;
  const learningSteps = Array.isArray(presetConfig?.learn_steps)
    ? presetConfig.learn_steps.map((step) => `${Math.max(1, Number(step) || 1)}m`)
    : presetSteps(presetConfig, "new");
  const relearningSteps = Array.isArray(presetConfig?.relearn_steps)
    ? presetConfig.relearn_steps.map((step) => `${Math.max(1, Number(step) || 1)}m`)
    : presetSteps(presetConfig, "lapse");
  const schedulerConfig: Record<string, unknown> = {
    ...(Number.isFinite(retention) && retention > 0 ? { desiredRetention: retention } : {}),
    maximum_interval: maxInterval,
    ...(Array.isArray(params) && params.length === default_w.length ? { w: params } : {}),
    ...(learningSteps ? { learning_steps: learningSteps } : {}),
    ...(relearningSteps ? { relearning_steps: relearningSteps } : {}),
  };
  return {
    interval: schedule.queue === 1
      ? Math.max(0, (effectiveDue * 1000 - now.getTime()) / 86_400_000)
      : Math.max(0, Math.abs(schedule.interval)),
    easeFactor: schedule.factor > 0 ? schedule.factor / 1000 : 2.5,
    reps: Math.max(0, schedule.reps),
    lapses: Math.max(0, schedule.lapses),
    state: schedule.queue === 0 || schedule.cardType === 0 ? "new" : schedule.queue === 1 || schedule.queue === 3 || schedule.cardType === 1 ? "learning" : "review",
    dueDate: formatLocalDate(dueAt),
    dueAt: dueAt.toISOString(),
    stability,
    difficulty,
    lastReview: history || latestReviewDate || null,
    schedulerConfig,
    fsrsVersion: FSRS45_DEFAULTS.version,
  };
}

function safeJson(raw: string): Record<string, unknown> | undefined {
  try { return JSON.parse(raw) as Record<string, unknown>; } catch { return undefined; }
}

function finitePositive(value: unknown): number | undefined {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : undefined;
}

function parseFsrsData(raw: string): string | undefined {
  const value = safeJson(raw);
  const timestamp = Number(value?.lr ?? value?.lastReview ?? value?.last_review);
  if (Number.isFinite(timestamp) && timestamp > 0) {
    const date = new Date(timestamp < 10_000_000_000 ? timestamp * 1000 : timestamp);
    if (!Number.isNaN(date.getTime())) return formatLocalDate(date);
  }
  return undefined;
}

/** New cards may opt into FSRS-7; any card that already has study history stays on FSRS-6. */
export function resolveFSRSModel(current: Partial<FSRSState>, fsrs7Enabled: boolean): FSRSModel {
  if (current.fsrsModel === "fsrs-7" || current.fsrsModel === "fsrs-6") return current.fsrsModel;
  if ((current.reps ?? 0) > 0 || (current.state !== undefined && current.state !== "new")) return "fsrs-6";
  return fsrs7Enabled ? "fsrs-7" : "fsrs-6";
}

function fsrsStateToLegacy(state: State): FSRSState["state"] {
  if (state === State.Review) return "review";
  if (state === State.Relearning) return "relearning";
  if (state === State.Learning) return "learning";
  return "new";
}

/** FSRS-7 dual-trace scheduler. Only fresh cards (or cards already labelled fsrs-7) reach this path. */
function calculateFSRS7(
  rating: FSRSRating,
  current: Partial<FSRSState>,
  now: Date,
  desiredRetention: number,
): FSRSState {
  const importedConfig = current.schedulerConfig;
  const desiredRetentionFromPreset = Number(importedConfig?.desiredRetention ?? importedConfig?.request_retention);
  const retention = Number.isFinite(desiredRetentionFromPreset) && desiredRetentionFromPreset > 0
    ? Math.min(0.99, Math.max(0.7, desiredRetentionFromPreset))
    : Math.min(0.99, Math.max(0.7, desiredRetention));
  const maximumInterval = presetNumber(importedConfig, ["maximum_interval", "maxInterval"], FSRS7_DEFAULTS.maxInterval);
  const learningSteps = normalizeSteps(importedConfig?.learning_steps, [...FSRS7_DEFAULTS.learningSteps]);
  const relearningSteps = normalizeSteps(importedConfig?.relearning_steps, [...FSRS7_DEFAULTS.relearningSteps]);
  const importedWeights = Array.isArray(importedConfig?.w) && importedConfig.w.length === 34
    ? importedConfig.w.map((value) => Number(value)).filter((value) => Number.isFinite(value))
    : undefined;
  const scheduler = fsrs7Scheduler({
    desiredRetention: retention,
    maximumInterval,
    learningSteps,
    relearningSteps,
    weights: importedWeights,
    enableFuzz: FSRS7_DEFAULTS.enableFuzz,
  });

  const previousState = legacyStateToFsrs(current.state);
  const lastReview = parseLastReviewDate(current, now);
  const dueAt = current.dueAt
    ? new Date(current.dueAt)
    : current.dueDate
      ? new Date(`${current.dueDate}T23:59:00`)
      : now;
  const fresh = previousState === State.New;
  const stability = fresh
    ? 0
    : Number.isFinite(current.stability) && (current.stability ?? 0) > 0
      ? current.stability!
      : Math.max(0.1, current.interval || 0);
  const stabilityFast = fresh
    ? 0
    : Number.isFinite(current.stabilityFast) && (current.stabilityFast ?? 0) > 0
      ? current.stabilityFast!
      : stability;
  const difficulty = fresh
    ? 0
    : Number.isFinite(current.difficulty) && (current.difficulty ?? 0) > 0
      ? current.difficulty!
      : 5;
  const previousCard = fsrs7Definition.schema.card.parse({
    cardId: "haechivn",
    dueAt: Number.isNaN(dueAt.getTime()) ? now : dueAt,
    lastReviewAt: lastReview ?? null,
    stability,
    stabilityFast,
    difficulty,
    state: previousState,
    scheduleStatus: fresh ? "new" : previousState === State.Review ? "review" : "learning",
    scheduledDays: fresh ? 0 : Math.max(0, current.interval || 0),
    learningStep: resumeLearningStep(current),
    reps: Math.max(0, current.reps || 0),
    lapses: Math.max(0, current.lapses || 0),
  });

  const { card, revlog } = scheduler.review({ card: previousCard, now, grade: ratingMap[rating] });
  const previousLastReview = revlog.lastReviewAt ? new Date(revlog.lastReviewAt) : null;
  const elapsedDays = previousLastReview
    ? Math.max(0, (now.getTime() - previousLastReview.getTime()) / 86_400_000)
    : 0;

  const lastReviewLog: FSRSReviewLog = {
    rating: revlog.rating,
    state: revlog.state,
    due: new Date(revlog.dueAt).toISOString(),
    stability: Number(revlog.stability.toFixed(4)),
    difficulty: Number(revlog.difficulty.toFixed(4)),
    elapsed_days: Number(elapsedDays.toFixed(4)),
    last_elapsed_days: Number(elapsedDays.toFixed(4)),
    scheduled_days: Number(revlog.scheduledDays.toFixed(4)),
    review: new Date(revlog.reviewTime).toISOString(),
  };

  return {
    interval: Math.max(0, Math.round(card.scheduledDays)),
    easeFactor: current.easeFactor || 2.5,
    reps: card.reps,
    lapses: card.lapses,
    state: fsrsStateToLegacy(card.state),
    dueDate: formatLocalDate(card.dueAt),
    dueAt: card.dueAt.toISOString(),
    stability: Number(card.stability.toFixed(4)),
    stabilityFast: Number(card.stabilityFast.toFixed(4)),
    difficulty: Number(card.difficulty.toFixed(4)),
    learningSteps: card.learningStep,
    lastReview: formatLocalDate(now),
    fsrsModel: "fsrs-7",
    fsrsVersion: FSRS7_DEFAULTS.version,
    ...(importedConfig ? { schedulerConfig: importedConfig } : {}),
    lastReviewLog,
  };
}

/** Schedule the next review while preserving the existing FSRS-6 card state. */
export function calculateFSRS45(
  rating: FSRSRating,
  current: Partial<FSRSState> = {},
  now = new Date(),
  desiredRetention: number = FSRS45_DEFAULTS.desiredRetention,
  options?: { fsrs7?: boolean },
): FSRSState {
  if (resolveFSRSModel(current, options?.fsrs7 === true) === "fsrs-7") {
    return calculateFSRS7(rating, current, now, desiredRetention);
  }
  const retention = Math.min(0.99, Math.max(0.7, desiredRetention));
  const importedConfig = current.schedulerConfig;
  const desiredRetentionFromPreset = Number(importedConfig?.desiredRetention ?? importedConfig?.request_retention);
  const effectiveRetention = Number.isFinite(desiredRetentionFromPreset) && desiredRetentionFromPreset > 0
    ? Math.min(0.99, Math.max(0.7, desiredRetentionFromPreset))
    : retention;
  const schedulerOptions: Record<string, unknown> = {
    request_retention: effectiveRetention,
    maximum_interval: presetNumber(importedConfig, ["maximum_interval", "maxInterval"], FSRS45_DEFAULTS.maxInterval),
    enable_fuzz: FSRS45_DEFAULTS.enableFuzz,
    enable_short_term: true,
  };
  // FSRS-7 weights have 34 entries and cannot be used by the legacy FSRS-6 scheduler.
  if (Array.isArray(importedConfig?.w) && importedConfig.w.length === default_w.length && importedConfig.w.every((value) => Number.isFinite(Number(value)))) schedulerOptions.w = importedConfig.w;
  if (Array.isArray(importedConfig?.learning_steps)) schedulerOptions.learning_steps = importedConfig.learning_steps;
  if (Array.isArray(importedConfig?.relearning_steps)) schedulerOptions.relearning_steps = importedConfig.relearning_steps;
  const activeScheduler = !importedConfig && effectiveRetention === FSRS45_DEFAULTS.desiredRetention
    ? scheduler
    : fsrs(schedulerOptions as Parameters<typeof fsrs>[0]);
  const previousCard = toFsrsCard(current, now);
  const { card, log } = activeScheduler.next(previousCard, now, ratingMap[rating]);
  const interval = Math.max(0, card.scheduled_days);

  const lastReviewLog: FSRSReviewLog = {
    rating: log.rating,
    state: log.state,
    due: log.due.toISOString(),
    stability: Number(log.stability.toFixed(4)),
    difficulty: Number(log.difficulty.toFixed(4)),
    elapsed_days: previousCard.elapsed_days,
    last_elapsed_days: previousCard.elapsed_days,
    scheduled_days: log.scheduled_days,
    review: log.review.toISOString(),
  };

  return {
    interval,
    easeFactor: current.easeFactor || 2.5,
    reps: card.reps,
    lapses: card.lapses,
    state: card.state === State.Review || card.state === State.Relearning ? "review" : "learning",
    dueDate: formatLocalDate(card.due),
    dueAt: card.due.toISOString(),
    stability: Number(card.stability.toFixed(4)),
    difficulty: Number(card.difficulty.toFixed(4)),
    learningSteps: card.learning_steps,
    lastReview: formatLocalDate(now),
    fsrsModel: "fsrs-6",
    fsrsVersion: FSRS45_DEFAULTS.version,
    ...(importedConfig ? { schedulerConfig: importedConfig } : {}),
    lastReviewLog,
  };
}
