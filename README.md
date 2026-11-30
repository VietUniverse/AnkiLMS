# HaechiVN — Korean LMS

Nền tảng học tiếng Hàn cho người Việt: lộ trình bài học, luyện thi TOPIK, chính tả, shadowing, ôn tập từ vựng theo FSRS kiểu Anki, cùng công cụ lớp học cho giáo viên và học viên.

**Website:** [haechivn.com](https://haechivn.com)

## Cấu trúc repo

- [`HaechiVN/frontend`](HaechiVN/frontend) — ứng dụng Next.js (static export), nội dung bài học, media tĩnh và Cloudflare Pages Functions cho API.
- [`HaechiVN/frontend/migrations`](HaechiVN/frontend/migrations) — migration cơ sở dữ liệu D1.
- [`HaechiVN/frontend/scripts`](HaechiVN/frontend/scripts) — script build/kiểm tra nội dung và tiến độ ôn tập.
- [`HaechiVN/frontend/workers`](HaechiVN/frontend/workers) — worker nhắc ôn tập.
- [`HaechiVN/docs`](HaechiVN/docs) — tài liệu kỹ thuật và kế hoạch phát triển.
- [`HaechiVN/frontend/DEPLOYMENT.md`](HaechiVN/frontend/DEPLOYMENT.md) — hướng dẫn Cloudflare Pages, D1, KV và quy trình phát hành.

## Yêu cầu

- Node.js 20.9 trở lên
- Tài khoản Cloudflare (chỉ cần khi deploy hoặc chạy API thật)

## Chạy local

```powershell
cd HaechiVN/frontend
npm ci
npm run dev
```

Mở `http://localhost:3000`.

Muốn chạy cả Pages Functions (API, đăng nhập, D1 local):

```powershell
npm run build
npm run dev:api
```

## Kiểm tra trước khi phát hành

```powershell
npm run typecheck
npm run lint
npm run build
```

`npm run build` tạo static export trong `HaechiVN/frontend/out` và chuẩn bị route cho Cloudflare Pages.

## Triển khai

Production chạy trên **Cloudflare Pages** với Pages Functions, D1, KV và R2. Cấu hình binding nằm trong [`wrangler.json`](HaechiVN/frontend/wrangler.json).

```powershell
cd HaechiVN/frontend
npm run build
npx wrangler pages deploy out --project-name haechivn-korean --branch main
```

Áp migration D1:

```powershell
npx wrangler d1 migrations apply haechivn-korean-db --remote
```

Trước khi migration production, nên xuất backup D1:

```powershell
npx wrangler d1 export haechivn-korean-db --remote --output backup.sql
```

Đọc [DEPLOYMENT.md](HaechiVN/frontend/DEPLOYMENT.md) trước khi thay đổi cấu hình production, binding hoặc migration.

## Bảo mật và dữ liệu

- Không commit credentials, dữ liệu học viên, file backup, media tải về hoặc state `.wrangler`.
- Production secrets đặt trong Cloudflare encrypted secrets hoặc file env local đã được ignore.
- Không commit thư mục build (`out/`, `.next/`), `node_modules/` hoặc file `.apkg`, `.sqlite`, `.db`.

## Đóng góp

Xem [CONTRIBUTING.md](CONTRIBUTING.md) để biết quy ước thay đổi, kiểm tra và ghi chú review.
