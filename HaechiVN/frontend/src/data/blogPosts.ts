// Bài blog công khai (khách xem được, không cần đăng nhập). Thêm bài mới: thêm một object vào đầu mảng.
// shortcut: bài viết nằm trong code, đăng bài phải deploy lại; khi viết bài thường xuyên thì chuyển sang D1/R2 + trang soạn bài.
//
// Viết bài cho SEO + GEO (Google, ChatGPT, Gemini, Perplexity trích dẫn):
// - Đoạn đầu trả lời thẳng câu hỏi ở tiêu đề (40–60 từ, đọc riêng vẫn hiểu).
// - Tiêu đề mục đặt theo cách người dùng hỏi ("... là gì?", "Nên ... bao nhiêu?").
// - Mỗi khẳng định khoa học có nguồn trong `sources`; không bịa số liệu.
// - Có `faq` cho các câu hỏi thường gặp; sửa bài thì cập nhật `updated`.
// - In đậm keyword quan trọng bằng **chữ** trong paragraphs/faq.a (vài chỗ mỗi mục, không in đậm tràn lan).

export interface BlogSection {
  heading?: string;
  paragraphs: string[];
  /** Danh sách gạch đầu dòng, hiện sau bảng (cũng hỗ trợ **in đậm**). */
  items?: string[];
  /** Bảng ngay sau các đoạn, trước danh sách (ô cũng hỗ trợ **in đậm**). */
  table?: { head: string[]; rows: string[][] };
}

export interface BlogFaq {
  q: string;
  a: string;
}

export interface BlogSource {
  title: string;
  url: string;
}

export const BLOG_CATEGORIES = [
  { id: "ky-thi", label: "Kỳ thi TOPIK" },
  { id: "hoc-bong", label: "Học bổng" },
  { id: "tin-tuc", label: "Tin tức" },
  { id: "meo-hoc", label: "Mẹo học" },
] as const;
export type BlogCategoryId = (typeof BLOG_CATEGORIES)[number]["id"];

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  /** YYYY-MM-DD */
  date: string;
  /** YYYY-MM-DD, ngày sửa nội dung gần nhất */
  updated?: string;
  author: string;
  sections: BlogSection[];
  faq?: BlogFaq[];
  sources?: BlogSource[];
  /** Danh mục trên trang /blog (id trong BLOG_CATEGORIES). */
  category: BlogCategoryId;
  /** Nút cuối bài; mặc định "Bắt đầu học" → /flashcards. */
  cta?: { href: string; label: string };
}

