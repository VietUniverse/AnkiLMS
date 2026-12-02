"use client";

import React, { useEffect, useRef } from "react";
import { Check, Flame } from "lucide-react";

export type SessionSummary = {
  title: string;
  reviewed: number;
  correct: number;
  seconds: number;
  newWords: number;
};

type Props = {
  summary: SessionSummary;
  /** Số thẻ khác nhau đã học hôm nay (mọi lượt). */
  todayCards: number;
  newDone: number;
  /** 0 = không giới hạn. */
  newLimit: number;
  /** Khách chưa đăng nhập: không có chuỗi ngày/điểm danh. */
  showStreak: boolean;
  streak: number;
  checkedInToday: boolean;
  /** Còn bao nhiêu thẻ nữa thì điểm danh (0 = đủ). */
  cardsToCheckin: number;
  /** 7 ngày T2..CN của tuần này: đã điểm danh chưa. */
  week: { label: string; done: boolean; isToday: boolean; future: boolean }[];
  dueLeft: number;
  onClose: () => void;
  onReview: () => void;
};

const CONFETTI_COLORS = ["#0ea5e9", "#f59e0b", "#f43f5e", "#10b981", "#8b5cf6"];
// Vị trí cố định (không random) để render server/client giống nhau và mỗi lần nhìn đều cân.
const CONFETTI = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2;
  const dist = 70 + (i % 3) * 28;
  return { x: Math.round(Math.cos(angle) * dist), y: Math.round(Math.sin(angle) * dist * 0.8 - 30), r: (i * 47) % 360, color: CONFETTI_COLORS[i % CONFETTI_COLORS.length], delay: (i % 4) * 30 };
});

