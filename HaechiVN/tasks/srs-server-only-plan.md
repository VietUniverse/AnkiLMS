# Plan: bỏ bản sao lịch ôn và tiến độ hằng ngày trong localStorage, chỉ lưu trên server

Ngày viết: 09/12/2026. Người đọc: dev backend/frontend HaechiVN.
Trạng thái: **chưa làm**. Mục [DEV QUYẾT ĐỊNH] là chỗ dev chọn.

## 1. Vì sao phải làm

Sự cố 08–09/12/2026:
- Tối 08/12 D1 hết hạn mức đọc. Để không mất lượt ôn, đã thêm hàng đợi lượt ôn trong localStorage (`src/lib/pendingCardStates.ts`). Mọi lượt ôn phải ghi vào hàng đợi trước rồi mới gửi lên server. Server có thêm bộ lọc "lượt cũ" (`reps` thấp hơn bản trên server thì bỏ).
- Sáng 09/12, học viên Thanh Nam (Android WebView, 8.075 thẻ) ôn khoảng 800 thẻ hai lần, tải lại trang là thẻ quay về. Chiều lại mất thêm khoảng 300 lượt.
- Báo cáo chẩn đoán từ máy học viên (R2 `debug-reports/`, gửi qua trang `/chan-doan`) cho thấy:
  - máy và server khớp nhau từng thẻ;
  - lượt mất **không có ở cả máy lẫn server**, tức chỉ nằm trong RAM của tab;
  - bản sao `haechivn_srs_state_<userId>` nặng **4,4 MB**, sát trần khoảng 5 MB của localStorage, và bị ghi đè cả cục sau **mỗi lần chấm thẻ**.
- 15h20 09/12 đã deploy bản tạm (`9929b60`): gửi lượt ôn thẳng lên server, hàng đợi chỉ giữ lượt bị lỗi, bộ lọc "lượt cũ" chỉ áp cho lượt gửi lại (`replay: true`).

Bản tạm đã chặn được việc mất dữ liệu hàng loạt. Nhưng web vẫn giữ hai nguồn sự thật cho lịch ôn: localStorage và D1. Hai nguồn lệch nhau là gốc của các lỗi khó tìm. D1 đã lên Workers Paid (25 tỷ lượt đọc và 50 triệu lượt ghi mỗi tháng), nên không còn lý do tiết kiệm lượt đọc bằng bản sao trên máy.

## 2. Mục tiêu

- **Một nguồn sự thật:** lịch ôn của user đã đăng nhập chỉ nằm trên D1 (`card_states`, `review_logs`). Trên máy chỉ còn bản trong RAM, sống cùng tab.
- **Lưu lỗi thì người học thấy ngay**, không lặng lẽ giữ trên máy rồi mất.
- **Tiến độ hằng ngày dùng chung mọi máy:** số từ mới đã học, số thẻ đã ôn, suất xin thêm và hạn mức mỗi ngày lấy từ server. Học trên điện thoại rồi mở máy tính phải thấy cùng một số.
- **Không làm hỏng chế độ khách** (chưa đăng nhập): khách vẫn lưu trên máy như hiện tại.

**Ngoài phạm vi:** tải theo từng bộ thẻ; API đếm Mới/Ôn cho màn tổng quan; các ghi nhớ nhỏ trong localStorage (`onboarded`, `last_lesson_*`, `push_prompt_*`, `sidebar_width`, `feature_flags`, `user_profile`) vẫn giữ.

## 3. Hiện trạng code

