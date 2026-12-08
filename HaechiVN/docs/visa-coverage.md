# Đối chiếu 37 loại visa Hàn Quốc với blog HaechiVN

Ngày kiểm: 2026-12-08. Nguồn danh mục: 체류자격 (출입국관리법 시행령 별표 1) đối chiếu kowork.kr/en/visa, mrvisakorea.com/en/visa-subtype và hướng dẫn của Đại sứ quán Hàn tại Việt Nam. Blog: `src/data/blogPosts.ts`, 150 bài.

## 1. Danh mục đầy đủ và tình trạng phủ

Cột "bài riêng" = có bài mà tiêu đề/slug nói về chính loại visa đó. "Nhắc" = chỉ xuất hiện trong thân bài khác.

| Mã | Tên | Nhóm | Nhắc | Bài riêng | Ghi chú |
|---|---|---|---|---|---|
| A-1 | 외교 Ngoại giao | Ngoại giao | 0 | 0 | Không phục vụ độc giả phổ thông |
| A-2 | 공무 Công vụ | Ngoại giao | 0 | 0 | Không cần |
| A-3 | 협정 Hiệp định | Ngoại giao | 0 | 0 | Không cần |
| B-1 | 사증면제 Miễn thị thực | Ngắn hạn | 0 | 0 | Người VN không dùng |
| B-2 | 관광통과 Quá cảnh du lịch | Ngắn hạn | 0 | 0 | Người VN không dùng |
| C-1 | 일시취재 Báo chí ngắn hạn | Ngắn hạn | 0 | 0 | Hẹp |
| C-3 | 단기방문 Thăm ngắn hạn | Ngắn hạn | 2 | 0 | **THIẾU** — người VN đi du lịch/thăm thân dùng chính loại này |
| C-4 | 단기취업 Lao động ngắn hạn | Ngắn hạn | 0 | 0 | Đã ngừng cấp C-4-1~4 từ 2025, thay bằng E-8; còn C-4-5 |
| D-1 | 문화예술 Văn hoá nghệ thuật | Dài hạn | 0 | 0 | Hẹp |
| D-2 | 유학 Du học | Học tập | 38 | 7 | Đủ (D-2-1, D-2-3, gia hạn, đổi D-4→D-2) nhưng **thiếu D-2-2 đại học 4 năm, D-2-4 tiến sĩ, D-2-6 trao đổi, D-2-8 visiting** |
| D-3 | 기술연수 Kỹ thuật | Dài hạn | 0 | 0 | Hẹp |
| D-4 | 일반연수 Tu nghiệp | Học tập | 20 | 2 | Đủ D-4-1; **thiếu D-4-3 (du học phổ thông), D-4-5 (học nấu ăn Hàn), D-4-6/7** |
| D-5 | 취재 Báo chí | Dài hạn | 0 | 0 | Hẹp |
| D-6 | 종교 Tôn giáo | Dài hạn | 1 | 0 | Nên có bài ngắn (tu sĩ, truyền giáo) |
| D-7 | 주재 Phái cử | Dài hạn | 0 | 0 | Hẹp |
| D-8 | 기업투자 Đầu tư doanh nghiệp | Dài hạn | 1 | 0 | **THIẾU** — mở công ty tại Hàn |
| D-9 | 무역경영 Thương mại | Dài hạn | 0 | 0 | Hẹp |
| D-10 | 구직 Tìm việc | Việc làm | 16 | 3 | Đủ (D-10 sau tốt nghiệp, tìm việc) |
| E-1 | 교수 Giáo sư | Việc làm | 4 | 0 | Chỉ nhắc; nên có bài ngắn |
| E-2 | 회화지도 Giáo viên ngoại ngữ | Việc làm | 0 | 0 | **THIẾU** — dạy tiếng Anh/tiếng Việt |
| E-3 | 연구 Nghiên cứu | Việc làm | 0 | 0 | Hẹp, có thể gộp bài "E-1/E-3/E-4/E-5" |
| E-4 | 기술지도 Hướng dẫn kỹ thuật | Việc làm | 0 | 0 | Hẹp |
| E-5 | 전문직업 Chuyên môn | Việc làm | 0 | 0 | Hẹp |
| E-6 | 예술흥행 Nghệ thuật/biểu diễn | Việc làm | 0 | 0 | Nên có (K-pop, diễn viên, người mẫu) |
| E-7 | 특정활동 Lao động có tay nghề | Việc làm | 14 | 3 | Đủ E-7-1 (chuyển sau tốt nghiệp) + E-7-4 (điểm) |
| E-8 | 계절근로 Lao động thời vụ | Việc làm | 1 | 0 | **THIẾU** — thay C-4 từ 2025, nông nghiệp/ngư nghiệp |
| E-9 | 비전문취업 Lao động phổ thông (EPS) | Việc làm | 9 | 0 | **THIẾU NẶNG** — chỉ có bài EPS-TOPIK, chưa có bài "visa E-9 là gì" |
| E-10 | 선원 Thuyền viên | Việc làm | 4 | 0 | **THIẾU** |
| F-1 | 방문동거 Thăm thân/ở cùng | Cư trú | 1 | 0 | **THIẾU** (bố mẹ sang ở cùng con) |
| F-2 | 거주 Cư trú | Cư trú | 7 | 1 | Đủ F-2-7; thiếu F-2-R (vùng đặc biệt) |
| F-3 | 동반 Người đi cùng | Cư trú | 3 | 0 | **THIẾU** — vợ/chồng, con đi theo D-2/E-7 |
| F-4 | 재외동포 Việt kiều gốc Hàn | Cư trú | 2 | 0 | **THIẾU** — người gốc Hàn |
| F-5 | 영주 Thường trú | Cư trú | 4 | 0 | **THIẾU** — đầu ra dài hạn |
| F-6 | 결혼이민 Kết hôn với người Hàn | Cư trú | 1 | 0 | **THIẾU** — nhu cầu lớn ở VN |
| G-1 | 기타 Trợ cấp nhân đạo | Khác | 1 | 0 | Hẹp, nên có bài ngắn |
| H-1 | 관광취업 Working holiday | Việc làm | 0 | 0 | VN **không** nằm trong 30 nước có hiệp định → nên có bài giải thích |
| H-2 | 방문취업 Việt kiều đi làm | Việc làm | 4 | 0 | Chỉ dành cho người gốc Hàn (TQ, CIS) → bài giải thích |

