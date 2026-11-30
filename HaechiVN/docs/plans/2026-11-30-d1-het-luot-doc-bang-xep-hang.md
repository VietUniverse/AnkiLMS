# D1 hết lượt đọc vì bảng xếp hạng: plan sửa

Dành cho dev backend. Đọc theo thứ tự; **bước 1 nên xong trước 7h sáng hôm sau**, vì đó là lúc D1 reset (00:00 UTC). Nếu chưa xong, D1 có thể hết lượt đọc lần nữa.

## Tóm tắt
- Gói free của D1 cho **5 triệu lượt đọc/ngày**. Vượt mức là D1 **chặn mọi truy vấn**, nên không đăng nhập được (Google báo "Đăng nhập Google gặp lỗi") và lưu thẻ lỗi.
- Đã hết hạn mức 2 lần trong ngày 30/11, cả hai lần đều do `/api/leaderboard`.
- Cách sửa: **cộng sẵn số liệu lúc ghi, cache kết quả, chỉ cho 4 khoảng thời gian cố định**. Mỗi lần mở bảng xếp hạng sẽ chỉ còn đọc 0 đến vài trăm dòng, thay vì khoảng 120k.

## Số đo (`wrangler d1 insights --timePeriod 1d --sort-by reads`, tối 30/11)
Tổng khoảng 8,1M lượt đọc trong 24h, riêng bảng xếp hạng khoảng 6,8M.

| Truy vấn | Số lần chạy | Dòng đọc mỗi lần | Tổng |
|---|---|---|---|
| Bảng xếp hạng Từ vựng | 64 | khoảng 60k | 3,8M |
| Bảng xếp hạng XP | 48 | khoảng 62k | 3,0M |
| Danh sách user ở trang admin | 4 | khoảng 89k | 0,36M |

Lượt ghi: khoảng 920 lần lưu thẻ, 126 lần điểm danh, tổng khoảng 1k lượt ghi/ngày. Hạn mức ghi free là 100k/ngày.

## Vì sao tốn
1. **Mỗi request chạy cả truy vấn XP lẫn Từ vựng**, không phụ thuộc `sort`, nên khoảng 120k dòng cho mỗi lần mở. Chỉ khoảng 40 lần mở là hết hạn mức ngày.
2. **Không cache.** Kết quả top 20 giống nhau với mọi người, nhưng lần mở nào cũng tính lại từ đầu.
3. **Truy vấn được cộng dồn từ dữ liệu thô** (`card_states`, `study_sessions`, `checkins`):
   - XP dùng subquery cho từng user;
   - `date(s.created_at, '+7 hours')` khiến index không dùng được.
4. **Khoảng ngày tuỳ ý:**
   - mũi tên ‹ › cho lùi về bất kỳ ngày, tuần, tháng nào;
   - server nhận `from`/`to` tự do, nên cache khó trúng;
   - mặc định đang là "All time", khoảng tốn nhất.
5. **Request GET có ghi dữ liệu:** `UPDATE users SET streak = 0` và `refreshUserStreaks` chạy mỗi lần mở tab Streak (từ commit 4ca03e5).

## Bước 1: sửa nhanh, chỉ đụng `leaderboard.ts` và `LeaderboardModule.tsx`, không migration
Giảm khoảng 95%. Làm ngay.

1. **Chỉ chạy truy vấn của tab đang xem.** Tab Từ vựng không chạy XP, và ngược lại.
2. **Chỉ còn 4 khoảng cố định:** Hôm nay / Tuần này / Tháng này / Tất cả.
   - **Client:**
     - bỏ mũi tên ‹ › và state `offset`. **Đã làm tạm:** `SHOW_RANGE_ARROWS = false` trong `LeaderboardModule.tsx` ẩn 2 nút, `offset` luôn bằng 0. Khi làm bước 1 thì xoá hẳn hằng số, 2 nút và `offset`;
     - gọi `/api/leaderboard?period=day|week|month|all&sort=…`;
     - đổi mặc định từ "All time" sang **Tuần này**.
   - **Server:**
     - chỉ nhận `period` trong 4 giá trị trên, tự tính khoảng ngày theo giờ VN;
     - **bỏ qua `from`/`to`**, để bản app cũ còn trong cache trình duyệt không tạo được khoảng lạ.
   - Mất đi: không xem lại được bảng xếp hạng tuần trước hay tháng trước. Nếu cần thì sau này lưu sẵn top 20 cuối mỗi tuần, mỗi tháng.
