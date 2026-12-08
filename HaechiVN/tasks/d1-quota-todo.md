# Todo: Giảm tải D1 và phòng ngừa sự cố hết hạn mức

Plan và các điểm quyết định nằm ở `tasks/d1-quota-plan.md`. Dev backend quyết định ở các mục đánh dấu **[DEV QUYẾT ĐỊNH]** trong plan và ghi lại vào "Nhật ký quyết định".

**Luật chung:**
- Mỗi task là một commit. Chỉ `git add` những file đã sửa. Deploy khi chủ dự án đồng ý.
- Thử trên D1 local / `pages-local` (port 8788). Không chạy truy vấn nặng trên production.
- Trước khi truy vấn production, xem: `npx wrangler d1 insights haechivn-korean-db --timePeriod 1d --sort-by reads --json`.
- Verify chung cho mọi task (chạy trong `frontend`):
  - `npx tsc --noEmit -p . && npx tsc --noEmit -p functions`;
  - lint không thêm lỗi so với trước task;
  - các self-check hiện có vẫn qua: `node scripts/check-pending-card-states.mjs`, `node scripts/check-study-queue.mjs`.

---

## Phase 1: Giảm lượt đọc

### T1: Index `study_sessions(user_id, created_at)` (XS)

- [ ] Kiểm `SELECT MAX(rowid) FROM study_sessions` trên production (đọc 1 dòng) và ghi vào plan. Nếu hơn khoảng 80k dòng thì báo dev trước khi chạy.
- [ ] Tạo `frontend/migrations/0041_study_sessions_user_index.sql`.
- [ ] Local: `npx wrangler d1 migrations apply haechivn-korean-db --local`.
- [ ] `EXPLAIN QUERY PLAN` các truy vấn `study_sessions WHERE user_id` trong `profile.ts`, `study-session.ts`, `heatmap.ts`, `admin/users.ts` đều dùng index mới.
- [ ] Remote: chỉ chạy sau 0h UTC, khi đã được đồng ý.

**Deps:** không có.

### T2: Trang admin danh sách tài khoản (S)

- [ ] Làm theo phương án dev chọn (plan mục 5 T2; đề xuất b + a).
- [ ] Trang `/admin` vẫn tìm và sửa được tài khoản; thông tin chi tiết một user vẫn xem được.
- [ ] `EXPLAIN QUERY PLAN` không còn quét toàn bảng `study_sessions` cho mỗi user.

**Deps:** nên làm sau T1. **Files:** `functions/api/admin/users.ts`, `src/app/admin/page.tsx` nếu đổi cột.

### T3: Bỏ `COUNT` trên đường lưu thẻ (S)

- [ ] `card-states.ts` POST không còn `COUNT(*) FROM card_states`.
- [ ] Huy hiệu `vocab_1000` xét ở chỗ dev chọn (đề xuất `autoCheckinIfEligible`, mỗi ngày 1 lần).
- [ ] Local: seed 1.000 thẻ, thêm thẻ thứ 1.001. Chỉ có đúng 1 thông báo; làm lại thì không thêm.

**Deps:** không có. **Files:** `functions/api/card-states.ts`, `functions/api/_utils.ts` hoặc `achievements.ts`.

### T4: `/api/classes` không nạp thành viên khi không cần (S–M)

- [ ] Liệt kê mọi nơi dùng `classes[].members` và ghi vào commit message.
- [ ] Làm theo phương án dev chọn (đề xuất `?members=0` cho `/flashcards`).
- [ ] Mở `/flashcards` thì không chạy truy vấn thành viên; xem log `pages-local` hoặc đếm số truy vấn.
- [ ] Trang lớp, duyệt học viên trong Thông báo, và bảng điều khiển giáo viên vẫn đúng với tài khoản giáo viên.

**Deps:** không có. **Files:** `functions/api/classes.ts`, `src/lib/apiClient.ts`, `src/components/VocabularySRSModule.tsx`.

### T5: Cache bảng xếp hạng (S)

- [ ] `caches.default` với thời hạn dev chọn (đề xuất 10 phút); thêm header `x-cache: hit|miss`.
- [ ] Không cache dữ liệu riêng của người xem.
- [ ] `curl -I` 2 lần trên `pages-local`: lần 2 là `hit`.

**Deps:** không có. **Files:** `functions/api/leaderboard.ts`.

### T6: Cache thống kê cá nhân ở client (M)

- [ ] Helper `cachedJson` trong `apiClient.ts`, khoá có `userId`.
- [ ] Áp cho `getStudyProfileSummary`, `getHeatmapData`, `getReviewForecast`, `getVocabGrowthData`. Áp cho `getCardStates` theo quyết định của dev.
- [ ] Xoá cache khi `haechivn:card-state-saved`, khi lưu phiên học, khi đăng xuất.
- [ ] Network: mở trang chủ, `/flashcards`, rồi trang chủ trong 5 phút thì mỗi API chỉ gọi 1 lần.
- [ ] Học 1 thẻ thì số liệu trang chủ cập nhật ngay.
- [ ] Đăng xuất rồi đăng nhập tài khoản khác thì không thấy số của tài khoản trước.

