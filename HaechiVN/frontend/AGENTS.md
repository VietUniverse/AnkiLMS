<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Cách viết code (theo karpathy-guidelines)

Đầy đủ: skill `karpathy-guidelines` (`~/.claude/skills/karpathy-guidelines/SKILL.md`). Tóm tắt bắt buộc:

1. **Nghĩ trước khi code**: nói rõ giả định; đề bài có nhiều cách hiểu thì nêu ra, không tự chọn im lặng; chưa rõ thì dừng và hỏi.
2. **Đơn giản trước**: code tối thiểu giải quyết đúng đề bài. Không thêm tính năng, abstraction, tuỳ chọn không ai yêu cầu.
3. **Sửa đúng chỗ**: chỉ đụng dòng cần đổi; không "tiện tay" sửa format, comment, refactor code bên cạnh; giữ style sẵn có.
   Chỉ dọn import/biến do chính thay đổi của mình làm thừa; code chết có sẵn thì báo, không xoá.
4. **Làm theo mục tiêu kiểm được**: đổi việc thành tiêu chí kiểm (sửa lỗi = có test/script tái hiện rồi cho qua),
   chạy `npm run typecheck` và script kiểm liên quan trong `scripts/` trước khi báo xong.

## Dữ liệu production (D1, R2) và deploy

Đọc skill `haechivn-cloudflare` (`~/.claude/skills/haechivn-cloudflare/SKILL.md`) trước khi đụng D1 `haechivn-korean-db`,
R2 `ankivn-media` hay deploy. Tóm tắt: D1 chỉ query theo khoá kèm `LIMIT`; không ghi production, không deploy khi user
chưa bảo; R2 tải lên key mới rồi trỏ sang, không ghi đè file đang dùng.
## Blog

Viết, sửa, dịch, đăng bài blog: đọc skill `haechivn-blog` (`~/.claude/skills/haechivn-blog/SKILL.md`). Deploy có bài mới thì
sau khi `version.json` khớp, chạy `node scripts/indexnow-submit.mjs --only=/blog --send` một lần và ghi kết quả vào changelog.