3. **Cache 5 phút bằng `caches.default`:**
   - key là `period` + `sort` + ngày hôm nay theo giờ VN, không lấy cookie. Chỉ có tối đa 4 × 3 = 12 key, nên gần như lúc nào cũng trúng;
   - vẫn kiểm đăng nhập **trước** khi đọc cache;
   - Cache API chỉ chạy trên domain riêng `haechivn.com`, không chạy trên `*.pages.dev`, và tách theo từng data center (người VN chủ yếu vào SIN/HKG).
4. **Bỏ mọi lệnh ghi khỏi GET:** bỏ `UPDATE users SET streak = 0`. Phần thay thế nằm ở bước 3.

Sau bước 1, mỗi key tính lại tối đa khoảng 288 lần/ngày. Lần tính vẫn còn nặng (khoảng 60k dòng), nhưng hiếm. Tab "Tất cả" vẫn là khoảng tốn nhất, cho tới khi xong bước 2.

## Bước 2: bảng cộng sẵn theo ngày, giải quyết tận gốc
Ý chính: **cộng lúc ghi, không cộng lúc đọc**. Lúc lưu thẻ, server đã chạm vào dòng đó rồi.

```sql
CREATE TABLE user_daily_stats (
  user_id TEXT NOT NULL,
  day     TEXT NOT NULL,               -- YYYY-MM-DD giờ VN
  xp      INTEGER NOT NULL DEFAULT 0,
  vocab   INTEGER NOT NULL DEFAULT 0,  -- số thẻ (reps>0) có last_review = day
  PRIMARY KEY (user_id, day)
);
CREATE INDEX idx_uds_day ON user_daily_stats(day, user_id);
```

Cộng sẵn khi ghi, gộp vào cùng `env.DB.batch` với lệnh ghi hiện có:
- **XP:**
  - `study-session.ts`: khi INSERT `study_sessions`, chạy thêm `INSERT … ON CONFLICT(user_id, day) DO UPDATE SET xp = xp + ?`;
  - `checkin.ts` và `_utils.ts` (chỗ tự điểm danh): làm tương tự với `xp_earned`.
- **Từ vựng: giữ đúng nghĩa hiện tại**, tức số thẻ có `last_review` *hiện tại* nằm trong kỳ.
  - Trong `card-states.ts`, câu `SELECT … existing` đã có sẵn. Thêm cột `last_review` vào đó, không tốn thêm lượt đọc.
  - Nếu `last_review` đổi ngày, hoặc thẻ vừa có `reps > 0` lần đầu: cộng 1 vào ngày mới. Nếu thẻ cũ đã có `reps > 0` thì trừ 1 ở ngày cũ.
  - Cùng ngày thì không làm gì.
- **Những chỗ khác cũng ghi `card_states`** thì phải làm theo, hoặc chấp nhận lệch rồi để job đêm sửa:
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

rồi lấy tên và avatar của 20 người đó từ `users`. Số dòng đọc bằng số cặp (người, ngày) có hoạt động: Hôm nay vài chục, Tháng này vài nghìn. Tab "Tất cả" nếu vẫn nặng thì thêm cột tổng vào `users` (`vocab_total`, cộng/trừ cùng lúc với sổ ngày; `xp` đã có sẵn).

**Backfill một lần** (khoảng 100k lượt đọc, chạy lúc D1 còn dư hạn mức):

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

Tự sửa lệch (không bắt buộc): mỗi đêm tính lại phần `vocab` của hôm qua và hôm nay. Việc này chỉ đọc các thẻ có `last_review` ≥ hôm qua, qua `idx_card_states_last_review`, tức vài nghìn dòng. Có thể ghép vào cron của bước 4, hoặc vào Worker `review-reminder`.

