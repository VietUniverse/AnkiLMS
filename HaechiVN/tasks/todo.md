# Todo: sửa lỗi logic 2026-12-05 (xong)

Kế hoạch: `tasks/plan.md`. Đường dẫn file dưới đây tính từ `HaechiVN/frontend/`.
Chung cho mọi task: typecheck `npx tsc --noEmit -p .`; lint so với HEAD (`git show HEAD:<file> | npx eslint --stdin --stdin-filename <file>`);
mỗi task một commit, chỉ `git add` file của task.

## Task 1: Hàm `classifyWords()` + self-check
**Description:** Hàm thuần nhận các dòng `card_states` của một học viên (card_id, state, reps, due_date, due_at), tập id từ của bài,
`now` và `today` (VN); trả `{ due, learning, known, unseen }` theo từ. Review (id dương) và Gõ (id âm) gộp theo `abs(id)`;
trạng thái từ lấy theo thẻ tệ nhất: đến hạn > đang học > đã thuộc. Dòng không thuộc bài bị bỏ.

**Acceptance criteria:**
- [x] Tổng `due + learning + known + unseen` = số từ của bài trong mọi ca
- [x] Thẻ learning có `due_at` sau `now` là "đang học", không phải "đến hạn"; thẻ không có `due_at` thì xét `due_date <= today`
- [x] Từ có Review đã thuộc nhưng Gõ đến hạn là "đến hạn"

**Verification:**
- [x] `node scripts/check-word-status.mjs` exit 0 (các ca trên + thẻ ngoài bài + thẻ `reps = 0`)

**Dependencies:** None
**Files:** `functions/api/_wordStatus.ts` (mới), `scripts/check-word-status.mjs` (mới)
**Scope:** S

## Task 2: `student_progress` lọc theo thẻ của bài
**Description:** Lấy `deck_json` từng bài trong lớp, đọc `card_states` của học viên theo các `deck_id` liên quan
(gồm cả id âm, bỏ điều kiện `CAST(card_id AS INTEGER) > 0`), rồi gọi `classifyWords`. Trả thêm `unseen` để giao diện không tự trừ.
Kiểm thành viên thêm `AND role = 'student'` (điểm gia cố bảo mật 1). Bài không có `deck_json` thì giữ cách đếm cũ.

**Acceptance criteria:**
- [x] Hai bài trùng tên bộ cho số khác nhau theo đúng thẻ của từng bài; thanh trong hộp học viên không vượt 100%
- [x] Gọi với `memberId` là giáo vụ/chủ lớp trả 404
- [x] `ClassroomModule` dùng `unseen` từ máy chủ

**Verification:**
- [x] Typecheck, lint
- [x] Localhost: tạo hai bài cùng `deck_name` khác `deck_json`, dữ liệu tạm cho `u_test_student`, gọi API và mở hộp; xoá dữ liệu tạm

**Dependencies:** Task 1
**Files:** `functions/api/classes.ts`, `src/components/ClassroomModule.tsx`, `src/lib/apiClient.ts`
**Scope:** S

## Task 3: `assignment_today` cột "Đến hạn" theo từ, xét giờ
**Description:** Thay truy vấn `dueRows` đếm thẻ bằng `classifyWords` theo từng học viên và từng subdeck (dùng `subOf` sẵn có).
Đổi chú thích cột thành "Từ đã đến hạn mà học viên chưa ôn".

**Acceptance criteria:**
- [x] Cùng học viên, cùng bài: "Đến hạn" ở hộp bài tập = "Đến hạn" ở hộp học viên
- [x] Tổng subdeck = tổng của học viên

**Verification:**
- [x] Typecheck, lint; localhost với cùng dữ liệu tạm của Task 2

**Dependencies:** Task 1
**Files:** `functions/api/classes.ts`, `src/components/ClassroomModule.tsx`
**Scope:** S

## Task 4: "Hay quên" lọc trước rồi mới lấy 8
**Description:** Truy vấn lapses lấy rộng hơn (ví dụ `LIMIT 50`) hoặc lọc bằng `card_id IN (id của bài)`, lọc theo `deck_json`, rồi mới
cắt 8. Trả kèm `id` để React dùng làm key.

