# Kế hoạch: viết 6 bài blog từ nghiên cứu từ khoá 10/12/2026

## Tổng quan
Viết 6 bài nhắm các từ khoá còn trống trong báo cáo Keyword Research (Keyword Planner, VN), nhằm tăng lượt đọc blog
từ tìm kiếm. Mỗi bài là một object trong `frontend/src/data/blogPosts.ts`, theo skill `haechivn-blog`.
Bài đã xong trước kế hoạch này: `bang-chu-cai-tieng-han` (commit 0c36d16).

## Quyết định
- Mỗi bài một commit, chỉ `git add` `blogPosts.ts` và changelog ngày. Không deploy cho tới khi user bảo.
- Thứ tự theo lượt tìm, nhưng cặp TOPIK 1 viết trước vì hai bài dẫn qua lại.
- Số liệu kỳ thi, chi phí, học phí phải có nguồn chính thức (topik.go.kr, studyinkorea.go.kr, trang trường); tra web
  trước khi viết, ghi ngày tra trong tên nguồn. Không có nguồn thì không đưa số.
- Bài so sánh app: chỉ nêu điều kiểm được (giá, nền tảng, tính năng) từ trang chính thức của app, không chê.
- Bản tiếng Anh làm một lượt cuối cho cả 7 bài (gồm bài bảng chữ cái) bằng `dump-blog-json` + `build-blog-en`.
- Liên kết nội bộ: renderer hiện không hỗ trợ link trong đoạn văn, nên dẫn bài khác bằng `cta` và nhắc tên bài trong
  câu chữ. Nếu cần link thật thì làm việc riêng.

## Các bài

| # | Slug dự kiến | Từ khoá chính | Lượt/tháng | Danh mục | CTA |
|---|---|---|---|---|---|
| 1 | `topik-1-la-gi` | topik 1 | 10k–100k | ky-thi | /topik |
| 2 | `de-thi-topik-1-co-dap-an` | đề thi topik 1 | 1k–10k | ky-thi | /topik/archive |
| 3 | `hoc-tieng-han-cho-nguoi-moi-bat-dau` | học tiếng hàn cho người mới bắt đầu | 1k–10k | meo-hoc | /placement-test |
| 4 | `app-hoc-tieng-han` | app học tiếng hàn | 1k–10k | meo-hoc | /flashcards |
| 5 | `ngu-phap-tieng-han-so-cap` | ngữ pháp tiếng hàn | 100–1k | meo-hoc | /explore |
| 6 | `chi-phi-du-hoc-han-quoc` | chi phí du học hàn quốc | 100–1k | du-hoc | /blog |

Slug kiểm trùng với 160 slug hiện có trước khi thêm.

## Rủi ro
| Rủi ro | Mức | Cách xử lý |
|---|---|---|
| Số liệu TOPIK/chi phí sai hoặc cũ | Cao | Chỉ dùng nguồn chính thức, ghi ngày tra |
| Trùng ý với bài cũ (topik-la-gi, topik-i-va-topik-ii-khac-gi, hoc-phi-dai-hoc-han-quoc, cuoc-song-o-han-quoc-chi-phi) | Trung bình | Mỗi bài mới nhắm từ khoá khác và nhắc bài cũ để đọc thêm; không chép lại |
| Đề thi có bản quyền | Trung bình | Bài 2 chỉ mô tả và dẫn tới đề trên HaechiVN/topik.go.kr, không chép đề |
| Bài app có thông tin giá sai | Trung bình | Lấy từ trang chính thức, ghi ngày tra |
| Nghĩa từ Hàn sai | Trung bình | Tra từ điển (krdict/stdict) trước khi ghi nghĩa |

## Câu hỏi mở
- Bài 4 có nêu HaechiVN như một lựa chọn trong danh sách không, hay chỉ ở CTA cuối bài?
- Bài 6: chọn khung so sánh Seoul và tỉnh, hay hệ tiếng (D-4-1) và đại học (D-2)?
