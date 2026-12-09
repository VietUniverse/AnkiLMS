# Changelog HaechiVN

Ghi theo ngày, mới nhất ở trên. Mỗi mục ghi mã commit và đã lên haechivn.com hay chưa.

## 09/12/2026

Bối cảnh: đêm 08/12 D1 hết hạn mức đọc của gói miễn phí, web lỗi đăng nhập và mất lượt ôn. Sáng 09/12 đã lên
Workers Paid (25 tỷ lượt đọc/tháng). Phần lớn việc trong ngày là chống mất dữ liệu học và dọn hậu quả.

### Lưu tiến độ ôn tập (chống mất lượt ôn)

- **Giữ đăng nhập và lượt ôn khi D1 lỗi** (`9c18d65`, đã deploy)
  - Server lỗi KV/D1 trả 500 thay vì 401, nên app không còn tự đăng xuất người học.
  - Lượt ôn bị lỗi khi gửi được giữ lại và tự gửi lại sau.
  - Server bỏ lượt gửi muộn có số lần ôn nhỏ hơn bản đang lưu.
- **Lượt ôn không lưu khi bộ nhớ trình duyệt đầy** (`febe4b2`, đã deploy): máy có nhiều bộ thẻ bị đầy bộ nhớ
  nên ghi hàng đợi lỗi, lượt ôn không bao giờ lên server và mất khi tải lại. Ghi hàng đợi lỗi thì gửi thẳng lên server.
- **Gửi lượt ôn thẳng lên server, chỉ xếp hàng khi lỗi** (`9929b60`, đã deploy)
  - Đổi lại thứ tự: gửi lên server trước. Chỉ khi mất mạng hoặc server lỗi (401/408/429/5xx) mới cất vào hàng đợi để gửi lại.
  - Server chỉ bỏ "lượt cũ" với lượt gửi lại từ hàng đợi, không bỏ lượt ôn bình thường.
  - Nguyên nhân: một học viên mất khoảng 800 rồi 300 lượt ôn sau thay đổi ngày 08/12.
- **Trang chẩn đoán `/chan-doan`** (`1dbad1e`, đã deploy): người học bấm một nút để gửi dữ liệu học trên trình duyệt
  (bỏ qua token, mật khẩu) lên R2 `debug-reports/`, giúp tìm nguyên nhân mất tiến độ. Đây là công cụ tạm, sẽ gỡ sau.

### Ôn tập và hạn mức

- **Bấm Ôn tập chỉ ôn trong hạn mức đã đặt** (`c1380e7`, **chưa deploy**)
  - Trước đây thẻ đang học hoặc học lại luôn được vượt hạn mức, kể cả thẻ kẹt từ nhiều tuần trước. Hạn mức
    còn 2 mà phiên ôn mở 48 thẻ; bộ đếm "Ôn lại x/y" cũng không đếm các thẻ này.
  - Giờ hàng đợi và bộ đếm dùng chung một quy tắc: mỗi thẻ ôn trong ngày tính 1 suất, kể cả thẻ học dở từ hôm
    trước. Chỉ thẻ vừa bấm "Lại" trong hôm nay được quay lại dù hết suất (như Anki).
  - Script `scripts/check-study-queue.mjs` có thêm ca kiểm, chạy qua ở giờ Hàn Quốc và UTC.
- **Gom bài tập cũ và mới về một nhánh** (`ea5ec82`, đã deploy)
  - Hai kiểu tên bài cũ và mới về cùng một nhánh trong cây bộ thẻ.
  - Nhãn bài đổi thành "Quyển 1 > Bài 7".
  - Dòng mô tả bài tập đếm theo từ, bài đang khoá thì ẩn số liệu.
- **Sửa dữ liệu Tiếng Hàn Tổng Hợp Quyển 1 Bài 03** (`0875a9a`, đã deploy): 40 thẻ ở mục "Từ thường dùng hàng ngày"
  bị lệch collocation, đồng nghĩa, trái nghĩa; sửa theo bản Anki, kèm lỗi chính tả 헬스크럽 thành 헬스클럽.
- **Ẩn nút Công khai/Riêng tư với bộ thêm từ Khám phá** (`fbe7184`, đã deploy): bản sao bộ cộng đồng không còn hiện
  nút đăng lên Khám phá (trước đây bấm vào sẽ đăng lại thành bộ trùng bản gốc).

### Thông báo

