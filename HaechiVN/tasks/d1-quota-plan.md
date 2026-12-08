# Implementation Plan: Giảm tải D1 và phòng ngừa sự cố hết hạn mức

Danh sách việc: `tasks/d1-quota-todo.md`. Plan cũ về onboarding tour vẫn nằm ở `tasks/plan.md`.

**Người quyết định:** dev backend. Mỗi chỗ có nhiều cách làm được đánh dấu **[DEV QUYẾT ĐỊNH]**, kèm:
- các phương án;
- đánh đổi của từng phương án;
- đề xuất của người viết plan.

Dev được đổi đề xuất, gộp hoặc tách task, đổi thứ tự. Khi quyết định, ghi lại vào mục "Nhật ký quyết định" ở cuối file để người sau biết vì sao.

## 1. Bối cảnh

- D1 `haechivn-korean-db` dùng gói Workers Free: tối đa **5 triệu dòng đọc** và **100k dòng ghi** mỗi ngày, reset lúc 0h UTC (7h VN).
- **08/12/2026 hết hạn mức đọc.** API lỗi khoảng 10 tiếng. Trước đó, ngày 30/11, cũng đã hết hai lần.
- **Hậu quả lần này:**
  - client bị xoá user vì server trả 401;
  - lượt ôn bị mất;
  - không có cảnh báo trước.
- **Đã xử lý đêm sự cố (commit `9c18d65`, `1f3d67d`):**
  - auth trả 500 thay vì 401;
  - hàng đợi lượt ôn flashcard;
  - chặn ghi đè trạng thái thẻ bằng bản cũ;
  - thông báo "có bản mới";
  - banner bảo trì.
- **Chủ dự án đồng ý trả 5 USD/tháng cho Workers Paid nếu cần**, nhưng muốn sửa gốc trước, vì lượng user hiện tại chưa đến mức phải trả.

## 2. Số liệu

Nguồn: `wrangler d1 insights`. Lệnh này đọc analytics, không tốn lượt đọc D1.

**Tổng quan:**

| Khoảng | Tổng dòng đọc | Của app (có `?`) | Truy vấn chạy tay |
|---|---|---|---|
| 24h (08/12) | 5,37 triệu | 4,71 triệu (88%) | 0,66 triệu |
| 7 ngày | 26,3 triệu | 25,2 triệu, tức **khoảng 3,6 triệu/ngày = 72% hạn mức** | 1,1 triệu |

**Kết luận:** app tự nó đã sát hạn mức. Truy vấn chạy tay chỉ là giọt nước tràn ly.

**Theo tính năng, 7 ngày:**

| # | Tính năng | Dòng đọc | Số lần | Mỗi lần | Nguyên nhân gốc | Vị trí code |
|---|---|---|---|---|---|---|
| A | Trang admin "Danh sách tài khoản" | 3,02 triệu (12%) | 19 | **159k** | 3 subquery cho mỗi user (500 user); 2 trong số đó quét `study_sessions` không có index | `functions/api/admin/users.ts:11` |
| B | Thống kê học: tổng phiên, `session_days`, theo ngày, theo module | 5,1 triệu (20%) | khoảng 3.500 | 1–3k | `study_sessions` **không có index `user_id`** (chỉ có `created_at`) | `profile.ts`, `study-session.ts`, `heatmap.ts` |
| C | Đọc toàn bộ `card_states` của user: dự báo, tăng trưởng, `SELECT *` | 3,8 triệu (15%) | khoảng 2.300 | khoảng 1,5k | Đọc lại mỗi lần mở trang, không cache | `card-states.ts` GET, `ReviewForecast`, `ProfileModule`, `VocabularySRSModule` |
| D | `/api/classes`: danh sách lớp kèm **thành viên** và bài tập | 2,66 triệu (11%) | 3.876 | 686 | Mỗi lần mở `/flashcards` đều gọi; mỗi lần nạp thành viên của mọi lớp | `classes.ts:91` `getClasses`; client: `VocabularySRSModule:868`, `ClassroomModule` |
| E | Đếm số thẻ đã ôn hôm nay | 2,2 triệu (9%) | khoảng 2.900 | 450–1.400 | `date(review_time,'+7 hours') = ?` khiến index `(user_id, review_time)` không lọc được ngày; chạy **sau mỗi lần lưu thẻ** cho tới khi đủ 10 thẻ trong ngày | `_utils.ts:126` `autoCheckinIfEligible`, `checkin.ts:42` |
| F | Bảng xếp hạng | 1,7 triệu (7%) | 86 | 15–27k | Đếm `card_states` của mọi user mỗi lần mở | `leaderboard.ts` |
| G | Huy hiệu 1.000 từ (mới thêm) | chưa có số liệu | mỗi thẻ mới | bằng số thẻ của user | `COUNT(*) card_states` trên đường ghi | `card-states.ts` POST |

