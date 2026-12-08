import type { AnkiCard } from "./ankiParser";
import type { CuratedDeckItem } from "../data/curatedDecks";

export type CoursePackedWord = [number, string, string, string, string, string, string?];
export type VocabularyUnit = { number: number; title: string; group?: string; words: CoursePackedWord[] };
export type VocabularyCourse = {
  id: string;
  title: string;
  level: string;
  topik: string;
  topic: string;
  wordCount: number;
  units: VocabularyUnit[];
};
export type TopikDeck = {
  id: string;
  title: string;
  subtitle: string;
  courses: VocabularyCourse[];
};
export type CourseVocabularyData = {
  version: number;
  source: string;
  courseCount: number;
  wordCount: number;
  decks: TopikDeck[];
};

export function courseToExploreDeck(course: VocabularyCourse): CuratedDeckItem {
  const topik = course.topik.match(/\d+/)?.[0] || "1";
  const cards: AnkiCard[] = course.units.flatMap((unit) => unit.words.map(([id, korean, meaning, , hanja, pronunciation, wordTopik]) => {
    const topik = wordTopik || course.topik;
    return ({
    id,
    noteId: id,
    // Bộ theo chủ đề có thêm một tầng nhóm lớn: Course::Nhóm::Chủ đề.
    deckName: `${course.title}::${unit.group ? `${unit.group}::` : ""}${unit.title}`,
    frontHtml: korean,
    backHtml: meaning,
    frontText: korean,
    backText: meaning,
    fields: [korean, meaning, "", hanja, pronunciation, unit.title],
    // Bộ từ vựng theo chủ đề: cấp TOPIK của từng từ do file nguồn gán, đối chiếu NIKL chỉ khớp 47% nên bỏ tag cấp.
    tags: course.id === "topic-vocabulary" ? [course.topic, unit.title] : [topik, course.topic, unit.title],
    koreanText: korean,
    vietnameseMeaning: meaning,
    exampleSentence: "",
    audioUrls: [],
    imageUrls: [],
    mediaRefs: [],
    dueDate: 0,
    interval: 0,
    reps: 0,
    lapses: 0,
    state: "new" as const,
  });
  }).filter((card) => card.koreanText && card.vietnameseMeaning));
  const topicCollection = course.id === "topic-vocabulary";
  const level = topicCollection ? "Mọi cấp độ" : Number(topik) <= 2 ? "Sơ cấp" : Number(topik) <= 4 ? "Trung cấp" : "Cao cấp";
  return {
    id: `course-${course.id}`,
    title: course.title,
    category: "topik",
    categoryLabel: topicCollection ? "TOPIK 1–6" : course.topik,
    level,
    description: `${course.topic}, ${course.level}`,
    detailedDescription: topicCollection
      ? `Một bộ từ vựng TOPIK gồm ${cards.length.toLocaleString("vi-VN")} từ và cụm từ, chia subdeck theo chủ đề. Trong Flashcards, chọn chủ đề để học hoặc học toàn bộ.`
      : `Bộ từ vựng theo ${course.topik}, gồm ${cards.length.toLocaleString("vi-VN")} từ và cụm từ được chia theo bài học.`,
    iconName: "BookOpen",
    badgeColor: "bg-sky-500/10 text-sky-600 dark:text-sky-300 border-sky-500/30",
    tags: topicCollection ? ["TOPIK 1–6", "Theo chủ đề"] : [course.topik, course.level, course.topic],
    cards,
    author: { name: "HaechiVN", avatar: "/brand/haechivn-mark.webp", role: "Biên soạn", bio: "Kho học liệu HaechiVN", verified: true },
    visibility: "public",
    rating: 0,
    downloads: 0,
    estimatedMinutes: Math.max(1, Math.ceil(cards.length / 20)),
  };
}

type CurriculumKind = "sejong" | "kiip";

const curriculumConfig: Record<CurriculumKind, { title: string; topic: string; description: string }> = {
  sejong: {
    title: "Sejong Korean",
    topic: "Giáo trình Sejong Hakdang",
    description: "Từ vựng Sejong Korean được sắp theo quyển, bài học và cấp TOPIK.",
  },
  kiip: {
    title: "KIIP, tiếng Hàn hội nhập xã hội",
    topic: "Giáo trình KIIP",
    description: "Từ vựng KIIP được sắp theo cấp học, bài học và cấp TOPIK.",
  },
};

function courseCurriculumNumber(course: VocabularyCourse, kind: CurriculumKind): number {
  if (kind === "sejong") return Number(course.title.match(/Sejong\s+(\d+)/i)?.[1] || 1);
  return Number(course.title.match(/KIIP\s+(\d+)/i)?.[1] || 1);
}

