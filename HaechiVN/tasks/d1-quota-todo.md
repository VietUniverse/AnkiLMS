# Todo: Phòng ngừa sự cố D1 hết hạn mức đọc

Plan: `tasks/d1-quota-plan.md`. Mỗi task là một commit. Chỉ deploy khi user nói "deploy".

**Luật chung cho mọi task:**
- Không chạy truy vấn nặng trên D1 production. Thử trên D1 local qua `pages-local` (port 8788).
- Trước khi đụng production, xem `npx wrangler d1 insights haechivn-korean-db --timePeriod 1d --sort-by reads --json`.
- Verify chung: `cd frontend && npx tsc --noEmit -p . && npx tsc --noEmit -p functions`, và lint không thêm lỗi so với trước task.

---

## Phase 1: Giảm lượt đọc

### T1: Index `study_sessions(user_id, created_at)`

**Description:** `study_sessions` chỉ có index `created_at`. Vì vậy mọi truy vấn `WHERE user_id = ?` đều quét cả bảng:
- tổng hợp trong `profile.ts` và `study-session.ts`;
- CTE `session_days` trong `profile.ts` và `heatmap.ts`;
- thống kê theo ngày và theo module.

Các truy vấn này cộng lại khoảng 1,7 triệu dòng/ngày. Thêm migration `0041_study_sessions_user_index.sql`.

**Acceptance criteria:**
- [ ] Migration chỉ chứa `CREATE INDEX IF NOT EXISTS idx_study_sessions_user_created ON study_sessions(user_id, created_at);`.
- [ ] Trên D1 local, `EXPLAIN QUERY PLAN` của 4 truy vấn trên hiện `USING INDEX idx_study_sessions_user_created`.

**Verification:**
- [ ] `npx wrangler d1 migrations apply haechivn-korean-db --local`, sau đó chạy `EXPLAIN QUERY PLAN`.
- [ ] Ghi chú: chỉ apply lên `--remote` khi user cho deploy, ngay sau 0h UTC.

**Dependencies:** None
**Files:** `frontend/migrations/0041_study_sessions_user_index.sql`
**Scope:** XS

### T2: Lọc ngày theo khoảng thời gian

**Description:** Thay `date(review_time, '+7 hours') = ?` bằng `review_time >= ? AND review_time < ?`. Hai mốc là đầu ngày VN và đầu ngày hôm sau, đổi sang UTC ISO, tính bằng một helper chung `vnDayRange(day)` đặt trong `_utils.ts`.

Chỗ cần sửa:
- `_utils.ts:133`
- `checkin.ts:42`
- các truy vấn `date(created_at,'+7 hours') = ?` cùng kiểu trên `study_sessions`. Tìm bằng `grep -rn "date(.*'+7 hours') = ?" functions`.

Truy vấn nhóm theo ngày (`GROUP BY date(...)`) giữ nguyên, nhưng thêm điều kiện khoảng thời gian để giới hạn số dòng.

**Acceptance criteria:**
- [ ] Không còn `date(...) = ?` trong mệnh đề WHERE của `functions/`.
- [ ] Kết quả đếm giống hệt cách cũ trên dữ liệu local, kể cả các lượt ôn lúc 16:59 và 17:00 UTC.
- [ ] `review_time` có thể ở dạng `...Z` hoặc `YYYY-MM-DD HH:MM:SS`: helper xử lý được cả hai, hoặc đã ghi rõ định dạng thực tế sau khi kiểm D1 local.

**Verification:**
- [ ] Self-check `frontend/scripts/check-vn-day-range.mjs` cho các mốc biên.
- [ ] `EXPLAIN QUERY PLAN` dùng `idx_review_logs_user_review`.

**Dependencies:** None (T1 cho phần `study_sessions`)
**Files:** `functions/api/_utils.ts`, `functions/api/checkin.ts`, `functions/api/profile.ts`, `functions/api/heatmap.ts`, `scripts/check-vn-day-range.mjs`
**Scope:** M

### T3: Bỏ `COUNT(*)` trên đường lưu thẻ