| Chỗ | Đang làm gì |
|---|---|
| `src/components/VocabularySRSModule.tsx:242` | `useLocalState("haechivn_srs_state_<id>")` giữ `cardStateMap`; mỗi `setCardStateMap` ghi lại cả map xuống localStorage (qua `writeLocal` trong `src/lib/localStore.ts`, đầy thì chỉ giữ trong memory) |
| `VocabularySRSModule.tsx:243-258` | Mở trang thì gọi `ApiClient.getCardStates()` (GET `/api/card-states`, toàn bộ thẻ của user), rồi gộp với bản local theo `updatedAt`: local mới hơn thì giữ local |
| `VocabularySRSModule.tsx` (hàm chấm thẻ, khoảng dòng 1161) | `setCardStateMap(...)` rồi `ApiClient.saveCardState(...)`, `.catch(() => {})` nuốt lỗi |
| `src/components/KoreanGamesModule.tsx:44-49` | Đọc thẳng `haechivn_srs_state_<id>` từ localStorage để lấy trạng thái FSRS cho game |
| `src/lib/apiClient.ts` `saveCardState` / `flushPendingCardStates` | Gửi thẳng; lỗi mạng, 5xx, 401, 408 hoặc 429 thì xếp hàng (`replay: true`); `fetchMe` thành công thì gửi lại hàng đợi |
| `src/lib/pendingCardStates.ts` + `scripts/check-pending-card-states.mjs` | Hàng đợi trong localStorage và self-check của nó |
| `functions/api/card-states.ts` POST | Chặn lùi về "new" (regression), chặn lượt cũ chỉ khi `replay === true` |
| `src/lib/dailyLimits.ts` | Hạn mức (`haechivn_daily_limits`) và tiến độ hôm nay (`haechivn_daily_progress`: `newDone`, `reviewDone`, `extraNew`, `extraReview`, `newWordIds`, `reviewedDueCardIds`, `reviewedCardIds`) có **bản làm việc là localStorage**. `recordNewWord`, `recordCard`, `recordReviewedCard`, `addExtraNew`, `addExtraReview`, `saveTodayLimits` ghi localStorage trước |
| `dailyLimits.ts` `startDailySync` / `schedulePush` / `pushNow` | Mở app: GET `/api/preferences` lấy `users.daily_state`, **gộp** với bản trên máy (`mergeProgress`: hợp id, lấy số lớn nhất, suất thêm theo server), rồi đẩy lại. Mỗi lần ghi: debounce 3s, `PATCH /api/preferences` gửi cả `dailyState`. `flushDailySync` gửi ngay khi ẩn tab. `reviewedCardIds` (điểm danh) không đồng bộ. Owner key `haechivn_daily_owner` tránh lẫn tài khoản trên cùng máy |
| `functions/api/preferences.ts` | Đọc và ghi cột `users.daily_state` (JSON) |

## 4. Thiết kế

1. **`cardStateMap` thành state trong RAM** (`useState`) cho user đã đăng nhập.
   - Mở trang: hiện "Đang tải tiến độ…", gọi GET `/api/card-states`, xong mới cho bấm học.
   - Không gộp với bản local nữa.
   - Khách (`guest_`/`local_`, hoặc chưa đăng nhập): giữ `useLocalState` như cũ.
2. **Chấm thẻ:** cập nhật RAM, rồi gọi `saveCardState`.
   - Lỗi thì hiện thông báo rõ trong màn học, ví dụ "Chưa lưu được lượt ôn, kiểm tra mạng rồi thử lại", và không nuốt lỗi.
   - [DEV QUYẾT ĐỊNH] Khi lưu lỗi:
     - **a) Thử lại tự động 2–3 lần trong RAM** (backoff 1s, 3s), hết lượt thì báo lỗi. *Đề xuất chọn a*: không dùng localStorage, vẫn chịu được mạng chập chờn.
     - b) Giữ hàng đợi localStorage hiện tại chỉ cho lượt lỗi (đã có, nhỏ). Đổi lại vẫn còn dữ liệu trên máy.
     - c) Chặn sang thẻ tiếp cho tới khi lưu được. An toàn nhất nhưng khó chịu khi mạng yếu.
3. **Dọn máy cũ:** khi user đã đăng nhập mở app, gọi `localStorage.removeItem("haechivn_srs_state_<id>")` một lần.
   - Trước khi xoá, nếu còn hàng đợi `haechivn_pending_card_states_<id>` thì gửi hết trước (flush), rồi mới xoá.