export function isCurriculumCourse(course: VocabularyCourse): boolean {
  return /\bSejong\s+[1-6]\b/i.test(course.title) || /\bKIIP\s+[1-4]\b/i.test(course.title);
}

export function curriculumToExploreDeck(courses: VocabularyCourse[], kind: CurriculumKind): CuratedDeckItem | null {
  const config = curriculumConfig[kind];
  const matchingCourses = courses
    .filter((course) => kind === "sejong" ? /\bSejong\s+[1-6]\b/i.test(course.title) : /\bKIIP\s+[1-4]\b/i.test(course.title))
    .sort((a, b) => courseCurriculumNumber(a, kind) - courseCurriculumNumber(b, kind));
  if (!matchingCourses.length) return null;

  const cards = matchingCourses.flatMap((course) => {
    const volume = courseCurriculumNumber(course, kind);
    const branch = kind === "sejong" ? `Quyển ${volume}` : `Cấp ${volume}, ${course.level}`;
    return courseToExploreDeck(course).cards.map((card) => ({
      ...card,
      deckName: `${config.title}::${branch}::${card.deckName?.split("::").slice(1).join("::") || "Bài học"}`,
      tags: [...new Set([...(card.tags || []), config.topic, branch])],
    }));
  });
  const topikNumbers = [...new Set(matchingCourses.map((course) => Number(course.topik.match(/\d+/)?.[0] || 1)))];
  const topikRange = `${Math.min(...topikNumbers)}–${Math.max(...topikNumbers)}`;
  const volumeLabel = kind === "sejong" ? `${matchingCourses.length} quyển` : `${matchingCourses.length} cấp học`;

  return {
    id: `curriculum-${kind}`,
    title: config.title,
    category: "topik",
    categoryLabel: `TOPIK ${topikRange}`,
    level: Math.max(...topikNumbers) <= 2 ? "Sơ cấp" : Math.min(...topikNumbers) >= 5 ? "Cao cấp" : "Trung cấp",
    description: config.description,
    detailedDescription: `${volumeLabel}, ${matchingCourses.length} chặng học và ${cards.length.toLocaleString("vi-VN")} từ/cụm từ. Trong Flashcards, mở bộ này để chọn quyển hoặc từng bài học.`,
    iconName: "BookOpen",
    badgeColor: "bg-sky-500/10 text-sky-600 dark:text-sky-300 border-sky-500/30",
    tags: [config.topic, `${matchingCourses.length} ${kind === "sejong" ? "quyển" : "cấp"}`, `TOPIK ${topikRange}`],
    cards,
    cardCount: cards.length,
    author: { name: "HaechiVN", avatar: "/brand/haechivn-mark.webp", role: "Biên soạn", bio: "Kho học liệu HaechiVN", verified: true },
    visibility: "public",
    rating: 0,
    downloads: 0,
    estimatedMinutes: Math.max(1, Math.ceil(cards.length / 20)),
  };
}

export function courseVocabularyToExploreDecks(data: CourseVocabularyData): CuratedDeckItem[] {
  const courses = data.decks.flatMap((group) => group.courses);
  // Sejong và KIIP tách thành từng quyển/cấp, mỗi bộ một deck riêng.
  return courses.map(courseToExploreDeck);
}

type Seoul1AData = {
  id: string;
  title: string;
  description: string;
  topik: string;
  cards: AnkiCard[];
};

let seoul1ADeckPromise: Promise<CuratedDeckItem | null> | null = null;
const FAILED_LEARNING_DATA_RETRY_MS = 30_000;

function clearFailedLearningDataAfter<T>(promise: Promise<T | null>, clear: () => void): void {
  void promise.then((value) => {
    if (value !== null) return;
    setTimeout(clear, FAILED_LEARNING_DATA_RETRY_MS);
  });
}

export function loadSeoul1AExploreDeck(): Promise<CuratedDeckItem | null> {
  if (seoul1ADeckPromise) return seoul1ADeckPromise;
  const request = fetch("/api/learning-data?name=seoul-1a.json", { credentials: "same-origin" })
    .then(async (response) => {
      if (!response.ok) return null;
      const data = await response.json() as Seoul1AData;
      return {
        id: "seoul-1a",
        title: data.title,
        category: "topik",
        categoryLabel: "TOPIK 1",
        level: "Sơ cấp",
        description: data.description,
        detailedDescription: `Bộ từ vựng Seoul Korean Plus 1A gồm ${data.cards.length.toLocaleString("vi-VN")} thẻ, từ Hangul cơ bản đến các bài 01–08.`,
        iconName: "BookOpen",
        badgeColor: "bg-sky-500/10 text-sky-600 dark:text-sky-300 border-sky-500/30",
        tags: ["TOPIK 1", "Seoul Korean Plus", "1A"],
        cards: data.cards,
        cardCount: data.cards.length,
        author: {
          name: "Seoul Korean Plus",
          avatar: "/brand/haechivn-mark.webp",
          role: "Giáo trình, quyển 1A",
          bio: "Bộ thẻ Seoul Korean Plus 1A được phân loại theo từng bài học.",
          verified: false,
        },
        visibility: "public",
        rating: 0,
        downloads: 0,
        estimatedMinutes: Math.max(1, Math.ceil(data.cards.length / 20)),
      } satisfies CuratedDeckItem;
    })
    .catch(() => null);
  seoul1ADeckPromise = request;
  clearFailedLearningDataAfter(request, () => {
    if (seoul1ADeckPromise === request) seoul1ADeckPromise = null;
  });
  return request;
}