**Description:** `card-states.ts` POST đếm toàn bộ `card_states` của user mỗi khi thêm một thẻ mới, để xét huy hiệu `vocab_1000`. Chuyển việc xét này sang `achievements.ts` (GET đã đếm sẵn `vocab`) hoặc sang `autoCheckinIfEligible`, tức mỗi ngày chỉ đếm một lần. Trên đường ghi không còn `COUNT` nào.

**Acceptance criteria:**
- [ ] `card-states.ts` POST không còn `COUNT(*)`.
- [ ] User vượt 1.000 từ vẫn nhận đúng một thông báo huy hiệu.

**Verification:**
- [ ] D1 local: seed 1.000 thẻ, thêm thẻ thứ 1.001, mở `/achievements` hoặc check-in, thấy 1 thông báo. Làm lại thì không thấy thêm.

**Dependencies:** None
**Files:** `functions/api/card-states.ts`, `functions/api/achievements.ts` hoặc `functions/api/_utils.ts`
**Scope:** S

### T4: Cache thống kê cá nhân ở client

**Description:**
- **Các API cần cache:**
  - `getStudyProfileSummary` (`/api/study-session`);
  - heatmap;
  - `getReviewForecast`;
  - `getVocabGrowthData`;
  - `getCardStates`, chỉ khi đã có bản trong localStorage.
- **Cách cache:** thêm một helper `cachedJson(key, ttlMs, fetcher)` vào `apiClient.ts`, lưu trong `sessionStorage`, thời hạn 5 phút.
- **Xoá cache:** khi có event `haechivn:card-state-saved` hoặc khi lưu phiên học.
- **Riêng `card-states`:** nếu localStorage đã có bản trong vòng 5 phút thì bỏ qua lần tải lại.

**Acceptance criteria:**
- [ ] Mở trang chủ, rồi `/flashcards`, rồi trang chủ trong 5 phút: mỗi API thống kê chỉ gọi 1 lần (xem tab Network).
- [ ] Học xong 1 thẻ thì số liệu trang chủ cập nhật ngay, không chờ hết hạn cache.

**Verification:**
- [ ] Kiểm Network trên localhost với `pages-local`.

**Dependencies:** T1, T2 (để đo riêng hiệu quả)
**Files:** `src/lib/apiClient.ts`, có thể thêm `src/contexts/AppProvider.tsx`
**Scope:** M

### T5: Giảm số lần gọi danh sách thành viên lớp

**Description:** Truy vấn thành viên lớp (`classes.ts:110`) chạy 553 lần/ngày, mỗi lần đọc khoảng 1.200 dòng. Cần:
1. Tìm client nào gọi và vì sao gọi nhiều: polling, gọi lại mỗi lần render, hay nhiều tab.
2. Chỉ tải thành viên khi mở trang hoặc tab lớp; bỏ polling nếu có.
3. Cache 2 phút ở client.

**Acceptance criteria:**
- [ ] Mở `/flashcards` và trang chủ không gọi truy vấn thành viên lớp.
- [ ] Trang lớp vẫn hiện đúng thành viên và tiến độ.

**Verification:**
- [ ] Network trên localhost. Sau deploy, xem `insights` thấy số lần chạy giảm.

**Dependencies:** None
**Files:** `functions/api/classes.ts`, `src/lib/apiClient.ts`, component gọi API này
**Scope:** S

### T6: Cache bảng xếp hạng

**Description:** Bảng xếp hạng tính `vocab_total` bằng cách đếm `card_states` của mọi user. Cache response chung bằng `caches.default` trong 10 phút, với key theo tham số kỳ. Phần "vị trí của tôi" nếu có thì tính riêng, không cache chung.

**Acceptance criteria:**
- [ ] Gọi `/api/leaderboard` 2 lần trong 10 phút: lần 2 có header `x-cache: hit` và không đụng D1.
- [ ] Dữ liệu cá nhân không bị lộ sang user khác qua cache.

**Verification:**
- [ ] `curl -I` hai lần trên `pages-local`.

**Dependencies:** None
**Files:** `functions/api/leaderboard.ts`
**Scope:** S

