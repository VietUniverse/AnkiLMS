"use client";

import React from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

// Đường quên của FSRS-6: R(t) = (1 + FACTOR·t/S)^DECAY, nên R(S) = 90%.
const FACTOR = 19 / 81, DECAY = -0.5;
const recall = (t: number, s: number) => Math.pow(1 + (FACTOR * Math.max(0, t)) / s, DECAY);

type Review = { day: number; s: number; forgot?: boolean };
// shortcut: lịch lấy từ calculateFSRS45 (mục tiêu 90%, bỏ phần ngẫu nhiên), chép tay; đổi tham số FSRS thì chạy lại mô phỏng.
// s = độ bền trí nhớ (ngày) sau lần ôn đó. Ngày 0 gồm cả các bước học trong ngày.
const SCENARIOS = {
  remember: {
    label: "Từ dễ",
    reviews: [{ day: 0, s: 7.3 }, { day: 8, s: 36.4 }, { day: 45, s: 135 }, { day: 180, s: 423 }] as Review[],
  },
  forgot: {
    label: "Quên 1 lần",
    reviews: [
      { day: 0, s: 7.3 }, { day: 8, s: 36.4 }, { day: 45, s: 4.7, forgot: true }, { day: 49, s: 12.1 },
      { day: 63, s: 30.3 }, { day: 94, s: 65.3 }, { day: 158, s: 129 }, { day: 295, s: 248 },
    ] as Review[],
  },
  hard: {
    label: "Từ khó",
    reviews: [
      { day: 0, s: 7.3 }, { day: 8, s: 3.3, forgot: true }, { day: 11, s: 9.3 }, { day: 18, s: 2.3, forgot: true },
      { day: 21, s: 5.3 }, { day: 26, s: 9.8 }, { day: 36, s: 17.3 }, { day: 53, s: 28.9 }, { day: 84, s: 47.5 },
      { day: 133, s: 74.9 }, { day: 212, s: 116 }, { day: 326, s: 172 },
    ] as Review[],
  },
};
type ScenarioKey = keyof typeof SCENARIOS;

const YEAR = 365, DURATION = 8000;
const W = 560, H = 230, PAD_L = 6, PAD_R = 6, TOP = 16, BOTTOM = 30;
const x = (d: number) => PAD_L + (d / YEAR) * (W - PAD_L - PAD_R);
const y = (r: number) => TOP + (1 - r) * (H - TOP - BOTTOM);

/** Trí nhớ tại ngày d theo lịch ôn: lấy lần ôn gần nhất trước d. */
function recallAt(reviews: Review[], d: number) {
  const last = [...reviews].reverse().find((r) => r.day <= d) ?? reviews[0];
  return recall(d - last.day, last.s);
}

function pathFor(reviews: Review[]) {
  const pts: string[] = [];
  reviews.forEach((r, i) => {
    const end = Math.min(reviews[i + 1]?.day ?? YEAR, YEAR);
    const n = Math.max(8, Math.round((end - r.day) / 2));
    for (let k = 0; k <= n; k++) {
      const d = r.day + ((end - r.day) * k) / n;
      pts.push(`${x(d).toFixed(1)},${y(recall(d - r.day, r.s)).toFixed(1)}`);
    }
  });
  return `M${pts.join(" L")}`;
}

const NO_REVIEW = (() => {
  const pts = Array.from({ length: 120 }, (_, i) => { const d = (YEAR * i) / 119; return `${x(d).toFixed(1)},${y(recall(d, 2.3)).toFixed(1)}`; });
  return `M${pts.join(" L")}`;
})();

function caption(reviews: Review[], day: number) {
  const i = reviews.findLastIndex((r) => r.day <= day);
  const r = reviews[i], next = reviews[i + 1];
  if (i === 0) return next ? `Ngày đầu: học từ mới. Lần ôn đầu tiên hẹn vào ngày ${next.day}.` : "Ngày đầu: học từ mới.";
  const gap = next ? `hẹn lần sau vào ngày ${next.day}, cách ${next.day - r.day} ngày` : "lần sau đã sang năm thứ hai";
  return r.forgot
    ? `Ngày ${r.day}: quên. Từ được ôn lại ngay và ${gap}.`
    : `Ngày ${r.day}: nhớ lại được, ${gap}.`;
}