// m:ss cho gọn trong ô hẹp trên điện thoại ("16 giây" tràn ở 360px).
const formatTime = (s: number) => { const t = Math.max(1, Math.round(s)); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`; };

/** Màn hình sau khi học hết một lượt: thưởng ngay, cho thấy tiến độ hôm nay và chuỗi ngày để giữ thói quen. */
export function SessionComplete({ summary, todayCards, newDone, newLimit, showStreak, streak, checkedInToday, cardsToCheckin, week, dueLeft, onClose, onReview }: Props) {
  const primaryRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { primaryRef.current?.focus({ preventScroll: true }); }, []);
  // Esc đóng, Enter bấm nút chính, dù focus đang ở đâu (vừa chấm thẻ bằng phím xong).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); onClose(); }
      else if (e.key === "Enter" && !(e.target instanceof HTMLButtonElement)) { e.preventDefault(); (dueLeft > 0 ? onReview : onClose)(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dueLeft, onClose, onReview]);

  const accuracy = summary.reviewed > 0 ? Math.round((summary.correct / summary.reviewed) * 100) : 0;
  const goalPercent = newLimit > 0 ? Math.min(100, Math.round((newDone / newLimit) * 100)) : 100;
  const habitLine = checkedInToday
    ? streak > 1
      ? `${streak} ngày liên tiếp. Mai học tiếp để lên ${streak + 1} ngày.`
      : "Ngày đầu của chuỗi mới. Mai quay lại để giữ lửa."
    : cardsToCheckin > 0
      ? `Học thêm ${cardsToCheckin} thẻ nữa là điểm danh được hôm nay.`
      : "Đang ghi nhận điểm danh hôm nay…";

  const stats = [
    { label: "Thẻ vừa học", value: String(summary.reviewed) },
    { label: "Từ mới", value: String(summary.newWords) },
    { label: "Nhớ được", value: `${accuracy}%` },
    { label: "Thời gian", value: formatTime(summary.seconds) },
  ];

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-stone-950/60 p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="session-complete-title"
        onClick={(e) => e.stopPropagation()}
        className="reward-card relative max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto overflow-x-hidden rounded-3xl border border-stone-200 bg-white p-6 text-center shadow-2xl sm:p-7 dark:border-stone-700 dark:bg-stone-900"
      >
        <div className="relative mx-auto mb-4 flex h-20 w-20 items-center justify-center">
          <span aria-hidden className="pointer-events-none absolute inset-0">
            {CONFETTI.map((c, i) => (
              <span
                key={i}
                className="reward-confetti absolute left-1/2 top-1/2 h-2.5 w-1.5 rounded-sm"
                style={{ background: c.color, "--x": `${c.x}px`, "--y": `${c.y}px`, "--r": `${c.r}deg`, animationDelay: `${c.delay}ms` } as React.CSSProperties}
              />
            ))}
          </span>
          <span className="reward-pop flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/30">
            <Check className="h-10 w-10" strokeWidth={3} />
          </span>
        </div>

        <h2 id="session-complete-title" className="text-2xl font-black tracking-tight text-stone-900 dark:text-white">Xong lượt học!</h2>
        <p className="mt-1 truncate text-sm text-stone-500 dark:text-stone-400">{summary.title}</p>
        <p className="mt-3 text-sm font-semibold text-stone-700 dark:text-stone-200">
          Hôm nay bạn đã học <span className="font-black text-sky-600 dark:text-sky-400">{todayCards}</span> thẻ.
        </p>

        <dl className="mt-5 grid grid-cols-4 gap-2">
          {stats.map((s, i) => (
            <div key={s.label} className="reward-rise rounded-2xl bg-stone-100 px-1 py-2.5 dark:bg-stone-800" style={{ animationDelay: `${200 + i * 70}ms` }}>
              <dd className="whitespace-nowrap text-base font-black sm:text-lg tabular-nums text-stone-900 dark:text-white">{s.value}</dd>
              <dt className="text-[11px] font-bold text-stone-500 dark:text-stone-400">{s.label}</dt>
            </div>
          ))}
        </dl>

        {newLimit > 0 && (
          <div className="reward-rise mt-4 text-left" style={{ animationDelay: "500ms" }}>
            <div className="flex items-baseline justify-between text-xs font-bold">
              <span className="text-srs-new dark:text-srs-new-soft">Mục tiêu từ mới hôm nay</span>
              <span className="tabular-nums text-stone-500 dark:text-stone-400">{newDone}/{newLimit}{goalPercent >= 100 ? " · đạt" : ""}</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800">
              <div className="reward-bar h-full rounded-full bg-srs-new" style={{ width: `${goalPercent}%` }} />
            </div>
          </div>
        )}

        {showStreak && <div className="reward-rise mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 dark:border-amber-500/30 dark:bg-amber-500/10" style={{ animationDelay: "600ms" }}>
          <div className="flex items-center justify-center gap-1.5 text-sm font-black text-amber-700 dark:text-amber-300">
            <Flame className="h-4 w-4" /> {checkedInToday ? `Chuỗi ${streak} ngày` : "Chưa điểm danh hôm nay"}
          </div>
          <ol className="mt-2 flex justify-center gap-1.5" aria-label="Điểm danh tuần này">
            {week.map((d) => (
              <li key={d.label} className="flex flex-col items-center gap-1">
                <span
                  aria-label={`${d.label}: ${d.done ? "đã học" : d.future ? "chưa tới" : "chưa học"}`}
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] ${d.done ? "bg-amber-500 text-white" : "bg-white text-stone-300 dark:bg-stone-800 dark:text-stone-600"} ${d.isToday ? "ring-2 ring-amber-400 ring-offset-1 ring-offset-amber-50 dark:ring-offset-stone-900" : ""}`}
                >
                  {d.done && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                </span>
                <span className="text-[10px] font-bold text-stone-500 dark:text-stone-400">{d.label}</span>
              </li>
            ))}
          </ol>
          <p className="mt-2 text-xs text-amber-800 dark:text-amber-200">{habitLine}</p>
        </div>}

        <div className="mt-5 space-y-2">
          {dueLeft > 0 ? (
            <>
              <button ref={primaryRef} type="button" onClick={onReview} className="w-full cursor-pointer rounded-xl bg-sky-500 py-3 text-sm font-black text-white transition hover:bg-sky-600 active:scale-[0.98]">
                Ôn tiếp {dueLeft} thẻ đến hạn (mọi bộ)
              </button>
              <button type="button" onClick={onClose} className="w-full cursor-pointer rounded-xl py-2.5 text-sm font-bold text-stone-500 transition hover:bg-stone-100 dark:hover:bg-stone-800">
                Để sau
              </button>
            </>
          ) : (
            <button ref={primaryRef} type="button" onClick={onClose} className="w-full cursor-pointer rounded-xl bg-sky-500 py-3 text-sm font-black text-white transition hover:bg-sky-600 active:scale-[0.98]">
              Tiếp tục
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
