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

// Đường đi của từng từ (cùng mô phỏng, 22 kiểu phổ biến nhất, chiếm 98% số từ): các tuổi mà trạng thái "chín" đổi,
// kèm số từ trên 3.000 đi theo kiểu đó. [8] = chín từ ngày 8; [8, 45, 63] = chín ngày 8, quên ngày 45, chín lại ngày 63.
const PATHS: [number[], number][] = [
  [[8], 2212], [[18], 170], [[8, 45, 63], 169], [[16], 154], [[8, 45], 31], [[], 25], [[8, 45, 73], 24], [[18, 86], 24],
  [[53], 19], [[36], 16], [[57], 13], [[16, 43, 87], 12], [[31], 11], [[38], 11], [[8, 45, 80], 11], [[43], 9],
  [[18, 41, 85], 8], [[16, 43], 7], [[35], 6], [[66], 6], [[85], 6], [[18, 41], 6],
];
const PATH_TOTAL = PATHS.reduce((n, [, w]) => n + w, 0);
const isMature = (path: number[], age: number) => path.filter((a) => a <= age).length % 2 === 1;

export const PLAN_DAYS = 90;
/** Tỷ lệ ngày nghỉ học trong mô phỏng thói quen. */
const SKIP_RATE = 0.15;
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

/** Bộ sinh số ngẫu nhiên có hạt giống, để cùng mục tiêu luôn ra cùng một biểu đồ. */
function seeded(seed: number) {
  let x = (seed * 2654435761) % 2147483647 || 1;
  return () => (x = (x * 16807) % 2147483647) / 2147483647;
}

/** Muốn có `target` từ đã chín sau 90 ngày thì mỗi ngày học bao nhiêu từ mới, và vốn từ tăng ra sao.
 *  Số từ mỗi ngày tính theo trung bình; biểu đồ thì mô phỏng như người thật: có hôm nghỉ, có hôm học nhiều hơn,
 *  mỗi từ đi theo một đường lấy ngẫu nhiên từ PATHS (có từ quên rồi chín lại), nên vốn từ lên xuống chứ không thẳng.
 *  shortcut: hôm nghỉ không làm trễ lịch ôn của từ cũ; muốn sát hơn thì mô phỏng FSRS từng thẻ ngay trong trình duyệt. */
export function growthPlan(target: number): GrowthPlan {
  const perDay = Math.max(1, Math.ceil(target / sum(MATURE, PLAN_DAYS)));
  const rand = seeded(target);
  const pickPath = () => {
    let r = rand() * PATH_TOTAL;
    for (let i = 0; i < PATHS.length; i++) if ((r -= PATHS[i][1]) < 0) return i;
    return 0;
  };
  // learned[e][i] = số từ học hôm e đi theo đường i. Hôm học trung bình nhiều hơn để bù hôm nghỉ.
  const learned = Array.from({ length: PLAN_DAYS }, () => {
    const counts = new Array(PATHS.length).fill(0);
    const k = rand() < SKIP_RATE ? 0 : Math.round((perDay / (1 - SKIP_RATE)) * (0.5 + rand()));
    for (let j = 0; j < k; j++) counts[pickPath()]++;
    return counts as number[];
  });
  const days = Array.from({ length: PLAN_DAYS + 1 }, (_, d) => {
    let mature = 0, total = 0;
    for (let e = 0; e < d; e++) {
      learned[e].forEach((n, i) => { total += n; if (n && isMature(PATHS[i][0], d - 1 - e)) mature += n; });
    }
    return { mature, young: total - mature };
  });
  const cardsPerDay = Math.round(perDay * sum(CARDS, PLAN_DAYS));
  return { perDay, days, cardsPerDay, minutesPerDay: Math.round((cardsPerDay * SECONDS_PER_CARD) / 60) };
}

/** Mục tiêu (làm tròn xuống bội số 50) đạt được khi học `perDay` từ mỗi ngày; growthPlan của nó cho lại đúng perDay hoặc ít hơn. */
export const targetFor = (perDay: number) => Math.max(50, Math.floor((perDay * sum(MATURE, PLAN_DAYS)) / 50) * 50);
