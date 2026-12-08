"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { BookOpen, Flame, Layers, MessageSquareText, Zap, Users } from "lucide-react";
import { ApiClient, UserProfile, VocabularyLeaderboardEntry } from "../lib/apiClient";
import { getStudyRank } from "../lib/studyRanks";

interface LeaderboardModuleProps {
  currentUser: UserProfile | null;
}

type TabKey = "xp" | "streak" | "vocab" | "sentences" | "cards";
type PeriodKey = "day" | "week" | "month" | "all";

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
  { key: "vocab", label: "Vốn từ", icon: BookOpen },
  { key: "sentences", label: "Vốn câu", icon: MessageSquareText },
  { key: "cards", label: "Thẻ", icon: Layers },
  { key: "xp", label: "XP", icon: Zap },
  { key: "streak", label: "Streak", icon: Flame },
];

// Dùng class .lb-tab-* trong globals.css thay vì bg-*/text-white: theme sáng có rule ép
// [class*="text-white"] thành chữ đen, nên chữ trắng trên nền màu phải khai báo riêng.
const TAB_ACTIVE: Record<TabKey, string> = {
  xp: "lb-tab-active lb-tab-xp",
  streak: "lb-tab-active lb-tab-streak",
  vocab: "lb-tab-active lb-tab-vocab",
  sentences: "lb-tab-active lb-tab-sentences",
  cards: "lb-tab-active lb-tab-cards",
};

const SCORE_COLOR: Record<TabKey, string> = {
  xp: "lb-score-xp",
  streak: "lb-score-amber",
  vocab: "lb-score-emerald",
  sentences: "lb-score-sentences",
  cards: "lb-score-cards",
};

const METRIC_LABEL: Record<TabKey, string> = {
  xp: "XP",
  streak: "Streak",
  vocab: "Vốn từ",
  sentences: "Vốn câu",
  cards: "Thẻ",
};

const PERIOD_UNITS: { key: PeriodKey; label: string }[] = [
  { key: "day", label: "Hôm nay" },
  { key: "week", label: "Tuần này" },
  { key: "month", label: "Tháng này" },
  { key: "all", label: "Tất cả" },
];