4. **`KoreanGamesModule`:** lấy trạng thái từ `ApiClient.getCardStates()` (hoặc từ một cache module-level dùng chung trong tab), không đọc localStorage nữa.
5. **Tiến độ hằng ngày (`dailyLimits.ts`)** cho user đã đăng nhập:
   - Giữ hạn mức và tiến độ hôm nay trong RAM (biến module + sự kiện `haechivn:daily-progress-updated` để `useDailyLimits`/`useDailyProgress` render lại), nạp từ `users.daily_state` khi mở app. Không gộp với bản trên máy nữa.
   - Mỗi lần ghi vẫn debounce rồi `PATCH /api/preferences`, giữ `flushDailySync` khi ẩn tab. Lỗi PATCH thì thử lại ở lần ghi sau, vì bản trong RAM luôn là bản đầy đủ của ngày.
   - Khách: giữ localStorage như cũ.
   - Dọn máy cũ: xoá `haechivn_daily_progress`, `haechivn_daily_limits`, `haechivn_daily_owner` sau khi đã đẩy bản trên máy lên server một lần (gộp lần cuối bằng `mergeProgress` hiện có, để không mất số của hôm nay).
   - `reviewedCardIds` (đếm 10 thẻ để điểm danh): server đã tự điểm danh trong POST `card-states` (`autoCheckinIfEligible`). [DEV QUYẾT ĐỊNH] bỏ danh sách này ở client, hoặc đưa vào `daily_state`.
   - [DEV QUYẾT ĐỊNH] Nguồn của số đếm:
     - **a) Giữ `users.daily_state` làm nguồn** (JSON client gửi lên). *Đề xuất chọn a*: thay đổi nhỏ, server không cần sửa.
     - b) Server tự tính `newDone`/`reviewDone` từ `review_logs` hôm nay (index `idx_review_logs_user_review`), `daily_state` chỉ còn hạn mức và suất xin thêm. Đúng tuyệt đối, không lệch được, nhưng phải viết API mới và xử lý "từ mới" theo từ (Review + Typing tính 1).
   - Hai máy học cùng lúc: bản PATCH sau ghi đè bản trước. Với a, giảm rủi ro bằng cách server gộp: hợp `newWordIds`/`reviewedDueCardIds` và lấy max số đếm, giống `mergeProgress`, ngay trong `preferences.ts` trước khi ghi.
6. **Server:** không đổi schema. Giữ chặn regression. Giữ chặn "lượt cũ" chỉ cho `replay`. Nếu chọn 2a thì không còn ai gửi `replay`, và nhánh đó có thể xoá ở task dọn dẹp.

## 5. Task

Mỗi task một commit, deploy chỉ khi chủ dự án đồng ý.

- [ ] **T1: Khách giữ nguyên, user đăng nhập dùng state trong RAM** (S, file `VocabularySRSModule.tsx`)
  - Tách `cardStateMap` theo hai nhánh: khách và đã đăng nhập. Đã đăng nhập thì `useState({})` và nạp từ GET.
  - Thêm cờ `cardStatesReady`. Khi chưa sẵn sàng thì nút Học tiếp và Ôn tập hiện trạng thái đang tải.
  - Accept:
    - đăng nhập: không còn key `haechivn_srs_state_<id>` được ghi;
    - khách: vẫn ghi `haechivn_srs_state_guest`.
- [ ] **T2: Báo lỗi lưu, thử lại trong RAM** (S, file `apiClient.ts`, `VocabularySRSModule.tsx`)
  - Theo lựa chọn ở mục 4.2.
  - Accept: tắt mạng (DevTools offline), chấm thẻ thì thấy thông báo lỗi; bật mạng lại thì lượt sau lưu được.
- [ ] **T3: Dọn localStorage cũ** (XS, file `AppProvider.tsx` hoặc `apiClient.fetchMe`)
  - Gửi hết hàng đợi cũ trước, xong mới `removeItem` key `srs_state`.
  - Accept: sau khi mở app, `localStorage` không còn `haechivn_srs_state_<id>`.
- [ ] **T4: Game dùng dữ liệu server** (S, file `KoreanGamesModule.tsx`)
  - Accept: game vẫn ưu tiên từ đến hạn như trước, khi đăng nhập.
- [ ] **T5: Tiến độ hằng ngày nằm trong RAM, nguồn là server** (S–M, file `dailyLimits.ts`, `functions/api/preferences.ts`)
  - Theo mục 4.5. Server gộp `daily_state` thay vì ghi đè.
  - Accept:
    - đăng nhập: không còn ghi `haechivn_daily_progress`/`haechivn_daily_limits`;
    - học 3 từ mới trên máy A, mở máy B thấy "3 từ mới hôm nay";
    - đổi hạn mức trên máy B thì máy A tải lại thấy đúng.
- [ ] **T6: Dọn tiến độ cũ trên máy** (XS, file `dailyLimits.ts`)
  - Đẩy bản trên máy lên server (gộp lần cuối), thành công mới xoá 3 key `haechivn_daily_*`.
  - Accept: sau khi mở app không còn 3 key đó; số "từ mới hôm nay" không bị reset về 0.