- **Thông báo huy hiệu streak và 1.000 từ** (`74bf7b9`, đã deploy): chạm mốc thì có thông báo, nhận huy hiệu
  ngay trong trang Thông báo. Mốc streak: 7/21/30/60/90/180/365 ngày.
- **Trang Thông báo gọn và dễ đọc hơn** (`b3d4a77`, đã deploy)
  - Thời gian hiện kiểu "5 phút trước", mỗi loại thông báo có biểu tượng riêng.
  - Đầu trang một dòng: số chưa đọc, nút "Đọc tất cả" (chỉ khi còn thông báo chưa đọc), nút tải lại.
  - Cài đặt nhận thông báo dời xuống dưới danh sách; chữ và nút to hơn để dễ bấm trên điện thoại.
- **Tải lại trang không còn mời duyệt hay nhận huy hiệu lần nữa** (`ffa3cea`, đã deploy)
  - Trước đây trạng thái "đã duyệt" và "đã nhận" chỉ nằm trong tab, tải lại là nút hiện lại dù server đã xử lý xong.
  - API thông báo giờ trả kèm trạng thái thật: tra danh sách thành viên lớp và bảng huy hiệu.
  - Trang hiện "Đã duyệt học viên vào lớp", "Yêu cầu này đã được xử lý" hoặc "Đã nhận huy hiệu này" thay cho nút.

### Giao diện và PWA

- **Báo có bản mới, banner bảo trì D1** (`1f3d67d`, đã deploy)
  - Mỗi bản build có `version.json`; tab đang mở kiểm tra mỗi 5 phút và khi quay lại tab, có bản mới thì hiện nút Tải lại.
  - Banner bảo trì tạm, không hiện ở trang giới thiệu cho khách.
- **Màn mở app mềm mại, logo không khung** (`ddf3226`, `ef3cdf8`, đã deploy)
  - Khi mở app đã cài trên màn hình chính: logo trong suốt hiện dần và phóng nhẹ, chữ HaechiVN trồi lên, rồi
    cả màn mờ dần khi app sẵn sàng. Mỗi lần mở app chỉ hiện một lần; tôn trọng chế độ giảm chuyển động.
  - Màn chờ Android và màn mở app dùng nền sáng `#f8fafc`, khớp giao diện sáng mặc định.
  - Màn chờ Android chỉ đổi màu khi Chrome cập nhật app đã cài; muốn thấy ngay thì cài lại app.
- **Bỏ thanh cuộn thừa ở trang Học tập trên điện thoại** (`cd85aa3`, **chưa deploy**): trang chừa 104px cho thanh
  điều hướng dưới trong khi thanh chỉ cao khoảng 64px; giảm còn 80px.
- **Thanh điều hướng dưới: Thông báo đổi thành Xếp hạng** (`4757f05`, **chưa deploy**)
  - Ô thứ 4 giờ là Xếp hạng (mở Bảng xếp hạng).
  - Nút chuông Thông báo kèm số chưa đọc chuyển vào Menu, cạnh tên tài khoản.
  - Nút Menu có chấm đỏ khi còn thông báo chưa đọc.

### Tài liệu cho dev backend

- **Kế hoạch phòng ngừa sự cố D1 hết hạn mức đọc** (`5a9ca00`, `817e5b2`): số liệu 7 ngày theo tính năng, thứ tự
  việc theo rủi ro, các điểm `[DEV QUYẾT ĐỊNH]` kèm phương án đề xuất, nhật ký quyết định.
- **Plan bỏ bản sao lịch ôn trong localStorage, chỉ lưu trên server** (`bf437fc`, `e307bc1`):
  `tasks/srs-server-only-plan.md`, gồm cả tiến độ và hạn mức hằng ngày. Nguyên tắc: mọi thứ người học đã làm phải
  đọc lại được từ server; bộ nhớ trên máy chỉ để hiện tạm.

### Vận hành (không có commit)

- Lên gói Workers Paid cho D1.
- Gửi thông báo riêng mời một học viên bị mất tiến độ gửi dữ liệu chẩn đoán. Kết quả: dữ liệu trên máy và trên
  server khớp nhau; các lượt mất chưa từng được lưu ở đâu, khớp với lỗi đã sửa ở `9929b60`.

### Còn lại

- Deploy `cd85aa3`, `c1380e7`, `4757f05`.
- Gỡ `/chan-doan`, API `debug-report` và R2 `debug-reports/` khi không cần nữa.
- Chuyển các bộ cộng đồng do HaechiVN soạn thành bộ có sẵn của web, tự chuyển bản sao của người học.
