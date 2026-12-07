// Self-check: `node scripts/check-onboarding-steps.mjs` — tour chỉ gồm chức năng đang bật và không beta.
import assert from "node:assert/strict";
import { stepsFor, isSeasonedLearner, pageTourFor, tourSteps, tourDoneKey } from "../src/lib/onboardingSteps.ts";
import { BETA_FEATURE_KEYS, FEATURE_CATALOG } from "../src/lib/featureFlags.ts";
import { cleanAnswers } from "../src/lib/onboardingSurvey.ts";
import { growthPlan, PLAN_DAYS, targetFor } from "../src/lib/vocabGrowthPlan.ts";

const all = () => true;
const without = (off) => (feature) => feature !== off;
const featureKeys = new Set(FEATURE_CATALOG.map((f) => f.key));

for (const layout of ["desktop", "mobile"]) {
  const steps = stepsFor(layout, all);
  assert.equal(steps[0].target, null, "bước đầu là lời chào giữa màn hình");
  for (const step of steps) {
    assert.ok(!BETA_FEATURE_KEYS.includes(step.target), `${layout}: bước ${step.target} là chức năng beta`);
  }
  assert.equal(new Set(steps.map((s) => s.target)).size, steps.length, `${layout}: trùng bước`);
}

// Desktop: mọi mục sidebar không beta đều có bước.
const desktop = stepsFor("desktop", all).map((s) => s.target);
for (const target of ["home", "flashcards", "classes", "notifications", "explore", "topik", "placementTest", "dictionary", "blog", "leaderboard"]) {
  assert.ok(desktop.includes(target), `desktop thiếu bước ${target}`);
}
assert.ok(!stepsFor("desktop", without("classes")).some((s) => s.target === "classes"), "tắt classes thì mất bước Lớp học");

// Mobile: chỉ tô sáng 4 tab dưới + nút Menu; mục khác được kể tên trong bước Menu.
const mobile = stepsFor("mobile", all);
assert.deepEqual(mobile.map((s) => s.target), [null, "home", "explore", "flashcards", "notifications", "menu"]);
assert.match(mobile.at(-1).body, /Lớp học/);
assert.doesNotMatch(stepsFor("mobile", without("classes")).at(-1).body, /Lớp học/, "tắt classes thì Menu không nhắc Lớp học");
assert.ok(!stepsFor("mobile", without("explore")).some((s) => s.target === "explore"));

// Mọi feature được nhắc tới phải có trong catalog (bắt lỗi gõ sai key).
for (const step of [...stepsFor("desktop", all), ...mobile]) {
  if (step.target && !["home", "notifications", "blog", "menu"].includes(step.target)) assert.ok(featureKeys.has(step.target), step.target);
}

assert.equal(isSeasonedLearner({ streak: 4 }), true);
assert.equal(isSeasonedLearner({ streak: 0, longest_streak: 10 }), true);
assert.equal(isSeasonedLearner({ streak: 3, longest_streak: 3 }), false);
assert.equal(isSeasonedLearner({}), false);
// Hướng dẫn theo trang: chỉ trang gốc, mỗi trang key riêng, tour chung giữ key cũ.
assert.equal(pageTourFor("/explore"), "explore");
assert.equal(pageTourFor("/flashcards"), "flashcards");
assert.equal(pageTourFor("/explore/course-1100"), null);
assert.equal(pageTourFor("/"), null);
assert.equal(tourDoneKey("u1"), "haechivn_tour_done:u1");
assert.notEqual(tourDoneKey("u1", "explore"), tourDoneKey("u1", "flashcards"));
for (const tour of ["explore", "flashcards"]) {
  const steps = tourSteps(tour, "mobile", all);
  assert.ok(steps.length >= 2 && steps.every((s) => s.target?.startsWith(tour === "explore" ? "explore-" : "flash-")), tour);
}
// Khảo sát /welcome: API chỉ giữ đáp án hợp lệ theo vai trò.
assert.deepEqual(cleanAnswers("learner", { goals: ["topik", "hack", 1, "topik"], level: "<script>", evil: "x", daily: "5-10" }), { goals: ["topik"], daily: "5-10" });
assert.deepEqual(cleanAnswers("teacher", { goals: ["topik"], students: "1-10", needs: ["track"] }), { students: "1-10", needs: ["track"] });
assert.deepEqual(cleanAnswers("learner", null), {});
// Mô hình vốn từ: học theo số từ mỗi ngày thì sau 3 tháng quanh mục tiêu; biểu đồ có lên xuống, không thẳng tắp.
for (const target of [500, 1000, 3000]) {
  const plan = growthPlan(target);
  const end = plan.days[PLAN_DAYS].mature;
  assert.ok(end > target * 0.85 && end < target * 1.25, `${target}: cuối 3 tháng ${end}`);
  assert.ok(plan.perDay <= Math.ceil(target / 60), `${target}: số từ mỗi ngày vô lý`);
  assert.deepEqual(growthPlan(target).days, plan.days, `${target}: cùng mục tiêu phải ra cùng biểu đồ`);
  const steps = plan.days.slice(1).map((d, i) => d.mature - plan.days[i].mature);
  assert.ok(new Set(steps).size > 10, `${target}: biểu đồ quá đều`);
}
for (const perDay of [5, 8, 15, 25]) assert.ok(growthPlan(targetFor(perDay)).perDay <= perDay, `targetFor(${perDay})`);
console.log("onboarding steps ok");