const SOURCES = {
  ebbinghaus: { title: "Ebbinghaus (1885), Über das Gedächtnis: đường cong quên lãng", url: "https://en.wikipedia.org/wiki/Forgetting_curve" },
  cepeda: { title: "Cepeda và cộng sự (2006), Distributed practice in verbal recall tasks, Psychological Bulletin", url: "https://doi.org/10.1037/0033-2909.132.3.354" },
  roediger: { title: "Roediger & Karpicke (2006), Test-enhanced learning, Psychological Science", url: "https://doi.org/10.1111/j.1467-9280.2006.01693.x" },
  fsrs: { title: "FSRS: thuật toán lặp lại ngắt quãng mã nguồn mở", url: "https://github.com/open-spaced-repetition/fsrs4anki" },
  topikPbt2027: { title: "NIIED (11/11/2026), [국외] 2027년 한국어능력시험(PBT) 시행 일정 공고", url: "https://www.topik.go.kr/TWINFO/TWINFO0011.do?bbsId=BBSMSTR00076&nttId=140008" },
  topikSchedule2026: { title: "NIIED, 2026년도 한국어능력시험 일정", url: "https://www.topik.go.kr/TWMAIN/TWMAIN0010.do" },
  topik110: { title: "NIIED (01/12/2026), 제110회 한국어능력시험(TOPIK) 접수 안내[대한민국]", url: "https://www.topik.go.kr/TWINFO/TWINFO0011.do?bbsId=BBSMSTR00076&nttId=140265" },
  iigSchedule: { title: "IIG Việt Nam, Lịch thi và trả kết quả bài thi TOPIK", url: "https://online.iigvietnam.com/lich-thi-tieng-han" },
  joongang2027: { title: "Korea JoongAng Daily (29/09/2026), Schedule for 2027 Topik announced", url: "https://www.koreajoongangdaily.com/korea/schedule-for-2027-topik-announced-plans-for-future-tests-revealed/12896914" },
  nhandanMienThi: { title: "Nhân Dân, Thêm 2 chứng chỉ ngoại ngữ vào danh mục miễn thi ngoại ngữ trong xét tốt nghiệp THPT", url: "https://nhandan.vn/ocop/them-2-chung-chi-ngoai-ngu-vao-danh-muc-mien-thi-ngoai-ngu-trong-xet-tot-nghiep-trung-hoc-pho-thong-post947884.html" },
  thuvienMienThi: { title: "Thư Viện Pháp Luật, TOPIK có được miễn thi tốt nghiệp THPT 2026 không?", url: "https://thuvienphapluat.vn/hoi-dap-phap-luat/topik-co-duoc-mien-thi-tot-nghiep-thpt-2026-khong-138083133.html" },
  koreaTimesVietnam: { title: "Korea Times (03/02/2026), Vietnam to recognize Korea's official language exam in university admissions", url: "https://www.koreatimes.co.kr/southkorea/society/20260203/vietnam-to-recognize-koreas-official-language-exam-in-university-admissions" },
  vnexpressVietnam: { title: "VnExpress International (05/02/2026), Vietnam accepts Korean language proficiency for university admissions", url: "https://e.vnexpress.net/news/news/education/vietnam-accepts-korean-language-proficiency-for-university-admissions-5014055.html" },
  joongangAi2029: { title: "Korea JoongAng Daily (29/09/2026), Korea to bring AI question writing, grading and home-testing to Topik in 2029", url: "https://www.koreajoongangdaily.com/korea/korea-to-bring-ai-question-writing-grading-and-hometesting-to-topik-in-2029/12896124" },
  koreaTimesAi: { title: "Korea Times (29/09/2026), Korea turns to AI to modernize TOPIK national language exam", url: "https://koreatimes.co.kr/southkorea/education/20260929/korea-turns-to-ai-to-modernize-topik-national-language-exam" },
  koreaTimesCheat: { title: "Korea Times (29/09/2026), Korean proficiency test cheaters to face up to 5-year ban", url: "https://koreatimes.co.kr/southkorea/law-crime/20260929/korean-proficiency-test-cheaters-to-face-up-to-5-year-ban" },
  redditGrader: { title: "r/Korean (01/12/2026), my mom has been writing and grading topik for like 10+ yrs", url: "https://www.reddit.com/r/Korean/comments/1yaj2ob/my_mom_has_been_writing_and_grading_topik_for/" },
  studyInKoreaScholarship: { title: "Study in Korea (NIIED), 장학금 안내: GKS và các học bổng", url: "https://www.studyinkorea.go.kr/ko/plan/scholarship.do" },
  gksU2027Notice: { title: "Study in Korea (09/09/2026), 2027 GKS for Undergraduate Degrees", url: "https://www.studyinkorea.go.kr/en/plan/gksNoticeRead.do?bbsId=BBSMSTR_000000000461&nttId=4522" },
  duhocsunnyGks: { title: "Du học Sunny, Học bổng chính phủ Hàn Quốc GKS 2027", url: "https://duhocsunny.edu.vn/hoc-bong-chinh-phu-han-quoc/" },
  postfScholar: { title: "Quỹ POSCO TJ Park, POSCO Asia Fellowship", url: "https://www.postf.org/ko/page/asia/scholar.do" },
  postfBusiness: { title: "Quỹ POSCO TJ Park, Nội dung chương trình Asia Fellowship", url: "https://www.postf.org/asia/abroad/business" },
  giaoducGks: { title: "Giáo dục Việt Nam (15/08/2025), Bí quyết giúp nữ sinh giành học bổng Chính phủ Hàn Quốc", url: "https://giaoduc.net.vn/bi-quyet-giup-nu-sinh-gianh-hoc-bong-chinh-phu-han-quoc-du-it-hoat-dong-ngoai-khoa-post253664.gd" },
  ulisGks: { title: "ĐH Ngoại ngữ, ĐHQGHN (17/07/2024), Chinh phục học bổng GKS cùng Thủ khoa, Á khoa K-ULIS", url: "https://ulis.vnu.edu.vn/chinh-phuc-hoc-bong-chinh-phu-han-quoc-gks-cung-thu-khoa-a-khoa-dau-ra-k-ulis/" },
  hymiThanhMai: { title: "Du học HYMI (26/11/2025), Hành trình hai lần đỗ học bổng Chính phủ Hàn Quốc, chia sẻ bởi TS. Thanh Mai", url: "https://duhochymi.edu.vn/tat-tan-tat-ve-hoc-bong-chinh-phu-han-quoc-va-hanh-trinh-minh-da-hai-lan-chinh-phuc-tam-ve-danh-gia-nay-chia-se-boi-tien-si-thanh-mai/" },
  joongangSka: { title: "Korea JoongAng Daily (17/10/2026), As demand for Korean tests grows, a new exam is broadening access", url: "https://www.koreajoongangdaily.com/korea/as-demand-for-korean-tests-grows-a-new-exam-is-broadening-access-but-will-more-colleges-recognize-it/12916109" },
  koreanetSka: { title: "Korea.net (18/09/2026), Kỳ thi SKA đầu tiên tại Iran", url: "https://www.korea.net/NewsFocus/HonoraryReporters/view?articleId=299761" },
  skaOfficial: { title: "Quỹ Học viện Sejong, Trang chính thức SKA", url: "https://ska.ksif.or.kr/" },
  vndocThpt: { title: "VnDoc, Đáp án đề thi tốt nghiệp THPT môn Tiếng Hàn", url: "https://vndoc.com/dap-an-de-thi-thpt-quoc-gia-mon-tieng-han-347154" },
  giaphuThpt2026: { title: "Giáp Phú, Đề thi tốt nghiệp THPT môn Tiếng Hàn 2026 (đề chính thức)", url: "https://diemthi.giaphugroup.com/de-thi/thpt/chinh-thuc/2026/tieng-han-quoc/" },
  giaphuThpt2025: { title: "Giáp Phú, Đề thi tốt nghiệp THPT môn Tiếng Hàn 2025 (đề chính thức)", url: "https://diemthi.giaphugroup.com/de-thi/thpt/chinh-thuc/2025/tieng-han-quoc/" },
  sofl2021: { title: "SOFL, Đề thi mẫu THPT tiếng Hàn của Bộ GD&ĐT năm 2021 (có đáp án)", url: "https://trungtamtienghan.edu.vn/blog/de-thi-mau-thpt-tieng-han-cua-bo-gd-dt-co-dap-an-1693/" },
  vietjackThamKhao: { title: "VietJack, Đề tham khảo tốt nghiệp THPT Tiếng Hàn", url: "https://vietjack.com/on-thi-dai-hoc/de-tham-khao-tot-nghiep-thpt-tieng-han-nam-2025.jsp" },
  topik: { title: "TOPIK (NIIED): trang chính thức, đề thi các kỳ đã công bố", url: "https://www.topik.go.kr" },
} satisfies Record<string, BlogSource>;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "cac-loai-hoc-bong-han-quoc",
    category: "hoc-bong",
    title: "Các loại học bổng du học Hàn Quốc: chính phủ, quỹ doanh nghiệp và học bổng trường",
    description: "Học bổng du học Hàn Quốc chia làm ba nhóm: học bổng Chính phủ GKS, học bổng của quỹ (POSCO, Samsung…) và học bổng của trường. Mỗi loại dành cho ai, thường mở khi nào và nên chọn loại nào.",
    date: "2026-12-06",
    updated: "2026-12-06",
    author: "Đội ngũ HaechiVN",
    cta: { href: "/topik/archive", label: "Luyện đề TOPIK" },
    sections: [
      {
        paragraphs: [
          "Học bổng du học Hàn Quốc gồm **ba nhóm chính**: **học bổng Chính phủ GKS** (toàn phần, cạnh tranh nhất), **học bổng của các quỹ** như POSCO TJ Park hay Samsung, và **học bổng của chính trường đại học**, thường giảm học phí theo điểm học tập và **cấp TOPIK**. Học bổng toàn phần như GKS thường **không cho nhận cùng lúc** học bổng khác.",
        ],
      },
      {
        heading: "So sánh nhanh các loại học bổng Hàn Quốc",
        paragraphs: [],
        table: {
          head: ["Loại", "Ví dụ", "Bậc học", "Thường mở"],
          rows: [
            ["**Chính phủ**", "GKS đại học (GKS-U)", "Đại học, cao đẳng", "Tháng 9"],
            ["**Chính phủ**", "GKS sau đại học (GKS-G)", "Thạc sĩ, tiến sĩ", "Tháng 2"],
            ["**Quỹ doanh nghiệp**", "POSCO Asia Fellowship", "Thạc sĩ, tiến sĩ", "Theo trường đề cử"],
            ["**Trường đại học**", "Học bổng nhập học, học bổng TOPIK", "Mọi bậc", "Theo kỳ tuyển sinh"],
          ],
        },
      },
      {
        heading: "Học bổng Chính phủ Hàn Quốc (GKS) là gì?",
        paragraphs: [
          "**GKS (Global Korea Scholarship)**, tên cũ là KGSP, do **NIIED** quản lý. Học bổng chi trả vé máy bay, **một năm học tiếng Hàn**, học phí và trợ cấp sinh hoạt. Có hai bậc: **GKS-U** cho đại học (dưới 25 tuổi) và **GKS-G** cho sau đại học (dưới 40 tuổi), nộp qua **Đại sứ quán** hoặc **trực tiếp tới trường**.",
        ],
      },
      {
        heading: "Học bổng của quỹ doanh nghiệp",
        paragraphs: [
          "Trang Study in Korea của NIIED liệt kê các quỹ như **Quỹ POSCO TJ Park** và **Quỹ Samsung Dream (삼성꿈장학재단)**. Học bổng quỹ thường dành cho **sau đại học** và cần **trường đại học đề cử**, nên bước đầu tiên là có thư mời nhập học từ trường đối tác.",
        ],
      },
      {
        heading: "Học bổng của trường đại học",
        paragraphs: [
          "Đây là loại **dễ tiếp cận nhất**: nhiều trường giảm học phí kỳ đầu cho sinh viên quốc tế, rồi xét các kỳ sau theo điểm học tập và **cấp TOPIK**. Mức giảm và điều kiện khác nhau theo từng trường, nên cần đọc kỹ thông báo tuyển sinh quốc tế của trường mình chọn.",
        ],
      },
      {
        heading: "Nên chuẩn bị gì trước khi săn học bổng Hàn Quốc?",
        paragraphs: [],
        items: [
          "**Điểm học tập**: GKS yêu cầu điểm trung bình **từ 80%** hoặc **top 20%** của lớp.",
          "**TOPIK**: không bắt buộc khi nộp GKS nhưng giúp hồ sơ nổi bật; học bổng trường thường xét theo cấp TOPIK.",
          "**Bài luận**: Personal Statement và Study Plan là phần quyết định nhiều nhất với cả GKS lẫn học bổng quỹ.",
          "**Lịch**: GKS-U mở tháng 9, GKS-G mở tháng 2; nên bắt đầu chuẩn bị **khoảng 6 tháng** trước.",
        ],
      },
    ],
    faq: [
      { q: "Học bổng Hàn Quốc nào là toàn phần?", a: "**GKS** (học bổng Chính phủ Hàn Quốc) là học bổng toàn phần phổ biến nhất; một số học bổng quỹ như POSCO cũng chi trả học phí và sinh hoạt phí." },
      { q: "Có được nhận GKS cùng lúc với học bổng khác không?", a: "Thường **không**. Học bổng toàn phần như GKS không cho nhận đồng thời học bổng từ nguồn khác." },
      { q: "Không có TOPIK có xin được học bổng Hàn Quốc không?", a: "Được với GKS (TOPIK không bắt buộc khi nộp), nhưng có TOPIK sẽ là lợi thế; học bổng của trường thường xét theo cấp TOPIK." },
    ],
    sources: [SOURCES.studyInKoreaScholarship, SOURCES.postfScholar],
  },
  {
    slug: "hoc-bong-gks-la-gi",
    category: "hoc-bong",
    title: "Học bổng GKS là gì? Học bổng Chính phủ Hàn Quốc toàn phần cho người Việt",
    description: "GKS (Global Korea Scholarship) là học bổng toàn phần của Chính phủ Hàn Quốc do NIIED quản lý: chi trả vé máy bay, 1 năm học tiếng Hàn, học phí và trợ cấp. Hai bậc GKS-U, GKS-G, hai kênh nộp và lịch tuyển.",
    date: "2026-12-06",
    updated: "2026-12-06",
    author: "Đội ngũ HaechiVN",
    cta: { href: "/topik/archive", label: "Luyện đề TOPIK" },
    sections: [
      {
        paragraphs: [
          "**GKS (Global Korea Scholarship)** là **học bổng toàn phần của Chính phủ Hàn Quốc** cho sinh viên quốc tế, do **Viện Giáo dục Quốc tế Quốc gia Hàn Quốc (NIIED)** quản lý; tên cũ là **KGSP**. Học bổng chi trả **vé máy bay, một năm học tiếng Hàn, học phí và trợ cấp học tập**, rồi sinh viên học tiếp chương trình chính.",
        ],
      },
      {
        heading: "GKS có những bậc nào?",
        paragraphs: ["Theo trang Study in Korea của NIIED:"],
        table: {
          head: ["Bậc", "Ai được nộp", "Thời gian học bổng", "Chỉ tiêu"],
          rows: [
            ["**GKS-U** (đại học)", "Dưới 25 tuổi, đã hoặc sắp tốt nghiệp THPT", "1 năm tiếng + 4–6 năm đại học (hoặc 2–3 năm cao đẳng)", "286 suất"],
            ["**GKS-G** (sau đại học)", "Dưới 40 tuổi, có bằng cử nhân hoặc thạc sĩ", "1 năm tiếng + 2 năm thạc sĩ hoặc 3 năm tiến sĩ", "2.000 suất"],
          ],
        },
      },
      {
        heading: "Nộp GKS qua kênh nào?",
        paragraphs: [],
        items: [
          "**Kênh Đại sứ quán (Embassy track)**: nộp trực tuyến qua Study in Korea, cạnh tranh trong chỉ tiêu của từng nước. Với GKS-U, Việt Nam thường chỉ có **vài suất** qua kênh này.",
          "**Kênh trường (University track)**: nộp thẳng tới trường đại học tham gia GKS; số suất nhiều hơn, mỗi trường có lịch riêng.",
        ],
      },
      {
        heading: "Điều kiện chung để nộp GKS",
        paragraphs: [],
        items: [
          "Bản thân và **cả bố mẹ đều không mang quốc tịch Hàn Quốc**.",
          "Điểm trung bình **từ 80%** trở lên, hoặc **top 20%** của lớp.",
          "Đúng giới hạn tuổi của từng bậc: **dưới 25** (GKS-U), **dưới 40** (GKS-G).",
          "TOPIK **không bắt buộc** khi nộp, nhưng sau năm học tiếng thường cần đạt **TOPIK cấp 3** mới được vào chương trình chính.",
        ],
      },
      {
        heading: "Lịch tuyển GKS trong năm",
        paragraphs: [],
        table: {
          head: ["Bậc", "Thông báo", "Nộp hồ sơ", "Kết quả cuối"],
          rows: [
            ["GKS-U", "Tháng 9", "Tháng 9 – 11", "Tháng 12"],
            ["GKS-G", "Tháng 2", "Tháng 2 – 3", "Tháng 6"],
          ],
        },
      },
    ],
    faq: [
      { q: "GKS và KGSP có phải là một không?", a: "Có. **KGSP** là tên cũ; chương trình được đổi tên thành **GKS (Global Korea Scholarship)**." },
      { q: "Học bổng GKS có những khoản gì?", a: "Theo NIIED: **vé máy bay, phí học tiếng Hàn, học phí và trợ cấp học tập**. Mức cụ thể ghi trong hướng dẫn (guideline) từng năm." },
      { q: "Học bổng GKS mở khi nào?", a: "**GKS-U** (đại học) mở tháng 9, **GKS-G** (sau đại học) mở tháng 2 hằng năm." },
    ],
    sources: [SOURCES.studyInKoreaScholarship, SOURCES.gksU2027Notice, SOURCES.duhocsunnyGks],
  },
  {
    slug: "hoc-bong-gks-dai-hoc-gks-u",
    category: "hoc-bong",
    title: "Học bổng GKS đại học (GKS-U) 2027: điều kiện, chỉ tiêu và lịch nộp",
    description: "GKS-U 2027 có 286 suất: 156 suất kênh Đại sứ quán và 130 suất kênh trường. Điều kiện dưới 25 tuổi, điểm 80% hoặc top 20%, lịch nộp tháng 9 và kết quả cuối năm.",
    date: "2026-12-06",
    updated: "2026-12-06",
    author: "Đội ngũ HaechiVN",
    cta: { href: "/topik/archive", label: "Luyện đề TOPIK" },
    sections: [
      {
        paragraphs: [
          "**GKS-U** là học bổng Chính phủ Hàn Quốc cho **bậc đại học và cao đẳng**: một năm học tiếng Hàn rồi học chuyên ngành. Đợt **2027** có **286 suất**, ứng viên phải **dưới 25 tuổi** và có điểm trung bình **từ 80%** hoặc **top 20%**. Hồ sơ kênh Đại sứ quán tại Việt Nam đã đóng ngày **30/9/2026**.",
        ],
      },
      {
        heading: "GKS-U 2027 có bao nhiêu suất?",
        paragraphs: ["Theo NIIED:"],
        table: {
          head: ["Kênh", "Loại suất", "Số suất"],
          rows: [
            ["Đại sứ quán", "General", "88"],
            ["Đại sứ quán", "Kiều bào Hàn (Overseas Korean)", "7"],
            ["Đại sứ quán", "R-GKS (trường vùng)", "61"],
            ["Trường đại học", "UIC", "100"],
            ["Trường đại học", "Cao đẳng (associate)", "30"],
            ["**Tổng**", "", "**286**"],
          ],
        },
        items: [
          "Theo các trang tư vấn, kênh Đại sứ quán năm 2027 dành cho Việt Nam khoảng **1 suất General và 1 suất R-GKS**, nên cạnh tranh rất cao; kênh trường có nhiều suất hơn.",
        ],
      },
      {
        heading: "Điều kiện nộp GKS-U",
        paragraphs: [],
        items: [
          "Bản thân và cả bố mẹ **không mang quốc tịch Hàn Quốc**.",
          "**Dưới 25 tuổi** trong năm nộp hồ sơ.",
          "Đã hoặc sắp **tốt nghiệp THPT** (hệ đại học có thể nộp khi đã có bằng cao đẳng).",
          "Điểm trung bình **từ 80%**, hoặc **top 20%**, hoặc đạt mức CGPA quy định.",
        ],
      },
      {
        heading: "Lịch nộp GKS-U 2027",
        paragraphs: [],
        table: {
          head: ["Mốc", "Thời gian"],
          rows: [
            ["NIIED thông báo", "09/09/2026"],
            ["Kênh Đại sứ quán (Việt Nam)", "15/09 – 30/09/2026 (đã đóng)"],
            ["Kênh trường", "Tháng 9 – 11/2026, theo từng trường"],
            ["Kết quả cuối", "Tháng 12/2026 (một số trang tư vấn ghi 7/1/2027)"],
          ],
        },
      },
      {
        heading: "Muốn nộp GKS-U 2028 thì chuẩn bị từ bây giờ thế nào?",
        paragraphs: [],
        items: [
          "Giữ **điểm trung bình THPT từ 8.0** (80%) trở lên, vì đây là điều kiện cứng.",
          "Thi **TOPIK** sớm: không bắt buộc khi nộp nhưng là điểm cộng, và sau năm học tiếng cần **TOPIK 3**.",
          "Chọn **2–3 trường** có ngành phù hợp, đọc kỹ lịch kênh trường vì mỗi trường một hạn.",
          "Viết **Personal Statement** và **Study Plan** từ tháng 6–7 để có thời gian sửa.",
        ],
      },
    ],
    faq: [
      { q: "GKS-U 2027 có bao nhiêu suất?", a: "**286 suất**: 156 suất kênh Đại sứ quán và 130 suất kênh trường đại học." },
      { q: "GKS đại học giới hạn bao nhiêu tuổi?", a: "Ứng viên phải **dưới 25 tuổi** trong năm nộp hồ sơ." },
      { q: "Nộp GKS-U có cần TOPIK không?", a: "**Không bắt buộc** khi nộp, nhưng sau một năm học tiếng thường phải đạt **TOPIK cấp 3** để vào học chuyên ngành." },
    ],
    sources: [SOURCES.studyInKoreaScholarship, SOURCES.gksU2027Notice, SOURCES.duhocsunnyGks],
  },
  {
    slug: "hoc-bong-gks-sau-dai-hoc-gks-g",
    category: "hoc-bong",
    title: "Học bổng GKS sau đại học (GKS-G): thạc sĩ, tiến sĩ toàn phần tại Hàn Quốc",
    description: "GKS-G có 2.000 suất thạc sĩ, tiến sĩ mỗi năm, nộp từ tháng 2, kết quả tháng 6. Điều kiện dưới 40 tuổi, điểm 80%, cách chọn kênh Đại sứ quán hay kênh trường.",
    date: "2026-12-06",
    updated: "2026-12-06",
    author: "Đội ngũ HaechiVN",
    cta: { href: "/topik/archive", label: "Luyện đề TOPIK" },
    sections: [
      {
        paragraphs: [
          "**GKS-G** là học bổng Chính phủ Hàn Quốc cho **thạc sĩ và tiến sĩ**, với **2.000 suất** mỗi năm. Ứng viên **dưới 40 tuổi**, có bằng cử nhân (hoặc thạc sĩ) với điểm trung bình **từ 80%**. Thông báo ra **tháng 2**, nộp hồ sơ tháng 2–3 và có **kết quả cuối vào tháng 6**, nhập học tháng 9.",
        ],
      },
      {
        heading: "GKS-G có bao nhiêu suất?",
        paragraphs: ["Theo NIIED:"],
        table: {
          head: ["Kênh", "Số suất"],
          rows: [
            ["Đại sứ quán (General 776, kiều bào 24)", "800"],
            ["Trường đại học", "717"],
            ["Kênh đặc biệt", "483"],
            ["**Tổng**", "**2.000**"],
          ],
        },
      },
      {
        heading: "Kênh Đại sứ quán hay kênh trường?",
        paragraphs: [],
        items: [
          "**Kênh Đại sứ quán**: nộp qua Đại sứ quán Hàn Quốc tại Việt Nam, được chọn tối đa 3 trường; vòng đầu xét ở Việt Nam rồi chuyển hồ sơ sang NIIED.",
          "**Kênh trường**: nộp thẳng tới một trường; nên **liên hệ trước với giáo sư** có hướng nghiên cứu phù hợp, nhất là khối kỹ thuật, khoa học.",
        ],
      },
      {
        heading: "Thời gian học bổng GKS-G",
        paragraphs: [],
        items: [
          "**1 năm học tiếng Hàn** (có thể được miễn nếu đã có TOPIK cao).",
          "**Thạc sĩ 2 năm**, **tiến sĩ 3 năm**.",
          "Học bổng chi trả vé máy bay, học phí, phí học tiếng và trợ cấp học tập; mức cụ thể ghi trong guideline từng năm.",
        ],
      },
      {
        heading: "Hồ sơ GKS-G cần chú ý gì?",
        paragraphs: [
          "Hai phần quyết định nhất là **Study Plan** (kế hoạch nghiên cứu) và **Personal Statement**: vì sao chọn ngành và trường đó, sẽ nghiên cứu gì và làm gì sau khi tốt nghiệp. Người đã đỗ thường khuyên bắt đầu viết **khoảng 6 tháng** trước hạn và nhờ người có kinh nghiệm đọc góp ý.",
        ],
      },
    ],
    faq: [
      { q: "GKS-G mở đơn khi nào?", a: "Thông báo khoảng **tháng 2**, nộp hồ sơ tháng 2–3, kết quả cuối **tháng 6**." },
      { q: "GKS thạc sĩ giới hạn tuổi bao nhiêu?", a: "Ứng viên phải **dưới 40 tuổi**." },
      { q: "Mỗi năm GKS-G có bao nhiêu suất?", a: "Khoảng **2.000 suất**: 800 kênh Đại sứ quán, 717 kênh trường và 483 kênh đặc biệt." },
    ],
    sources: [SOURCES.studyInKoreaScholarship, SOURCES.giaoducGks],
  },
  {
    slug: "hoc-bong-posco-asia-fellowship",
    category: "hoc-bong",
    title: "Học bổng POSCO Asia Fellowship: thạc sĩ, tiến sĩ toàn phần tại Hàn Quốc",
    description: "POSCO Asia Fellowship của Quỹ POSCO TJ Park dành cho người châu Á học thạc sĩ, tiến sĩ tại Hàn Quốc: học phí toàn phần, 1.000.000 won mỗi tháng và 1.000.000 won ổn định, xét qua trường đề cử.",
    date: "2026-12-06",
    updated: "2026-12-06",
    author: "Đội ngũ HaechiVN",
    cta: { href: "/topik/archive", label: "Luyện đề TOPIK" },
    sections: [
      {
        paragraphs: [
          "**POSCO Asia Fellowship** là học bổng của **Quỹ POSCO TJ Park** cho người châu Á học **thạc sĩ hoặc tiến sĩ** tại Hàn Quốc, mọi ngành trừ MBA. Theo trang của quỹ, học bổng chi trả **toàn bộ học phí**, **1.000.000 won mỗi tháng** sinh hoạt phí, **1.000.000 won** tiền ổn định ban đầu và bảo hiểm y tế. Ứng viên phải **được trường đối tác nhận và đề cử**.",
        ],
      },
      {
        heading: "Quyền lợi học bổng POSCO",
        paragraphs: [],
        table: {
          head: ["Bậc", "Học phí", "Sinh hoạt phí"],
          rows: [
            ["Thạc sĩ", "Toàn phần, 4 kỳ", "1.000.000 won/tháng, 22 tháng"],
            ["Tiến sĩ (hoặc liên thông)", "Toàn phần, 6 kỳ", "1.000.000 won/tháng, 36 tháng"],
          ],
        },
        items: ["Thêm **1.000.000 won** tiền ổn định một lần và bảo hiểm y tế quốc gia."],
      },
      {
        heading: "Quy trình xét học bổng POSCO",
        paragraphs: ["Theo trang chương trình của quỹ:"],
        items: [
          "**Tháng 11**: được trường cao học đối tác nhận nhập học.",
          "**Tháng 12**: trường gửi thư đề cử lên quỹ.",
          "**Tháng 1**: phỏng vấn với quỹ.",
          "**Tháng 2**: công bố kết quả; **tháng 3** trao học bổng.",
        ],
      },
      {
        heading: "Lưu ý khi tìm hiểu học bổng POSCO",
        paragraphs: [
          "Hai trang của quỹ ghi **số suất khác nhau** (khoảng 20 và khoảng 50 suất) và lịch nhận hồ sơ khác nhau, nên hãy hỏi phòng quốc tế của trường bạn định nộp để biết trường có trong danh sách đề cử năm đó không. Liên hệ quỹ: asiafellowship@postf.org.",
        ],
      },
    ],
    faq: [
      { q: "Học bổng POSCO có phải toàn phần không?", a: "Có. Chi trả **toàn bộ học phí**, **1.000.000 won/tháng** sinh hoạt phí, tiền ổn định và bảo hiểm y tế." },
      { q: "Có nộp trực tiếp học bổng POSCO được không?", a: "Không. Ứng viên phải **được trường đối tác nhận và đề cử** lên quỹ." },
      { q: "Học bổng POSCO có cho ngành MBA không?", a: "Không. Học bổng dành cho mọi ngành **trừ MBA**." },
    ],
    sources: [SOURCES.postfBusiness, SOURCES.postfScholar, SOURCES.studyInKoreaScholarship],
  },
  {
    slug: "kinh-nghiem-do-hoc-bong-gks",
    category: "hoc-bong",
    title: "Kinh nghiệm đỗ học bổng GKS từ người Việt đã đỗ: 8 điều rút ra",
    description: "Thủ khoa ULIS, nữ sinh ít hoạt động ngoại khóa và tiến sĩ hai lần đỗ GKS chia sẻ cách chuẩn bị: bắt đầu trước 6 tháng, Study Plan rõ ràng, rút gọn bài luận và chuẩn bị tinh thần bị loại.",
    date: "2026-12-06",
    updated: "2026-12-06",
    author: "Đội ngũ HaechiVN",
    cta: { href: "/topik/archive", label: "Luyện đề TOPIK" },
    sections: [
      {
        paragraphs: [
          "Những người Việt đã đỗ GKS có chung vài điểm: **bắt đầu chuẩn bị khoảng 6 tháng trước**, coi **Study Plan và Personal Statement** là phần quyết định, và dùng **nghiên cứu, giải thưởng** để bù khi thiếu hoạt động ngoại khóa. Dưới đây là 8 kinh nghiệm cụ thể, tổng hợp từ các bài chia sẻ đã đăng trên báo và trang của trường.",
        ],
      },
      {
        heading: "Những ai đã chia sẻ?",
        paragraphs: [],
        items: [
          "**Nguyễn Tiến Huy**, thủ khoa đầu ra ĐH Ngoại ngữ (ĐHQGHN), GPA 3.88/4, **TOPIK 6 (283/300)**, đỗ GKS thạc sĩ tại **Yonsei**.",
          "**Nguyễn Tuấn Hoà**, á khoa cùng khóa, GPA 3.85/4, **TOPIK 6 (278/300)**, đỗ GKS thạc sĩ tại **ĐH Ngoại ngữ Busan**.",
          "**Văn Nữ Ái Lê**, cựu sinh viên ĐH Ngoại ngữ (ĐH Đà Nẵng), đỗ GKS thạc sĩ ngành giáo dục tiếng Hàn tại **Ewha** dù ít hoạt động ngoại khóa.",
          "**TS. Thanh Mai**, hai lần đỗ GKS (thạc sĩ và tiến sĩ).",
        ],
      },
      {
        heading: "8 kinh nghiệm đỗ GKS",
        paragraphs: [],
        items: [
          "**Bắt đầu sớm khoảng 6 tháng.** Ái Lê chuẩn bị từ tháng 6/2023 cho đợt nộp tháng 3/2024.",
          "**Ghi lại mọi yêu cầu và hạn nộp** vào một cuốn sổ, chia theo từng giai đoạn (TS. Thanh Mai).",
          "**Study Plan và Personal Statement là phần lõi**: trả lời rõ vì sao chọn ngành, vì sao chọn trường, sẽ làm gì sau khi học xong.",
          "**Viết dài rồi cắt gọn.** Tiến Huy viết bài luận 4 trang so với giới hạn 3 trang, nhờ người có kinh nghiệm góp ý rồi rút còn 2 trang.",
          "**Mở bài bằng một câu thể hiện con người mình.** Tuấn Hoà mở bài luận bằng ý mình là người sinh ra để làm giáo viên.",
          "**Thiếu ngoại khóa thì bù bằng nghiên cứu và giải thưởng** của trường, như Ái Lê đã làm.",
          "**Chọn trường khớp với ngành và hướng nghiên cứu**, và đọc kỹ guideline của đúng năm mình nộp.",
          "**Chuẩn bị tinh thần bị loại** và theo dõi kinh nghiệm của người đi trước, ví dụ trong nhóm Facebook \"KGSP Vietnam\".",
        ],
      },
      {
        heading: "TOPIK quan trọng thế nào với GKS?",
        paragraphs: [
          "Cả hai bạn đỗ GKS từ ULIS đều có **TOPIK 6**. TOPIK không bắt buộc khi nộp, nhưng điểm cao cho thấy bạn theo được chương trình học bằng tiếng Hàn, và sau năm học tiếng vẫn cần **TOPIK 3** để vào học chuyên ngành.",
        ],
      },
    ],
    faq: [
      { q: "Nên chuẩn bị hồ sơ GKS trước bao lâu?", a: "Người đã đỗ thường khuyên bắt đầu **khoảng 6 tháng** trước hạn nộp." },
      { q: "Ít hoạt động ngoại khóa có đỗ GKS được không?", a: "Được. Có thể bù bằng **nghiên cứu, giải thưởng** và một **Study Plan** rõ ràng, như trường hợp Văn Nữ Ái Lê." },
    ],
    sources: [SOURCES.ulisGks, SOURCES.giaoducGks, SOURCES.hymiThanhMai],
  },
  {
    slug: "ska-la-gi",
    category: "ky-thi",
    title: "SKA là gì? Kỳ thi tiếng Hàn Sejong miễn phí, khác TOPIK thế nào",
    description: "SKA (Sejong Korean Language Assessment) là kỳ thi tiếng Hàn của Quỹ Học viện Sejong, ra đời năm 2022, miễn phí, thi cả Nghe, Đọc, Viết, Nói trong một bài. So sánh với TOPIK và nên thi khi nào.",
    date: "2026-12-06",
    updated: "2026-12-06",
    author: "Đội ngũ HaechiVN",
    cta: { href: "/topik/archive", label: "Luyện đề TOPIK" },
    sections: [
      {
        paragraphs: [
          "**SKA (Sejong Korean Language Assessment, 세종한국어평가)** là kỳ thi năng lực tiếng Hàn do **Quỹ Học viện Sejong (King Sejong Institute Foundation)** tổ chức từ **năm 2022**. Bài thi **miễn phí**, đánh giá cả **Nghe, Đọc, Viết và Nói** trong một kỳ, thiên về giao tiếp đời sống và công việc. Tuy nhiên SKA **được ít trường công nhận hơn TOPIK**.",
        ],
      },
      {
        heading: "SKA khác TOPIK thế nào?",
        paragraphs: [],
        table: {
          head: ["", "SKA", "TOPIK"],
          rows: [
            ["Đơn vị tổ chức", "Quỹ Học viện Sejong", "NIIED (Bộ Giáo dục Hàn Quốc)"],
            ["Kỹ năng", "Nghe, Đọc, Viết, **Nói** trong một bài", "Nghe, Đọc (+ Viết ở TOPIK II); Nói thi riêng"],
            ["Lệ phí", "**Miễn phí**", "40.000–95.000 won tại Hàn Quốc"],
            ["Nội dung", "Giao tiếp đời sống, công việc", "Thiên về học thuật"],
            ["Công nhận", "Một số trường, doanh nghiệp", "**Hầu hết trường đại học Hàn Quốc**"],
          ],
        },
      },
      {
        heading: "Bài thi SKA gồm những phần nào?",
        paragraphs: ["Theo bài viết về kỳ SKA tổ chức tại Tehran (9/2026):"],
        items: [
          "**Nghe 50 câu** và **Đọc 50 câu**, mỗi phần 50 phút.",
          "**Viết 5 câu** trong 50 phút.",
          "**Nói** thi vào một ngày riêng.",
        ],
      },
      {
        heading: "SKA thi ở đâu và khi nào?",
        paragraphs: [
          "SKA được tổ chức tại **hơn 70 Học viện Sejong** trên thế giới và một số điểm thi chính thức khác. Năm 2026 có **3 kỳ** (14/3, 6/6 và 5/9); lịch 2027 chưa công bố. Năm 2025 có **6.424 thí sinh**, gấp gần 3 lần năm đầu (2.207). Đăng ký qua trang chính thức ska.ksif.or.kr; điểm thi tại Việt Nam tùy từng kỳ.",
        ],
      },
      {
        heading: "Trường nào công nhận SKA?",
        paragraphs: [
          "Theo Korea JoongAng Daily, trong 10 trường lớn ở Seoul, **cả 10 trường nhận TOPIK** nhưng chỉ **ĐH Korea và ĐH Kyung Hee** nhận SKA. Quỹ Sejong cũng có thỏa thuận với một số đơn vị như Yonsei Global Leaders College, KOTRA và Daekyo.",
        ],
      },
      {
        heading: "Có nên thi SKA không?",
        paragraphs: [
          "SKA hợp để **tự kiểm tra trình độ miễn phí**, nhất là kỹ năng Nói, hoặc khi trường hay công ty bạn nhắm tới **có nhận SKA**. Nếu cần chứng chỉ để **du học, xin visa hay miễn thi tốt nghiệp THPT**, hãy thi **TOPIK** vì được công nhận rộng hơn.",
        ],
      },
    ],
    faq: [
      { q: "SKA là viết tắt của gì?", a: "**Sejong Korean Language Assessment** (세종한국어평가), kỳ thi tiếng Hàn của Quỹ Học viện Sejong." },
      { q: "Thi SKA có mất phí không?", a: "Không, SKA **miễn phí**." },
      { q: "SKA có thay TOPIK để du học được không?", a: "Chỉ ở một số trường như **ĐH Korea, ĐH Kyung Hee**. Phần lớn trường vẫn yêu cầu TOPIK." },
    ],
    sources: [SOURCES.joongangSka, SOURCES.koreanetSka, SOURCES.skaOfficial],
  },
  {
    slug: "de-thi-tieng-han-thpt",
    category: "ky-thi",
    title: "Đề thi tiếng Hàn tốt nghiệp THPT các năm: đề minh họa, đề chính thức và đáp án",
    description: "Tổng hợp đề thi môn Tiếng Hàn tốt nghiệp THPT: đề minh họa 2021, đề chính thức và đáp án 2025, 2026, đề tham khảo. Cấu trúc đề 40 câu trắc nghiệm và cách ôn, kèm lựa chọn miễn thi bằng TOPIK 3.",
    date: "2026-12-06",
    updated: "2026-12-06",
    author: "Đội ngũ HaechiVN",
    cta: { href: "/flashcards", label: "Ôn từ vựng tiếng Hàn" },
    sections: [
      {
        paragraphs: [
          "**Tiếng Hàn** là một trong các môn Ngoại ngữ của kỳ thi tốt nghiệp THPT, thi **trắc nghiệm**; từ kỳ 2025, đề gồm **40 câu**. Bài này tổng hợp **đề minh họa 2021**, **đề chính thức kèm đáp án 2025, 2026** và đề tham khảo. Học sinh có **TOPIK cấp 3 trở lên** còn được **miễn thi** môn Ngoại ngữ khi xét tốt nghiệp.",
        ],
      },
      {
        heading: "Đề thi tiếng Hàn THPT các năm",
        paragraphs: ["Đề và đáp án do Bộ GD&ĐT công bố, được các trang dưới đây đăng lại (link ở mục Nguồn tham khảo):"],
        table: {
          head: ["Năm", "Loại đề", "Xem ở đâu"],
          rows: [
            ["2026", "Đề chính thức + đáp án", "Giáp Phú, VnDoc"],
            ["2026", "Đề tham khảo", "VietJack"],
            ["2025", "Đề chính thức + đáp án (mã đề 1701–1748)", "Giáp Phú, VnDoc"],
            ["2021", "Đề minh họa của Bộ + đáp án", "SOFL"],
          ],
        },
      },
      {
        heading: "Cấu trúc đề tiếng Hàn THPT",
        paragraphs: [],
        items: [
          "**40 câu trắc nghiệm** 4 lựa chọn (đáp án 2026 có 40 câu).",
          "Bộ GD&ĐT giữ **cấu trúc, tỉ lệ và mức độ phân hóa năm 2026 như năm 2025**.",
          "Từ năm 2025, Ngoại ngữ là **môn tự chọn**: thí sinh thi Toán, Ngữ văn và 2 môn tự chọn.",
        ],
      },
      {
        heading: "Ôn thi tiếng Hàn THPT thế nào?",
        paragraphs: [],
        items: [
          "**Làm đề chính thức 2025, 2026 trước**, vì đúng cấu trúc hiện tại; đề 2021 dùng để luyện thêm.",
          "**Ghi lại từ vựng và ngữ pháp sai** sau mỗi đề, ôn bằng flashcard lặp lại ngắt quãng.",
          "**Bấm giờ** khi làm đề để quen tốc độ.",
          "Nếu học tốt, cân nhắc **thi TOPIK II đạt cấp 3** để được **miễn thi** môn Ngoại ngữ.",
        ],
      },
    ],
    faq: [
      { q: "Đề tiếng Hàn THPT có bao nhiêu câu?", a: "Từ kỳ thi 2025, đề gồm **40 câu trắc nghiệm**." },
      { q: "Có TOPIK thì có phải thi tiếng Hàn THPT không?", a: "Có **TOPIK cấp 3 trở lên** thì được **miễn thi** môn Ngoại ngữ khi xét tốt nghiệp THPT (từ 24/4/2026), nhưng không được quy đổi thành 10 điểm." },
      { q: "Tìm đề minh họa tiếng Hàn THPT ở đâu?", a: "Đề minh họa năm 2021 của Bộ GD&ĐT có kèm đáp án; đề chính thức 2025 và 2026 được đăng lại trên các trang như Giáp Phú, VnDoc." },
    ],
    sources: [SOURCES.giaphuThpt2026, SOURCES.giaphuThpt2025, SOURCES.vndocThpt, SOURCES.vietjackThamKhao, SOURCES.sofl2021, SOURCES.nhandanMienThi],
  },
  {
    slug: "topik-3-mien-thi-ngoai-ngu-tot-nghiep-thpt",
    category: "tin-tuc",
    title: "TOPIK 3 được miễn thi ngoại ngữ tốt nghiệp THPT: điều kiện và lưu ý",
    description: "Từ 24/4/2026, chứng chỉ TOPIK cấp 3 trở lên được miễn thi môn Ngoại ngữ khi xét tốt nghiệp THPT. Ai được miễn, có được quy đổi 10 điểm không, và dùng xét tuyển đại học được không.",
    date: "2026-12-06",
    updated: "2026-12-06",
    author: "Đội ngũ HaechiVN",
    cta: { href: "/topik/archive", label: "Luyện đề TOPIK" },
    sections: [
      {
        paragraphs: [
          "Học sinh có **chứng chỉ TOPIK cấp 3 trở lên** được **miễn thi môn Ngoại ngữ** khi xét công nhận tốt nghiệp THPT, áp dụng từ **24/4/2026** theo **Thông tư 13/2026/TT-BGDĐT**. TOPIK được bổ sung vào danh mục cùng chứng chỉ tiếng Anh VEPT, nâng danh mục lên 22 chứng chỉ.",
        ],
      },
      {
        heading: "Ai được miễn thi Ngoại ngữ bằng TOPIK?",
        paragraphs: [],
        items: [
          "Thí sinh có chứng chỉ **TOPIK cấp 3 trở lên** (tức TOPIK II, từ 120/300 điểm) còn hiệu lực.",
          "Chứng chỉ TOPIK có hiệu lực **2 năm** kể từ ngày công bố kết quả, nên cần tính ngày thi để chứng chỉ còn hạn vào mùa xét tốt nghiệp.",
          "Được miễn nhưng **vẫn có thể chọn đi thi** môn Ngoại ngữ; khi đó điểm bài thi được dùng để xét tốt nghiệp.",
        ],
      },
      {
        heading: "Miễn thi có được quy đổi thành 10 điểm không?",
        paragraphs: [
          "**Không.** Từ kỳ thi tốt nghiệp THPT 2025, thí sinh được miễn thi Ngoại ngữ **không còn được quy đổi thành điểm 10** để tính điểm xét tốt nghiệp như trước.",
        ],
      },
      {
        heading: "TOPIK có dùng để xét tuyển đại học được không?",
        paragraphs: [
          "Việc miễn thi chỉ áp dụng cho **xét tốt nghiệp THPT**. Chứng chỉ **không tự động được quy đổi** khi xét tuyển đại học; mỗi trường tự quyết định có nhận TOPIK hay không và quy đổi thế nào, nên cần xem đề án tuyển sinh của trường mình nhắm tới.",
        ],
      },
      {
        heading: "Vì sao TOPIK được đưa vào danh mục?",
        paragraphs: [
          "Việt Nam là nơi có **nhiều thí sinh TOPIK nhất ngoài Hàn Quốc**: năm 2025 có **85.896** người Việt đăng ký trên tổng số 566.665 thí sinh toàn cầu, theo Korea Times. Theo báo này, Việt Nam là nơi thứ hai ở nước ngoài, sau Hồng Kông, đưa TOPIK vào kỳ thi phổ thông theo cách này.",
        ],
      },
      {
        heading: "Học sinh lớp 11, 12 nên thi TOPIK kỳ nào?",
        paragraphs: [
          "Kỳ thi tốt nghiệp THPT diễn ra vào **cuối tháng 6**. Để kịp có chứng chỉ, nên thi các kỳ PBT trong năm trước đó hoặc kỳ **tháng 4** cùng năm (năm 2026, kỳ 105 thi 12/4 có điểm 29/5). Chứng chỉ có hạn 2 năm, nên thi sớm từ lớp 11 vẫn dùng được.",
        ],
      },
    ],
    faq: [
      { q: "TOPIK mấy thì được miễn thi tốt nghiệp THPT?", a: "Cần **TOPIK cấp 3 trở lên**, tức đạt từ **120 điểm** bài TOPIK II." },
      { q: "TOPIK 2 (cấp 2) có được miễn thi không?", a: "Không. Cấp 2 thuộc TOPIK I; danh mục yêu cầu **cấp 3 trở lên**." },
      { q: "Miễn thi Ngoại ngữ bằng TOPIK áp dụng từ khi nào?", a: "Từ **24/4/2026**, theo Thông tư 13/2026/TT-BGDĐT sửa đổi Quy chế thi tốt nghiệp THPT." },
      { q: "Được miễn thi thì điểm Ngoại ngữ tính thế nào?", a: "Không quy đổi thành 10 điểm. Nếu muốn có điểm, thí sinh vẫn có thể chọn dự thi môn Ngoại ngữ." },
    ],
    sources: [SOURCES.nhandanMienThi, SOURCES.thuvienMienThi, SOURCES.koreaTimesVietnam],
  },
  {
    slug: "topik-thay-doi-2029-ai-thi-tai-nha",
    category: "tin-tuc",
    title: "TOPIK sắp đổi: AI ra đề, chấm bài và thi tại nhà từ năm 2029",
    description: "Hàn Quốc công bố kế hoạch đổi mới TOPIK: AI tạo đề và chấm sơ bộ bài Viết, Nói, thi tại nhà cho cấp thấp, thử nghiệm 2028 và áp dụng 2029. Người đang ôn thi cần biết gì.",
    date: "2026-12-06",
    updated: "2026-12-06",
    author: "Đội ngũ HaechiVN",
    cta: { href: "/topik/archive", label: "Luyện đề TOPIK" },
    sections: [
      {
        paragraphs: [
          "Ngày **29/9/2026**, Bộ Giáo dục Hàn Quốc và NIIED công bố kế hoạch đưa **TOPIK lên nền tảng số dùng AI vào năm 2029**: AI tạo câu hỏi, chấm sơ bộ bài Viết và Nói trước giám khảo, và cho phép **thi tại nhà** với các cấp thấp. Lộ trình: chuẩn bị năm 2027, **thử nghiệm 2028**, áp dụng 2029. Đề thi hiện tại vẫn giữ nguyên tới lúc đó.",
        ],
      },
      {
        heading: "TOPIK sẽ thay đổi những gì?",
        paragraphs: [],
        items: [
          "**AI tạo đề** theo từng cấp độ, đối chiếu với đề cũ và dự đoán độ khó.",
          "**AI chấm sơ bộ** bài Viết và Nói, sau đó **vẫn có giám khảo** chấm lại.",
          "**Thi tại nhà** (giống TOEFL tại nhà), bắt đầu từ các bài **cấp thấp không dùng để xét tuyển đại học hay visa**, giám sát bằng nhận diện khuôn mặt và theo dõi ánh mắt.",
          "Một hội đồng chuyên gia sẽ soạn khung đề mới **trước tháng 6/2027**. Các hướng đang được xem xét: gộp cấp trung và cao cấp, tăng phần Viết và Nói, thêm bài thi cho người học nhỏ tuổi.",
        ],
      },
      {
        heading: "Vì sao TOPIK phải đổi?",
        paragraphs: ["Số thí sinh tăng rất nhanh, trong khi khung đề hiện tại có từ năm 2014:"],
        table: {
          head: ["Năm", "Số thí sinh"],
          rows: [
            ["2023", "421.812"],
            ["2024", "493.287"],
            ["2025", "566.665"],
            ["2026 (tới tháng 9)", "564.606"],
          ],
        },
        items: [
          "Bộ Giáo dục Hàn Quốc dự kiến **vượt 1 triệu thí sinh vào năm 2030**.",
          "TOPIK được tổ chức ở **94 quốc gia**, mỗi năm 15 kỳ (thi giấy, thi máy và thi nói).",
        ],
      },
      {
        heading: "Người đang ôn TOPIK có cần lo không?",
        paragraphs: [
          "**Chưa cần.** Các kỳ năm 2027 vẫn theo cấu trúc hiện tại: TOPIK I gồm Nghe, Đọc; TOPIK II gồm Nghe, Viết, Đọc. Kế hoạch mới chỉ áp dụng từ 2029 và còn chờ khung đề chính thức. Luyện đề các kỳ đã công bố vẫn là cách ôn sát nhất cho tới lúc đó.",
        ],
      },
    ],
    faq: [
      { q: "Khi nào TOPIK dùng AI chấm bài?", a: "Theo kế hoạch, **từ năm 2029**, sau một năm thử nghiệm vào 2028. AI chỉ chấm sơ bộ, giám khảo vẫn chấm lại." },
      { q: "Có được thi TOPIK tại nhà không?", a: "Kế hoạch có **TOPIK Home Test**, mở dần từ các bài cấp thấp **không dùng cho xét tuyển hay visa**. Chưa có ngày áp dụng cụ thể." },
      { q: "Đề TOPIK năm 2027 có thay đổi không?", a: "Không. Năm 2027 vẫn giữ cấu trúc hiện tại; thay đổi lớn dự kiến từ 2029." },
    ],
    sources: [SOURCES.joongangAi2029, SOURCES.koreaTimesAi, SOURCES.joongang2027],
  },
  {
    slug: "gian-lan-topik-cam-thi-5-nam",
    category: "tin-tuc",
    title: "Gian lận TOPIK bị cấm thi 5 năm: những hành vi nào bị phạt?",
    description: "Hàn Quốc nâng mức phạt gian lận TOPIK: thi hộ, lộ đề, giả giấy tờ hay dùng thiết bị AI có thể bị cấm thi 5 năm. Danh sách hành vi, mức phạt và giấy tờ được chấp nhận từ 2027.",
    date: "2026-12-06",
    updated: "2026-12-06",
    author: "Đội ngũ HaechiVN",
    cta: { href: "/topik/archive", label: "Luyện đề TOPIK" },
    sections: [
      {
        paragraphs: [
          "Từ năm **2027**, gian lận TOPIK nặng như **thi hộ, làm lộ đề, giả giấy tờ** sẽ bị **cấm thi 5 năm** (trước đây thi hộ bị cấm 4 năm). Trong thời gian bị cấm, thí sinh cũng **không được dùng kết quả TOPIK để nộp vào trường**. Số vụ gian lận đã tăng từ **331 vụ (2021) lên 606 vụ (2025)**.",
        ],
      },
      {
        heading: "Hành vi nào bị cấm thi bao lâu?",
        paragraphs: [],
        table: {
          head: ["Hành vi", "Mức phạt"],
          rows: [
            ["Thi hộ người khác", "Cấm thi **5 năm**"],
            ["Làm lộ đề thi", "Cấm thi **5 năm**"],
            ["Dùng giấy tờ tùy thân giả", "Cấm thi **5 năm**"],
            ["Dùng thiết bị AI trong giờ thi để gian lận", "Cấm thi **5 năm**"],
            ["Mang theo thiết bị AI (kính, tai nghe…)", "Cấm thi **2 năm**"],
          ],
        },
      },
      {
        heading: "Mang những gì vào phòng thi TOPIK là vi phạm?",
        paragraphs: ["Theo thông báo kỳ 110 của NIIED, các thiết bị sau **không được mang vào phòng thi** và phải nộp cho giám thị trước giờ thi; giữ lại hoặc cất riêng có thể bị xử lý là gian lận, kể cả trong giờ nghỉ:"],
        items: [
          "Mọi loại **đồng hồ đeo tay** (cả đồng hồ kim lẫn điện tử) và **đồng hồ thông minh**.",
          "**Kính thông minh**, **tai nghe**, **sạc dự phòng**, **thuốc lá điện tử** và mọi thiết bị điện tử, liên lạc khác.",
        ],
      },
      {
        heading: "Giấy tờ đi thi TOPIK có gì thay đổi?",
        paragraphs: [
          "Hàn Quốc dự kiến **chỉ chấp nhận hộ chiếu và thẻ đăng ký người nước ngoài bản cứng**, đồng thời đặt thêm máy dò sóng để phát hiện kính và tai nghe AI. Với kỳ thi tại Hàn Quốc, **tên tiếng Anh trên phiếu dự thi phải khớp hoàn toàn với giấy tờ**, sai một phần cũng không được vào thi. Thi tại Việt Nam thì làm theo hướng dẫn của IIG Việt Nam cho từng kỳ.",
        ],
      },
      {
        heading: "Vì sao Hàn Quốc siết gian lận TOPIK?",
        paragraphs: [
          "TOPIK ngày càng quan trọng với **du học, visa và việc làm**, nên gian lận cũng tăng: tháng 7/2026, cảnh sát Hàn Quốc bắt hơn 10 người thi hộ hoặc dùng tai nghe gian lận; năm trước đó đã phát hiện thí sinh dùng kính thông minh. NIIED cũng cảnh báo các quảng cáo trên mạng xã hội hứa \"thi hộ\", \"bao đỗ\" là lừa đảo và vi phạm pháp luật.",
        ],
      },
    ],
    faq: [
      { q: "Thi hộ TOPIK bị phạt thế nào?", a: "Bị **cấm thi 5 năm** từ 2027 (trước đây 4 năm), và không được dùng kết quả TOPIK nộp hồ sơ trong thời gian bị cấm." },
      { q: "Mang đồng hồ vào phòng thi TOPIK được không?", a: "Không. Mọi loại đồng hồ, kể cả đồng hồ kim, phải nộp cho giám thị trước giờ thi." },
      { q: "Quy định cấm thi 5 năm áp dụng từ khi nào?", a: "Từ **năm 2027**, sau khi Hàn Quốc sửa nghị định thi hành Luật Giáo dục đại học. Chưa có ngày áp dụng cụ thể." },
    ],
    sources: [SOURCES.koreaTimesCheat, SOURCES.joongang2027, SOURCES.topik110],
  },
  {
    slug: "topik-la-gi",
    category: "ky-thi",
    title: "TOPIK là gì? Các cấp, thang điểm, lệ phí và hiệu lực chứng chỉ",
    description: "TOPIK là kỳ thi năng lực tiếng Hàn chính thức của Hàn Quốc, gồm TOPIK I (cấp 1–2) và TOPIK II (cấp 3–6). Thang điểm từng cấp, hình thức thi giấy và thi máy, lệ phí và thời hạn chứng chỉ.",
    date: "2026-12-06",
    updated: "2026-12-06",
    author: "Đội ngũ HaechiVN",
    cta: { href: "/topik/archive", label: "Luyện đề TOPIK" },
    sections: [
      {
        paragraphs: [
          "**TOPIK** (Test of Proficiency in Korean, 한국어능력시험) là kỳ thi năng lực tiếng Hàn chính thức dành cho người nước ngoài, do **Viện Giáo dục Quốc tế Quốc gia Hàn Quốc (NIIED)** tổ chức từ năm 1997. Bài thi chia thành **TOPIK I** (cấp 1–2) và **TOPIK II** (cấp 3–6); chứng chỉ có hiệu lực **2 năm**.",
        ],
      },
      {
        heading: "TOPIK có mấy cấp và bao nhiêu điểm thì đạt?",
        paragraphs: ["Bạn không chọn cấp khi đăng ký mà chọn **bài TOPIK I hoặc TOPIK II**; cấp được xét theo tổng điểm:"],
        table: {
          head: ["Bài thi", "Cấp", "Điểm", "Trình độ"],
          rows: [
            ["TOPIK I", "**Cấp 1**", "80–139 / 200", "Sơ cấp"],
            ["TOPIK I", "**Cấp 2**", "140–200 / 200", "Sơ cấp"],
            ["TOPIK II", "**Cấp 3**", "120–149 / 300", "Trung cấp"],
            ["TOPIK II", "**Cấp 4**", "150–189 / 300", "Trung cấp"],
            ["TOPIK II", "**Cấp 5**", "190–229 / 300", "Cao cấp"],
            ["TOPIK II", "**Cấp 6**", "230–300 / 300", "Cao cấp"],
          ],
        },
      },
      {
        heading: "Bài thi TOPIK gồm những phần nào?",
        paragraphs: [],
        items: [
          "**TOPIK I**: Nghe 30 câu và Đọc 40 câu, đều trắc nghiệm, thi 100 phút.",
          "**TOPIK II**: Nghe 50 câu, **Viết 4 câu** (câu 51–54), Đọc 50 câu; mỗi phần 100 điểm, thi trong hai tiết (110 phút và 70 phút).",
        ],
      },
      {
        heading: "Thi giấy (PBT) và thi máy (IBT) khác nhau thế nào?",
        paragraphs: [],
        items: [
          "**PBT** là thi trên giấy; điểm có sau khoảng **6–8 tuần**.",
          "**IBT** là thi trên máy tính, tại Việt Nam thi ở các điểm của IIG; điểm có sau khoảng **3 tuần**.",
          "Ngoài ra còn **bài thi Nói (말하기 평가)**, hiện chỉ tổ chức tại Hàn Quốc.",
        ],
      },
      {
        heading: "Lệ phí thi TOPIK là bao nhiêu?",
        paragraphs: [
          "Tại Hàn Quốc, lệ phí thi giấy kỳ 110 là **40.000 won (TOPIK I)** và **55.000 won (TOPIK II)**. Tại Việt Nam, lệ phí do **IIG Việt Nam** công bố khi mở đăng ký từng kỳ và thu bằng VNĐ.",
        ],
      },
      {
        heading: "TOPIK dùng để làm gì?",
        paragraphs: [],
        items: [
          "**Du học Hàn Quốc**: hệ đại học thường yêu cầu **TOPIK cấp 3 trở lên**.",
          "**Miễn thi Ngoại ngữ tốt nghiệp THPT** tại Việt Nam với **TOPIK cấp 3 trở lên** (từ 24/4/2026).",
          "Xin **visa, định cư và việc làm** ở Hàn Quốc, hoặc làm việc tại doanh nghiệp Hàn ở Việt Nam.",
        ],
      },
    ],
    faq: [
      { q: "TOPIK 3 bao nhiêu điểm?", a: "TOPIK cấp 3 là từ **120 đến 149 điểm** bài TOPIK II (trên 300 điểm)." },
      { q: "Chứng chỉ TOPIK có hiệu lực bao lâu?", a: "**2 năm** kể từ ngày công bố kết quả." },
      { q: "Mới học nên thi TOPIK I hay TOPIK II?", a: "Mới học khoảng 6 tháng tới 1 năm thì thi **TOPIK I**. Muốn du học hoặc cần cấp 3 trở lên thì phải thi **TOPIK II**." },
      { q: "TOPIK là viết tắt của gì?", a: "Test of Proficiency in Korean, tiếng Hàn là **한국어능력시험** (kỳ thi năng lực tiếng Hàn)." },
    ],
    sources: [SOURCES.topik, SOURCES.topik110, SOURCES.nhandanMienThi],
  },
  {
    slug: "cach-viet-topik-cau-53-54",
    category: "meo-hoc",
    title: "Cách viết TOPIK câu 53, 54: 6 lỗi khiến bài Viết mất điểm",
    description: "Câu 53 và 54 chiếm 80/100 điểm phần Viết TOPIK II. Đủ số chữ, không chép lại đề, dùng văn viết -다 và trả lời đủ ý: những điều giám khảo nhìn vào đầu tiên.",
    date: "2026-12-06",
    updated: "2026-12-06",
    author: "Đội ngũ HaechiVN",
    cta: { href: "/topik/viet", label: "Luyện Viết TOPIK" },
    sections: [
      {
        paragraphs: [
          "Phần Viết TOPIK II có 100 điểm, trong đó **câu 53 (30 điểm)** và **câu 54 (50 điểm)** chiếm **80 điểm**. Hai câu này thường mất điểm vì những lỗi giống nhau: **viết thiếu chữ**, **chép lại câu trong đề**, dùng đuôi câu nói **-요/-습니다** thay vì văn viết **-다**, và **bỏ sót ý** đề yêu cầu.",
        ],
      },
      {
        heading: "Câu 53 và 54 yêu cầu gì?",
        paragraphs: [],
        table: {
          head: ["Câu", "Dạng bài", "Độ dài", "Điểm"],
          rows: [
            ["51, 52", "Điền câu vào chỗ trống", "1 câu mỗi chỗ", "10 + 10"],
            ["53", "Mô tả biểu đồ, số liệu", "200–300 chữ", "30"],
            ["54", "Nghị luận theo đề", "600–700 chữ", "50"],
          ],
        },
      },
      {
        heading: "6 lỗi khiến bài Viết TOPIK mất điểm",
        paragraphs: [],
        items: [
          "**Viết thiếu chữ.** Bài dưới độ dài yêu cầu bị trừ nặng dù ngữ pháp tốt. Một bài chia sẻ trên r/Korean gần đây, kể lại lời người mẹ là giám khảo chấm TOPIK, cũng nói bài quá ngắn thường không được đọc kỹ.",
          "**Chép nguyên câu trong đề.** Hãy **diễn đạt lại bằng từ của mình**, kể cả với ý đơn giản; chép nguyên câu đề không thể hiện năng lực viết.",
          "**Dùng đuôi câu nói.** Bài Viết dùng **văn viết -다 (-ㄴ다/는다)**, không dùng -요 hay -습니다.",
          "**Bỏ sót ý.** Câu 54 thường hỏi 2–3 ý; mỗi ý nên có một đoạn riêng. Câu 53 phải nói đủ số liệu chính và xu hướng trong biểu đồ.",
          "**Không chia đoạn.** Bài 600–700 chữ nên có mở bài, 2–3 đoạn thân bài và kết bài; giám khảo đọc theo cấu trúc.",
          "**Sai cách viết trên giấy ô vuông (원고지).** Mỗi ô một chữ, đầu đoạn lùi một ô, dấu câu chiếm ô riêng.",
        ],
      },
      {
        heading: "Nên luyện câu 53, 54 thế nào?",
        paragraphs: [
          "Học **khung bài và mẫu câu nối** trước (ví dụ 반면에, 따라서, 이처럼), rồi viết theo đề các kỳ đã công bố, **bấm giờ** khoảng 50 phút cho cả phần Viết. Sau mỗi bài, đếm số chữ, đối chiếu đủ ý với đề và ghi lại những từ vựng chưa biết để ôn bằng flashcard.",
        ],
      },
    ],
    faq: [
      { q: "Câu 54 TOPIK viết bao nhiêu chữ?", a: "Từ **600 đến 700 chữ**, viết trên giấy ô vuông (원고지)." },
      { q: "Câu 53 TOPIK bao nhiêu điểm?", a: "Câu 53 được **30 điểm**, câu 54 được **50 điểm**; câu 51 và 52 mỗi câu 10 điểm." },
      { q: "Bài Viết TOPIK có được dùng đuôi -습니다 không?", a: "Không nên. Câu 53, 54 dùng **văn viết -다**; dùng đuôi câu nói sẽ bị trừ điểm." },
    ],
    sources: [SOURCES.redditGrader, SOURCES.topik],
  },
  {
    slug: "nguoi-viet-thi-topik-nhieu-nhat",
    category: "tin-tuc",
    title: "Người Việt thi TOPIK nhiều nhất ngoài Hàn Quốc: 85.896 thí sinh năm 2025",
    description: "Năm 2025, Việt Nam có 85.896 thí sinh TOPIK, đông nhất trong các nước tổ chức thi ở nước ngoài. Số liệu thí sinh qua các năm và vì sao tiếng Hàn ngày càng hút người Việt.",
    date: "2026-12-06",
    updated: "2026-12-06",
    author: "Đội ngũ HaechiVN",
    cta: { href: "/flashcards", label: "Bắt đầu học tiếng Hàn" },
    sections: [
      {
        paragraphs: [
          "Năm 2025, **85.896 người Việt** đăng ký thi TOPIK, **đông nhất trong các nước tổ chức thi ở nước ngoài** và chiếm khoảng **15%** trong tổng số 566.665 thí sinh toàn cầu, theo Bộ Giáo dục Hàn Quốc (dẫn qua Korea Times).",
        ],
      },
      {
        heading: "Số thí sinh TOPIK tăng nhanh thế nào?",
        paragraphs: [],
        table: {
          head: ["Năm", "Thí sinh toàn cầu"],
          rows: [
            ["1997 (kỳ đầu)", "dưới 3.000, ở 4 nước"],
            ["2018", "khoảng 329.000"],
            ["2023", "421.812"],
            ["2024", "493.287"],
            ["2025", "566.665"],
          ],
        },
      },
      {
        heading: "Vì sao người Việt học tiếng Hàn ngày càng nhiều?",
        paragraphs: [],
        items: [
          "**Du học**: Việt Nam là một trong hai nước gửi nhiều sinh viên sang Hàn Quốc nhất, cùng với Trung Quốc.",
          "**Tốt nghiệp THPT**: từ 24/4/2026, **TOPIK cấp 3** được miễn thi môn Ngoại ngữ khi xét tốt nghiệp THPT.",
          "**Trường phổ thông**: tiếng Hàn được dạy ở **169 trường** tại Việt Nam với khoảng **33.000 học sinh** (theo VnExpress).",
          "**Việc làm**: doanh nghiệp Hàn Quốc tại Việt Nam và các chương trình lao động sang Hàn đều cần chứng chỉ tiếng Hàn.",
        ],
      },
      {
        heading: "Bắt đầu học tiếng Hàn từ đâu để thi TOPIK?",
        paragraphs: [
          "Học **bảng chữ cái Hangul** trong vài ngày đầu, sau đó học đều **5–10 từ mới mỗi ngày** bằng flashcard lặp lại ngắt quãng, song song với ngữ pháp sơ cấp. Sau khoảng 6 tháng tới 1 năm học đều, bạn có thể thử sức với **TOPIK I** bằng đề các kỳ đã công bố.",
        ],
      },
    ],
    faq: [
      { q: "Việt Nam có bao nhiêu người thi TOPIK?", a: "Năm 2025 có **85.896** thí sinh Việt Nam, đông nhất trong các nước tổ chức thi ngoài Hàn Quốc." },
      { q: "Mỗi năm có bao nhiêu người thi TOPIK trên thế giới?", a: "Năm 2025 có **566.665** thí sinh; tới tháng 9/2026 đã có 564.606 người, và Hàn Quốc dự kiến vượt 1 triệu vào năm 2030." },
    ],
    sources: [SOURCES.koreaTimesVietnam, SOURCES.vnexpressVietnam, SOURCES.koreaTimesAi],
  },
  {
    slug: "lich-thi-topik-2027",
    category: "ky-thi",
    title: "Lịch thi TOPIK 2027 tại Việt Nam: ngày thi, ngày có điểm từng kỳ",
    description: "Lịch thi TOPIK 2027: kỳ đầu tiên tại Việt Nam là PBT 111 ngày 11/4/2027. Ngày thi, ngày có điểm của 5 kỳ PBT 2027, lịch IBT, kỳ 110 chỉ thi tại Hàn Quốc và cách chọn kỳ thi.",
    date: "2026-12-06",
    updated: "2026-12-06",
    author: "Đội ngũ HaechiVN",
    cta: { href: "/topik/archive", label: "Luyện đề TOPIK" },
    sections: [
      {
        paragraphs: [
          "**Lịch thi TOPIK 2027** đã được NIIED công bố: ở nước ngoài có **5 kỳ thi giấy (PBT 111–115)**, kỳ đầu tiên thi ngày **11/4/2027** theo lịch khu vực châu Á (gồm Việt Nam). Kỳ 110 ngày 10/1/2027 và IBT 17 ngày 20/2/2027 **chỉ thi tại Hàn Quốc**. Thời gian đăng ký tại Việt Nam do **IIG Việt Nam** công bố sau.",
        ],
      },
      {
        heading: "Lịch thi TOPIK 2027 tại Việt Nam (thi giấy PBT)",
        paragraphs: [
          "Theo thông báo lịch thi nước ngoài năm 2027 của NIIED (11/11/2026), khu vực **châu Á, một phần châu Âu và châu Đại Dương** thi vào **Chủ nhật**. Năm 2026, Việt Nam thi đúng theo lịch khu vực này ở cả 5 kỳ PBT:",
        ],
        table: {
          head: ["Kỳ thi", "Ngày thi (châu Á)", "Ngày có điểm"],
          rows: [
            ["**TOPIK 111**", "Chủ nhật 11/04/2027", "31/05/2027"],
            ["**TOPIK 112**", "Chủ nhật 16/05/2027", "24/06/2027"],
            ["**TOPIK 113**", "Chủ nhật 04/07/2027", "12/08/2027"],
            ["**TOPIK 114**", "Chủ nhật 17/10/2027", "09/12/2027"],
            ["**TOPIK 115**", "Chủ nhật 14/11/2027", "23/12/2027"],
          ],
        },
        items: [
          "NIIED sẽ công bố **danh sách nước tổ chức và nơi nhận đăng ký** trong **tháng 1/2027**; tại Việt Nam, đơn vị nhận đăng ký là **IIG Việt Nam**.",
          "**Thời gian đăng ký 2027 tại Việt Nam chưa có.** Năm 2026, IIG mở đăng ký khoảng **2–3 tháng trước ngày thi** (ví dụ kỳ 105 thi 12/4, đăng ký 27/1–3/2), nên kỳ 111 nhiều khả năng mở đăng ký vào **cuối tháng 1 hoặc đầu tháng 2/2027**.",
        ],
      },
      {
        heading: "Kỳ TOPIK 110 (tháng 1/2027) có thi ở Việt Nam không?",
        paragraphs: ["Không. **TOPIK 110** chỉ tổ chức tại Hàn Quốc. Thông tin chính thức từ NIIED:"],
        items: [
          "Ngày thi: **Chủ nhật 10/01/2027**.",
          "Đăng ký trực tuyến tại Hàn Quốc: **08/12 – 14/12/2026**, chia theo vùng, mỗi ngày 10:00–16:00.",
          "Lệ phí tại Hàn Quốc: **TOPIK I 40.000 won**, **TOPIK II 55.000 won**.",
          "Ngày có điểm: **04/02/2027** (15:00 giờ Hàn Quốc).",
        ],
      },
      {
        heading: "Lịch thi TOPIK IBT 2027 (thi trên máy)",
        paragraphs: [
          "Năm 2027 có **6 kỳ IBT** và 3 kỳ thi nói. Theo Korea JoongAng Daily, **IBT 17 (20/02/2027) chỉ thi tại Hàn Quốc**, 5 kỳ còn lại thi cả trong và ngoài nước. Ngày thi IBT 18–22 dưới đây lấy từ các trang tổng hợp; mình chưa đối chiếu được với thông báo IBT chính thức, và IIG chưa công bố lịch IBT 2027 tại Việt Nam:",
        ],
        table: {
          head: ["Kỳ thi", "Ngày thi", "Ghi chú"],
          rows: [
            ["IBT 17", "20/02/2027", "Chỉ tại Hàn Quốc"],
            ["IBT 18", "20/03/2027", "Chờ IIG xác nhận"],
            ["IBT 19", "12/06/2027", "Chờ IIG xác nhận"],
            ["IBT 20", "28/08/2027", "Chờ IIG xác nhận"],
            ["IBT 21", "23/10/2027", "Chờ IIG xác nhận"],
            ["IBT 22", "27/11/2027", "Chờ IIG xác nhận"],
          ],
        },
      },
      {
        heading: "Giờ thi TOPIK tại Việt Nam",
        paragraphs: ["Giờ thi theo IIG Việt Nam. Đến muộn hơn giờ có mặt là **không được vào phòng thi**:"],
        table: {
          head: ["Bài thi", "Giờ thi", "Có mặt trước"],
          rows: [
            ["TOPIK I (PBT)", "09:40 – 11:20", "30 phút"],
            ["TOPIK II (PBT)", "12:50 – 16:20", "30 phút"],
            ["TOPIK I (IBT)", "09:30 – 10:40", "40 phút"],
            ["TOPIK II (IBT)", "13:00 – 15:05", "40 phút"],
          ],
        },
      },
      {
        heading: "Nên chọn kỳ thi TOPIK nào?",
        paragraphs: ["Chọn kỳ thi theo **ngày cần có điểm**, không theo ngày thi:"],
        items: [
          "**Thi giấy (PBT)**: điểm có sau khoảng **6–8 tuần** (kỳ 105 thi 12/4, có điểm 29/5).",
          "**Thi máy (IBT)**: điểm có sau khoảng **3 tuần** (IBT 12 thi 21/3, có điểm 10/4), hợp khi sát hạn nộp hồ sơ.",
          "Cần nộp hồ sơ du học kỳ tháng 9: nhắm **PBT 111 hoặc 112** để có điểm trước tháng 7; kỳ 113 (điểm 12/8) thường đã muộn.",
          "Đăng ký **ngay ngày đầu mở cổng**: năm 2026 mỗi kỳ chỉ mở đăng ký khoảng một tuần.",
        ],
      },
    ],
    faq: [
      { q: "Lịch thi TOPIK 2027 tại Việt Nam có chưa?", a: "NIIED đã công bố ngày thi PBT 2027 cho khu vực châu Á: **11/4, 16/5, 4/7, 17/10 và 14/11/2027**. Danh sách nước tổ chức công bố tháng 1/2027; thời gian đăng ký tại Việt Nam do **IIG Việt Nam** thông báo sau." },
      { q: "Kỳ thi TOPIK đầu tiên năm 2027 ở Việt Nam là khi nào?", a: "Dự kiến là **TOPIK 111 ngày 11/4/2027**. Kỳ 110 (10/1/2027) và IBT 17 (20/2/2027) chỉ thi tại Hàn Quốc." },
      { q: "Thi TOPIK bao lâu thì có kết quả?", a: "Thi giấy khoảng **6–8 tuần**, thi máy (IBT) khoảng **3 tuần** sau ngày thi." },
      { q: "Đăng ký thi TOPIK ở Việt Nam ở đâu?", a: "Đăng ký trực tuyến qua **IIG Việt Nam** (topik.iigvietnam.com) trong thời gian mở cổng của từng kỳ; lệ phí xem trên trang IIG khi đăng ký." },
    ],
    sources: [SOURCES.topikPbt2027, SOURCES.topik110, SOURCES.joongang2027, SOURCES.iigSchedule],
  },
  {
    slug: "lich-thi-topik-2026",
    category: "ky-thi",
    title: "Lịch thi TOPIK 2026 tại Việt Nam: 10 kỳ thi, ngày đăng ký và ngày có điểm",
    description: "Lịch thi TOPIK 2026 tại Việt Nam theo IIG: 5 kỳ thi giấy (PBT 105–109) và 5 kỳ thi máy (IBT 12–16), thời gian đăng ký, ngày có điểm và giờ thi.",
    date: "2026-12-06",
    updated: "2026-12-06",
    author: "Đội ngũ HaechiVN",
    cta: { href: "/topik/archive", label: "Luyện đề TOPIK" },
    sections: [
      {
        paragraphs: [
          "Năm 2026, Việt Nam có **10 kỳ thi TOPIK**: 5 kỳ thi giấy (**PBT 105–109**) và 5 kỳ thi máy (**IBT 12–16**), đăng ký qua **IIG Việt Nam**. Tất cả các kỳ **đã thi xong**; còn chờ điểm **PBT 108 (10/12)**, **IBT 16 (18/12)** và **PBT 109 (22/12/2026)**. Kỳ tiếp theo tại Việt Nam là PBT 111 ngày 11/4/2027.",
        ],
      },
      {
        heading: "Lịch thi TOPIK 2026 tại Việt Nam",
        paragraphs: ["Theo bảng của **IIG Việt Nam**, tất cả các kỳ 2026 đã **đóng đăng ký**. Lịch đầy đủ cả thi giấy (PBT) và thi máy (IBT):"],
        table: {
          head: ["Kỳ thi", "Ngày thi", "Đăng ký tại IIG", "Ngày có điểm"],
          rows: [
            ["PBT 105", "12/04/2026", "27/01 – 03/02", "29/05/2026"],
            ["PBT 106", "17/05/2026", "03/03 – 10/03", "25/06/2026"],
            ["PBT 107", "05/07/2026", "14/04 – 21/04", "13/08/2026"],
            ["PBT 108", "18/10/2026", "08/07 – 15/07", "**10/12/2026**"],
            ["PBT 109", "15/11/2026", "19/08 – 26/08", "**22/12/2026**"],
            ["IBT 12", "21/03/2026", "06/01 – 12/01", "10/04/2026"],
            ["IBT 13", "13/06/2026", "26/03 – 01/04", "03/07/2026"],
            ["IBT 14", "12/09/2026", "25/06 – 01/07", "02/10/2026"],
            ["IBT 15", "24/10/2026", "04/09 – 09/09", "13/11/2026"],
            ["IBT 16", "28/11/2026", "17/09 – 23/09", "**18/12/2026**"],
          ],
        },
      },
      {
        heading: "Giờ thi TOPIK tại Việt Nam",
        paragraphs: ["Giờ thi theo IIG Việt Nam. Đến muộn hơn giờ có mặt là **không được vào phòng thi**:"],
        table: {
          head: ["Bài thi", "Giờ thi", "Có mặt trước"],
          rows: [
            ["TOPIK I (PBT)", "09:40 – 11:20", "30 phút"],
            ["TOPIK II (PBT)", "12:50 – 16:20", "30 phút"],
            ["TOPIK I (IBT)", "09:30 – 10:40", "40 phút"],
            ["TOPIK II (IBT)", "13:00 – 15:05", "40 phút"],
          ],
        },
      },
    ],
    faq: [
      { q: "Năm 2026 Việt Nam có mấy kỳ thi TOPIK?", a: "**10 kỳ**: 5 kỳ thi giấy (PBT 105–109) và 5 kỳ thi máy (IBT 12–16)." },
      { q: "Khi nào có điểm TOPIK 109?", a: "Điểm TOPIK 109 (thi 15/11/2026) công bố ngày **22/12/2026**." },
      { q: "Kỳ TOPIK 104 và IBT 11 có thi ở Việt Nam không?", a: "Không. TOPIK 104 (11/1/2026) và IBT 11 (28/2/2026) chỉ tổ chức tại Hàn Quốc." },
    ],
    sources: [SOURCES.iigSchedule, SOURCES.topikSchedule2026],
  },
  {
    slug: "tong-hop-de-thi-topik-cac-ky",
    category: "ky-thi",
    title: "Đề thi TOPIK các kỳ có đáp án: 12 kỳ TOPIK I, II (kỳ 35–102)",
    description: "Tổng hợp 12 kỳ đề TOPIK I và TOPIK II đã công bố, từ kỳ 35 (2014) đến kỳ 102 (2025), có đáp án và audio. Kèm cấu trúc đề, điểm đạt từng cấp và cách luyện đề.",
    date: "2026-12-06",
    updated: "2026-12-06",
    author: "Đội ngũ HaechiVN",
    cta: { href: "/topik/archive", label: "Luyện đề TOPIK" },
    sections: [
      {
        paragraphs: [
          "Hiện có **12 kỳ đề TOPIK đã công bố** theo cấu trúc mới, từ **kỳ 35 (2014)** đến **kỳ 102 (2025)**, mỗi kỳ gồm cả **TOPIK I** (cấp 1–2) và **TOPIK II** (cấp 3–6), có đáp án và file nghe. Dưới đây là bảng các kỳ, cấu trúc đề, điểm đạt từng cấp và thứ tự luyện đề hợp lý.",
        ],
      },
      {
        heading: "Đề thi TOPIK các kỳ đã công bố gồm những kỳ nào?",
        paragraphs: ["Bảng dưới liệt kê từ mới nhất đến cũ nhất. Kỳ không có trong bảng là kỳ chưa được công bố đề. Tất cả đều luyện được trực tiếp trên HaechiVN, có chấm điểm và đáp án:"],
        table: {
          head: ["Kỳ thi", "Năm", "TOPIK I", "TOPIK II (trắc nghiệm)"],
          rows: [
          ["Kỳ 102", "2025", "70 câu", "100 câu"],
          ["Kỳ 96", "2024", "70 câu", "100 câu"],
          ["Kỳ 91", "2023", "70 câu", "100 câu"],
          ["Kỳ 83", "2022", "70 câu", "100 câu"],
          ["Kỳ 64", "2019", "70 câu", "100 câu"],
          ["Kỳ 60", "2018", "70 câu", "100 câu"],
          ["Kỳ 52", "2017", "70 câu", "100 câu"],
          ["Kỳ 47", "2016", "70 câu", "100 câu"],
          ["Kỳ 41", "2015", "70 câu", "100 câu"],
          ["Kỳ 37", "2014", "70 câu", "100 câu"],
          ["Kỳ 36", "2014", "70 câu", "100 câu"],
          ["Kỳ 35", "2014", "70 câu", "100 câu"],
          ],
        },
      },
      {
        heading: "Đề TOPIK I và TOPIK II gồm những phần nào?",
        paragraphs: ["Từ kỳ 35 đề giữ cùng một khung, nên **đề cũ vẫn luyện được** cho kỳ thi sắp tới:"],
        items: [
          "**TOPIK I**: 70 câu trắc nghiệm (Nghe 30 câu, Đọc 40 câu), mỗi phần 100 điểm, tổng 200 điểm, thi trong 100 phút.",
          "**TOPIK II**: Nghe 50 câu, **Viết 4 câu** (câu 51–54), Đọc 50 câu, mỗi phần 100 điểm, tổng 300 điểm. Tiết 1 là Nghe + Viết (110 phút), tiết 2 là Đọc (70 phút).",
          "Phần Viết TOPIK II: câu 51–52 điền câu vào chỗ trống, câu 53 viết **200–300 chữ** mô tả biểu đồ, câu 54 viết bài nghị luận **600–700 chữ**.",
        ],
      },
      {
        heading: "Bao nhiêu điểm thì đạt từng cấp TOPIK?",
        paragraphs: ["Cấp được xét theo **tổng điểm** cả bài. Làm xong một đề, cộng điểm rồi đối chiếu bảng này để biết mình đang ở cấp nào:"],
        table: {
          head: ["Bài thi", "Cấp", "Điểm tối thiểu"],
          rows: [
            ["TOPIK I", "Cấp 1", "80 / 200"],
            ["TOPIK I", "Cấp 2", "140 / 200"],
            ["TOPIK II", "Cấp 3", "120 / 300"],
            ["TOPIK II", "Cấp 4", "150 / 300"],
            ["TOPIK II", "Cấp 5", "190 / 300"],
            ["TOPIK II", "Cấp 6", "230 / 300"],
          ],
        },
      },
      {
        heading: "Nên luyện đề TOPIK theo thứ tự nào?",
        paragraphs: [
          "Bắt đầu bằng **đề cũ** (kỳ 35–64) để quen dạng câu hỏi, chưa cần bấm giờ. Khi đã quen, chuyển sang **thi thử bấm giờ đúng thời lượng** với các kỳ gần đây. Giữ lại **đề mới nhất** (kỳ 96, kỳ 102) để làm bài thi thử cuối cùng trước ngày thi, vì đó là đề gần với văn phong ra đề hiện nay nhất.",
        ],
      },
      {
        heading: "Luyện đề thế nào để lên điểm nhanh?",
        paragraphs: ["Làm nhiều đề mà không xem lại câu sai thì điểm gần như đứng yên. Sau mỗi đề:"],
        items: [
          "Chấm điểm và **ghi câu sai theo dạng câu hỏi** (chọn tranh, điền ngữ pháp, tìm ý chính…), để biết dạng nào yếu nhất rồi luyện riêng dạng đó.",
          "Với phần Nghe, **nghe lại kèm transcript** những câu sai, không chỉ xem đáp án.",
          "Đưa **từ vựng gặp trong câu sai** vào flashcard và ôn theo lặp lại ngắt quãng, vì phần lớn câu sai ở phần Đọc là do không biết từ.",
          "Phần Viết luyện riêng từng câu 51–54: câu 53 và 54 có khung bài cố định, học khung trước rồi mới tập viết đủ số chữ.",
        ],
      },
      {
        heading: "Những lỗi hay gặp khi luyện đề TOPIK",
        paragraphs: [],
        items: [
          "**Chỉ làm đề, không chữa**: làm 10 đề mà không xem lại câu sai không hiệu quả bằng 3 đề được chữa kỹ.",
          "**Không bấm giờ**: nhiều người làm đúng khi có thời gian nhưng thiếu giờ ở phần Đọc trong phòng thi.",
          "**Bỏ qua phần Viết** khi thi TOPIK II: bốn câu Viết chiếm 100 điểm, ngang cả phần Nghe.",
          "**Dùng hết đề mới quá sớm**: còn ít đề lạ để thi thử sát ngày thi.",
        ],
      },
    ],
    faq: [
      { q: "Kỳ TOPIK mới nhất đã công bố đề là kỳ nào?", a: "Trong danh sách trên, kỳ mới nhất là **kỳ 102 (năm 2025)**, có cả đề TOPIK I và TOPIK II." },
      { q: "Đề thi TOPIK các kỳ có được công bố không?", a: "Có. **NIIED** (đơn vị tổ chức TOPIK) công bố đề, audio và đáp án của **một số kỳ** trên trang chính thức topik.go.kr; không phải kỳ nào cũng được công bố." },
      { q: "Đề TOPIK cũ (kỳ 35–64) còn dùng để luyện được không?", a: "Được. Từ **kỳ 35 (2014)** đề giữ cùng cấu trúc TOPIK I/TOPIK II và cùng các dạng câu hỏi, nên đề cũ vẫn sát với đề hiện nay." },
      { q: "TOPIK I bao nhiêu điểm thì đỗ?", a: "TOPIK I đạt **cấp 1 từ 80 điểm** và **cấp 2 từ 140 điểm** trên tổng 200 điểm." },
      { q: "TOPIK II bao nhiêu điểm thì đạt cấp 3, cấp 4?", a: "TOPIK II đạt **cấp 3 từ 120 điểm**, **cấp 4 từ 150 điểm**, cấp 5 từ 190 điểm và cấp 6 từ 230 điểm trên tổng 300 điểm." },
      { q: "Chứng chỉ TOPIK có hiệu lực bao lâu?", a: "Chứng chỉ TOPIK có hiệu lực **2 năm** kể từ ngày công bố kết quả." },
    ],
    sources: [SOURCES.topik],
  },
  {
    slug: "moi-ngay-hoc-bao-nhieu-tu-vung-tieng-han",
    category: "meo-hoc",
    title: "Mỗi ngày nên học bao nhiêu từ vựng tiếng Hàn?",
    description: "Người mới nên bắt đầu với 5–10 từ mới mỗi ngày và ôn ngắn nhiều lần. Vì sao học ít mà đều đi xa hơn học dồn, và cách đặt hạn mức trên HaechiVN.",
    date: "2026-12-06",
    updated: "2026-12-06",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        paragraphs: [
          "Người mới học tiếng Hàn nên bắt đầu với **khoảng 5–10 từ mới mỗi ngày**, ôn lại bằng flashcard theo lịch **lặp lại ngắt quãng**. Con số nhỏ nghe chậm, nhưng **giữ được nhịp hằng ngày** quan trọng hơn: sau 3 tháng học đều 5 từ mỗi ngày, bạn đã gặp khoảng 450 từ, nhiều hơn phần lớn những người học dồn rồi bỏ giữa chừng.",
        ],
      },
      {
        heading: "Vì sao học dồn nhiều từ một lúc dễ bỏ cuộc?",
        paragraphs: [
          "Mỗi từ mới hôm nay sẽ quay lại thành thẻ cần ôn trong những ngày và tuần sau. Học 50 từ trong một buổi nghĩa là vài ngày tới phải ôn lại phần lớn số từ đó, cộng thêm từ mới của các ngày tiếp theo. Số thẻ đến hạn dồn lên, mỗi lần mở app là một núi việc, và việc học dừng lại.",
          "Nghiên cứu về trí nhớ cũng cho thấy cùng một thời lượng học, chia ra nhiều buổi cách nhau giúp nhớ lâu hơn học liền một mạch. Đây là **hiệu ứng giãn cách (spacing effect)**, được tổng hợp từ hàng trăm thí nghiệm trong bài tổng quan của Cepeda và cộng sự năm 2006.",
        ],
      },
      {
        heading: "Ôn ngắn nhiều lần trong ngày",
        paragraphs: [
          "Thay vì ôn 100 thẻ một lượt, hãy chia thành **nhiều lượt 5–10 thẻ**. Một lượt ngắn chỉ mất vài phút nên dễ bắt đầu, xong nhanh, và bạn có động lực mở app thêm lần nữa khi rảnh.",
          "Mỗi lần ôn là một lần tự kiểm tra: nhìn từ, cố nhớ nghĩa rồi mới lật thẻ. Việc **cố nhớ lại (retrieval practice)** giúp ghi nhớ tốt hơn đọc lại nhiều lần, theo thí nghiệm của Roediger và Karpicke (2006).",
        ],
      },
      {
        heading: "Đặt hạn mức từ mới trên HaechiVN",
        paragraphs: [
          "Ở màn Học tập, bấm vào **hộp hạn mức** để chỉnh số từ mới và số thẻ ôn mỗi ngày. Dòng \"Mặc định mỗi ngày\" áp cho mọi ngày, còn \"Thêm riêng hôm nay\" chỉ cộng thêm cho hôm nay, hôm sau tự về mức mặc định.",
          "Mới bắt đầu, **đặt 5 từ mới mỗi ngày**. Khi việc ôn hằng ngày đã thành thói quen và số thẻ đến hạn mỗi ngày vẫn nhẹ nhàng, tăng dần lên 10 hoặc 15.",
        ],
      },
    ],
    faq: [
      { q: "Mỗi ngày nên học bao nhiêu từ vựng tiếng Hàn?", a: "Người mới nên bắt đầu với **5–10 từ mới mỗi ngày**. Khi đã ôn đều đặn và số thẻ đến hạn mỗi ngày vẫn nhẹ, có thể tăng lên 10–15 từ." },
      { q: "Học 50 từ một ngày có được không?", a: "Được trong một ngày, nhưng khó giữ lâu: mỗi từ mới sẽ thành thẻ cần ôn trong các ngày sau, nên học dồn làm số thẻ ôn tăng nhanh và dễ khiến bạn bỏ cuộc." },
      { q: "Bỏ lỡ một ngày ôn thì sao?", a: "Thẻ đến hạn vẫn được giữ lại. Trên HaechiVN, **thẻ quá hạn lâu nhất được đưa lên ôn trước**, nên chỉ cần quay lại học tiếp, không phải làm lại từ đầu." },
    ],
    sources: [SOURCES.cepeda, SOURCES.roediger],
  },
  {
    slug: "lap-lai-ngat-quang-la-gi",
    category: "meo-hoc",
    title: "Lặp lại ngắt quãng là gì? Cách ôn từ vựng nhớ lâu",
    description: "Lặp lại ngắt quãng (spaced repetition) là cách ôn lại một từ đúng lúc sắp quên, với khoảng cách giữa các lần ôn tăng dần. HaechiVN dùng thuật toán FSRS để xếp lịch ôn cho từng thẻ.",
    date: "2026-12-06",
    updated: "2026-12-06",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        paragraphs: [
          "**Lặp lại ngắt quãng (spaced repetition)** là phương pháp ôn lại một nội dung đúng vào lúc sắp quên, với **khoảng cách giữa các lần ôn tăng dần**: 1 ngày, rồi vài ngày, rồi vài tuần. Thay vì ôn mọi từ mỗi ngày, bạn chỉ ôn những từ sắp quên, nên nhớ lâu hơn với ít lần ôn hơn.",
        ],
      },
      {
        heading: "Đường cong quên lãng là gì?",
        paragraphs: [
          "Năm 1885, nhà tâm lý học Hermann Ebbinghaus tự học các âm tiết vô nghĩa rồi đo xem mình còn nhớ bao nhiêu sau những khoảng thời gian khác nhau. Kết quả là **đường cong quên lãng**: phần lớn thông tin mới bị quên trong những giờ và ngày đầu, sau đó tốc độ quên chậm lại.",
          "Ebbinghaus cũng thấy **mỗi lần học lại, thông tin bị quên chậm hơn** lần trước. Đó là nền tảng của lặp lại ngắt quãng.",
        ],
      },
      {
        heading: "Vì sao ôn giãn cách hiệu quả hơn ôn dồn?",
        paragraphs: [
          "Với cùng tổng thời gian học, chia thành **nhiều lần ôn cách nhau giúp nhớ lâu hơn** ôn liền một lúc. Hiệu ứng này đã được kiểm chứng qua hàng trăm thí nghiệm, tổng hợp trong bài tổng quan của Cepeda và cộng sự (2006) trên tạp chí Psychological Bulletin.",
          "Khoảng cách tốt nhất phụ thuộc vào việc bạn muốn nhớ trong bao lâu: muốn nhớ càng lâu thì khoảng cách giữa các lần ôn nên càng dài. Tự tính cho từng từ là không thể, nên cần một thuật toán xếp lịch.",
        ],
      },
      {
        heading: "Thuật toán FSRS xếp lịch ôn thế nào?",
        paragraphs: [
          "**FSRS (Free Spaced Repetition Scheduler)** là thuật toán lặp lại ngắt quãng mã nguồn mở, được tích hợp sẵn trong Anki từ phiên bản 23.10. FSRS theo dõi từng thẻ bằng ba con số: **độ khó** của thẻ, **độ bền trí nhớ** (bao lâu thì còn nhớ) và **khả năng nhớ lại** ở thời điểm hiện tại.",
          "Sau mỗi lần ôn, bạn chấm mình nhớ thế nào. FSRS cập nhật ba con số trên rồi chọn ngày ôn tiếp theo, vào lúc khả năng nhớ lại sắp giảm xuống dưới mức mục tiêu.",
        ],
      },
      {
        heading: "HaechiVN áp dụng lặp lại ngắt quãng ra sao?",
        paragraphs: [
          "**HaechiVN dùng FSRS** để tính ngày ôn cho từng thẻ, nên mỗi ngày bạn chỉ cần mở app và ôn những thẻ đến hạn. Thẻ quá hạn lâu nhất được đưa lên trước.",
          "Ở nhiều bộ thẻ, mỗi từ có hai thẻ: **thẻ nhìn từ nhớ nghĩa** và **thẻ gõ lại từ**. Hai thẻ được xếp lịch riêng, nên từ nào nhớ nghĩa nhưng chưa viết được sẽ quay lại sớm hơn.",
        ],
      },
    ],
    faq: [
      { q: "Lặp lại ngắt quãng khác học thuộc lòng thế nào?", a: "Học thuộc lòng thường lặp lại nhiều lần trong một buổi. Lặp lại ngắt quãng chia các lần ôn ra nhiều ngày với **khoảng cách tăng dần**, nên nhớ lâu hơn với cùng thời gian học." },
      { q: "FSRS khác thuật toán SM-2 của Anki cũ thế nào?", a: "SM-2 dùng công thức cố định để nhân khoảng cách ôn. FSRS mô hình hoá trí nhớ của từng thẻ bằng độ khó, độ bền và khả năng nhớ lại, rồi chọn ngày ôn theo mức nhớ mục tiêu." },
      { q: "Có cần ôn mỗi ngày không?", a: "Nên mở app mỗi ngày để ôn các thẻ đến hạn, thường chỉ mất vài phút. Bỏ một ngày thì thẻ vẫn chờ ở đó; quay lại ôn tiếp là được." },
    ],
    sources: [SOURCES.ebbinghaus, SOURCES.cepeda, SOURCES.fsrs],
  },
];

/** Bỏ dấu **in đậm** (cho JSON-LD và chỗ cần chữ thuần). */
export const plainText = (text: string) => text.replace(/\*\*(.+?)\*\*/g, "$1");

export const blogPostBySlug = (slug: string) => BLOG_POSTS.find((post) => post.slug === slug);

export const formatBlogDate = (date: string) => {
  const [y, m, d] = date.split("-");
  return `${d}/${m}/${y}`;
};
