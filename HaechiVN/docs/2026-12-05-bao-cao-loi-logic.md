# Báo cáo rà lỗi logic, 2026-12-05

Phạm vi: 16 commit `bf8b67e~1..b64a9d1` (48 file). Đọc code và chạy lại 2 script tự kiểm
(`scripts/check-study-queue.mjs`, `scripts/check-sentence-card.mjs`, đều qua). Chưa chạy thử từng lỗi trên trình duyệt.
Diff lớn của `TopikExamModule.tsx` mới quét phần logic, chưa đọc từng dòng.

**Kết luận:** 10 điểm, không có lỗi làm hỏng dữ liệu hay làm sập trang.

**Tình trạng (cập nhật 2026-12-05, theo `tasks/plan.md`):**

| Điểm | Tình trạng | Commit |
|------|-----------|--------|
| 1, 2, 3 | Đã sửa: đếm theo đúng từ của bài, xét giờ thẻ learning; hai hộp cùng đếm theo từ | `88ef58c`, `adda6fc`, `773c1a7` |
| 4 | Đã sửa; thêm: lịch sử 7 ngày cũng chỉ tính thẻ của bài | `b3a3cc5` |
| 5 | Đã sửa | `c713231` |
| 6 | Đã sửa | `e0a2cc9` |
| 7 | Đã sửa (chưa nghe thử: audio không có trên localhost) | `0d374df` |
| 8, 9 | Để sau, chỉ làm khi đo thấy cần | — |
| 10 | Đã sửa | `81d85d4` |

## Tiến độ học viên (trang lớp học), nên sửa trước

### 1. Bảng tiến độ học viên đếm theo tên bộ, có thể đếm thừa
- File: `frontend/functions/api/classes.ts`, action `student_progress` (khoảng dòng 180).
- Truy vấn đếm mọi `card_states` có `deck_id` bằng tên bộ của bài, không lọc theo id thẻ trong `deck_json` của bài.
- Hậu quả: hai bài trùng tên bộ, hoặc học viên tự học bộ cùng tên ở Khám phá, thì số Đã thuộc / Đang học / Đến hạn bị cộng
  thêm. `ClassroomModule` tính `Chưa học = max(0, tổng − …)` nên về 0, còn thanh màu tràn quá 100%.
- `assignment_today` đã lọc đúng qua `subOf` (id thẻ của bài); nên làm giống vậy.

### 2. Cột "Đến hạn" ở hai hộp lệch nhau
- `student_progress` đếm theo từ (chỉ thẻ Review, `card_id > 0`); hộp tiến độ bài tập (`assignment_today`) đếm theo thẻ, gồm cả thẻ Gõ.
- Hậu quả: cùng một học viên, một hộp ghi 6 đến hạn, hộp kia ghi 3. Từ có thẻ Review đã chín nhưng thẻ Gõ quá hạn
  hiện "Đã thuộc" ở hộp này và "Đến hạn" ở hộp kia.

### 3. "Đến hạn" gộp cả thẻ đang học chưa tới giờ
- `student_progress` dùng `due_date <= hôm nay` cho mọi trạng thái, không xét `due_at`.
- Hậu quả: thẻ vừa bấm Quên, hẹn 10 phút sau, đã bị tính "Đến hạn"; nhóm "Đang học" gần như luôn trống trong ngày.

### 4. "Hay quên" có thể hiện thiếu hoặc trống
- `student_detail` lấy `LIMIT 8` trước, rồi mới bỏ các thẻ không còn trong `deck_json`.
- Hậu quả: giáo viên gỡ bớt từ khỏi bài thì danh sách có thể báo "Chưa quên từ nào" dù vẫn có từ hay quên.
  Hai từ trùng cả chữ Hàn lẫn nghĩa còn gây trùng `key` React.

## Lỗi nhỏ khác

### 5. Xoá tài khoản khi tài khoản không có email
- `frontend/src/components/DeleteAccountSection.tsx` dòng 13: email rỗng thì ô trống đã "khớp", nút xoá bật sẵn,
  nhưng máy chủ luôn trả "Email không khớp". Tài khoản đó không tự xoá được và giao diện không nói lý do.

### 6. Gợi ý `_ _ _` ở thẻ câu lệch khi gõ dấu câu
- `frontend/src/components/SentenceStudyCard.tsx` khoảng dòng 140: phần gõ chỉ bỏ dấu cách, còn phần đáp án bỏ qua dấu câu
  mà không tiêu ký tự đã gõ. Gõ dấu câu nằm giữa đáp án thì các gợi ý sau đó lệch và hiện đỏ, dù đáp án vẫn được chấm đúng.
- Dữ liệu Seoul Plus 1A/1B hiện không có đáp án chứa dấu câu ở giữa, nên chưa gặp thực tế.

### 7. Nút "Lặp lại" ở TOPIK không chạy khi đoạn audio không có điểm dừng
- `frontend/src/components/TopikArchiveModule.tsx`: vòng lặp chỉ kiểm trong `onTimeUpdate` khi tới `stopAtRef`;
  phát cả phần (không có điểm dừng) thì nút vẫn bật nhưng audio chạy hết rồi dừng.

## Hiệu năng và dọn code

### 8. Ôn theo dạng đề TOPIK tải toàn bộ mọi đề của cấp đó
- `TopikArchiveModule.tsx` khoảng dòng 503: mở một dạng đề thì tải đủ file JSON của mọi kỳ thi (20+ file) chỉ để lấy vài câu,
  chậm trên điện thoại. Nên dựng sẵn một file chỉ mục theo dạng đề, hoặc tải dần từng kỳ.

### 9. Bảng xếp hạng XP và chuỗi ngày lưu cả danh sách người dùng vào cache
- `frontend/functions/api/leaderboard.ts`: bỏ `LIMIT 20` để tìm hạng người xem, nên mỗi lần lưu cache là cả danh sách,
  và mỗi lần đọc cache phải parse hết. Người dùng nhiều thì nên lưu top 50 và tính hạng bằng một `COUNT(*)` riêng.

### 10. `ApiClient.getVocabGrowth()` không còn chỗ nào gọi
- `frontend/src/lib/apiClient.ts` dòng 349: đã thay bằng `getVocabGrowthData()`. Nên xoá để khỏi gọi nhầm bản cũ (thiếu `sentences`).
