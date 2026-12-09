import { AnkiCard } from "../lib/ankiParser";
import topikCuratedDecksRaw from "./topikCuratedDecks.json";

export interface DeckAuthor {
  userId?: string;
  name: string;
  avatar: string;
  role: string;
  bio: string;
  verified: boolean;
  profileUrl?: string;
}

export interface CuratedDeckItem {
  id: string;
  title: string;
  category: "topik" | "conversation" | "drama" | "hanja" | "travel" | "work" | "food";
  categoryLabel: string;
  level: "Sơ cấp" | "Trung cấp" | "Cao cấp" | "Mọi cấp độ";
  description: string;
  detailedDescription?: string;
  iconName: string;
  badgeColor: string;
  bannerGradient?: string;
  tags: string[];
  cards: AnkiCard[];
  cardCount?: number;
  author: DeckAuthor;
  visibility?: "public" | "private";
  sharedId?: string;
  rating: number;
  downloads: number;
  estimatedMinutes: number;
}

// Các bộ thẻ công khai trên /explore: Chỉ bao gồm từ vựng và ngữ pháp.
// Bộ thẻ luyện viết (Câu 51~54) được bảo mật dành riêng cho Admin, không công khai ra production.
export const CURATED_DECKS: CuratedDeckItem[] = (topikCuratedDecksRaw as unknown as CuratedDeckItem[]).filter(
  (deck) => !deck.id.toLowerCase().includes("writing")
);

export { curatedDeckToAnkiDeck } from "./curatedDeckRuntime";

export type SharedDeckRecord = {
  sharedId: string;
  deckId: string;
  title: string;
  description: string;
  visibility: "public" | "private";
  cardCount: number;
  /** Only present in the owner's study inventory. Publication remains intact. */
  hidden?: boolean;
  cards?: AnkiCard[];
  author: { userId: string; name: string; avatar?: string; bio?: string };
};

// Bộ do HaechiVN biên soạn nhưng lưu dạng bộ chia sẻ: hiện như bộ của web, mục Chủ đề.
import { OFFICIAL_SHARED_DECK_IDS } from "./officialSharedDecks";
export { OFFICIAL_SHARED_DECK_IDS };
export const isCommunityExploreDeck = (deck: { id: string; sharedId?: string }) =>
  deck.id.startsWith("shared-") && !OFFICIAL_SHARED_DECK_IDS.has(deck.sharedId || deck.id.slice("shared-".length));

export function sharedDeckToExploreDeck(record: SharedDeckRecord): CuratedDeckItem {
  const cards = record.cards || [];
  if (OFFICIAL_SHARED_DECK_IDS.has(record.sharedId)) return {
    ...sharedDeckToCommunityDeck(record, cards),
    categoryLabel: "Chủ đề",
    badgeColor: "bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/30",
    tags: ["HaechiVN"],
    author: { userId: record.author.userId, name: "HaechiVN", avatar: "/brand/haechivn-mark.webp", role: "Biên soạn", bio: "Bộ thẻ do HaechiVN biên soạn.", verified: true, profileUrl: `/profile/${record.author.userId}` },
  };
  return sharedDeckToCommunityDeck(record, cards);
}

function sharedDeckToCommunityDeck(record: SharedDeckRecord, cards: AnkiCard[]): CuratedDeckItem {
  return {
    id: `shared-${record.sharedId}`,
    sharedId: record.sharedId,
    title: record.title,
    category: "conversation",
    categoryLabel: "Cộng đồng",
    level: "Mọi cấp độ",
    description: record.description || "Bộ thẻ được chia sẻ bởi cộng đồng HaechiVN.",
    detailedDescription: record.description || "Bộ thẻ được chia sẻ bởi cộng đồng HaechiVN.",
    iconName: "BookOpen",
    badgeColor: "bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/30",
    tags: ["Cộng đồng", "Người học biên soạn"],
    cards,
    author: {
      userId: record.author.userId,
      name: record.author.name,
      avatar: record.author.avatar || "/brand/haechivn-mark.webp",
      role: "Tác giả cộng đồng",
      bio: record.author.bio || "Người học chia sẻ bộ thẻ với cộng đồng HaechiVN.",
      verified: false,
      profileUrl: `/profile/${record.author.userId}`,
    },
    visibility: record.visibility,
    cardCount: record.cardCount,
    rating: 0,
    downloads: 0,
    estimatedMinutes: Math.max(1, Math.ceil(record.cardCount / 20)),
  };
}

/**
 * Cấu hình hiển thị bộ thẻ Demo:
 * - Khi build & deploy lên main production (process.env.NODE_ENV === "production"):
 *   Mặc định KHÔNG hiển thị các bộ thẻ demo này (chờ nguồn dữ liệu thực tế).
 * - Ở môi trường dev (NODE_ENV !== "production") hoặc khi set NEXT_PUBLIC_ENABLE_DEMO_DECKS="true":
 *   Cho phép hiển thị để kiểm thử và demo giao diện.
 */
export const IS_DEMO_DECKS_ENABLED: boolean =
  process.env.NEXT_PUBLIC_ENABLE_DEMO_DECKS === "true" ||
  (process.env.NODE_ENV !== "production" && process.env.NEXT_PUBLIC_ENABLE_DEMO_DECKS !== "false");

export function getCuratedDecks(): CuratedDeckItem[] {
  return IS_DEMO_DECKS_ENABLED ? CURATED_DECKS : [];
}

