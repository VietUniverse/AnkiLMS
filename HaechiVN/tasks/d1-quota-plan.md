# Implementation Plan: Phòng ngừa sự cố D1 hết hạn mức đọc

Danh sách việc: `tasks/d1-quota-todo.md`. Plan cũ (onboarding tour) vẫn ở `tasks/plan.md` + `tasks/todo.md`.

## Overview

**Sự cố ngày 08/12/2026.**
- D1 `haechivn-korean-db` dùng gói free, đọc tối đa 5 triệu dòng/ngày. Hạn mức reset lúc 0h UTC (7h VN, 9h KST).
- Tối 08/12 hạn mức hết. Mọi API có D1 trả lỗi khoảng 10 tiếng.
- Đây là lần thứ hai: ngày 30/11 cũng hết hạn mức hai lần, lần đó do truy vấn bảng xếp hạng.

**Hậu quả.**
- `authenticateRequest` nuốt lỗi D1 nên trả 401. Client tưởng user đã đăng xuất và xoá user trên máy.
- Lượt ôn gửi lỗi thì bị bỏ, không gửi lại.
- Không có cảnh báo trước. Chỉ biết khi web đã sập.

**Mục tiêu của plan:**
1. Lượt đọc bình thường dưới 1,5 triệu dòng/ngày (khoảng 30% hạn mức), để còn chỗ cho lượng user tăng.
2. D1 lỗi thì không mất dữ liệu học, và user được báo tự động.
3. Biết trước khi chạm mức: cảnh báo ở 60% và 85%.
4. Có quy trình xử lý (runbook) để không ai làm sự cố nặng thêm.

**Không làm:** chuyển D1 sang database khác; viết lại các trang thống kê.

## Đã làm trong đêm sự cố (đã deploy)

- `authenticateRequest` ném lỗi KV/D1 ra thành 500, không trả null nữa.
- Hàng đợi lượt ôn flashcard trong localStorage:
  - code ở `src/lib/pendingCardStates.ts`;
  - self-check `scripts/check-pending-card-states.mjs`.
- `card-states` POST bỏ qua lượt gửi muộn khi `existing.reps > body.reps`.
- `UpdateNotice` + `version.json` báo cho tab đang mở biết có bản mới.
- `MaintenanceBanner` với mốc giờ cứng. Sẽ thay bằng banner tự động ở Task 10.

## Số liệu gốc (`wrangler d1 insights`, 24h ngày 08/12)

| Truy vấn | Dòng đọc | Số lần chạy | Nguyên nhân |
|---|---|---|---|
| Tổng hợp `study_sessions` (profile, study-session) | 867k | 277 | `study_sessions` không có index `user_id`, nên quét cả bảng |
| Thành viên lớp (`classes.ts:110`) | 668k | 553 | Gọi quá nhiều lần; join `assignment_progress` |
| Đếm lượt ôn hôm nay (`_utils.ts:133`, `checkin.ts:42`) | 778k | 466 | `date(review_time,'+7 hours') = ?` làm index `(user_id, review_time)` vô dụng |
| CTE `session_days` (profile, heatmap) | 436k | 343 | Quét `study_sessions` theo user, không có index |
| Dự báo + tăng trưởng + `SELECT *` `card_states` | 832k | 449 | Đọc hết thẻ của user mỗi lần mở trang, không cache |
| Bảng xếp hạng | 172k | 14 | Đếm `card_states` của mọi user |
| Truy vấn chẩn đoán thủ công | khoảng 531k+ | 10+ | Chạy trên production không giới hạn |

Phần sửa huy hiệu mới thêm một nguồn đọc nữa: `card-states.ts` chạy `COUNT(*) FROM card_states WHERE user_id` mỗi lần thêm thẻ mới. User có 11k thẻ thì mỗi thẻ mới tốn 11k dòng.

## Architecture Decisions

- **Giữ gói free; Workers Paid (5 USD/tháng) là phương án dự phòng.** Nếu sau Phase 1 lượt đọc vẫn trên 40% hạn mức thì đề xuất nâng gói. Việc mua là của user.
- **Sửa ở gốc.**
  - Index đúng cột: thêm index thiếu bằng migration mới, không sửa migration cũ.
  - Lọc theo khoảng thời gian thay vì bọc cột trong hàm `date()`.
  - Không đếm lại toàn bộ dữ liệu trên đường ghi nóng.
- **Cache ở client trước, ở server sau.**
  - Thống kê cá nhân: cache trong localStorage/sessionStorage kèm thời hạn. Không thêm hạ tầng.
  - Dữ liệu chung (bảng xếp hạng): Cache API của Cloudflare (`caches.default`) vài phút. Không ghi KV mỗi lần, vì KV free cũng có hạn mức ghi.
- **Hàng đợi dùng chung một module.** Mở rộng `pendingCardStates.ts` thành hàng đợi tổng quát, mỗi loại request là một kênh. Không thêm thư viện.
- **Bảo trì tự động thay cho mốc giờ cứng.**
  - Server nhận ra lỗi hết hạn mức D1 (mã `7500`, chuỗi "exceeded D1's free tier") và trả `503` kèm `{ maintenance: "d1-quota" }`.
  - Client thấy cờ này thì hiện banner, và tự tắt khi một request sau đó thành công.
