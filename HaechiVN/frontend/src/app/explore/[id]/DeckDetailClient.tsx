"use client";

import React, { useState, useMemo, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AppShell } from "../../../components/AppShell";
import { useApp } from "../../../contexts/AppProvider";
import { CURATED_DECKS, curatedDeckToAnkiDeck, IS_DEMO_DECKS_ENABLED, sharedDeckToExploreDeck } from "../../../data/curatedDecks";
import { activateProps } from "../../../lib/a11y";
import { deckTransitionName } from "../../../lib/viewTransition";
import { DeckIcon } from "../../../components/DeckIcon";
import { deckDisplayTitle } from "../../../data/curatedDeckRuntime";
import { speakKorean } from "../../../lib/koreanSpeech";
import { courseToExploreDeck, curriculumToExploreDeck, loadCourseVocabulary, loadSeoulExploreDecks, SEOUL_EXPLORE_DECK_IDS } from "../../../lib/courseVocabulary";
import { ApiClient } from "../../../lib/apiClient";
import type { CuratedDeckItem } from "../../../data/curatedDecks";
import {
  ArrowLeft,
  Check,
  Plus,
  BookOpen,
  Volume2,
  Star,
  Download,
  Layers,
  ShieldCheck,
  Trash2,
  RotateCcw,
  Globe2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
} from "lucide-react";

const HEADER_LEVEL: Record<string, string> = {
  "Sơ cấp": "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  "Trung cấp": "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  "Cao cấp": "bg-rose-500/10 text-rose-600 dark:text-rose-400",
};

