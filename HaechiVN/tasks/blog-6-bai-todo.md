# Todo: 6 bài blog (xem blog-6-bai-plan.md)

Mọi bài theo skill `haechivn-blog`. Kiểm chung cho từng bài:
- `npx tsc --noEmit -p .` trong `frontend` sạch.
- Mở `http://localhost:3000/blog/<slug>`: 1 H1, canonical, ld+json có BlogPosting + FAQPage, bảng hiện đúng.
- Description 120–160 ký tự; đoạn đầu 40–60 từ trả lời thẳng tiêu đề; có `faq` (≥4 câu) và `sources`.
- Commit riêng, ghi vào changelog ngày.

## Task 1: TOPIK 1 là gì (S)
- [x] Tra topik.go.kr: số câu, thời gian, điểm tối đa, mốc cấp 1 và 2, hình thức PBT/IBT.
- [x] Viết bài `topik-1-la-gi`: cấu trúc, thang điểm, cần bao nhiêu từ, lộ trình ôn, khác TOPIK II (nhắc bài cũ).
- [x] Kiểm chung, commit.

## Task 2: Đề thi TOPIK 1 có đáp án (S)
- [x] Đối chiếu kỳ đề TOPIK I có sẵn trên `/topik/archive` (danh sách kỳ, có đáp án hay không).
- [x] Viết bài `de-thi-topik-1-co-dap-an`: dạng câu hỏi từng phần, cách luyện đề, bảng các kỳ có trên HaechiVN.
- [x] Không chép đề; kiểm chung, commit.

## Checkpoint A (sau Task 1–2)
- [ ] `npm run build` sinh đủ hai trang mới.
- [ ] User xem hai bài trên localhost.

## Task 3: Học tiếng Hàn cho người mới bắt đầu (S)
- [ ] Lộ trình 30 ngày: bảng chữ cái, phát âm, 500 từ đầu, ngữ pháp sơ cấp; nhắc các bài cũ liên quan.
- [ ] Kiểm chung, commit.

## Task 4: App học tiếng Hàn (S)
- [ ] Trả lời câu hỏi mở về cách nêu HaechiVN.
- [ ] Tra trang chính thức 5–6 app (giá, nền tảng, điểm mạnh), ghi ngày tra.
- [ ] Bảng so sánh, mỗi app dùng cho ai; kiểm chung, commit.

## Task 5: Ngữ pháp tiếng Hàn sơ cấp (S)
- [ ] 20–30 cấu trúc sơ cấp hay gặp, mỗi cấu trúc một ví dụ, tra nghĩa ví dụ bằng từ điển.
- [ ] Nhắc bài tiểu từ, kính ngữ, lượng từ đã có; kiểm chung, commit.

## Checkpoint B (sau Task 3–5)
- [ ] Build sạch, 5 trang mới có trong sitemap local.

## Task 6: Chi phí du học Hàn Quốc (S)
- [ ] Trả lời câu hỏi mở về khung so sánh.
- [ ] Tra học phí, ký túc, bảo hiểm (NHIS), chứng minh tài chính từ nguồn chính thức.
- [ ] Bảng tổng chi phí năm đầu; nhắc bài học phí, chi phí sinh hoạt, chứng minh tài chính; kiểm chung, commit.

## Task 7: Bản tiếng Anh cho 7 bài (M)
- [ ] `node scripts/dump-blog-json.mjs <7 slug>`, dịch, `node scripts/build-blog-en.mjs`.
- [ ] Kiểm `/en/blog/<slug>` và hreflang hai chiều; commit.

## Checkpoint cuối
- [ ] `npm run build` sạch; changelog đủ.
- [ ] Chờ user bảo deploy; sau deploy chạy `indexnow-submit.mjs --only=/blog --send`.