### Checkpoint 1
- [ ] Deploy (khi user cho), apply migration 0041 sau 0h UTC.
- [ ] Sau 24h, `insights`: tổng dưới 1,5 triệu dòng; không truy vấn nào trên 300k. Ghi số liệu vào plan.
- [ ] Nếu vẫn trên 2 triệu: dừng lại, báo user cân nhắc Workers Paid.

---

## Phase 2: Không mất dữ liệu khi D1 lỗi

### T7: Tổng quát hoá hàng đợi

**Description:**
- Đổi `src/lib/pendingCardStates.ts` thành `pendingRequests.ts`, với `enqueue(storage, userId, channel, body)` và `flush(storage, userId, channel, post)`.
- `card-states` là một kênh. Giữ được dữ liệu đang nằm trong khoá cũ `haechivn_pending_card_states_<id>`: đọc vào kênh mới một lần.

**Acceptance criteria:**
- [ ] Self-check cũ vẫn qua, thêm ca nhiều kênh và ca chuyển từ khoá cũ.
- [ ] Hành vi lưu thẻ không đổi.

**Verification:** `node scripts/check-pending-card-states.mjs`
**Dependencies:** None
**Files:** `src/lib/pendingCardStates.ts` → `src/lib/pendingRequests.ts`, `src/lib/apiClient.ts`, script self-check
**Scope:** S

### T8: Hàng đợi phiên học (XP, streak, nhiệm vụ ngày)

**Description:**
- `recordStudySession` hiện nuốt lỗi. Đưa nó vào kênh `study-session`, kèm `occurredAt`.
- Server (`study-session.ts` POST) tính ngày học theo `occurredAt`:
  - chỉ nhận nếu cách hiện tại không quá 48h và không ở tương lai;
  - nếu không thì dùng thời điểm hiện tại.
- Phải chặn gửi trùng: thêm `clientId` cho mỗi phiên; server bỏ qua `clientId` đã có. Có thể cần cột mới với UNIQUE index: migration 0042.

**Acceptance criteria:**
- [ ] Phiên học lúc D1 lỗi, gửi lại sau khi D1 chạy lại, vẫn được tính vào đúng ngày học (streak không đứt).
- [ ] Gửi lại 2 lần không cộng XP 2 lần.

**Verification:**
- [ ] Self-check phía client.
- [ ] Giả lập trên `pages-local` theo Checkpoint 2.

**Dependencies:** T7
**Files:** `src/lib/apiClient.ts`, `functions/api/study-session.ts`, `migrations/0042_*.sql`
**Scope:** M

### T9: Hàng đợi ghi nhận ôn bài tập lớp

**Description:** `recordClassAssignmentReview` cũng nuốt lỗi. Đưa vào kênh `assignment-review`, theo cách chống trùng của T8 (`clientId`, hoặc dựa vào khoá `(assignment_id, user_id, card_id)` nếu bảng đã có).

**Acceptance criteria:**
- [ ] Ôn bài tập lúc D1 lỗi: sau khi D1 chạy lại, tiến độ bài tập đúng, không đếm trùng.

**Verification:** Giả lập trên `pages-local`.
**Dependencies:** T7
**Files:** `src/lib/apiClient.ts`, `functions/api/classes.ts`
**Scope:** S

### T10: Bảo trì tự động

**Description:**
- Thêm `isD1QuotaError(e)` trong `_utils.ts`, nhận diện mã `7500` hoặc chuỗi "exceeded D1's free tier".
- `_middleware.ts` bắt lỗi này cho mọi `/api/*` và trả `503 { maintenance: "d1-quota" }` kèm header `Retry-After` (số giây tới 0h UTC).
- Client có một wrapper fetch, hoặc listener trong `apiClient`, đặt cờ `maintenance` khi gặp 503 này. `MaintenanceBanner` đọc cờ đó thay vì mốc giờ cứng. Gặp một request thành công thì tắt cờ.
- Xoá hằng `UNTIL`.
- Hàng đợi (T7) coi 503 là lỗi tạm và giữ lại.