export default function DeckDetailClient({ id }: { id: string }) {
  const { userDecks, handleDeckImported, handleRemoveDeck, currentUser, handleOpenAuth } = useApp();
  const [courseDeck, setCourseDeck] = useState<CuratedDeckItem | null>(null);
  const [catalogOverride, setCatalogOverride] = useState<Partial<CuratedDeckItem> | null>(null);
  const [catalogHidden, setCatalogHidden] = useState(false);
  const [courseLoaded, setCourseLoaded] = useState(!id.startsWith("course-") && !id.startsWith("curriculum-") && !id.startsWith("shared-") && !SEOUL_EXPLORE_DECK_IDS.includes(id));

  useEffect(() => {
    if (!SEOUL_EXPLORE_DECK_IDS.includes(id)) return;
    let active = true;
    void loadSeoulExploreDecks().then((decks) => {
      if (active) {
        setCourseDeck(decks.find((deck) => deck.id === id) || null);
        setCourseLoaded(true);
      }
    });
    return () => { active = false; };
  }, [id]);

  useEffect(() => {
    if (!id.startsWith("course-") && !id.startsWith("curriculum-")) return;
    let active = true;
    void loadCourseVocabulary().then((data) => {
      const courses = data?.decks.flatMap((group) => group.courses) || [];
      const course = id.startsWith("course-")
        ? courses.find((item) => `course-${item.id}` === id)
        : null;
      const curriculum = id === "curriculum-sejong"
        ? curriculumToExploreDeck(courses, "sejong")
        : id === "curriculum-kiip"
          ? curriculumToExploreDeck(courses, "kiip")
          : null;
      if (active) {
        setCourseDeck(course ? courseToExploreDeck(course) : curriculum);
        setCourseLoaded(true);
      }
    });
    return () => { active = false; };
  }, [id]);

  useEffect(() => {
    if (!id.startsWith("shared-")) return;
    let active = true;
    void ApiClient.getSharedDeck(id.slice("shared-".length)).then((record) => {
      if (active) {
        setCourseDeck(record ? sharedDeckToExploreDeck(record) : null);
        setCourseLoaded(true);
      }
    });
    return () => { active = false; };
  }, [id]);

  useEffect(() => {
    if (id.startsWith("shared-")) return;
    let active = true;
    void fetch("/api/explore/deck-overrides", { cache: "no-store" })
      .then(async (response) => response.ok ? response.json() as Promise<{ overrides?: Array<{ deckId: string; visibility: "public" | "private" }> }> : null)
      .then(async (index) => {
        if (!active) return;
        const entry = index?.overrides?.find((item) => item.deckId === `catalog:${id}`);
        if (entry?.visibility === "private") { setCatalogHidden(true); return; }
        if (!entry) return;
        const response = await fetch(`/api/explore/deck-overrides?id=${encodeURIComponent(id)}`, { cache: "no-store" });
        if (response.ok) {
          const payload = await response.json() as { deck?: { title: string; description: string; visibility: "public" | "private"; cardCount: number; cards: CuratedDeckItem["cards"] } };
          if (active && payload.deck) setCatalogOverride(payload.deck);
        }
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, [id]);

  const sourceDeck = useMemo(() => CURATED_DECKS.find((d) => d.id === id) || courseDeck, [id, courseDeck]);
  const deck = useMemo(() => sourceDeck && catalogOverride ? { ...sourceDeck, ...catalogOverride, id: sourceDeck.id, cards: catalogOverride.cards || sourceDeck.cards } : sourceDeck, [sourceDeck, catalogOverride]);
  const isDemoDeck = CURATED_DECKS.some((item) => item.id === id && (item as unknown as { isDemo?: boolean }).isDemo === true);

  const [activePreviewIndex, setActivePreviewIndex] = useState(0);
  const [requestedPreviewCardId, setRequestedPreviewCardId] = useState<number | null>(null);
  const [isPreviewFlipped, setIsPreviewFlipped] = useState(false);
  const [showAllSections, setShowAllSections] = useState(false);
  // Thanh nổi vẽ thẳng vào <body> để không bị ảnh hưởng bởi transform của hiệu ứng fadeIn bên trong trang.
  const canPortal = useSyncExternalStore(() => () => {}, () => true, () => false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  // Thêm/gỡ bộ thẻ phải xác nhận, tránh lỡ tay 1 click là mất.
  const [confirmAction, setConfirmAction] = useState<"add" | "remove" | null>(null);

  useEffect(() => {
    if (!deck) return;
    const requestedWord = new URLSearchParams(window.location.search).get("word");
    if (!requestedWord) return;
    const target = deck.cards.findIndex((card) =>
      (card.koreanText || card.frontText || "").trim() === requestedWord,
    );
    if (target >= 0) {
      setRequestedPreviewCardId(target >= 10 ? deck.cards[target].id : null);
      setActivePreviewIndex(Math.min(target, 9));
    }
  }, [deck]);

  const isAdded = useMemo(() => {
    if (!deck) return false;
    const target = curatedDeckToAnkiDeck(deck);
    return userDecks.some(
      (ud) => ud.id === target.id || ud.name === target.name
    );
  }, [deck, userDecks]);

  const studyHref = useMemo(() => {
    if (!deck) return "/flashcards";
    const ankiDeck = curatedDeckToAnkiDeck(deck);
    const params = new URLSearchParams({ study: "true", deckId: `user-${ankiDeck.id}`, from: `/explore/${id}` });
    return `/flashcards?${params.toString()}`;
  }, [deck, id]);

  const deckCards = deck?.cards ?? [];
  const previewCards = useMemo(() => {
    const samples = deckCards.slice(0, 10);
    if (!requestedPreviewCardId) return samples;
    const requested = deckCards.find((card) => card.id === requestedPreviewCardId);
    if (!requested || samples.some((card) => card.id === requested.id)) return samples;
    return [...samples.slice(0, 9), requested];
  }, [deckCards, requestedPreviewCardId]);
  const curriculumSections = useMemo(() => {
    if (!deck) return [];
    const sections = new Map<string, { count: number; children: Set<string>; levels: Set<string> }>();
    for (const card of deck.cards) {
      // Deck con: trường subdeck (bộ Explore chia bài) hoặc phần sau tên deck gốc trong deckName ("Gốc::Bài 1::…").
      const parts = (card.subdeck ? card.subdeck.split("::") : card.deckName?.split("::").slice(1) || []).map((part) => part.trim()).filter(Boolean);
      const section = parts[0];
      if (!section) continue;
      const item = sections.get(section) || { count: 0, children: new Set<string>(), levels: new Set<string>() };
      item.count += 1;
      if (parts[1]) item.children.add(parts[1]);
      for (const tag of card.tags || []) if (/^TOPIK [1-6]$/.test(tag)) item.levels.add(tag);
      sections.set(section, item);
    }
    return [...sections.entries()].map(([name, info]) => [name, { count: info.count, childCount: info.children.size }] as const)
      .sort(([left], [right]) => left.localeCompare(right, "ko", { numeric: true }));
  }, [deck]);
  const currentPreviewCard = deckCards[activePreviewIndex] || deckCards[0];

  const requestAdd = () => {
    if (!deck) return;
    // Khách xem bộ thẻ thoải mái; muốn lưu để ôn thì mời đăng ký.
    if (!currentUser) return handleOpenAuth(true);
    setConfirmAction("add");
  };

  const handleAdd = () => {
    if (!deck || !currentUser) return;
    const ankiDeck = curatedDeckToAnkiDeck(deck);
    handleDeckImported(ankiDeck);
    setToastMessage(`Đã thêm bộ thẻ "${deckDisplayTitle(deck.title)}" vào Kho thẻ thành công!`);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleRemove = () => {
    if (!deck) return;
    const ankiDeck = curatedDeckToAnkiDeck(deck);
    const saved = userDecks.find((item) => item.id === ankiDeck.id || item.name === ankiDeck.name);
    if (saved) handleRemoveDeck(saved.id);
  };

  if (!courseLoaded) {
    return <AppShell><div className="py-20 text-center text-sm text-sky-500">Đang tải bộ từ vựng…</div></AppShell>;
  }

  if (!deck || catalogHidden || (isDemoDeck && !IS_DEMO_DECKS_ENABLED)) {
    return (
      <AppShell>
        <div className="max-w-2xl mx-auto py-20 text-center space-y-4">
          <Layers className="w-12 h-12 text-stone-400 mx-auto" />
          <h1 className="text-xl font-bold text-stone-900 dark:text-white">
            {catalogHidden ? "Bộ thẻ không còn được chia sẻ" : isDemoDeck && !IS_DEMO_DECKS_ENABLED ? "Bộ thẻ mẫu tạm ẩn trên Production" : "Không tìm thấy bộ thẻ yêu cầu"}
          </h1>
          <p className="text-xs text-stone-500 dark:text-stone-400 max-w-md mx-auto">
            {isDemoDeck && !IS_DEMO_DECKS_ENABLED
              ? "Dữ liệu mẫu thử nghiệm đã được tự động tắt trên môi trường chính thức (Production). Tính năng sẽ hiển thị khi kết nối dữ liệu thực tế."
              : "Bộ thẻ này có thể đã được gỡ bỏ hoặc đường dẫn không chính xác."}
          </p>
          <a
            href="/explore"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-sky-700 text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            Quay lại trang Khám phá
          </a>
        </div>
      </AppShell>
    );
  }

  const levelChip = HEADER_LEVEL[deck.level] || "bg-stone-500/10 text-stone-600 dark:text-stone-300";
  const maxSection = Math.max(1, ...curriculumSections.map(([, info]) => info.count));
  const visibleSections = showAllSections ? curriculumSections : curriculumSections.slice(0, 6);
  const panel = "rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/60";
  const goPreview = (delta: number) => {
    setActivePreviewIndex((i) => (i + delta + previewCards.length) % previewCards.length);
    setRequestedPreviewCardId(null);
    setIsPreviewFlipped(false);
  };

  const authorRow = (
    <div className="flex items-center gap-3">
      <img src={deck.author.avatar} alt={deck.author.name} width={36} height={36} loading="lazy" decoding="async" className="w-9 h-9 rounded-full object-cover shrink-0" />
      <div className="min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="font-bold text-sm text-stone-900 dark:text-white truncate">{deck.author.name}</span>
          {deck.author.verified && (
            <span title="Tác giả được xác minh bởi HaechiVN" aria-label="Tác giả được xác minh bởi HaechiVN">
              <ShieldCheck className="w-4 h-4 text-sky-500" />
            </span>
          )}
        </div>
        <p className="text-[11px] text-stone-400 truncate">{deck.author.role}</p>
      </div>
    </div>
  );

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl space-y-5 pb-32 lg:pb-12 animate-fadeIn">
        {toastMessage && (
          <div className="fixed bottom-40 left-3 right-3 lg:bottom-6 lg:left-auto lg:right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-emerald-600 text-white font-medium text-xs animate-slideUp">
            <Check className="w-4 h-4 shrink-0" />
            <span>{toastMessage}</span>
            <a href="/flashcards" className="ml-2 underline font-bold hover:text-emerald-100">Học ngay →</a>
          </div>
        )}

        <a href="/explore" className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 dark:text-stone-400 hover:text-sky-600 dark:hover:text-sky-400 transition">
          <ArrowLeft className="w-4 h-4" /> Khám phá
        </a>

        {/* Tầng 1: nhận diện bộ thẻ và hành động chính, thấy ngay không cần cuộn */}
        <div
          style={{ viewTransitionName: deckTransitionName(deck.id) }}
          className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/60 p-5 sm:p-8"
        >
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-center">
            <div className="space-y-4 min-w-0">
              <div className="flex items-start gap-4">
                <div className="hidden sm:flex w-14 h-14 rounded-2xl bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 items-center justify-center shrink-0">
                  <DeckIcon name={deck.iconName} className="w-7 h-7" />
                </div>
                <div className="min-w-0 space-y-3">
                  <h1 className="text-2xl sm:text-4xl font-black text-stone-900 dark:text-white tracking-tight leading-tight">{deckDisplayTitle(deck.title)}</h1>
                  <div className="flex items-center gap-1.5 flex-wrap text-xs font-semibold">
                    <span className={`rounded-full px-2.5 py-1 ${levelChip}`}>{deck.level}</span>
                    {deck.categoryLabel && deck.categoryLabel !== deck.level && (
                      <span className="rounded-full bg-stone-100 dark:bg-stone-800 px-2.5 py-1 text-stone-600 dark:text-stone-300">{deck.categoryLabel}</span>
                    )}
                    {deck.rating > 0 && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-1 text-amber-600 dark:text-amber-400">
                        <Star className="w-3 h-3 fill-current" /> {deck.rating.toFixed(1)}
                      </span>
                    )}
                    {deck.visibility === "private" && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-stone-100 dark:bg-stone-800 px-2.5 py-1 text-stone-600 dark:text-stone-300">
                        <Globe2 className="w-3 h-3" /> Riêng tư
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <p className="max-w-2xl text-sm sm:text-base text-stone-600 dark:text-stone-300 leading-relaxed line-clamp-3 sm:line-clamp-none">
                {deck.detailedDescription || deck.description}
              </p>
              <div className="lg:hidden">{authorRow}</div>
            </div>

            {/* Hộp hành động (máy tính). Trên điện thoại dùng thanh cố định ở dưới. */}
            <div className="hidden lg:block rounded-2xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-5 space-y-4">
              <div className="flex items-end justify-center gap-10 text-center">
                <div>
                  <p className="text-3xl font-black tabular-nums text-stone-900 dark:text-white">{deck.cards.length.toLocaleString("vi-VN")}</p>
                  <p className="text-xs text-stone-500 dark:text-stone-400">{deck.cards.some((card) => card.sentence) ? "câu mẫu" : "thẻ từ vựng"}</p>
                </div>
                {curriculumSections.length > 0 && (
                  <div>
                    <p className="text-xl font-black tabular-nums text-stone-900 dark:text-white">{curriculumSections.length}</p>
                    <p className="text-xs text-stone-500 dark:text-stone-400">{deck.id === "course-topic-vocabulary" ? "chủ đề" : "mục"}</p>
                  </div>
                )}
              </div>
              {isAdded ? (
                <div className="space-y-1">
                  <Link href={studyHref} className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-black bg-emerald-600 hover:bg-emerald-700 text-white transition">
                    <BookOpen className="w-4 h-4" /> Học ngay
                  </Link>
                  <button onClick={() => setConfirmAction("remove")} className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-xs font-semibold text-rose-500 hover:bg-rose-500/10 transition cursor-pointer">
                    <Trash2 className="w-3.5 h-3.5" /> Gỡ khỏi kho thẻ
                  </button>
                </div>
              ) : (
                <button onClick={requestAdd} className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-black bg-sky-700 hover:bg-sky-800 text-white transition cursor-pointer">
                  <Plus className="w-4 h-4 stroke-[3]" /> Thêm vào kho thẻ
                </button>
              )}
              <div className="pt-3 border-t border-stone-100 dark:border-stone-800 space-y-3">
                {authorRow}
                <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
                  <span className="inline-flex items-center gap-1.5"><Download className="w-3.5 h-3.5" /> Lượt học</span>
                  <span className="font-bold text-stone-700 dark:text-stone-200">{deck.downloads}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tầng 2: bằng chứng (xem thử thẻ) và cấu trúc (mục lục) cạnh nhau */}
        <div className={`grid gap-5 items-start ${curriculumSections.length > 0 ? "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]" : ""}`}>
          <section className={`${panel} p-4 sm:p-5 space-y-4`}>
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-stone-900 dark:text-white">Xem thử</h2>
              <button onClick={() => setIsPreviewFlipped(!isPreviewFlipped)} className="inline-flex items-center gap-1 text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer">
                <RotateCcw className="w-3.5 h-3.5" /> {isPreviewFlipped ? "Mặt trước" : "Lật thẻ"}
              </button>
            </div>

            <div
              {...activateProps(() => setIsPreviewFlipped(!isPreviewFlipped))}
              className="relative cursor-pointer min-h-[200px] sm:min-h-[240px] rounded-2xl bg-stone-50 dark:bg-stone-800/70 px-6 py-10 flex flex-col items-center justify-center text-center gap-3 transition hover:bg-stone-100 dark:hover:bg-stone-800"
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  speakKorean(currentPreviewCard.koreanText || currentPreviewCard.frontText);
                }}
                title="Nghe phát âm tiếng Hàn"
                className="absolute top-3 right-3 p-2 rounded-lg text-sky-600 dark:text-sky-400 hover:bg-sky-500/10 transition cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </button>
              <div className="text-4xl sm:text-5xl font-black text-stone-900 dark:text-white font-noto tracking-tight">
                {currentPreviewCard.koreanText || currentPreviewCard.frontText}
              </div>
              {isPreviewFlipped ? (
                <div className="animate-fadeIn space-y-1">
                  <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{currentPreviewCard.vietnameseMeaning || currentPreviewCard.backText}</div>
                  {currentPreviewCard.exampleSentence && <div className="text-xs text-stone-500 dark:text-stone-400 italic">{currentPreviewCard.exampleSentence}</div>}
                </div>
              ) : (
                <div className="text-xs text-stone-400">Bấm để xem nghĩa</div>
              )}
            </div>

            <div className="flex items-center justify-between gap-3">
              <button onClick={() => goPreview(-1)} aria-label="Thẻ trước" className="h-10 w-10 rounded-xl border border-stone-200 dark:border-stone-700 flex items-center justify-center hover:bg-stone-100 dark:hover:bg-stone-800 transition cursor-pointer">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="flex-1 flex items-center justify-center gap-1.5" aria-label={`Thẻ ${activePreviewIndex + 1} trên ${previewCards.length}`}>
                {previewCards.map((c, i) => (
                  <button
                    key={c.id}
                    onClick={() => { setActivePreviewIndex(i); setRequestedPreviewCardId(null); setIsPreviewFlipped(false); }}
                    aria-label={`Xem thẻ ${i + 1}`}
                    className={`h-2 rounded-full transition cursor-pointer ${activePreviewIndex === i ? "w-6 bg-sky-500" : "w-2 bg-stone-300 dark:bg-stone-700 hover:bg-stone-400"}`}
                  />
                ))}
              </div>
              <button onClick={() => goPreview(1)} aria-label="Thẻ sau" className="h-10 w-10 rounded-xl border border-stone-200 dark:border-stone-700 flex items-center justify-center hover:bg-stone-100 dark:hover:bg-stone-800 transition cursor-pointer">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            {curriculumSections.length === 0 && (
              <p className="text-xs text-stone-500 dark:text-stone-400 text-center">Đây là bản xem thử. Thêm bộ thẻ để xem và học toàn bộ {deck.cards.length.toLocaleString("vi-VN")} thẻ.</p>
            )}
          </section>

          {curriculumSections.length > 0 && (
            <section className={`${panel} p-4 sm:p-5 lg:sticky lg:top-4`}>
              <div className="mb-3 flex items-baseline justify-between">
                <h2 className="text-sm font-bold text-stone-900 dark:text-white">
                  {deck.id === "course-topic-vocabulary" ? "Chủ đề" : "Mục lục"} <span className="font-normal text-stone-400">({curriculumSections.length})</span>
                </h2>
                <span className="text-xs text-stone-400">Số thẻ</span>
              </div>
              <ul className={`divide-y divide-stone-100 dark:divide-stone-800 ${showAllSections ? "max-h-[32rem] overflow-y-auto pr-1" : ""}`}>
                {visibleSections.map(([section, info]) => (
                  <li key={section} className="py-2.5 space-y-1.5">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="min-w-0 text-sm font-semibold text-stone-800 dark:text-stone-200">
                        {section}
                        {info.childCount > 0 && <span className="ml-1.5 text-xs font-normal text-stone-400">({info.childCount} deck con)</span>}
                      </span>
                      <span className="shrink-0 text-xs tabular-nums text-stone-500 dark:text-stone-400">{info.count.toLocaleString("vi-VN")}</span>
                    </div>
                    <div className="h-1 rounded-full bg-stone-100 dark:bg-stone-800 overflow-hidden">
                      <div className="h-full rounded-full bg-sky-400/70" style={{ width: `${Math.max(4, Math.round((info.count / maxSection) * 100))}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
              {curriculumSections.length > 6 && (
                <button onClick={() => setShowAllSections(!showAllSections)} className="mt-3 w-full inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold text-sky-600 dark:text-sky-400 hover:bg-sky-500/10 transition cursor-pointer">
                  {showAllSections ? "Thu gọn" : `Xem tất cả ${curriculumSections.length}`}
                  <ChevronDown className={`w-4 h-4 transition-transform ${showAllSections ? "rotate-180" : ""}`} />
                </button>
              )}
            </section>
          )}
        </div>

        {/* Thanh hành động nổi trên điện thoại/tablet, sát thanh điều hướng dưới (cao 64px); thanh bên chỉ hiện từ lg nên luôn canh giữa nội dung */}
        {confirmAction && deck && canPortal && createPortal(
          <div
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4"
            role="presentation"
            onClick={(e) => { if (e.target === e.currentTarget) setConfirmAction(null); }}
            onKeyDown={(e) => { if (e.key === "Escape") setConfirmAction(null); }}
          >
            <div role="alertdialog" aria-modal="true" aria-labelledby="deck-confirm-title" className="w-full max-w-sm rounded-2xl border border-stone-200 bg-white p-5 text-center shadow-2xl dark:border-stone-700 dark:bg-stone-900">
              <h3 id="deck-confirm-title" className="text-base font-black text-stone-900 dark:text-white">
                {confirmAction === "add" ? "Thêm bộ thẻ vào kho?" : "Gỡ bộ thẻ khỏi kho?"}
              </h3>
              <p className="mt-2 text-sm text-stone-600 dark:text-stone-300">
                {confirmAction === "add"
                  ? <>Thêm <strong>{deckDisplayTitle(deck.title)}</strong> ({deck.cards.length.toLocaleString("vi-VN")} thẻ) vào Kho thẻ để học trong mục Học tập.</>
                  : <>Gỡ <strong>{deckDisplayTitle(deck.title)}</strong> khỏi Kho thẻ. Bộ thẻ sẽ không còn trong mục Học tập; bạn có thể thêm lại sau.</>}
              </p>
              <div className="mt-5 flex gap-2">
                <button type="button" autoFocus onClick={() => setConfirmAction(null)} className="flex-1 rounded-xl border border-stone-200 py-2.5 text-sm font-bold text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800 cursor-pointer">
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={() => { const action = confirmAction; setConfirmAction(null); if (action === "add") handleAdd(); else handleRemove(); }}
                  className={`flex-1 rounded-xl py-2.5 text-sm font-black text-white cursor-pointer ${confirmAction === "add" ? "bg-sky-700 hover:bg-sky-800" : "bg-rose-600 hover:bg-rose-700"}`}
                >
                  {confirmAction === "add" ? "Thêm" : "Gỡ bộ thẻ"}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
                {canPortal && createPortal(
<div className="lg:hidden fixed z-30 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] inset-x-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 sm:w-[min(28rem,calc(100vw-2rem))]">
          <div className="flex items-center gap-2 rounded-2xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 p-1.5">
            {isAdded ? (
              <>
                <button onClick={() => setConfirmAction("remove")} aria-label="Gỡ khỏi kho thẻ" title="Gỡ khỏi kho thẻ" className="h-11 w-11 shrink-0 rounded-xl text-rose-500 hover:bg-rose-500/10 flex items-center justify-center cursor-pointer">
                  <Trash2 className="w-4 h-4" />
                </button>
                <Link href={studyHref} style={{ color: "#fff" }} className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-4 text-sm font-black text-white transition">
                  <BookOpen className="w-4 h-4 shrink-0" /><span className="whitespace-nowrap">Học ngay</span><span className="whitespace-nowrap text-xs font-semibold opacity-80 tabular-nums">{deck.cards.length.toLocaleString("vi-VN")} thẻ</span>
                </Link>
              </>
            ) : (
              <button onClick={requestAdd} style={{ color: "#fff" }} className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-sky-700 hover:bg-sky-800 px-4 text-sm font-black text-white transition cursor-pointer">
                <Plus className="w-4 h-4 shrink-0 stroke-[3]" /><span className="whitespace-nowrap">Thêm vào kho thẻ</span><span className="whitespace-nowrap text-xs font-semibold opacity-80 tabular-nums">{deck.cards.length.toLocaleString("vi-VN")} thẻ</span>
              </button>
            )}
          </div>
        </div>,
          document.body
        )}
      </div>
    </AppShell>
  );
}
