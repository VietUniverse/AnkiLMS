"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { BookOpen, ChevronLeft, ChevronRight, Flame, Zap, Users } from "lucide-react";
import { ApiClient, UserProfile, VocabularyLeaderboardEntry } from "../lib/apiClient";
import { getStudyRank } from "../lib/studyRanks";

interface LeaderboardModuleProps {
  currentUser: UserProfile | null;
}

type TabKey = "xp" | "streak" | "vocab";
type Range = { from: string; to: string };

type BoardRow = {
  id: string;
  name: string;
  email?: string;
  avatar_url?: string | null;
  level?: number;
  xp?: number;
  streak?: number;
  vocab_total?: number;
  vocab_today?: number;
  /** VIP (hiện là admin): viền và tên cầu vồng. */
  vip?: boolean;
};

const VipChip = () => (
  <span className="vip-chip shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-black uppercase leading-none tracking-wide">VIP</span>
);

const TABS: { key: TabKey; label: string; icon: typeof Zap }[] = [
  { key: "vocab", label: "Từ vựng", icon: BookOpen },
  { key: "xp", label: "XP", icon: Zap },
  { key: "streak", label: "Streak", icon: Flame },
];

// Dùng class .lb-tab-* trong globals.css thay vì bg-*/text-white: theme sáng có rule ép
// [class*="text-white"] thành chữ đen, nên chữ trắng trên nền màu phải khai báo riêng.
const TAB_ACTIVE: Record<TabKey, string> = {
  xp: "lb-tab-active lb-tab-xp",
  streak: "lb-tab-active lb-tab-streak",
  vocab: "lb-tab-active lb-tab-vocab",
};

const SCORE_COLOR: Record<TabKey, string> = {
  xp: "lb-score-xp",
  streak: "lb-score-amber",
  vocab: "lb-score-emerald",
};

const METRIC_LABEL: Record<TabKey, string> = {
  xp: "XP",
  streak: "Streak",
  vocab: "Từ vựng",
};

type RangeUnit = "day" | "week" | "month" | "all";

const RANGE_UNITS: { key: RangeUnit; label: string }[] = [
  { key: "day", label: "Ngày" },
  { key: "week", label: "Tuần" },
  { key: "month", label: "Tháng" },
  { key: "all", label: "All time" },
];

// Tạm ẩn ‹ ›: mỗi khoảng lùi về là một lần quét D1 mới (xem docs/plans/2026-11-30-d1-het-luot-doc-bang-xep-hang.md).
const SHOW_RANGE_ARROWS = false;

// Mốc đầu cho All time: trước ngày ra mắt app, nên mọi dữ liệu đều nằm trong khoảng.
const ALL_TIME_FROM = "2020-01-01";