Tổng: 11 bài chuyên đề visa trên 150 bài; 55 bài có nhắc ít nhất một mã visa; 18 mã chưa từng xuất hiện.

## 2. Thứ tự viết bổ sung đề xuất

Ưu tiên 1 — người Việt hỏi nhiều, blog đang trống:
1. `visa-c3-du-lich-han-quoc` — C-3/C-3-9, vì VN không được K-ETA, phí KVAC, hồ sơ, Jeju.
2. `visa-e9-eps-la-gi` — E-9: điều kiện, hợp đồng, 4 bảo hiểm, đổi sang E-7-4.
3. `visa-f6-ket-hon-nguoi-han` — F-6-1, hồ sơ, phỏng vấn, lên F-5.
4. `visa-f5-thuong-tru` — F-5: các diện, điểm, thời gian.
5. `visa-f4-viet-kieu-han-quoc` — F-4 và khác biệt với H-2.
6. `visa-e8-lao-dong-thoi-vu` — E-8 thay C-4 từ 2025.
7. `visa-d2-2-dai-hoc-4-nam` — D-2-2 (hiện chỉ có D-2-1, D-2-3).

Ưu tiên 2 — bổ sung cho người đã ở Hàn:
8. `visa-e2-giao-vien-tieng-anh` — E-2.
9. `visa-e10-thuyen-vien` — E-10.
10. `visa-f1-f3-than-nhan-di-theo` — F-1/F-3 gộp một bài.
11. `visa-d8-mo-cong-ty-o-han` — D-8-1.
12. `visa-h1-working-holiday-viet-nam` — giải thích vì sao VN không đủ điều kiện, thay bằng gì.
13. `visa-d4-3-du-hoc-pho-thong` — D-4-3 cho học sinh cấp 3.

Ưu tiên 3 — một bài tổng hợp thay vì nhiều bài lẻ:
14. `cac-loai-visa-han-quoc` — bài trụ: bảng 37 mã, nhóm, thời hạn, có được làm việc không, liên kết từng bài chi tiết. Bài này giữ vai trò "trang chủ" cho cụm visa và là thứ Google/AI trích dẫn.

Không cần viết riêng: A-1, A-2, A-3, B-1, B-2, C-1, D-1, D-3, D-5, D-7, D-9 (đối tượng ngoại giao/báo chí/đầu tư hiếm), E-3, E-4, E-5 (gộp vào bài E-1/E-3/E-4/E-5 nếu cần).
