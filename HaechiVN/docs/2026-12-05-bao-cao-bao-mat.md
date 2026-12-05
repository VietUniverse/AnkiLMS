# Báo cáo rà bảo mật, 2026-12-05

Phạm vi: 16 commit `bf8b67e~1..b64a9d1`, gồm 9 file API trong `frontend/functions/api` (`_deleteUser.ts`, `_sentenceDecks.ts`,
`admin/users.ts`, `card-states.ts`, `classes.ts`, `leaderboard.ts`, `learning-data.ts`, `profile.ts`, `study-session.ts`) và các
chỗ giao diện có chèn HTML (`dangerouslySetInnerHTML`). Chỉ đọc code, không gửi request tới web thật.

Ngưỡng báo: lỗ hổng có độ tin cậy từ 8/10 trở lên.

## Kết luận

**Không có lỗ hổng nào đạt ngưỡng.** Có 3 điểm nên gia cố (dưới ngưỡng). Điểm 1 đã sửa ở `adda6fc` (chỉ nhận học viên, đếm theo id thẻ của bài), điểm 2 ở `e0a2cc9`; điểm 3 chưa làm.

## Đã kiểm, an toàn

- **SQL injection**: mọi truy vấn mới đều dùng tham số. Danh sách `IN (...)` chỉ sinh dấu `?`
  (`sentenceDeckPlaceholders`, danh sách học viên, danh sách bộ thẻ); không ghép giá trị người dùng vào chuỗi SQL.
- **Phân quyền lớp học** (`student_progress`, `student_detail`, `assignment_today` trong `classes.ts`): bắt buộc là giáo viên
  của lớp (`isManager`); học viên phải là thành viên đã duyệt của đúng lớp; bài tập lọc theo `id` và `class_id`.
  Không xem được dữ liệu lớp khác.
- **Xoá tài khoản** (`profile.ts` `onRequestDelete`, `_deleteUser.ts`):
  - chỉ xoá tài khoản của người đang đăng nhập (id lấy từ phiên, không lấy từ body);
  - chặn yêu cầu từ trang khác bằng `isSameOriginRequest` (CSRF);
  - tài khoản admin không tự xoá được (409);
  - xoá phiên KV hiện tại và xoá cookie; các phiên khác mất hiệu lực vì không còn người dùng trong D1.
- **Bảng xếp hạng** (`leaderboard.ts`): kiểm đăng nhập trước khi đọc cache; cache không chứa email hay dữ liệu riêng;
  dòng "Hạng của bạn" (`me`) tính riêng cho từng người xem sau khi đọc cache.
- **Dữ liệu ngữ pháp** (`learning-data.ts`): 2 file `seoul-grammar-1a/1b.json` nằm trong danh sách cho phép, vẫn bắt đăng nhập.
- **Xoá tài khoản bởi admin** (`admin/users.ts`): giữ nguyên kiểm quyền admin và chặn xoá admin; chỉ chuyển phần xoá sang hàm dùng chung.

## Điểm nên gia cố (dưới ngưỡng)

### 1. `classes.ts`: kiểm vai trò học viên — thấp (4/10)

- `student_progress` và `student_detail` nhận mọi thành viên đã duyệt, không riêng `role = 'student'`.
  Giáo vụ (staff) vì vậy xem được tiến độ học của chủ lớp.
- Giáo viên có thể đặt tên bộ thẻ của bài tập trùng tên một bộ riêng của học viên rồi xem số lượt ôn của bộ đó
  (chỉ con số, không có nội dung từ). `assignment_today` có kẽ hở này từ trước.
- Cách sửa: thêm `AND role = 'student'` vào truy vấn kiểm thành viên; đếm theo đúng id thẻ trong `deck_json` của bài.

### 2. `SentenceStudyCard.tsx`: cắt HTML sau khi làm sạch — chưa khai thác được (2/10)

- HTML câu được làm sạch (DOMPurify) rồi mới bị cắt bằng regex thành nhiều đoạn, mỗi đoạn chèn lại bằng
  `dangerouslySetInnerHTML`. Cắt giữa chừng có thể tạo HTML mà DOMPurify chưa từng thấy (mXSS).
- Hiện không khai thác được: dữ liệu câu chỉ đến từ file của admin, và bộ thẻ chia sẻ (`shared-decks.ts`) bỏ trường `sentence`.
- Nếu sau này người dùng tự tạo được thẻ câu thì đây thành XSS lưu trữ. Cách sửa: làm sạch lại từng đoạn sau khi cắt.

### 3. Xoá tài khoản chỉ hỏi email, không hỏi mật khẩu — thông tin (2/10)

- Ai lấy được phiên đăng nhập của nạn nhân thì xoá được tài khoản. Muốn vậy phải chiếm phiên trước, nên chỉ là gia cố.
- Cách sửa nếu cần: hỏi mật khẩu (tài khoản mật khẩu) hoặc mã gửi qua email.

## Chưa kiểm hết

- Diff lớn của `TopikExamModule.tsx`, `TopikArchiveModule.tsx`, `VocabularySRSModule.tsx`: mới quét chỗ chèn HTML, URL và `fetch`,
  chưa đọc từng dòng.