**Deps:** không có. **Files:** `src/lib/apiClient.ts`, có thể thêm `src/contexts/AppProvider.tsx`.

### T7: Lọc ngày theo khoảng (M, rủi ro cao)

- [ ] Kiểm định dạng thời gian trên production bằng truy vấn theo khoá có `LIMIT`: 5 dòng mới nhất và 5 dòng cũ nhất của 1 user, trên `review_logs.review_time` và `study_sessions.created_at`. Ghi kết quả vào plan.
- [ ] Làm theo phương án dev chọn (đề xuất c: thêm chặn dưới `review_time >= ?`, giữ nguyên `date(...) = ?`).
- [ ] Self-check `scripts/check-vn-day-range.mjs`: các mốc 16:59:59Z, 17:00:00Z, và cả hai định dạng thời gian.
- [ ] Kết quả `autoCheckinIfEligible` và `checkin.ts` giống hệt cách cũ trên D1 local (so từng ngày).
- [ ] Deploy riêng, theo dõi 1 ngày: không có user báo sai điểm danh hoặc streak.

**Deps:** không có, nhưng làm cuối Phase 1. **Files:** `functions/api/_utils.ts`, `functions/api/checkin.ts`, `scripts/check-vn-day-range.mjs`; thêm `profile.ts`, `heatmap.ts` nếu mở rộng.

### Checkpoint 1

- [ ] `insights` sau 24h và sau 7 ngày, ghi vào plan mục 2.
- [ ] Mục tiêu: dưới 1,5 triệu dòng/ngày; mỗi truy vấn dưới 300k/ngày.
- [ ] Chưa đạt thì dev chọn: bảng tổng hợp (plan 4.1 c) hay nâng Workers Paid.

---

## Phase 2: Không mất dữ liệu khi D1 lỗi

### T8: Hàng đợi tổng quát theo kênh (S)

- [ ] `pendingCardStates.ts` thành `pendingRequests.ts`; `card-states` là một kênh; đọc chuyển dữ liệu từ khoá cũ.
- [ ] Self-check thêm 2 ca: nhiều kênh, và chuyển từ khoá cũ.

### T9: Kênh phiên học: XP, streak, nhiệm vụ ngày (M)

- [ ] Gửi kèm `occurredAt` và `clientId`; server áp giới hạn thời gian và chống trùng theo quyết định của dev.
- [ ] Phiên học gửi lại muộn vẫn tính đúng ngày; gửi 2 lần không cộng XP 2 lần.

**Deps:** T8.

### T10: Kênh ôn bài tập lớp (S)

- [ ] Ôn bài tập lúc D1 lỗi: sau khi D1 chạy lại, tiến độ đúng, không đếm trùng.

**Deps:** T8.

### T11: 503 maintenance và banner tự động (M)

- [ ] `isD1QuotaError` (mã 7500 / "exceeded D1's free tier"); `_middleware.ts` trả `503 { maintenance: "d1-quota" }` kèm `Retry-After`.
- [ ] Client bật banner khi gặp 503 này và tắt khi có request thành công. Xoá hằng `UNTIL` trong `MaintenanceBanner.tsx`.
- [ ] Hàng đợi coi 503 là lỗi tạm.
- [ ] Cờ env `SIMULATE_D1_QUOTA=1` trên `pages-local`: banner hiện; tắt cờ thì banner tự tắt.

**Deps:** T8.

### Checkpoint 2

- [ ] Giả lập lỗi: học 5 thẻ và 1 bài tập lớp, rồi tắt giả lập. D1 local đủ 5 `review_logs`, 1 `study_sessions`, XP đúng, tiến độ bài tập đúng.
- [ ] Suốt lúc giả lập, user vẫn đăng nhập.

---

## Phase 3: Cảnh báo sớm và quy trình

### T12: `scripts/d1-usage.mjs` (S)

- [ ] Tổng `rowsRead` hôm nay qua GraphQL Analytics, % của 5 triệu, top 5 truy vấn. Token đọc từ `CF_ANALYTICS_TOKEN`, không in ra.
- [ ] Số liệu khớp `insights` (sai khác dưới 5%).

### T13: Cảnh báo định kỳ (M)

- [ ] Chạy mỗi giờ (cách chạy theo quyết định của dev); cảnh báo ở 60% và 85%, mỗi mức tối đa 1 lần/ngày, kèm 3 truy vấn nặng nhất.
- [ ] Thử với ngưỡng giả 1% và nhận được cảnh báo.

**Deps:** T12.

### T14: Runbook `docs/runbook-d1-quota.md` (XS)

- [ ] Checklist gồm: nhận biết, không làm nặng thêm, quyết định chờ reset hay nâng gói, thông báo cho user, kiểm sau reset.
- [ ] Chủ dự án đọc và duyệt.