**Acceptance criteria:**
- [ ] Bật cờ env `SIMULATE_D1_QUOTA=1` trên `pages-local` thì mọi API trả 503, và banner hiện trên mọi trang trừ landing của khách.
- [ ] Tắt cờ thì banner tự tắt sau request kế tiếp, không cần deploy.

**Verification:** Giả lập trên `pages-local`. Self-check cho `isD1QuotaError` với chuỗi lỗi thật đã lưu ở plan.
**Dependencies:** T7
**Files:** `functions/_middleware.ts`, `functions/api/_utils.ts`, `src/lib/apiClient.ts`, `src/components/MaintenanceBanner.tsx`
**Scope:** M

### Checkpoint 2
- [ ] Giả lập lỗi trên `pages-local`:
  - học 5 thẻ, trong đó 1 bài tập lớp;
  - tắt giả lập, rồi kiểm D1 local: đủ 5 dòng `review_logs`, 1 phiên `study_sessions`, XP đúng, tiến độ bài tập đúng.
- [ ] Suốt lúc giả lập, user vẫn đăng nhập; banner tự hiện rồi tự tắt.
- [ ] Review với user trước khi sang Phase 3.

---

## Phase 3: Cảnh báo sớm và quy trình

### T11: Script đo lượt đọc

**Description:** `frontend/scripts/d1-usage.mjs` gọi Cloudflare GraphQL Analytics (`d1AnalyticsAdaptiveGroups`, tổng `rowsRead` từ 0h UTC hôm nay). Script in ra số dòng đã đọc, phần trăm của 5 triệu, và 5 truy vấn nặng nhất (lấy qua `wrangler d1 insights`). Token lấy từ biến môi trường `CF_ANALYTICS_TOKEN`, không bao giờ in ra.

**Acceptance criteria:**
- [ ] Chạy ra số liệu khớp với `wrangler d1 insights` (sai khác dưới 5%).
- [ ] Thiếu token thì báo lỗi rõ ràng, exit khác 0.

**Verification:** Chạy tay một lần, so với `insights`.
**Dependencies:** None
**Files:** `frontend/scripts/d1-usage.mjs`
**Scope:** S

### T12: Cảnh báo định kỳ

**Description:**
- Chạy logic của T11 mỗi giờ. Cách chạy theo câu trả lời cho Open Question: Worker có Cron Trigger, hoặc GitHub Actions schedule.
- Vượt 60% thì gửi cảnh báo một lần mỗi ngày; vượt 85% thì gửi cảnh báo khẩn.
- Gửi qua kênh user chọn.
- Kèm 3 truy vấn nặng nhất để biết ngay nguyên nhân.

**Acceptance criteria:**
- [ ] Đặt ngưỡng giả 1% thì nhận được cảnh báo trong vòng 1 giờ.
- [ ] Không gửi trùng cùng mức trong một ngày.

**Verification:** Thử với ngưỡng giả, rồi trả lại ngưỡng thật.
**Dependencies:** T11, cùng câu trả lời Open Questions
**Files:** `workers/d1-watch/` hoặc `.github/workflows/d1-watch.yml`
**Scope:** M

### T13: Runbook xử lý sự cố

**Description:** `docs/runbook-d1-quota.md`, ngắn, dạng checklist:
1. **Nhận biết:** API trả 503 `maintenance`, hoặc có cảnh báo từ T12.
2. **Không làm nặng thêm:** không chạy truy vấn chẩn đoán trên production; chỉ dùng `insights`.
3. **Quyết định:** chờ reset (0h UTC = 7h VN) hay nâng Workers Paid. Việc nâng gói là của chủ dự án.
4. **Thông báo:** banner tự động (T10). Nếu cần sửa gấp thì deploy, và `UpdateNotice` sẽ nhắc tab đang mở tải lại.
5. **Sau khi reset:**
   - kiểm hàng đợi đã gửi hết: `review_logs` hôm nay tăng, user không báo mất tiến độ;
   - xem `insights` tìm truy vấn gây sự cố, ghi vào plan.

**Acceptance criteria:**
- [ ] User đọc và duyệt.

**Dependencies:** None
**Files:** `docs/runbook-d1-quota.md`
**Scope:** XS
