"use client";

import React, { useState, useMemo, useEffect } from "react";
import { AppShell } from "../../components/AppShell";
import { useApp } from "../../contexts/AppProvider";
import { CURATED_DECKS, curatedDeckToAnkiDeck, CuratedDeckItem, IS_DEMO_DECKS_ENABLED, sharedDeckToExploreDeck, isCommunityExploreDeck } from "../../data/curatedDecks";
import { deckTransitionName } from "../../lib/viewTransition";
import { DeckIcon } from "../../components/DeckIcon";
import { deckDisplayTitle } from "../../data/curatedDeckRuntime";
import { courseVocabularyToExploreDecks, loadCourseVocabulary, loadSeoulExploreDecks, SEOUL_EXPLORE_DECK_IDS } from "../../lib/courseVocabulary";
import type { TopikDeck } from "../../lib/courseVocabulary";
import { ApiClient } from "../../lib/apiClient";
import {
  ChevronDown,
  Search,
  Check,
  Plus,
  BookOpen,
  Sparkles,
  Eye,
  Trash2,
  ArrowUp,
  ArrowDown,
  List,
  LayoutGrid,
} from "lucide-react";

// Điều hướng dùng <a> thay vì next/link vì app build static export.
// Sơ cấp 1–2, Trung cấp 3–4, Cao cấp 5–6
const LEVEL_DECK_IDS = ["course-1100", "course-1200", "course-1300", "course-1400", "course-1500", "course-1600"];

const COURSE_BOOK_IDS = ["course-2000", "course-2100", "course-2200", "course-2300", "course-2400", "course-2500", "course-3000", "course-3100", "course-3200", "course-3300"];

// Tạm ẩn khỏi Khám phá: người đã thêm vẫn học bình thường, link /explore/<id> vẫn mở được.
const HIDDEN_EXPLORE_IDS = new Set([
  ...LEVEL_DECK_IDS, ...COURSE_BOOK_IDS,
  "topik-vocab-level1-2", "topik-vocab-level3-4", "topik-vocab-level5-6", "topik-grammar-220",
  "course-1000", "course-1700", "course-1800", "course-1900", "course-2600", "course-2700", "course-2800", "course-2900",
]);


type SortKey = "name" | "level" | "cards" | "adds";
const LEVEL_ORDER: Record<string, number> = { "Sơ cấp": 0, "Trung cấp": 1, "Cao cấp": 2, "Mọi cấp độ": 3 };
const deckCardCount = (d: CuratedDeckItem) => d.cardCount ?? d.cards.length;
// Desktop: bảng 5 cột (tên | cấp độ | số thẻ | số lượt tải | hành động). Mobile: danh sách một cột, cấp độ và số thẻ nằm dưới tên.
const ROW_GRID = "sm:grid sm:grid-cols-[minmax(0,1fr)_6rem_4.5rem_4rem_6.5rem] items-center gap-3";

