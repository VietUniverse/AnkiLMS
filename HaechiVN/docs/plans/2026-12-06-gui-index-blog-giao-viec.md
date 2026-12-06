# Giao việc: gửi index blog cho các công cụ tìm kiếm

Ngày viết: 06/12/2026. **Chỉ làm đúng đề bài này**, không đụng các đợt việc khác.

## Bối cảnh

- Blog `/blog` (19 bài, dữ liệu ở `frontend/src/data/blogPosts.ts`) sẽ lên production trong ngày. Sitemap (`frontend/src/app/sitemap.ts`)
  và `/llms.txt` tự sinh link các bài từ `BLOG_POSTS`.
- Đã có sẵn **key IndexNow**: file `frontend/public/<key>.txt` (commit `ebfe992`), nội dung file chính là key, đang trả 200 trên
  `https://haechivn.com/<key>.txt`. Không tạo key mới.
- Trước khi đọc code, tra bản đồ graphify (`graphify query "sitemap" --budget 800`), rồi chỉ đọc đúng đoạn cần.

## Điều kiện bắt đầu (bắt buộc kiểm trước)

Chỉ làm tiếp khi **cả ba** lệnh dưới đều đúng; nếu sai thì dừng, ghi `"status":"blocked"` và lý do vào báo cáo:

```bash
curl -s -o /dev/null -w '%{http_code}\n' https://haechivn.com/blog                         # phải 200
curl -s -o /dev/null -w '%{http_code}\n' https://haechivn.com/blog/lich-thi-topik-2027     # phải 200
curl -s https://haechivn.com/sitemap.xml | grep -c '/blog/'                                # phải >= 19
```

## Việc 1: script IndexNow (Bing, Yandex, Seznam, Naver…)

File mới: `frontend/scripts/indexnow-submit.mjs` (Node thuần, không thêm dependency).

- Đọc sitemap **trên web thật** (`https://haechivn.com/sitemap.xml`), lấy toàn bộ `<loc>`. Tham số `--only=/blog` để lọc theo tiền tố.
- Tìm key: file `.txt` trong `frontend/public/` có tên (bỏ đuôi) trùng với nội dung. Không in key ra log.
- Mặc định **chạy thử** (`--dry-run`): chỉ in số URL và 5 URL đầu. Chỉ gửi thật khi có `--send`.
- Gửi một lần POST tới `https://api.indexnow.org/indexnow`, body JSON:
  `{"host":"haechivn.com","key":"<key>","keyLocation":"https://haechivn.com/<key>.txt","urlList":[...]}`, header
  `Content-Type: application/json; charset=utf-8`.
- In mã HTTP và ý nghĩa: 200/202 = nhận; 400 = sai định dạng; 403 = key không hợp lệ; 422 = URL không thuộc host; 429 = gửi quá nhiều.
  Mã khác 200/202 thì thoát với exit code 1.

Kiểm tra:

```bash
cd frontend
node scripts/indexnow-submit.mjs --only=/blog            # dry-run, phải in 20 URL (/blog + 19 bài)
node scripts/indexnow-submit.mjs --only=/blog --send     # gửi thật ĐÚNG MỘT LẦN, phải ra 200 hoặc 202
```

Commit: `git add frontend/scripts/indexnow-submit.mjs` rồi commit `feat(seo): script gửi IndexNow từ sitemap`, push.

## Việc 2: Google Search Console (dùng `bsk` trên Brave của user)

Dùng skill `browser-skill` (`bsk`), mở trong Agent Window của Brave (user đã đăng nhập Google). Nếu chưa đăng nhập hoặc property
`haechivn.com` chưa được xác minh: **dừng, ghi vào `unsure`**, không tự đăng nhập, không tự xác minh.

1. Vào Search Console, property `haechivn.com` (hoặc `sc-domain:haechivn.com`).
2. Mục **Sitemaps**: gửi lại `https://haechivn.com/sitemap.xml`, chụp màn hình trạng thái.
3. Mục **Kiểm tra URL**: lần lượt dán từng URL dưới đây, bấm **Yêu cầu lập chỉ mục**. Google giới hạn số yêu cầu mỗi ngày; hết hạn mức
   thì dừng, ghi những URL còn lại vào báo cáo để làm hôm sau.
   1. https://haechivn.com/blog
   2. https://haechivn.com/blog/lich-thi-topik-2027
   3. https://haechivn.com/blog/tong-hop-de-thi-topik-cac-ky
   4. https://haechivn.com/blog/topik-3-mien-thi-ngoai-ngu-tot-nghiep-thpt
   5. https://haechivn.com/blog/topik-la-gi
   6. https://haechivn.com/blog/hoc-bong-gks-la-gi
   7. https://haechivn.com/blog/lich-thi-topik-2026
   8. https://haechivn.com/blog/de-thi-tieng-han-thpt
   9. https://haechivn.com/blog/ska-la-gi
   10. https://haechivn.com/blog/cach-viet-topik-cau-53-54
4. `bsk close` khi xong (kể cả khi lỗi).

## Việc 3: Bing Webmaster Tools (kiểm, không bắt buộc gửi lại)

Mở Bing Webmaster bằng `bsk`, site `haechivn.com`: xem mục Sitemaps đã có `sitemap.xml` chưa (chưa có thì gửi), và mục IndexNow có
ghi nhận lần gửi ở Việc 1 không. Chụp màn hình. Chưa đăng nhập thì dừng, ghi vào `unsure`.

## Luật cấm

- Không sửa nội dung bài, giao diện, sitemap; không deploy; không chạy `wrangler`.
- Không viết lại cả file, không heredoc để tạo file, không xoá hay nới phép kiểm.
- Chỉ `git add` file mình tạo; không commit "debug"; mỗi việc một commit, push sau mỗi commit.
- IndexNow `--send` **chỉ một lần** cho đợt này. Không gửi lặp khi lỗi: đọc mã lỗi, ghi báo cáo, dừng.
- Trong Search Console và Bing: không đổi cài đặt, không thêm/xoá người dùng, không xoá URL, không đổi property.
- Không in, chép hay lưu key IndexNow, cookie, mật khẩu vào log, báo cáo hay commit message.

## Báo cáo

Ghi `docs/plans/2026-12-06-gui-index-blog-bao-cao.json` theo khuôn:

```json
{"status":"done|blocked","commits":[],"files_changed":[],"tests":{"command":"","exit":0,"log":""},"screenshots":[],"unsure":[]}
```

`tests.log` ghi mã HTTP của lần gửi IndexNow và danh sách URL đã "Yêu cầu lập chỉ mục" trên Google (URL nào bị giới hạn thì ghi riêng).
