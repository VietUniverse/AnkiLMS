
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

## Plan: mở bảng xếp hạng gần như không tốn lượt đọc

Mục tiêu: lần mở thứ nhất trong mỗi 5 phút đọc **vài trăm dòng**, các lần sau đọc **0 dòng**. Hiện tại mỗi lần mở đọc khoảng 120k dòng.
Ý chính: **đừng cộng dồn từ dữ liệu thô (`card_states`, `study_sessions`, `checkins`) mỗi lần mở bảng**. Hãy cộng sẵn lúc ghi, vì lúc ghi đã phải chạm vào dòng đó rồi.

Số liệu nền (24h): khoảng 920 lần lưu thẻ, 126 lần điểm danh, khoảng 1k lượt ghi D1. Hạn mức ghi free là 100k/ngày, nên ghi thêm 1–2 dòng mỗi lần lưu thẻ không đáng kể.

### Bước 1: sửa nhanh, giảm khoảng 95%, chỉ đụng `leaderboard.ts`, không cần migration
1. **Chỉ chạy truy vấn của `sort` đang xem.** Tab Từ vựng không chạy truy vấn XP, và ngược lại.
2. **Cache trên edge bằng `caches.default`, 5 phút.**
   - Key là URL chuẩn hoá theo `from`/`to`/`sort`, không có cookie.
   - Kết quả top 20 giống nhau với mọi người, nên cache chung được. Vẫn kiểm đăng nhập *trước* khi đọc cache.
   - Cache API chạy trên domain riêng `haechivn.com`, không chạy trên `*.pages.dev`, và tách theo từng data center (người VN chủ yếu vào SIN/HKG).
   - Hệ quả: mỗi key chỉ còn tối đa khoảng 288 lần tính mỗi ngày, thay vì mỗi lần mở là một lần tính.
3. **Bỏ `UPDATE users SET streak = 0` khỏi request GET.** Request đọc không được ghi; việc reset streak chuyển sang bước 3.

Còn yếu ở chỗ: lần tính đầu vẫn đọc khoảng 60k dòng. Nếu người dùng chọn nhiều khoảng ngày khác nhau (`from`/`to` tự chọn) thì cache ít trúng. Cách chặn: chỉ cache các khoảng có sẵn (hôm nay, 7 ngày, 30 ngày); khoảng tự chọn thì giới hạn tối đa 31 ngày.

### Bước 2: bảng cộng sẵn theo ngày, giải quyết tận gốc
Migration mới:

```sql
CREATE TABLE user_daily_stats (
  user_id TEXT NOT NULL,
  day     TEXT NOT NULL,          -- YYYY-MM-DD giờ VN
  xp      INTEGER NOT NULL DEFAULT 0,
  vocab   INTEGER NOT NULL DEFAULT 0,  -- số thẻ (reps>0) có last_review = day
  PRIMARY KEY (user_id, day)
);
CREATE INDEX idx_uds_day ON user_daily_stats(day, user_id);
```

Cộng sẵn khi ghi, gộp vào cùng `env.DB.batch` với lệnh ghi hiện có:
- **XP:**
  - `study-session.ts`: khi INSERT `study_sessions`, chạy thêm `INSERT … ON CONFLICT(user_id, day) DO UPDATE SET xp = xp + ?`.
  - `checkin.ts` và `_utils.ts` (chỗ tự điểm danh): làm tương tự với `xp_earned`.
- **Từ vựng: giữ đúng nghĩa hiện tại**, tức số thẻ có `last_review` *hiện tại* nằm trong kỳ.
  - Trong `card-states.ts`, câu `SELECT … existing` đã có sẵn. Thêm cột `last_review` vào đó, không tốn thêm lượt đọc.
  - Nếu `last_review` đổi ngày (hoặc thẻ mới có `reps > 0`): cộng 1 vào ngày mới, trừ 1 ở ngày cũ nếu thẻ cũ đã có `reps > 0`.
  - Cùng ngày thì không làm gì.
- Những nơi khác cũng ghi `card_states` thì phải làm theo, hoặc chấp nhận lệch rồi tự sửa bằng job đêm:
  - `progress-recovery.ts`;
  - nhập bộ thẻ;
  - xoá bộ thẻ.

Bảng xếp hạng lúc đó chỉ cần:

```sql
SELECT d.user_id, SUM(d.xp) AS xp, SUM(d.vocab) AS vocab_total,
       SUM(CASE WHEN d.day = ?today THEN d.vocab ELSE 0 END) AS vocab_today
FROM user_daily_stats d
WHERE d.day BETWEEN ? AND ?
GROUP BY d.user_id
ORDER BY <xp | vocab_total> DESC
LIMIT 20
```

rồi `JOIN users` cho 20 người. Số dòng đọc bằng số cặp (người, ngày) có hoạt động trong kỳ: "hôm nay" vài chục dòng, 30 ngày vài nghìn dòng. Kết hợp cache ở bước 1 thì gần như bằng 0.

**Backfill một lần**, tốn khoảng 100k lượt đọc, chạy sau 7h sáng khi D1 đã mở lại:

```sql
INSERT INTO user_daily_stats (user_id, day, vocab)
  SELECT user_id, last_review, COUNT(*) FROM card_states WHERE reps > 0 AND last_review IS NOT NULL GROUP BY user_id, last_review
  ON CONFLICT DO UPDATE SET vocab = excluded.vocab;
INSERT INTO user_daily_stats (user_id, day, xp)
  SELECT user_id, day, SUM(xp) FROM (
    SELECT user_id, checkin_date AS day, xp_earned AS xp FROM checkins
    UNION ALL SELECT user_id, date(created_at,'+7 hours'), xp_earned FROM study_sessions)
  GROUP BY user_id, day
  ON CONFLICT DO UPDATE SET xp = excluded.xp;
```

Tự sửa lệch (không bắt buộc): Worker cron `review-reminder` đã có sẵn, có thể chạy lại phần `vocab` của **hôm qua và hôm nay** mỗi đêm. Việc này chỉ đọc các thẻ có `last_review` ≥ hôm qua qua `idx_card_states_last_review`, tức vài nghìn dòng.

### Bước 3: tab Streak
- Thêm `users.last_checkin_date`, ghi mỗi khi INSERT `checkins` (vẫn trong cùng batch đó).
- Bảng streak đọc:
  ```sql
  SELECT … FROM users WHERE last_checkin_date >= ?yesterday ORDER BY streak DESC LIMIT 20
  ```
  kèm index `(last_checkin_date)`. Như vậy chỉ đọc số người đang có streak.
- Bỏ `UPDATE users SET streak = 0` và `refreshUserStreaks` khỏi request GET. Streak đã đứt thì bị lọc bởi `last_checkin_date`, không cần đưa về 0.

### Kiểm
- `wrangler d1 insights --timePeriod 1d --sort-by reads`: truy vấn bảng xếp hạng phải dưới 1k dòng mỗi lần và không còn nằm trong top 5.
- So kết quả mới với truy vấn cũ trên D1 local cho cả 3 tab (hôm nay, 7 ngày, 30 ngày): top 20 phải trùng.
- Header phản hồi lần mở thứ hai có `cf-cache-status: HIT` hoặc header tự đặt `x-lb-cache: hit`.

Thứ tự làm: bước 1, deploy ngay, sau đó bước 2 và 3 cùng một migration.

## Bảo trì tạm thời (tối 30/11 → 7h sáng 01/12)
- D1 chặn mọi truy vấn khi vượt hạn mức, nên không đăng nhập được và lưu thẻ lỗi. Client đang nuốt lỗi lưu thẻ (`.catch(() => {})` trong `VocabularySRSModule.tsx`), nên tiến độ mất mà người học không hề biết.
- Cách xử lý tạm: banner `src/components/MaintenanceBanner.tsx` gắn ở `src/app/layout.tsx`, hiện cho cả người chưa đăng nhập, tự ẩn lúc 00:00 UTC ngày 01/12 (7h sáng giờ VN).
- **Việc sau đó:**
  1. Xoá banner, gồm file component và dòng import trong layout.
  2. Làm bước 1 của plan ở trên **trước** 7h sáng hôm sau, nếu không D1 có thể lại hết lượt đọc.
- Về lâu dài:
  - Báo cho người dùng khi lưu thẻ lỗi, thay vì im lặng.
  - Cân nhắc giữ thẻ lưu lỗi trong máy rồi gửi lại sau.
  - Cân nhắc lên Workers Paid (5$/tháng) để không bị chặn cứng nữa.
