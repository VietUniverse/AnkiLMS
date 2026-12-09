// Tự kiểm syncManagedDecks cho bộ cộng đồng: nội dung mới vào, tiến độ và sharedId của người học giữ nguyên.
// Chạy: node scripts/check-deck-sync.mjs
import assert from "node:assert/strict";
import { syncManagedDecks } from "../src/lib/deckSync.ts";

const card = (id, extra = {}) => ({ id, noteId: id, deckName: "Từ vựng công giáo", frontHtml: "", backHtml: "", frontText: "", backText: "", fields: [], tags: [], audioUrls: [], imageUrls: [], mediaRefs: [], dueDate: 0, interval: 0, reps: 0, lapses: 0, state: "new", ...extra });
const saved = [{ id: "community-copy-haechivn-cong-giao", name: "Từ vựng công giáo", sharedId: "user-row-1", visibility: "private", cardCount: 2,
  cards: [card(1, { vietnameseMeaning: "cũ", reps: 5, interval: 9, state: "review", dueDate: 123 }), card(99, { reps: 1 })] }];
const published = [{ id: "community-copy-haechivn-cong-giao", name: "Từ vựng công giáo", visibility: "private", cardCount: 1,
  cards: [card(1, { vietnameseMeaning: "mới", explain: "giải thích" })] }];

const [deck] = syncManagedDecks(saved, published);
assert.equal(deck.sharedId, "user-row-1");
const first = deck.cards.find((c) => c.id === 1);
assert.equal(first.vietnameseMeaning, "mới");
assert.equal(first.explain, "giải thích");
assert.deepEqual([first.reps, first.interval, first.state, first.dueDate], [5, 9, "review", 123]);
assert.ok(!deck.cards.some((c) => c.id === 99), "bộ của web đi đúng theo bộ gốc: thẻ thừa của bản chép cũ bị bỏ");
assert.equal(deck.cardCount, 1);
// Bộ cộng đồng thường vẫn giữ thẻ đã bị tác giả gỡ.
const other = syncManagedDecks([{ ...saved[0], id: "community-copy-khac" }], [{ ...published[0], id: "community-copy-khac" }])[0];
assert.ok(other.cards.some((c) => c.id === 99), "bộ cộng đồng thường giữ thẻ không còn trong bản nguồn");
assert.equal(syncManagedDecks([{ ...saved[0], id: "own-deck" }], published)[0].cards[0].vietnameseMeaning, "cũ", "bộ tự tạo không bị đụng");
console.log("check-deck-sync: ok");