**Dữ kiện kỹ thuật đã kiểm (trên D1 local):**
- `review_logs.review_time` dạng ISO `2026-11-29T12:29:46.586Z`.
- `study_sessions.created_at` dạng `2026-12-06 12:46:59`, tức `CURRENT_TIMESTAMP` UTC.
- `assignment_progress` có PK `(assignment_id, user_id)`; `classroom_members` có PK `(class_id, user_id)`.
- `review_logs` đã có index `(user_id, review_time DESC)`; `card_states` có `(user_id, deck_id)` và `(user_id, due_date)`.

## 3. Mục tiêu

| Mục tiêu | Ngưỡng | Cách đo |
|---|---|---|
| Lượt đọc ngày thường | **< 1,5 triệu/ngày** (30% hạn mức), để còn chỗ khi user tăng gấp 3 | `insights --timePeriod 7d` chia 7 |
| Không truy vấn nào nuốt cả hạn mức | Mỗi truy vấn < 300k/ngày, mỗi lần chạy < 20k | `insights --sort-by reads` |
| Không đổi hành vi với user | Số liệu thống kê, streak, điểm danh giữ nguyên | Self-check so cách cũ và mới; thử tay theo checklist |

**Không làm (non-goals):** chuyển khỏi D1; viết lại giao diện thống kê; tối ưu lượt ghi, vì hiện chưa là vấn đề.

## 4. Quyết định kiến trúc chung

**4.1 [DEV QUYẾT ĐỊNH] Giảm đọc ở đâu?**

| Phương án | Ưu | Nhược |
|---|---|---|
| a. Chỉ sửa truy vấn: index, lọc theo khoảng, bỏ subquery | Ít code, không thêm bảng, dễ rollback | Thống kê dài hạn vẫn đọc theo số dòng lịch sử của user, tăng dần theo thời gian |
| b. a + cache, ở client và/hoặc Cache API | Giảm theo số lần mở trang | Số liệu chậm vài phút; phải xoá cache đúng lúc |
| c. Bảng tổng hợp (ví dụ `user_daily_stats(user_id, day, cards, correct, seconds, ...)`), cập nhật khi ghi | Đọc gần như cố định theo user | Thêm lượt ghi; phải backfill dữ liệu cũ (tốn lượt ghi, 100k/ngày); hai nguồn số liệu dễ lệch |

**Đề xuất:** làm a + b trước (Phase 1). Chỉ làm c nếu sau Phase 1 vẫn trên 1,5 triệu/ngày, hoặc khi `study_sessions`/`review_logs` vượt khoảng 1 triệu dòng.

**4.2 [DEV QUYẾT ĐỊNH] Cache ở đâu?**

| Phương án | Hợp với | Lưu ý |
|---|---|---|
| Client (`sessionStorage`, khoá theo `userId`) | Thống kê cá nhân (B, C) | Không thêm hạ tầng; mỗi thiết bị/tab tự cache; phải xoá khi đăng xuất hoặc vừa học |
| Cloudflare Cache API (`caches.default`) | Dữ liệu chung (F) | Cache theo data center; không cache response có dữ liệu riêng |
| KV | Dữ liệu chung cần dùng toàn cầu | KV free chỉ 1.000 lượt ghi/ngày, không hợp để ghi thường xuyên |

**Đề xuất:** client cho dữ liệu cá nhân, Cache API cho bảng xếp hạng. Không dùng KV.

