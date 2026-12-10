import { AnkiCard } from "./ankiParser";
import { DictionaryEntry } from "./dictionarySearch";

export function formatDictionaryGloss(text: string | undefined): string {
  if (!text) return "";
  const parts = text
    .split(/\s*[;；]\s*/)
    .map((p) => p.trim())
    .filter(Boolean);
  const seen = new Set<string>();
  const unique: string[] = [];
  for (const part of parts) {
    const key = part.toLocaleLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(part);
    }
  }
  return unique.join("; ");
}

export function dictionaryEntryToAnkiCard(entry: DictionaryEntry, id: number, deckName: string): AnkiCard {
  const cleanVi = formatDictionaryGloss(entry.vietnamese);
  const cleanEn = formatDictionaryGloss(entry.english);
  const meaning = cleanVi || cleanEn || formatDictionaryGloss(entry.japanese) || "";
  const extraNotes = [
    entry.partOfSpeech ? `[${entry.partOfSpeech}]` : "",
    cleanEn && cleanVi ? `EN: ${cleanEn.slice(0, 180)}` : "",
    entry.hanja ? `Hanja: ${entry.hanja}` : "",
    entry.pronunciation ? `[${entry.pronunciation}]` : "",
  ]
    .filter(Boolean)
    .join(" · ");

  return {
    id,
    noteId: id,
    deckName,
    frontHtml: entry.hangul,
    backHtml: meaning,
    frontText: entry.hangul,
    backText: meaning,
    fields: [
      entry.hangul,
      meaning,
      entry.romanization || "",
      extraNotes,
      entry.english || "",
    ],
    tags: [entry.topik, entry.level, entry.partOfSpeech, entry.topic].filter(
      (x): x is string => Boolean(x),
    ),
    koreanText: entry.hangul,
    vietnameseMeaning: meaning,
    exampleSentence: extraNotes,
    audioUrls: [],
    imageUrls: [],
    mediaRefs: [],
    dueDate: Date.now(),
    interval: 0,
    reps: 0,
    lapses: 0,
    state: "new",
  };
}