export default function ExplorePage() {
  const { userDecks, handleDeckImported, handleRemoveDeck, currentUser, handleOpenAuth } = useApp();
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sort, setSort] = useState<{ key: SortKey; dir: "asc" | "desc" } | null>(null);
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const [addedNotice, setAddedNotice] = useState<string | null>(null);
  const [view, setView] = useState<"list" | "bento">("bento");
  const [courseDecks, setCourseDecks] = useState<TopikDeck[]>([]);
  const [seoulDecks, setSeoulDecks] = useState<CuratedDeckItem[]>([]);
  const [sharedDecks, setSharedDecks] = useState<CuratedDeckItem[]>([]);
  const [addCounts, setAddCounts] = useState<Record<string, number>>({});
  const [deckOverrides, setDeckOverrides] = useState<Array<{ sharedId: string; deckId: string; title: string; description: string; visibility: "public" | "private"; cardCount: number }>>([]);

  useEffect(() => {
    let mounted = true;
    void loadCourseVocabulary().then((data) => {
      if (mounted) setCourseDecks(data?.decks || []);
    });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    let mounted = true;
    void loadSeoulExploreDecks().then((decks) => {
      if (mounted) setSeoulDecks(decks);
    });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    let mounted = true;
    void ApiClient.getPublicSharedDecks().then((decks) => {
      if (mounted) setSharedDecks(decks.map(sharedDeckToExploreDeck));
    });
    void fetch("/api/explore/deck-overrides", { cache: "no-store" }).then((r) => r.ok ? r.json() : null)
      .then((data) => { if (mounted) setDeckOverrides(data?.overrides || []); }).catch(() => undefined);
    void fetch("/api/explore/deck-adds").then((r) => r.ok ? r.json() : null)
      .then((data) => { if (mounted) setAddCounts(data?.counts || {}); }).catch(() => undefined);
    return () => { mounted = false; };
  }, []);

  // Ghi nhớ kiểu hiển thị người dùng đã chọn (danh sách hoặc bento).
  useEffect(() => {
    try {
      // Mặc định bento; chỉ đổi khi người dùng đã chọn danh sách.
      if (window.localStorage.getItem("haechivn_explore_view") === "list") setView("list");
    } catch {}
  }, []);

  const changeView = (next: "list" | "bento") => {
    setView(next);
    try { window.localStorage.setItem("haechivn_explore_view", next); } catch {}
  };

  const baseDecks = useMemo(() => [
    ...CURATED_DECKS,
    ...courseVocabularyToExploreDecks({ version: 1, source: "", courseCount: 0, wordCount: 0, decks: courseDecks }),
    ...seoulDecks,
    ...sharedDecks,
  ], [courseDecks, seoulDecks, sharedDecks]);
  const exploreDecks = useMemo(() => {
    const overrideMap = new Map(deckOverrides.map((item) => [item.deckId.replace(/^catalog:/, ""), item]));
    return baseDecks.flatMap((deck) => {
      if (HIDDEN_EXPLORE_IDS.has(deck.id)) return [];
      const override = overrideMap.get(deck.id);
      if (override?.visibility === "private") return [];
      if (!override) return [deck];
      return [{ ...deck, title: override.title, description: override.description, cardCount: override.cardCount, sharedId: override.sharedId }];
    });
  }, [baseDecks, deckOverrides]);

  const deckHref = (deck: CuratedDeckItem) => deck.id.startsWith("shared-")
    ? `/explore/shared?id=${encodeURIComponent(deck.id.slice("shared-".length))}`
    : `/explore/${deck.id}`;

  // Check if a curated deck is already inside userDecks
  const isDeckAdded = (deck: CuratedDeckItem) => {
    const targetAnkiDeck = curatedDeckToAnkiDeck(deck);
    return userDecks.some(
      (ud) => ud.id === targetAnkiDeck.id || ud.name === targetAnkiDeck.name
    );
  };

  const handleAddDeck = async (deck: CuratedDeckItem) => {
    if (!currentUser) return handleOpenAuth(true);
    let currentDeck = deck;
    if (deck.id.startsWith("shared-") && (!deck.cards || deck.cards.length === 0)) {
      const sharedId = deck.sharedId || deck.id.slice("shared-".length);
      const record = await ApiClient.getSharedDeck(sharedId);
      if (record && record.cards?.length) {
        currentDeck = sharedDeckToExploreDeck(record);
      }
    } else {
      const override = deckOverrides.find((item) => item.deckId.replace(/^catalog:/, "") === deck.id);
      if (override) {
        const response = await fetch(`/api/explore/deck-overrides?id=${encodeURIComponent(deck.id)}`, { cache: "no-store" });
        if (response.ok) {
          const payload = await response.json() as { deck?: { cards?: CuratedDeckItem["cards"] } };
          if (payload.deck?.cards) currentDeck = { ...deck, cards: payload.deck.cards };
        }
      }
    }
    handleDeckImported(curatedDeckToAnkiDeck(currentDeck));
    if (!isDeckAdded(deck)) {
      setAddCounts((c) => ({ ...c, [deck.id]: (c[deck.id] || 0) + 1 }));
      void fetch("/api/explore/deck-adds", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ deckId: deck.id }) }).catch(() => undefined);
    }
    setAddedNotice(`Đã thêm bộ thẻ "${deckDisplayTitle(currentDeck.title)}" vào Kho thẻ!`);
    setTimeout(() => setAddedNotice(null), 3500);
  };

  const handleRemoveCurated = (deck: CuratedDeckItem) => {
    const ankiDeck = curatedDeckToAnkiDeck(deck);
    const saved = userDecks.find((item) => item.id === ankiDeck.id || item.name === ankiDeck.name);
    if (saved) handleRemoveDeck(saved.id);
  };

  const filteredDecks = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return exploreDecks.filter(
      (deck) =>
        (!q ||
          deck.title.toLowerCase().includes(q) ||
          deck.description.toLowerCase().includes(q) ||
          deck.author.name.toLowerCase().includes(q) ||
          deck.tags.some((t) => t.toLowerCase().includes(q)))
    );
  }, [exploreDecks, searchQuery]);

  const sortedDecks = useMemo(() => {
    if (!sort) return filteredDecks;
    const sign = sort.dir === "asc" ? 1 : -1;
    const cmp = (a: CuratedDeckItem, b: CuratedDeckItem) =>
      sort.key === "name"
        ? a.title.localeCompare(b.title, "vi")
        : sort.key === "level"
          ? (LEVEL_ORDER[a.level] ?? 9) - (LEVEL_ORDER[b.level] ?? 9)
          : sort.key === "adds"
            ? (addCounts[a.id] || 0) - (addCounts[b.id] || 0)
            : deckCardCount(a) - deckCardCount(b);
    return [...filteredDecks].sort((a, b) => sign * cmp(a, b));
  }, [filteredDecks, sort, addCounts]);

  const toggleSort = (key: SortKey) =>
    setSort((prev) => (prev?.key === key ? { key, dir: prev.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" }));

  const groupedDecks = useMemo(() => {
    const isLevel = (d: CuratedDeckItem) => LEVEL_DECK_IDS.includes(d.id);
    const isCourse = (d: CuratedDeckItem) => d.id.startsWith("curriculum-") || SEOUL_EXPLORE_DECK_IDS.includes(d.id) || COURSE_BOOK_IDS.includes(d.id);
    const isTopik = (d: CuratedDeckItem) => !isLevel(d) && !isCourse(d) && d.category === "topik" && d.id !== "course-topic-vocabulary";
    const isCommunity = (d: CuratedDeckItem) => isCommunityExploreDeck(d);
    // Mỗi bộ luôn nằm đúng mục; sắp xếp chỉ đổi thứ tự bên trong từng mục.
    const levels = sortedDecks.filter(isLevel);
    if (!sort) levels.sort((a, b) => LEVEL_DECK_IDS.indexOf(a.id) - LEVEL_DECK_IDS.indexOf(b.id));
    const courses = sortedDecks.filter(isCourse);
    const topik = sortedDecks.filter(isTopik);
    const community = sortedDecks.filter(isCommunity);
    const themes = sortedDecks.filter((d) => !isLevel(d) && !isCourse(d) && !isTopik(d) && !isCommunity(d));
    const groups: { label: string; decks: CuratedDeckItem[] }[] = [];
    if (levels.length > 0) groups.push({ label: "Cấp độ", decks: levels });
    if (courses.length > 0) groups.push({ label: "Giáo trình", decks: courses });
    if (topik.length > 0) groups.push({ label: "TOPIK", decks: topik });
    if (themes.length > 0) groups.push({ label: "Chủ đề", decks: themes });
    if (community.length > 0) groups.push({ label: "Cộng đồng chia sẻ", decks: community });
    return groups;
  }, [sortedDecks, sort]);

  const iconAction = "relative z-10 inline-flex h-8 w-8 items-center justify-center rounded-lg transition cursor-pointer shrink-0";
  const LEVEL_PILL: Record<string, string> = {
    "Sơ cấp": "bg-emerald-100 text-emerald-800",
    "Trung cấp": "bg-amber-100 text-amber-800",
    "Cao cấp": "bg-rose-100 text-rose-800",
  };
  // Thẻ bento tô nguyên khối theo cấp độ: nền, viền và chữ cùng một hệ màu.
  const LEVEL_CARD: Record<string, { card: string; title: string; meta: string; pill: string }> = {
    "Sơ cấp": {
      card: "border-emerald-200 bg-emerald-100 hover:bg-emerald-200/80 dark:border-emerald-900 dark:bg-emerald-950 dark:hover:bg-emerald-900",
      title: "text-emerald-950 dark:text-emerald-50",
      meta: "text-emerald-800 dark:text-emerald-200",
      pill: "bg-white/70 text-emerald-900 dark:bg-emerald-900/70 dark:text-emerald-100",
    },
    "Trung cấp": {
      card: "border-amber-200 bg-amber-100 hover:bg-amber-200/80 dark:border-amber-900 dark:bg-amber-950 dark:hover:bg-amber-900",
      title: "text-amber-950 dark:text-amber-50",
      meta: "text-amber-800 dark:text-amber-200",
      pill: "bg-white/70 text-amber-900 dark:bg-amber-900/70 dark:text-amber-100",
    },
    "Cao cấp": {
      card: "border-rose-200 bg-rose-100 hover:bg-rose-200/80 dark:border-rose-900 dark:bg-rose-950 dark:hover:bg-rose-900",
      title: "text-rose-950 dark:text-rose-50",
      meta: "text-rose-800 dark:text-rose-200",
      pill: "bg-white/70 text-rose-900 dark:bg-rose-900/70 dark:text-rose-100",
    },
    "Mọi cấp độ": {
      card: "border-stone-200 bg-stone-100 hover:bg-stone-200/80 dark:border-stone-700 dark:bg-stone-800 dark:hover:bg-stone-700",
      title: "text-stone-900 dark:text-stone-50",
      meta: "text-stone-700 dark:text-stone-300",
      pill: "bg-white text-stone-800 shadow-xs dark:bg-stone-900 dark:text-stone-100",
    },
  };

  const renderDeckRow = (deck: CuratedDeckItem) => {
    const added = isDeckAdded(deck);
    const isCommunity = isCommunityExploreDeck(deck);
    // Tên đã có cấp độ (Từ vựng Sơ cấp 1...) thì không cần nhãn cấp độ nữa.
    const showLevel = !deck.title.toLowerCase().includes(deck.level.toLowerCase());
    return (
      <li key={deck.id} data-tour="explore-deck" className={`${ROW_GRID} relative grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 px-2 -mx-2 py-2.5 sm:py-3 rounded-xl transition-colors hover:bg-stone-100 dark:hover:bg-stone-800/60`}>
        <a href={deckHref(deck)} className="flex items-center gap-3 min-w-0 group cursor-pointer after:absolute after:inset-0 after:content-['']">
          <DeckIcon name={deck.iconName} className="w-5 h-5 shrink-0 text-stone-400 group-hover:text-sky-500 transition" />
          <div className="min-w-0">
            <h3 className="min-w-0 text-sm font-semibold text-stone-900 dark:text-white line-clamp-2 sm:line-clamp-1 group-hover:text-sky-500 transition">
              {deckDisplayTitle(deck.title)}
              <span className="sm:hidden font-normal text-stone-500 dark:text-stone-400"> ({deckCardCount(deck).toLocaleString("vi-VN")})</span>
              {showLevel && <span className={`sm:hidden ml-1.5 align-middle rounded-full px-1.5 py-0.5 text-[10px] font-bold ${LEVEL_PILL[deck.level] || "bg-stone-100 text-stone-700"}`}>{deck.level}</span>}
            </h3>
            {isCommunity && deck.author?.name && (
              <p className="mt-0.5 text-[11px] font-medium text-stone-500 dark:text-stone-400">
                Tác giả: <span className="font-bold text-sky-600 dark:text-sky-400">{deck.author.name}</span>
                {deck.description && <span className="block text-stone-400 dark:text-stone-500">{deck.description}</span>}
              </p>
            )}
          </div>
        </a>
        <span className="hidden sm:block text-xs text-stone-500 dark:text-stone-400 truncate">
          {isCommunity && deck.author?.name ? `bởi ${deck.author.name}` : deck.level}
        </span>
        <span className="hidden sm:block text-xs text-stone-500 dark:text-stone-400 tabular-nums text-right">{deckCardCount(deck)}</span>
        <span className="hidden sm:block text-xs text-stone-500 dark:text-stone-400 tabular-nums text-right">{(addCounts[deck.id] || 0).toLocaleString("vi-VN")}</span>

        {added ? (
          <div className="relative z-10 flex items-center justify-end gap-0.5 shrink-0">
            <a href="/flashcards" title="Học bộ thẻ này" aria-label="Học bộ thẻ này" className={`${iconAction} text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10`}>
              <Check className="w-4 h-4" />
            </a>
            <button
              onClick={() => handleRemoveCurated(deck)}
              title="Gỡ bộ thẻ khỏi kho thẻ"
              aria-label="Gỡ bộ thẻ khỏi kho thẻ"
              className={`${iconAction} text-stone-400 hover:text-rose-500 hover:bg-rose-500/10`}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ) : isCommunity ? (
          <div className="relative z-10 flex items-center justify-end gap-0.5 shrink-0">
            <a href={deckHref(deck)} title="Xem bộ thẻ" aria-label="Xem bộ thẻ" className={`${iconAction} text-stone-500 dark:text-stone-400 hover:bg-stone-500/10`}>
              <Eye className="w-4 h-4" />
            </a>
            <button
              onClick={() => void handleAddDeck(deck)}
              title="Thêm vào kho thẻ"
              aria-label={`Thêm ${deckDisplayTitle(deck.title)} vào kho thẻ`}
              className={`${iconAction} text-sky-600 dark:text-sky-400 hover:bg-sky-500/10`}
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => void handleAddDeck(deck)}
            title="Thêm vào kho thẻ"
            aria-label={`Thêm ${deckDisplayTitle(deck.title)} vào kho thẻ`}
            className={`${iconAction} justify-self-end text-sky-600 dark:text-sky-400 hover:bg-sky-500/10`}
          >
            <Plus className="w-5 h-5" />
          </button>
        )}
      </li>
    );
  };

  const sortHeader = (key: SortKey, label: string, className = "") => {
    const active = sort?.key === key;
    const Arrow = sort?.dir === "desc" ? ArrowDown : ArrowUp;
    return (
      <button
        onClick={() => toggleSort(key)}
        aria-label={`Sắp xếp theo ${label}`}
        className={`inline-flex items-center gap-1 text-[11px] uppercase tracking-wider font-semibold cursor-pointer transition ${
          active ? "text-sky-500" : "text-stone-400 hover:text-stone-600 dark:hover:text-stone-300"
        } ${className}`}
      >
        {label}
        {active && <Arrow className="w-3 h-3" />}
      </button>
    );
  };

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto space-y-5 pb-20 animate-fadeIn">
        {/* Toast thông báo khi thêm thẻ (nằm trên BottomNav ở mobile) */}
        {addedNotice && (
          <div className="fixed bottom-24 lg:bottom-6 left-1/2 -translate-x-1/2 lg:left-auto lg:right-6 lg:translate-x-0 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-emerald-600 text-white font-medium text-xs animate-slideUp whitespace-nowrap">
            <Check className="w-4 h-4 shrink-0" />
            <span>{addedNotice}</span>
            <a href="/flashcards" className="ml-2 underline font-bold hover:text-emerald-100">
              Xem ngay →
            </a>
          </div>
        )}

        {/* Chỉ còn ô tìm kiếm */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <div data-tour="explore-search" className="relative basis-full sm:basis-0 flex-1 min-w-0">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm bộ thẻ…"
              aria-label="Tìm bộ thẻ"
              className="w-full h-10 text-sm pl-9 pr-3 rounded-xl bg-transparent border border-stone-200 dark:border-stone-800 text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 transition"
            />
          </div>
          <div role="group" aria-label="Kiểu hiển thị" data-tour="explore-view" className="ml-auto flex items-center gap-0.5 rounded-xl border border-stone-200 dark:border-stone-800 p-0.5">
            <button
              type="button"
              onClick={() => changeView("list")}
              aria-pressed={view === "list"}
              title="Hiển thị dạng danh sách"
              aria-label="Hiển thị dạng danh sách"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition cursor-pointer ${
                view === "list" ? "bg-stone-900 text-white dark:bg-white dark:text-stone-900" : "text-stone-500 hover:text-stone-700 dark:text-stone-400 dark:hover:text-stone-200"
              }`}
            >
              <List className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => changeView("bento")}
              aria-pressed={view === "bento"}
              title="Hiển thị dạng bento"
              aria-label="Hiển thị dạng bento"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition cursor-pointer ${
                view === "bento" ? "bg-stone-900 text-white dark:bg-white dark:text-stone-900" : "text-stone-500 hover:text-stone-700 dark:text-stone-400 dark:hover:text-stone-200"
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
          </div>
        </div>

        {exploreDecks.length === 0 ? (
          <div className="text-center py-16 space-y-3">
            <Sparkles className="w-8 h-8 text-stone-300 dark:text-stone-600 mx-auto" />
            <p className="text-sm text-stone-500 dark:text-stone-400">
              Kho bộ thẻ đang được biên soạn.
            </p>
            <a href="/flashcards" className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-500 hover:text-sky-600">
              <BookOpen className="w-4 h-4" /> Đến kho thẻ của tôi
            </a>
          </div>
        ) : filteredDecks.length === 0 ? (
          <div className="text-center py-16 space-y-3">
            <p className="text-sm text-stone-500 dark:text-stone-400">Không tìm thấy bộ thẻ phù hợp.</p>
            <button
              onClick={() => {
                setSearchQuery("");
              }}
              className="text-sm font-semibold text-sky-500 hover:text-sky-600 cursor-pointer"
            >
              Xóa tìm kiếm
            </button>
          </div>
        ) : view === "bento" ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {sortedDecks.map((deck) => {
              const tone = LEVEL_CARD[deck.level] || LEVEL_CARD["Mọi cấp độ"];
              return (
                <a
                  key={deck.id}
                  href={deckHref(deck)}
                  data-tour="explore-deck"
                  style={{ viewTransitionName: deckTransitionName(deck.id) }}
                  className={`group relative flex min-h-[6.5rem] flex-col justify-between gap-3 rounded-xl border p-4 transition-colors ${tone.card}`}
                >
                  <h3 className={`text-sm font-bold leading-snug line-clamp-2 ${tone.title}`}>
                    {deckDisplayTitle(deck.title)}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${tone.pill}`}>
                      {deck.level}
                    </span>
                    <span className={`text-[11px] font-semibold tabular-nums ${tone.meta}`}>
                      {deckCardCount(deck).toLocaleString("vi-VN")} thẻ
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        ) : (
          <div className="space-y-1">
            <div className="flex items-center gap-4 pb-2 border-b border-stone-200 dark:border-stone-800 sm:hidden">
              <span className="text-[11px] uppercase tracking-wider text-stone-400">Sắp xếp</span>
              {sortHeader("name", "Tên")}
              {sortHeader("level", "Cấp độ")}
              {sortHeader("cards", "Thẻ")}
            </div>
            <div className={`${ROW_GRID} hidden pb-2 border-b border-stone-200 dark:border-stone-800`}>
              <div className="pl-8">{sortHeader("name", "Tên")}</div>
              <div>{sortHeader("level", "Cấp độ")}</div>
              <div className="text-right">{sortHeader("cards", "Thẻ", "justify-end w-full")}</div>
              <div className="text-right">{sortHeader("adds", "Tải", "justify-end w-full")}</div>
              <span />
            </div>
            {groupedDecks ? (
          <div className="space-y-6">
            {groupedDecks.map((group) => (
              <div key={group.label} className="space-y-1">
                <h2>
                  <button
                    type="button"
                    aria-expanded={!collapsed[group.label]}
                    onClick={() => setCollapsed((c) => ({ ...c, [group.label]: !c[group.label] }))}
                    className="flex items-center gap-1 w-full text-left text-[11px] uppercase tracking-wider text-stone-400 hover:text-stone-600 dark:hover:text-stone-300 font-semibold px-0.5 py-1 cursor-pointer"
                  >
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${collapsed[group.label] ? "-rotate-90" : ""}`} />
                    {group.label} <span className="font-normal">({group.decks.length})</span>
                  </button>
                </h2>
                {!collapsed[group.label] && (
                  <ul className="divide-y divide-stone-200/70 dark:divide-stone-800/70">
                    {group.decks.map((deck) => renderDeckRow(deck))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        ) : (
          <ul className="divide-y divide-stone-200/70 dark:divide-stone-800/70">
            {sortedDecks.map((deck) => renderDeckRow(deck))}
          </ul>
            )}
          </div>
        )}
      </div>
    </AppShell>
  );
}
