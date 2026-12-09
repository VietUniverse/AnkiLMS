/** Bộ do HaechiVN biên soạn nhưng lưu dạng bộ chia sẻ (sửa trên máy chủ, không cần build). Dùng chung cho app và functions. */
export const OFFICIAL_SHARED_DECK_IDS = new Set(["haechivn-cong-giao"]);

/** Mã bộ gốc nếu deckId là bản của người học thêm từ một bộ của web (`community-copy-<sharedId>`). */
export function officialSourceOf(deckId: string): string | null {
  const sourceId = deckId.startsWith("community-copy-") ? deckId.slice("community-copy-".length) : "";
  return OFFICIAL_SHARED_DECK_IDS.has(sourceId) ? sourceId : null;
}
