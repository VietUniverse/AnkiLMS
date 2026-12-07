// Mô hình vốn từ cho trang /welcome. Số liệu lấy bằng mô phỏng 3.000 từ với calculateFSRS45
// (mục tiêu trí nhớ 90%, mỗi lần ôn nhớ được với xác suất 90%), tính theo tuổi của từ (số ngày kể từ hôm học):
// MATURE[a] = tỷ lệ từ đã chín (khoảng ôn >= 21 ngày, giống "Vốn từ" ở Trang chủ) ở tuổi a;
// CARDS[a] = số lượt lật thẻ trung bình của một từ vào ngày tuổi a (ngày 0 gồm các bước học).
// shortcut: bảng chép tay từ mô phỏng; đổi tham số FSRS hoặc định nghĩa "chín" thì chạy lại mô phỏng.
const MATURE = [
  0, 0, 0, 0, 0, 0, 0, 0, .81, .81, .81, .81, .81, .81, .81, .81, .87, .87, .94, .94, .94, .94, .94, .94, .94, .94, .94, .94, .94, .94,
  .94, .95, .95, .95, .95, .95, .96, .96, .96, .96, .96, .96, .96, .96, .96, .88, .88, .88, .88, .88, .88, .88, .88, .88, .88, .88, .88, .89, .89, .89,
  .89, .89, .89, .95, .95, .95, .95, .95, .95, .95, .95, .95, .95, .96, .96, .96, .96, .96, .96, .96, .97, .97, .97, .97, .97, .97, .96, .96, .96, .96,
];
const CARDS = [
  2.22, 0, .02, 0, .09, 0, .01, .01, 1.02, 0, .01, .11, 0, .02, 0, 0, .08, .02, .1, .03, .01, .02, 0, 0, 0, .01, .02, .01, 0, 0,
  0, .01, 0, 0, 0, .01, .02, 0, .01, 0, 0, .08, 0, .08, 0, .9, 0, .02, 0, .09, 0, .02, .02, .02, .01, 0, .01, .02, 0, .01,
  .01, 0, 0, .07, .01, .01, .02, .01, 0, .01, 0, .01, 0, .01, .01, .01, .01, 0, 0, 0, .01, 0, 0, .01, .01, .01, .09, .01, 0, .01,
];

export const PLAN_DAYS = 90;
/** Thời gian một lượt lật thẻ, giống phần so sánh ở màn ôn cách quãng. */
const SECONDS_PER_CARD = 6;

export interface GrowthPlan {
  perDay: number;
  /** days[d]: sau d ngày học (mỗi ngày học perDay từ mới). */
  days: { mature: number; young: number }[];
  /** Lượt lật thẻ mỗi ngày ở cuối 3 tháng, gồm từ mới và phần ôn. */
  cardsPerDay: number;
  minutesPerDay: number;
}

const sum = (list: number[], n: number) => list.slice(0, n).reduce((a, b) => a + b, 0);

/** Muốn có `target` từ đã chín sau 90 ngày thì mỗi ngày học bao nhiêu từ mới, và vốn từ tăng ra sao. */
export function growthPlan(target: number): GrowthPlan {
  const perDay = Math.max(1, Math.ceil(target / sum(MATURE, PLAN_DAYS)));
  const days = Array.from({ length: PLAN_DAYS + 1 }, (_, d) => {
    const mature = Math.round(perDay * sum(MATURE, d));
    return { mature, young: perDay * d - mature };
  });
  const cardsPerDay = Math.round(perDay * sum(CARDS, PLAN_DAYS));
  return { perDay, days, cardsPerDay, minutesPerDay: Math.round((cardsPerDay * SECONDS_PER_CARD) / 60) };
}

/** Mục tiêu (làm tròn xuống bội số 50) đạt được khi học `perDay` từ mỗi ngày; growthPlan của nó cho lại đúng perDay hoặc ít hơn. */
export const targetFor = (perDay: number) => Math.max(50, Math.floor((perDay * sum(MATURE, PLAN_DAYS)) / 50) * 50);