export const LeaderboardModule: React.FC<LeaderboardModuleProps> = ({ currentUser }) => {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [vocabulary, setVocabulary] = useState<VocabularyLeaderboardEntry[]>([]);
  const [me, setMe] = useState<(BoardRow & { rank: number }) | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<TabKey>("vocab");
  const [period, setPeriod] = useState<PeriodKey>("week");
  const sort = tab;

  useEffect(() => {
    let active = true;
    setLoading(true);
    ApiClient.getLeaderboard(period, sort).then((data) => {
      if (!active) return;
      setUsers(data.users);
      setVocabulary(data.vocabulary);
      setMe(data.me);
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [period, sort]);

  const fmt = (value: number | undefined) => (value || 0).toLocaleString("vi-VN");
  const value = (user: BoardRow) => {
    if (tab === "vocab" || tab === "sentences" || tab === "cards") return user.vocab_total || 0;
    if (tab === "streak") return user.streak || 0;
    return user.xp || 0;
  };
  const score = (user: BoardRow) =>
    tab === "vocab" ? `${fmt(user.vocab_total)} từ` : tab === "sentences" ? `${fmt(user.vocab_total)} câu` : tab === "cards" ? `${fmt(user.vocab_total)} thẻ` : tab === "xp" ? `${fmt(user.xp)} XP` : `${fmt(user.streak)} ngày`;

  // Streak chỉ hiện người còn chuỗi sống (server đã lọc và trả chuỗi hiện tại).
  const rows: BoardRow[] = tab === "vocab" || tab === "sentences" || tab === "cards"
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

  return (
    <div className="mx-auto max-w-3xl pb-[calc(6rem+env(safe-area-inset-bottom))] animate-fadeIn motion-reduce:animate-none">
      {/* Không dùng <header>: globals.css tô nền trắng cho mọi header ở giao diện sáng.
          Không có tiêu đề trang: sidebar đã chỉ rõ đang ở mục Bảng xếp hạng. */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div role="group" aria-label="Xếp hạng theo" className="flex w-full rounded-xl border border-stone-200 bg-stone-100 p-1 sm:w-auto dark:border-stone-800 dark:bg-transparent">
          {TABS.map(({ key, label, icon: Icon }) => {
            const active = tab === key;
            return (
              <button key={key} type="button" onClick={() => setTab(key)} aria-pressed={active}
                className={`inline-flex min-h-9 flex-1 items-center justify-center gap-0.5 whitespace-nowrap rounded-lg px-1 text-[13px] sm:flex-none sm:gap-1.5 sm:px-3 sm:text-sm font-bold transition-colors duration-200 ${
                  active ? TAB_ACTIVE[key] : "text-stone-700 hover:bg-white hover:text-stone-900 dark:text-stone-400 dark:hover:bg-transparent dark:hover:text-white"
                }`}>
                <Icon aria-hidden="true" className="hidden h-4 w-4 min-[390px]:block" />{label}
              </button>
            );
          })}
        </div>

        {tab === "streak" || tab === "vocab" || tab === "sentences" ? (
          // Streak và vốn từ là số đang có tới hôm nay nên không có mốc ngày/tháng/năm để chọn.
          <p className="text-xs font-bold text-stone-600 dark:text-stone-400">
            {tab === "streak" ? "Chuỗi ngày đang duy trì – tính tới hôm nay" : tab === "sentences" ? "Câu mẫu ngữ pháp đã chín (khoảng ôn từ 21 ngày) – tính tới hôm nay" : "Từ đã chín (khoảng ôn từ 21 ngày) – tính tới hôm nay"}
          </p>
        ) : (
        <div role="group" aria-label="Khoảng thời gian" className="flex w-full rounded-xl border border-stone-200 px-1 sm:w-auto dark:border-stone-800">
          <div className="flex flex-1 rounded-lg bg-stone-100 p-0.5 dark:bg-white/5">
            {PERIOD_UNITS.map(({ key, label }) => {
              const active = period === key;
              return (
                <button key={key} type="button" aria-pressed={active}
                  onClick={() => setPeriod(key)}
                  className={`inline-flex min-h-8 flex-1 items-center justify-center whitespace-nowrap rounded-md px-2 text-xs sm:flex-none sm:px-3 font-bold transition-colors duration-200 ${
                    active ? "bg-stone-900 text-white dark:bg-white dark:text-stone-900" : "text-stone-700 hover:bg-white hover:text-stone-900 dark:text-stone-400 dark:hover:bg-transparent dark:hover:text-white"
                  }`}>
                  {label}
                </button>
              );
            })}
          </div>
        </div>
        )}
      </div>

      {/* Bục nhận giải: #2 trái, #1 giữa (cao hơn), #3 phải. */}
      {!loading && hasPodium && (
        <div aria-label="Top 3" className="mt-5 grid grid-cols-3 items-end gap-2 sm:gap-3">
          {top.map((user, idx) => (
            <div key={user.id || idx} className={`relative flex min-w-0 flex-col items-center gap-1.5 rounded-2xl border border-stone-200 bg-white px-1.5 text-center sm:px-4 dark:border-stone-800 dark:bg-stone-900/60 ${user.vip ? "vip-ring border-2" : ""} ${["order-2 py-6", "order-1 py-4", "order-3 py-3"][idx]}`}>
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
                <Link href={`/member?id=${encodeURIComponent(user.id)}`} title={user.name} className={`line-clamp-2 min-w-0 break-words text-xs font-bold leading-snug sm:text-sm text-stone-900 underline-offset-2 hover:underline sm:text-sm dark:text-white ${user.vip ? "vip-name font-black" : ""}`}>{user.name}</Link>
                {user.vip && <VipChip />}
              </span>
              <p className={`text-[15px] font-black tabular-nums sm:text-base ${medal[idx]}`}>{score(user)}</p>
              {tab === "cards" && (
                <p className="flex items-center gap-1 text-[11px] font-bold tabular-nums text-stone-500 dark:text-stone-400">
                  <Layers aria-hidden="true" className="h-3 w-3" />{fmt(user.vocab_today)} hôm nay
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
                  ? "Một từ chín khi khoảng ôn của thẻ đạt 21 ngày. Ôn đều mỗi ngày để có tên ở đây."
                  : tab === "sentences"
                  ? "Học bộ câu mẫu ngữ pháp ở Khám phá. Một câu chín khi khoảng ôn đạt 21 ngày."
                  : tab === "cards"
                  ? "Chọn khoảng khác, hoặc học flashcard để ghi tên mình lên bảng số thẻ."
                  : tab === "streak"
                    ? "Điểm danh hôm nay để bắt đầu chuỗi và xuất hiện ở đây."
                    : "Chọn khoảng khác, hoặc học bài để có điểm trong khoảng này."}
              </p>
            </div>
          )}

          {!loading && tableList.length > 0 && (
            <>
            <div className="flex items-center gap-2 border-b border-stone-100 px-3 py-2 text-[10px] font-black uppercase tracking-wider text-stone-400 sm:gap-3 sm:px-4 dark:border-stone-800/70 dark:text-stone-500">
              <span className="w-6 shrink-0 text-right">#</span>
              <span className="flex-1">Thành viên</span>
              <span className="w-[5.5rem] shrink-0 text-right sm:w-24">{METRIC_LABEL[tab]}</span>
            </div>
            <ol aria-label={`Xếp hạng theo ${METRIC_LABEL[tab]}`}>
              {tableList.map((user, idx) => {
                const isCurrentUser = isMe(user);
                return (
                  <li
                    key={user.id || idx}
                    aria-current={isCurrentUser ? "true" : undefined}
                    className={`flex items-center gap-2 border-b border-stone-100 px-3 py-3 last:border-0 sm:gap-3 sm:px-4 dark:border-stone-800/70 ${isCurrentUser ? "bg-blue-50 dark:bg-blue-500/10" : ""} ${user.vip ? "vip-ring mx-2 my-1.5 rounded-xl border-2" : ""}`}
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
                        <Link href={`/member?id=${encodeURIComponent(user.id)}`} title={user.name} className={`truncate text-sm font-bold text-stone-900 underline-offset-2 hover:underline dark:text-white ${user.vip ? "vip-name font-black" : ""}`}>{user.name}</Link>
                        {user.vip && <VipChip />}
                        {isCurrentUser && <span className="shrink-0 text-xs font-bold text-blue-700 dark:text-blue-400">(bạn)</span>}
                      </p>
                      <p className="truncate text-xs text-stone-500 dark:text-stone-400">{getStudyRank(user.level || 1)} – cấp {user.level || 1}</p>
                    </div>
                    <div className="w-[5.5rem] shrink-0 text-right tabular-nums sm:w-24">
                      <p className={`text-base font-black ${SCORE_COLOR[tab]}`}>{score(user)}</p>
                      <p className="flex items-center justify-end gap-1 whitespace-nowrap text-[11px] text-stone-500 sm:text-xs dark:text-stone-400">
                        {tab === "cards" && <><Layers aria-hidden="true" className="h-3 w-3" />{fmt(user.vocab_today)} hôm nay</>}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
            {me && (
              // Người xem ngoài top 50: thêm một dòng hạng của mình, cách bảng bằng một vạch.
              <div aria-label="Hạng của bạn" className="flex items-center gap-2 border-t-4 border-stone-100 bg-blue-50 px-3 py-3 sm:gap-3 sm:px-4 dark:border-stone-800 dark:bg-blue-500/10">
                <span className="shrink-0 text-right text-base font-black tabular-nums text-stone-500 dark:text-stone-400">{me.rank}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-stone-900 dark:text-white">Hạng của bạn</p>
                  <p className="truncate text-xs text-stone-500 dark:text-stone-400">{me.name}</p>
                </div>
                <div className="w-[5.5rem] shrink-0 text-right tabular-nums sm:w-24">
                  <p className={`text-base font-black ${SCORE_COLOR[tab]}`}>{score(me)}</p>
                </div>
              </div>
            )}
            </>
          )}
        </div>
      )}
    </div>
  );
};
