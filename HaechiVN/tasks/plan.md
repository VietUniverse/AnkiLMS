# Implementation Plan: Sửa lỗi logic sau đợt rà 2026-12-05

Nguồn: `docs/2026-12-05-bao-cao-loi-logic.md` (10 điểm) và 2 điểm gia cố trong `docs/2026-12-05-bao-cao-bao-mat.md`.
Danh sách việc: `tasks/todo.md`.

## Overview
Sửa 4 lỗi số liệu ở hộp tiến độ học viên (trang lớp học), 3 lỗi nhỏ ở giao diện (xoá tài khoản, gợi ý thẻ câu,
nút Lặp lại TOPIK), dọn 1 hàm thừa, và gia cố 2 điểm bảo mật nằm cùng file. Hai điểm hiệu năng (8, 9) để sau, chỉ làm khi đo
thấy cần. Không đổi schema D1, không cần migration.

## Architecture Decisions
- **Đếm theo từ, ở cả hai hộp.** Hộp học viên (`student_progress`) và cột "Đến hạn" ở hộp bài tập (`assignment_today`)
  cùng đếm theo từ: Review và Gõ của một từ là 1 từ. Trạng thái một từ lấy theo thẻ "tệ" nhất của nó:
  đến hạn > đang học > đã thuộc; chưa có thẻ nào đã học là chưa học. Như vậy tổng 4 nhóm luôn bằng số từ của bài.
- **"Đến hạn" xét giờ.** Thẻ có `due_at` (learning/relearning) đến hạn khi `due_at <= bây giờ`; thẻ chỉ có `due_date`
  đến hạn khi `due_date <= hôm nay (giờ VN)`. Thẻ learning chưa tới giờ là "Đang học".
- **Lọc theo id thẻ của bài**, như `assignment_today` đã làm qua `subOf`: lấy id từ `deck_json`, bỏ mọi dòng
  `card_states` không thuộc bài. Phân loại làm trong JS (một bài vài trăm từ, rẻ), không viết SQL phức tạp.
  Logic phân loại đặt thành hàm thuần `classifyWords()` trong `functions/api/_wordStatus.ts`, có script self-check.
- **Không thêm thư viện test.** Theo mẫu `scripts/check-*.mjs` (Node 24 import `.ts` trực tiếp).
- Mỗi task một commit; chỉ `git add` file mình sửa; không đụng `src/app/robots.ts`, `src/app/sitemap.ts`, `src/lib/seo.ts`.

## Task List

### Phase 1: Số liệu lớp học (rủi ro cao nhất, làm trước)
- [x] Task 1: Hàm `classifyWords()` + self-check (S)
- [x] Task 2: `student_progress` lọc theo thẻ của bài, đếm theo từ, xét giờ; chỉ nhận học viên `role = 'student'` (S)
- [x] Task 3: `assignment_today` cột "Đến hạn" đếm theo từ, xét giờ (S)
- [x] Task 4: "Hay quên" lọc trước rồi mới lấy 8; key theo id thẻ (XS)

### Checkpoint 1
- [x] `node scripts/check-word-status.mjs`, `npx tsc --noEmit -p .` qua; lint không thêm lỗi so với HEAD
- [x] Localhost: dữ liệu tạm cho `u_test_student` ở lớp `B79FB08A`, mở hộp học viên và hộp bài tập: số "Đến hạn" hai hộp khớp,
      tổng 4 nhóm = số từ, thanh không tràn. Xoá dữ liệu tạm sau khi kiểm.

### Phase 2: Giao diện
- [x] Task 5: Xoá tài khoản khi không có email (XS)
- [x] Task 6: Gợi ý `_ _ _` thẻ câu bỏ dấu câu khi so; làm sạch lại từng đoạn HTML sau khi cắt (S)
- [x] Task 7: Nút "Lặp lại" TOPIK chạy cả khi đoạn không có điểm dừng (XS)
- [x] Task 8: Xoá `ApiClient.getVocabGrowth()` (XS)

### Checkpoint 2 (hoàn tất)
- [x] Hai script self-check cũ + script mới qua; typecheck qua; lint không thêm lỗi
- [x] Ảnh chụp localhost: thẻ Gõ câu có gợi ý đúng màu; hộp xoá tài khoản; thanh nghe TOPIK bật Lặp lại
- [x] Cập nhật báo cáo lỗi logic: đánh dấu điểm đã sửa

### Để sau (chỉ làm khi đo thấy cần)
- Điểm 8: ôn theo dạng đề TOPIK tải 12 file đề (~164 KB mỗi file, nén còn khoảng 1/5, có HTTP cache). Chấp nhận được hiện tại.
- Điểm 9: bảng xếp hạng XP/chuỗi ngày cache cả danh sách. Đo cỡ payload với số người dùng thật trước; dưới vài nghìn người thì giữ.

## Risks and Mitigations
| Risk | Impact | Mitigation |
|------|--------|------------|
| Đổi định nghĩa "Đến hạn" làm giáo viên thấy số khác hôm qua | Med | Ghi trong commit; chú thích cột ghi "từ" thay vì "thẻ" |
| `due_at` lưu khác định dạng giữa thẻ cũ và mới | Med | `classifyWords` thử cả `due_at` lẫn `due_date`, có ca kiểm cho thẻ thiếu `due_at` |
| `deck_json` bài cũ không có id khớp `card_states` | Low | Bài không có `deck_json` thì giữ cách đếm cũ theo `deck_id` |
| Sửa nhầm hành vi màn học thẻ câu | Med | Task 6 chỉ đụng phần gợi ý và làm sạch HTML; chạy `check-sentence-card.mjs` + gõ thử trên localhost |

## Open Questions
- Đồng ý đếm "Đến hạn" theo **từ** ở cả hai hộp (đề xuất), hay giữ hộp bài tập đếm theo **thẻ**?
- Task 1–4 Claude tự làm (đụng số liệu, cần cẩn thận); Task 5–8 có giao DeepSeek không, hay Claude làm luôn (đều nhỏ)?
