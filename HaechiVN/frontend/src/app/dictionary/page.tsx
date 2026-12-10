"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ExternalLink,
  RotateCcw,
  Search,
  Volume2,
  X,
} from "lucide-react";
import { AppShell } from "../../components/AppShell";
import { useApp } from "../../contexts/AppProvider";
import { CURATED_DECKS } from "../../data/curatedDecks";
import { formatDictionaryGloss } from "../../lib/dictionaryDeck";
import {
  browseLearningDictionary,
  detectDictionarySearchLanguage,
  DictionaryEntry,
  DictionaryLevel,
  naverLookupUrl,
  searchLearningDictionary,
} from "../../lib/dictionarySearch";

type NaverLookup = {
  hangul: string;
  hanja: string;
  pronunciation: string;
  importance: number;
  topik: string;
  partOfSpeech: string;
  meanings: Array<{
    meaning: string;
    english: string;
    korean: string;
    example: string;
    partOfSpeech: string;
  }>;
};

export default function DictionaryPage() {
  const { userDecks, currentUser } = useApp();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<DictionaryEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [naverEntry, setNaverEntry] = useState<NaverLookup | null>(null);
  const [naverLoading, setNaverLoading] = useState(false);
  const [naverError, setNaverError] = useState("");
  const [showAllNaver, setShowAllNaver] = useState(false);
  const [level, setLevel] = useState<DictionaryLevel>("all");
  const [page, setPage] = useState(0);

  // Chỉ tự focus khi có bàn phím thật: trên điện thoại bàn phím ảo bật lên che nửa trang.
  const searchInputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) searchInputRef.current?.focus();
  }, []);

  const levelFilters: Array<{ value: DictionaryLevel; label: string }> = [
    { value: "all", label: "Tất cả cấp" },
    ...([1, 2, 3, 4, 5, 6] as const).map((rank) => ({
      value: `TOPIK ${rank}` as DictionaryLevel,
      label: `TOPIK ${rank}`,
    })),
  ];

  useEffect(() => {
    setQuery(new URLSearchParams(window.location.search).get("q") || "");
  }, []);

  useEffect(() => {
    if (!query.trim() && level === "all") {
      setResults([]);
      setLoading(false);
      return;
    }
    let cancelled = false;
    const controller = new AbortController();
    setLoading(true);
    setError("");
    const timer = window.setTimeout(() => {
      const lookup = query.trim()
        ? searchLearningDictionary(
            query,
            60,
            controller.signal,
            detectDictionarySearchLanguage(query),
            level,
          )
        : browseLearningDictionary(level, "vi", page * 30, 30, controller.signal);
      void lookup
        .then((found) => {
          if (!cancelled) setResults(found);
        })
        .catch((cause) => {
          if (!cancelled)
            setError(cause instanceof Error ? cause.message : "Không tải được từ điển.");
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    }, 120);
    return () => {
      cancelled = true;
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [query, level, page]);

  useEffect(() => {
    const term = query.trim();
    if (
      !currentUser ||
      (!/[가-힣]/u.test(term) && !/^[a-z][a-z\s.-]*$/iu.test(term)) ||
      term.length < 2 ||
      term.length > 60
    ) {
      setNaverEntry(null);
      setNaverLoading(false);
      setNaverError("");
      return;
    }
    const controller = new AbortController();
    setNaverLoading(true);
    setNaverError("");
    const timer = window.setTimeout(() => {
      void fetch(`/api/dictionary/naver?q=${encodeURIComponent(term)}`, {
        signal: controller.signal,
      })
        .then(async (response) => {
          const data = (await response.json()) as {
            entry?: NaverLookup | null;
            error?: string;
          };
          if (!response.ok) throw new Error(data.error || "Không tra được Naver.");
          setNaverEntry(data.entry || null);
        })
        .catch((cause) => {
          if (!controller.signal.aborted) {
            setNaverEntry(null);
            setNaverError(
              cause instanceof Error ? cause.message : "Không tra được Naver.",
            );
          }
        })
        .finally(() => {
          if (!controller.signal.aborted) setNaverLoading(false);
        });
    }, 350);
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [query, currentUser]);

  function topicLabel(topic: string) {
    const parts = topic
      .split(" · ")
      .map((part) => part.trim())
      .filter(Boolean);
    return parts.length > 2
      ? `${parts.slice(0, 2).join(", ")} +${parts.length - 2}`
      : parts.join(", ");
  }

  function speak(word: string) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "ko-KR";
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  }

  function studyHref(entry: DictionaryEntry) {
    const curatedDeck = CURATED_DECKS.find((deck) =>
      deck.cards.some(
        (card) => (card.koreanText || card.frontText).trim() === entry.hangul,
      ),
    );
    const deckId = entry.courseId
      ? `curated-course-${entry.courseId}`
      : curatedDeck
      ? `curated-${curatedDeck.id}`
      : "";
    const deckName = curatedDeck?.title || entry.topic || "";
    const alreadyAdded = deckId
      ? userDecks.some(
          (deck) => deck.id === deckId || (deckName && deck.name === deckName),
        )
      : userDecks.some((deck) =>
          deck.cards.some(
            (card) => (card.koreanText || card.frontText).trim() === entry.hangul,
          ),
        );
    if (alreadyAdded) return "/flashcards";
    const exploreId = entry.courseId
      ? `course-${entry.courseId}`
      : curatedDeck?.id;
    return exploreId
      ? `/explore/${exploreId}?word=${encodeURIComponent(entry.hangul)}`
      : `/explore?search=${encodeURIComponent(entry.hangul)}`;
  }

  const browsing = !query.trim() && level === "all";
  const naverMeanings = naverEntry
    ? showAllNaver
      ? naverEntry.meanings
      : naverEntry.meanings.slice(0, 2)
    : [];

  return (
    <AppShell>
      <main className="mx-auto max-w-4xl space-y-4 pb-24 text-stone-900 dark:text-stone-100">
        {/* Tiêu đề */}
        {/* Không dùng <header>: globals.css tô nền trắng cho mọi header ở giao diện sáng. */}
        <div className="pt-1">
          <h1 className="text-2xl font-black tracking-tight text-stone-900 dark:text-white">Từ điển</h1>
          <p className="mt-0.5 hidden text-sm text-stone-500 sm:block dark:text-stone-400">Gõ tiếng Hàn, tiếng Việt hoặc tiếng Anh.</p>
        </div>

        {/* Ô tra + lọc cấp */}
        <div className="space-y-2">
          <label className="flex h-12 items-center gap-3 rounded-xl border border-stone-300 bg-white px-3.5 transition-colors focus-within:border-sky-600 sm:h-14 sm:rounded-2xl sm:px-4 dark:border-stone-700 dark:bg-stone-900">
            <Search className="h-5 w-5 shrink-0 text-stone-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Escape") setQuery("");
              }}
              placeholder="사랑, ngân hàng, contract…"
              aria-label="Tìm bằng tiếng Việt, tiếng Hàn hoặc tiếng Anh"
              ref={searchInputRef}
              enterKeyHint="search"
              // Không dùng lớp outline-none: globals.css vẽ viền focus cho mọi phần tử có lớp đó; ô này báo focus bằng viền khung ngoài.
              className="min-w-0 flex-1 bg-transparent font-noto text-lg text-stone-900 [outline:none] placeholder:font-sans placeholder:text-base placeholder:text-stone-400 dark:text-white"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Xoá từ khoá"
                className="shrink-0 cursor-pointer rounded-lg p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-stone-800 dark:hover:text-stone-200"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </label>

          <div className="grid grid-cols-4 gap-0.5 rounded-xl bg-stone-100 p-1 sm:inline-flex sm:flex-wrap dark:bg-stone-900" role="group" aria-label="Lọc theo cấp TOPIK">
            {levelFilters.map((item) => {
              const on = level === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => {
                    setLevel(item.value);
                    setPage(0);
                  }}
                  aria-pressed={on}
                  className={`min-h-8 shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3 text-xs font-bold transition-colors ${
                    on
                      ? "bg-white text-stone-900 dark:bg-stone-700 dark:text-white"
                      : "text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {browsing ? (
          <section className="rounded-2xl bg-stone-100 p-4 sm:p-5 dark:bg-stone-900" aria-label="Gợi ý tra nhanh">
            <h2 className="text-sm font-bold text-stone-900 dark:text-white">Thử tra</h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {["사랑", "은행", "합격하다", "인공지능", "ngân hàng", "hợp đồng", "du học", "khách sạn"].map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => setQuery(sample)}
                  className="cursor-pointer rounded-lg bg-white px-2.5 py-1 font-noto text-sm sm:px-3 sm:py-1.5 text-stone-700 transition-colors hover:text-stone-900 dark:bg-stone-800 dark:text-stone-300 dark:hover:text-white"
                >
                  {sample}
                </button>
              ))}
            </div>
            <ul className="mt-5 space-y-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              <li>Chọn <b className="font-semibold text-stone-800 dark:text-stone-200">TOPIK 1–6</b> ở trên để xem danh sách từ theo cấp.</li>
            </ul>
          </section>
        ) : loading ? (
          <section className="divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-white dark:divide-stone-800 dark:border-stone-800 dark:bg-stone-900/70" aria-busy="true" aria-label="Đang tra từ điển">
            {[0, 1, 2].map((i) => (
              <div key={i} className="space-y-2 px-5 py-4">
                <div className="h-6 w-28 animate-pulse rounded bg-stone-100 dark:bg-stone-800" />
                <div className="h-4 w-3/4 animate-pulse rounded bg-stone-100 dark:bg-stone-800" />
              </div>
            ))}
          </section>
        ) : error ? (
          <section className="rounded-2xl border border-stone-200 bg-white px-5 py-8 text-center dark:border-stone-800 dark:bg-stone-900/70">
            <p className="text-sm font-semibold text-stone-700 dark:text-stone-200">{error}</p>
            <button
              type="button"
              onClick={() => {
                setError("");
                setLoading(true);
                const lookup = query.trim()
                  ? searchLearningDictionary(query, 60, undefined, detectDictionarySearchLanguage(query), level)
                  : browseLearningDictionary(level, "vi", page * 30, 30);
                void lookup
                  .then((found) => setResults(found))
                  .catch((cause) => setError(cause instanceof Error ? cause.message : "Không tải được từ điển."))
                  .finally(() => setLoading(false));
              }}
              className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-bold text-stone-700 transition-colors hover:bg-stone-50 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Thử lại
            </button>
            {query.trim() && (
              <a
                href={naverLookupUrl(query.trim())}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block text-xs font-bold text-sky-700 hover:underline dark:text-sky-300"
              >
                Tra “{query.trim()}” trên Naver
              </a>
            )}
          </section>
        ) : (
          <section className="space-y-3">
            {naverError && <p className="px-1 text-xs text-amber-700 dark:text-amber-400">{naverError}</p>}

            {(naverEntry || naverLoading) && (
              <article className="rounded-2xl border border-stone-200 bg-white px-5 py-5 dark:border-stone-800 dark:bg-stone-900/70" aria-label="Kết quả từ Naver">
                {naverLoading && !naverEntry ? (
                  <div className="space-y-2" aria-busy="true">
                    <div className="h-7 w-32 animate-pulse rounded bg-stone-100 dark:bg-stone-800" />
                    <div className="h-4 w-2/3 animate-pulse rounded bg-stone-100 dark:bg-stone-800" />
                  </div>
                ) : naverEntry && (
                  <>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h2 className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                          <span className="font-noto text-3xl font-black text-stone-900 dark:text-white">{naverEntry.hangul}</span>
                          {naverEntry.hanja && <span className="font-noto text-lg text-stone-400">{naverEntry.hanja}</span>}
                        </h2>
                        <p className="mt-1 flex flex-wrap items-center gap-x-2 text-xs font-semibold text-stone-500 dark:text-stone-400">
                          <span>Naver</span>
                          {naverEntry.topik && <><span aria-hidden>·</span><span>{naverEntry.topik}</span></>}
                          {naverEntry.importance > 0 && (
                            <span className="inline-flex gap-0.5 text-amber-500" aria-label={`Mức quan trọng ${naverEntry.importance}`}>
                              {Array.from({ length: naverEntry.importance }, (_, i) => (
                                <span key={i} className="h-1.5 w-1.5 rounded-full bg-current" />
                              ))}
                            </span>
                          )}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-0.5">
                        <button
                          type="button"
                          onClick={() => speak(naverEntry.hangul)}
                          aria-label={`Nghe ${naverEntry.hangul}`}
                          title="Nghe phát âm"
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900 dark:hover:bg-stone-800 dark:hover:text-white"
                        >
                          <Volume2 className="h-5 w-5" />
                        </button>
                        <a
                          href={naverLookupUrl(naverEntry.hangul)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Mở ${naverEntry.hangul} trên Naver`}
                          title="Mở Naver"
                          className="flex h-9 w-9 items-center justify-center rounded-lg text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900 dark:hover:bg-stone-800 dark:hover:text-white"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                    <ol className="mt-4 space-y-3">
                      {naverMeanings.map((meaning, index) => (
                        <li key={`${meaning.meaning}-${index}`} className="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-2">
                          <span className="pt-0.5 text-sm font-black tabular-nums text-stone-400">{index + 1}</span>
                          <div className="min-w-0">
                            <p className="text-[15px] font-semibold leading-snug text-stone-900 dark:text-white">
                              {meaning.meaning}
                              {meaning.partOfSpeech && <span className="ml-2 text-xs font-medium text-stone-400">{meaning.partOfSpeech}</span>}
                            </p>
                            {meaning.english && <p className="mt-0.5 text-sm text-stone-500 dark:text-stone-400">{meaning.english}</p>}
                            {meaning.example && (
                              <p className="mt-1.5 border-l-2 border-stone-200 pl-2.5 font-noto text-sm text-stone-600 dark:border-stone-700 dark:text-stone-300">{meaning.example}</p>
                            )}
                          </div>
                        </li>
                      ))}
                    </ol>
                    {naverEntry.meanings.length > 2 && (
                      <button
                        type="button"
                        onClick={() => setShowAllNaver(!showAllNaver)}
                        className="mt-3 cursor-pointer pl-[1.75rem] text-xs font-bold text-sky-700 hover:underline dark:text-sky-300"
                      >
                        {showAllNaver ? "Thu gọn" : `Thêm ${naverEntry.meanings.length - 2} nghĩa`}
                      </button>
                    )}
                  </>
                )}
              </article>
            )}

            <p className="px-1 text-xs font-semibold text-stone-500 dark:text-stone-400">
              {results.length
                ? query.trim()
                  ? `${results.length} từ trong từ điển HaechiVN`
                  : `${level === "all" ? "Tất cả cấp" : level} · trang ${page + 1}`
                : "Không có trong từ điển HaechiVN."}
            </p>

            {results.length > 0 && (
              <ul className="divide-y divide-stone-200 overflow-hidden rounded-2xl border border-stone-200 bg-white dark:divide-stone-800 dark:border-stone-800 dark:bg-stone-900/70">
                {results.map((entry, index) => {
                  const href = studyHref(entry);
                  const meta = [entry.partOfSpeech, entry.topik || entry.level, entry.topic ? topicLabel(entry.topic) : ""].filter(Boolean);
                  return (
                    <li key={`${entry.hangul}-${index}`} className="group flex items-start gap-3 px-5 py-4 transition-colors hover:bg-stone-50/70 dark:hover:bg-stone-800/30">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                          <h2 className="font-noto text-xl font-black text-stone-900 dark:text-white">{entry.hangul}</h2>
                          {entry.hanja && <span className="font-noto text-sm text-stone-400">{entry.hanja}</span>}
                          {entry.romanization && <span className="text-xs text-stone-400">{entry.romanization}</span>}
                        </div>
                        {meta.length > 0 && (
                          <p className="mt-0.5 text-[11px] font-semibold text-stone-500 dark:text-stone-400">{meta.join(" · ")}</p>
                        )}
                        {entry.vietnamese ? (
                          <p className="mt-1.5 line-clamp-3 text-[15px] leading-snug text-stone-800 dark:text-stone-100">{formatDictionaryGloss(entry.vietnamese)}</p>
                        ) : (
                          <p className="mt-1.5 text-sm italic text-stone-400">Chưa có nghĩa tiếng Việt</p>
                        )}
                        {entry.english && (
                          <p className="mt-0.5 line-clamp-2 text-sm text-stone-500 dark:text-stone-400">{formatDictionaryGloss(entry.english)}</p>
                        )}
                        {entry.japanese && (
                          <p className="mt-0.5 line-clamp-1 text-xs text-stone-400">{formatDictionaryGloss(entry.japanese)}</p>
                        )}
                        {href !== "/flashcards" && (
                          <Link href={href} className="mt-1.5 inline-block text-xs font-bold text-sky-700 hover:underline dark:text-sky-300">
                            Có trong bộ thẻ sẵn
                          </Link>
                        )}
                      </div>

                      <div className="flex shrink-0 items-center gap-0.5">
                        <button
                          type="button"
                          onClick={() => speak(entry.hangul)}
                          aria-label={`Nghe ${entry.hangul}`}
                          title="Nghe phát âm"
                          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-900 dark:hover:bg-stone-800 dark:hover:text-white"
                        >
                          <Volume2 className="h-[18px] w-[18px]" />
                        </button>
                        <a
                          href={entry.url || naverLookupUrl(entry.hangul)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Tra ${entry.hangul} trên Naver`}
                          title="Tra Naver"
                          className="hidden h-9 w-9 items-center justify-center rounded-lg text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-900 sm:flex dark:hover:bg-stone-800 dark:hover:text-white"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}

            {!results.length && query.trim() && (
              <a
                href={naverLookupUrl(query.trim())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-1 text-sm font-bold text-sky-700 hover:underline dark:text-sky-300"
              >
                Tra “{query.trim()}” trên Naver <ExternalLink className="h-4 w-4" />
              </a>
            )}

            {!query.trim() && level !== "all" && (
              <div className="flex justify-center gap-2 pt-2">
                <button
                  disabled={page === 0}
                  onClick={() => setPage((current) => Math.max(0, current - 1))}
                  className="cursor-pointer rounded-lg border border-stone-200 px-4 py-2 text-xs font-bold text-stone-700 transition-colors hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
                >
                  Trước
                </button>
                <button
                  disabled={results.length < 30}
                  onClick={() => setPage((current) => current + 1)}
                  className="cursor-pointer rounded-lg border border-stone-200 px-4 py-2 text-xs font-bold text-stone-700 transition-colors hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
                >
                  Tiếp
                </button>
              </div>
            )}
          </section>
        )}

      </main>
    </AppShell>
  );
}
