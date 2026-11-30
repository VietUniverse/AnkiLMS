import assert from "node:assert/strict";
import { calculateFSRS45, isFSRSCardDue, resolveFSRSModel } from "../src/lib/fsrs45.ts";

const now = new Date("2026-11-30T03:00:00Z");
const minutesFrom = (date) => (new Date(date).getTime() - now.getTime()) / 60_000;

// 1. Existing FSRS-6 cards never switch models, even when the flag is on.
const existingSix = { interval: 5, easeFactor: 2.5, reps: 3, lapses: 0, state: "review", dueDate: "2026-11-30", stability: 5, difficulty: 5, lastReview: "2026-11-20" };
assert.equal(resolveFSRSModel(existingSix, true), "fsrs-6");
const legacyReview = calculateFSRS45("good", existingSix, now, 0.9, { fsrs7: true });
assert.equal(legacyReview.fsrsModel, "fsrs-6");
assert.equal(legacyReview.fsrsModel === "fsrs-6", true);
assert.equal(legacyReview.stabilityFast, undefined);

// 2. Flag off: a new card stays on FSRS-6.
const freshSix = calculateFSRS45("good", {}, now, 0.9, { fsrs7: false });
assert.equal(freshSix.fsrsModel, "fsrs-6");
assert.equal(freshSix.state, "learning");
assert.equal(minutesFrom(freshSix.dueAt), 10);

// 3. Flag on: new cards use FSRS-7 and keep the 1m/10m first-day flow.
const freshSeven = calculateFSRS45("good", {}, now, 0.9, { fsrs7: true });
assert.equal(freshSeven.fsrsModel, "fsrs-7");
assert.equal(freshSeven.state, "learning");
assert.ok(Math.abs(minutesFrom(freshSeven.dueAt) - 10) < 1, `expected 10m, got ${minutesFrom(freshSeven.dueAt)}`);
assert.ok((freshSeven.stabilityFast ?? 0) > 0);
assert.equal(freshSeven.learningSteps, 1);

// 4. Second Good on an FSRS-7 card graduates to review with dual-trace memory.
const graduated = calculateFSRS45("good", { ...freshSeven, updatedAt: now.toISOString() }, new Date(freshSeven.dueAt), 0.9, { fsrs7: true });
assert.equal(graduated.fsrsModel, "fsrs-7");
assert.equal(graduated.state, "review");
assert.ok(graduated.stability > 0);
assert.ok((graduated.stabilityFast ?? 0) > 0);
assert.ok(graduated.lastReviewLog);
assert.equal(graduated.lastReviewLog.state, 1, "revlog should describe the pre-review learning state");

// 5. FSRS-7 cards keep using FSRS-7 even if the flag is later turned off.
const later = new Date(graduated.dueAt);
const stillSeven = calculateFSRS45("good", graduated, later, 0.9, { fsrs7: false });
assert.equal(stillSeven.fsrsModel, "fsrs-7");

// 6. Again on a review card enters relearning and waits for its short interval.
const relearn = calculateFSRS45("again", graduated, later, 0.9, { fsrs7: true });
assert.equal(relearn.state, "relearning");
assert.ok(relearn.dueAt);
assert.equal(isFSRSCardDue(relearn, new Date(new Date(relearn.dueAt).getTime() - 60_000)), false);
assert.equal(isFSRSCardDue(relearn, new Date(new Date(relearn.dueAt).getTime() + 60_000)), true);

// 7. Mismatched weight lengths must not throw (FSRS-6 can't read 34, FSRS-7 can't read 21).
const wrongForSix = calculateFSRS45("good", { ...existingSix, schedulerConfig: { w: Array(34).fill(1) } }, now, 0.9, { fsrs7: false });
assert.equal(wrongForSix.fsrsModel, "fsrs-6");
const wrongForSeven = calculateFSRS45("good", { ...graduated, schedulerConfig: { w: Array(21).fill(1) } }, later, 0.9, { fsrs7: true });
assert.equal(wrongForSeven.fsrsModel, "fsrs-7");

console.log("check-fsrs7: all assertions passed");
