# Deploy: lớp học (điều kiện, mốc hạn, xếp hạng), nhắc ôn buổi sáng

Dành cho dev backend sau khi pull. **Đọc hết file, kiểm từng bước rồi mới chạy lệnh nào có `--remote`.**
Mọi thứ dưới đây mới chạy thử trên D1 local (`--local`); D1 thật chưa được đụng tới.

## 0. Thứ tự bắt buộc

1. Chạy migration trên D1 thật (mục 1). **Phải làm trước khi deploy Pages**: code mới `SELECT`
   các cột `requires_assignment_id`, `due_anchor`, `due_anchor_assignment_id` và bảng
   `push_subscriptions`; deploy code trước thì `/api/classes` và `/api/push` trả 500.
2. Đặt secret VAPID cho Pages (mục 2).
3. Deploy Pages như mọi lần.
4. Deploy Worker nhắc ôn (mục 3).
5. Kiểm sau deploy (mục 4).

## 1. Migration D1 (`frontend/migrations/`)

| File | Làm gì | Ghi chú |
|---|---|---|
| `0031_assignment_requires.sql` | `class_assignments.requires_assignment_id` | Bài chỉ mở khi học viên xong bài này. NULL = mở ngay. |
| `0032_push_subscriptions.sql` | Bảng `push_subscriptions` + index theo `user_id` | Lưu đăng ký Web Push của trình duyệt. |
| `0033_assignment_due_anchor.sql` | `class_assignments.due_anchor`, `due_anchor_assignment_id` | Mốc đếm hạn "trong N ngày". NULL (bài cũ) vẫn chạy đúng, xem mục 5. |

Kiểm trước khi chạy:

```bash
cd frontend
npx wrangler d1 migrations list haechivn-korean-db --remote
```

Danh sách chờ chạy phải đúng là 0031, 0032, 0033 (không có file lạ). Nếu D1 thật đã có cột nào
(ví dụ ai đó chạy tay), `ALTER TABLE ADD COLUMN` sẽ báo `duplicate column`: dừng lại, hỏi, đừng sửa file migration.

Chạy:

```bash
npx wrangler d1 migrations apply haechivn-korean-db --remote
```

Kiểm sau khi chạy:

```bash
npx wrangler d1 execute haechivn-korean-db --remote --command "PRAGMA table_info(class_assignments)"
npx wrangler d1 execute haechivn-korean-db --remote --command "SELECT name FROM sqlite_master WHERE name = 'push_subscriptions'"
```

Cả 3 migration chỉ thêm cột/bảng, không sửa hay xoá dữ liệu. SQLite không gỡ cột dễ dàng, nên không có
bước rollback: cột thừa không ảnh hưởng code cũ.

## 2. Khoá VAPID (Web Push)

Khoá trong `frontend/.dev.vars` **chỉ dùng local**, không đưa lên production. Tạo cặp mới:

```bash
node -e 'const c=require("crypto");const {publicKey,privateKey}=c.generateKeyPairSync("ec",{namedCurve:"prime256v1"});console.log("VAPID_PUBLIC_KEY="+Buffer.from(publicKey.export({format:"der",type:"spki"}).subarray(-65)).toString("base64url"));console.log("VAPID_PRIVATE_KEY="+privateKey.export({format:"jwk"}).d)'
```

Đặt cho Pages (project `haechivn-korean`), cả hai là secret:

```bash
npx wrangler pages secret put VAPID_PUBLIC_KEY --project-name haechivn-korean
npx wrangler pages secret put VAPID_PRIVATE_KEY --project-name haechivn-korean
```

Lưu ý: **đã có người bật nhắc ôn thì không được đổi cặp khoá**, nếu không mọi đăng ký cũ hỏng (trình duyệt
phải đăng ký lại). Thiếu khoá thì `/api/push?key=1` trả 503 và nút "Bật nhắc" báo lỗi, phần còn lại vẫn chạy.

## 3. Worker nhắc ôn `frontend/workers/review-reminder/`

Pages Functions không có cron nên đây là Worker riêng, dùng chung D1. Cron `30 22 * * *` UTC = **5h30 sáng
giờ Việt Nam**. Mỗi sáng gửi push (không có nội dung) cho đăng ký nào hôm nay có thẻ đến hạn; service worker
(`public/sw.js`) nhận push rồi hỏi `/api/push?summary=1` để hiện "Hôm nay có X thẻ cần ôn".

Kiểm `wrangler.json` trong thư mục đó: `database_id` phải trùng D1 thật (đang trùng với `frontend/wrangler.json`).

```bash
cd frontend/workers/review-reminder
npx wrangler secret put VAPID_PUBLIC_KEY     # cùng cặp với Pages
npx wrangler secret put VAPID_PRIVATE_KEY
npx wrangler deploy
```

