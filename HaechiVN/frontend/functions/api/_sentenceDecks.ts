// Bộ thẻ câu (card_states.deck_id = tên bộ): tính vào vốn câu, không tính vào vốn từ.
// Thêm bộ câu mới thì thêm tên vào đây (khớp "title" trong public/data/seoul-grammar-*.json).
export const SENTENCE_DECK_IDS = ["서울대 한국어 플러스 1A · Ngữ pháp", "서울대 한국어 플러스 1B · Ngữ pháp"];
export const isSentenceDeck = (deckId: string) => SENTENCE_DECK_IDS.includes(deckId);
/** "?, ?" cho câu IN (...) với SENTENCE_DECK_IDS. */
export const sentenceDeckPlaceholders = () => SENTENCE_DECK_IDS.map(() => "?").join(", ");