**4.3 Nguyên tắc chung (không cần quyết định):**
- Mỗi task một commit.
- Migration mới, không sửa migration cũ.
- Thử trên D1 local / `pages-local` trước.
- Không chạy truy vấn nặng trên production.

## 5. Phase 1: Giảm lượt đọc

Thứ tự đề xuất: rủi ro thấp làm trước, lợi lớn làm sớm. Dev được đổi.

| Task | Nhắm vào | Giảm ước tính/ngày | Rủi ro | Cỡ |
|---|---|---|---|---|
| T1 Index `study_sessions(user_id, created_at)` | A, B | 0,7–1,0 triệu | Thấp–TB | XS |
| T2 Sửa trang admin danh sách tài khoản | A | 0,3–0,4 triệu | Thấp | S |
| T3 Bỏ `COUNT` trên đường lưu thẻ (huy hiệu) | G | chưa đo, tăng theo user | Thấp | S |
| T4 `/api/classes` không nạp thành viên khi không cần | D | khoảng 0,35 triệu | TB | S–M |
| T5 Cache bảng xếp hạng | F | khoảng 0,2 triệu | Thấp | S |
| T6 Cache thống kê cá nhân ở client | B, C | 0,3–0,6 triệu | Thấp–TB | M |
| T7 Lọc ngày theo khoảng (`autoCheckin`, `checkin`, `study_sessions`) | E, B | 0,2–0,3 triệu | **Cao** | M |

Tổng ước tính: từ khoảng 3,6 triệu xuống khoảng 1–1,5 triệu/ngày. Đây là ước tính, phải đo lại ở Checkpoint 1.

**Chi tiết và các điểm quyết định:**

**T1: Index `study_sessions(user_id, created_at)`**
- Migration `0041`: `CREATE INDEX IF NOT EXISTS idx_study_sessions_user_created ON study_sessions(user_id, created_at);`
- Rủi ro: tạo index đọc cả bảng một lần và ghi mỗi dòng vào index. Bảng hơn khoảng 80k dòng có thể chạm hạn mức ghi 100k/ngày.
- Trước khi chạy remote, xem kích thước bằng `SELECT MAX(rowid) FROM study_sessions` (đọc 1 dòng).
- **[DEV QUYẾT ĐỊNH]** Có nên xoá `idx_study_sessions_created` không? Đề xuất **giữ**: có thể có truy vấn admin hoặc toàn hệ thống đang dùng nó. Kiểm bằng `grep` trước khi xoá.

**T2: Trang admin danh sách tài khoản**
- **[DEV QUYẾT ĐỊNH]**

| Phương án | Ưu | Nhược |
|---|---|---|
| a. Giữ cột, nhưng phân trang 50 user mỗi trang | Ít sửa UI | Vẫn 3 subquery cho mỗi user |
| b. Bỏ 3 cột `decks`/`studySessions`/`lastStudied` khỏi danh sách; chỉ tính khi mở chi tiết 1 user | Nhẹ nhất | Mất khả năng sắp xếp theo cột đó |
| c. Thay subquery bằng `LEFT JOIN (SELECT user_id, COUNT(*), MAX(created_at) FROM study_sessions GROUP BY user_id)` | Một lần quét thay vì 500 lần | Vẫn quét toàn bảng mỗi lần mở trang |

- **Đề xuất:** b, kết hợp a nếu danh sách dài. Sau T1 thì phương án a cũng đã nhẹ đi nhiều.

**T3: Huy hiệu 1.000 từ**
- **[DEV QUYẾT ĐỊNH]** Xét ở đâu?

| Phương án | Ưu | Nhược |
|---|---|---|
| a. Trong `GET /api/achievements`, chỗ đã đếm sẵn `vocab` | Không thêm truy vấn | Chỉ báo khi user mở trang thành tích |
| b. Trong `autoCheckinIfEligible`, mỗi ngày 1 lần | User được báo trong ngày | Thêm 1 `COUNT` mỗi ngày cho mỗi user |
| c. Đếm bằng index-only (`SELECT 1 ... LIMIT 1 OFFSET 999`) ngay lúc lưu thẻ | Báo ngay | D1 vẫn tính các dòng index đã quét, không tiết kiệm bao nhiêu |

