# Đóng góp cho HaechiVN

Cảm ơn bạn đã giúp cải thiện nền tảng học tiếng Hàn. Hãy giữ thay đổi gọn và rõ mục tiêu để người duyệt nắm nhanh.

## Trước khi mở pull request

- Nêu vấn đề cho người học, giáo viên hoặc maintainer mà thay đổi này giải quyết.
- Với thay đổi giao diện, ghi route bị ảnh hưởng và kèm ảnh chụp khi cần.
- Với bài học hoặc transcript, ghi rõ nguồn và đối chiếu timestamp với media. Không coi văn bản nhận dạng giọng nói chưa kiểm tra là transcript đã xác minh.
- Không commit credentials, dữ liệu học viên, media tải về, thư mục build hoặc state `.wrangler`. Dùng Cloudflare encrypted secrets cho credentials production.

## Ghi chú review

Ghi rõ các bước kiểm tra đã chạy và bước chưa chạy được. Nêu migration, binding Cloudflare hoặc biến môi trường mà lần deploy cần. Thay đổi chỉ về tài liệu cần ghi rõ điều đó.

Đọc [hướng dẫn deploy](HaechiVN/frontend/DEPLOYMENT.md) trước khi thay đổi cấu hình production.
