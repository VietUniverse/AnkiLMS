"use client";

import React from "react";
import { RotateCcw } from "lucide-react";
import { growthPlan, PLAN_DAYS } from "../lib/vocabGrowthPlan";

const MIN = 50, MAX = 5000, PRESETS = [300, 500, 1000, 2000];
const DURATION = 4000;
const W = 800, H = 260;
const fmt = (n: number) => n.toLocaleString("vi-VN");
const FOCUS = "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Nhập số từ muốn có sau 3 tháng, tính số từ mới mỗi ngày và cho xem vốn từ tăng theo ngày. */
export function VocabGrowthSimulator({ initialTarget = 500, onTargetChange }: { initialTarget?: number; onTargetChange?: (target: number) => void }) {
  const [text, setText] = React.useState(String(initialTarget));
  const [target, setTarget] = React.useState(initialTarget);
  const [run, setRun] = React.useState(0); // tăng lên để chạy lại hiệu ứng
  const [day, setDay] = React.useState(0);
  const root = React.useRef<HTMLDivElement>(null);
  const plan = React.useMemo(() => growthPlan(target), [target]);

  // Bắt đầu khi lướt tới.
  React.useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      setRun((r) => r + 1);
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  React.useEffect(() => {
    if (!run) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      // Mốc của khung hình đầu có thể sớm hơn t0 một chút, nên chặn dưới ở 0.
      const p = reduced ? 1 : Math.min(1, Math.max(0, (now - t0) / DURATION));
      setDay(PLAN_DAYS * p);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, target]);

  const commit = (value: number) => {
    const next = Math.min(MAX, Math.max(MIN, Math.round(value)));
    setText(String(next));
    if (next === target) return setRun((r) => r + 1);
    setTarget(next);
    onTargetChange?.(next);
  };

  const end = plan.days[PLAN_DAYS];
  const top = Math.max(target, ...plan.days.map((d) => Math.max(d.mature, d.young))) * 1.08;
  const shownDays = Math.floor(day);
  const now = plan.days[shownDays];
  const px = (d: number) => (d / PLAN_DAYS) * W;
  const py = (v: number) => H - (v / top) * H;
  // Vẽ tới ngày hiện tại; phần sau chưa chạy tới thì chưa có.
  const upTo = plan.days.slice(0, shownDays + 1);
  // Hai đường riêng như biểu đồ ở Trang chủ: Đã chín (tô nền) và Đang học (đường lên xuống theo ngày).
  const line = (key: "mature" | "young") => upTo.map((d, i) => `${px(i).toFixed(1)},${py(d[key]).toFixed(1)}`).join(" ");
  const targetY = (py(target) / H) * 100;

  return (
    <div ref={root} className="lg:relative lg:left-1/2 lg:w-[min(64rem,calc(100vw-4rem))] lg:-translate-x-1/2">
      <div className="grid gap-10 lg:grid-cols-[17rem_1fr] lg:gap-12">
        <div>
          <label htmlFor="vocab-target" className="block text-base font-semibold text-ink">Sau 3 tháng, bạn muốn nhớ chắc bao nhiêu từ?</label>
          <div className="mt-4 flex items-baseline gap-2 border-b-2 border-ink pb-1">
            <input
              id="vocab-target"
              type="number"
              inputMode="numeric"
              min={MIN}
              max={MAX}
              step={50}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onBlur={() => commit(Number(text) || initialTarget)}
              onKeyDown={(e) => { if (e.key === "Enter") commit(Number(text) || initialTarget); }}
              className="w-full min-w-0 bg-transparent text-4xl font-bold tabular-nums tracking-[-0.03em] text-ink outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            />
            <span className="text-lg text-ink-soft">từ</span>
          </div>
          <p className="mt-2 text-sm text-ink-mute">Từ {fmt(MIN)} đến {fmt(MAX)}. Nhập xong bấm Enter.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {PRESETS.map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={target === n}
                onClick={() => commit(n)}
                className={`${FOCUS} cursor-pointer rounded-full border px-3 py-1.5 text-sm tabular-nums transition-colors ${target === n ? "border-ink bg-ink font-semibold text-field" : "border-line text-ink-soft hover:border-ink-mute hover:text-ink"}`}
              >
                {fmt(n)}
              </button>
            ))}
          </div>

          <div className="mt-8 border-t border-line pt-5" aria-live="polite">
            <p className="text-sm text-ink-soft">Mỗi ngày học</p>
            <p className="mt-1 text-5xl font-bold tabular-nums tracking-[-0.04em] text-ink">{plan.perDay}<span className="ml-2 text-lg font-semibold tracking-normal text-ink-soft">từ mới</span></p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Đến tháng thứ 3, mỗi ngày khoảng <strong className="font-semibold text-ink">{fmt(plan.cardsPerDay)} lượt lật thẻ</strong>, cả từ mới lẫn phần ôn, mất chừng {plan.minutesPerDay} phút.
            </p>
          </div>
        </div>

        <figure className="min-w-0" aria-label={`Biểu đồ vốn từ trong 90 ngày khi mỗi ngày học ${plan.perDay} từ mới: sau 3 tháng có khoảng ${fmt(end.mature)} từ đã chín và ${fmt(end.young)} từ đang học.`}>
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-2xl bg-amber-600 p-4 text-[#fff] dark:bg-amber-700">
              <p className="text-sm font-semibold opacity-85">Vốn từ</p>
              <p className="mt-1 text-3xl font-bold tabular-nums tracking-[-0.03em] sm:text-4xl">{fmt(now.mature)}</p>
              <p className="mt-0.5 text-xs opacity-80 sm:text-sm">từ đã chín</p>
            </div>
            <div className="rounded-2xl border border-line p-4">
              <p className="text-sm font-semibold text-ink-soft">Đang học</p>
              <p className="mt-1 text-3xl font-bold tabular-nums tracking-[-0.03em] text-lime-600 dark:text-lime-400 sm:text-4xl">{fmt(now.young)}</p>
              <p className="mt-0.5 text-xs text-ink-mute sm:text-sm">từ chưa chín</p>
            </div>
            <div className="rounded-2xl border border-line p-4">
              <p className="text-sm font-semibold text-ink-soft">Ngày</p>
              <p className="mt-1 text-3xl font-bold tabular-nums tracking-[-0.03em] text-ink sm:text-4xl">{shownDays}</p>
              <p className="mt-0.5 text-xs text-ink-mute sm:text-sm">trên 90</p>
            </div>
          </div>

          <div className="relative mt-6">
            <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="h-56 w-full overflow-visible lg:h-72" aria-hidden>
              <line x1={0} x2={W} y1={py(target)} y2={py(target)} className="stroke-ink-mute" strokeWidth={1} strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
              <line x1={0} x2={W} y1={H} y2={H} className="stroke-line" strokeWidth={1} vectorEffect="non-scaling-stroke" />
              {upTo.length > 1 && (
                <>
                  <polygon points={`0,${H} ${line("mature")} ${px(upTo.length - 1).toFixed(1)},${H}`} className="fill-green-700/15 dark:fill-green-500/15" />
                  <polyline points={line("mature")} fill="none" strokeWidth={2.5} strokeLinejoin="round" vectorEffect="non-scaling-stroke" className="stroke-green-700 dark:stroke-green-500" />
                  <polyline points={line("young")} fill="none" strokeWidth={2.5} strokeLinejoin="round" vectorEffect="non-scaling-stroke" className="stroke-lime-500 dark:stroke-lime-400" />
                </>
              )}
              {day < PLAN_DAYS && <line x1={px(day)} x2={px(day)} y1={0} y2={H} className="stroke-ink" strokeWidth={1} vectorEffect="non-scaling-stroke" />}
            </svg>
            <span className="absolute right-0 -translate-y-full pb-1 text-xs text-ink-mute" style={{ top: `${targetY}%` }}>mục tiêu {fmt(target)} từ</span>
          </div>
          <div className="mt-2 flex justify-between text-xs text-ink-mute"><span>hôm nay</span><span>1 tháng</span><span>2 tháng</span><span>3 tháng</span></div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-soft">
              <span className="flex items-center gap-2"><i aria-hidden className="size-2.5 rounded-sm bg-green-700 dark:bg-green-500" />Đã chín (khoảng ôn từ 21 ngày)</span>
              <span className="flex items-center gap-2"><i aria-hidden className="size-2.5 rounded-sm bg-lime-500 dark:bg-lime-400" />Đang học</span>
            </p>
            <button type="button" onClick={() => setRun((r) => r + 1)} className={`${FOCUS} flex cursor-pointer items-center gap-1.5 rounded-full px-2 py-1 text-sm text-ink-soft hover:text-ink`}>
              <RotateCcw aria-hidden className="size-3.5" />Xem lại
            </button>
          </div>
        </figure>
      </div>
    </div>
  );
}