- [ ] **T7: Dọn dẹp** (XS)
  - Nếu chọn 2a: xoá `pendingCardStates.ts`, `scripts/check-pending-card-states.mjs`, nhánh `replay` ở server.
  - Xoá trang `/chan-doan`, `functions/api/debug-report.ts`, và báo cáo trong R2 `debug-reports/` khi đã xong điều tra.

## 6. Cách test

- **Máy nhiều thẻ:** trên localhost (`wrangler pages dev` + D1 local), seed khoảng 8.000 `card_states` cho một user.
  - Mở `/flashcards`, ôn 10 thẻ, tải lại trang. Cả 10 thẻ không còn đến hạn.
  - Kiểm `review_logs` có đủ 10 dòng.
- **Mất mạng:** DevTools Offline, chấm thẻ, phải thấy thông báo lỗi. Online lại, chấm tiếp thì lưu được.
- **Hai tab hoặc hai máy:** ôn ở tab A, tải lại tab B thì thấy đúng trạng thái mới.
- **Khách:** chưa đăng nhập, ôn thử 5 thẻ, tải lại. Tiến độ vẫn còn (localStorage).
- **Tiến độ hằng ngày:** học 2 từ mới ở tab A, mở tab ẩn danh đăng nhập cùng tài khoản, ô "Từ mới mỗi ngày" phải hiện 2. Xin học thêm 5 từ ở tab B, tải lại tab A thấy hạn mức +5. Hết ngày (đổi giờ máy qua 0h giờ VN) thì số đếm về 0.
- **Sau deploy:** nhờ một user nhiều thẻ (ví dụ Thanh Nam) ôn 10 thẻ. Tra server theo email:

  ```sql
  SELECT COUNT(*) FROM review_logs
  WHERE user_id = (SELECT id FROM users WHERE email = ? LIMIT 1)
    AND review_time >= ?;
  ```

  Truy vấn dùng index `idx_review_logs_user_review`.

## 7. Chi phí D1

- Mỗi lần mở trang học: đọc toàn bộ `card_states` của user. User nhiều thẻ khoảng 8.000 dòng.
- Ước tính 100 user × 10 lần mở/ngày × 8.000 dòng ≈ 240 triệu dòng/tháng, chưa tới 1% của 25 tỷ.
- Nếu user tăng lên hàng nghìn: làm API đếm Mới/Ôn theo bộ, và tải trạng thái theo bộ khi bấm vào (ngoài phạm vi plan này).

## 8. Rủi ro

| Rủi ro | Ảnh hưởng | Giảm thiểu |
|---|---|---|
| Mạng yếu thì mở trang học chậm (chờ GET khoảng 1–2 MB JSON) | Trung bình | Hiện "Đang tải tiến độ…"; sau này có thể nén hoặc bỏ cột thừa trong GET |
| Lượt ôn lỗi khi mất mạng hẳn | Thấp | Thử lại + báo rõ (mục 4.2), người học biết để ôn lại |
| Xoá `srs_state` trước khi hàng đợi cũ gửi xong | Cao nếu sai thứ tự | T3 bắt buộc gửi hàng đợi trước, chỉ xoá khi gửi thành công |
| Game hoặc trang khác còn đọc key cũ | Thấp | `grep -rn "srs_state\|daily_progress\|daily_limits" src` sau T4 và T6 phải chỉ còn nhánh khách |
| Hai máy học cùng lúc ghi đè `daily_state` của nhau | Thấp | Server gộp trước khi ghi (mục 4.5) |
| Mở app mất mạng thì không biết đã học bao nhiêu từ mới hôm nay | Thấp | Chưa nạp được thì tạm dùng hạn mức mặc định và báo "Chưa tải được tiến độ hôm nay"; không cho chấm thẻ khi chưa nạp lịch ôn (T1) nên không lệch |

## 9. Ghi nhận quyết định

| Ngày | Quyết định | Ai |
|---|---|---|
| 09/12/2026 | Bỏ bản sao lịch ôn trong localStorage cho user đăng nhập; giữ tải toàn bộ một lần khi mở trang | Chủ dự án |
| 09/12/2026 | Đưa luôn tiến độ và hạn mức hằng ngày (`daily_progress`, `daily_limits`) về server làm nguồn | Chủ dự án |