// Bộ câu mẫu ngữ pháp Seoul Korean Plus: thẻ câu (có card.sentence), tính vào vốn câu chứ không vào vốn từ.
export const SEOUL_GRAMMAR_DECK_IDS = ["seoul-grammar-1a", "seoul-grammar-1b"] as const;
const grammarDeckPromises = new Map<string, Promise<CuratedDeckItem | null>>();

function loadSeoulGrammarDeck(id: string): Promise<CuratedDeckItem | null> {
  const cached = grammarDeckPromises.get(id);
  if (cached) return cached;
  const book = id.slice(-2).toUpperCase();
  const request = fetch(`/api/learning-data?name=${id}.json`, { credentials: "same-origin" })
    .then(async (response) => {
      if (!response.ok) return null;
      const data = await response.json() as Seoul1AData;
      return {
        id,
        title: data.title,
        category: "topik",
        categoryLabel: "Ngữ pháp",
        level: "Sơ cấp",
        description: data.description,
        detailedDescription: `${data.cards.length.toLocaleString("vi-VN")} câu mẫu ngữ pháp Seoul Korean Plus ${book}, chia theo 8 bài. Mỗi câu có thẻ Đọc và thẻ Gõ điền phần ngữ pháp.`,
        iconName: "BookOpen",
        badgeColor: "bg-violet-500/10 text-violet-600 dark:text-violet-300 border-violet-500/30",
        tags: ["TOPIK 1", "Seoul Korean Plus", book, "Ngữ pháp"],
        cards: data.cards,
        cardCount: data.cards.length,
        author: {
          name: "Seoul Korean Plus",
          avatar: "/brand/haechivn-mark.webp",
          role: `Giáo trình, quyển ${book}`,
          bio: `Câu mẫu ngữ pháp Seoul Korean Plus ${book} theo từng bài học.`,
          verified: false,
        },
        visibility: "public",
        rating: 0,
        downloads: 0,
        estimatedMinutes: Math.max(1, Math.ceil(data.cards.length / 10)),
      } satisfies CuratedDeckItem;
    })
    .catch(() => null);
  grammarDeckPromises.set(id, request);
  clearFailedLearningDataAfter(request, () => {
    if (grammarDeckPromises.get(id) === request) grammarDeckPromises.delete(id);
  });
  return request;
}

/** Các bộ Seoul Korean Plus trên Khám phá: từ vựng 1A và câu mẫu ngữ pháp 1A, 1B. */
export function loadSeoulExploreDecks(): Promise<CuratedDeckItem[]> {
  return Promise.all([loadSeoul1AExploreDeck(), ...SEOUL_GRAMMAR_DECK_IDS.map(loadSeoulGrammarDeck)])
    .then((decks) => decks.filter((deck): deck is CuratedDeckItem => deck !== null));
}

export const SEOUL_EXPLORE_DECK_IDS = ["seoul-1a", ...SEOUL_GRAMMAR_DECK_IDS] as string[];

let dataPromise: Promise<CourseVocabularyData | null> | null = null;

export function loadCourseVocabulary(): Promise<CourseVocabularyData | null> {
  if (dataPromise) return dataPromise;
  const request = fetch("/api/learning-data?name=course-vocabulary.json", { credentials: "same-origin" })
    .then(async (response) => {
      if (!response.ok) return null;
      return await response.json() as CourseVocabularyData;
    })
    .catch(() => null);
  dataPromise = request;
  clearFailedLearningDataAfter(request, () => {
    if (dataPromise === request) dataPromise = null;
  });
  return request;
}

export function dictionaryLevelFromTopik(topik: string): "초급" | "중급" | "고급" | "" {
  const level = Number(topik.match(/\d+/)?.[0] || 0);
  if (level >= 1 && level <= 2) return "초급";
  if (level >= 3 && level <= 4) return "중급";
  if (level >= 5 && level <= 6) return "고급";
  return "";
}