/** Biểu đồ ôn cách quãng trong một năm, chạy theo thời gian: mỗi lần ôn đẩy trí nhớ lên và lần sau cách xa hơn. */
export function SpacedRepetitionChart() {
  const [key, setKey] = React.useState<ScenarioKey>("hard");
  const [day, setDay] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);
  const root = React.useRef<HTMLDivElement>(null);
  const reviews = SCENARIOS[key].reviews;
  const path = React.useMemo(() => pathFor(reviews), [reviews]);

  // Chạy khi lướt tới biểu đồ; người chọn giảm chuyển động thì hiện ngay cả năm.
  React.useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setDay(YEAR);
      else setPlaying(true);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  React.useEffect(() => {
    if (!playing) return;
    // Thời gian chạy theo p², nên mấy tuần đầu (ôn dày) chậm lại cho dễ thấy, càng về sau càng nhanh.
    const startP = Math.sqrt(day / YEAR);
    const t0 = performance.now() - startP * DURATION;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / DURATION);
      setDay(YEAR * p * p);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setPlaying(false);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- chỉ chạy lại khi bấm phát/dừng
  }, [playing]);

  const done = reviews.filter((r) => r.day <= day);
  const count = done.length - 1;
  const now = recallAt(reviews, day);
  const finished = day >= YEAR;

  const togglePlay = () => {
    if (playing) return setPlaying(false);
    if (finished) setDay(0);
    setPlaying(true);
  };
  const pick = (k: ScenarioKey) => { setKey(k); setDay(0); setPlaying(true); };

  return (
    <div ref={root}>
      <div className="grid grid-cols-3 border-y border-line">
        {([
          ["Lần ôn", String(count), ""],
          ["Ngày", String(Math.floor(day)), "/365"],
          ["Trí nhớ lúc này", `${Math.round(now * 100)}`, "%"],
        ] as const).map(([label, value, unit], i) => (
          <div key={label} className={`py-3 ${i ? "border-l border-line pl-4" : "pr-4"}`}>
            <p className="text-xs text-ink-mute sm:text-sm">{label}</p>
            <p className="mt-0.5 text-2xl font-bold tabular-nums tracking-[-0.02em] text-ink sm:text-3xl">
              {value}<span className="text-base font-semibold text-ink-mute">{unit}</span>
            </p>
          </div>
        ))}
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="mt-4 w-full" role="img" aria-label={`Biểu đồ trí nhớ một từ trong một năm khi ôn cách quãng, trường hợp ${SCENARIOS[key].label.toLowerCase()}: ${reviews.length - 1} lần ôn, trí nhớ luôn quanh mức 90% trở lên. Không ôn thì trí nhớ tụt dần về gần 0.`}>
        <defs>
          <clipPath id="sr-reveal"><rect x={0} y={0} width={x(day) + 1} height={H} /></clipPath>
        </defs>
        <line x1={PAD_L} x2={W - PAD_R} y1={y(0.9)} y2={y(0.9)} className="stroke-line" strokeWidth={1} strokeDasharray="2 4" />
        <text x={W - PAD_R} y={y(0.9) + 14} textAnchor="end" className="fill-ink-mute text-[18px] sm:text-[11px]">mục tiêu 90%</text>
        <line x1={PAD_L} x2={W - PAD_R} y1={y(0.5)} y2={y(0.5)} className="stroke-line" strokeWidth={1} strokeDasharray="2 4" />
        <text x={W - PAD_R} y={y(0.5) - 5} textAnchor="end" className="fill-ink-mute text-[18px] sm:text-[11px]">50%</text>
        <line x1={PAD_L} x2={W - PAD_R} y1={y(0)} y2={y(0)} className="stroke-line" strokeWidth={1} />
        {([[0, "hôm nay"], [90, "3 tháng"], [180, "6 tháng"], [270, "9 tháng"], [365, "1 năm"]] as const).map(([d, t]) => (
          <text key={d} x={x(d)} y={H - 10} textAnchor={d === 0 ? "start" : d === YEAR ? "end" : "middle"} className="fill-ink-mute text-[18px] sm:text-[11px]">{t}</text>
        ))}

        <g clipPath="url(#sr-reveal)">
          <path d={NO_REVIEW} fill="none" className="stroke-ink-faint" strokeWidth={1.5} strokeDasharray="4 4" />
          <path d={path} fill="none" className="stroke-accent" strokeWidth={2.5} strokeLinejoin="round" />
        </g>

        {reviews.slice(1).map((r, i) => {
          const before = recall(r.day - reviews[i].day, reviews[i].s);
          const shown = r.day <= day;
          return (
            <circle
              key={`${key}-${r.day}`}
              cx={x(r.day)}
              cy={y(before)}
              r={4.5}
              className={`${r.forgot ? "fill-rose-500" : "fill-accent"} motion-safe:transition-transform motion-safe:duration-300 ease-out`}
              style={{ transformBox: "fill-box", transformOrigin: "center", transform: `scale(${shown ? 1 : 0})` }}
            />
          );
        })}
        {!finished && <line x1={x(day)} x2={x(day)} y1={TOP - 6} y2={y(0)} className="stroke-ink" strokeWidth={1} />}
      </svg>

      <p className="mt-3 min-h-[3em] text-sm leading-relaxed text-ink-soft" aria-live="polite">{caption(reviews, day)}</p>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? "Dừng" : finished ? "Phát lại" : "Phát"}
          className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-line text-ink transition-colors hover:border-ink outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          {playing ? <Pause className="size-4" /> : finished ? <RotateCcw className="size-4" /> : <Play className="size-4" />}
        </button>
        <input
          type="range"
          min={0}
          max={YEAR}
          step={1}
          value={Math.floor(day)}
          onChange={(e) => { setPlaying(false); setDay(Number(e.target.value)); }}
          aria-label="Kéo để xem từng ngày trong năm"
          className="min-w-40 flex-1 cursor-pointer accent-[var(--c-accent)]"
        />
        <div className="flex rounded-full border border-line p-0.5 text-sm" role="group" aria-label="Trường hợp">
          {(Object.keys(SCENARIOS) as ScenarioKey[]).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={key === k}
              onClick={() => pick(k)}
              className={`cursor-pointer rounded-full px-3 py-1.5 transition-colors outline-none focus-visible:outline-2 focus-visible:outline-accent ${key === k ? "bg-ink font-semibold text-field" : "text-ink-soft hover:text-ink"}`}
            >
              {SCENARIOS[k].label}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-ink-soft">
        <span className="flex items-center gap-2"><span aria-hidden className="h-0.5 w-6 bg-accent" />Ôn cách quãng</span>
        <span className="flex items-center gap-2"><span aria-hidden className="w-6 border-t-2 border-dashed border-ink-faint" />Không ôn</span>
        {reviews.some((r) => r.forgot) && <span className="flex items-center gap-2"><span aria-hidden className="size-2.5 rounded-full bg-rose-500" />Lần quên</span>}
      </p>
    </div>
  );
}
