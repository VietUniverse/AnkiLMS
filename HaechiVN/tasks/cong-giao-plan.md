# Implementation Plan: Chuyển bản sao bộ Từ vựng công giáo sang bộ chung của web

Việc cần làm ghi ở `tasks/cong-giao-todo.md`.

## Overview

Bộ "Từ vựng công giáo" (`shared_id = haechivn-cong-giao`, R2 `shared-decks/cong-giao/cards-v5.json`) là bộ của
web. Nhưng trước đây, người học bấm thêm thì app chép nguyên bộ thành bản riêng (`community-copy-haechivn-cong-giao`):
bản này nằm trong máy, kèm một dòng `shared_decks` và một file R2 riêng của từng người. Mục tiêu là đưa mọi người về
dùng chung một nguồn, để bộ gốc sửa gì thì người học nhận nấy, và không ai mất tiến độ.

## Hiện trạng (đo ngày 09/12/2026, chỉ đọc)

| Người học (owner_id) | Bản sao | Hiển thị | Cập nhật lần cuối | Thẻ đã có tiến độ | Ôn gần nhất |
|---|---|---|---|---|---|
| `usr_8812dd45…` (người học A) | 560 thẻ | private | 25/11 | 99 | 09/12 |
| `usr_f110b7c5…` | 280 thẻ | public | 26/11 | 1 | 26/11 |
| `usr_6492b257…` | 280 thẻ | private | 28/11 | 1 | 29/11 |
| `usr_01c0090e…` | 280 thẻ | public | 09/12 | 3 | 08/12 |

- **Tiến độ không gắn với bản sao.** `card_states` lưu theo `deck_id = "Từ vựng công giáo"` (tên bộ) và `card_id`
  (mã thẻ Anki; số âm là thẻ gõ). Bản sao dùng cùng tên bộ và cùng mã thẻ với bộ gốc. Vì vậy đổi bản sao sang bộ gốc
  không đụng vào tiến độ, miễn là giữ nguyên tên bộ và mã thẻ.
- **Bản 560 thẻ của người học A:** gồm 280 thẻ chiều thuận và 280 thẻ chiều ngược từ bản chép cũ. Trong 99 thẻ có
  tiến độ, 87 khớp mã bộ gốc; 12 thuộc thẻ chiều ngược. Màn học đã gộp theo note, nên người học chỉ thấy 280 từ.
- **Đã có trong code** (`df1de07`, `3505c18`, chưa deploy):
  - Mỗi lần mở app, bản sao tự lấy nội dung mới nhất từ bộ gốc (`syncManagedDecks`), giữ tiến độ, thẻ cũ và
    `sharedId` của bản lưu.
  - Trang Khám phá hiện bộ này như bộ của web.
- Có thể còn người chỉ giữ bản sao trong máy, chưa sao lưu lên máy chủ. Truy vấn trên không thấy được những người này.

## Architecture Decisions

- **Không di chuyển `card_states`.** Tiến độ đã khoá theo tên bộ và mã thẻ, nên chỉ đổi phần bộ thẻ. Đây là điểm
  giữ cho việc chuyển đổi an toàn.
- **Bộ của người học thành tham chiếu.** Bản trong máy chỉ giữ `sourceSharedId`; thẻ lấy từ bộ gốc mỗi lần mở app.
  Dòng `shared_decks` của người học trỏ `cards_key` về file của bộ gốc, không giữ file thẻ riêng nữa. Cách này dùng
  lại đường khôi phục sẵn có (`getSharedDeck` qua `cards_key`), không thêm bảng mới.
- **Làm từ máy người học trước, máy chủ sau.** App mới (tự cập nhật, tham chiếu) phải deploy và chạy ổn trước. Sau đó
  mới sửa 4 dòng D1. Làm ngược lại thì app cũ có thể tải bản sao cũ lên lại, đè mất thay đổi.
- **Không xoá gì trong đợt đầu.** File R2 bản sao cũ giữ ít nhất 30 ngày, có bản sao lưu cục bộ trước khi sửa D1.
- **Thẻ chiều ngược của bản 560:** với bộ của web thì bỏ khỏi bộ, khác với bộ curated là giữ thẻ đã gỡ. Lý do: màn học
  đã gộp theo note, nên người học không mất từ nào. Còn 12 dòng tiến độ của các thẻ đó thì giữ nguyên trong
  `card_states`, không xoá.

## Task List

### Phase 0: Nền
- [ ] **Task 0: Deploy bản tự cập nhật (`df1de07`, `3505c18`) và kiểm bằng một tài khoản thử** (XS)
  - Accept:
    - tài khoản thử thêm bộ Công giáo thì thấy giải thích mới;
    - sửa một thẻ ở bản thử trên R2 (key thử, không phải key thật) thì mở lại app thấy nội dung đổi.
  - Verify: `node scripts/check-deck-sync.mjs`; `curl https://haechivn.com/version.json`.
- [ ] **Task 1: Sao lưu hiện trạng 4 người học** (S, chỉ đọc)
  - Tải 4 file R2 bản sao và `card_states` của 4 người (theo `user_id` + `deck_id`, có `LIMIT`) vào
    `scratchpad/cong-giao-backup/`. Ghi số dòng tiến độ của từng người: 99, 1, 1, 3.
  - Accept: đủ 4 file thẻ và 4 file tiến độ, số dòng khớp bảng hiện trạng.
  - Files: không sửa repo.

