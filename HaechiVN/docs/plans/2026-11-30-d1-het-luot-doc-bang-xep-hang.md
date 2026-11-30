
## Cập nhật tối 30/11: hết lượt lần nữa

24h đo được khoảng 8,1M lượt đọc. Riêng bảng xếp hạng chiếm khoảng 6,8M:

| Truy vấn | Số lần chạy | Dòng đọc mỗi lần | Tổng |
|---|---|---|---|
| Từ vựng | 64 | khoảng 60k | 3,8M |
| XP | 48 | khoảng 62k | 3,0M |

- Mỗi request `/api/leaderboard` chạy **cả** truy vấn XP lẫn Từ vựng, không phụ thuộc `sort`, nên tốn khoảng 120k dòng mỗi lần mở. Chỉ cần khoảng 40 lần mở mỗi ngày là hết hạn mức.
- Tab mặc định giờ là Từ vựng (commit 0957746), và commit 4ca03e5 thêm `UPDATE users SET streak = 0` chạy mỗi lần mở tab Streak.
- Cần làm, theo thứ tự lợi nhất:
  1. chỉ chạy truy vấn của `sort` đang xem;
  2. cache `caches.default` 5 phút theo `from`/`to`/`sort`;
  3. đổi truy vấn XP sang dạng `GROUP BY` trên khoảng `created_at` để index dùng được;
  4. chuyển việc reset streak sang lúc ghi checkin, không chạy trong GET.
