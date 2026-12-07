# Implementation Plan: Hướng dẫn cho người mới (onboarding tour)

Plan trước (sửa lỗi logic 2026-12-05) đã xong hết, vẫn còn trong lịch sử git.
Danh sách việc: `tasks/todo.md`.

## Overview
Người mới đăng nhập lần đầu sẽ được dẫn qua từng chức năng đang có trên bản deploy. Mỗi bước tô sáng đúng mục
trên thanh điều hướng kèm một câu giải thích ngắn. Desktop (từ `lg`, 1024px) có sidebar trái nên tour đi dọc
sidebar. Mobile chỉ có BottomNav (Trang chủ, Khám phá, Học tập, Thông báo, Menu) nên tour đi qua các tab dưới,
còn các chức năng nằm trong Menu được gom vào bước cuối chỉ vào nút Menu. Xem lại được bất cứ lúc nào.

## Chức năng có trên bản deploy
Lấy từ `FEATURE_CATALOG` trừ `BETA_FEATURE_KEYS` (`src/lib/featureFlags.ts`), cộng các mục không gắn cờ trong sidebar:

| Mục | Route | Desktop | Mobile |
|---|---|---|---|
| Trang chủ | `/` | sidebar | tab dưới |
| Học tập (Flashcards SRS) | `/flashcards` | sidebar | tab dưới |
| Khám phá bộ thẻ | `/explore` | sidebar | tab dưới |
| Thông báo | `/notifications` | sidebar | tab dưới |
| Lớp học | `/classes` | sidebar | trong Menu |
| TOPIK | `/topik` | sidebar | trong Menu |
| Kiểm tra vốn từ | `/placement-test` | sidebar | trong Menu |
| Từ điển | `/dictionary` | sidebar | trong Menu |
| Bảng xếp hạng | `/leaderboard` | sidebar | trong Menu |
| Blog | `/blog` | sidebar | trong Menu |

Admin có thể tắt chức năng lúc chạy, nên tour lọc bước theo `featureFlags` của `AppProvider`, không chép cứng.

## Architecture Decisions
- **Tự viết, không thêm thư viện** (repo chưa có driver.js/shepherd/floating-ui). Một component `OnboardingTour`:
  lớp phủ tối có lỗ khoét quanh phần tử đích (đọc `getBoundingClientRect`), một thẻ giải thích đặt cạnh phần tử,
  nút Tiếp/Quay lại/Bỏ qua. Phong cách flat (không shadow, không gradient) như phần còn lại của app.
- **Đích của bước là thuộc tính `data-tour="<key>"`** gắn vào mục nav trong `Sidebar.tsx` và `BottomNav.tsx`.
  Không dựa vào class hay thứ tự DOM. Không tìm thấy đích (mục bị tắt, sidebar ẩn) thì bỏ qua bước đó.
- **Danh sách bước là dữ liệu thuần** trong `src/lib/onboardingSteps.ts`: `stepsFor(layout, featureFlags)` trả bước
  cho `"desktop" | "mobile"`. Hàm thuần nên có script self-check bằng `node`, theo mẫu `scripts/check-*.mjs`.
- **Chọn layout bằng `matchMedia("(min-width: 1024px)")`**, khớp breakpoint `lg` của sidebar. Đổi cỡ cửa sổ giữa
  chừng thì dựng lại danh sách bước và giữ tour mở.
- **Lưu "đã xem" ở localStorage theo user id** (`haechivn_tour_done:<userId>`). Không thêm cột DB, không migration,
  không đụng Cloudflare. Hệ quả: đổi máy sẽ thấy lại tour một lần, chấp nhận được.
- **Sidebar thu gọn** (`collapsed`, rộng 16) vẫn có icon nên lỗ khoét vẫn đúng. Thẻ giải thích ghi tên mục vì icon không có chữ.
- **Truy cập**: thẻ là `role="dialog"`, dùng `installModalFocusTrap` có sẵn, Esc = bỏ qua, phím mũi tên chuyển bước,
  `prefers-reduced-motion` thì không chạy hiệu ứng di chuyển lỗ khoét.

## Task List

