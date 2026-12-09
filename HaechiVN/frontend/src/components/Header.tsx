"use client";

import React from "react";
import { User as UserIcon, Menu, ArrowLeft, Undo2 } from "lucide-react";
import { UserProfile } from "../lib/apiClient";
import { useApp } from "../contexts/AppProvider";
import { StudyBackgroundPanel } from "./StudyBackgroundPanel";
import { backgroundLayerStyle, useStudyBackground } from "../lib/studyBackground";

interface HeaderProps {
  currentUser: UserProfile | null;
  onOpenAuth: (isRegisterMode?: boolean) => void;
  onLogout: () => void;
  onToggleMobileMenu?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentUser, onOpenAuth, onToggleMobileMenu }) => {
  const { activeStudySession } = useApp();
  // Lượt học xếp ôn trước rồi tới mới: chia thanh theo đúng tỉ lệ đó thay vì một màu.
  const mix = activeStudySession?.mix;
  const mixTotal = mix ? mix.newTotal + mix.reviewTotal : 0;
  // Đã xong = tổng - còn lại (không đếm số lần chấm: chấm "Quên" làm thẻ quay lại
  // cuối hàng, đếm theo lần chấm thì thanh chạy trước số thẻ thật).
  const doneOf = (total: number, remaining?: number) =>
    total <= 0 ? 0 : Math.min(total, Math.max(0, total - (remaining ?? total)));
  // Đang học và có nền tùy chỉnh: thanh trên trong suốt để nền chạy liền xuống dưới thanh.
  const studyBg = useStudyBackground();
  const bgActive = !!activeStudySession && backgroundLayerStyle(studyBg) !== null;
  // Màu thanh tiến độ theo độ sáng của nền: nền gradient sáng thì thanh đậm, nền tối hoặc rực thì thanh trắng.
  const progressTone = (() => {
    const lum = (hex: string) => {
      const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
      if (!m) return 0.4;
      const [r, g, b] = [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16) / 255);
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const light = studyBg.kind === "gradient" || studyBg.kind === "animated" ? (lum(studyBg.from) + lum(studyBg.to)) / 2 > 0.6 : false;
    return light
      ? { fill: "rgba(20, 32, 46, 0.85)", track: "rgba(20, 32, 46, 0.18)", glow: "none" }
      : { fill: "rgba(255, 255, 255, 0.95)", track: "rgba(0, 0, 0, 0.22)", glow: "0 0 8px rgba(255, 255, 255, 0.55)" };
  })();

  return (
    <header className={`sticky top-0 z-30 ${bgActive ? "!bg-transparent border-b-2 !border-transparent !shadow-none" : activeStudySession ? "bg-[#0b1329] border-b-2 border-[#19284d]" : "bg-[#0b1329]/95 backdrop-blur-md border-b-2 border-[#19284d]"} px-3 sm:px-5 h-14 flex items-center justify-between gap-3 select-none transition-colors`}>
      {/* Vùng bên trái: Nút Trở về (khi học thẻ) HOẶC Logo/Menu (khi ở trang khác) */}
      <div className="flex items-center gap-2.5 min-w-0">
        {activeStudySession ? (
          <div className="flex items-center gap-2 min-w-0 animate-reveal">
            <button
              onClick={activeStudySession.onExit}
              className="flex h-9 w-9 items-center justify-center shrink-0 rounded-full bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-900 dark:text-stone-100 transition shadow-xs cursor-pointer border border-stone-200 dark:border-stone-700"
              title={activeStudySession.backLabel || "Trở về danh sách bài học"}
              aria-label={activeStudySession.backLabel || "Trở về danh sách bài học"}
            >
              <ArrowLeft className="w-4 h-4 text-stone-600 dark:text-stone-300" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={onToggleMobileMenu}
              className="lg:hidden p-1.5 -ml-1 text-slate-300 hover:text-white rounded-xl hover:bg-white/5 cursor-pointer shrink-0"
              aria-label="Mở menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="shrink-0 text-xs font-black tracking-tight text-white sm:hidden">
              Haechi<span className="text-sky-400">VN</span>
            </span>
          </div>
        )}
      </div>

      {/* Thanh tiến độ dính đáy thanh trên khi học thẻ, là một phần của thanh */}
      {activeStudySession && activeStudySession.progressPercent !== undefined && (
        <div
          className={`absolute inset-x-0 top-0 h-1.5 ${bgActive ? "" : "bg-stone-300/40 dark:bg-white/10"}`}
          style={bgActive ? { background: progressTone.track } : undefined}
          role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={activeStudySession.progressPercent}
          aria-label={mixTotal > 0 && mix
            ? `Tiến độ: ôn ${doneOf(mix.reviewTotal, activeStudySession.remainingReview)}/${mix.reviewTotal}, mới ${doneOf(mix.newTotal, activeStudySession.remainingNew)}/${mix.newTotal}`
            : `Tiến độ ${activeStudySession.progressPercent}%`}
        >
          {!bgActive && mixTotal > 0 && mix ? (
            <div className="flex h-full w-full">
              <div className="relative h-full bg-rose-500/25" style={{ width: `${(mix.reviewTotal / mixTotal) * 100}%` }}>
                <div
                  className="absolute inset-y-0 left-0 bg-rose-500 transition-[width] duration-500 ease-out motion-reduce:transition-none"
                  style={{ width: `${mix.reviewTotal ? (doneOf(mix.reviewTotal, activeStudySession.remainingReview) / mix.reviewTotal) * 100 : 0}%` }}
                />
              </div>
              <div className="relative h-full flex-1 rounded-r-full bg-sky-500/20">
                <div
                  className="absolute inset-y-0 left-0 bg-sky-500 transition-[width] duration-500 ease-out motion-reduce:transition-none"
                  style={{ width: `${mix.newTotal ? (doneOf(mix.newTotal, activeStudySession.remainingNew) / mix.newTotal) * 100 : 0}%` }}
                />
              </div>
            </div>
          ) : (
            <div
              className={`h-full rounded-r-full transition-[width] duration-500 ease-out motion-reduce:transition-none ${bgActive ? "" : "bg-emerald-500"}`}
              style={{ width: `${activeStudySession.progressPercent}%`, ...(bgActive ? { background: progressTone.fill, boxShadow: progressTone.glow } : {}) }}
            />
          )}
        </div>
      )}

      {/* Giữa thanh khi học thẻ: số thẻ mới (xanh) và thẻ ôn (đỏ) còn lại, kèm nhãn chữ để không phải đoán theo màu */}
      {activeStudySession && activeStudySession.remainingNew !== undefined && (
        <div className={`pointer-events-none absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-4 text-xl font-black tabular-nums animate-reveal ${bgActive ? "rounded-full bg-white/85 px-4 py-0.5 backdrop-blur dark:bg-stone-900/75" : ""}`}>
          <span className="flex items-baseline gap-1 text-srs-new-soft" aria-label={`${activeStudySession.remainingNew} từ mới còn lại`}>{activeStudySession.remainingNew}<span aria-hidden="true" className="text-xs font-semibold text-stone-500 dark:text-stone-400">mới</span></span>
          <span className="flex items-baseline gap-1 text-rose-500" aria-label={`${activeStudySession.remainingReview} từ ôn còn lại`}>{activeStudySession.remainingReview}<span aria-hidden="true" className="text-xs font-semibold text-stone-500 dark:text-stone-400">ôn</span></span>
        </div>
      )}

      {/* Vùng bên phải: User Stats Badges & Theme */}
      <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
        {activeStudySession?.canUndo !== undefined && (
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("haechivn:study-undo"))}
            disabled={!activeStudySession.canUndo}
            title="Hoàn tác lượt chấm vừa rồi (Ctrl+Z)"
            aria-label="Hoàn tác lượt chấm vừa rồi"
            className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition disabled:cursor-default disabled:opacity-40 ${bgActive ? "bg-white/85 text-stone-700 backdrop-blur hover:bg-white dark:bg-stone-900/75 dark:text-slate-200" : "text-slate-300 hover:bg-white/10 hover:text-white disabled:hover:bg-transparent"}`}
          >
            <Undo2 className="h-5 w-5" />
          </button>
        )}
        {activeStudySession && activeStudySession.showSettings !== false && <StudyBackgroundPanel />}
        {!currentUser && (
          <button
            onClick={() => onOpenAuth(false)}
            className="btn-duo btn-duo-primary px-4 py-1.5 text-xs flex items-center gap-1.5"
          >
            <UserIcon className="w-3.5 h-3.5" />
            <span>Đăng Nhập</span>
          </button>
        )}
      </div>
    </header>
  );
};