/** Hôm nay theo giờ Việt Nam (UTC+7), dạng YYYY-MM-DD. */
function vnToday(): string {
  return new Date(Date.now() + 7 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

function shiftDays(iso: string, days: number): string {
  const date = new Date(`${iso}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

/** Khoảng của đơn vị đang chọn, lùi `offset` bước (0 = hiện tại, -1 = trước đó). */
function rangeFor(unit: RangeUnit, offset: number): Range {
  const today = vnToday();
  const base = new Date(`${today}T00:00:00Z`);
  if (unit === "all") return { from: ALL_TIME_FROM, to: today };
  if (unit === "day") {
    const day = shiftDays(today, offset);
    return { from: day, to: day };
  }
  if (unit === "week") {
    const monday = new Date(base.getTime() - ((base.getUTCDay() + 6) % 7) * 86_400_000 + offset * 7 * 86_400_000);
    const sunday = new Date(monday.getTime() + 6 * 86_400_000);
    // Tuần hiện tại chưa hết nên chặn ở hôm nay; tuần trước lấy trọn 7 ngày.
    return { from: monday.toISOString().slice(0, 10), to: sunday.toISOString().slice(0, 10) > today ? today : sunday.toISOString().slice(0, 10) };
  }
  const year = base.getUTCFullYear();
  const month = base.getUTCMonth();
  const start = new Date(Date.UTC(year, month + offset, 1));
  const end = new Date(Date.UTC(year, month + offset + 1, 1) - 86_400_000);
  const endIso = end.toISOString().slice(0, 10);
  return { from: start.toISOString().slice(0, 10), to: offset === 0 && endIso > today ? today : endIso };
}

function formatDay(iso: string): string {
  const [year, month, day] = iso.split("-");
  return `${day}/${month}/${year}`;
}

export const LeaderboardModule: React.FC<LeaderboardModuleProps> = ({ currentUser }) => {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [vocabulary, setVocabulary] = useState<VocabularyLeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<TabKey>("vocab");
  const [unit, setUnit] = useState<RangeUnit>("all");
  const [offset, setOffset] = useState(0);

  // BXH streak luôn lấy toàn bộ người chơi: streak là chuỗi đang giữ, không lọc theo mốc thời gian.
  const range = useMemo(() => rangeFor(tab === "streak" ? "all" : unit, offset), [unit, offset, tab]);
  const sort = tab === "streak" ? "streak" : "xp";

  useEffect(() => {
    let active = true;
    setLoading(true);
    ApiClient.getLeaderboard(range, sort).then((data) => {
      if (!active) return;
      setUsers(data.users);
      setVocabulary(data.vocabulary);
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [range, sort]);

  const fmt = (value: number | undefined) => (value || 0).toLocaleString("vi-VN");
  const value = (user: BoardRow) => {
    if (tab === "vocab") return user.vocab_total || 0;
    if (tab === "streak") return user.streak || 0;
    return user.xp || 0;
  };
  const score = (user: BoardRow) =>
    tab === "vocab" ? `${fmt(user.vocab_total)} từ` : tab === "xp" ? `${fmt(user.xp)} XP` : `${fmt(user.streak)} ngày`;

  // Streak chỉ hiện người còn chuỗi sống (server đã lọc và trả chuỗi hiện tại).
  const rows: BoardRow[] = tab === "vocab"
    ? vocabulary
    : tab === "streak"
      ? users.filter((user) => (user.streak || 0) > 0)
      : users;
  const sortedList = [...rows].sort((a, b) => value(b) - value(a));

  const isMe = (user: BoardRow) =>
    !!currentUser && (currentUser.id === user.id || (!!user.email && currentUser.email === user.email));

  // Màu huy chương chỉ dùng cho top 3; mọi thứ khác trung tính.
  const medal = ["lb-medal-1", "lb-medal-2", "lb-medal-3"];
  const top = sortedList.slice(0, 3);
  const hasPodium = top.length >= 3;
  // Bảng bên dưới chỉ liệt kê từ hạng 4; khi chưa đủ 3 người thì giữ nguyên toàn bộ danh sách.
  const tableOffset = hasPodium ? 3 : 0;
  const tableList = sortedList.slice(tableOffset);
  const showTable = loading || sortedList.length === 0 || tableList.length > 0;
  const rangeLabel = unit === "all" ? "Toàn thời gian" : range.from === range.to
    ? formatDay(range.from)
    : `${formatDay(range.from)} – ${formatDay(range.to)}`;

  return (
    <div className="mx-auto max-w-3xl pb-24 animate-fadeIn motion-reduce:animate-none">
      {/* Không dùng <header>: globals.css tô nền trắng cho mọi header ở giao diện sáng.
          Không có tiêu đề trang: sidebar đã chỉ rõ đang ở mục Bảng xếp hạng. */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div role="group" aria-label="Xếp hạng theo" className="flex w-full rounded-xl border border-stone-200 bg-stone-100 p-1 sm:w-auto dark:border-stone-800 dark:bg-transparent">
          {TABS.map(({ key, label, icon: Icon }) => {
            const active = tab === key;
            return (
              <button key={key} type="button" onClick={() => setTab(key)} aria-pressed={active}
                className={`inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-lg px-3 text-sm sm:flex-none font-bold transition-colors duration-200 ${
                  active ? TAB_ACTIVE[key] : "text-stone-700 hover:bg-white hover:text-stone-900 dark:text-stone-400 dark:hover:bg-transparent dark:hover:text-white"
                }`}>
                <Icon aria-hidden="true" className="h-4 w-4" />{label}
              </button>
            );
          })}
        </div>

        {tab === "streak" ? (
          // Streak là chuỗi ngày đang duy trì nên không có mốc ngày/tháng/năm để chọn.
          <p className="text-xs font-bold text-stone-600 dark:text-stone-400">Chuỗi ngày đang duy trì · tính tới hôm nay</p>
        ) : (
        <div role="group" aria-label="Khoảng thời gian" className="flex w-full flex-col items-center gap-2 sm:w-auto sm:flex-row">
          <span aria-live="polite" className="sr-only">
            {rangeLabel}
          </span>
          {/* Mũi tên bao quanh cụm Ngày/Tuần/Tháng: ‹ [Ngày|Tuần|Tháng] › */}
          <div className="flex w-full items-center gap-1 rounded-xl border border-stone-200 px-1 sm:w-auto dark:border-stone-800">
            {SHOW_RANGE_ARROWS && (
            <button type="button" onClick={() => setOffset((value) => value - 1)} disabled={unit === "all"} aria-label="Khoảng trước"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-900 disabled:opacity-30 disabled:hover:bg-transparent dark:text-stone-300 dark:hover:bg-white/5">
              <ChevronLeft aria-hidden="true" className="h-4 w-4" />
            </button>
            )}
            <div className="flex flex-1 rounded-lg bg-stone-100 p-0.5 dark:bg-white/5">
              {RANGE_UNITS.map(({ key, label }) => {
                const active = unit === key;
                return (
                  <button key={key} type="button" aria-pressed={active}
                    onClick={() => { setUnit(key); setOffset(0); }}
                    className={`inline-flex min-h-8 flex-1 items-center justify-center whitespace-nowrap rounded-md px-2 text-xs sm:flex-none sm:px-3 font-bold transition-colors duration-200 ${
                      active ? "bg-stone-900 text-white dark:bg-white dark:text-stone-900" : "text-stone-700 hover:bg-white hover:text-stone-900 dark:text-stone-400 dark:hover:bg-transparent dark:hover:text-white"
                    }`}>
                    {label}
                  </button>
                );
              })}
            </div>
            {SHOW_RANGE_ARROWS && (
            <button type="button" onClick={() => setOffset((value) => value + 1)} disabled={offset >= 0 || unit === "all"} aria-label="Khoảng sau"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-900 disabled:opacity-30 disabled:hover:bg-transparent dark:text-stone-300 dark:hover:bg-white/5">
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </button>
            )}
          </div>
        </div>
        )}
      </div>

      {/* Bục nhận giải: #2 trái, #1 giữa (cao hơn), #3 phải. */}
      {!loading && hasPodium && (
        <div aria-label="Top 3" className="mt-5 grid grid-cols-3 items-end gap-2 sm:gap-3">
          {top.map((user, idx) => (
            <div key={user.id || idx} className={`relative flex min-w-0 flex-col items-center gap-1.5 rounded-2xl border border-stone-200 bg-white px-2 text-center sm:px-4 dark:border-stone-800 dark:bg-stone-900/60 ${user.vip ? "vip-ring border-2" : ""} ${["order-2 py-6", "order-1 py-4", "order-3 py-3"][idx]}`}>
              <span className="inline-flex items-center rounded-full border border-stone-200 px-2 py-0.5 text-[11px] font-black tabular-nums text-stone-600 dark:border-stone-700 dark:text-stone-300">
                #{idx + 1}
              </span>
              {isMe(user) && (
                <span className="absolute right-2 top-2 text-[10px] font-black text-blue-700 dark:text-blue-400">bạn</span>
              )}
              <Link href={`/member?id=${encodeURIComponent(user.id)}`} aria-label={`Mở hồ sơ ${user.name}`} className="mt-0.5">
                {user.avatar_url ? (
                  <img src={user.avatar_url} alt="" width={48} height={48} loading="lazy" decoding="async" className="h-12 w-12 rounded-full object-cover" />
                ) : (
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-blue-600 text-base font-black text-white">{user.name?.charAt(0)?.toUpperCase() || "?"}</span>
                )}
              </Link>
              <span className="flex w-full min-w-0 items-center justify-center gap-1">
                <Link href={`/member?id=${encodeURIComponent(user.id)}`} title={user.name} className={`block min-w-0 truncate text-sm font-bold text-stone-900 underline-offset-2 hover:underline dark:text-white ${user.vip ? "vip-name font-black" : ""}`}>{user.name}</Link>
                {user.vip && <VipChip />}
              </span>
              <p className={`text-base font-black tabular-nums ${medal[idx]}`}>{score(user)}</p>
              {tab === "vocab" && (
                <p className="flex items-center gap-1 text-[11px] font-bold tabular-nums text-stone-500 dark:text-stone-400">
                  <BookOpen aria-hidden="true" className="h-3 w-3" />{fmt(user.vocab_today)} từ hôm nay
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {showTable && (
        <div className="mt-5 overflow-hidden rounded-2xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900/60">
          {loading && (
            <div aria-busy="true">
              <span className="sr-only" role="status">Đang tải bảng xếp hạng…</span>
              {Array.from({ length: 6 }, (_, i) => (
                <div key={i} aria-hidden="true" className="flex items-center gap-4 border-b border-stone-100 px-4 py-3.5 last:border-0 animate-pulse motion-reduce:animate-none dark:border-stone-800/70">
                  <div className="h-4 w-5 rounded bg-stone-200 dark:bg-stone-700/40" />
                  <div className="h-9 w-9 rounded-full bg-stone-200 dark:bg-stone-700/40" />
                  <div className="h-3 flex-1 rounded bg-stone-200 dark:bg-stone-700/40" />
                  <div className="h-4 w-14 rounded bg-stone-200 dark:bg-stone-700/40" />
                </div>
              ))}
            </div>
          )}

          {!loading && sortedList.length === 0 && (
            <div className="px-6 py-14 text-center">
              <Users aria-hidden="true" className="mx-auto h-8 w-8 text-stone-400" />
              <p className="mt-3 font-bold text-stone-900 dark:text-white">
                {tab === "streak" ? "Chưa có ai giữ chuỗi" : "Chưa có dữ liệu trong khoảng này"}
              </p>
              <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
                {tab === "vocab"
                  ? "Chọn khoảng khác, hoặc học flashcard để ghi tên mình lên bảng từ vựng."
                  : tab === "streak"
                    ? "Điểm danh hôm nay để bắt đầu chuỗi và xuất hiện ở đây."
                    : "Chọn khoảng khác, hoặc học bài để có điểm trong khoảng này."}
              </p>
            </div>
          )}

          {!loading && tableList.length > 0 && (
            <>
            <div className="flex items-center gap-3 border-b border-stone-100 px-4 py-2 text-[10px] font-black uppercase tracking-wider text-stone-400 dark:border-stone-800/70 dark:text-stone-500">
              <span className="w-6 shrink-0 text-right">#</span>
              <span className="flex-1">Thành viên</span>
              <span className="w-24 shrink-0 text-right">{METRIC_LABEL[tab]}</span>
            </div>
            <ol aria-label={`Xếp hạng theo ${METRIC_LABEL[tab]}`}>
              {tableList.map((user, idx) => {
                const isCurrentUser = isMe(user);
                return (
                  <li
                    key={user.id || idx}
                    aria-current={isCurrentUser ? "true" : undefined}
                    className={`flex items-center gap-3 border-b border-stone-100 px-4 py-3 last:border-0 dark:border-stone-800/70 ${isCurrentUser ? "bg-blue-50 dark:bg-blue-500/10" : ""} ${user.vip ? "vip-ring mx-2 my-1.5 rounded-xl border-2" : ""}`}
                  >
                    <span className={`w-6 shrink-0 text-right text-base font-black tabular-nums ${tableOffset ? "text-stone-400" : medal[idx]}`}>
                      {idx + 1 + tableOffset}
                    </span>
                    <Link href={`/member?id=${encodeURIComponent(user.id)}`} aria-label={`Mở hồ sơ ${user.name}`} className="shrink-0">
                      {user.avatar_url ? (
                        <img src={user.avatar_url} alt="" width={36} height={36} loading="lazy" decoding="async" className="h-9 w-9 rounded-full object-cover" />
                      ) : (
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-blue-600 text-sm font-black text-white">{user.name?.charAt(0)?.toUpperCase() || "?"}</span>
                      )}
                    </Link>
                    <div className="min-w-0 flex-1">
                      <p className="flex min-w-0 items-baseline gap-2">
                        <Link href={`/member?id=${encodeURIComponent(user.id)}`} className={`truncate text-sm font-bold text-stone-900 underline-offset-2 hover:underline dark:text-white ${user.vip ? "vip-name font-black" : ""}`}>{user.name}</Link>
                        {user.vip && <VipChip />}
                        {isCurrentUser && <span className="shrink-0 text-xs font-bold text-blue-700 dark:text-blue-400">(bạn)</span>}
                      </p>
                      <p className="truncate text-xs text-stone-500 dark:text-stone-400">{getStudyRank(user.level || 1)} · cấp {user.level || 1}</p>
                    </div>
                    <div className="w-24 shrink-0 text-right tabular-nums">
                      <p className={`text-base font-black ${SCORE_COLOR[tab]}`}>{score(user)}</p>
                      <p className="flex items-center justify-end gap-1 text-xs text-stone-500 dark:text-stone-400">
                        {tab === "vocab" && <><BookOpen aria-hidden="true" className="h-3 w-3" />{fmt(user.vocab_today)} từ hôm nay</>}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
            </>
          )}
        </div>
      )}
    </div>
  );
};