### Phase 1: Nền
- [x] **Task 1: Dữ liệu bước + self-check** (S)
  - `src/lib/onboardingSteps.ts`: kiểu `TourStep { target, title, body, feature? }`, `stepsFor(layout, flags)`.
    Mobile: 4 tab dưới + 1 bước nút Menu liệt kê tên các chức năng trong Menu đang bật.
  - `scripts/check-onboarding-steps.mjs` kiểm: không bước nào trỏ tới chức năng beta; tắt `classes` thì mất bước
    Lớp học (desktop) và mất chữ "Lớp học" trong bước Menu (mobile); mobile không có bước trỏ vào mục chỉ có ở sidebar.
  - Verify: `node scripts/check-onboarding-steps.mjs` exit 0; `npm run typecheck`.
  - Deps: không.
- [x] **Task 2: Gắn `data-tour` vào nav** (XS)
  - `Sidebar.tsx` (`renderNavItem`, chỉ bản desktop, không gắn vào ô trong drawer mobile) và `BottomNav.tsx`
    (4 tab + nút Menu). Giá trị = feature key, hoặc `home`, `notifications`, `blog`, `menu`.
  - Verify: typecheck; trên localhost `document.querySelectorAll('[data-tour]')` ra đúng số mục ở cả hai cỡ màn.
  - Deps: không.

### Checkpoint 1
- [x] Self-check qua, typecheck qua, giao diện nav không đổi.

### Phase 2: Tour
- [x] **Task 3: Component `OnboardingTour`** (M)
  - `src/components/OnboardingTour.tsx`: lớp phủ khoét lỗ, thẻ giải thích tự đặt bên phải đích (desktop) hoặc phía
    trên đích (mobile, vì đích nằm ở đáy màn), đếm "2/8", Tiếp/Quay lại/Bỏ qua, nút cuối "Bắt đầu học" dẫn tới `/flashcards`.
  - Theo dõi resize/scroll để vẽ lại lỗ khoét; đổi layout thì dựng lại bước.
  - Accept: chạy hết tour ở 1280px và 375px, lỗ khoét trùng mục nav, thẻ không tràn khỏi màn.
  - Verify: typecheck; chụp ảnh ở hai cỡ màn, sáng và tối.
  - Deps: Task 1, 2.
- [x] **Task 4: Tự mở cho người mới + nút xem lại** (S)
  - `AppShell.tsx`: đã đăng nhập, `max(streak, longest_streak) <= 3`, `featureFlagsLoaded`, không đang học (`activeStudySession`), chưa có cờ đã xem thì mở tour.
    Bấm Bỏ qua hoặc xong thì ghi cờ.
  - Nút "Xem hướng dẫn" trong khu tài khoản của sidebar desktop và trong drawer Menu mobile.
  - Accept: tài khoản mới thấy tour đúng một lần; F5 sau khi bỏ qua không hiện lại; nút xem lại mở được tour.
  - Verify: localhost với tài khoản "Local Test" (xoá cờ localStorage để thử lại).
  - Deps: Task 3.

### Checkpoint: Complete
- [ ] Tour desktop và mobile chạy hết, không bước nào trỏ vào chức năng beta.
- [ ] Tắt một chức năng trong admin (local) thì bước của nó biến mất.
- [ ] Bàn phím: Tab kẹt trong thẻ, Esc bỏ qua, mũi tên chuyển bước.
- [ ] Typecheck, lint không thêm lỗi, self-check qua. Commit từng task; deploy khi user nói "deploy".

## Risks and Mitigations
| Risk | Impact | Mitigation |
|------|--------|------------|
| Tour che mất thứ người dùng cần làm ngay (ví dụ đang vào lớp từ link mời) | Med | Không tự mở trên `/classes` khi có mã mời và khi đang học; có nút Bỏ qua ở mọi bước |
| Người dùng cũ cũng chưa có cờ nên thấy tour | Med | Không tự mở khi streak hoặc streak dài nhất > 3 ngày |
| Lỗ khoét lệch khi sidebar co/giãn hoặc trang cuộn | Low | Đo lại khi resize/scroll và khi `collapsed` đổi |
| Bản deploy bật thêm chức năng sau này mà quên thêm bước | Low | Bước lấy theo cờ; self-check báo nếu một mục nav không beta chưa có bước |

## Quyết định đã chốt
- Tour tự mở cho mọi người, **trừ người đã dùng lâu**: `max(streak, longest_streak) > 3` thì không tự mở (vẫn bấm
  "Xem hướng dẫn" được). Hai trường này có sẵn trong `UserProfile` (`src/lib/apiClient.ts`).
- Hướng dẫn bên trong màn Học tập để sau.