Giới hạn: gói Workers free chỉ ~50 subrequest mỗi lần chạy (mỗi push là 1). Quá khoảng 40 người bật nhắc
thì cần gói trả phí hoặc chuyển sang Queue (đã ghi `shortcut:` trong `functions/api/_webpush.ts`).

## 4. Kiểm sau deploy

- Tự kiểm logic (không cần mạng, không đụng dữ liệu):
  ```bash
  cd frontend
  node scripts/check-due-anchor.mjs
  node scripts/check-webpush.mjs
  ```
- Giáo viên: mở một lớp → Giao bài tập: form có 3 nhóm Nội dung / Người nhận / Lịch, dòng thời gian
  Giao → Mở → Hạn. Sửa một bài có điều kiện, lưu, mở lại: điều kiện và mốc hạn vẫn còn.
- Học viên: bài có điều kiện chưa xong hiện ổ khoá + "Mở sau khi xong …" ở trang Học tập; mở thẳng bài đó
  qua API trả 423.
- Tab Xếp hạng của lớp: đổi Hôm nay / 7 ngày / Tất cả và Mới / Ôn / Trí nhớ / Hoàn thành không lỗi.
- Bảng Tiến độ của bài: có cột Mới/Ôn hôm nay.
- Nhắc ôn: trên máy thật (Chrome Android hoặc desktop; iPhone phải thêm vào màn hình chính trước) bấm
  "Bật nhắc" ở khối "Ôn tập 7 ngày tới". Muốn thử ngay không chờ 5h30: `wrangler dev --test-scheduled` trong
  thư mục Worker rồi gọi `/__scheduled` (chỉ gửi cho người đã bật nhắc, không đụng dữ liệu khác).

## 5. Hành vi với dữ liệu cũ (không cần backfill)

- Bài cũ `requires_assignment_id = NULL`: mở ngay như trước.
- Bài cũ `due_anchor = NULL`: có điều kiện thì hạn đếm từ lúc xong bài điều kiện, không thì từ lúc học viên
  nhận bài (lúc giao, hoặc ngày vào lớp nếu vào sau). Logic ở `functions/api/_dueDate.ts`.
- Điều kiện mở khoá trước đây chỉ lưu trong localStorage máy giáo viên, **không chuyển lên server được**:
  giáo viên cần đặt lại trong form Sửa bài. Nên báo giáo viên trước khi deploy.

## 6. Đã bật fuzz FSRS (đọc khi pull về)

`src/lib/fsrs45.ts`: `FSRS45_DEFAULTS.enableFuzz = true`, dùng cho cả scheduler mặc định lẫn scheduler theo preset
(trọng số riêng / bộ nhập .apkg). Trước đây `enable_fuzz: false`.

- Hành vi: giống Anki, khoảng ôn ≥ 2,5 ngày bị xê dịch nhẹ (≈ ±15% với 2,5–7 ngày, ±10% với 7–20, ±5% trên 20).
  Khoảng ôn dưới 2,5 ngày và learning steps không đổi.
- Không cần migration, không đổi dữ liệu cũ: ngày đến hạn đã lưu giữ nguyên, chỉ lần chấm tiếp theo mới có fuzz.
- Kết quả vẫn xác định: ts-fsrs lấy seed từ thời điểm chấm + reps + trí nhớ, nên cùng một lần chấm luôn ra cùng
  một ngày. `scripts/check-fsrs-learning-steps.mjs` đã có thêm assert cho việc này.
- **Ảnh hưởng tới plan nâng cấp ts-fsrs** (`2026-11-28-nang-cap-ts-fsrs.md`): script/snapshot so khớp (T6, phụ lục A,
  "56/56 khớp") được viết khi fuzz tắt. Khi làm T4/T6 phải **tắt fuzz trong script so khớp** (truyền
  `enable_fuzz: false` hoặc dùng middleware không Fuzzing) rồi mới so, nếu không số liệu sẽ lệch vài ngày và tưởng là lỗi.
  App production thì giữ fuzz bật.
- Kiểm nhanh: `node scripts/check-fsrs-learning-steps.mjs` phải in dòng `fuzz is deterministic and small`.

## 7. File đã đổi liên quan backend

- `functions/api/classes.ts`: điều kiện, mốc hạn, chặn bài khoá (423), `assignment_today`, `leaderboard`.
- `functions/api/_dueDate.ts` (mới), `functions/api/_webpush.ts` (mới), `functions/api/push.ts` (mới).
- `functions/api/card-states.ts`: `GET ?forecast=7`.
- `functions/api/leaderboard.ts`, `functions/api/profile.ts`: thêm cờ `vip` (admin), không trả `role` ra ngoài.
- `functions/tsconfig.json`, `tsconfig.json`: thêm/loại `workers/` khỏi typecheck tương ứng.
