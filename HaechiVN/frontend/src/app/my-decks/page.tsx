"use client";

import React, { FormEvent, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Check, Globe2, Lock, Plus, Search, Sparkles, Trash2, X } from "lucide-react";
import { AppShell } from "../../components/AppShell";
import { useApp } from "../../contexts/AppProvider";
import { AnkiDeck } from "../../lib/ankiParser";
import { ApiClient } from "../../lib/apiClient";
import { dictionaryEntryToAnkiCard, formatDictionaryGloss } from "../../lib/dictionaryDeck";
import {
  detectDictionarySearchLanguage,
  DictionaryEntry,
  searchLearningDictionary,
} from "../../lib/dictionarySearch";

// Tạo bộ thẻ từ từ điển: beta, chỉ VIP/admin. Bộ thẻ có id "custom-dict-…" như khi còn nằm trong Từ điển.
export default function MyDecksPage() {
  const { userDecks, currentUser, handleDeckImported, handleRemoveDeck, handleOpenAuth } = useApp();
  const canUse = Boolean(currentUser && (currentUser.is_vip || currentUser.role === "admin"));

  const [selectedDeckId, setSelectedDeckId] = useState("");
  const [creatingNewDeck, setCreatingNewDeck] = useState(false);
  const [newDeckTitle, setNewDeckTitle] = useState("");
  const [newDeckDesc, setNewDeckDesc] = useState("");
  const [newDeckVisibility, setNewDeckVisibility] = useState<"private" | "public">("private");
  const [savingDeck, setSavingDeck] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<DictionaryEntry[]>([]);
  const [loading, setLoading] = useState(false);

  const customUserDecks = useMemo(
    () => userDecks.filter((d) => d.id.startsWith("custom-dict-")),
    [userDecks],
  );
  const activeCustomDeck = useMemo(
    () => customUserDecks.find((d) => d.id === selectedDeckId) || customUserDecks[0] || null,
    [customUserDecks, selectedDeckId],
  );

  useEffect(() => {
    const term = query.trim();
    if (!term) {
      setResults([]);
      setLoading(false);
      return;
    }
    let cancelled = false;
    const controller = new AbortController();
    setLoading(true);
    const timer = window.setTimeout(() => {
      void searchLearningDictionary(term, 20, controller.signal, detectDictionarySearchLanguage(term), "all")
        .then((found) => {
          if (!cancelled) setResults(found);
        })
        .catch(() => {
          if (!cancelled) setResults([]);
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    }, 150);
    return () => {
      cancelled = true;
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [query]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg((prev) => (prev === msg ? null : prev)), 3500);
  };

  function isWordInDeck(deck: AnkiDeck | null, hangul: string): boolean {
    if (!deck) return false;
    return deck.cards.some((c) => (c.koreanText || c.frontText || "").trim() === hangul.trim());
  }

  function authorOf() {
    return {
      userId: currentUser!.id,
      name: currentUser!.name,
      avatar: currentUser!.avatar_url || undefined,
      bio: currentUser!.bio || undefined,
    };
  }

  async function syncDeckToServer(deck: AnkiDeck) {
    try {
      const sharedId = await ApiClient.saveSharedDeck(deck);
      if (sharedId && sharedId !== deck.sharedId) handleDeckImported({ ...deck, sharedId });
    } catch (err) {
      console.error("Failed to sync deck to server:", err);
    }
  }

  function addWordToDeck(entry: DictionaryEntry, targetDeck: AnkiDeck) {
    if (isWordInDeck(targetDeck, entry.hangul)) return;
    const nextId = targetDeck.cards.reduce((max, c) => Math.max(max, Number(c.id) || 0), 0) + 1;
    const updatedCards = [...targetDeck.cards, dictionaryEntryToAnkiCard(entry, nextId, targetDeck.name)];
    const updatedDeck: AnkiDeck = {
      ...targetDeck,
      cards: updatedCards,
      cardCount: updatedCards.length,
      author: targetDeck.author || authorOf(),
    };
    handleDeckImported(updatedDeck);
    showToast(`Đã thêm "${entry.hangul}" vào "${updatedDeck.name}".`);
    void syncDeckToServer(updatedDeck);
  }

  async function handleCreateDeckSubmit(e: FormEvent) {
    e.preventDefault();
    const title = newDeckTitle.trim();
    if (!currentUser || title.length < 2) return;
    setSavingDeck(true);
    try {
      const newDeck: AnkiDeck = {
        id: `custom-dict-${Date.now()}`,
        name: title,
        description: newDeckDesc.trim(),
        visibility: newDeckVisibility,
        cardCount: 0,
        cards: [],
        author: authorOf(),
      };
      handleDeckImported(newDeck);
      setSelectedDeckId(newDeck.id);
      setCreatingNewDeck(false);
      setNewDeckTitle("");
      setNewDeckDesc("");
      showToast(`Đã tạo bộ thẻ "${title}". Tra từ bên dưới để thêm.`);
    } finally {
      setSavingDeck(false);
    }
  }

  async function handleToggleDeckVisibility(deck: AnkiDeck, nextVisibility: "private" | "public") {
    if (!currentUser) return;
    if (deck.cards.length === 0) {
      showToast("Thêm ít nhất 1 từ trước khi công khai.");
      return;
    }
    setSavingDeck(true);
    try {
      const updatedDeck: AnkiDeck = { ...deck, visibility: nextVisibility, author: authorOf() };
      updatedDeck.sharedId = await ApiClient.saveSharedDeck(updatedDeck);
      handleDeckImported(updatedDeck);
      showToast(nextVisibility === "public" ? `Đã công khai "${deck.name}" lên Khám phá.` : `"${deck.name}" giờ chỉ mình bạn thấy.`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Không cập nhật được chế độ hiển thị.");
    } finally {
      setSavingDeck(false);
    }
  }

  function handleRemoveWordFromDeck(deck: AnkiDeck, hangul: string) {
    const nextCards = deck.cards.filter((c) => (c.koreanText || c.frontText || "").trim() !== hangul.trim());
    const updated: AnkiDeck = { ...deck, cards: nextCards, cardCount: nextCards.length };
    handleDeckImported(updated);
    if (updated.cards.length > 0) void syncDeckToServer(updated);
  }

  const showCreateForm = creatingNewDeck || !activeCustomDeck;
  const inputClass =
    "mt-1 w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm [outline:none] focus:border-sky-600 dark:border-stone-700 dark:bg-stone-900";

  return (
    <AppShell>
      <main className="mx-auto max-w-3xl space-y-4 pb-24 text-stone-900 dark:text-stone-100">
        {toastMsg && (
          <div className="fixed bottom-24 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-bold text-white lg:bottom-6">
            <Check className="h-4 w-4 shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}

        <div className="flex items-center gap-2 pt-1">
          <h1 className="text-2xl font-black tracking-tight text-stone-900 dark:text-white">Bộ thẻ của tôi</h1>
          <span className="rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] font-black text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">BETA</span>
        </div>

        {!currentUser ? (
          <div className="rounded-xl bg-stone-100 p-5 text-sm dark:bg-stone-900">
            <p className="text-stone-600 dark:text-stone-300">Đăng nhập để tạo bộ thẻ riêng.</p>
            <button type="button" onClick={() => handleOpenAuth(false)} className="mt-3 cursor-pointer rounded-lg bg-sky-600 px-4 py-2 text-xs font-bold text-white hover:bg-sky-500">
              Đăng nhập
            </button>
          </div>
        ) : !canUse ? (
          <div className="rounded-xl bg-stone-100 p-5 text-sm text-stone-600 dark:bg-stone-900 dark:text-stone-300">
            Tạo bộ thẻ đang thử nghiệm, hiện chỉ dành cho tài khoản VIP.
          </div>
        ) : (
          <>
            {/* Chọn bộ thẻ */}
            <div className="flex flex-wrap gap-1.5">
              {customUserDecks.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => {
                    setSelectedDeckId(d.id);
                    setCreatingNewDeck(false);
                  }}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                    !showCreateForm && activeCustomDeck?.id === d.id
                      ? "bg-stone-900 text-white dark:bg-white dark:text-stone-900"
                      : "bg-stone-100 text-stone-700 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-300"
                  }`}
                >
                  {d.visibility === "public" ? <Globe2 className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5 opacity-70" />}
                  <span>{d.name}</span>
                  <span className="tabular-nums opacity-60">{d.cards.length}</span>
                </button>
              ))}
              {customUserDecks.length > 0 && (
                <button
                  type="button"
                  onClick={() => setCreatingNewDeck(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-sky-500"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Bộ mới
                </button>
              )}
            </div>

            {showCreateForm ? (
              <form onSubmit={handleCreateDeckSubmit} className="space-y-3 rounded-xl bg-stone-100 p-4 dark:bg-stone-900">
                <h2 className="text-sm font-black">Tạo bộ thẻ mới</h2>
                <label className="block text-xs font-bold">
                  Tên bộ thẻ
                  <input required minLength={2} maxLength={120} value={newDeckTitle} onChange={(e) => setNewDeckTitle(e.target.value)} placeholder="VD: Từ vựng thương mại" className={inputClass} />
                </label>
                <label className="block text-xs font-bold">
                  Mô tả
                  <input maxLength={500} value={newDeckDesc} onChange={(e) => setNewDeckDesc(e.target.value)} placeholder="Chủ đề hoặc mục tiêu" className={inputClass} />
                </label>
                <label className="block text-xs font-bold">
                  Ai thấy bộ thẻ
                  <select value={newDeckVisibility} onChange={(e) => setNewDeckVisibility(e.target.value as "private" | "public")} className={inputClass}>
                    <option value="private">Chỉ mình tôi</option>
                    <option value="public">Mọi người, hiện ở Khám phá</option>
                  </select>
                </label>
                <div className="flex justify-end gap-2">
                  {customUserDecks.length > 0 && (
                    <button type="button" onClick={() => setCreatingNewDeck(false)} className="cursor-pointer rounded-lg bg-stone-200 px-4 py-2 text-xs font-bold text-stone-700 hover:bg-stone-300 dark:bg-stone-800 dark:text-stone-200">
                      Hủy
                    </button>
                  )}
                  <button type="submit" disabled={savingDeck} className="cursor-pointer rounded-lg bg-sky-600 px-4 py-2 text-xs font-bold text-white hover:bg-sky-500 disabled:opacity-50">
                    {savingDeck ? "Đang tạo..." : "Tạo bộ thẻ"}
                  </button>
                </div>
              </form>
            ) : (
              activeCustomDeck && (
                <>
                  {/* Thông tin + thao tác bộ đang chọn */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="truncate text-lg font-black">{activeCustomDeck.name}</h2>
                      <p className="text-xs text-stone-500 dark:text-stone-400">
                        {activeCustomDeck.cards.length} từ, {activeCustomDeck.visibility === "public" ? "công khai ở Khám phá" : "chỉ mình bạn thấy"}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <a
                        href={`/flashcards?study=true&deckId=user-${encodeURIComponent(activeCustomDeck.id)}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-2 text-xs font-bold text-white hover:bg-sky-500"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        Học
                      </a>
                      <button
                        type="button"
                        disabled={savingDeck}
                        onClick={() => void handleToggleDeckVisibility(activeCustomDeck, activeCustomDeck.visibility === "public" ? "private" : "public")}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-stone-100 px-3 py-2 text-xs font-bold text-stone-700 hover:bg-stone-200 disabled:opacity-50 dark:bg-stone-800 dark:text-stone-200"
                      >
                        {activeCustomDeck.visibility === "public" ? <Lock className="h-3.5 w-3.5" /> : <Globe2 className="h-3.5 w-3.5" />}
                        {activeCustomDeck.visibility === "public" ? "Ẩn khỏi Khám phá" : "Công khai"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(`Xóa bộ thẻ "${activeCustomDeck.name}"?`)) {
                            handleRemoveDeck(activeCustomDeck.id);
                            setSelectedDeckId("");
                          }
                        }}
                        aria-label="Xóa bộ thẻ"
                        title="Xóa bộ thẻ"
                        className="cursor-pointer rounded-lg bg-rose-50 p-2 text-rose-600 hover:bg-rose-100 dark:bg-rose-500/10 dark:text-rose-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Tra từ để thêm */}
                  <label className="flex h-12 items-center gap-3 rounded-xl border border-stone-300 bg-white px-3.5 transition-colors focus-within:border-sky-600 dark:border-stone-700 dark:bg-stone-900">
                    <Search className="h-5 w-5 shrink-0 text-stone-400" />
                    <input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      enterKeyHint="search"
                      placeholder="Tra từ để thêm vào bộ"
                      className="min-w-0 flex-1 bg-transparent text-base [outline:none] placeholder:text-stone-400"
                    />
                    {query && (
                      <button type="button" onClick={() => setQuery("")} aria-label="Xóa ô tra" className="cursor-pointer text-stone-400 hover:text-stone-700">
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </label>

                  {query.trim() && (
                    <ul className="divide-y divide-stone-200 dark:divide-stone-800">
                      {loading && !results.length && <li className="py-3 text-sm text-stone-400">Đang tra...</li>}
                      {!loading && !results.length && <li className="py-3 text-sm text-stone-400">Không có trong từ điển HaechiVN.</li>}
                      {results.map((entry, index) => {
                        const added = isWordInDeck(activeCustomDeck, entry.hangul);
                        return (
                          <li key={`${entry.hangul}-${index}`} className="flex items-center gap-3 py-2.5">
                            <div className="min-w-0 flex-1">
                              <span className="font-noto text-base font-black">{entry.hangul}</span>
                              {entry.topik && <span className="ml-2 text-[11px] font-semibold text-stone-400">{entry.topik}</span>}
                              <p className="truncate text-sm text-stone-600 dark:text-stone-300">
                                {formatDictionaryGloss(entry.vietnamese) || formatDictionaryGloss(entry.english)}
                              </p>
                            </div>
                            <button
                              type="button"
                              disabled={added}
                              onClick={() => addWordToDeck(entry, activeCustomDeck)}
                              aria-label={added ? `${entry.hangul} đã có trong bộ` : `Thêm ${entry.hangul}`}
                              className={`inline-flex h-9 shrink-0 cursor-pointer items-center gap-1 rounded-lg px-3 text-xs font-bold ${
                                added ? "text-emerald-700 dark:text-emerald-400" : "bg-sky-600 text-white hover:bg-sky-500"
                              }`}
                            >
                              {added ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                              {added ? "Đã có" : "Thêm"}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}

                  {/* Từ trong bộ */}
                  <section>
                    <h3 className="mb-1 text-xs font-bold text-stone-500 dark:text-stone-400">Từ trong bộ</h3>
                    {activeCustomDeck.cards.length === 0 ? (
                      <p className="py-4 text-sm text-stone-400">Chưa có từ nào. Tra từ ở ô bên trên rồi bấm Thêm.</p>
                    ) : (
                      <ul className="divide-y divide-stone-200 dark:divide-stone-800">
                        {activeCustomDeck.cards.map((c) => (
                          <li key={c.id} className="flex items-center justify-between gap-3 py-2.5">
                            <div className="min-w-0">
                              <p className="font-noto text-sm font-bold">{c.koreanText || c.frontText}</p>
                              <p className="truncate text-xs text-stone-500 dark:text-stone-400">{c.vietnameseMeaning || c.backText}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleRemoveWordFromDeck(activeCustomDeck, c.koreanText || c.frontText)}
                              aria-label="Bỏ từ này khỏi bộ"
                              title="Bỏ từ này khỏi bộ"
                              className="cursor-pointer rounded-lg p-1.5 text-stone-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/10"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                </>
              )
            )}
          </>
        )}

        <p className="text-xs text-stone-400">
          Muốn tra nghĩa chi tiết, dùng <Link href="/dictionary" className="font-bold text-sky-700 hover:underline dark:text-sky-300">Từ điển</Link>.
        </p>
      </main>
    </AppShell>
  );
}