### Checkpoint 0
- [ ] App đã deploy, bản tự cập nhật chạy đúng trên tài khoản thử.
- [ ] Có bản sao lưu đủ để quay lại.

### Phase 1: Bộ tham chiếu (code)
- [ ] **Task 2: Bộ của web thành tham chiếu trong máy người học** (M)
  - `curatedDeckToAnkiDeck` và luồng thêm bộ: với `OFFICIAL_SHARED_DECK_IDS`, lưu `sourceSharedId`.
  - `syncManagedDecks`: với bộ có `sourceSharedId` thì lấy đúng thẻ của bộ gốc, bỏ thẻ không còn trong bộ gốc, giữ
    các thuộc tính khác của bản người học.
  - Accept:
    - thêm bộ mới thì không còn bản chép riêng;
    - bản sao cũ mở app lần đầu được đổi sang tham chiếu;
    - số thẻ hiện trong màn học không đổi;
    - tiến độ không đổi.
  - Verify: mở rộng `scripts/check-deck-sync.mjs` với hai ca: bản 560 thành 280 thẻ, tiến độ giữ nguyên; thêm bộ mới
    thì có `sourceSharedId`. Chạy `npm run typecheck`.
  - Files: `src/data/curatedDeckRuntime.ts`, `src/lib/deckSync.ts`, `src/lib/ankiParser.ts` (kiểu `AnkiDeck`),
    `scripts/check-deck-sync.mjs`.
- [ ] **Task 3: Sao lưu máy chủ không tải thẻ của bộ tham chiếu** (S)
  - Luồng sao lưu trong `AppProvider` và `POST /api/shared-decks`: bộ có `sourceSharedId` thì dòng của người học
    trỏ `cards_key` về file bộ gốc, không tải thẻ lên.
  - Accept: người học mới thêm bộ thì R2 không có file thẻ mới; máy mới đăng nhập vẫn khôi phục được bộ.
  - Verify: tài khoản thử thêm bộ, xem dòng `shared_decks` của tài khoản đó; đăng nhập trình duyệt sạch để kiểm
    khôi phục.
  - Files: `src/contexts/AppProvider.tsx`, `functions/api/shared-decks.ts`, `src/lib/apiClient.ts`.

### Checkpoint 1
- [ ] Typecheck và các script kiểm qua; deploy.
- [ ] Tài khoản thử: thêm bộ, học vài thẻ, tải lại trang, đăng nhập máy khác. Tiến độ còn nguyên.

### Phase 2: Chuyển 4 người học trên máy chủ
- [ ] **Task 4: Trỏ 4 dòng `shared_decks` về bộ gốc** (XS, ghi production, cần user đồng ý riêng)
  - `UPDATE shared_decks SET cards_key='shared-decks/cong-giao/cards-v5.json', card_count=280,
    updated_at=CURRENT_TIMESTAMP WHERE owner_id=? AND deck_id='community-copy-haechivn-cong-giao'`, chạy từng người
    một, mỗi lần đổi đúng 1 dòng.
  - Accept: `meta.changes = 1` mỗi lần; file R2 cũ còn nguyên.
- [ ] **Task 5: Kiểm từng người sau chuyển đổi** (S, chỉ đọc)
  - Số dòng `card_states` của bộ bằng số trong bản sao lưu (99, 1, 1, 3); `last_review` không lùi.
  - Theo dõi 7 ngày: người học A vẫn ôn được bình thường (có lượt ôn mới trong `card_states`).

### Checkpoint 2
- [ ] Cả 4 người khớp số tiến độ; không ai báo mất thẻ.
- [ ] Sau 30 ngày ổn định: xin user đồng ý rồi mới xoá 4 file R2 bản sao cũ (Task 6, XS).

## Risks and Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| App cũ (chưa tải bản mới) tải lại bản sao cũ lên, đè dòng đã trỏ về bộ gốc | Med | Làm Task 4 sau khi deploy Phase 1 ít nhất 1 ngày; Task 5 kiểm lại dòng D1 |
| Người chỉ giữ bản sao trong máy, không có dòng máy chủ | Low | Task 2 đổi sang tham chiếu ngay khi họ mở app, không cần dữ liệu máy chủ |
| Bỏ 280 thẻ chiều ngược làm người học A thấy ít từ hơn | Low | Màn học đã gộp theo note nên vẫn 280 từ; 12 dòng tiến độ giữ nguyên, quay lại được bằng bản sao lưu |
| Bộ gốc bị sửa sai làm 4 người cùng nhận nội dung sai | Med | Luôn tải bộ gốc lên key mới (`cards-vN`), giữ key cũ; quay lại bằng một lệnh UPDATE |
| Truy vấn quét nhiều dòng D1 | Low | Chỉ truy vấn theo `owner_id`/`user_id` có index và `LIMIT`; lần đếm ban đầu đọc 109 dòng `shared_decks` |

## Open Questions

- Có báo cho 4 người học (ví dụ qua thông báo trong app) rằng bộ Công giáo đã thành bộ chung và có giải thích mới không?
- Hai bản sao đang để `public` (`usr_f110b7c5…`, `usr_01c0090e…`): có cần đổi về `private` không? Khám phá hiện đã
  ẩn chúng vì bộ gốc đang public.
- Sau Task 4, có xoá luôn 280 thẻ chiều ngược khỏi file R2 của người học A, hay để nguyên tới Task 6?