- **Cảnh báo bằng Cloudflare GraphQL Analytics API**, theo dõi tổng `rowsRead` trong ngày. Cách chạy định kỳ và kênh nhận cảnh báo ghi ở Open Questions.

## Dependency graph

```
T1 index study_sessions ─┬─> T4 cache thống kê cá nhân
T2 lọc ngày theo khoảng ─┘
T3 bỏ COUNT trên đường ghi
T5 giảm gọi thành viên lớp
T6 cache bảng xếp hạng
      └─> Checkpoint 1 (đo lại insights 24h)
T7 hàng đợi tổng quát ─┬─> T8 hàng đợi study-session (XP/streak)
                       └─> T9 hàng đợi bài tập lớp
T10 503 maintenance + banner tự động (dùng chung nhận diện lỗi với T7)
      └─> Checkpoint 2
T11 script đo lượt đọc ─> T12 cảnh báo định kỳ
T13 runbook (độc lập, làm sớm cũng được)
```

## Task List

### Phase 1: Giảm lượt đọc (ưu tiên cao nhất)
- [ ] T1: Index `study_sessions(user_id, created_at)` (S); `assignment_progress` đã có PK `(assignment_id, user_id)` nên không cần
- [ ] T2: Lọc ngày theo khoảng thay cho `date(review_time,'+7 hours') = ?` (S)
- [ ] T3: Bỏ `COUNT(*) card_states` khi lưu thẻ mới; huy hiệu 1.000 từ xét ở chỗ khác (S)
- [ ] T4: Cache thống kê cá nhân ở client: profile summary, heatmap, forecast, growth (M)
- [ ] T5: Giảm số lần gọi danh sách thành viên lớp (S)
- [ ] T6: Cache bảng xếp hạng bằng Cache API (S)

### Checkpoint 1
- [ ] `wrangler d1 insights --timePeriod 1d` sau 24h: tổng lượt đọc dưới 1,5 triệu dòng; không truy vấn nào trên 300k.
- [ ] Typecheck, lint không thêm lỗi, các self-check qua.

### Phase 2: Không mất dữ liệu khi D1 lỗi
- [ ] T7: Tổng quát hoá hàng đợi `pendingCardStates` thành `pendingRequests` theo kênh (S)
- [ ] T8: Hàng đợi `study-session`: XP, streak và nhiệm vụ ngày tính theo thời điểm học, không phải lúc gửi (M)
- [ ] T9: Hàng đợi ghi nhận ôn bài tập lớp (S)
- [ ] T10: Server trả 503 `maintenance`; banner bảo trì tự động thay mốc giờ cứng (M)

### Checkpoint 2
- [ ] Giả lập D1 lỗi trên `pages-local` (cờ env bắt lỗi): học 5 thẻ, tắt cờ, kiểm D1 local có đủ 5 lượt ôn, 1 phiên học, XP đúng.
- [ ] User vẫn đăng nhập suốt lúc giả lập lỗi; banner tự hiện rồi tự tắt.

### Phase 3: Cảnh báo sớm và quy trình
- [ ] T11: `scripts/d1-usage.mjs` in lượt đọc hôm nay so với hạn mức (S)
- [ ] T12: Chạy T11 định kỳ và gửi cảnh báo ở 60% và 85% (M)
- [ ] T13: Runbook `docs/runbook-d1-quota.md` (XS)

### Checkpoint: Complete
- [ ] 7 ngày liên tiếp lượt đọc dưới 30% hạn mức.
- [ ] Đã thử cảnh báo bằng ngưỡng giả (ví dụ 1%) và nhận được thông báo.
- [ ] Runbook đã được user đọc và duyệt.

## Risks and Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Migration index chạy trên bảng lớn tốn lượt ghi hoặc đọc | Med | `CREATE INDEX` đọc cả bảng một lần. Chạy sau 0h UTC khi hạn mức vừa reset, mỗi index một lần |
| Đổi lọc ngày làm lệch múi giờ (VN +7) | High | Self-check so kết quả cũ và mới trên các mốc 16:59/17:00 UTC; dùng một helper chung |
| Cache client làm số liệu chậm cập nhật | Low | Thời hạn ngắn (2–5 phút); xoá cache khi chính user vừa học (event `haechivn:card-state-saved`) |
| Hàng đợi `study-session` gửi muộn làm sai streak | High | Gửi kèm `occurredAt`; server tính ngày theo `occurredAt` và giới hạn trong 48h |
| Cảnh báo cần token Cloudflare có quyền Analytics | Med | Token riêng, chỉ quyền đọc Analytics; lưu trong secret, không commit |
| Chẩn đoán sự cố lại đốt thêm hạn mức | High | Runbook: xem `insights` trước; chỉ truy vấn theo khoá có `LIMIT`; ưu tiên D1 local |

## Open Questions

- Có nâng Workers Paid (5 USD/tháng) không? Nếu có thì Phase 1 còn quan trọng nhưng không gấp, còn T12 đổi sang theo dõi chi phí.
- Kênh nhận cảnh báo: email (Cloudflare Email Service), Telegram, hay thông báo push tới tài khoản admin?
- Chạy cảnh báo định kỳ bằng gì: một Worker riêng có Cron Trigger (Pages không có cron), hay GitHub Actions schedule?