- **Đề xuất:** b.

**T4: `/api/classes`**
- **[DEV QUYẾT ĐỊNH]**

| Phương án | Ưu | Nhược |
|---|---|---|
| a. Thêm `?members=0`: `/flashcards` không lấy thành viên; trang lớp vẫn lấy đủ | Thay đổi nhỏ, tương thích ngược | Trang lớp vẫn nặng như cũ (ít người mở) |
| b. Tách API `/api/classes/:id/members`, chỉ gọi khi mở một lớp | Sạch nhất | Sửa nhiều chỗ ở `ClassroomModule` |
| c. Giữ nguyên, cache client 2 phút | Không đổi API | Chỉ giảm khi mở lại trong 2 phút |

- **Đề xuất:** a.
- Phải kiểm mọi nơi dùng `classes[].members`: `ClassroomModule`, duyệt học viên trong Thông báo, bảng điều khiển giáo viên.

**T5: Bảng xếp hạng**
- Cache response chung bằng `caches.default`, thời hạn **[DEV QUYẾT ĐỊNH]**: đề xuất 10 phút.
- Phần "vị trí của tôi" (nếu có) tính riêng, không cache chung.

**T6: Cache thống kê cá nhân**
- Helper `cachedJson(key, ttlMs, fetcher)` trong `apiClient.ts`, khoá `${userId}:${name}`.
- Áp cho `getStudyProfileSummary`, `getHeatmapData`, `getReviewForecast`, `getVocabGrowthData`.
- Xoá cache khi có `haechivn:card-state-saved`, khi lưu phiên học, và khi đăng xuất.
- **[DEV QUYẾT ĐỊNH]** Thời hạn cache: đề xuất 5 phút.
- **[DEV QUYẾT ĐỊNH]** `getCardStates()` (đọc toàn bộ thẻ khi mở `/flashcards`): có bỏ qua lần tải nếu localStorage đã có bản trong 5 phút không? Rủi ro: học trên thiết bị khác trong 5 phút đó sẽ chưa thấy. Đề xuất **có**, kèm nút làm mới hoặc tải lại khi tab được focus.

**T7: Lọc ngày theo khoảng**
- Đây là task **rủi ro cao nhất**: đụng tới điểm danh, nhiệm vụ ngày, streak.
- Helper `vnDayRange(day)` trả `[startUtc, endUtc)`. Phải có **hai dạng**:
  - ISO `...Z` cho `review_logs`;
  - `YYYY-MM-DD HH:MM:SS` cho `study_sessions`.
  
  So chuỗi khác định dạng sẽ sai, ví dụ `'T'` > `' '`.
- **[DEV QUYẾT ĐỊNH]**

| Phương án | Ưu | Nhược |
|---|---|---|
| a. Lọc theo khoảng trong SQL (`review_time >= ? AND review_time < ?`) | Không đổi schema | Phải chắc mọi dòng cùng định dạng; dữ liệu nhập từ Anki hay bản cũ có thể khác |
| b. Thêm cột `review_day` (ngày VN) khi ghi, kèm index `(user_id, review_day)` | Truy vấn đơn giản, không phụ thuộc định dạng | Migration và backfill tốn lượt ghi; phải ghi đúng ở mọi chỗ insert |
| c. Giữ `autoCheckinIfEligible` như cũ, chỉ thêm điều kiện chặn dưới `review_time >= ?` (lấy từ 2 ngày trước) để index giới hạn số dòng, vẫn giữ `date(...) = ?` | **An toàn nhất**: kết quả giữ nguyên, chỉ thu hẹp phạm vi quét | Đọc thêm khoảng 1 ngày dữ liệu |

- **Đề xuất:** c trước, vì gần như không có rủi ro sai số. Cân nhắc a hoặc b sau.
- Trước khi làm, kiểm định dạng thời gian trên production bằng một truy vấn theo khoá có `LIMIT`, ví dụ lấy 5 dòng mới nhất và 5 dòng cũ nhất của một user.