**Acceptance criteria:**
- [x] Gỡ 8 từ hay quên nhất khỏi bài thì vẫn hiện các từ hay quên còn lại
- [x] Không còn key trùng khi hai từ cùng chữ và nghĩa

**Verification:** Typecheck, lint; localhost với review_logs tạm
**Dependencies:** None (cùng file với Task 2–3, làm sau để khỏi xung đột)
**Files:** `functions/api/classes.ts`, `src/components/ClassroomModule.tsx`, `src/lib/apiClient.ts`
**Scope:** XS

## Checkpoint 1
- [x] Self-check, typecheck, lint qua
- [x] Hai hộp khớp số trên localhost; dữ liệu tạm đã xoá

## Task 5: Xoá tài khoản khi không có email
**Description:** `matches` chỉ đúng khi email tài khoản khác rỗng. Không có email thì ẩn nút, hiện một dòng "Tài khoản chưa có
email, liên hệ quản trị để xoá".

**Acceptance criteria:**
- [x] Email rỗng: không bấm được xoá, có dòng giải thích
- [x] Có email: hành vi như cũ

**Verification:** Typecheck, lint; xem hộp trên localhost
**Dependencies:** None
**Files:** `src/components/DeleteAccountSection.tsx`
**Scope:** XS

## Task 6: Thẻ câu: gợi ý bỏ dấu câu khi so; làm sạch lại từng đoạn
**Description:** Tách logic gợi ý thành hàm thuần `hintCells(answer, typed)` trong `src/lib/sentenceCard.ts`: bỏ dấu câu và dấu cách
khỏi chữ đã gõ trước khi so từng ký tự. Trong `SentenceStudyCard`, mỗi đoạn chữ sau `splitSentence` đi qua `clean()` trước khi chèn
(điểm gia cố bảo mật 2).

**Acceptance criteria:**
- [x] Đáp án có dấu câu ở giữa: gõ cả dấu câu thì gợi ý vẫn xanh đúng chỗ
- [x] Gợi ý của các câu Seoul Plus hiện có giữ nguyên
- [x] Mọi `dangerouslySetInnerHTML` trong thẻ câu nhận HTML đã qua `clean()`

**Verification:**
- [x] `node scripts/check-sentence-card.mjs` (thêm ca `hintCells`) exit 0
- [x] Localhost: học một thẻ Gõ câu, gõ đúng thì tự lật như cũ

**Dependencies:** None
**Files:** `src/lib/sentenceCard.ts`, `src/components/SentenceStudyCard.tsx`, `scripts/check-sentence-card.mjs`
**Scope:** S

## Task 7: Nút "Lặp lại" TOPIK khi không có điểm dừng
**Description:** Thêm `onEnded` cho thẻ audio: nếu `loopRef.current` thì quay về `windowStartRef.current` và phát tiếp
(chỉ chế độ luyện tập, không đụng chế độ thi thử).

**Acceptance criteria:**
- [x] Bật Lặp lại, phát đoạn không có điểm dừng: hết thì tự phát lại từ đầu đoạn
- [x] Chế độ thi thử không đổi

**Verification:** Typecheck, lint; localhost mở `/topik/archive?type=topik1-listening-1-4`
**Dependencies:** None
**Files:** `src/components/TopikArchiveModule.tsx`
**Scope:** XS

## Task 8: Xoá `ApiClient.getVocabGrowth()`
**Acceptance criteria:**
- [x] `grep -rn "getVocabGrowth\b" src` không còn kết quả; typecheck qua

**Dependencies:** None
**Files:** `src/lib/apiClient.ts`
**Scope:** XS

## Checkpoint 2 (hoàn tất)
- [x] Mọi script self-check, typecheck, lint qua
- [x] Ảnh chụp localhost đã xem
- [x] `docs/2026-12-05-bao-cao-loi-logic.md` đánh dấu điểm đã sửa; điểm 8, 9 ghi "để sau"