## Bước 3: tab Streak
- Thêm `users.last_checkin_date`, ghi mỗi khi INSERT `checkins` (trong cùng batch đó), kèm index `(last_checkin_date)`.
- Bảng streak đọc:
  ```sql
  SELECT … FROM users WHERE last_checkin_date >= ?yesterday ORDER BY streak DESC LIMIT 20
  ```
  nên chỉ đọc những người đang giữ chuỗi.
- Bỏ `refreshUserStreaks` khỏi GET. Streak đã đứt bị lọc bởi `last_checkin_date`, không cần đưa về 0.

Bước 2 và 3 dùng chung một migration.

## Bước 4 (để sau, khi người dùng đông hơn nhiều): tính sẵn bằng cron, cất vào KV
Mở bảng xếp hạng **không chạm D1 lần nào**. Kể cả khi D1 hết lượt thì bảng vẫn hiện số của lần tính gần nhất.

- Cron mỗi 10 phút tính cả 12 bảng (4 khoảng × 3 tab) từ `user_daily_stats`, rồi ghi **một** key KV duy nhất, ví dụ `leaderboard:v1`, chứa JSON của cả 12 bảng kèm `computedAt`.
  - Phải gộp vào 1 key vì KV free chỉ cho **1k lượt ghi/ngày**: 144 lần chạy × 1 key = 144 lượt ghi, còn tách 12 key thì thành 1.728 và vượt mức.
- Cron đặt ở đâu:
  - Pages Functions không có cron. Thêm trigger vào Worker `workers/review-reminder` (đã có `30 22 * * *`), hoặc tạo Worker riêng.
  - Gói free cho tối đa 5 cron trigger mỗi tài khoản.
- `/api/leaderboard`:
  - đọc KV (free 100k lượt đọc/ngày) và vẫn bọc `caches.default` để đỡ thêm;
  - không có key thì mới tính trực tiếp như bước 2.
- Chi phí D1: 144 lần × vài nghìn dòng mỗi ngày, gần như không đáng kể.
- Đổi lại: số trễ tới 10 phút, và có thêm một Worker phải deploy, đặt secret, theo dõi.

## Bảo trì tạm thời (tối 30/11 → 7h sáng 01/12)
- Client đang nuốt lỗi lưu thẻ (`.catch(() => {})` trong `VocabularySRSModule.tsx`), nên khi D1 bị chặn, tiến độ mất mà người học không hề biết.
- Đã có banner `src/components/MaintenanceBanner.tsx`, gắn ở `src/app/layout.tsx` (commit f3a96d8, **chưa deploy**). Banner hiện cho cả người chưa đăng nhập và tự ẩn lúc 00:00 UTC ngày 01/12.
  - Qua mốc đó thì xoá file component và dòng import trong layout.
- Về lâu dài:
  - báo cho người dùng khi lưu thẻ lỗi;
  - cân nhắc giữ thẻ lưu lỗi trong máy rồi gửi lại sau;
  - cân nhắc lên Workers Paid (5$/tháng, 25 tỷ lượt đọc) làm lưới an toàn: vượt mức thì chỉ tính thêm vài xu, không bị chặn cứng.

## Kiểm sau mỗi bước
- `wrangler d1 insights --timePeriod 1d --sort-by reads`: bảng xếp hạng dưới 1k dòng mỗi lần chạy và không còn nằm trong top 5.
- Trên D1 local, so kết quả mới với truy vấn cũ cho cả 3 tab × 4 khoảng: top 20 phải trùng.
- Lần mở thứ hai trả header `cf-cache-status: HIT`, hoặc header tự đặt `x-lb-cache: hit`.
- Bước 4: tắt D1 local (hoặc trỏ sai binding), bảng xếp hạng vẫn trả dữ liệu từ KV.

## Thứ tự
1. Bước 1, deploy ngay.
2. Bước 2 và 3 cùng một migration, chạy backfill, rồi deploy.
3. Bước 4 khi số người dùng tăng mạnh, hoặc khi muốn bảng xếp hạng vẫn sống khi D1 sập.