**Checkpoint 1: sau Phase 1**
- [ ] Deploy theo từng nhóm. T7 deploy riêng và theo dõi 1 ngày.
- [ ] Sau 24h và 7 ngày, ghi số liệu `insights` vào mục 2.
- [ ] **[DEV QUYẾT ĐỊNH] Đạt mục tiêu chưa?** Nếu chưa, chọn giữa:
  - làm 4.1 phương án c (bảng tổng hợp);
  - nâng Workers Paid. Đã được chủ dự án chấp thuận nếu cần.

## 6. Phase 2: Không mất dữ liệu khi D1 lỗi

| Task | Nội dung | Cỡ |
|---|---|---|
| T8 | Tổng quát hoá `pendingCardStates.ts` thành `pendingRequests.ts`, theo kênh; chuyển dữ liệu khoá cũ | S |
| T9 | Kênh `study-session` (XP, streak, nhiệm vụ ngày), gửi kèm `occurredAt` và `clientId` để chống gửi trùng | M |
| T10 | Kênh ghi nhận ôn bài tập lớp | S |
| T11 | Server trả `503 { maintenance: "d1-quota" }` khi gặp lỗi D1 mã 7500; client tự bật/tắt banner, bỏ mốc giờ cứng | M |

**[DEV QUYẾT ĐỊNH] T9:**
- Server tin `occurredAt` của client trong giới hạn bao lâu? Đề xuất 48h.
- Chống trùng bằng cột `client_id` có UNIQUE (cần migration), hay bằng khoá tự nhiên?

**Checkpoint 2:** giả lập lỗi D1 trên `pages-local` bằng cờ env.
- Học 5 thẻ và 1 bài tập lớp.
- Tắt giả lập, rồi kiểm D1 local: đủ dữ liệu, XP đúng, không trùng.

## 7. Phase 3: Cảnh báo sớm và quy trình

| Task | Nội dung | Cỡ |
|---|---|---|
| T12 | `scripts/d1-usage.mjs`: tổng `rowsRead` hôm nay qua GraphQL Analytics, % hạn mức, top truy vấn | S |
| T13 | Chạy T12 mỗi giờ, cảnh báo ở 60% và 85% | M |
| T14 | Runbook `docs/runbook-d1-quota.md` | XS |

**[DEV QUYẾT ĐỊNH] T13:**
- Chạy bằng Worker có Cron Trigger hay GitHub Actions schedule? Pages không có cron.
- Kênh cảnh báo: email, Telegram, hay push tới admin? Cần hỏi chủ dự án.
- Token Cloudflare: tạo riêng, chỉ quyền đọc Analytics, lưu ở secret.

## 8. Rủi ro tổng hợp

| Rủi ro | Ảnh hưởng | Giảm thiểu |
|---|---|---|
| Migration index vượt hạn mức ghi (100k/ngày) | TB | Xem `MAX(rowid)` trước; chạy sau 0h UTC; tách mỗi index một ngày nếu bảng lớn |
| T7 sai múi giờ hoặc định dạng, làm sai điểm danh, streak | Cao | Chọn phương án c; self-check mốc 16:59/17:00 UTC; deploy riêng |
| T4 làm trống danh sách thành viên ở trang lớp hoặc thông báo | TB | Kiểm mọi nơi dùng `members`; thử bằng tài khoản giáo viên |
| Cache làm lộ dữ liệu giữa các tài khoản trên cùng máy | TB | Khoá có `userId`; xoá khi đăng xuất |
| Không đo được hiệu quả trước deploy, vì D1 local ít dữ liệu | Thấp | Ước tính theo `EXPLAIN QUERY PLAN`; đo thật bằng `insights` sau 24h |
| Chẩn đoán trên production lại đốt hạn mức | Cao | Chỉ dùng `insights`; truy vấn theo khoá có `LIMIT`; xem lượng đọc trong ngày trước |

## 9. Nhật ký quyết định

Dev ghi lại ở đây, mỗi dòng gồm ngày, task, lựa chọn, lý do.

| Ngày | Task | Lựa chọn | Lý do | Người quyết |
|---|---|---|---|---|
| | | | | |
