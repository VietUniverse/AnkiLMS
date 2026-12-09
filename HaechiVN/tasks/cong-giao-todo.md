# Todo: Chuyển bản sao bộ Từ vựng công giáo sang bộ chung (xem `tasks/cong-giao-plan.md`)

- [x] Task 0: Deploy bản tự cập nhật (`df1de07`, `3505c18`), kiểm bằng tài khoản thử (XS)
- [x] Task 1: Sao lưu R2 và `card_states` của 4 người học, chỉ đọc (S)
- [x] Checkpoint 0: app đã deploy, có bản sao lưu
- [x] Task 2: Bộ của web thành tham chiếu (`sourceSharedId`) trong máy người học + mở rộng `check-deck-sync.mjs` (M)
- [x] Task 3: Sao lưu máy chủ không tải thẻ của bộ tham chiếu (S)
- [ ] Checkpoint 1: typecheck, script kiểm, deploy, tài khoản thử còn nguyên tiến độ trên máy khác
- [x] Task 4: Trỏ 4 dòng `shared_decks` về `cards-v5.json`, từng người, cần user đồng ý (XS)
- [ ] Task 5: Kiểm tiến độ từng người (99, 1, 1, 3 dòng), theo dõi 7 ngày (S)
- [ ] Checkpoint 2: không ai mất thẻ; sau 30 ngày xin đồng ý xoá 4 file R2 cũ (Task 6)

Ghi chú 09/12/2026: đã làm Task 0–4.
- Task 2 không thêm `sourceSharedId`: mã bộ `community-copy-haechivn-cong-giao` đã đủ để biết bộ gốc.
- Bản người học đọc thẻ từ bộ gốc ngay ở `GET /api/shared-decks`.
- Đã gửi thông báo trong app cho 4 người.
- Tiến độ sau khi chuyển: 99, 1, 1, 4 thẻ (tài khoản Phuc Le vừa ôn thêm 1 thẻ).
- Bản sao lưu nằm ở thư mục scratchpad `cong-giao-backup/`.
