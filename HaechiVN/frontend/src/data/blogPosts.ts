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
  { id: "du-hoc", label: "Du học Hàn" },
  { id: "doi-song", label: "Việc làm và đời sống" },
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
  apExamAi: { title: "AP (17/11/2026), S. Korea to send nationwide emergency alerts over college entrance exam cheating", url: "https://apnews.com/article/south-korea-exam-cheating-ai-college-e25b5612dbf4bd09fdf9197254c4547e" },
  etnewsAiGlasses: { title: "전자신문 (14/10/2026), 수능 'AI 안경' 반입금지…교육부·교육청 대응 지침 마련", url: "https://www.etnews.com/20261014000279" },
  ytnMinister: { title: "YTN (22/11/2026), 최교진 교육부 장관 사퇴…\"수능 혼란 책임 통감\"", url: "https://www.ytn.co.kr/_cs/_ln_0103_202611222223514373_005.html" },
  bbcTaxCheat: { title: "BBC (15/11/2026), South Korea's top scorer in tax accountancy exam admits cheating", url: "https://www.bbc.com/news/articles/ckvg2ezvpe08o" },
  regExamAlert: { title: "The Register (19/11/2026), South Korea tries to out exam cheats with Extreme Emergency smartphone alert", url: "https://www.theregister.com/personal-tech/2026/11/19/south-korea-tries-to-out-exam-cheats-with-extreme-emergency-smartphone-alert/5310942" },
  redditLeet: { title: "r/korea (20/11/2026), South Korea's Perfect LEET Scorer Found Dead After Missing Livestream to Refute AI Cheating Claims", url: "https://www.reddit.com/r/korea/comments/1y0txxu/south_koreas_perfect_leet_scorer_found_dead_after/" },
  kstudyVisa: { title: "K-Study Times (10/2026), TOPIK 4급이면 재정서류 면제? 유학생 아르바이트·D-10 개편 읽는 법", url: "https://kstudytimes.kr/news/visa/2026/10/korea-student-visa-reform-2026-topik-d10-part-time-qa" },
  hanibVisa: { title: "한입신문 (10/2026), 외국인 유학생 TOPIK 4급, 비자 재정증빙 면제 추진…졸업 후 구직 체류 기간도 차등화", url: "https://www.hanibnews.com/news/articleView.html?idxno=818" },
  haniseoulTopik: { title: "Haniseoul, 2026 TOPIK 시험 일정: PBT·IBT·말하기 접수일과 응시료", url: "https://www.haniseoul.com/ko/blogs/topik-schedule" },
  redditInkigayo: { title: "r/kpop (01/12/2026), Inkigayo releases statement addressing MEOMURU's first-place win with 'The Adult I Dreamed Of'", url: "https://www.reddit.com/r/kpop/comments/1ya010p/inkigayo_releases_statement_addressing_meomurus/" },
  redditKimJaejung: { title: "r/korea (30/11/2026), \"Must We Give Nobel Prize to Humanoids?\" Kim Jae-jung Speaks Up On AI Song Topping Terrestrial Chart", url: "https://www.reddit.com/r/korea/comments/1y9cz5a/must_we_give_nobel_prize_to_humanoids_kim_jaejung/" },
  redditConscript: { title: "r/korea (28/11/2026), Korean military is conscripting more and more men incapable of military service", url: "https://www.reddit.com/r/korea/comments/1y7vdnt/korean_military_is_conscripting_more_and_more_men/" },
  redditBathhouse: { title: "r/korea (12/11/2026), Hijab-Wearing Tourists Snap Photos In Korean Nude Bathhouse, Allegedly Malaysians", url: "https://www.reddit.com/r/korea/comments/1xu8k31/hijabwearing_tourists_snap_photos_in_korean_nude/" },
  topik: { title: "TOPIK (NIIED): trang chính thức, đề thi các kỳ đã công bố", url: "https://www.topik.go.kr" },
} satisfies Record<string, BlogSource>;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "hoc-tieng-han-cho-nguoi-moi-bat-dau",
    category: "meo-hoc",
    title: "Học tiếng Hàn cho người mới bắt đầu: lộ trình 30 ngày đầu tiên",
    description: "Học tiếng Hàn cho người mới bắt đầu: tuần 1 bảng chữ cái, tuần 2 phát âm và câu đầu tiên, tuần 3–4 từ vựng và ngữ pháp sơ cấp. Kèm lịch học mỗi ngày.",
    date: "2026-12-10",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Người mới bắt đầu học tiếng Hàn từ đâu?",
        paragraphs: [
          "Người mới nên học **bảng chữ cái Hangul** trước tiên, vì mọi thứ sau đó đều đọc bằng Hangul. Mất khoảng một tuần là đọc được. Tiếp theo là phát âm, vài câu chào hỏi, rồi mỗi ngày thêm từ vựng và một cấu trúc ngữ pháp. Học đều 30–60 phút mỗi ngày quan trọng hơn học dồn cuối tuần.",
          "Lộ trình dưới đây chia 30 ngày đầu thành bốn chặng. Hết 30 ngày, bạn đọc được chữ, nói được câu giới thiệu bản thân và có khoảng 350 từ đầu tiên."
        ],
        table: {
          head: ["Chặng", "Học gì", "Kết quả"],
          rows: [
            ["Ngày 1–7", "14 phụ âm, 10 nguyên âm, chữ ghép, cách ghép âm tiết", "đọc được mọi chữ Hangul"],
            ["Ngày 8–14", "patchim, biến âm cơ bản, câu chào, 은/는, 이에요/예요", "giới thiệu tên, quốc tịch, nghề"],
            ["Ngày 15–21", "15 từ mới mỗi ngày, 을/를, 에, đuôi -아요/어요", "nói câu hằng ngày: ăn, đi, học"],
            ["Ngày 22–30", "15 từ mới mỗi ngày, quá khứ, phủ định 안, -고 싶다", "kể việc hôm qua, nói điều mình muốn"]
          ]
        }
      },
      {
        heading: "Tuần đầu học bảng chữ cái thế nào cho nhanh?",
        paragraphs: [
          "Học theo nhóm chứ không học thứ tự từ điển: nguyên âm đứng (ㅏ ㅓ ㅣ) trước, nguyên âm nằm (ㅗ ㅜ ㅡ) sau, rồi phụ âm thường, phụ âm bật hơi, phụ âm căng. Mỗi ngày viết tay vài dòng và đọc to.",
          "Xem chi tiết từng chữ và cách đọc trong bài [bảng chữ cái tiếng Hàn](/blog/bang-chu-cai-tieng-han), và lỗi phát âm người Việt hay mắc trong bài [phát âm tiếng Hàn cơ bản](/blog/phat-am-tieng-han-co-ban)."
        ]
      },
      {
        heading: "Mỗi ngày nên học bao nhiêu từ vựng?",
        paragraphs: [
          "Với người mới, **10–15 từ mới mỗi ngày** là vừa. Quan trọng hơn con số là ôn đúng lúc sắp quên: dùng flashcard có lịch ôn ngắt quãng ([Anki](/blog/hoc-tieng-han-bang-anki) hoặc [app học tiếng Hàn khác](/blog/app-hoc-tieng-han)), mỗi ngày ôn hết thẻ đến hạn rồi mới học từ mới.",
          "Chọn từ theo chủ đề gần mình trước: số đếm, gia đình, đồ ăn, nơi chốn, thời gian. Từ nào cũng học kèm một câu ví dụ ngắn để nhớ cách dùng."
        ]
      },
      {
        heading: "Người mới hay sai ở đâu?",
        paragraphs: [],
        items: [
          "- Đọc tiếng Hàn qua phiên âm Latin hoặc phiên âm tiếng Việt: phát âm sai từ đầu, rất khó sửa sau.",
          "- Học nhiều app cùng lúc, mỗi app vài ngày, không app nào đi hết.",
          "- Chỉ học từ đơn lẻ, không học câu, nên biết từ mà không nói được.",
          "- Bỏ ôn tập: học 20 từ mỗi ngày nhưng không ôn thì sau một tuần nhớ được rất ít.",
          "- Học ngữ pháp trung cấp quá sớm trong khi chưa vững tiểu từ và đuôi câu."
        ]
      },
      {
        heading: "Sau 30 ngày học tiếp gì?",
        paragraphs: [
          "Giữ nhịp 15 từ mỗi ngày và thêm 2–3 cấu trúc ngữ pháp mỗi tuần. Khoảng tháng thứ ba, làm thử một [đề TOPIK I](/blog/de-thi-topik-1-co-dap-an) để biết mình đang ở đâu. Các bài [ngữ pháp tiếng Hàn sơ cấp](/blog/ngu-phap-tieng-han-so-cap), [tiểu từ tiếng Hàn](/blog/tieu-tu-tieng-han) và [TOPIK 1 là gì](/blog/topik-1-la-gi) là bước tiếp theo."
        ]
      }
    ],
    faq: [
      { q: "Tự học tiếng Hàn được không?", a: "Được, nhất là giai đoạn sơ cấp. Cần một lộ trình rõ, flashcard có lịch ôn và nghe đọc mỗi ngày. Phần nói nên có người sửa, qua lớp học hoặc bạn học." },
      { q: "Học bảng chữ cái tiếng Hàn mất bao lâu?", a: "Khoảng **một tuần**, mỗi ngày 30–60 phút, là đọc được chữ Hangul. Đọc trôi chảy và đúng biến âm cần thêm vài tuần luyện." },
      { q: "Mỗi ngày nên học tiếng Hàn bao lâu?", a: "Người mới nên học **30–60 phút mỗi ngày**, đều đặn. Học dồn 4 tiếng một buổi cuối tuần kém hiệu quả hơn." },
      { q: "Bao lâu thì thi được TOPIK 1?", a: "Học đều mỗi ngày, thường **6 tháng tới 1 năm** là đủ để thi TOPIK I. Hãy làm thử một đề để biết mình còn thiếu gì." }
    ],
    sources: [
      { title: "한글 맞춤법, điều 4 (Viện Quốc ngữ Quốc gia Hàn Quốc)", url: "https://korean.go.kr/kornorms" },
      { title: "Khung giáo trình chuẩn tiếng Hàn quốc tế: số từ theo cấp - Viện Ngôn ngữ Quốc gia Hàn Quốc", url: "https://www.korean.go.kr/nkview/nklife/2018_2/28_0203.pdf" }
    ],
    cta: { href: "/placement-test", label: "Kiểm tra trình độ tiếng Hàn" }
  },
  {
    slug: "app-hoc-tieng-han",
    category: "meo-hoc",
    title: "App học tiếng Hàn nào tốt? 6 app cho người Việt và nên dùng khi nào",
    description: "So sánh 6 app học tiếng Hàn: Anki, Duolingo, Từ điển Naver, Papago, Talk To Me In Korean, HaechiVN. App nào miễn phí, mạnh phần nào, hợp với ai.",
    date: "2026-12-10",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "App học tiếng Hàn nào tốt nhất?",
        paragraphs: [
          "Không có một **app học tiếng Hàn** làm tốt mọi thứ. Cách hiệu quả là ghép 2–3 app theo việc: một app **flashcard có lịch ôn** để nhớ từ (Anki hoặc HaechiVN), một **từ điển** để tra (Từ điển Naver), và một nguồn bài học hoặc nghe (Talk To Me In Korean, Duolingo). Dùng ít app nhưng dùng đều mỗi ngày.",
          "HaechiVN là trang của chúng tôi, nên bảng dưới ghi rõ điểm yếu của từng app, kể cả HaechiVN."
        ]
      },
      {
        heading: "6 app học tiếng Hàn khác nhau thế nào?",
        paragraphs: [],
        table: {
          head: ["App", "Dùng để", "Phí", "Hạn chế"],
          rows: [
            ["Anki", "flashcard có lịch ôn ngắt quãng", "miễn phí trên máy tính, Android; bản iOS trả phí", "phải tự tìm hoặc tự làm bộ thẻ, giao diện khó làm quen"],
            ["Duolingo", "bài học ngắn dạng trò chơi", "miễn phí có quảng cáo, có gói trả phí", "ít giải thích ngữ pháp, khó đi xa hơn sơ cấp"],
            ["Từ điển Naver", "tra từ Hàn–Việt, câu ví dụ, phát âm", "miễn phí", "không có lộ trình học"],
            ["Papago", "dịch câu, dịch ảnh chụp", "miễn phí", "dịch máy, không dùng để học ngữ pháp"],
            ["Talk To Me In Korean", "bài học theo cấp, podcast, video", "nhiều nội dung miễn phí, khoá đầy đủ trả phí", "giải thích bằng tiếng Anh"],
            ["HaechiVN", "flashcard từ vựng TOPIK, đề TOPIK, từ điển, giải thích tiếng Việt", "miễn phí", "chạy trên web, chưa có app trên kho ứng dụng"]
          ]
        }
      },
      {
        heading: "Người mới nên dùng app nào?",
        paragraphs: [
          "Tháng đầu, theo [lộ trình 30 ngày cho người mới](/blog/hoc-tieng-han-cho-nguoi-moi-bat-dau), chọn một nguồn bài học (Duolingo hoặc Talk To Me In Korean) để đi theo lộ trình, cộng một app flashcard để giữ từ. Khi bắt đầu đọc đoạn văn, thêm Từ điển Naver. Papago chỉ để hiểu nhanh một câu dài, đừng dùng để viết bài thay mình."
        ]
      },
      {
        heading: "Ôn thi TOPIK thì dùng app nào?",
        paragraphs: [
          "Ôn TOPIK cần hai thứ: từ vựng theo cấp và làm đề. Anki có nhiều bộ thẻ TOPIK do người dùng chia sẻ, chất lượng không đều. HaechiVN có từ vựng chia theo cấp, kèm [đề TOPIK các kỳ đã công bố](/blog/tong-hop-de-thi-topik-cac-ky) để làm có chấm điểm. Xem thêm bài [học tiếng Hàn bằng Anki](/blog/hoc-tieng-han-bang-anki) nếu bạn chọn Anki."
        ]
      },
      {
        heading: "Dùng app thế nào để không bỏ giữa chừng?",
        paragraphs: [],
        items: [
          "- Đặt mục tiêu nhỏ: 10 từ mới và ôn hết thẻ đến hạn mỗi ngày.",
          "- Học cùng một giờ mỗi ngày, ví dụ sau bữa tối.",
          "- Không đổi app khi chán; đổi cách học trong app (nghe, gõ, nói to).",
          "- Mỗi tháng tự kiểm tra một lần để thấy mình tiến bộ."
        ]
      }
    ],
    faq: [
      { q: "App học tiếng Hàn miễn phí nào tốt?", a: "Anki (máy tính, Android), Từ điển Naver, Papago và HaechiVN đều miễn phí. Duolingo và Talk To Me In Korean có phần miễn phí và gói trả phí." },
      { q: "Chỉ học bằng app có giỏi tiếng Hàn được không?", a: "App giúp nhớ từ và luyện đều, nhưng phần nói và viết cần người sửa. Nên kết hợp app với lớp học, bạn học hoặc giáo viên." },
      { q: "Nên dùng mấy app cùng lúc?", a: "**2–3 app**, mỗi app một việc: flashcard, từ điển, bài học. Dùng nhiều hơn dễ phân tán và bỏ giữa chừng." },
      { q: "Anki và HaechiVN khác gì?", a: "Anki là công cụ flashcard chung, bạn tự chọn bộ thẻ. HaechiVN làm riêng cho người Việt học tiếng Hàn: có sẵn từ vựng theo cấp TOPIK, giải thích tiếng Việt và đề thi." }
    ],
    sources: [
      { title: "Anki - trang chính thức", url: "https://apps.ankiweb.net/" },
      { title: "Duolingo - trang chính thức", url: "https://www.duolingo.com/" },
      { title: "Từ điển Hàn–Việt Naver", url: "https://dict.naver.com/vikodict/" },
      { title: "Papago - Naver", url: "https://papago.naver.com/" },
      { title: "Talk To Me In Korean - trang chính thức", url: "https://talktomeinkorean.com/" }
    ],
    cta: { href: "/flashcards", label: "Học flashcard tiếng Hàn" }
  },
  {
    slug: "ngu-phap-tieng-han-so-cap",
    category: "meo-hoc",
    title: "Ngữ pháp tiếng Hàn sơ cấp: 30 cấu trúc hay gặp kèm ví dụ",
    description: "30 cấu trúc ngữ pháp tiếng Hàn sơ cấp hay gặp nhất: tiểu từ, đuôi câu, thì, phủ định, nối câu. Mỗi cấu trúc có nghĩa và một câu ví dụ dễ nhớ.",
    date: "2026-12-10",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Ngữ pháp tiếng Hàn sơ cấp gồm những gì?",
        paragraphs: [
          "**Ngữ pháp tiếng Hàn sơ cấp** xoay quanh ba nhóm: **tiểu từ** gắn sau danh từ (은/는, 이/가, 을/를, 에, 에서), **đuôi câu** chia thì và mức lịch sự (-아요/어요, -습니다, -았/었어요), và **cấu trúc nối câu** (-고, -지만, -아서/어서). Nắm 30 cấu trúc dưới đây là đủ nền cho [TOPIK I](/blog/topik-1-la-gi).",
          "Câu tiếng Hàn theo thứ tự chủ ngữ, tân ngữ, động từ; động từ luôn đứng cuối câu."
        ]
      },
      {
        heading: "Tiểu từ sơ cấp nào hay gặp nhất?",
        paragraphs: [],
        table: {
          head: ["Cấu trúc", "Nghĩa", "Ví dụ"],
          rows: [
            ["N은/는", "chủ đề câu", "저는 학생이에요. (tôi là học sinh)"],
            ["N이/가", "chủ ngữ", "비가 와요. (trời mưa)"],
            ["N을/를", "tân ngữ", "밥을 먹어요. (tôi ăn cơm)"],
            ["N에", "đến, ở, vào lúc", "학교에 가요. (tôi đi đến trường)"],
            ["N에서", "tại (nơi diễn ra hành động)", "도서관에서 공부해요. (tôi học ở thư viện)"],
            ["N도", "cũng", "저도 학생이에요. (tôi cũng là học sinh)"],
            ["N하고 / N와/과", "và, với", "친구하고 밥을 먹어요. (tôi ăn cơm với bạn)"],
            ["N보다", "hơn (so sánh)", "동생이 저보다 키가 커요. (em tôi cao hơn tôi)"]
          ]
        }
      },
      {
        heading: "Đuôi câu và thì trong tiếng Hàn sơ cấp?",
        paragraphs: [],
        table: {
          head: ["Cấu trúc", "Nghĩa", "Ví dụ"],
          rows: [
            ["N이에요/예요", "là", "이것은 책이에요. (đây là quyển sách)"],
            ["N이/가 아니에요", "không phải là", "저는 의사가 아니에요. (tôi không phải bác sĩ)"],
            ["V/A-아요/어요", "đuôi câu lịch sự thân mật", "커피를 마셔요. (tôi uống cà phê)"],
            ["V/A-습니다/ㅂ니다", "đuôi câu trang trọng", "감사합니다. (cảm ơn)"],
            ["V/A-았/었어요", "thì quá khứ", "어제 영화를 봤어요. (hôm qua tôi đã xem phim)"],
            ["V-(으)ㄹ 거예요", "sẽ (tương lai)", "내일 친구를 만날 거예요. (ngày mai tôi sẽ gặp bạn)"],
            ["V-고 있다", "đang", "지금 책을 읽고 있어요. (bây giờ tôi đang đọc sách)"],
            ["V-(으)세요", "hãy, mời (lịch sự)", "여기에 앉으세요. (mời ngồi đây)"],
            ["V-(으)ㅂ시다", "cùng … nào (rủ rê)", "같이 갑시다. (cùng đi nào)"]
          ]
        }
      },
      {
        heading: "Phủ định và khả năng nói thế nào?",
        paragraphs: [],
        table: {
          head: ["Cấu trúc", "Nghĩa", "Ví dụ"],
          rows: [
            ["안 V/A", "không (phủ định ngắn)", "오늘은 안 바빠요. (hôm nay không bận)"],
            ["V/A-지 않다", "không (phủ định dài)", "고기를 먹지 않아요. (tôi không ăn thịt)"],
            ["못 V", "không thể, không biết", "수영을 못 해요. (tôi không biết bơi)"],
            ["V-(으)ㄹ 수 있다/없다", "có thể / không thể", "한국어를 읽을 수 있어요. (tôi đọc được tiếng Hàn)"],
            ["V-고 싶다", "muốn", "한국에 가고 싶어요. (tôi muốn đi Hàn Quốc)"],
            ["V-아/어야 하다", "phải", "내일 일찍 일어나야 해요. (ngày mai tôi phải dậy sớm)"],
            ["V-아/어 주다", "làm giúp, làm cho", "사진을 찍어 주세요. (chụp ảnh giúp tôi)"]
          ]
        }
      },
      {
        heading: "Nối hai câu trong tiếng Hàn sơ cấp?",
        paragraphs: [],
        table: {
          head: ["Cấu trúc", "Nghĩa", "Ví dụ"],
          rows: [
            ["V/A-고", "và, rồi", "밥을 먹고 학교에 가요. (tôi ăn cơm rồi đi học)"],
            ["V/A-지만", "nhưng", "한국어는 어렵지만 재미있어요. (tiếng Hàn khó nhưng thú vị)"],
            ["V/A-아서/어서", "vì … nên", "배가 고파서 밥을 먹었어요. (vì đói nên tôi đã ăn cơm)"],
            ["V/A-(으)니까", "vì … nên (đi với câu mệnh lệnh, rủ rê)", "비가 오니까 우산을 가져가세요. (trời mưa nên hãy mang ô)"],
            ["V/A-(으)면", "nếu", "시간이 있으면 같이 가요. (nếu có thời gian thì cùng đi nhé)"],
            ["V-(으)러 가다", "đi để làm gì", "밥을 먹으러 가요. (tôi đi ăn cơm)"]
          ]
        }
      },
      {
        heading: "Học ngữ pháp sơ cấp theo thứ tự nào?",
        paragraphs: [
          "Đi theo thứ tự các bảng trên: tiểu từ và 이에요/예요 trước, rồi đuôi -아요/어요, thì quá khứ, phủ định, cuối cùng là nối câu. Mỗi cấu trúc tự đặt 3 câu về chính mình. Phân biệt 은/는 và 이/가 khó nhất với người Việt; xem bài [tiểu từ tiếng Hàn](/blog/tieu-tu-tieng-han) và [kính ngữ tiếng Hàn](/blog/kinh-ngu-tieng-han) để học sâu hơn. Đếm đồ vật, người thì xem [lượng từ tiếng Hàn](/blog/luong-tu-tieng-han)."
        ]
      }
    ],
    faq: [
      { q: "Ngữ pháp tiếng Hàn sơ cấp có bao nhiêu cấu trúc?", a: "Giáo trình sơ cấp thường dạy khoảng **60–100 cấu trúc** qua hai cấp. 30 cấu trúc trong bài là nhóm gặp nhiều nhất, nên học trước." },
      { q: "은/는 và 이/가 khác nhau thế nào?", a: "은/는 đánh dấu **chủ đề** hoặc sự đối chiếu; 이/가 đánh dấu **chủ ngữ**, thường dùng khi giới thiệu thông tin mới. Ví dụ: 저는 학생이에요 (nói về tôi), 비가 와요 (báo việc trời mưa)." },
      { q: "-아요/어요 và -습니다 dùng khi nào?", a: "-아요/어요 lịch sự thân mật, dùng hằng ngày. -습니다 trang trọng, dùng khi phát biểu, tin tức, công việc." },
      { q: "안 và 못 khác nhau thế nào?", a: "안 là **không** (không muốn hoặc không làm); 못 là **không thể** (muốn nhưng không làm được)." }
    ],
    sources: [
      { title: "한국어 표준 문법 (ngữ pháp chuẩn tiếng Hàn) - Viện Ngôn ngữ Quốc gia Hàn Quốc", url: "https://www.korean.go.kr/" },
      { title: "Khung giáo trình chuẩn tiếng Hàn quốc tế - Viện Ngôn ngữ Quốc gia Hàn Quốc", url: "https://www.korean.go.kr/nkview/nklife/2018_2/28_0203.pdf" }
    ],
    cta: { href: "/explore", label: "Học từ vựng tiếng Hàn" }
  },
  {
    slug: "chi-phi-du-hoc-han-quoc",
    category: "du-hoc",
    title: "Chi phí du học Hàn Quốc năm đầu: học phí, sinh hoạt và bảo hiểm",
    description: "Chi phí du học Hàn Quốc năm đầu khoảng 22–37 triệu won: học phí, sinh hoạt, bảo hiểm NHIS. So sánh hệ học tiếng D-4 và hệ đại học D-2, Seoul và tỉnh.",
    date: "2026-12-10",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Du học Hàn Quốc năm đầu hết bao nhiêu tiền?",
        paragraphs: [
          "**Chi phí du học Hàn Quốc** năm đầu ở Seoul khoảng **22–28 triệu won** với hệ học tiếng (D-4-1) và **23–37 triệu won** với hệ đại học tư thục (D-2). Phần lớn là học phí và tiền sống; bảo hiểm y tế NHIS thêm gần 1 triệu won một năm. Ở tỉnh, tiền nhà rẻ hơn nên tổng thấp hơn khoảng 3 triệu won.",
          "Con số chưa gồm vé máy bay, phí hồ sơ, phí visa và tiền đặt cọc phòng. Tỷ giá thay đổi, nên tính bằng won rồi quy đổi theo tỷ giá ngày bạn chuyển tiền."
        ]
      },
      {
        heading: "Bảng chi phí năm đầu theo từng hệ",
        paragraphs: [
          "Tính cho 12 tháng ở Seoul, sinh hoạt 1,2–1,6 triệu won mỗi tháng (ký túc xá hoặc phòng trọ, tự nấu phần lớn bữa)."
        ],
        table: {
          head: ["Khoản", "Hệ học tiếng D-4-1", "Hệ đại học D-2 (tư thục)"],
          rows: [
            ["Học phí", "7,1–7,8 triệu won (4 kỳ)", "7,6–16,4 triệu won (2 học kỳ)"],
            ["Sinh hoạt 12 tháng", "14,4–19,2 triệu won", "14,4–19,2 triệu won"],
            ["Bảo hiểm NHIS", "khoảng 0,95 triệu won", "khoảng 0,95 triệu won"],
            ["**Tổng**", "**khoảng 22–28 triệu won**", "**khoảng 23–37 triệu won**"]
          ]
        }
      },
      {
        heading: "Học phí du học Hàn Quốc bao nhiêu?",
        paragraphs: [
          "Hệ học tiếng ([visa D-4-1](/blog/visa-d4-1-hoc-tieng-han)): một kỳ 10 tuần ở các trường lớn tại Seoul giá 1,78–1,96 triệu won, một năm 4 kỳ. Trường ở tỉnh rẻ hơn khoảng 300.000–500.000 won mỗi kỳ.",
          "Hệ đại học: trường tư thục thu 3,8–8,2 triệu won mỗi học kỳ tuỳ ngành, ngành kỹ thuật và nghệ thuật cao hơn ngành xã hội. Trường công lập như SNU trung bình khoảng 6 triệu won một năm. Chi tiết trong bài [học phí đại học Hàn Quốc](/blog/hoc-phi-dai-hoc-han-quoc)."
        ]
      },
      {
        heading: "Tiền sống ở Seoul và ở tỉnh chênh bao nhiêu?",
        paragraphs: [
          "Chênh lệch chủ yếu nằm ở **tiền nhà**. Phòng một người quanh các trường lớn ở Seoul khoảng 700.000 won mỗi tháng gồm phí quản lý, kèm tiền cọc khoảng 10 triệu won. Cùng lối sống, [Daejeon rẻ hơn Seoul](/blog/chi-phi-sinh-hoat-seoul-va-tinh) khoảng 250.000 won mỗi tháng, tức khoảng 3 triệu won một năm. Ăn uống và đi lại gần như ngang nhau.",
          "Ở [ký túc xá trường](/blog/ky-tuc-xa-dai-hoc-han-quoc) năm đầu là cách giảm chi phí rõ nhất, và không cần tiền cọc lớn."
        ]
      },
      {
        heading: "Bảo hiểm và chứng minh tài chính tính thế nào?",
        paragraphs: [
          "Năm 2026, du học sinh D-2 và D-4 đóng bảo hiểm y tế NHIS **79.320 won mỗi tháng**, khoảng 0,95 triệu won một năm. Cách tính và giảm trừ xem ở bài [mức đóng NHIS cho sinh viên](/blog/muc-dong-bao-hiem-y-te-nhis-sinh-vien).",
          "Chứng minh tài chính là số dư phải có khi xin visa, không phải khoản tiêu: **20 triệu won** cho hệ đại học ở vùng thủ đô, 16 triệu won ở tỉnh; hệ học tiếng là 10 triệu và 8 triệu won. Xem bài [chứng minh tài chính du học Hàn](/blog/chung-minh-tai-chinh-du-hoc-han) để biết cách chuẩn bị sổ."
        ]
      },
      {
        heading: "Làm sao giảm chi phí du học Hàn Quốc?",
        paragraphs: [],
        items: [
          "- Chọn trường ở tỉnh: học phí và tiền nhà đều thấp hơn.",
          "- Ở ký túc xá năm đầu, tự nấu ăn phần lớn bữa.",
          "- Xin học bổng của trường ([các loại học bổng Hàn Quốc](/blog/cac-loai-hoc-bong-han-quoc)); nhiều trường giảm học phí theo điểm TOPIK.",
          "- Thi [TOPIK](/blog/topik-1-la-gi) sớm: có cấp cao hơn thì dễ xin học bổng và có thể rút ngắn thời gian học tiếng.",
          "- Làm thêm đúng giờ cho phép của visa, coi đó là khoản phụ, không dựa vào để trả học phí."
        ]
      }
    ],
    faq: [
      { q: "Du học Hàn Quốc 1 năm hết bao nhiêu?", a: "Ở Seoul khoảng **22–28 triệu won** với hệ học tiếng và **23–37 triệu won** với hệ đại học tư thục, chưa gồm vé máy bay, phí hồ sơ và tiền cọc phòng." },
      { q: "Du học Hàn Quốc hệ tiếng có rẻ hơn hệ đại học không?", a: "Học phí hệ tiếng thường thấp hơn hệ đại học tư thục, nhưng tiền sống như nhau. Nếu học đại học công lập hoặc có học bổng, chênh lệch thu hẹp đáng kể." },
      { q: "Chứng minh tài chính có phải là tiền mất đi không?", a: "Không. Đó là **số dư phải có** trong tài khoản khi xét visa, không phải khoản phải nộp. Bạn vẫn dùng số tiền đó cho học phí và sinh hoạt sau khi sang." },
      { q: "Du học sinh có phải đóng bảo hiểm y tế không?", a: "Có. Năm 2026 du học sinh D-2, D-4 đóng NHIS **79.320 won mỗi tháng**, sau khi hoàn tất đăng ký người nước ngoài." }
    ],
    sources: [
      { title: "Study Expenses in Korea - Study in Korea (NIIED)", url: "https://studyinkorea.go.kr/ko/plan/abroadExpenses.do" },
      { title: "Korean language school fees for spring 2027 - EpicKor", url: "https://www.epickor.com/blog/494" },
      { title: "2026 Undergraduate Tuition Fee for International Students - Yonsei University", url: "https://www.yonsei.ac.kr/sites/en_sc/down/2026_fee1.pdf" },
      { title: "서울경제 – 서울 주요 대학가 원룸 평균 월세 62만원 (8/2026)", url: "https://www.sedaily.com/article/20078078" },
      { title: "Numbeo – Cost of Living in Daejeon (12/2026)", url: "https://www.numbeo.com/cost-of-living/in/Daejeon" },
      { title: "보험료 부과 및 납부 — 외국인·재외국민 건강보험 (NHIS)", url: "https://www.nhis.or.kr/nhis/policy/wbhada02500m01.do" },
      { title: "Applying for a D-2 Visa - Ewha Womans University", url: "http://isa.ewha.ac.kr/oisa/2178/subview.do" }
    ],
    cta: { href: "/blog", label: "Xem thêm bài du học Hàn Quốc" }
  },
  {
    slug: "de-thi-topik-1-co-dap-an",
    category: "ky-thi",
    title: "Đề thi TOPIK 1 có đáp án: 12 kỳ đề, 16 dạng câu và cách luyện",
    description: "Đề thi TOPIK 1 có đáp án từ kỳ 35 đến kỳ 102, cấu trúc 70 câu chia thành 16 dạng câu Nghe và Đọc, và cách luyện đề để đạt 140 điểm cấp 2.",
    date: "2026-12-10",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Đề thi TOPIK 1 có đáp án lấy ở đâu?",
        paragraphs: [
          "**Đề thi TOPIK 1 có đáp án** chính thức do NIIED công bố trên **topik.go.kr**, mục đề thi các kỳ trước. Hiện có **12 kỳ đề** theo cấu trúc mới, từ **kỳ 35 (2014)** đến **kỳ 102 (2025)**, mỗi kỳ gồm 70 câu TOPIK I kèm đáp án và file nghe. Cả 12 kỳ đều làm được trực tiếp trên HaechiVN, có chấm điểm.",
          "Từ kỳ 35, khung đề TOPIK I không đổi, nên đề cũ vẫn sát với kỳ thi sắp tới. Đề TOPIK II xem ở bài [tổng hợp đề thi TOPIK các kỳ](/blog/tong-hop-de-thi-topik-cac-ky); cấu trúc và thang điểm TOPIK I xem ở bài [TOPIK 1 là gì](/blog/topik-1-la-gi)."
        ],
        table: {
          head: ["Kỳ thi", "Năm"],
          rows: [
            ["Kỳ 102", "2025"],
            ["Kỳ 96", "2024"],
            ["Kỳ 91", "2023"],
            ["Kỳ 83", "2022"],
            ["Kỳ 64", "2019"],
            ["Kỳ 60", "2018"],
            ["Kỳ 52", "2017"],
            ["Kỳ 47", "2016"],
            ["Kỳ 41", "2015"],
            ["Kỳ 35, 36, 37", "2014"]
          ]
        }
      },
      {
        heading: "Đề Nghe TOPIK 1 có những dạng câu nào?",
        paragraphs: [
          "30 câu Nghe đi từ câu ngắn tới đoạn hội thoại dài. Câu ở đầu đề dễ lấy điểm nhất, nên đừng bỏ sót."
        ],
        table: {
          head: ["Câu", "Dạng câu"],
          rows: [
            ["1–4", "Chọn câu trả lời phù hợp"],
            ["5–6", "Chọn câu nói tiếp theo"],
            ["7–10", "Nơi đang diễn ra hội thoại"],
            ["11–14", "Hội thoại đang nói về gì"],
            ["15–16", "Chọn tranh đúng"],
            ["17–21", "Nội dung giống bài nghe"],
            ["22–24", "Ý chính của người nói"],
            ["25–30", "Nghe đoạn dài, trả lời 2 câu"]
          ]
        }
      },
      {
        heading: "Đề Đọc TOPIK 1 có những dạng câu nào?",
        paragraphs: [
          "40 câu Đọc có 60 phút, trung bình 1,5 phút mỗi câu. Câu 59–70 dài nhất, nên làm nhanh phần đầu để dư thời gian cho cuối đề."
        ],
        table: {
          head: ["Câu", "Dạng câu"],
          rows: [
            ["31–33", "Câu văn nói về chủ đề gì"],
            ["34–39", "Điền từ vào chỗ trống"],
            ["40–42", "Chọn ý không đúng (thông báo, biển)"],
            ["43–45", "Nội dung giống đoạn văn"],
            ["46–48", "Ý chính của đoạn văn"],
            ["49–56", "Đọc đoạn văn, trả lời 2 câu"],
            ["57–58", "Sắp xếp câu theo thứ tự"],
            ["59–70", "Đọc đoạn dài, trả lời câu hỏi"]
          ]
        }
      },
      {
        heading: "Luyện đề TOPIK 1 thế nào cho hiệu quả?",
        paragraphs: [
          "Làm đề đủ giờ cho biết bạn đang ở cấp nào; luyện theo dạng câu cho biết bạn yếu ở đâu. Nên kết hợp cả hai."
        ],
        items: [
          "- Làm một đề **đủ 100 phút**, không dừng, để có điểm xuất phát.",
          "- Cộng điểm: **80** là cấp 1, **140** là cấp 2.",
          "- Xem dạng câu sai nhiều nhất, luyện riêng dạng đó qua nhiều kỳ đề.",
          "- Chép **từ vựng sai** vào flashcard và ôn mỗi ngày; đối chiếu với [từ vựng TOPIK theo cấp](/blog/topik-tu-vung-theo-cap).",
          "- Mỗi tuần 1–2 đề đủ giờ; hai tuần cuối trước kỳ thi chỉ làm đề và ôn từ sai."
        ]
      },
      {
        heading: "Làm đề TOPIK 1 mấy lần thì đủ?",
        paragraphs: [
          "Không có con số chung. Mốc thực tế là khi bạn đạt trên 140 điểm ở ba đề liên tiếp chưa làm bao giờ. 12 kỳ đề là đủ cho khoảng ba tháng luyện nếu làm mỗi tuần một đề và dành phần còn lại để ôn từ sai. Ngày thi các kỳ tới xem ở bài [lịch thi TOPIK 2027](/blog/lich-thi-topik-2027)."
        ]
      }
    ],
    faq: [
      { q: "Tải đề thi TOPIK 1 có đáp án ở đâu?", a: "Đề chính thức kèm đáp án và file nghe có trên **topik.go.kr** (mục 기출문제). Trên HaechiVN bạn làm được trực tiếp 12 kỳ, từ kỳ 35 đến kỳ 102, có chấm điểm." },
      { q: "Đề TOPIK 1 có bao nhiêu câu?", a: "**70 câu**: Nghe 30 câu (câu 1–30) và Đọc 40 câu (câu 31–70), tất cả trắc nghiệm." },
      { q: "Đề TOPIK cũ còn dùng để luyện được không?", a: "Được. Từ kỳ 35 (2014), khung đề TOPIK I giữ nguyên số câu và các dạng câu." },
      { q: "Làm đề được bao nhiêu điểm thì đạt cấp 2?", a: "Từ **140/200** điểm trở lên là cấp 2; từ 80 đến 139 là cấp 1." }
    ],
    sources: [
      { title: "TOPIK 기출문제 (đề thi các kỳ trước) - topik.go.kr", url: "https://www.topik.go.kr/TWSTDY/TWSTDY0090.do" },
      SOURCES.topik
    ],
    cta: { href: "/topik/archive", label: "Làm đề TOPIK I" }
  },
  {
    slug: "topik-1-la-gi",
    category: "ky-thi",
    title: "TOPIK 1 là gì? Cấu trúc đề, thang điểm và cách đạt cấp 2",
    description: "TOPIK 1 (TOPIK I) gồm Nghe 30 câu và Đọc 40 câu, tổng 200 điểm: 80 điểm đạt cấp 1, 140 điểm đạt cấp 2. Cần bao nhiêu từ và ôn thế nào.",
    date: "2026-12-10",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "TOPIK 1 là gì?",
        paragraphs: [
          "**TOPIK 1** (TOPIK I) là bài thi sơ cấp của kỳ thi năng lực tiếng Hàn TOPIK, gồm **Nghe 30 câu** và **Đọc 40 câu**, tất cả trắc nghiệm, tổng **200 điểm**. Đạt **80 điểm** được cấp 1, đạt **140 điểm** được cấp 2. Bài không có phần Viết, phù hợp người học khoảng 6 tháng tới 1 năm.",
          "TOPIK do Viện Giáo dục Quốc tế Quốc gia Hàn Quốc (NIIED) tổ chức. Bạn không đăng ký theo cấp mà chọn bài TOPIK I hoặc TOPIK II; cấp được xét theo tổng điểm."
        ]
      },
      {
        heading: "Đề TOPIK 1 gồm những phần nào?",
        paragraphs: [
          "Hai phần thi liền nhau trong một tiết, mỗi phần 100 điểm. Với bài thi giấy, thời gian là 40 phút Nghe và 60 phút Đọc, tổng 100 phút."
        ],
        table: {
          head: ["Phần", "Số câu", "Thời gian (thi giấy)", "Điểm"],
          rows: [
            ["Nghe (듣기)", "30", "40 phút", "100"],
            ["Đọc (읽기)", "40", "60 phút", "100"],
            ["**Tổng**", "**70**", "**100 phút**", "**200**"]
          ]
        }
      },
      {
        heading: "Bao nhiêu điểm thì đạt TOPIK 1?",
        paragraphs: [
          "Không có điểm liệt từng phần ở TOPIK I; chỉ xét tổng điểm hai phần."
        ],
        table: {
          head: ["Cấp", "Tổng điểm", "Mức độ"],
          rows: [
            ["Không đạt", "dưới 80", "chưa xếp cấp"],
            ["**Cấp 1**", "80–139", "chào hỏi, mua sắm, giới thiệu bản thân"],
            ["**Cấp 2**", "140–200", "gọi điện, nhờ giúp, dùng nơi công cộng"]
          ]
        }
      },
      {
        heading: "Đề Nghe và Đọc TOPIK 1 hỏi gì?",
        paragraphs: [
          "Phần **Nghe** đi từ câu hỏi đáp ngắn (nghe một câu, chọn câu trả lời hợp lý) tới đoạn hội thoại dài hơn ở cuối đề, hỏi nơi chốn, chủ đề, nội dung khớp và ý chính của người nói.",
          "Phần **Đọc** bắt đầu bằng câu hỏi chủ đề và điền từ vào chỗ trống, sau đó là đọc biển báo, thông báo, rồi các đoạn văn ngắn hỏi nội dung khớp, ý chính và sắp xếp câu. Câu cuối đề dài và khó hơn câu đầu, nên cần chia thời gian."
        ],
        items: [
          "- Nghe: tập trung vào **từ vựng đời sống** (địa điểm, thời gian, mua bán, gia đình).",
          "- Đọc: học **tiểu từ và đuôi câu** cơ bản vì câu điền chỗ trống hỏi trực tiếp.",
          "- Cả hai: luyện bằng [đề thi TOPIK 1 các kỳ đã công bố](/blog/de-thi-topik-1-co-dap-an), có đáp án."
        ]
      },
      {
        heading: "Cần bao nhiêu từ vựng để đạt TOPIK 1?",
        paragraphs: [
          "Theo **Khung giáo trình chuẩn tiếng Hàn quốc tế** của Viện Ngôn ngữ Quốc gia Hàn Quốc, cấp 1 có **735 từ**, cấp 2 thêm **1.100 từ**, cộng dồn khoảng **1.835 từ**. Đây là con số tham chiếu, đề thi không giới hạn trong danh sách này. Danh sách theo từng cấp có trong bài [từ vựng TOPIK theo cấp](/blog/topik-tu-vung-theo-cap).",
          "Học 15 từ mới mỗi ngày bằng flashcard ôn tập ngắt quãng thì khoảng 4 tháng là đủ vốn từ cho cấp 2."
        ]
      },
      {
        heading: "Ôn TOPIK 1 thế nào để đạt cấp 2?",
        paragraphs: [
          "Lộ trình dưới đây dành cho người đã đọc được bảng chữ cái Hangul. Nếu chưa, hãy học [bảng chữ cái tiếng Hàn](/blog/bang-chu-cai-tieng-han) trước, thường mất khoảng một tuần."
        ],
        items: [
          "- Tháng 1–2: 900 từ đầu, tiểu từ 은/는, 이/가, 을/를, đuôi câu -아요/어요, -습니다.",
          "- Tháng 3: thêm 900 từ, ngữ pháp thì quá khứ, tương lai, -고 싶다, -(으)ㄹ 수 있다 (xem [ngữ pháp tiếng Hàn sơ cấp](/blog/ngu-phap-tieng-han-so-cap)).",
          "- Tháng 4: mỗi tuần làm 1–2 đề đủ giờ, ghi lại từ sai vào flashcard.",
          "- Hai tuần cuối: chỉ làm đề và ôn từ sai, không học thêm ngữ pháp mới."
        ]
      },
      {
        heading: "TOPIK 1 khác TOPIK 2 thế nào?",
        paragraphs: [
          "TOPIK II là bài trung và cao cấp (cấp 3 đến 6), có thêm phần **Viết** và tổng 300 điểm. Nhiều trường đại học Hàn Quốc yêu cầu từ cấp 3 trở lên, nên TOPIK I thường là bước kiểm tra giữa chặng hoặc dùng cho hệ học tiếng. Xem bài [TOPIK I và TOPIK II khác gì](/blog/topik-i-va-topik-ii-khac-gi) để so sánh chi tiết."
        ]
      }
    ],
    faq: [
      { q: "TOPIK 1 bao nhiêu điểm thì đạt?", a: "Đạt **80/200** được cấp 1, đạt **140/200** được cấp 2. Dưới 80 điểm không được xếp cấp." },
      { q: "TOPIK 1 có phần Viết không?", a: "Không. TOPIK I chỉ có **Nghe 30 câu** và **Đọc 40 câu**, đều trắc nghiệm. Phần Viết chỉ có ở TOPIK II." },
      { q: "Thi TOPIK 1 mất bao lâu?", a: "Bài thi giấy kéo dài **100 phút**: 40 phút Nghe và 60 phút Đọc, không nghỉ giữa hai phần. Bài thi máy (IBT) có thời gian và số câu khác, xem thông báo của kỳ thi bạn đăng ký." },
      { q: "Học bao lâu thì thi được TOPIK 1?", a: "Học đều mỗi ngày, khoảng **6 tháng tới 1 năm** là đủ để thi TOPIK I. Mốc từ vựng tham chiếu cho cấp 2 khoảng 1.835 từ." },
      { q: "Chứng chỉ TOPIK 1 có hạn bao lâu?", a: "Kết quả TOPIK có giá trị **2 năm** kể từ ngày công bố điểm." }
    ],
    sources: [
      SOURCES.topik,
      { title: "TOPIK test format and levels - National Institute for International Education", url: "https://www.niied.go.kr/web/NIIED/contents/niiedEng/eng_topikOverview" },
      { title: "Khung giáo trình chuẩn tiếng Hàn quốc tế: số từ theo cấp - Viện Ngôn ngữ Quốc gia Hàn Quốc", url: "https://www.korean.go.kr/nkview/nklife/2018_2/28_0203.pdf" },
      { title: "TOPIK 기출문제 (đề thi các kỳ trước) - topik.go.kr", url: "https://www.topik.go.kr/TWSTDY/TWSTDY0090.do" }
    ],
    cta: { href: "/topik", label: "Thi thử TOPIK I" }
  },
  {
    slug: "bang-chu-cai-tieng-han",
    category: "meo-hoc",
    title: "Bảng chữ cái tiếng Hàn: 40 chữ Hangul, cách đọc và cách ghép âm",
    description: "Bảng chữ cái tiếng Hàn đầy đủ: 14 phụ âm, 10 nguyên âm cơ bản, 16 chữ ghép, cách đọc gần với tiếng Việt, cách ghép âm tiết và 7 âm patchim.",
    date: "2026-12-10",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Bảng chữ cái tiếng Hàn có bao nhiêu chữ?",
        paragraphs: [
          "**Bảng chữ cái tiếng Hàn** (Hangul, 한글) hiện dùng **40 chữ**: 24 chữ cơ bản gồm **14 phụ âm** và **10 nguyên âm**, cộng 16 chữ ghép gồm 5 phụ âm đôi và 11 nguyên âm ghép. Chữ được ghép thành từng khối âm tiết, nên học xong bảng chữ cái là đọc được mọi chữ Hàn, dù chưa hiểu nghĩa.",
          "Hangul do vua Sejong (세종대왕) cho soạn và ban hành năm 1446 với tên **훈민정음** (Huấn dân chính âm). Bản gốc có 28 chữ; 4 chữ đã bỏ, còn 24 chữ cơ bản. Số lượng, thứ tự và tên gọi của các chữ được quy định tại điều 4 của **한글 맞춤법** (chuẩn chính tả tiếng Hàn)."
        ]
      },
      {
        heading: "14 phụ âm cơ bản đọc thế nào?",
        paragraphs: [
          "Phụ âm đứng đầu âm tiết đọc gần như cột \"Đọc gần giống\". ㅇ ở đầu âm tiết không đọc, chỉ giữ chỗ; ở cuối âm tiết thì đọc là \"ng\". Phiên âm Latin theo quy tắc La-tinh hoá của Viện Quốc ngữ Quốc gia Hàn Quốc."
        ],
        table: {
          head: ["Chữ", "Tên gọi", "Phiên âm", "Đọc gần giống"],
          rows: [
            ["ㄱ", "기역", "g / k", "giữa \"c\" và \"g\""],
            ["ㄴ", "니은", "n", "n"],
            ["ㄷ", "디귿", "d / t", "giữa \"t\" và \"đ\""],
            ["ㄹ", "리을", "r / l", "giữa \"r\" và \"l\""],
            ["ㅁ", "미음", "m", "m"],
            ["ㅂ", "비읍", "b / p", "giữa \"p\" và \"b\""],
            ["ㅅ", "시옷", "s", "x"],
            ["ㅇ", "이응", "câm / ng", "đầu âm tiết không đọc, cuối âm tiết là \"ng\""],
            ["ㅈ", "지읒", "j", "giữa \"ch\" và \"j\""],
            ["ㅊ", "치읓", "ch", "\"ch\" bật hơi"],
            ["ㅋ", "키읔", "k", "\"kh\" bật hơi"],
            ["ㅌ", "티읕", "t", "\"th\""],
            ["ㅍ", "피읖", "p", "\"p\" bật hơi"],
            ["ㅎ", "히읗", "h", "h"]
          ]
        }
      },
      {
        heading: "10 nguyên âm cơ bản đọc thế nào?",
        paragraphs: [
          "Nguyên âm có nét \"gạch kép\" (ㅑ ㅕ ㅛ ㅠ) là bản thêm âm \"y\" phía trước của nguyên âm gạch đơn. Hai chữ người Việt hay nhầm nhất là **ㅓ** (đọc như \"ơ\") và **ㅗ** (đọc như \"ô\")."
        ],
        table: {
          head: ["Chữ", "Phiên âm", "Đọc gần giống", "Ví dụ"],
          rows: [
            ["ㅏ", "a", "a", "아 [a]"],
            ["ㅑ", "ya", "ia", "야 [ya]"],
            ["ㅓ", "eo", "ơ", "어 [eo]"],
            ["ㅕ", "yeo", "iơ", "여 [yeo]"],
            ["ㅗ", "o", "ô", "오 [o]"],
            ["ㅛ", "yo", "iô", "요 [yo]"],
            ["ㅜ", "u", "u", "우 [u]"],
            ["ㅠ", "yu", "iu", "유 [yu]"],
            ["ㅡ", "eu", "ư", "으 [eu]"],
            ["ㅣ", "i", "i", "이 [i]"]
          ]
        }
      },
      {
        heading: "16 chữ ghép gồm những chữ nào?",
        paragraphs: [
          "**Phụ âm đôi** đọc căng, không bật hơi: ㄲ (kk), ㄸ (tt), ㅃ (pp), ㅆ (ss), ㅉ (jj). Tên gọi thêm chữ 쌍 (đôi) phía trước, ví dụ ㄲ là 쌍기역.",
          "**Nguyên âm ghép** được tạo từ hai nguyên âm cơ bản. Trong tiếng Hàn hiện đại, ㅐ và ㅔ gần như đọc giống nhau, ㅙ ㅚ ㅞ cũng vậy, nên người mới học không cần cố phân biệt khi nghe."
        ],
        table: {
          head: ["Chữ", "Phiên âm", "Đọc gần giống", "Ví dụ"],
          rows: [
            ["ㅐ", "ae", "e", "애 [ae]"],
            ["ㅒ", "yae", "ie", "얘 [yae]"],
            ["ㅔ", "e", "ê", "에 [e]"],
            ["ㅖ", "ye", "iê", "예 [ye]"],
            ["ㅘ", "wa", "oa", "와 [wa]"],
            ["ㅙ", "wae", "oe", "왜 [wae]"],
            ["ㅚ", "oe", "uê", "외 [oe]"],
            ["ㅝ", "wo", "uơ", "워 [wo]"],
            ["ㅞ", "we", "uê", "웨 [we]"],
            ["ㅟ", "wi", "uy", "위 [wi]"],
            ["ㅢ", "ui", "ưi", "의 [ui]"]
          ]
        }
      },
      {
        heading: "Ghép chữ thành âm tiết như thế nào?",
        paragraphs: [
          "Mỗi âm tiết là một khối vuông gồm **phụ âm đầu + nguyên âm**, có thể thêm **phụ âm cuối** (patchim, 받침) ở dưới. Âm tiết luôn bắt đầu bằng phụ âm; nếu không có âm đầu thì viết ㅇ câm, ví dụ 아 [a].",
          "Nguyên âm dọc (ㅏ ㅓ ㅣ…) đặt bên phải phụ âm, nguyên âm ngang (ㅗ ㅜ ㅡ…) đặt bên dưới."
        ],
        items: [
          "- ㄱ + ㅏ = **가** [ga]",
          "- ㄴ + ㅗ = **노** [no]",
          "- ㅎ + ㅏ + ㄴ = **한** [han]",
          "- ㄱ + ㅡ + ㄹ = **글** [geul], nên 한글 đọc là [han-geul]"
        ]
      },
      {
        heading: "Patchim (phụ âm cuối) đọc ra sao?",
        paragraphs: [
          "Có nhiều phụ âm đứng được ở cuối âm tiết, nhưng khi đọc chỉ còn **7 âm**: ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅇ. Các patchim khác quy về một trong bảy âm này theo **표준 발음법** (chuẩn phát âm tiếng Hàn). Biến âm khi ghép từ xem ở bài [phát âm tiếng Hàn cơ bản](/blog/phat-am-tieng-han-co-ban)."
        ],
        table: {
          head: ["Âm đọc", "Các patchim đọc thành âm này", "Ví dụ"],
          rows: [
            ["ㄱ [k]", "ㄱ ㅋ ㄲ", "부엌 đọc [부억]"],
            ["ㄴ [n]", "ㄴ", "산 [san]"],
            ["ㄷ [t]", "ㄷ ㅌ ㅅ ㅆ ㅈ ㅊ ㅎ", "옷 đọc [옫]"],
            ["ㄹ [l]", "ㄹ", "물 [mul]"],
            ["ㅁ [m]", "ㅁ", "밤 [bam]"],
            ["ㅂ [p]", "ㅂ ㅍ", "앞 đọc [압]"],
            ["ㅇ [ng]", "ㅇ", "강 [gang]"]
          ]
        }
      },
      {
        heading: "Học bảng chữ cái tiếng Hàn mất bao lâu?",
        paragraphs: [
          "Phần lớn người mới học đọc được Hangul sau vài ngày tới một tuần nếu học mỗi ngày. Phần khó hơn là nghe và phát âm đúng các cặp như ㄱ ㅋ ㄲ, việc này cần luyện thêm vài tuần. Học xong chữ thì đi tiếp theo [lộ trình 30 ngày cho người mới](/blog/hoc-tieng-han-cho-nguoi-moi-bat-dau).",
          "Cách học nhanh: học theo nhóm thay vì từng chữ, đọc to khi viết, và đọc ngay các từ thật như 한국 [han-guk], 사랑 [sa-rang], 학생 [hak-saeng] thay vì chỉ thuộc bảng."
        ],
        items: [
          "- Ngày 1: 10 nguyên âm cơ bản.",
          "- Ngày 2: 14 phụ âm cơ bản, ghép thử với ㅏ.",
          "- Ngày 3: phụ âm đôi và nguyên âm ghép.",
          "- Ngày 4-5: patchim và đọc từ thật.",
          "- Từ ngày 6: học từ vựng bằng flashcard ([chọn app học tiếng Hàn](/blog/app-hoc-tieng-han)) để vừa ôn chữ vừa có vốn từ."
        ]
      }
    ],
    faq: [
      { q: "Bảng chữ cái tiếng Hàn có bao nhiêu chữ?", a: "Hiện dùng **40 chữ**: 14 phụ âm và 10 nguyên âm cơ bản, cộng 5 phụ âm đôi và 11 nguyên âm ghép." },
      { q: "Ai tạo ra chữ Hangul?", a: "Vua **Sejong** thời Joseon cho soạn và ban hành năm 1446 với tên 훈민정음 (Huấn dân chính âm)." },
      { q: "Chữ ㅇ đọc là gì?", a: "Đứng đầu âm tiết thì **không đọc**, chỉ giữ chỗ cho nguyên âm. Đứng cuối âm tiết thì đọc là \"ng\", ví dụ 강 [gang]." },
      { q: "ㅐ và ㅔ khác nhau thế nào?", a: "Về chữ viết là hai chữ khác nhau, nhưng trong tiếng Hàn hiện đại người Hàn đọc gần như giống nhau. Khi viết thì phải nhớ từ nào dùng chữ nào." },
      { q: "Có cần học phiên âm Latin không?", a: "Không cần. Phiên âm chỉ giúp những ngày đầu; nên chuyển sang đọc thẳng Hangul càng sớm càng tốt vì phiên âm không thể hiện đúng các âm bật hơi và âm căng." }
    ],
    sources: [
      { title: "한글 맞춤법, điều 4 (Viện Quốc ngữ Quốc gia Hàn Quốc)", url: "https://korean.go.kr/kornorms" },
      { title: "표준 발음법, điều 8–9: âm patchim (Viện Quốc ngữ Quốc gia Hàn Quốc)", url: "https://korean.go.kr/kornorms" },
      { title: "Quy tắc La-tinh hoá tiếng Hàn (Viện Quốc ngữ Quốc gia Hàn Quốc)", url: "https://www.korean.go.kr/front_eng/roman/roman_01.do" },
      { title: "Hangul, Wikipedia", url: "https://en.wikipedia.org/wiki/Hangul" }
    ],
    cta: { href: "/explore", label: "Học từ vựng tiếng Hàn" }
  },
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
        paragraphs: [
          "Chỉ thi phần sơ cấp? Xem bài riêng [TOPIK 1 là gì](/blog/topik-1-la-gi) và [đề thi TOPIK 1 có đáp án](/blog/de-thi-topik-1-co-dap-an).","Bạn không chọn cấp khi đăng ký mà chọn **bài TOPIK I hoặc TOPIK II**; cấp được xét theo tổng điểm:"],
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
        paragraphs: [
          "Chỉ luyện TOPIK I? Bài [đề thi TOPIK 1 có đáp án](/blog/de-thi-topik-1-co-dap-an) tách riêng 16 dạng câu Nghe và Đọc.","Bảng dưới liệt kê từ mới nhất đến cũ nhất. Kỳ không có trong bảng là kỳ chưa được công bố đề. Tất cả đều luyện được trực tiếp trên HaechiVN, có chấm điểm và đáp án:"],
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
  {
    slug: "thi-cu-han-quoc-va-ai",
    category: "tin-tuc",
    title: "Thi cử Hàn Quốc và AI: kỳ 수능 2026 phát hiện 111 ca gian lận, Bộ trưởng Giáo dục từ chức",
    description: "Kỳ 수능 2026 ghi nhận 111 ca vi phạm thiết bị điện tử, có ca dùng kính thông minh. Bộ trưởng Giáo dục từ chức. Chuyện gì đã xảy ra và người thi TOPIK cần biết gì.",
    date: "2026-12-08",
    updated: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    cta: { href: "/topik/archive", label: "Luyện đề TOPIK" },
    sections: [
      {
        paragraphs: [
          "Kỳ thi đại học **수능** (CSAT) năm 2026 của Hàn Quốc, tổ chức ngày **19/11/2026**, đã phát hiện **111 ca vi phạm quy định thiết bị điện tử**. Đây là con số cao chưa từng có, và phần lớn không phải do giám thị bắt được bằng mắt mà nhờ hệ thống cảnh báo khẩn cấp toàn quốc.",
          "Sự việc đã kéo theo hệ quả chính trị: **Bộ trưởng Giáo dục 최교진 từ chức ngày 22/11**, tự nhận trách nhiệm vì chưa chuẩn bị đủ trước làn sóng gian lận bằng thiết bị AI.",
        ],
      },
      {
        heading: "111 ca vi phạm được phát hiện thế nào?",
        paragraphs: [
          "Số liệu công bố ngày 20/11 chia theo cách phát hiện, và điều đáng chú ý là phần lớn ca vi phạm lộ ra nhờ **tin nhắn khẩn cấp** gửi tới toàn bộ điện thoại trong vùng thi, buộc thiết bị đang kết nối phải phát ra âm thanh.",
        ],
        table: {
          head: ["Cách phát hiện", "Số ca", "Ghi chú"],
          rows: [
            ["Tin nhắn khẩn cấp toàn quốc", "54", "Ba đợt phát trong giờ thi"],
            ["Dò sóng wifi và biện pháp khác", "52", "Không phải thiết bị nào cũng lộ"],
            ["Bắt quả tang đang dùng", "5", "Kính thông minh, camera nhỏ, tai nghe không dây"],
          ],
        },
      },
      {
        heading: "Vì sao kính thông minh khó chặn?",
        paragraphs: [
          "Từ tháng 10/2026, Bộ Giáo dục và Viện 평가원 đã ban hành hướng dẫn **cấm mang kính thông minh** vào phòng thi, kèm tài liệu tập huấn giám thị nhận diện thiết bị. Giám thị được yêu cầu soi **gọng kính** và cả **cúc áo** của thí sinh.",
          "Nhưng kính thông minh hiện nay gần như không khác kính thường về hình dáng, còn camera siêu nhỏ và tai nghe xương có thể giấu trong tóc hoặc dưới cổ áo. Một chiếc kính có camera và kết nối mạng đủ để chuyển đề ra ngoài và nhận đáp án về trong vài giây, nhanh hơn bất kỳ cách quay cóp truyền thống nào.",
        ],
      },
      {
        heading: "Áp lực từ hai vụ việc trước đó",
        paragraphs: [
          "Ngày **15/11**, thủ khoa kỳ thi kế toán thuế thừa nhận đã gian lận. Vụ việc này là lý do chính khiến dư luận yêu cầu mở rộng kiểm soát thiết bị ra toàn bộ các kỳ thi quốc gia, không chỉ 수능.",
          "Sau đó ít ngày, một thủ khoa kỳ thi LEET (kỳ thi đầu vào trường luật) bị nghi dùng AI, hứa livestream phản bác rồi được phát hiện đã qua đời. Câu chuyện này làm tranh cãi về AI trong thi cử chuyển từ chuyện kỹ thuật sang chuyện đạo đức và áp lực tâm lý lên thí sinh.",
        ],
      },
      {
        heading: "Điều này có nghĩa gì với người thi TOPIK?",
        paragraphs: [
          "TOPIK không phải kỳ thi tuyển sinh quốc gia, nhưng quy định về vật dụng bị cấm đã siết từ trước: mang thiết bị điện tử vào phòng thi có thể bị **cấm thi tới 5 năm**. Xu hướng chung của Hàn Quốc sau tháng 11/2026 là kiểm tra chặt hơn ở mọi kỳ thi có tính pháp lý.",
        ],
        items: [
          "**Để điện thoại ở nơi quy định** trước giờ vào phòng, kể cả khi đã tắt nguồn.",
          "**Không đeo đồng hồ thông minh, kính có camera, tai nghe không dây** - kể cả loại nhỏ.",
          "**Đọc kỹ thông báo của đơn vị tổ chức** (IIG Việt Nam với thí sinh trong nước, NIIED với thí sinh tại Hàn).",
          "**Nhớ rằng TOPIK từ 2029 sẽ dùng AI** trong ra đề và chấm thi, nên quy định về thiết bị sẽ còn thay đổi.",
        ],
      },
    ],
    faq: [
      { q: "111 ca vi phạm là nhiều hay ít?", a: "Rất nhiều so với các năm trước, và quan trọng hơn là **cách phát hiện**: phần lớn nhờ tin nhắn khẩn cấp chứ không phải giám thị nhìn thấy, tức là số ca thực tế có thể còn cao hơn." },
      { q: "Mang điện thoại đã tắt nguồn vào phòng thi có bị xử lý không?", a: "Có. Quy định tính theo việc **mang thiết bị**, không tính theo việc nó đang bật hay tắt. Ở TOPIK, mang thiết bị điện tử có thể bị cấm thi tới 5 năm." },
      { q: "Bộ trưởng từ chức có làm kỳ thi bị huỷ không?", a: "Không. Kỳ 수능 vẫn hoàn tất trong ngày 19/11 và điểm vẫn được công bố theo lịch. Việc từ chức liên quan trách nhiệm chuẩn bị, không phải kết quả kỳ thi." },
    ],
    sources: [SOURCES.apExamAi, SOURCES.etnewsAiGlasses, SOURCES.ytnMinister, SOURCES.bbcTaxCheat, SOURCES.regExamAlert, SOURCES.redditLeet],
  },
  {
    slug: "topik-cau-noi-du-hoc-viec-lam",
    category: "ky-thi",
    title: "TOPIK không chỉ để thi: cầu nối sang visa, học bổng và việc làm ở Hàn Quốc",
    description: "TOPIK 4급 đang trở thành mốc mở cửa: đề án visa miễn chứng minh tài chính, thời gian tìm việc sau tốt nghiệp tới 3 năm, học bổng trường và điểm việc làm E-7-4. Mốc nào dùng vào việc gì.",
    date: "2026-12-08",
    updated: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    cta: { href: "/topik/on-tap", label: "Ôn TOPIK" },
    sections: [
      {
        paragraphs: [
          "Phần lớn người học tiếng Hàn nghĩ TOPIK là thứ để điền vào hồ sơ. Nhưng ở Hàn Quốc, cấp TOPIK là **đơn vị tiền tệ hành chính**: nó đổi được giấy tờ, thời gian cư trú và cả tiền học phí. Tin mới nhất trong tháng 10/2026 cho thấy xu hướng này đang mạnh lên.",
        ],
      },
      {
        heading: "Đề án visa 2026: TOPIK 4급 được miễn chứng minh tài chính",
        paragraphs: [
          "Ngày **7/10/2026**, Bộ Tư pháp Hàn Quốc công bố đề án cải cách visa du học, theo hướng **kiểm tra trước chặt, quản lý sau linh hoạt**. Điểm đáng chú ý nhất với người Việt: sinh viên có **TOPIK 4급** hoặc hoàn thành **KIIP cấp 4** được **miễn nộp chứng minh tài chính** khi xin visa du học.",
          "Đề án cũng tính tách thời gian tìm việc sau tốt nghiệp (visa **D-10**) theo trình độ tiếng Hàn, tối đa tới **3 năm**, và sửa quy định làm thêm cho sinh viên. Phải nói rõ: đây là **đề án đang triển khai**, nhiều mục còn chờ hướng dẫn chi tiết, chưa phải quy định áp dụng ngay từ hôm nay.",
        ],
      },
      {
        heading: "Mốc TOPIK nào dùng vào việc gì?",
        paragraphs: [
          "Không phải cứ cao là tốt cho mọi việc; mỗi ngưỡng mở một nhóm quyền lợi khác nhau. Bảng dưới là các mốc hay được dùng nhất trong hồ sơ du học và việc làm.",
        ],
        table: {
          head: ["Mốc", "Dùng cho"],
          rows: [
            ["**TOPIK 2급**", "Đủ điều kiện tối thiểu của nhiều trường khi vào học (tùy trường)"],
            ["**TOPIK 3급**", "Học đại học bằng tiếng Hàn ở phần lớn trường; một số học bổng trường"],
            ["**TOPIK 4급**", "Mốc của đề án visa mới: miễn chứng minh tài chính; học bổng trường cao hơn; nhiều chương trình thạc sĩ"],
            ["**TOPIK 5-6급**", "Học bổng toàn phần/ bán phần của trường, trợ giảng, việc làm văn phòng"],
          ],
        },
      },
      {
        heading: "TOPIK mở đường học bổng thế nào?",
        paragraphs: [
          "Học bổng Chính phủ **GKS** không bắt buộc TOPIK khi nộp, nhưng **học bổng của trường** thì gần như luôn xét theo cấp TOPIK: mỗi cấp tăng thêm một mức giảm học phí, và nhiều trường giữ mức đó cho các kỳ sau nếu điểm học tập không tụt.",
          "Vì vậy chiến lược tiết kiệm nhất cho người mới là **học tới 4급 trước khi nộp**, thay vì nộp hồ sơ với 3급 rồi đóng học phí đầy đủ trong năm đầu.",
        ],
      },
      {
        heading: "TOPIK mở đường việc làm thế nào?",
        paragraphs: [
          "Với diện lao động kỹ năng, visa **E-7-4** dùng hệ thống tính điểm, trong đó **năng lực tiếng Hàn là một đầu điểm** cùng với tuổi, kinh nghiệm và tay nghề. Với sinh viên tốt nghiệp, D-10 là thời gian để tìm việc, và đề án mới đang tính kéo dài thời gian này cho người có tiếng Hàn tốt hơn.",
          "Một mốc nữa ít người để ý: **KIIP cấp 4** (chương trình hội nhập xã hội) được xem tương đương TOPIK 4급 trong nhiều chính sách, và với người muốn định cư lâu dài thì KIIP còn cộng điểm.",
        ],
      },
      {
        heading: "Lộ trình thực tế tới 4급",
        paragraphs: [
          "TOPIK II tính điểm theo tổng ba phần nghe, đọc, viết; **4급 là 150/300 điểm**. Từ con số 0, người học đều đặn 1-1,5 giờ mỗi ngày thường mất **6-9 tháng**; người đã có nền 2급 thì nhanh hơn nhiều.",
        ],
        items: [
          "**Từ vựng - ngữ pháp**: học tới khoảng 3.000 từ và ngữ pháp trung cấp, ôn bằng thẻ có lặp lại ngắt quãng.",
          "**Nghe - đọc**: luyện đề thật theo kỳ, sai đâu sửa đó thay vì làm tràn lan.",
          "**Viết**: 4 câu 51-54 là phần dễ mất điểm nhất; luyện viết đúng độ dài trước, rồi mới luyện ý.",
          "**Lịch thi**: năm 2026 có 6 đợt PBT, 6 đợt IBT và 3 đợt 말하기; chọn đợt phù hợp rồi tính ngược thời gian ôn.",
        ],
      },
    ],
    faq: [
      { q: "Không có TOPIK 4급 thì không xin được visa du học à?", a: "Vẫn xin được. Miễn chứng minh tài chính chỉ là **phương án đang được đề xuất** cho người có TOPIK 4급; người chưa có vẫn nộp hồ sơ tài chính như hiện nay." },
      { q: "TOPIK 3급 có xin được học bổng trường không?", a: "Có, nhưng mức giảm thường thấp hơn 4급 và tùy trường. Nhiều trường tính học bổng theo bảng cấp, nên chênh một cấp có thể chênh vài chục phần trăm học phí." },
      { q: "IBT khác PBT ở đâu?", a: "PBT thi trên giấy tại điểm thi, IBT thi trên máy tính. Nội dung và thang điểm như nhau; IBT có nhiều đợt hơn nhưng lệ phí khác và số điểm thi ít hơn." },
    ],
    sources: [SOURCES.kstudyVisa, SOURCES.hanibVisa, SOURCES.haniseoulTopik, SOURCES.topikSchedule2026, SOURCES.studyInKoreaScholarship],
  },
  {
    slug: "k-pop-va-ai-bai-hat-dung-nhat",
    category: "tin-tuc",
    title: "Bài hát do AI làm đứng nhất Inkigayo: K-pop đang tranh cãi điều gì",
    description: "Ca khúc tạo bằng AI đứng đầu bảng của một đài truyền hình Hàn Quốc, Inkigayo phản hồi và nghệ sĩ thật lên tiếng. Tranh cãi về bản quyền, dữ liệu huấn luyện và tiêu chuẩn của bảng xếp hạng.",
    date: "2026-12-08",
    updated: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    cta: { href: "/explore", label: "Học từ vựng theo chủ đề" },
    sections: [
      {
        paragraphs: [
          "Đầu tháng 12/2026, một ca khúc được tạo ra bằng **AI tạo sinh** đứng **hạng nhất** bảng xếp hạng của **Inkigayo**, chương trình âm nhạc của đài SBS. Bài hát tên **The Adult I Dreamed Of**, nghệ danh **MEOMURU**.",
          "Ban sản xuất Inkigayo sau đó ra tuyên bố: bảng xếp hạng chỉ tính các bài **phát hành chính thức trên nền tảng nghe nhạc trong nước**, và họ **không có vị thế để loại trừ một bài cụ thể**.",
        ],
      },
      {
        heading: "Vì sao fan phản ứng mạnh?",
        paragraphs: [
          "Lý do không nằm ở việc ghét AI, mà ở **tiêu chuẩn không đồng nhất**. Người xem chỉ ra rằng các bài **OST phim** từng bị loại khỏi danh sách tranh hạng, trong khi một bài AI lại không bị loại. Với fan, điều đó nghĩa là luật đang được áp dụng tùy trường hợp.",
        ],
      },
      {
        heading: "Nghệ sĩ thật nói gì?",
        paragraphs: [
          "**Kim Jae-jung**, cựu thành viên TVXQ!, phản ứng mạnh trên mạng xã hội: anh nói cảm thấy **thương những người thật sự lao động và đổ mồ hôi trên sân khấu**, và đặt câu hỏi Hàn Quốc có cần trao giải Nobel cho máy móc hay không.",
          "Đây không phải lần đầu giới nghệ sĩ Hàn lên tiếng về AI. Nhưng đây là lần đầu một bài AI đứng nhất một bảng xếp hạng **của đài truyền hình**, tức là cấp độ mà giải thưởng cuối năm và hợp đồng quảng cáo dựa vào.",
        ],
      },
      {
        heading: "Ba tranh cãi thật sự phía sau",
        paragraphs: [
          "Bỏ phần cảm xúc sang một bên, có ba câu hỏi kỹ thuật mà Hàn Quốc chưa có câu trả lời:",
        ],
        items: [
          "**Dữ liệu huấn luyện**: AI học từ giọng và bản nhạc của ai, đã xin phép chưa.",
          "**Bản quyền**: bài do AI tạo thì tác giả là ai, ai nhận tiền tác quyền.",
          "**Tiêu chuẩn bảng xếp hạng**: nếu chỉ dựa trên lượt phát hành chính thức, thì bài AI không khác bài người, và mọi bảng xếp hạng sẽ phải định nghĩa lại.",
        ],
      },
      {
        heading: "Người học tiếng Hàn đọc tin này thế nào?",
        paragraphs: [
          "Tin này là một bài đọc tiếng Hàn tốt vì từ vựng lặp lại nhiều và nằm trong nhóm từ trung - cao cấp hay gặp trong đề TOPIK II:",
        ],
        table: {
          head: ["Tiếng Hàn", "Nghĩa", "Hay gặp ở"],
          rows: [
            ["**인공지능**", "trí tuệ nhân tạo", "bài đọc xã hội"],
            ["**작곡**", "sáng tác nhạc", "văn hoá, giải trí"],
            ["**표절**", "đạo văn, đạo nhạc", "tranh luận, pháp luật"],
            ["**논란**", "tranh cãi", "bản tin"],
            ["**저작권**", "bản quyền", "kinh tế, pháp luật"],
          ],
        },
      },
    ],
    faq: [
      { q: "Bài hát AI đó có bị huỷ hạng không?", a: "Không. Inkigayo giữ nguyên kết quả và giải thích rằng bảng xếp hạng dựa trên phát hành chính thức trên nền tảng trong nước, ban sản xuất không loại trừ từng bài." },
      { q: "AI tạo nhạc có vi phạm bản quyền ở Hàn Quốc không?", a: "Chưa có kết luận chung. Vấn đề đang tranh cãi là **dữ liệu huấn luyện** có được phép dùng hay không, và ai giữ quyền với bản thu do AI tạo." },
      { q: "Học tiếng Hàn qua tin giải trí có hiệu quả không?", a: "Có, nếu chọn bài có từ vựng lặp lại. Tin giải trí dùng câu ngắn, nhiều từ cảm xúc và từ Hán-Hàn, rất gần với phần đọc hiểu TOPIK II." },
    ],
    sources: [SOURCES.redditInkigayo, SOURCES.redditKimJaejung],
  },
  {
    slug: "song-o-han-quoc-quan-su-dan-so-ung-xu",
    category: "tin-tuc",
    title: "Sống và du lịch Hàn Quốc: nghĩa vụ quân sự, dân số già và phép lịch sự nơi công cộng",
    description: "Hàn Quốc đang siết tiêu chuẩn nghĩa vụ quân sự vì thiếu người, dân số già nhanh, và du khách nước ngoài liên tục vấp quy tắc ứng xử. Ba chuyện tưởng rời nhau nhưng cùng một gốc.",
    date: "2026-12-08",
    updated: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    cta: { href: "/blog/topik-la-gi", label: "TOPIK là gì" },
    sections: [
      {
        paragraphs: [
          "Ba tin tưởng như không liên quan trong tháng 11/2026 lại cùng chỉ về một chỗ: **Hàn Quốc đang thiếu người**. Thiếu người nên siết nghĩa vụ quân sự, thiếu người nên dân số già nhanh, và thiếu người nên các quy tắc ứng xử nơi công cộng trở thành điểm va chạm với du khách.",
        ],
      },
      {
        heading: "Nghĩa vụ quân sự: ai phải đi, và vì sao đang siết?",
        paragraphs: [
          "Nam công dân Hàn Quốc từ **18 đến 35 tuổi** phải thực hiện nghĩa vụ quân sự; thời hạn tùy quân chủng, phổ biến **khoảng 18 tháng với lục quân**, dài hơn với hải quân và không quân. Người nước ngoài và du học sinh không thuộc diện này.",
          "Điều đang thay đổi là **tiêu chuẩn sức khỏe**. Vì tỉ lệ sinh giảm, số nam đủ tuổi mỗi năm ít đi, nên chính phủ đã **hạ chuẩn thể lực** và **siết các diện được miễn** để giữ đủ quân số. Kết quả là người có vấn đề sức khỏe rõ ràng vẫn có thể bị gọi nhập ngũ, và đây là điểm gây tranh cãi lớn trong xã hội.",
        ],
      },
      {
        heading: "Dân số già: cùng một gốc với nghĩa vụ quân sự",
        paragraphs: [
          "Hàn Quốc có tỉ lệ sinh thuộc nhóm thấp nhất thế giới. Hệ quả không chỉ ở quân đội mà ở mọi thứ liên quan tới lao động: trường học đóng cửa, bệnh viện và viện dưỡng lão thiếu nhân viên, và người nước ngoài trở thành nguồn lao động mà Hàn Quốc không thể bỏ qua.",
          "Đó là lý do các chính sách visa cho sinh viên và lao động kỹ năng trong năm 2026 được nới ra: không phải vì dễ tính hơn, mà vì **cần người ở lại làm việc**.",
        ],
      },
      {
        heading: "Du lịch Hàn Quốc: những quy tắc hay bị vấp",
        paragraphs: [
          "Giữa tháng 11, một nhóm du khách nước ngoài bị xử lý sau khi **chụp ảnh trong nhà tắm hơi công cộng** ở Busan. Cảnh sát kiểm tra hộ chiếu và thiết bị, tìm thấy ảnh chụp bên trong khu tắm. Sự việc gây tranh cãi vì du khách cho rằng họ không biết quy tắc, còn phía Hàn Quốc xem đó là chuyện riêng tư nghiêm trọng.",
          "Đây là các quy tắc thực tế nhất, đọc một lần là tránh được gần hết rắc rối:",
        ],
        items: [
          "**Nhà tắm hơi (목욕탕) khác jjimjilbang (찜질방)**: khu tắm là nơi **không mặc gì** và **tuyệt đối không có điện thoại, camera**; jjimjilbang là khu mặc đồng phục, được dùng điện thoại.",
          "**Không chụp ảnh người lạ** ở bất kỳ khu tắm, phòng thay đồ, nhà vệ sinh. Ở Hàn Quốc đây có thể bị xử lý hình sự, không chỉ bị nhắc nhở.",
          "**Không tip** ở nhà hàng, taxi, khách sạn; để tiền thừa lại có thể bị hiểu là bỏ quên.",
          "**Giữ yên tĩnh trên tàu điện**: nghe nhạc phải dùng tai nghe, không nghe loa ngoài, không nói to.",
          "**Phân loại rác** đúng túi và đúng ngày; nhiều khu dân cư phạt nặng nếu để sai.",
          "**Hình xăm có thể bị từ chối** ở một số nhà tắm hơi, hồ bơi, phòng gym - không phải luật quốc gia mà là quy định riêng của nơi đó.",
        ],
      },
      {
        heading: "Người Việt ở Hàn Quốc cần nhớ gì?",
        paragraphs: [
          "Với du học sinh và người lao động, ba giấy tờ quyết định phần lớn cuộc sống hằng ngày là **thẻ cư trú (ARC)**, **hợp đồng lao động hoặc giấy nhập học**, và **chứng chỉ tiếng Hàn**. Thiếu cái thứ ba thì mọi thứ còn lại đều khó hơn: không đổi được visa dài hạn, không vào được học bổng, không đủ điểm cho diện việc làm kỹ năng.",
          "Và phần “phép lịch sự” ở trên không phải chuyện nhỏ: nó là lý do phổ biến nhất khiến một chuyến đi hoặc một học kỳ trở nên khó chịu, trong khi có thể tránh chỉ bằng vài phút đọc trước.",
        ],
      },
    ],
    faq: [
      { q: "Du học sinh Việt Nam có phải đi nghĩa vụ quân sự Hàn Quốc không?", a: "Không. Nghĩa vụ quân sự Hàn Quốc chỉ áp dụng cho **công dân Hàn Quốc**, kể cả người có hai quốc tịch trong một số trường hợp. Du học sinh nước ngoài không thuộc diện." },
      { q: "Đi jjimjilbang có được mang điện thoại không?", a: "Được, ở khu **jjimjilbang** (mặc đồng phục, phòng nghỉ chung). Nhưng khu **nhà tắm** bên trong thì không: không điện thoại, không camera, không mặc gì." },
      { q: "Vì sao Hàn Quốc siết nghĩa vụ quân sự?", a: "Vì số nam đủ tuổi nhập ngũ giảm theo tỉ lệ sinh. Chính phủ hạ chuẩn thể lực và thu hẹp diện miễn để giữ quân số, điều này đang gây tranh cãi về tính công bằng." },
    ],
    sources: [SOURCES.redditConscript, SOURCES.redditBathhouse],
  },
  {
    slug: "du-hoc-han-quoc-can-gi",
    category: "du-hoc",
    title: "Đi du học Hàn Quốc cần gì? Học lực, tiếng Hàn và tài chính",
    description: "Đi du học Hàn Quốc cần bằng tốt nghiệp THPT, tiếng Hàn hoặc tiếng Anh đủ ngưỡng của trường và 16 đến 20 triệu won trong tài khoản, chuẩn bị trước 6 tháng.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Đi du học Hàn Quốc cần gì để nộp được hồ sơ?",
        paragraphs: [
          "Ba thứ quyết định bạn có nộp được hồ sơ hay không: **bằng tốt nghiệp THPT**, năng lực tiếng Hàn hoặc tiếng Anh đủ ngưỡng của trường, và **chứng minh tài chính** 16 đến 20 triệu won cho hệ lấy bằng. Thiếu một trong ba, hồ sơ dừng ở bước xét tuyển của trường.",
          "Điều kiện chi tiết do từng trường và từng đại sứ quán đặt, nên cùng một bộ hồ sơ có thể đỗ ở trường này và bị hỏi thêm giấy tờ ở trường khác. Đọc thông báo tuyển sinh của trường trước, rồi mới đối chiếu với danh sách giấy tờ của đại sứ quán nơi bạn nộp."
        ]
      },
      {
        heading: "Học lực và bằng cấp cần mức nào?",
        paragraphs: [
          "Mức tối thiểu để vào đại học Hàn Quốc là tốt nghiệp THPT; trường ngôn ngữ cũng chỉ yêu cầu bằng này. Không có kỳ thi tuyển sinh chung, nhưng trường xét học bạ, và nhóm trường top thường đòi điểm trung bình khá trở lên.",
          "Với bậc thạc sĩ, bạn cần bằng đại học, bảng điểm, thư giới thiệu và kế hoạch học tập. Ngành hẹp như y, dược, kiến trúc có yêu cầu riêng về môn học và portfolio, nên kiểm tra trước khi nộp.",
          "Điểm trung bình cũng ảnh hưởng học bổng đầu vào. Nhiều trường tư giảm học phí kỳ đầu cho học sinh giỏi, và giữ mức giảm các kỳ sau nếu điểm không tụt dưới ngưỡng của trường."
        ]
      },
      {
        heading: "Tiếng Hàn cần TOPIK mấy?",
        paragraphs: [
          "Bộ Giáo dục Hàn khuyến nghị **TOPIK 3** cho đại học 4 năm và sau đại học, TOPIK 2 cho cao đẳng. Nhưng danh sách giấy tờ của nhiều đại sứ quán lại ghi TOPIK 4 cho hệ đại học, nên ngưỡng thực tế là ngưỡng của nơi bạn nộp.",
          "Chưa có TOPIK vẫn đi được, bằng hai đường: học một năm tiếng tại trường rồi chuyển lên, hoặc vào chương trình dạy bằng tiếng Anh với IELTS 5.5 hoặc TOEFL iBT 71."
        ],
        table: {
          head: [
            "Hệ",
            "Ngưỡng tiếng thường được yêu cầu"
          ],
          rows: [
            [
              "Cao đẳng (D-2-1)",
              "TOPIK 2, một số đại sứ quán đòi TOPIK 3"
            ],
            [
              "Đại học 4 năm (D-2-2)",
              "TOPIK 3 theo khuyến nghị, TOPIK 4 theo nhiều đại sứ quán"
            ],
            [
              "Thạc sĩ, tiến sĩ (D-2-3, D-2-4)",
              "TOPIK 3 đến 4, hoặc chứng chỉ tiếng Anh nếu học chương trình quốc tế"
            ],
            [
              "Chương trình tiếng Anh",
              "IELTS 5.5, TOEFL iBT 71, TEPS 600"
            ]
          ]
        }
      },
      {
        heading: "Tài chính: cần bao nhiêu tiền?",
        paragraphs: [
          "Ngưỡng bị kiểm tra khi xét visa là **20 triệu won** nếu trường ở Seoul, Incheon hoặc Gyeonggi, **16 triệu won** nếu ở tỉnh, áp cho hệ lấy bằng. Học tiếng Hàn thì thấp hơn: 10 triệu và 8 triệu won.",
          "Đây là ngưỡng xét duyệt, không phải học phí. Học phí trung bình một năm của đại học 4 năm là 7,27 triệu won; trường tư khoảng 8,23 triệu, trường công 4,25 triệu."
        ],
        table: {
          head: [
            "Hạng mục",
            "Seoul, Incheon, Gyeonggi",
            "Các tỉnh"
          ],
          rows: [
            [
              "Visa D-2, hệ lấy bằng",
              "20 triệu won",
              "16 triệu won"
            ],
            [
              "Visa D-4-1, học tiếng",
              "10 triệu won",
              "8 triệu won"
            ],
            [
              "Học phí 1 năm, đại học 4 năm",
              "khoảng 8,27 triệu won",
              "khoảng 6,62 triệu won"
            ]
          ]
        }
      },
      {
        heading: "Hồ sơ cơ bản gồm những gì?",
        paragraphs: [
          "Một bộ hồ sơ D-2 theo trang Study in Korea gồm:"
        ],
        items: [
          "Hộ chiếu và một ảnh 3,5 x 4,5 cm chụp trong 6 tháng gần nhất",
          "Thư mời nhập học chuẩn do hiệu trưởng hoặc trưởng khoa ký, kèm giấy đăng ký kinh doanh của trường",
          "Bằng và bảng điểm cao nhất, có apostille hoặc chứng nhận lãnh sự",
          "Giấy chứng minh tài chính: sổ tiết kiệm hoặc giấy xác nhận số dư",
          "Giấy khám lao phổi, bắt buộc với công dân 35 nước trong đó có Việt Nam",
          "Giấy tờ chứng minh quan hệ gia đình nếu dùng tài khoản của bố mẹ"
        ]
      },
      {
        heading: "Nên chuẩn bị theo thứ tự nào?",
        paragraphs: [
          "Chọn trường và ngành trước, vì học phí, ngưỡng tiếng và hạn nộp khác nhau. Sau đó thi TOPIK hoặc IELTS, rồi mới mở sổ tiết kiệm đúng thời điểm.",
          "**Sổ tiết kiệm nên có trước khi nộp một đến hai tháng** và giữ nguyên số dư đến khi visa được cấp. Hồ sơ bị trả thường vì mở sổ một tuần trước ngày nộp, hoặc rút tiền ngay sau khi in giấy xác nhận.",
          "Nếu nhắm kỳ nhập học tháng 3, hạn nộp của trường thường rơi vào tháng 9 đến tháng 11 năm trước. Kỳ tháng 9 thì nộp từ tháng 3 đến tháng 5, nên lịch chuẩn bị lệch nhau gần nửa năm."
        ]
      }
    ],
    faq: [
      {
        q: "Không có TOPIK thì có đi du học Hàn Quốc được không?",
        a: "Được, nhưng thường qua đường học tiếng. Bạn xin visa D-4-1 vào trường ngôn ngữ, học khoảng một năm, thi TOPIK 3 rồi chuyển sang D-2. Một số trường nhận nhập học có điều kiện với TOPIK 2, kèm yêu cầu học thêm 300 giờ tiếng trong năm đầu. Chương trình dạy bằng tiếng Anh nhận IELTS 5.5 hoặc TOEFL iBT 71."
      },
      {
        q: "Cần bao nhiêu tiền trong tài khoản?",
        a: "Hệ lấy bằng cần 20 triệu won nếu trường ở Seoul, Incheon hoặc Gyeonggi, 16 triệu won nếu ở tỉnh. Học tiếng Hàn cần 10 triệu hoặc 8 triệu won. Một số đại sứ quán ghi bằng USD, tương đương 20.000 và 18.000 USD. Số dư phải giữ đến khi visa được cấp, không phải in xác nhận rồi rút."
      },
      {
        q: "Có phải thi đầu vào không?",
        a: "Không có kỳ thi chung như ở Việt Nam. Trường xét hồ sơ gồm học bạ, chứng chỉ tiếng, thư giới thiệu và bài luận tùy ngành. Ngành nghệ thuật, kiến trúc có thể yêu cầu portfolio hoặc phỏng vấn. Điều kiện tối thiểu vẫn là bằng tốt nghiệp THPT và mức tài chính theo vùng."
      }
    ],
    sources: [
      {
        title: "Student Visa and Stay Status - Study in Korea",
        url: "https://www.studyinkorea.go.kr/ko/plan/visaAndStay.do"
      },
      {
        title: "Study visa D-2 checklist - Korean Embassy",
        url: "https://www.visaforkorea.mn/sites/g/files/tmzbdl2131/files/instructions/homepage/checklist%20en/EN_D_2_1-4_STUDENT.pdf"
      },
      {
        title: "Applying for a D-2 Visa - Ewha Womans University",
        url: "http://isa.ewha.ac.kr/oisa/2178/subview.do"
      },
      {
        title: "Studying in Korea in 2026: tuition, students, work hours - EpicKor",
        url: "https://www.epickor.com/blog/496"
      },
      {
        title: "Korean language school (D-4) vs degree programs (D-2) - LACHA Korea Guide",
        url: "https://lacha.co.kr/korea-guide/en/korea-language-school-vs-degree"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "visa-d2-1-du-hoc-dai-hoc",
    category: "du-hoc",
    title: "Visa D-2-1 du học Hàn Quốc: điều kiện, hồ sơ và thời hạn",
    description: "D-2-1 là visa hệ cao đẳng 2 đến 3 năm, không phải đại học 4 năm. Điều kiện, hồ sơ, thời hạn và cách gia hạn visa D-2-1 khi đang học tại Hàn.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Visa D-2-1 có phải visa đại học không?",
        paragraphs: [
          "Không. Theo trang Study in Korea của chính phủ Hàn, **D-2-1 là visa hệ cao đẳng** (associate degree, 2 đến 3 năm), còn hệ đại học 4 năm dùng D-2-2. Nhiều bài viết tiếng Việt gọi D-2-1 là visa đại học, và đó là lý do hồ sơ khai sai mã.",
          "Mã visa không chỉ là thủ tục. Nó quyết định thời hạn được cấp, số giờ làm thêm và việc sau này bạn có chuyển được sang visa tìm việc hay không."
        ]
      },
      {
        heading: "Các mã D-2 và việc bạn cần",
        paragraphs: [
          "D-2 là nhóm visa du học, chia theo bậc học. Chọn đúng mã ngay từ lúc xin thư mời nhập học, vì sửa sau khi visa đã dán vào hộ chiếu là làm lại từ đầu."
        ],
        table: {
          head: [
            "Mã",
            "Bậc học"
          ],
          rows: [
            [
              "D-2-1",
              "Cao đẳng, 2 đến 3 năm"
            ],
            [
              "D-2-2",
              "Đại học 4 năm"
            ],
            [
              "D-2-3",
              "Thạc sĩ"
            ],
            [
              "D-2-4",
              "Tiến sĩ"
            ],
            [
              "D-2-5",
              "Nghiên cứu, thực tập sau tiến sĩ"
            ],
            [
              "D-2-6",
              "Sinh viên trao đổi"
            ],
            [
              "D-2-7",
              "Vừa học vừa làm"
            ]
          ]
        }
      },
      {
        heading: "Điều kiện xin visa D-2-1",
        paragraphs: [
          "Bạn cần bằng tốt nghiệp THPT, thư mời nhập học của trường cao đẳng, **TOPIK 2 hoặc 3** tùy trường, và chứng minh tài chính 20 triệu won nếu trường ở vùng thủ đô, 16 triệu nếu ở tỉnh.",
          "Công dân Việt Nam phải nộp thêm **giấy khám lao phổi** tại bệnh viện được đại sứ quán chỉ định. Ngành thực hành như điều dưỡng, đầu bếp, kỹ thuật viên có thể yêu cầu chứng chỉ nghề hoặc phỏng vấn riêng.",
          "Trường cao đẳng thường nhận TOPIK 2 và có lớp tiếng nội bộ cho người chưa đủ. Đổi lại, ngành học hẹp hơn đại học và ít lựa chọn chuyển tiếp, nên hỏi kỹ trước khi chọn."
        ]
      },
      {
        heading: "Hồ sơ D-2-1 gồm những giấy gì?",
        paragraphs: [
          "Danh sách dưới đây theo mẫu chung của đại sứ quán và trang Study in Korea. Mỗi trường có thể đòi thêm, nên luôn đối chiếu với thông báo tuyển sinh."
        ],
        items: [
          "Hộ chiếu và ảnh 3,5 x 4,5 cm chụp trong 6 tháng",
          "Thư mời nhập học chuẩn và giấy đăng ký kinh doanh của trường",
          "Bằng tốt nghiệp THPT và bảng điểm, có apostille hoặc chứng nhận lãnh sự",
          "Giấy chứng minh tài chính: sổ tiết kiệm hoặc giấy xác nhận số dư",
          "Giấy tờ chứng minh quan hệ gia đình nếu tài khoản đứng tên bố mẹ",
          "Giấy khám lao phổi với công dân Việt Nam",
          "Đơn xin visa và lệ phí, khoảng 60 USD cho visa một lần nhập cảnh"
        ]
      },
      {
        heading: "Thời hạn visa và cách gia hạn",
        paragraphs: [
          "Visa D-2 được cấp tối đa **2 năm một lần**. Với hệ cao đẳng, tổng thời gian được ở lại là tối đa 3 năm sau khi nhập học, hoặc 4 năm với chương trình 3 năm.",
          "Gia hạn nộp từ **4 tháng trước ngày hết hạn đến đúng ngày hết hạn**, tại cơ quan xuất nhập cảnh quản lý địa chỉ của bạn. Nộp muộn bị phạt.",
          "Hồ sơ gia hạn thường gồm đơn, hộ chiếu, thẻ cư trú, giấy xác nhận đang học, bảng điểm học kỳ trước, biên lai học phí và giấy chứng minh tài chính."
        ]
      },
      {
        heading: "Học xong cao đẳng có lên đại học được không?",
        paragraphs: [
          "Được. Bạn có thể chuyển tiếp vào năm 3 của trường đại học liên kết hoặc thi tuyển lại, thường cần TOPIK 4 và điểm trung bình đủ ngưỡng của trường nhận.",
          "Nhưng nếu mục tiêu là bằng đại học 4 năm, xin thẳng D-2-2 ngay từ đầu rẻ và nhanh hơn: một lần xin visa, một lần làm thủ tục nhập học, không mất thời gian chuyển tiếp.",
          "Thời gian chuyển tiếp thường mất một học kỳ vì phải xét lại tín chỉ. Nếu đã học 2 năm cao đẳng, bạn có thể vào năm 3 đại học cùng ngành, nhưng ngành khác thì gần như học lại từ đầu."
        ]
      }
    ],
    faq: [
      {
        q: "D-2-1 và D-2-2 khác nhau ở đâu?",
        a: "D-2-1 dành cho chương trình cao đẳng 2 đến 3 năm, thường là trường nghề hoặc cao đẳng cộng đồng. D-2-2 dành cho đại học 4 năm. Khác biệt nằm ở bậc học ghi trên thư mời nhập học, không phải ở tên trường. Cả hai đều được cấp tối đa 2 năm một lần."
      },
      {
        q: "Có được làm thêm khi học cao đẳng không?",
        a: "Có, sau khi được cơ quan xuất nhập cảnh cho phép. Sinh viên năm 1 và 2 có TOPIK 3 được làm 25 giờ mỗi tuần trong học kỳ, không giới hạn vào cuối tuần và kỳ nghỉ. Chưa đủ TOPIK thì còn 10 giờ mỗi tuần. Làm không xin phép có thể bị phạt và trục xuất."
      },
      {
        q: "Gia hạn visa cần chuẩn bị gì?",
        a: "Bạn nộp từ 4 tháng trước ngày hết hạn, mang hộ chiếu, thẻ cư trú, giấy xác nhận đang học, bảng điểm và biên lai học phí. Điểm trung bình từ C trở lên thì hồ sơ thường được xử lý nhanh. Bị cảnh báo học vụ hoặc nợ học phí có thể bị cắt ngắn thời hạn gia hạn."
      }
    ],
    sources: [
      {
        title: "Student Visa and Stay Status - Study in Korea",
        url: "https://www.studyinkorea.go.kr/ko/plan/visaAndStay.do"
      },
      {
        title: "Study visa D-2 checklist - Korean Embassy",
        url: "https://www.visaforkorea.mn/sites/g/files/tmzbdl2131/files/instructions/homepage/checklist%20en/EN_D_2_1-4_STUDENT.pdf"
      },
      {
        title: "Applying for a D-2 Visa - Ewha Womans University",
        url: "http://isa.ewha.ac.kr/oisa/2178/subview.do"
      },
      {
        title: "Korean language school (D-4) vs degree programs (D-2) - LACHA Korea Guide",
        url: "https://lacha.co.kr/korea-guide/en/korea-language-school-vs-degree"
      },
      {
        title: "D-2 student visa Korea guide 2026 - Koreanomics",
        url: "https://koreanomics.com/d2-student-visa-korea-guide"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "visa-d4-1-hoc-tieng-han",
    category: "du-hoc",
    title: "Visa D-4-1 học tiếng Hàn: điều kiện, học phí và đường lên D-2",
    description: "Visa D-4-1 cho người học tiếng Hàn tại trường ngôn ngữ: điều kiện, học phí một kỳ 10 tuần, thời hạn 6 tháng một lần và cách chuyển sang D-2.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Visa D-4-1 là gì?",
        paragraphs: [
          "**D-4-1 là visa học tiếng Hàn** tại trung tâm ngôn ngữ của trường đại học, không phải visa lấy bằng. Nó cho bạn ở Hàn 6 tháng một lần, tối đa 2 năm, và là con đường phổ biến nhất của người chưa có TOPIK 3.",
          "Điều kiện vào trường ngôn ngữ nhẹ hơn nhiều so với đại học: chỉ cần bằng tốt nghiệp THPT, không cần TOPIK, không có thi đầu vào. Bạn làm bài kiểm tra xếp lớp sau khi nhập học."
        ]
      },
      {
        heading: "Hồ sơ và điều kiện tài chính",
        paragraphs: [
          "Hồ sơ gồm đơn, hộ chiếu, ảnh, bằng tốt nghiệp có apostille, giấy tờ gia đình và giấy chứng minh tài chính. Mức tài chính cho học tiếng là **10 triệu won** ở vùng thủ đô và **8 triệu won** ở tỉnh.",
          "Trường hợp phổ biến là dùng tài khoản của bố mẹ, khi đó phải nộp thêm giấy chứng minh quan hệ gia đình. Công dân Việt Nam vẫn phải khám lao phổi, và bằng cấp phải được apostille hoặc chứng nhận lãnh sự.",
          "Chọn trường ngôn ngữ nên dựa vào nơi bạn định học đại học. Học tiếng tại chính trường đó giúp bạn quen giảng đường, xin thư giới thiệu và đôi khi được miễn lệ phí xét tuyển khi chuyển lên."
        ]
      },
      {
        heading: "Học phí một kỳ 10 tuần là bao nhiêu?",
        paragraphs: [
          "Một kỳ chuẩn là 10 tuần, khoảng 200 giờ học, 4 giờ mỗi ngày từ thứ hai đến thứ sáu. Học phí ở các trường lớn tại Seoul từ 1,78 đến 1,96 triệu won một kỳ, chưa kể lệ phí xét tuyển.",
          "Bảng dưới là giá niêm yết cho kỳ xuân 2027. Trường ở tỉnh như Pusan hay Hannam rẻ hơn khoảng 300.000 đến 500.000 won mỗi kỳ, và Hannam thu trọn một năm 6,9 triệu won gồm học phí, bảo hiểm và ký túc xá."
        ],
        table: {
          head: [
            "Trường",
            "Học phí một kỳ",
            "Tổng kỳ đầu"
          ],
          rows: [
            [
              "Yonsei, Trung tâm tiếng Hàn",
              "1.960.000 won",
              "2.090.000 won"
            ],
            [
              "Seoul National, lớp buổi sáng",
              "1.800.000 won",
              "1.900.000 won"
            ],
            [
              "Korea University",
              "1.800.000 won",
              "1.920.000 won"
            ],
            [
              "Ewha, Trung tâm ngôn ngữ",
              "1.850.000 won",
              "1.970.000 won"
            ],
            [
              "Sungkyunkwan",
              "1.780.000 won",
              "1.860.000 won"
            ],
            [
              "Pusan National, Busan",
              "1.500.000 won",
              "1.500.000 won"
            ],
            [
              "Hannam, Daejeon",
              "1.400.000 won",
              "1.470.000 won"
            ]
          ]
        }
      },
      {
        heading: "Thời hạn: vì sao chỉ được 6 tháng?",
        paragraphs: [
          "D-4-1 được cấp **6 tháng một lần**, không phải cả năm, và mỗi lần gia hạn thêm tối đa 6 tháng. Tổng thời gian học tiếng được ở lại tối đa 2 năm.",
          "Gia hạn phụ thuộc **tỷ lệ điểm danh**. Từ 70% trở lên là mức tối thiểu để được gia hạn; dưới mức đó bạn chỉ được gia hạn một lần kèm giải trình, và lần thứ hai sẽ bị từ chối. Trường thường yêu cầu 80% để lên lớp."
        ]
      },
      {
        heading: "Chuyển từ D-4-1 sang D-2 bằng cách nào?",
        paragraphs: [
          "Có ba đường theo hướng dẫn của Bộ Giáo dục Hàn:"
        ],
        items: [
          "Thi lấy TOPIK 3 cho đại học 4 năm, TOPIK 2 cho cao đẳng, rồi nộp hồ sơ đại học",
          "Học đủ 1 năm tại trung tâm ngôn ngữ của chính trường đó và đạt bài kiểm tra của trường, không cần TOPIK",
          "Được nhận có điều kiện với TOPIK 2, kèm cam kết học thêm 300 giờ tiếng trong năm đầu",
          "Nộp đơn đổi trạng thái tại cơ quan xuất nhập cảnh, không phải về nước xin lại visa"
        ]
      },
      {
        heading: "Học tiếng có được làm thêm không?",
        paragraphs: [
          "Được, nhưng chậm hơn sinh viên đại học: phải **chờ 6 tháng** kể từ ngày nhập cảnh mới được xin phép làm thêm, và cần điểm danh trung bình từ 90% trở lên.",
          "Có TOPIK 2 bạn được 20 giờ mỗi tuần, chưa có thì 10 giờ. Khác với D-2, D-4 không có ngoại lệ vào cuối tuần và kỳ nghỉ, nên kế hoạch cày tiền trong hè để đóng học kỳ sau không khả thi.",
          "Tính cả học phí và sinh hoạt, một năm học tiếng ở Seoul tốn hơn ở tỉnh đáng kể, phần lớn là nhà ở. Khoản đặt cọc nhà thường phải trả trước vài tháng tiền thuê, nên đừng dồn hết tiền vào học phí."
        ]
      }
    ],
    faq: [
      {
        q: "Học tiếng Hàn ở Hàn mất bao lâu?",
        a: "Một khóa tiếng thường 1 năm, gồm 4 kỳ 10 tuần. Visa D-4-1 cho ở tối đa 2 năm, đủ để lên TOPIK 4 nếu học đều. Thực tế nhiều bạn dừng sau 6 đến 12 tháng để chuyển sang D-2 khi đã có TOPIK 3."
      },
      {
        q: "Có cần bằng đại học để học tiếng không?",
        a: "Không. Trường ngôn ngữ chỉ yêu cầu bằng tốt nghiệp THPT hoặc tương đương. Bạn vẫn phải nộp bảng điểm và bằng có apostille, và nếu đã học đại học thì nộp bằng đại học sẽ thuận hơn khi xin visa."
      },
      {
        q: "Trượt TOPIK 3 thì có mất visa không?",
        a: "Không mất ngay. Bạn vẫn gia hạn D-4-1 nếu điểm danh đủ và còn thời gian trong mức 2 năm. Hết mức đó mà chưa vào được đại học thì phải về nước hoặc chuyển sang trường nghề. Vì vậy nên đặt mốc thi TOPIK từ kỳ thứ ba."
      }
    ],
    sources: [
      {
        title: "Student Visa and Stay Status - Study in Korea",
        url: "https://www.studyinkorea.go.kr/ko/plan/visaAndStay.do"
      },
      {
        title: "Regular Korean Language Program - Hannam University",
        url: "https://cklks.hnu.kr/eng/admission/admission_01.html"
      },
      {
        title: "Korean language school fees for spring 2027 - EpicKor",
        url: "https://www.epickor.com/blog/494"
      },
      {
        title: "Korean language school (D-4) vs degree programs (D-2) - LACHA Korea Guide",
        url: "https://lacha.co.kr/korea-guide/en/korea-language-school-vs-degree"
      },
      {
        title: "Applying for a D-2 Visa - Ewha Womans University",
        url: "http://isa.ewha.ac.kr/oisa/2178/subview.do"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "visa-d2-3-thac-si-nghien-cuu",
    category: "du-hoc",
    title: "Visa D-2-3 thạc sĩ Hàn Quốc: hồ sơ, thời hạn và gia hạn",
    description: "Visa D-2-3 dành cho học thạc sĩ tại Hàn: hồ sơ, chứng minh tài chính, thời hạn 2 năm một lần và cách gia hạn khi đang viết luận tốt nghiệp tại Hàn.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Visa D-2-3 dành cho ai?",
        paragraphs: [
          "**D-2-3 là visa thạc sĩ** tại các trường đại học và chuyên ngành sau đại học của Hàn. Nghiên cứu sinh và thực tập sau tiến sĩ không dùng mã này mà dùng D-2-5. Bài viết đi từ hồ sơ đến gia hạn theo quy định đang áp dụng.",
          "Điều kiện học thuật tối thiểu là bằng đại học 4 năm. Một số chuyên ngành như MBA, luật yêu cầu thêm kinh nghiệm hoặc chứng chỉ, và trường quyết định chứ không phải cơ quan xuất nhập cảnh.",
          "Khác với đại học, hồ sơ thạc sĩ nặng về nghiên cứu: giáo sư hướng dẫn xem kế hoạch học tập trước khi trường cấp thư mời. Liên hệ giáo sư từ 6 đến 12 tháng trước hạn nộp là cách phổ biến để có suất."
        ]
      },
      {
        heading: "D-2-3 khác D-2-4 và D-2-5 ở đâu?",
        paragraphs: [
          "Ba mã này hay bị dùng lẫn. Chọn sai mã thì hồ sơ gia hạn sau này sẽ bị hỏi, vì thời hạn tối đa và giấy tờ chứng minh khác nhau."
        ],
        table: {
          head: [
            "Mã",
            "Bậc học",
            "Thời gian đào tạo thường gặp"
          ],
          rows: [
            [
              "D-2-3",
              "Thạc sĩ",
              "2 năm"
            ],
            [
              "D-2-4",
              "Tiến sĩ",
              "3 đến 5 năm"
            ],
            [
              "D-2-5",
              "Nghiên cứu, thực tập sau tiến sĩ",
              "1 đến 2 năm"
            ]
          ]
        }
      },
      {
        heading: "Hồ sơ xin D-2-3 gồm những gì?",
        paragraphs: [
          "Danh sách dưới đây theo mẫu của một trường đại học quốc lập và đại sứ quán; mỗi trường có thể đòi thêm."
        ],
        items: [
          "Hộ chiếu còn hạn ít nhất 6 tháng và ảnh 3,5 x 4,5 cm",
          "Thư mời nhập học chuẩn, ghi rõ bậc thạc sĩ, ngành và thời gian đào tạo",
          "Bằng đại học và bảng điểm, có apostille hoặc chứng nhận lãnh sự",
          "Giấy chứng minh tài chính hoặc thư xác nhận học bổng",
          "Kế hoạch học tập và thư giới thiệu, theo yêu cầu của từng trường",
          "Giấy khám lao phổi với công dân Việt Nam"
        ]
      },
      {
        heading: "Chứng minh tài chính khi học thạc sĩ",
        paragraphs: [
          "Mức chuẩn vẫn là **20 triệu won** ở vùng thủ đô và **16 triệu won** ở tỉnh, giống hệ đại học. Điểm khác là thư xác nhận học bổng, trợ cấp nghiên cứu hoặc hợp đồng trợ giảng có thể thay cho sổ tiết kiệm.",
          "Sinh viên có học bổng toàn phần của chính phủ thường chỉ nộp giấy xác nhận học bổng. Với trợ lý nghiên cứu, giấy xác nhận mức trợ cấp của phòng thí nghiệm là giấy tờ có giá trị nhất, vì nó cho thấy thu nhập đều hàng tháng."
        ]
      },
      {
        heading: "Thời hạn và gia hạn",
        paragraphs: [
          "Mỗi lần cấp tối đa **2 năm**, và tổng thời gian được ở lại cho bậc thạc sĩ là tối đa 5 năm sau khi nhập học, 6 năm với chương trình 3 năm.",
          "Gia hạn nộp từ 4 tháng trước ngày hết hạn. Hồ sơ gồm đơn, hộ chiếu, thẻ cư trú, giấy xác nhận đang học, bảng điểm kỳ trước, giấy chứng minh tài chính và giấy xác nhận chỗ ở.",
          "Nếu đang viết luận sau khi hết thời gian học, bạn vẫn gia hạn được với tư cách học viên đã hoàn thành chương trình, kèm xác nhận của khoa. Đừng để hết hạn rồi mới xin, vì nộp muộn bị phạt.",
          "Trường hợp đổi ngành hoặc chuyển trường giữa chừng, thời hạn gia hạn có thể bị xét lại. Nếu buộc phải đổi, làm thủ tục sớm và xin xác nhận của cả khoa cũ lẫn khoa mới."
        ]
      },
      {
        heading: "Làm thêm và ở lại sau tốt nghiệp",
        paragraphs: [
          "Thạc sĩ có **TOPIK 4** được làm 30 giờ mỗi tuần trong học kỳ và không giới hạn vào kỳ nghỉ; chưa đủ TOPIK 4 thì 15 giờ. Mức này cao hơn sinh viên đại học vì thời gian trên lớp ít hơn.",
          "Sau tốt nghiệp, bạn có thể đổi sang **D-10** để tìm việc trong thời gian quy định của loại visa đó. Nộp trong vòng 1 năm kể từ ngày tốt nghiệp thường được miễn phần chấm điểm của hệ thống điểm."
        ]
      }
    ],
    faq: [
      {
        q: "Học thạc sĩ có cần TOPIK 4 mới được nhập học không?",
        a: "Không bắt buộc với mọi trường. Chương trình dạy bằng tiếng Hàn thường yêu cầu TOPIK 3 hoặc 4, còn chương trình quốc tế dạy bằng tiếng Anh nhận IELTS 5.5 hoặc TOEFL iBT 71. Thiếu tiếng vẫn có thể được nhận có điều kiện, kèm cam kết học tiếng trong năm đầu."
      },
      {
        q: "Học thạc sĩ có được đưa vợ hoặc chồng sang không?",
        a: "Có, nhưng người thân đi theo bằng visa F-3, và bạn phải chứng minh đủ khả năng tài chính cho cả hai người. Thời hạn F-3 gắn với thời hạn D-2-3 của bạn. Hồ sơ cần giấy đăng ký kết hôn và giấy tờ chứng minh quan hệ."
      },
      {
        q: "Đang viết luận thì gia hạn visa thế nào?",
        a: "Bạn xin gia hạn với tư cách học viên đã hoàn thành chương trình, kèm xác nhận của khoa hoặc giáo sư hướng dẫn. Nộp từ 4 tháng trước ngày hết hạn, mang hộ chiếu, thẻ cư trú, bảng điểm và giấy xác nhận chỗ ở. Nộp muộn bị phạt, và thời gian chờ xử lý vài tuần nên đừng sát ngày."
      }
    ],
    sources: [
      {
        title: "Student Visa and Stay Status - Study in Korea",
        url: "https://www.studyinkorea.go.kr/ko/plan/visaAndStay.do"
      },
      {
        title: "D-2 Visa Application - Chungbuk National University",
        url: "https://oia.cbnu.ac.kr/home/sub.do?menukey=7639"
      },
      {
        title: "Applying for a D-2 Visa - Ewha Womans University",
        url: "http://isa.ewha.ac.kr/oisa/2178/subview.do"
      },
      {
        title: "Extension of stay: procedure - HiKorea",
        url: "https://www.hikorea.go.kr/info/InfoDatail.pt?CAT_SEQ=181&PARENT_ID=140"
      },
      {
        title: "Korean language school (D-4) vs degree programs (D-2) - LACHA Korea Guide",
        url: "https://lacha.co.kr/korea-guide/en/korea-language-school-vs-degree"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "chung-minh-tai-chinh-du-hoc-han",
    category: "du-hoc",
    title: "Chứng minh tài chính du học Hàn Quốc: cần bao nhiêu và dùng giấy gì?",
    description: "Chứng minh tài chính du học Hàn cần 20 triệu won ở vùng thủ đô, 16 triệu ở tỉnh. Cách dùng sổ tiết kiệm, người bảo lãnh và lỗi hay bị từ chối.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Chứng minh tài chính du học Hàn cần bao nhiêu?",
        paragraphs: [
          "Mức bị kiểm tra là **20 triệu won** cho hệ lấy bằng ở Seoul, Incheon, Gyeonggi và **16 triệu won** ở tỉnh. Học tiếng Hàn cần 10 triệu và 8 triệu won. Đây là ngưỡng xét duyệt, không phải học phí, và phải giữ trong tài khoản đến khi visa được cấp.",
          "Một số đại sứ quán ghi bằng USD, tương đương 20.000 và 18.000 USD. Con số có thể cao hơn với trường hợp hồ sơ yếu, nên hỏi lại phòng tuyển sinh trước khi mở sổ."
        ],
        table: {
          head: [
            "Loại hồ sơ",
            "Vùng thủ đô",
            "Các tỉnh"
          ],
          rows: [
            [
              "Visa D-2, hệ lấy bằng",
              "20 triệu won",
              "16 triệu won"
            ],
            [
              "Visa D-4-1, học tiếng",
              "10 triệu won",
              "8 triệu won"
            ],
            [
              "Học bổng toàn phần",
              "thư xác nhận học bổng",
              "thư xác nhận học bổng"
            ]
          ]
        }
      },
      {
        heading: "Sổ tiết kiệm hay giấy xác nhận số dư?",
        paragraphs: [
          "Số dư chứng minh khác với tiền thực tiêu; xem bài [chi phí du học Hàn Quốc](/blog/chi-phi-du-hoc-han-quoc) để biết năm đầu tốn bao nhiêu.",
          "Cả hai đều là giấy do ngân hàng phát hành; khác nhau ở chỗ sổ tiết kiệm cho thấy tiền đã nằm đó bao lâu. Đại sứ quán thường yêu cầu giấy phát hành trong **30 ngày** gần nhất.",
          "Có nơi nhận giấy ghi thời hạn sử dụng tới 6 tháng. Nếu trường hoặc đại sứ quán yêu cầu khung thời gian ngắn hơn, theo hướng dẫn của nơi nhận hồ sơ.",
          "Giấy xác nhận số dư chỉ nói bạn có bao nhiêu tiền tại một thời điểm. Nếu hồ sơ xử lý lâu, đại sứ quán có thể yêu cầu bản mới, nên đừng nộp sát ngày bay."
        ]
      },
      {
        heading: "Ai được đứng tên bảo lãnh?",
        paragraphs: [
          "Bố mẹ là người bảo lãnh phổ biến nhất, và khi đó bắt buộc có **giấy chứng minh quan hệ gia đình**. Người bảo lãnh cần thêm giấy xác nhận việc làm, giấy nộp thuế hoặc bảng lương để chứng minh nguồn tiền.",
          "Vợ hoặc chồng chỉ được bảo lãnh nếu đang làm việc hợp pháp tại Hàn. Anh chị em, họ hàng xa thường không được chấp nhận, vì hồ sơ phải chứng minh được nghĩa vụ hỗ trợ."
        ]
      },
      {
        heading: "Những lỗi khiến hồ sơ bị hỏi lại",
        paragraphs: [
          "Phần lớn hồ sơ bị trả không phải vì thiếu tiền mà vì giấy tờ không khớp:"
        ],
        items: [
          "Mở sổ một tuần trước ngày nộp, nhìn là biết tiền vay",
          "Rút tiền sau khi in giấy xác nhận, số dư không còn đúng",
          "Tên trên sổ khác tên hộ chiếu, thiếu giấy đổi tên",
          "Dùng tài khoản của bố mẹ nhưng không có giấy quan hệ gia đình",
          "Nộp giấy xác nhận quá cũ, quá 30 ngày",
          "Không giải thích được nguồn tiền khi số dư tăng đột ngột"
        ]
      },
      {
        heading: "Đã ở Hàn thì chứng minh thế nào?",
        paragraphs: [
          "Khi gia hạn visa hoặc đổi từ D-4 sang D-2, bạn phải nộp **giấy xác nhận số dư của ngân hàng Hàn** đứng tên chính bạn; tài khoản của bố mẹ ở Việt Nam không dùng được cho bước này.",
          "Vì vậy hãy mở tài khoản ngay sau khi có thẻ cư trú và giữ một khoản đủ cho học phí kỳ tới. Chuyển tiền sát ngày nộp thường để lại lịch sử giao dịch khó giải thích."
        ]
      },
      {
        heading: "Không đủ tiền thì có cách nào?",
        paragraphs: [
          "Ba cách hợp lệ: xin học bổng của trường, chọn trường ở tỉnh với ngưỡng 16 triệu won, hoặc đi đường học tiếng trước với ngưỡng 8 triệu won.",
          "**Đừng vay tiền để làm sổ rồi rút ngay.** Cơ quan xét visa có thể yêu cầu giải trình nguồn tiền, và một hồ sơ bị đánh dấu sẽ khó xin lại.",
          "Một cách khác là xin trợ cấp từ phòng thí nghiệm nếu học sau đại học. Giấy xác nhận trợ cấp hàng tháng có giá trị tương đương một phần sổ tiết kiệm, và nhiều trường ghi rõ mức này trong thư mời."
        ]
      }
    ],
    faq: [
      {
        q: "Có phải gửi tiền vào ngân hàng Hàn trước khi xin visa không?",
        a: "Không. Ở bước xin visa, giấy xác nhận số dư của ngân hàng Việt Nam là đủ, miễn là đứng tên bạn hoặc bố mẹ và có giấy quan hệ gia đình. Chỉ khi gia hạn hoặc đổi trạng thái tại Hàn bạn mới cần tài khoản ngân hàng Hàn đứng tên mình."
      },
      {
        q: "Số dư 20 triệu won có bị giữ không?",
        a: "Không bị phong toả, nhưng phải duy trì đến khi visa được cấp. Nhiều đại sứ quán kiểm tra lại số dư hoặc yêu cầu giấy xác nhận mới nếu hồ sơ xử lý lâu. Rút tiền ngay sau khi nộp là lý do phổ biến khiến hồ sơ bị từ chối."
      },
      {
        q: "Học bổng có thay được chứng minh tài chính không?",
        a: "Có, nếu thư xác nhận học bổng ghi rõ mức hỗ trợ và thời gian cấp. Học bổng toàn phần thường được chấp nhận thay cho sổ tiết kiệm. Học bổng một phần thì vẫn phải bù phần còn thiếu bằng giấy xác nhận số dư."
      }
    ],
    sources: [
      {
        title: "Applying for a D-2 Visa - Ewha Womans University",
        url: "http://isa.ewha.ac.kr/oisa/2178/subview.do"
      },
      {
        title: "Korean language school (D-4) vs degree programs (D-2) - LACHA Korea Guide",
        url: "https://lacha.co.kr/korea-guide/en/korea-language-school-vs-degree"
      },
      {
        title: "Study visa D-2 checklist - Korean Embassy",
        url: "https://www.visaforkorea.mn/sites/g/files/tmzbdl2131/files/instructions/homepage/checklist%20en/EN_D_2_1-4_STUDENT.pdf"
      },
      {
        title: "Studying in Korea in 2026: tuition, students, work hours - EpicKor",
        url: "https://www.epickor.com/blog/496"
      },
      {
        title: "Extension of stay: procedure - HiKorea",
        url: "https://www.hikorea.go.kr/info/InfoDatail.pt?CAT_SEQ=181&PARENT_ID=140"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "the-cu-tru-arc-han-quoc",
    category: "du-hoc",
    title: "Thẻ cư trú ARC Hàn Quốc: xin ở đâu, giấy tờ và mất thì làm lại",
    description: "Thẻ cư trú ARC phải xin trong 90 ngày kể từ khi nhập cảnh Hàn, lệ phí 30.000 won tiền mặt. Giấy tờ cần mang và cách cấp lại khi mất thẻ ARC.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Thẻ cư trú ARC là gì?",
        paragraphs: [
          "**Thẻ cư trú người nước ngoài (ARC)** là giấy tờ tuỳ thân bắt buộc với ai ở Hàn quá 90 ngày. Bạn phải đăng ký trong **90 ngày kể từ ngày nhập cảnh**, tại cơ quan xuất nhập cảnh quản lý địa chỉ bạn ở, và nhận thẻ sau vài tuần.",
          "Thẻ có số cư trú riêng, dùng thay hộ chiếu trong nhiều giao dịch. Không có thẻ, bạn khó mở tài khoản ngân hàng, làm hợp đồng điện thoại hoặc đăng ký bảo hiểm."
        ]
      },
      {
        heading: "Xin ở đâu và khi nào?",
        paragraphs: [
          "Địa điểm là cơ quan xuất nhập cảnh theo địa chỉ, không phải theo trường. Đặt lịch trên HiKorea trước, vì nhiều văn phòng không nhận người đến trực tiếp vào giờ cao điểm.",
          "Nhiều trường tổ chức đăng ký theo nhóm cho sinh viên mới trong 2 tuần đầu sau khai giảng. Cách này nhanh hơn và ít sai giấy tờ, nên hỏi phòng quốc tế ngay khi nhập học.",
          "Nếu chưa đặt được lịch trước ngày hết hạn 90 ngày, vẫn nên đến văn phòng và trình bày. Cơ quan xuất nhập cảnh thường nhận hồ sơ muộn kèm giải trình, nhưng để quá lâu sẽ bị phạt."
        ]
      },
      {
        heading: "Giấy tờ và lệ phí gồm những gì?",
        paragraphs: [
          "Hồ sơ thực tế của một trường đại học gồm:"
        ],
        items: [
          "Đơn đăng ký hợp nhất",
          "Hộ chiếu bản gốc",
          "Ảnh màu 3,5 x 4,5 cm, nền trắng",
          "Giấy xác nhận đang học, phát hành sau ngày nhập cảnh",
          "Giấy chứng minh chỗ ở: hợp đồng thuê nhà hoặc xác nhận ký túc xá",
          "Biên lai học phí và giấy xác nhận nhập học",
          "Lệ phí 30.000 won, chỉ nhận tiền mặt"
        ]
      },
      {
        heading: "Mất thẻ thì làm lại thế nào?",
        paragraphs: [
          "Nộp đơn cấp lại trong **14 ngày** kể từ ngày mất, tại cơ quan xuất nhập cảnh nơi bạn đăng ký. Hồ sơ gồm đơn, hộ chiếu, ảnh mới và giấy trình bày lý do mất.",
          "Lệ phí cũng 30.000 won. Nếu thẻ hỏng hoặc hết chỗ ghi, bạn nộp lại thẻ cũ; mất thẻ thì không cần. Trong thời gian chờ, giấy hẹn là giấy tờ tạm để chứng minh cư trú hợp pháp. Nếu thẻ bị hỏng, mang theo mảnh còn lại để chứng minh, và chụp ảnh thẻ trước khi đi làm lại để có thông tin số cư trú."
        ]
      },
      {
        heading: "Thẻ ARC dùng để làm gì?",
        paragraphs: [
          "Thẻ là giấy tờ chính khi bạn cần chứng minh danh tính và tình trạng cư trú:"
        ],
        items: [
          "Mở tài khoản ngân hàng và chuyển tiền quốc tế",
          "Làm hợp đồng điện thoại, internet",
          "Đăng ký bảo hiểm y tế quốc gia",
          "Mượn sách thư viện, làm thẻ sinh viên, đăng ký thi TOPIK",
          "Xuất trình khi gia hạn visa hoặc đổi trạng thái"
        ]
      },
      {
        heading: "Ba lỗi hay gặp",
        paragraphs: [
          "Không đăng ký trong 90 ngày là vi phạm và bị phạt. Chuyển nhà mà không khai báo trong **15 ngày** cũng bị phạt, kể cả khi bạn đã có thẻ.",
          "Lỗi thứ ba là giữ thẻ khi về nước. Khi kết thúc chương trình, bạn phải nộp lại thẻ cho cơ quan xuất nhập cảnh hoặc ở sân bay, nếu không lần xin visa sau sẽ bị hỏi.",
          "Đổi hộ chiếu cũng là dịp phải cập nhật: mang thẻ đến trong 15 ngày để thông tin khớp với hộ chiếu mới, tránh bị hỏi khi dùng ngân hàng hoặc xuất cảnh."
        ]
      }
    ],
    faq: [
      {
        q: "Bao lâu thì có thẻ ARC?",
        a: "Thường 2 đến 3 tuần sau ngày nộp, nhưng mùa nhập học tháng 3 và tháng 9 có thể lâu hơn. Bạn nhận tin nhắn hoặc kiểm tra trên HiKorea để biết ngày đến lấy. Giấy hẹn trong thời gian chờ có giá trị chứng minh cư trú hợp pháp."
      },
      {
        q: "Mất thẻ có phải trình báo công an không?",
        a: "Không bắt buộc, nhưng nên báo nếu nghi bị trộm, vì giấy trình báo giúp giải thích lý do mất khi xin cấp lại. Việc bắt buộc là nộp đơn cấp lại tại cơ quan xuất nhập cảnh trong 14 ngày, kèm hộ chiếu, ảnh và lệ phí 30.000 won."
      },
      {
        q: "Thẻ ARC có thay hộ chiếu được không?",
        a: "Trong nước thì được dùng cho phần lớn giao dịch, như ngân hàng, điện thoại, bảo hiểm. Khi xuất cảnh bạn vẫn phải mang hộ chiếu. Người nước ngoài cũng phải mang thẻ bên mình khi được yêu cầu kiểm tra."
      }
    ],
    sources: [
      {
        title: "Alien registration: who and when - HiKorea",
        url: "https://www.hikorea.go.kr/info/InfoDatail.pt?CAT_SEQ=176&PARENT_ID=139"
      },
      {
        title: "Issuing and reissuing the alien registration card - HiKorea",
        url: "https://www.hikorea.go.kr/info/InfoDatail.pt?CAT_SEQ=178&PARENT_ID=139"
      },
      {
        title: "Reporting changes to registration details - HiKorea",
        url: "https://www.hikorea.go.kr/info/InfoDatail.pt?CAT_SEQ=180&PARENT_ID=139"
      },
      {
        title: "Alien registration - Cheongju University",
        url: "https://www.cju.ac.kr/intl/contents.do?key=8513"
      },
      {
        title: "Extension of stay: procedure - HiKorea",
        url: "https://www.hikorea.go.kr/info/InfoDatail.pt?CAT_SEQ=181&PARENT_ID=140"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "chon-truong-dai-hoc-han-quoc",
    category: "du-hoc",
    title: "Chọn trường đại học Hàn Quốc: xếp hạng, ngành mạnh và học phí",
    description: "Chọn trường đại học Hàn Quốc nên bắt đầu từ ngành học, rồi học phí và vị trí. So sánh bảng QS 2027, học phí công tư và chi phí sống Seoul với tỉnh.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Nên bắt đầu chọn trường từ đâu?",
        paragraphs: [
          "Bắt đầu từ **ngành** chứ không phải từ thứ hạng. Một trường hạng 500 nhưng mạnh đúng ngành của bạn, có phòng thí nghiệm và mạng lưới doanh nghiệp, thường tốt hơn trường hạng 50 mà ngành đó chỉ là khoa phụ.",
          "Sau ngành, xét ba thứ theo thứ tự: **học phí và học bổng**, vị trí, rồi mới đến thứ hạng tổng. Thứ hạng đổi mỗi năm, còn ngành và chi phí ảnh hưởng bạn suốt 4 năm.",
          "Một cách lọc nhanh: viết ra ba ngành bạn thật sự muốn học, rồi tìm 5 trường mạnh ở từng ngành. Danh sách 15 trường đó đủ để so học phí và vị trí, thay vì đọc hết bảng xếp hạng."
        ]
      },
      {
        heading: "Xếp hạng nói gì về các trường Hàn?",
        paragraphs: [
          "Trong bảng QS 2027, Hàn có 43 trường góp mặt và 21 trường tăng hạng. Nhóm đầu vẫn quen thuộc:"
        ],
        table: {
          head: [
            "Trường",
            "Hạng QS 2027",
            "Ghi chú"
          ],
          rows: [
            [
              "Seoul National (SNU)",
              "38",
              "Cao nhất Hàn, giữ nguyên so với 2026"
            ],
            [
              "Yonsei",
              "42",
              "Tăng 8 bậc, cao nhất từ trước tới nay"
            ],
            [
              "Korea University",
              "52",
              "Tăng 9 bậc"
            ],
            [
              "KAIST",
              "65",
              "Trở lại bảng sau một kỳ bị loại"
            ],
            [
              "POSTECH",
              "106",
              "Giảm 4 bậc"
            ],
            [
              "Sungkyunkwan",
              "108",
              "Tăng 18 bậc"
            ]
          ]
        }
      },
      {
        heading: "Ngành mạnh quan trọng hơn thứ hạng tổng",
        paragraphs: [
          "Bảng xếp hạng theo ngành của JoongAng 2026 cho thấy POSTECH đạt mức xuất sắc ở cả 6 lĩnh vực kỹ thuật và khoa học tự nhiên, còn SNU đứng đầu 3 lĩnh vực nhân văn và khoa học xã hội.",
          "Korea University và Sungkyunkwan đạt mức xuất sắc ở 7 ngành, Yonsei và Hanyang ở 5 ngành. Nếu bạn học kỹ thuật điện tử, danh sách này hữu ích hơn thứ hạng tổng của trường.",
          "Ví dụ cụ thể: nếu bạn muốn học điện tử, hãy so POSTECH, KAIST và Sungkyunkwan ở nhóm chỉ số kỹ thuật, thay vì so ba trường đó với SNU ở bảng tổng. Cùng một trường có thể rất mạnh ở ngành này và chỉ ở mức khá ở ngành khác."
        ]
      },
      {
        heading: "Học phí công và tư khác nhau thế nào?",
        paragraphs: [
          "Học phí trung bình một năm của đại học 4 năm là **7,27 triệu won**. Trường tư 8,23 triệu, trường công 4,25 triệu, chênh gần gấp đôi.",
          "Trường ở vùng thủ đô đắt hơn: khoảng 8,27 triệu so với 6,62 triệu ở tỉnh. Ngành y đắt nhất với 10,33 triệu; nhân văn và khoa học xã hội rẻ nhất, 6,43 triệu."
        ],
        table: {
          head: [
            "Loại trường",
            "Học phí một năm"
          ],
          rows: [
            [
              "Tất cả đại học 4 năm",
              "7.270.000 won"
            ],
            [
              "Tư thục",
              "8.231.500 won"
            ],
            [
              "Công lập",
              "4.250.000 won"
            ],
            [
              "Vùng thủ đô",
              "khoảng 8.270.000 won"
            ],
            [
              "Các tỉnh",
              "khoảng 6.620.000 won"
            ]
          ]
        }
      },
      {
        heading: "Seoul hay tỉnh?",
        paragraphs: [
          "Seoul có nhiều trường, nhiều việc làm thêm và mạng lưới doanh nghiệp, nhưng chi phí sống và ngưỡng chứng minh tài chính cao hơn: **20 triệu won** so với 16 triệu.",
          "Trường tỉnh như Pusan, Daejeon, Daegu có học phí và nhà ở rẻ hơn, lớp tiếng ít cạnh tranh hơn. Đổi lại, cơ hội thực tập ở công ty lớn ít hơn, và bạn cần tính cả chi phí đi lại về Seoul khi phỏng vấn.",
          "Chi phí nhà ở là khoản chênh lớn nhất. Ký túc xá thường rẻ hơn phòng trọ tự thuê, và phòng ở Seoul có thể đắt gấp đôi khu vực khác; tiền đặt cọc phải trả trước khi ký hợp đồng."
        ]
      },
      {
        heading: "Checklist trước khi chốt trường",
        paragraphs: [
          "Sáu câu hỏi nên có câu trả lời trước khi nộp hồ sơ:"
        ],
        items: [
          "Ngành dạy bằng tiếng Anh hay tiếng Hàn, ngưỡng TOPIK là bao nhiêu",
          "Học phí một năm sau khi trừ học bổng, không phải học phí niêm yết",
          "Có ký túc xá cho sinh viên năm nhất không, giá bao nhiêu",
          "Trường có phòng hỗ trợ việc làm cho sinh viên quốc tế không",
          "Tỷ lệ sinh viên quốc tế tốt nghiệp và ở lại làm việc",
          "Cựu sinh viên ngành đó đang làm ở đâu"
        ]
      }
    ],
    faq: [
      {
        q: "Trường hạng cao có khó tốt nghiệp hơn không?",
        a: "Không hẳn, nhưng áp lực khác nhau. Trường top thường yêu cầu chuyên cần và điểm tối thiểu để gia hạn visa, và một số ngành có tỷ lệ loại cao. Điều đáng lo hơn là học phí và chi phí sống, nên tính ngân sách 4 năm trước khi chọn."
      },
      {
        q: "Nên chọn Seoul hay trường tỉnh?",
        a: "Nếu ngân sách eo hẹp, trường tỉnh rẻ hơn khoảng 1,6 triệu won một năm học phí và ngưỡng tài chính thấp hơn 4 triệu. Nếu bạn cần thực tập, mạng lưới doanh nghiệp hoặc học tiếng trong môi trường đông người nước ngoài, Seoul vẫn lợi hơn."
      },
      {
        q: "Có nên chọn trường theo bảng xếp hạng?",
        a: "Chỉ nên dùng để loại bớt, không phải để quyết định. Hãy xem thứ hạng theo ngành, học phí sau học bổng và vị trí. Một trường hạng 300 ở tỉnh với học bổng 70% có thể hợp lý hơn trường hạng 100 ở Seoul mà bạn phải vay tiền để trả."
      }
    ],
    sources: [
      {
        title: "SNU leads Korean campuses in the 2027 QS rankings - Korea JoongAng Daily",
        url: "https://www.koreajoongangdaily.com/korea/snu-leads-korean-campuses-in-latest-qs-world-rankings-as-yonsei-ku-hit-historic-highs/12727249"
      },
      {
        title: "Korea University, Yonsei tie for top spot in JoongAng University Rankings - Korea JoongAng Daily",
        url: "https://www.koreajoongangdaily.com/korea/korea-university-yonsei-tie-for-top-spot-in-joongang-university-rankings-as-snu-drops-to-third/12987483"
      },
      {
        title: "Postech earns top grades in STEM, SNU excels in humanities - Korea JoongAng Daily",
        url: "https://www.koreajoongangdaily.com/korea/postech-earns-top-grades-in-stem-snu-excels-in-humanities-and-social-sciences-in-joongang-ilbo-rankings/12986730"
      },
      {
        title: "Studying in Korea in 2026: tuition, students, work hours - EpicKor",
        url: "https://www.epickor.com/blog/496"
      },
      {
        title: "Korean language school (D-4) vs degree programs (D-2) - LACHA Korea Guide",
        url: "https://lacha.co.kr/korea-guide/en/korea-language-school-vs-degree"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "xep-hang-dai-hoc-han-quoc-hieu-the-nao",
    category: "du-hoc",
    title: "Xếp hạng đại học Hàn Quốc: đọc QS, JoongAng và BK21 thế nào",
    description: "QS, JoongAng và BK21 đo ba thứ khác nhau. Cách đọc bảng xếp hạng đại học Hàn Quốc và dùng nó để chọn trường mà không bị con số dẫn dắt sai hướng.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Ba bảng xếp hạng bạn sẽ gặp",
        paragraphs: [
          "Khi tìm trường Hàn, bạn sẽ gặp ba cái tên: **QS**, bảng của **JoongAng Ilbo** và **BK21**. Chúng không cùng loại: QS và JoongAng xếp hạng trường, còn BK21 là chương trình tài trợ nghiên cứu. Hiểu sai chỗ này dẫn tới chọn trường theo cảm giác.",
          "Bài này giải thích từng bảng đo gì, số liệu lấy từ đâu, và cách dùng cho người không làm trong ngành giáo dục."
        ]
      },
      {
        heading: "QS đo gì và vì sao trường lâu năm có lợi?",
        paragraphs: [
          "QS xếp hạng hơn 1.500 trường, dùng 9 chỉ số. Hai chỉ số nặng nhất là **uy tín học thuật 30%** và **số trích dẫn trên mỗi giảng viên 20%**, tiếp theo là uy tín với nhà tuyển dụng, tỷ lệ giảng viên trên sinh viên và mức độ quốc tế hoá.",
          "Vì 30% là khảo sát ý kiến giảng viên toàn cầu, trường lâu năm có lợi thế. Trường trẻ mạnh về nghiên cứu nhưng ít tên tuổi thường bị xếp thấp hơn thực lực.",
          "Một chi tiết dễ bỏ qua: QS 2027 công bố giữa năm 2026, nên con số bạn đọc trên blog có thể là bảng cũ. Luôn mở trang gốc của QS hoặc bài báo công bố năm đó để kiểm tra."
        ]
      },
      {
        heading: "Nhóm đầu Hàn Quốc trong QS 2027",
        paragraphs: [
          "Số liệu dưới đây lấy từ bảng công bố giữa năm 2026:"
        ],
        table: {
          head: [
            "Trường",
            "Hạng thế giới",
            "Thay đổi so với 2026"
          ],
          rows: [
            [
              "Seoul National",
              "38",
              "Giữ nguyên"
            ],
            [
              "Yonsei",
              "42",
              "Tăng 8 bậc"
            ],
            [
              "Korea University",
              "52",
              "Tăng 9 bậc"
            ],
            [
              "KAIST",
              "65",
              "Trở lại bảng"
            ],
            [
              "POSTECH",
              "106",
              "Giảm 4 bậc"
            ],
            [
              "Sungkyunkwan",
              "108",
              "Tăng 18 bậc"
            ],
            [
              "Hanyang",
              "155",
              "Tăng 4 bậc"
            ]
          ]
        }
      },
      {
        heading: "JoongAng khác QS ở đâu?",
        paragraphs: [
          "JoongAng Ilbo xếp hạng trong nước. Năm 2026, bảng đánh giá 55 trường trong khoảng 190 trường đại học 4 năm, thang điểm 240. Korea University và Yonsei đồng hạng nhất với 183 điểm, SNU thứ ba với 181, chấm dứt 10 năm dẫn đầu.",
          "Bảng này chia điểm theo nghiên cứu, môi trường giáo dục, kết quả sinh viên và danh tiếng. KU đứng đầu về kết quả sinh viên với tỷ lệ có việc làm 71,8%; Yonsei đứng đầu về nghiên cứu của giảng viên. Đây là những thứ QS không đo."
        ]
      },
      {
        heading: "BK21 là gì và không phải là gì?",
        paragraphs: [
          "**BK21** (Brain Korea 21) là chương trình tài trợ của chính phủ, khởi động năm 1999, hiện ở giai đoạn 4 kéo dài 2020 đến 2027. Tiền chủ yếu đổ vào học viên thạc sĩ, nghiên cứu sinh và nhà nghiên cứu trẻ.",
          "Vì vậy BK21 không xếp hạng trường. Một khoa có tên trong BK21 nghĩa là có kinh phí, học bổng và yêu cầu công bố quốc tế; đó là tín hiệu tốt cho người học sau đại học, không phải thứ để so trường với nhau."
        ]
      },
      {
        heading: "Ba quy tắc dùng bảng xếp hạng",
        paragraphs: [
          "Với người ngoài ngành, ba quy tắc này đủ để không bị con số dẫn dắt:",
          "Một trường hạng 300 nhưng có khoa đúng ngành trong BK21 và học bổng 70% thường là lựa chọn thực tế hơn trường hạng 100 mà bạn phải vay để trả học phí.",
          "Với bậc đại học, xem thêm tỷ lệ có việc làm và mạng lưới cựu sinh viên; với bậc thạc sĩ, xem giáo sư hướng dẫn và kinh phí phòng thí nghiệm. Bảng xếp hạng chỉ là điểm bắt đầu của câu hỏi đó."
        ],
        items: [
          "So trong cùng một bảng, đừng so QS với JoongAng",
          "Xem thứ hạng theo ngành trước thứ hạng tổng",
          "Đọc chỉ số, không chỉ đọc con số: tăng hạng vì uy tín tuyển dụng khác tăng vì nghiên cứu",
          "Kiểm tra năm công bố, vì QS 2027 ra giữa 2026"
        ]
      }
    ],
    faq: [
      {
        q: "Bảng nào đáng tin hơn, QS hay JoongAng?",
        a: "Cả hai đều công khai phương pháp, nhưng đo thứ khác nhau. QS thiên về uy tín quốc tế và nghiên cứu, JoongAng thiên về kết quả trong nước như việc làm và môi trường học. Nếu định làm ở Hàn, JoongAng hữu ích hơn; nếu định đi tiếp ra quốc tế, QS được nhà tuyển dụng nước ngoài biết đến nhiều hơn."
      },
      {
        q: "Trường không có trong bảng xếp hạng có phải trường kém?",
        a: "Không. QS chỉ đưa vào bảng những trường đủ điều kiện dữ liệu và đăng ký tham gia; nhiều trường chuyên ngành nhỏ không tham gia. Hãy xem chương trình đào tạo, giảng viên và kết quả của cựu sinh viên trước khi kết luận."
      },
      {
        q: "BK21 có giúp xin học bổng không?",
        a: "Có, gián tiếp. Khoa thuộc BK21 có ngân sách trả trợ cấp cho học viên và yêu cầu công bố quốc tế, nên khả năng có trợ cấp cao hơn. Khi phỏng vấn, hỏi thẳng giáo sư hướng dẫn khoa có thuộc BK21 không và mức trợ cấp hàng tháng."
      }
    ],
    sources: [
      {
        title: "SNU leads Korean campuses in the 2027 QS rankings - Korea JoongAng Daily",
        url: "https://www.koreajoongangdaily.com/korea/snu-leads-korean-campuses-in-latest-qs-world-rankings-as-yonsei-ku-hit-historic-highs/12727249"
      },
      {
        title: "Korea University, Yonsei tie for top spot in JoongAng University Rankings - Korea JoongAng Daily",
        url: "https://www.koreajoongangdaily.com/korea/korea-university-yonsei-tie-for-top-spot-in-joongang-university-rankings-as-snu-drops-to-third/12987483"
      },
      {
        title: "Postech earns top grades in STEM, SNU excels in humanities - Korea JoongAng Daily",
        url: "https://www.koreajoongangdaily.com/korea/postech-earns-top-grades-in-stem-snu-excels-in-humanities-and-social-sciences-in-joongang-ilbo-rankings/12986730"
      },
      {
        title: "Introduction to the BK21 Program - Gyeongsang National University",
        url: "https://www.gnu.ac.kr/engraduate/cm/cntnts/cntntsView.do?mi=15405&cntntsId=7081"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "hoc-phi-dai-hoc-han-quoc",
    category: "du-hoc",
    title: "Học phí đại học Hàn Quốc: công lập, tư thục, STEM và nghệ thuật",
    description: "Học phí đại học Hàn Quốc 2026: công lập khoảng 6 triệu KRW một năm, tư thục 3,8 đến 8,2 triệu KRW một học kỳ. So sánh ngành STEM, xã hội, nghệ thuật.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Học phí đại học Hàn Quốc là bao nhiêu?",
        paragraphs: [
          "Ở Hàn Quốc, học phí tính theo học kỳ và phụ thuộc vào loại trường cùng ngành học. Đại học công lập như SNU lấy trung bình khoảng **6.034.163 KRW một năm** cho bậc đại học, theo số liệu trường công bố cho năm 2024. Trường tư thục thu 3,8 đến 8,2 triệu KRW mỗi học kỳ, tức gấp hai đến ba lần.",
          "Con số niêm yết chỉ là học phí thuần. Mỗi trường cộng thêm phí nhập học một lần, phí sinh viên và phí cơ sở vật chất thu theo học kỳ, nên tổng chi thực tế thường cao hơn bảng phí."
        ]
      },
      {
        heading: "Công lập và tư thục chênh nhau bao nhiêu?",
        paragraphs: [
          "Muốn biết tổng tiền năm đầu gồm cả sinh hoạt và bảo hiểm? Xem bài [chi phí du học Hàn Quốc](/blog/chi-phi-du-hoc-han-quoc).",
          "Khác biệt nằm ở nguồn tiền. Trường công lập nhận ngân sách nhà nước nên học phí thấp, còn trường tư thục sống bằng học phí và tiền tài trợ của tập đoàn sáng lập. Cùng một ngành, học phí tư thục thường cao gấp rưỡi đến gấp đôi công lập.",
          "Một sinh viên ngành kinh doanh tại SNU kể với trang tin của trường rằng học phí của cô khoảng 2,5 triệu KRW mỗi học kỳ. Cùng ngành đó ở một trường tư thục lớn tại Seoul, mức phí đã là hơn 4,5 triệu KRW.",
          "Bảng dưới đây lấy từ bảng phí chính thức năm 2026 của hai trường tư thục lớn, tính cho sinh viên năm thứ hai trở đi."
        ],
        table: {
          head: [
            "Trường",
            "Ngành",
            "Học phí một học kỳ (KRW)"
          ],
          rows: [
            [
              "Yonsei",
              "Xã hội nhân văn",
              "4.556.000"
            ],
            [
              "Yonsei",
              "Khoa học tự nhiên",
              "5.297.000"
            ],
            [
              "Yonsei",
              "Kỹ thuật",
              "6.004.000"
            ],
            [
              "Yonsei",
              "Âm nhạc",
              "6.727.000"
            ],
            [
              "Korea University",
              "Xã hội nhân văn",
              "3.846.000"
            ],
            [
              "Korea University",
              "Kỹ thuật",
              "5.229.000"
            ],
            [
              "Korea University",
              "Mỹ thuật",
              "6.036.000"
            ]
          ]
        }
      },
      {
        heading: "Ngành STEM và nghệ thuật đắt hơn thế nào?",
        paragraphs: [
          "Trong cùng một trường, ngành nào cần phòng thí nghiệm, thiết bị hoặc studio thì học phí càng cao. Ở Yonsei, chênh lệch giữa ngành xã hội và ngành kỹ thuật là gần 1,5 triệu KRW mỗi học kỳ, tức khoảng 3 triệu KRW một năm.",
          "Nghệ thuật có khi còn đắt hơn kỹ thuật vì chi phí phòng tập, nhạc cụ và vật tư. Chương trình quốc tế dạy hoàn toàn bằng tiếng Anh như Underwood International College của Yonsei là mức cao nhất trong bảng, 8.202.000 KRW một học kỳ.",
          "Ngược lại, ngành xã hội nhân văn và giáo dục rẻ nhất, nên nếu ngân sách eo hẹp thì đây là lựa chọn dễ thở hơn."
        ]
      },
      {
        heading: "Ngoài học phí còn phải trả những gì?",
        paragraphs: [
          "Học phí không phải khoản duy nhất. Khi lập ngân sách cho một năm học, bạn cần cộng thêm các khoản dưới đây.",
          "Những khoản này không lớn riêng lẻ nhưng cộng lại có thể thêm vài triệu KRW mỗi năm, nhất là với người ở ngoài ký túc xá."
        ],
        items: [
          "**Phí nhập học** thu một lần khi vào trường, mức khác nhau tùy trường và tùy ngành.",
          "Phí sinh viên, phí cơ sở vật chất và bảo hiểm tai nạn của trường, thu mỗi học kỳ.",
          "Ký túc xá 195.000 đến 302.000 KRW mỗi tháng, hoặc tiền thuê nhà ngoài cao hơn.",
          "**Bảo hiểm y tế quốc gia** 79.320 KRW mỗi tháng cho du học sinh.",
          "Sách, tài liệu và vật tư thực hành, nặng nhất ở ngành kỹ thuật, y dược và nghệ thuật."
        ]
      },
      {
        heading: "Làm sao giảm học phí?",
        paragraphs: [
          "Cách phổ biến nhất là học bổng của trường. Trường tư thục thường giảm một phần đến toàn phần học phí cho sinh viên quốc tế có điểm trung bình cao hoặc chứng chỉ TOPIK cao, và duy trì mức giảm đó theo từng học kỳ nếu điểm không tụt.",
          "Học bổng chính phủ **GKS** trả toàn bộ học phí kèm sinh hoạt phí, nhưng cạnh tranh và chỉ mở một đợt mỗi năm. Nếu không có học bổng, hãy tính thêm tiền nhà và ăn uống, vì một sinh viên ở Seoul thuê phòng gần trường đã trả 550.000 KRW tiền nhà và khoảng 400.000 KRW tiền ăn mỗi tháng."
        ]
      }
    ],
    faq: [
      {
        q: "Học phí một năm của trường tư thục Hàn Quốc là bao nhiêu?",
        a: "Với ngành xã hội nhân văn ở các trường lớn tại Seoul, học phí khoảng 3,8 đến 4,6 triệu KRW một học kỳ, tức gần 8 đến 9 triệu KRW một năm. Ngành kỹ thuật và âm nhạc cao hơn, 5 đến 7 triệu KRW mỗi học kỳ. Cộng hai học kỳ, ngân sách một năm thường rơi vào 8 đến 14 triệu KRW."
      },
      {
        q: "Du học sinh có được giảm học phí không?",
        a: "Có. Hầu hết trường tư thục có học bổng riêng cho sinh viên quốc tế, xét theo điểm trung bình, chứng chỉ TOPIK hoặc thư giới thiệu. Mức giảm từ một phần học phí đến toàn phần, và thường phải duy trì điểm tối thiểu mỗi học kỳ. Hãy hỏi văn phòng quốc tế ngay từ lúc nộp hồ sơ."
      },
      {
        q: "Học phí có tăng theo từng năm không?",
        a: "Có thể tăng, nhưng chậm và có giới hạn do quy định của chính phủ. Trường công bố bảng phí mới mỗi năm, thường vào đầu năm. Vì vậy đừng lấy bảng phí năm trước để tính ngân sách bốn năm, hãy cộng thêm một khoản dự phòng và kiểm tra lại trang của trường."
      }
    ],
    sources: [
      {
        title: "Study Expenses in Korea - Study in Korea (NIIED)",
        url: "https://studyinkorea.go.kr/ko/plan/abroadExpenses.do"
      },
      {
        title: "2026 Undergraduate Tuition Fee for International Students - Yonsei University",
        url: "https://www.yonsei.ac.kr/sites/en_sc/down/2026_fee1.pdf"
      },
      {
        title: "2026학년도 대학 등록금 일람표 - Korea University",
        url: "https://www.korea.ac.kr/sites/ko/files/2026_Registration_fee(univ).pdf"
      },
      {
        title: "Registration and tuition payment - Seoul National University",
        url: "https://en.snu.ac.kr/academics/resources/registration"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "ky-tuc-xa-dai-hoc-han-quoc",
    category: "du-hoc",
    title: "Ký túc xá đại học Hàn Quốc: loại phòng, giá, đăng ký, giờ giấc",
    description: "Ký túc xá đại học Hàn Quốc giá 195.000 đến 302.000 KRW một tháng tại Hanyang năm 2026. Cách đăng ký, các loại phòng và luật giờ giấc bạn phải biết.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Ký túc xá đại học Hàn Quốc giá bao nhiêu?",
        paragraphs: [
          "Giá ký túc xá phụ thuộc vào số người mỗi phòng và trường. Tại Đại học Hanyang, học kỳ 1 năm 2026, phòng bốn người là **195.000 KRW một tháng** và phòng hai người là 302.000 KRW, đã gồm phí quản lý. Tính theo học kỳ, phòng bốn người 754.000 KRW và phòng hai người 1.168.000 KRW.",
          "Đây là mức rẻ nhất trong các lựa chọn chỗ ở, thấp hơn nhiều so với thuê phòng ngoài gần trường, nên ký túc xá luôn bị đăng ký kín trước mỗi học kỳ."
        ]
      },
      {
        heading: "Có những loại phòng nào?",
        paragraphs: [
          "Phần lớn ký túc xá Hàn Quốc có phòng một, hai, ba và bốn người, có phòng dành riêng cho sinh viên quốc tế. Theo hướng dẫn của Study in Korea, kiểu phổ biến nhất là hai người một phòng, và giá một học kỳ dao động khoảng 450.000 đến 1.500.000 KRW tùy trường.",
          "Bảng dưới đây là giá niêm yết của Hanyang cho học kỳ 1 năm 2026, đơn vị KRW."
        ],
        table: {
          head: [
            "Loại phòng",
            "Mỗi tháng",
            "Mỗi học kỳ",
            "Học kỳ cộng kỳ nghỉ"
          ],
          rows: [
            [
              "Một người",
              "404.000",
              "1.562.000",
              "2.343.000"
            ],
            [
              "Hai người",
              "302.000",
              "1.168.000",
              "1.751.000"
            ],
            [
              "Ba người",
              "259.000",
              "1.001.000",
              "1.502.000"
            ],
            [
              "Bốn người",
              "195.000",
              "754.000",
              "1.131.000"
            ]
          ]
        }
      },
      {
        heading: "Đăng ký ký túc xá thế nào?",
        paragraphs: [
          "Đăng ký theo đợt, thường mở vào tháng 2 cho học kỳ 1 và tháng 8 cho học kỳ 2. Bạn nộp đơn theo mẫu của trường kèm giấy tờ tùy thân, sau đó đóng phí để giữ chỗ. **Hợp đồng sáu tháng** là mặc định, hết học kỳ phải đăng ký lại nếu muốn ở tiếp.",
          "Sinh viên năm nhất quốc tế thường được ưu tiên, nhưng không phải trường nào cũng bảo đảm chỗ. Nếu muốn ở cả kỳ nghỉ, bạn phải chọn gói học kỳ cộng kỳ nghỉ ngay từ đầu, vì ký túc xá đóng cửa vài ngày giữa các kỳ để bảo trì.",
          "Khi nhận phòng, bạn đóng thêm một khoản đặt cọc nhỏ, được trả lại khi trả phòng sạch và không bị trừ điểm."
        ]
      },
      {
        heading: "Luật giờ giấc và nội quy khắt khe đến đâu?",
        paragraphs: [
          "Nội quy ký túc xá Hàn Quốc chặt hơn nhiều so với nhà trọ. Tại Hanyang, nhân viên trực đêm làm việc đến 23 giờ mỗi ngày, riêng khu ký túc xá hạnh phúc đến 24 giờ, và kiểm tra phòng ít nhất hai lần mỗi học kỳ, kể cả khi bạn không có mặt. Vi phạm bị **trừ điểm**, đủ điểm thì buộc rời ký túc xá.",
          "Danh sách đồ cấm khá dài: bia rượu kể cả loại không cồn, đồ ăn nấu chín, bếp điện, ấm điện, chăn điện, tủ lạnh, tivi và router wifi cá nhân. Nấu ăn chỉ được làm ở khu vực quy định.",
          "Không phải trường nào cũng có **giờ giới nghiêm**. Có trường khóa cổng sau 1 giờ sáng, có trường cho vào 24/24 bằng thẻ từ nhưng ghi lại giờ ra vào. Hãy đọc quy định của trường trước khi nộp đơn."
        ]
      },
      {
        heading: "Không có chỗ trong ký túc xá thì sao?",
        paragraphs: [
          "Phương án tiếp theo là nhà trọ có ăn sáng và ăn tối, giá khoảng 300.000 đến 550.000 KRW một tháng, hoặc gosiwon với giá tương tự nhưng không có bữa ăn.",
          "Gosiwon rẻ và không cần đặt cọc lớn, nhưng phòng chỉ 2 đến 3 mét vuông, cách âm kém và phải dùng nhà vệ sinh chung ở nhiều nơi. Nếu ở lâu dài và có ngân sách, thuê phòng riêng thoải mái hơn nhưng cần tiền đặt cọc lớn."
        ]
      }
    ],
    faq: [
      {
        q: "Ký túc xá đại học Hàn Quốc có bắt buộc không?",
        a: "Không bắt buộc, trừ một số chương trình hoặc học bổng yêu cầu ở ký túc xá trong năm đầu. Sinh viên tự do thuê nhà ngoài nếu còn chỗ. Tuy nhiên ký túc xá rẻ hơn và an toàn hơn cho người mới sang, nên nhiều bạn chọn ở một hoặc hai học kỳ đầu rồi mới chuyển ra."
      },
      {
        q: "Có được nấu ăn trong ký túc xá không?",
        a: "Thường là không, hoặc chỉ ở khu bếp chung được chỉ định. Nhiều trường cấm mang nồi cơm điện, bếp điện, ấm đun nước vào phòng vì lý do cháy nổ, và cấm cả đồ ăn nấu chín trong phòng. Vi phạm bị trừ điểm, đồ bị tịch thu và không trả lại. Hãy kiểm tra quy định cụ thể của trường bạn."
      },
      {
        q: "Ký túc xá có đóng cửa vào kỳ nghỉ không?",
        a: "Nhiều trường đóng cửa vài ngày đến vài tuần giữa các học kỳ để bảo trì, và có thể đóng cả kỳ nghỉ hè nếu bạn không mua gói ở thêm. Nếu định ở lại làm thêm hoặc học hè, bạn phải đăng ký gói học kỳ cộng kỳ nghỉ từ đầu, hoặc chuẩn bị chỗ ở tạm cho khoảng thời gian đó."
      }
    ],
    sources: [
      {
        title: "2026학년도 생활관비 - Hanyang University Dormitory",
        url: "https://www.dormitory.hanyang.ac.kr/html/guide/cost"
      },
      {
        title: "생활규정 - Hanyang University Dormitory",
        url: "https://www.dormitory.hanyang.ac.kr/html/info/ruledetail"
      },
      {
        title: "외국인 유학생 가이드북 (2021) - NIIED, Study in Korea",
        url: "https://cdn.studyinkorea.go.kr/public/res/guide/guideBook_ko.pdf"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "thue-nha-o-han-quoc-sinh-vien",
    category: "du-hoc",
    title: "Thuê nhà ở Hàn Quốc cho sinh viên: one-room, gosiwon, share house",
    description: "Thuê nhà ở Hàn Quốc: gosiwon đặt cọc 100.000 KRW, one-room gần trường 10 triệu KRW cọc và 700.000 KRW mỗi tháng. Cách đọc hợp đồng và tránh mất cọc.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Thuê nhà ở Hàn Quốc: nên chọn loại nào?",
        paragraphs: [
          "Có bốn lựa chọn chính. **Gosiwon** rẻ nhất, đặt cọc từ 100.000 KRW, thuê 300.000 đến 500.000 KRW một tháng và thường đã gồm điện nước. **One-room** riêng tư hơn nhưng cần đặt cọc 5 đến 10 triệu KRW và thuê 700.000 KRW mỗi tháng ở khu gần trường tại Seoul. Share house và nhà trọ có ăn nằm ở giữa hai mức đó.",
          "Chọn loại nào phụ thuộc vào thời gian bạn ở lại và số tiền mặt có sẵn. Người mới sang thường ở gosiwon hoặc ký túc xá một học kỳ để tìm hiểu khu vực rồi mới thuê phòng riêng."
        ]
      },
      {
        heading: "Tiền đặt cọc hoạt động thế nào?",
        paragraphs: [
          "Đặt cọc, gọi là **보증금**, là khoản bạn trả trước và lấy lại khi hết hợp đồng. Ở Hàn Quốc khoản này lớn hơn nhiều so với Việt Nam, và quan hệ rất rõ: cọc càng cao thì thuê hàng tháng càng thấp. Tại Sinchon, chủ nhà cho biết phòng cọc 500.000 KRW có giá thuê cao hơn khoảng 50.000 KRW mỗi tháng so với phòng cọc 1 triệu KRW.",
          "Còn có hình thức **jeonse**, trả một khoản lớn bằng phần lớn giá trị căn nhà và không trả thuê hàng tháng, hoặc bán jeonse, trả cọc lớn hơn và thuê thấp hơn. Du học sinh thường không đủ tiền cho hai hình thức này, nhưng biết để không bị bất ngờ khi chủ nhà đề nghị."
        ]
      },
      {
        heading: "Giá các loại chỗ ở hiện nay",
        paragraphs: [
          "Bảng dưới đây tổng hợp mức giá được nêu trong khảo sát của báo chí Hàn Quốc và hướng dẫn của Study in Korea. Giá thay đổi theo khu vực, tầng và tình trạng phòng, nên chỉ dùng để lập ngân sách.",
          "Lưu ý là tiền thuê chưa gồm điện, gas và internet ở phần lớn one-room. Phí quản lý tòa nhà thường thu riêng, khoảng 70.000 đến 80.000 KRW mỗi tháng ở khu đại học."
        ],
        table: {
          head: [
            "Loại chỗ ở",
            "Đặt cọc (KRW)",
            "Thuê mỗi tháng (KRW)",
            "Ghi chú"
          ],
          rows: [
            [
              "Gosiwon",
              "100.000",
              "300.000 - 500.000",
              "Đã gồm điện nước, phòng 2-3 m2"
            ],
            [
              "Nhà trọ có ăn",
              "450.000",
              "550.000",
              "Có bữa sáng và tối"
            ],
            [
              "One-room gần trường",
              "10.000.000",
              "700.000",
              "Chưa gồm phí quản lý 80.000"
            ],
            [
              "One-room trung bình Seoul",
              "10.000.000",
              "720.000",
              "Diện tích dưới 33 m2"
            ],
            [
              "Share house",
              "20.000.000",
              "450.000",
              "Chung bếp và phòng tắm"
            ],
            [
              "Co-living",
              "5.000.000",
              "600.000",
              "Có phòng gym, thư viện chung"
            ]
          ]
        }
      },
      {
        heading: "Hợp đồng và thủ tục sau khi thuê",
        paragraphs: [
          "Hợp đồng thuê nhà Hàn Quốc thường ký hai năm, có điều khoản cọc và ngày trả phòng. Bạn nên đọc kỹ phần hoàn cọc, điều kiện sửa chữa và ai trả phí sửa. Nếu không đọc được tiếng Hàn, hãy nhờ văn phòng quốc tế của trường hoặc bạn cùng lớp kiểm tra trước khi ký.",
          "Sau khi chuyển vào, bạn phải khai báo đổi địa chỉ trong 14 ngày. Theo hướng dẫn của các trường, khai muộn bị phạt tới 1 triệu KRW, và địa chỉ trên giấy tờ cư trú phải khớp với hợp đồng thuê nếu bạn gia hạn visa.",
          "Nếu thuê qua môi giới, bạn trả phí môi giới một lần, mức tính theo giá trị hợp đồng. Giữ lại biên lai và bản hợp đồng có chữ ký của cả hai bên, vì đây là bằng chứng duy nhất khi có tranh chấp về tiền cọc."
        ]
      },
      {
        heading: "Cạm bẫy cần tránh",
        paragraphs: [
          "Rủi ro lớn nhất là mất tiền cọc. Chủ nhà không trả hoặc trả chậm là chuyện có thật, nhất là với hợp đồng ngắn và người thuê nước ngoài không rành thủ tục. Cách phòng là ký hợp đồng có công chứng, chuyển khoản thay vì đưa tiền mặt, và chụp ảnh tình trạng phòng ngay khi nhận.",
          "Rủi ro thứ hai là tin đăng giả. Có trường hợp sinh viên mất tiền đặt cọc vì tin cho thuê không tồn tại. Chỉ giao dịch qua môi giới có giấy phép hoặc xem phòng trực tiếp trước khi chuyển tiền.",
          "Với gosiwon, hãy xem đường thoát hiểm và thiết bị báo cháy trước khi thuê, vì phòng nhỏ, nhiều người và hành lang hẹp."
        ]
      }
    ],
    faq: [
      {
        q: "Du học sinh cần bao nhiêu tiền để thuê phòng riêng?",
        a: "Một phòng one-room gần trường ở Seoul thường cần 5 đến 10 triệu KRW đặt cọc, cộng tháng đầu tiên và phí môi giới. Tính nhanh, bạn nên có ít nhất 12 triệu KRW trong tay trước khi đi xem phòng. Nếu chưa đủ, gosiwon với cọc 100.000 KRW là lựa chọn khởi đầu."
      },
      {
        q: "Có được thuê nhà khi chưa có thẻ cư trú không?",
        a: "Được, nhưng khó hơn. Nhiều chủ nhà và môi giới yêu cầu thẻ cư trú vì cần đăng ký địa chỉ với cơ quan xuất nhập cảnh. Trong vài tuần đầu bạn có thể ở ký túc xá, gosiwon hoặc nhà người quen, chờ thẻ cư trú rồi mới ký hợp đồng dài hạn. Đừng chuyển tiền cọc lớn trước khi có giấy tờ."
      },
      {
        q: "Tiền cọc có được trả lại đủ không?",
        a: "Thường có, nếu phòng còn nguyên trạng và bạn báo trước khi chuyển đi đúng hạn hợp đồng. Chủ nhà được trừ tiền sửa chữa hư hỏng do bạn gây ra, nhưng không được trừ hao mòn tự nhiên. Chụp ảnh phòng khi nhận và khi trả, giữ lại hợp đồng và biên lai chuyển khoản để làm bằng chứng."
      }
    ],
    sources: [
      {
        title: "청년들 어디서 사나... 대학가 고시원도 월세 고공 행진 - KINA",
        url: "https://www.kina.or.kr/news/articleViewAmp.html?idxno=593"
      },
      {
        title: "원룸 월세 70만원 시대... 고시원으로 내몰리는 대학생들 - Newsis",
        url: "https://v.daum.net/v/u8g6hD1mYm"
      },
      {
        title: "외국인 유학생 가이드북 (2021) - NIIED, Study in Korea",
        url: "https://cdn.studyinkorea.go.kr/public/res/guide/guideBook_ko.pdf"
      },
      {
        title: "비자 및 체류, 체류지 변경 신고 - Seoul Women's University",
        url: "https://www.swu.ac.kr/ir/2714/subview.do"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "bao-hiem-y-te-han-quoc-sinh-vien",
    category: "du-hoc",
    title: "Bảo hiểm y tế bắt buộc cho du học sinh Hàn Quốc: phí và cách dùng",
    description: "Từ 2021 du học sinh Hàn Quốc bắt buộc tham gia bảo hiểm y tế quốc gia, phí 79.320 KRW một tháng năm 2026. Cách đóng, cách khám và trường hợp bị chặn visa.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Du học sinh có bắt buộc mua bảo hiểm y tế không?",
        paragraphs: [
          "Có. Từ ngày 1 tháng 3 năm 2021, du học sinh D-2 và học viên D-4 không còn được miễn và trở thành đối tượng đóng **bảo hiểm y tế quốc gia** như người Hàn. Trước đó, đến hết ngày 28 tháng 2 năm 2021, nhóm này dùng bảo hiểm của trường.",
          "Bạn không phải tự đăng ký. Khi hoàn tất đăng ký người nước ngoài và nhận thẻ cư trú, hệ thống **tự động** ghi nhận và gửi giấy báo phí về địa chỉ bạn khai."
        ]
      },
      {
        heading: "Mức phí năm 2026 là bao nhiêu?",
        paragraphs: [
          "Theo thông báo của Đại học Korea, phí bảo hiểm của du học sinh năm 2026 là **79.320 KRW một tháng**, tăng từ 76.390 KRW của năm 2025. Mức phí được tính trên thu nhập và tài sản khai báo, nhưng với du học sinh không có thu nhập thì áp mức chung.",
          "Con số có thể lệch chút ít giữa từng người do cách tính của cơ quan bảo hiểm. Nếu thấy hóa đơn khác mức trên, hãy gọi tổng đài tiếng Việt của bảo hiểm y tế để kiểm tra thay vì bỏ qua."
        ]
      },
      {
        heading: "Đóng phí thế nào và trễ hạn thì sao?",
        paragraphs: [
          "Hóa đơn được gửi hàng tháng và phải đóng trước ngày 25 cho kỳ tiếp theo. Bạn có thể đóng bằng chuyển khoản, trích nợ tự động từ tài khoản ngân hàng, thẻ tín dụng hoặc quét mã trên giấy báo phí.",
          "Trễ hạn không chỉ mất quyền lợi khám bệnh mà còn ảnh hưởng đến giấy tờ cư trú. Các trường đều ghi rõ: nợ phí bảo hiểm có thể khiến đơn gia hạn visa bị từ chối, và bảo hiểm y tế Hàn Quốc không hoàn lại phí đã đóng khi bạn về nước."
        ],
        table: {
          head: [
            "Nội dung",
            "Quy định"
          ],
          rows: [
            [
              "Mức phí 2026",
              "79.320 KRW một tháng"
            ],
            [
              "Mức phí 2025",
              "76.390 KRW một tháng"
            ],
            [
              "Hạn đóng",
              "Ngày 25 hàng tháng cho kỳ kế tiếp"
            ],
            [
              "Cách đóng",
              "Chuyển khoản, trích nợ tự động, thẻ, mã QR"
            ],
            [
              "Đăng ký",
              "Tự động sau khi có thẻ cư trú"
            ],
            [
              "Trễ hạn",
              "Chặn gia hạn visa, hạn chế quyền lợi khám"
            ],
            [
              "Hoàn phí",
              "Không hoàn khi về nước"
            ]
          ]
        }
      },
      {
        heading: "Đi khám thì dùng bảo hiểm thế nào?",
        paragraphs: [
          "Bạn đưa thẻ cư trú hoặc số bảo hiểm ở quầy tiếp nhận, bệnh viện kiểm tra trên hệ thống rồi chỉ thu phần bạn phải trả. Phần còn lại bảo hiểm thanh toán trực tiếp cho bệnh viện, nên bạn không cần ứng tiền rồi chờ hoàn.",
          "Hệ thống y tế Hàn Quốc chia **ba tuyến**. Phòng khám và trạm y tế là tuyến một, bệnh viện có bốn chuyên khoa trở lên là tuyến hai, bệnh viện lớn có khoa đại học là tuyến ba. Muốn khám ở tuyến ba mà không có giấy giới thiệu từ tuyến một hoặc hai, bạn phải trả thêm phí khám ban đầu.",
          "Thuốc mua ở hiệu thuốc ngoài bệnh viện thường không được bảo hiểm chi trả toàn bộ, nên hãy hỏi giá trước. Với bệnh nhẹ, phòng khám gần nhà rẻ và nhanh hơn bệnh viện lớn."
        ]
      },
      {
        heading: "Bảo hiểm của trường có thay thế được không?",
        paragraphs: [
          "Không. Bảo hiểm tai nạn của trường vẫn được yêu cầu riêng khi nhập học, và nó chỉ chi trả một phần cho tai nạn, không thay thế bảo hiểm y tế quốc gia.",
          "Nếu bạn có bệnh lý cần theo dõi hoặc muốn khám ở bệnh viện quốc tế, có thể mua thêm bảo hiểm tư nhân để bù phần bảo hiểm quốc gia không chi trả. Nhưng khoản bắt buộc vẫn là bảo hiểm quốc gia, và mọi giấy tờ gia hạn visa đều kiểm tra khoản này."
        ]
      }
    ],
    faq: [
      {
        q: "Sang Hàn dưới 6 tháng có phải đóng bảo hiểm không?",
        a: "Với diện du học D-2 và học tiếng D-4, bạn thuộc nhóm bắt buộc và được ghi nhận tự động khi có thẻ cư trú, không chờ đủ 6 tháng như người nước ngoài nói chung. Nếu chỉ ở ngắn hạn bằng visa khác, quy định khác và bạn nên hỏi trực tiếp cơ quan bảo hiểm hoặc trường."
      },
      {
        q: "Không đóng bảo hiểm có bị phạt không?",
        a: "Có, chủ yếu qua giấy tờ cư trú. Nợ phí có thể khiến đơn gia hạn hoặc chuyển visa bị từ chối cho đến khi thanh toán xong. Ngoài ra bạn mất quyền lợi khám chữa bệnh và phải tự trả toàn bộ chi phí nếu nhập viện. Đóng đúng hạn hàng tháng rẻ hơn nhiều so với một lần cấp cứu."
      },
      {
        q: "Về Việt Nam rồi quay lại thì bảo hiểm tính sao?",
        a: "Khi rời Hàn Quốc quá một tháng, tư cách tham gia thường chấm dứt, và bạn không được hoàn lại phí đã đóng. Khi quay lại học, hệ thống sẽ ghi nhận lại theo thẻ cư trú mới. Nếu chỉ về ngắn ngày trong kỳ nghỉ, bạn vẫn phải đóng phí đều để không bị gián đoạn quyền lợi."
      }
    ],
    sources: [
      {
        title: "Fall 2026 NHIS Guide for International Students - Korea University",
        url: "https://gsc.korea.ac.kr/gsc/DegreeUndergraduate/Notice/Notice.do?mode=view&articleNo=811976"
      },
      {
        title: "국민건강보험 안내 (외국인 유학생) - Soongsil University",
        url: "https://study.ssu.ac.kr/student/life3_2.do"
      },
      {
        title: "외국인 유학생 가이드북 (2021) - NIIED, Study in Korea",
        url: "https://cdn.studyinkorea.go.kr/public/res/guide/guideBook_ko.pdf"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "mo-tai-khoan-ngan-hang-han-quoc",
    category: "du-hoc",
    title: "Mở tài khoản ngân hàng ở Hàn Quốc: giấy tờ, hạn mức, app",
    description: "Mở tài khoản ngân hàng ở Hàn Quốc cần hộ chiếu và thẻ cư trú. Chuyển về Việt Nam tối đa 50.000 USD một năm, trên 5.000 USD mỗi lần cần chứng từ.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Mở tài khoản ngân hàng ở Hàn cần giấy tờ gì?",
        paragraphs: [
          "Bạn cần hộ chiếu, **thẻ cư trú** và thường thêm giấy xác nhận sinh viên hoặc thẻ sinh viên. Đến quầy giao dịch trong giờ hành chính, điền mẫu, ký tên và nhận số tài khoản trong cùng ngày. Ngân hàng làm việc từ 9 giờ đến 16 giờ các ngày trong tuần.",
          "Nếu chưa có thẻ cư trú, một số chi nhánh vẫn mở tài khoản hạn chế bằng hộ chiếu, nhưng không đầy đủ tính năng. Cách chắc chắn nhất là chờ có thẻ rồi mở một lần."
        ]
      },
      {
        heading: "Chưa có thẻ cư trú thì có mở được không?",
        paragraphs: [
          "Được nhưng bị giới hạn. Tài khoản mở bằng hộ chiếu thường không đăng ký được ngân hàng điện tử, không nhận lương chuyển khoản và không dùng để xác thực danh tính. Một số ngân hàng yêu cầu thêm số điện thoại Hàn đứng tên bạn.",
          "Vì vậy thứ tự hợp lý là: nhập cảnh, đăng ký người nước ngoài trong 90 ngày, nhận thẻ cư trú, mua SIM chính chủ, rồi mở tài khoản đầy đủ. Làm sai thứ tự sẽ phải quay lại ngân hàng lần hai."
        ]
      },
      {
        heading: "Chuyển tiền về Việt Nam được bao nhiêu?",
        paragraphs: [
          "Theo hướng dẫn của Study in Korea, người nước ngoài được chuyển ra nước ngoài trong phạm vi **50.000 USD một năm** mà không cần chứng từ. Vượt mức đó, ngân hàng sẽ yêu cầu giấy tờ chứng minh nguồn tiền.",
          "Với từng giao dịch, khoản trên 5.000 USD cũng cần chứng từ, kể cả khi tổng năm vẫn dưới hạn mức. Phí chuyển tiền khác nhau theo ngân hàng và theo hình thức, nên hãy so sánh trước khi gửi một khoản lớn. Nếu chuyển đều hàng tháng cho gia đình, hãy hỏi ngân hàng về gói chuyển tiền định kỳ để giảm phí."
        ],
        table: {
          head: [
            "Việc",
            "Giấy tờ hoặc hạn mức"
          ],
          rows: [
            [
              "Mở tài khoản",
              "Hộ chiếu, thẻ cư trú, giấy xác nhận sinh viên"
            ],
            [
              "Giờ giao dịch tại quầy",
              "9 giờ đến 16 giờ, thứ hai đến thứ sáu"
            ],
            [
              "Chuyển tiền trong năm",
              "Tối đa 50.000 USD không cần chứng từ"
            ],
            [
              "Một giao dịch trên 5.000 USD",
              "Cần chứng từ nguồn tiền"
            ],
            [
              "Trên 50.000 USD một năm",
              "Cần hồ sơ theo yêu cầu của ngân hàng"
            ],
            [
              "Đăng ký ngân hàng điện tử",
              "Cần thẻ cư trú và số điện thoại chính chủ"
            ]
          ]
        }
      },
      {
        heading: "App ngân hàng và ví điện tử",
        paragraphs: [
          "Ngân hàng Hàn Quốc dùng app riêng, đăng nhập bằng mật khẩu và chứng thư số, mỗi lần chuyển tiền cần xác thực thêm bằng mã **OTP** hoặc sinh trắc học. Điều kiện tiên quyết là số điện thoại đứng tên bạn, nên hãy làm SIM hợp đồng trước.",
          "Ví điện tử như KakaoPay hay Toss tiện khi trả tiền cà phê, đồ ăn, nhưng đều cần xác thực danh tính bằng thẻ cư trú và số điện thoại Hàn. Thẻ ghi nợ của ngân hàng thường đủ dùng cho sinh hoạt hàng ngày, không nhất thiết phải mở thêm ví."
        ]
      },
      {
        heading: "Mấy lỗi hay gặp",
        paragraphs: [
          "Lỗi phổ biến nhất là khai địa chỉ ký túc xá khi mở tài khoản rồi chuyển ra ngoài mà không cập nhật. Khi cần gia hạn visa hoặc nhận thư từ ngân hàng, giấy tờ không khớp và bạn phải đi lại nhiều lần.",
          "Lỗi thứ hai là cho người khác mượn tài khoản hoặc nhận chuyển tiền hộ. Ở Hàn Quốc đây là hành vi bị điều tra hình sự, và sinh viên nước ngoài là nhóm bị nhắm tới nhiều nhất.",
          "Cuối cùng, đừng để tài khoản im lặng quá lâu. Tài khoản không giao dịch nhiều tháng có thể bị chuyển sang trạng thái **ngủ đông** và bạn phải ra quầy kích hoạt lại."
        ]
      }
    ],
    faq: [
      {
        q: "Mở tài khoản ngân hàng Hàn Quốc mất bao lâu?",
        a: "Nếu giấy tờ đầy đủ, bạn mở được trong một lần đến quầy, khoảng 30 đến 60 phút, và nhận số tài khoản ngay. Thẻ ghi nợ thường đến sau một đến hai tuần, gửi về địa chỉ bạn khai. Thời gian chờ lâu nhất là chờ thẻ cư trú, có thể mất vài tuần sau khi nhập cảnh."
      },
      {
        q: "Du học sinh có được mở nhiều tài khoản không?",
        a: "Về nguyên tắc có, nhưng không cần thiết. Mỗi ngân hàng có quy trình riêng và đều yêu cầu thẻ cư trú, số điện thoại chính chủ. Nên mở một tài khoản chính để nhận học bổng, tiền làm thêm và đóng bảo hiểm, chỉ mở thêm khi có lý do rõ ràng như cần thẻ tín dụng."
      },
      {
        q: "Chuyển tiền về Việt Nam có bị hỏi nguồn tiền không?",
        a: "Với khoản nhỏ, thường không. Ngân hàng bắt đầu yêu cầu chứng từ khi một giao dịch vượt 5.000 USD hoặc tổng năm vượt 50.000 USD. Chứng từ có thể là hợp đồng lao động, bảng lương, giấy xác nhận học bổng. Giữ lại các giấy tờ này từ đầu để không phải giải trình sau."
      }
    ],
    sources: [
      {
        title: "외국인 유학생 가이드북 (2021), mục 은행 업무 - NIIED, Study in Korea",
        url: "https://cdn.studyinkorea.go.kr/public/res/guide/guideBook_ko.pdf"
      },
      {
        title: "KB국민은행 - KB Kookmin Bank",
        url: "https://www.kbstar.com/"
      },
      {
        title: "외국인 등록 안내 - Study in Korea",
        url: "https://cdn.studyinkorea.go.kr/mn/life/residenceAndStayInfo.do?tab=part-time-job"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "sim-dien-thoai-han-quoc-du-hoc-sinh",
    category: "du-hoc",
    title: "SIM và hợp đồng điện thoại Hàn Quốc cho du học sinh",
    description: "SIM Hàn Quốc cho du học sinh: trả trước mua bằng hộ chiếu, trả sau cần thẻ cư trú. So sánh giấy tờ, chi phí và những gì số điện thoại mở ra được.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Nên dùng SIM trả trước hay hợp đồng trả sau?",
        paragraphs: [
          "Ngay khi mới sang, bạn mua **SIM trả trước** bằng hộ chiếu, dùng được trong vài ngày và không cần thẻ cư trú. Sau khi có thẻ, chuyển sang **hợp đồng trả sau** để có số chính chủ, đăng ký ngân hàng, xác thực danh tính và các gói dữ liệu rẻ hơn.",
          "Nhiều bạn ở lại luôn với SIM trả trước vì lười đổi, nhưng sẽ vướng khi mở tài khoản ngân hàng hoặc dùng ứng dụng giao hàng, vì các dịch vụ này yêu cầu số đứng tên bạn."
        ]
      },
      {
        heading: "Mua SIM cần giấy tờ gì?",
        paragraphs: [
          "Theo hướng dẫn của Study in Korea, người nước ngoài mở điện thoại cần hộ chiếu hoặc thẻ cư trú, và có thể nhờ người khác đi cùng mang giấy tờ của cả hai bên. Cửa hàng sẽ chụp giấy tờ và đăng ký tên bạn trên hệ thống.",
          "Với SIM trả trước bán ở sân bay hoặc cửa hàng tiện lợi, hộ chiếu là đủ. Với hợp đồng trả sau, bạn bắt buộc phải có **thẻ cư trú** còn hiệu lực, và một số cửa hàng yêu cầu thêm giấy xác nhận sinh viên để áp gói ưu đãi."
        ]
      },
      {
        heading: "Trả trước và trả sau khác nhau ở đâu?",
        paragraphs: [
          "Khác biệt lớn nhất không phải giá mà là quyền sử dụng. Bảng dưới đây tóm tắt những gì mỗi loại làm được.",
          "Chi phí hàng tháng của hợp đồng trả sau phụ thuộc gói dữ liệu, thường từ vài chục nghìn đến hơn một trăm nghìn KRW. Sinh viên ở Seoul thường chi khoảng 30.000 đến 60.000 KRW mỗi tháng cho điện thoại. Nếu phần lớn thời gian bạn dùng wifi của trường và nhà, gói dữ liệu thấp là đủ và tiết kiệm hơn gói không giới hạn."
        ],
        table: {
          head: [
            "Việc",
            "SIM trả trước",
            "Hợp đồng trả sau"
          ],
          rows: [
            [
              "Giấy tờ",
              "Hộ chiếu",
              "Thẻ cư trú"
            ],
            [
              "Số đứng tên bạn",
              "Không",
              "Có"
            ],
            [
              "Mở tài khoản ngân hàng",
              "Không",
              "Có"
            ],
            [
              "Xác thực danh tính, ví điện tử",
              "Không",
              "Có"
            ],
            [
              "Thời hạn",
              "Theo gói, gia hạn từng tháng",
              "Thường 24 tháng"
            ],
            [
              "Phí hàng tháng",
              "Tùy gói, trả trước",
              "Tùy gói, trả sau"
            ]
          ]
        }
      },
      {
        heading: "Hợp đồng trả sau: đọc kỹ những gì?",
        paragraphs: [
          "Hợp đồng phổ biến là **24 tháng**, có trợ giá máy. Nếu bạn hủy trước hạn, nhà mạng thu lại phần trợ giá theo tỷ lệ tháng còn lại, nên đừng ký nếu chỉ ở Hàn một năm.",
          "Hãy kiểm tra ba điểm: thời hạn hợp đồng, mức trợ giá máy và điều kiện hủy. Ngoài ba nhà mạng lớn, các nhà mạng ảo cho gói rẻ hơn nhiều nhưng ít cửa hàng và ít hỗ trợ tiếng nước ngoài.",
          "Đăng ký trích nợ tự động từ tài khoản ngân hàng để không bị cắt dịch vụ vì quên đóng, và giữ lại bản hợp đồng để chuyển số khi đổi nhà mạng."
        ]
      },
      {
        heading: "Số điện thoại Hàn mở ra được những gì?",
        paragraphs: [
          "Số chính chủ là chìa khóa cho gần như mọi dịch vụ số ở Hàn Quốc. Bạn cần nó để mở ngân hàng điện tử, nhận OTP khi chuyển tiền, đăng ký ví KakaoPay, gọi xe, đặt đồ ăn và đăng nhập cổng thông tin của trường.",
          "Nhiều dịch vụ còn yêu cầu xác thực qua số điện thoại mỗi lần đăng nhập máy mới, nên nếu đổi số liên tục bạn sẽ phải làm lại từ đầu. Khi về nước hẳn, hãy ra cửa hàng chấm dứt hợp đồng thay vì bỏ số, vì hóa đơn chưa thanh toán có thể theo bạn khi quay lại."
        ]
      }
    ],
    faq: [
      {
        q: "Mua SIM ở sân bay có đắt hơn không?",
        a: "Thường đắt hơn vài chục phần trăm so với cửa hàng trong thành phố, đổi lại bạn có mạng ngay khi xuống máy bay. Nếu chỉ cần vài ngày để liên lạc và tra cứu đường đi, mua ở sân bay hợp lý. Nếu ở lâu, hãy dùng gói ngắn hạn rồi đổi sang hợp đồng sau khi có thẻ cư trú."
      },
      {
        q: "Có thể dùng SIM trả trước để mở tài khoản ngân hàng không?",
        a: "Không, hoặc rất khó. Ngân hàng cần số điện thoại đứng tên bạn để gửi OTP và xác thực, mà SIM trả trước mua bằng hộ chiếu không đáp ứng điều đó. Bạn phải có thẻ cư trú và hợp đồng điện thoại chính chủ trước, sau đó mới mở được tài khoản đầy đủ."
      },
      {
        q: "Đổi nhà mạng có mất số không?",
        a: "Không, nếu bạn chuyển số đúng quy trình. Yêu cầu chuyển số tại cửa hàng mới, mang theo thẻ cư trú và giấy tờ hợp đồng cũ. Số được giữ nguyên, nhưng hợp đồng cũ có thể bị tính phí hủy nếu còn trợ giá máy chưa trả hết, nên hãy hỏi trước khi ký."
      }
    ],
    sources: [
      {
        title: "외국인 유학생 가이드북 (2021), mục 통신 서비스 - NIIED, Study in Korea",
        url: "https://cdn.studyinkorea.go.kr/public/res/guide/guideBook_ko.pdf"
      },
      {
        title: "외국인 등록 및 체류 안내 - Study in Korea",
        url: "https://cdn.studyinkorea.go.kr/mn/life/residenceAndStayInfo.do?tab=part-time-job"
      },
      {
        title: "Being an SNU Student: How Much Does It Really Cost? - Seoul National University",
        url: "https://en.snu.ac.kr/snunow/snu_media/news?md=v&bbsidx=71919"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "lam-them-du-hoc-sinh-han-quoc",
    category: "du-hoc",
    title: "Làm thêm khi du học Hàn Quốc: giới hạn giờ, xin phép, mức lương",
    description: "Du học sinh Hàn Quốc được làm thêm 10 đến 30 giờ mỗi tuần tùy cấp TOPIK và bậc học. Lương tối thiểu 2026 là 10.320 KRW một giờ, từ 2027 là 10.700 KRW.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Du học sinh được làm thêm bao nhiêu giờ?",
        paragraphs: [
          "Số giờ phụ thuộc vào bậc học và trình độ tiếng Hàn. Sinh viên đại học năm 3-4 cần **TOPIK 4** mới được 25 giờ mỗi tuần vào ngày thường, cuối tuần không giới hạn và 30 giờ mỗi tuần trong kỳ nghỉ. Học sinh học tiếng Hàn phải chờ 6 tháng mới được xin phép, và mức thấp hơn.",
          "Nếu chưa đạt chuẩn tiếng Hàn của bậc học mình, bạn chỉ được 10 giờ mỗi tuần, riêng sau đại học là 15 giờ. Đây là mức rất thấp, gần như chỉ đủ một ca ngắn cuối tuần."
        ]
      },
      {
        heading: "Giới hạn giờ theo từng bậc học",
        paragraphs: [
          "Bảng dưới đây lấy từ hướng dẫn chính thức của Study in Korea về thời gian làm thêm của du học sinh, áp dụng cho người đã có chứng chỉ tiếng Hàn đạt chuẩn và được trường xác nhận.",
          "Cột cuối tuần và kỳ nghỉ hiểu là mức trần khi làm vào thứ bảy, chủ nhật hoặc trong thời gian nghỉ giữa các học kỳ."
        ],
        table: {
          head: [
            "Bậc học",
            "Chuẩn tiếng Hàn",
            "Ngày thường",
            "Cuối tuần và kỳ nghỉ"
          ],
          rows: [
            [
              "Học tiếng Hàn D-4, sau 6 tháng",
              "TOPIK 2",
              "20 giờ",
              "25 giờ"
            ],
            [
              "Cao đẳng",
              "TOPIK 3",
              "25 giờ",
              "Không giới hạn cuối tuần, 30 giờ kỳ nghỉ"
            ],
            [
              "Đại học năm 1-2",
              "TOPIK 3",
              "25 giờ",
              "Không giới hạn cuối tuần, 30 giờ kỳ nghỉ"
            ],
            [
              "Đại học năm 3-4",
              "TOPIK 4",
              "25 giờ",
              "Không giới hạn cuối tuần, 30 giờ kỳ nghỉ"
            ],
            [
              "Thạc sĩ, tiến sĩ",
              "Không bắt buộc",
              "30 giờ",
              "Không giới hạn cuối tuần, 35 giờ kỳ nghỉ"
            ]
          ]
        }
      },
      {
        heading: "Xin phép làm thêm thế nào?",
        paragraphs: [
          "Bạn phải **xin phép trước** khi đi làm, không được làm rồi mới xin. Quy trình bốn bước: ký hợp đồng lao động có ghi mức lương theo giờ, lấy giấy xác nhận làm thêm do cán bộ phụ trách du học sinh của trường ký, nộp hồ sơ online hoặc tại cơ quan xuất nhập cảnh, rồi nhận tem hoặc giấy phép.",
          "Hồ sơ gồm hộ chiếu, thẻ cư trú, đơn xin phép, giấy xác nhận của trường, bảng điểm hoặc giấy chứng nhận chuyên cần, chứng chỉ tiếng Hàn nếu có, giấy phép kinh doanh của nơi thuê và hợp đồng lao động.",
          "Trường của bạn thường yêu cầu nộp trước ngày đi làm ít nhất 5 ngày. Nếu đổi chỗ làm, bạn phải xin phép lại, không được tự chuyển."
        ]
      },
      {
        heading: "Lương làm thêm được bao nhiêu?",
        paragraphs: [
          "Mức sàn là lương tối thiểu. Năm 2026 là **10.320 KRW một giờ**, tương đương 82.560 KRW một ngày tám tiếng và 2.156.880 KRW một tháng tính theo 209 giờ chuẩn. Từ ngày 1 tháng 1 năm 2027, mức này lên 10.700 KRW một giờ.",
          "Phần lớn việc làm thêm của sinh viên trả đúng mức tối thiểu hoặc nhỉnh hơn một chút. Việc cần tiếng Hàn tốt như phục vụ nhà hàng, lễ tân, gia sư nội bộ trường trả cao hơn, còn việc rửa bát, đóng gói, phát tờ rơi thì quanh mức sàn.",
          "Hãy ghi lại giờ làm mỗi tuần. Nếu chủ trả thiếu hoặc bắt làm quá số giờ được phép, bạn có quyền từ chối phần vượt và báo cho trường, vì người bị phạt nặng nhất khi bị kiểm tra vẫn là bạn."
        ]
      },
      {
        heading: "Làm sai quy định thì bị gì?",
        paragraphs: [
          "Làm không xin phép hoặc vượt giờ bị xử phạt hành chính. Theo hướng dẫn của Study in Korea, mức phạt tối đa cho hành vi làm thêm không phép là **30 triệu KRW**, và giấy phép có thể bị thu hồi.",
          "Nặng hơn, làm việc trong ngành xây dựng mà không có phép bị trục xuất bất kể số lần vi phạm. Các ngành bị cấm khác gồm dịch vụ giải trí và những việc không phải lao động đơn giản thông thường dành cho sinh viên.",
          "Vi phạm còn ghi vào hồ sơ xuất nhập cảnh, ảnh hưởng lần gia hạn visa sau và cả đơn xin visa làm việc."
        ]
      }
    ],
    faq: [
      {
        q: "Sinh viên năm nhất được làm thêm chưa?",
        a: "Được, ngay từ học kỳ đầu, miễn là có chứng chỉ tiếng Hàn đạt chuẩn của bậc học và được trường xác nhận. Sinh viên đại học năm 1-2 cần TOPIK 3 để được 25 giờ mỗi tuần. Nếu chưa có chứng chỉ, bạn chỉ được 10 giờ mỗi tuần cho đến khi thi đạt."
      },
      {
        q: "Làm thêm có ảnh hưởng đến visa không?",
        a: "Có, theo hai chiều. Làm đúng phép và đúng giờ thì không ảnh hưởng, thậm chí có lợi khi gia hạn vì chứng minh được khả năng tự lo. Làm không phép hoặc vượt giờ thì bị phạt, bị ghi hồ sơ và có thể bị từ chối gia hạn visa hoặc buộc xuất cảnh."
      },
      {
        q: "Có được làm hai nơi cùng lúc không?",
        a: "Được, nếu tổng số giờ không vượt mức cho phép và cả hai nơi đều nằm trong giấy phép. Mỗi nơi làm việc phải được khai báo riêng, và bạn phải xin phép lại khi thêm chỗ làm mới. Làm hai nơi mà không khai báo được tính là lao động không phép ở nơi thứ hai."
      }
    ],
    sources: [
      {
        title: "외국인 유학생 시간제 취업 안내 - Study in Korea (NIIED)",
        url: "https://cdn.studyinkorea.go.kr/mn/life/residenceAndStayInfo.do?tab=part-time-job"
      },
      {
        title: "최저임금 현황 - 최저임금위원회 (Minimum Wage Commission)",
        url: "https://www.minimumwage.go.kr/minWage/policy/decisionMain.do"
      },
      {
        title: "출입국 신고 및 시간제 취업 - Seoul Women's University",
        url: "https://www.swu.ac.kr/ir/2714/subview.do"
      },
      {
        title: "Part-time work permit violations - Study in Korea",
        url: "https://www.studyinkorea.go.kr/popup/employment_regulations_full.jsp"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "chuyen-truong-chuyen-nganh-han-quoc",
    category: "du-hoc",
    title: "Chuyển trường, chuyển ngành ở Hàn Quốc: điều kiện và rủi ro visa",
    description: "Chuyển trường ở Hàn Quốc phải thi tuyển lại và khai báo trong 14 ngày, chuyển ngành nội bộ xét tháng 1 với chỉ tiêu tối đa 40%. Rủi ro visa cần biết.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Chuyển trường ở Hàn Quốc có dễ không?",
        paragraphs: [
          "Không dễ. Chuyển trường nghĩa là bạn phải được trường mới nhận như một sinh viên mới hoặc sinh viên chuyển tiếp, rồi làm thủ tục với cơ quan xuất nhập cảnh. Visa D-2 gắn với trường đang học, nên đổi trường là đổi hồ sơ cư trú chứ không chỉ đổi chỗ ngồi.",
          "Thủ tục bắt buộc là khai báo thay đổi trường trong **14 ngày** kể từ ngày chuyển, theo hướng dẫn của các trường. Khai muộn bị phạt tiền và có thể bị coi là vi phạm điều kiện cư trú.",
          "Thời điểm dễ nhất là sau khi kết thúc một học kỳ và trước khi học kỳ mới bắt đầu, vì hồ sơ nhập học và hồ sơ visa đều cần bảng điểm cùng giấy xác nhận của trường cũ."
        ]
      },
      {
        heading: "Chuyển ngành trong cùng trường thì sao?",
        paragraphs: [
          "Chuyển ngành, gọi là **전과**, dễ hơn nhiều vì không đụng đến visa. Trường xét mỗi năm một lần, thường công bố kế hoạch vào tháng 12 và nhận đơn trong tháng 1, công bố kết quả đầu tháng 2 và áp dụng từ ngày 1 tháng 3.",
          "Điều kiện gồm đủ tín chỉ theo năm học, điểm trung bình đủ cao và vượt qua phỏng vấn. Tại Đại học Quốc gia Jeonbuk, điểm học tập chiếm 80% và phỏng vấn 20%, phỏng vấn dưới 60 trên 100 là trượt.",
          "Mỗi sinh viên chỉ được chuyển **một lần** trong cả quá trình học. Nếu chuyển xong thấy không hợp, bạn được hủy trong vòng hai học kỳ, nhưng sau khi hủy thì không được nộp lại."
        ]
      },
      {
        heading: "Điều kiện và thời điểm cụ thể",
        paragraphs: [
          "Bảng dưới đây tóm tắt các mốc chính, dựa trên quy định công bố của một trường quốc lập và hướng dẫn cư trú của các trường. Mỗi trường có thể khác về con số, nên hãy đọc thông báo của trường bạn.",
          "Chỉ tiêu là điểm hay bị bỏ qua nhất. Ngành nhận chỉ được lấy tối đa 40% chỉ tiêu tuyển sinh, và một số ngành như y, dược, sư phạm gần như không có chỗ."
        ],
        table: {
          head: [
            "Việc",
            "Thời điểm",
            "Điều kiện chính"
          ],
          rows: [
            [
              "Khai báo đổi trường",
              "Trong 14 ngày từ ngày chuyển",
              "Giấy xác nhận của trường mới"
            ],
            [
              "Công bố kế hoạch chuyển ngành",
              "Tháng 12",
              "Chỉ tiêu từng ngành"
            ],
            [
              "Nộp đơn chuyển ngành",
              "Tháng 1",
              "Đủ tín chỉ theo năm, GPA"
            ],
            [
              "Xét tuyển",
              "Tháng 1, công bố đầu tháng 2",
              "Học lực 80%, phỏng vấn 20%"
            ],
            [
              "Giới hạn chỉ tiêu",
              "Mỗi đợt",
              "Tối đa 40% chỉ tiêu ngành nhận"
            ],
            [
              "Số lần được chuyển",
              "Cả quá trình học",
              "Một lần"
            ],
            [
              "Hủy sau khi chuyển",
              "Trong 2 học kỳ",
              "Không được nộp lại"
            ]
          ]
        }
      },
      {
        heading: "Rủi ro visa khi chuyển",
        paragraphs: [
          "Rủi ro lớn nhất là khoảng trống giữa hai trường. Nếu bạn nghỉ một học kỳ để chờ nhập học trường mới mà không xin phép, thời gian cư trú vẫn trôi và bạn có thể rơi vào tình trạng không đủ điều kiện gia hạn.",
          "Rủi ro thứ hai là hồ sơ học tập. Gia hạn visa dựa trên bảng điểm và tỷ lệ chuyên cần; chuyển trường giữa chừng mà điểm thấp hoặc thiếu tín chỉ sẽ khiến lần gia hạn sau khó hơn.",
          "Rủi ro thứ ba là mất học bổng. Học bổng của trường cũ không đi theo bạn, và trường mới có thể không có suất cho sinh viên chuyển đến. Hãy hỏi rõ trước khi nộp đơn."
        ]
      },
      {
        heading: "Chuẩn bị gì trước khi quyết định",
        paragraphs: [
          "Trước hết, kiểm tra số tín chỉ được công nhận ở trường mới. Chuyển trường mà mất gần một năm tín chỉ là điều hoàn toàn có thể xảy ra, và nó làm tăng thời gian học lẫn chi phí.",
          "Thứ hai, so sánh học phí và điều kiện tốt nghiệp, vì trường tư thục có thể đắt gấp đôi trường công lập. Thứ ba, chuẩn bị giấy tờ tài chính cho hồ sơ visa mới, thường cần chứng minh số dư khoảng 20.000 USD hoặc giấy xác nhận học bổng."
        ],
        items: [
          "Xin bảng điểm và giấy xác nhận đang theo học từ trường cũ trước khi rút hồ sơ.",
          "Hỏi văn phòng quốc tế trường mới về số tín chỉ được công nhận, bằng văn bản.",
          "Kiểm tra thời hạn cư trú còn lại, cần ít nhất một học kỳ để làm thủ tục.",
          "Chuẩn bị giấy tờ tài chính cho hồ sơ đổi trường hoặc gia hạn visa.",
          "Xác nhận lại chỗ ở, vì chuyển trường thường kéo theo chuyển nhà và khai báo địa chỉ mới trong 14 ngày."
        ]
      }
    ],
    faq: [
      {
        q: "Chuyển trường có phải thi lại không?",
        a: "Có, gần như chắc chắn. Trường mới xét bạn như một ứng viên chuyển tiếp, dựa trên bảng điểm đại học, chứng chỉ tiếng Hàn và đôi khi cả phỏng vấn. Không có cơ chế tự động chuyển giữa các trường. Bạn nên nộp đơn sớm vì chỉ tiêu cho sinh viên chuyển tiếp thường ít hơn nhiều so với tuyển mới."
      },
      {
        q: "Chuyển ngành có ảnh hưởng đến visa không?",
        a: "Thường không, vì bạn vẫn học cùng trường và giữ nguyên tư cách D-2. Tuy nhiên nếu chuyển sang ngành khác hẳn và thời gian học kéo dài, bạn cần gia hạn visa, và lần gia hạn đó sẽ xét bảng điểm mới. Hãy báo cho văn phòng quốc tế để họ cập nhật hồ sơ."
      },
      {
        q: "Có được chuyển trường khi đang bị cảnh cáo học vụ không?",
        a: "Rất khó. Trường mới thường yêu cầu bảng điểm sạch và xác nhận không bị kỷ luật. Nếu đang bị cảnh cáo hoặc điểm quá thấp, hồ sơ chuyển tiếp gần như bị loại, và cơ quan xuất nhập cảnh cũng xem đây là dấu hiệu không đủ điều kiện duy trì tư cách du học."
      }
    ],
    sources: [
      {
        title: "전학 / 전과 - Jeonbuk National University",
        url: "https://www.jbnu.ac.kr/web/academic/information/sub03.do"
      },
      {
        title: "비자 및 체류, 변경신고 - Seoul Women's University",
        url: "https://www.swu.ac.kr/ir/2714/subview.do"
      },
      {
        title: "외국인 등록 및 체류 안내 - Study in Korea (NIIED)",
        url: "https://cdn.studyinkorea.go.kr/mn/life/residenceAndStayInfo.do?tab=part-time-job"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "tot-nghiep-dai-hoc-han-quoc-thu-tuc",
    category: "du-hoc",
    title: "Tốt nghiệp đại học ở Hàn: thủ tục và giấy tờ cần xin trước khi về",
    description: "Điều kiện tốt nghiệp đại học ở Hàn, giấy tờ phải xin trước khi rời nước, cách đổi sang visa D-10 tìm việc và checklist đóng tài khoản, hợp đồng thuê nhà.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        paragraphs: [
          "Điều kiện gồm đủ tín chỉ, đủ điểm và hoàn tất thủ tục của trường. Tại Đại học Quốc gia Seoul (SNU), sinh viên cần tối thiểu **130 tín chỉ**, trong đó 36 tín chỉ đại cương và 39 tín chỉ chuyên ngành, **GPA từ 2.0**, học đủ 8 học kỳ và bảo vệ luận văn.",
          "Mỗi trường đặt con số khác nhau, nhưng cấu trúc giống nhau: đại cương, chuyên ngành, môn bắt buộc và một kỳ thi hoặc luận văn. Người trượt tốt nghiệp thường thiếu một môn bắt buộc chứ không phải vì điểm thấp, nên hãy mở bảng kiểm tốt nghiệp ngay đầu học kỳ cuối."
        ],
        heading: "Tốt nghiệp đại học ở Hàn cần điều kiện gì?"
      },
      {
        paragraphs: [
          "Hai giấy quan trọng nhất là **giấy chứng nhận tốt nghiệp** (졸업증명서) và **bảng điểm** (성적증명서). Xin bản tiếng Anh, nhiều bản, có dấu giáp lai nếu nơi nhận ở Việt Nam.",
          "Nên xin thêm giấy xác nhận thời gian học, thư giới thiệu của giáo sư hướng dẫn và bảng điểm chi tiết từng học kỳ. Những giấy này dùng cho học bổng thạc sĩ, xin việc hoặc chuyển đổi chứng chỉ sau này."
        ],
        heading: "Giấy tờ gì phải xin trước khi rời Hàn?",
        table: {
          head: [
            "Giấy tờ",
            "Dùng để làm gì",
            "Lưu ý"
          ],
          rows: [
            [
              "Giấy chứng nhận tốt nghiệp",
              "Xin việc, học lên, công chứng tại Việt Nam",
              "Xin bản tiếng Anh, nhiều bản"
            ],
            [
              "Bảng điểm",
              "Học bổng, tuyển dụng, chuyển tín chỉ",
              "Kiểm tra đủ học kỳ và GPA"
            ],
            [
              "Giấy xác nhận quá trình học",
              "Chứng minh thời gian cư trú, bảo hiểm",
              "Ghi rõ ngày nhập học và tốt nghiệp"
            ],
            [
              "Thư giới thiệu",
              "Học bổng, thạc sĩ",
              "Xin trước khi giáo sư chuyển trường"
            ],
            [
              "Chứng nhận TOPIK",
              "Điều kiện tuyển dụng, visa",
              "Bản gốc, còn hạn"
            ]
          ]
        }
      },
      {
        paragraphs: [
          "SNU phát hành chứng nhận miễn phí qua cổng mySNU: in trực tiếp, tải bản điện tử, hoặc đặt nhận qua bưu điện và trả phí. Đơn bưu điện thường xử lý sau một ngày làm việc. Khi gửi kèm hồ sơ, yêu cầu đóng phong bì dán kín.",
          "Giấy dùng ở Việt Nam thường phải dịch công chứng, có nơi còn đòi hợp pháp hóa lãnh sự. Hỏi trước nơi nhận, vì bổ sung giấy từ Hàn rất chậm."
        ],
        heading: "Xin chứng nhận ở đâu và mất bao lâu?"
      },
      {
        paragraphs: [
          "Visa D-2 hết hiệu lực khi bạn tốt nghiệp. Muốn ở lại, bạn đổi sang **visa D-10** (구직비자) tại phòng xuất nhập cảnh theo địa chỉ, nộp trong khoảng 15 ngày sau tốt nghiệp. Mỗi lần cấp 6 tháng và có thể gia hạn.",
          "Hồ sơ gồm hộ chiếu, thẻ cư trú, giấy chứng nhận tốt nghiệp, kế hoạch tìm việc và giấy tờ nhà ở. Người từng bị phạt hành chính trên 2 triệu won hoặc ở D-10 quá 6 tháng trong một năm sẽ bị từ chối."
        ],
        heading: "Muốn ở lại tìm việc thì làm gì?"
      },
      {
        paragraphs: [
          "Danh sách dưới đây là những việc nên làm trong hai tuần cuối, xếp theo thứ tự dễ quên nhất."
        ],
        heading: "Checklist trước ngày bay",
        items: [
          "- Đóng tài khoản ngân hàng, rút hết số dư và xin giấy xác nhận nếu cần chuyển tiền.",
          "- Chấm dứt hợp đồng điện thoại và internet, lấy giấy xác nhận đã thanh lý.",
          "- Trả nhà, chụp ảnh hiện trạng và đòi lại tiền đặt cọc theo hợp đồng.",
          "- In và sao lưu toàn bộ giấy tờ quan trọng sang ổ cứng riêng.",
          "- Lấy thư giới thiệu và số liên hệ cá nhân của giáo sư, không chỉ email trường."
        ]
      }
    ],
    faq: [
      {
        q: "Thẻ cư trú có phải trả lại khi về nước không?",
        a: "Khi xuất cảnh lần cuối và không còn visa hiệu lực, thẻ cư trú thường bị thu tại cửa khẩu. Nếu còn visa hoặc giấy phép tái nhập cảnh thì bạn giữ thẻ. Kiểm tra trên hikorea trước khi bay."
      },
      {
        q: "Bằng đại học Hàn có được công nhận ở Việt Nam không?",
        a: "Bằng của trường được Bộ Giáo dục Hàn Quốc công nhận thường được chấp nhận, nhưng vẫn cần dịch công chứng và có thể phải hợp pháp hóa lãnh sự. Một số nơi yêu cầu thêm bảng điểm, nên hỏi trước khi về."
      },
      {
        q: "Chưa xin kịp giấy tờ thì có xin từ Việt Nam được không?",
        a: "Được, nếu trường còn cấp cho cựu sinh viên qua cổng online. Bạn cần mã số sinh viên hoặc tài khoản alumni và trả phí in, phí gửi quốc tế. Thời gian lâu hơn, còn thư giới thiệu thì gần như phải xin trước khi đi."
      }
    ],
    sources: [
      {
        title: "Quy định tốt nghiệp đại học - Đại học Quốc gia Seoul",
        url: "https://en.snu.ac.kr/academics/resources/graduation"
      },
      {
        title: "Xin cấp chứng nhận học vấn - Đại học Quốc gia Seoul",
        url: "https://en.snu.ac.kr/academics/records/certificate_request"
      },
      {
        title: "Chuyển D-2 sang D-10 sau tốt nghiệp - Đại học Sangmyung",
        url: "https://www.smu.ac.kr/oia/foreign/visaRelatedInformation5.do"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "du-hoc-he-trai-he-han-quoc",
    category: "du-hoc",
    title: "Du học hè và trao đổi ở Hàn: chương trình nào, tốn bao nhiêu?",
    description: "Trao đổi một học kỳ khác trại hè 4-6 tuần thế nào, học phí các chương trình hè 2026 và chi phí thật khi đi học hè ngắn hạn tại Hàn Quốc ra sao.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        paragraphs: [
          "**Trao đổi** là chương trình một hoặc hai học kỳ do trường của bạn giới thiệu sang trường đối tác. Bạn thường vẫn đóng học phí ở trường mình, học bằng ngôn ngữ của trường host và chuyển tín chỉ về. Trại hè là khóa 4 đến 6 tuần tự nộp, tự trả tiền, không cần trường giới thiệu.",
          "Vì vậy trao đổi rẻ hơn nhưng khó hơn: chỉ suất hạn chế, cần GPA và đôi khi cần TOPIK. Trại hè đắt hơn nhưng mở cho gần như mọi sinh viên đại học, kể cả người chỉ muốn một mùa hè có tín chỉ và trải nghiệm."
        ],
        heading: "Du học hè khác trao đổi sinh viên ở điểm nào?"
      },
      {
        paragraphs: [
          "Ba chương trình dưới đây dạy bằng tiếng Anh, có tín chỉ và nhận sinh viên từ trường ngoài Hàn Quốc. Học phí là mức công bố cho một khóa ba tín chỉ, chưa gồm phí nộp hồ sơ."
        ],
        heading: "Có chương trình hè nào đáng xét năm 2026?",
        table: {
          head: [
            "Chương trình",
            "Thời gian 2026",
            "Học phí một khóa",
            "Ghi chú"
          ],
          rows: [
            [
              "Yonsei International Summer School",
              "29/6 - 22/7 hoặc 5/8",
              "2.020.000 KRW",
              "Hơn 100 môn, mỗi môn 3 tín chỉ"
            ],
            [
              "Korea University ISC",
              "27/6 - 24/7 hoặc 6/8",
              "1.790.000 KRW",
              "48 giờ học, tối đa 3 môn"
            ],
            [
              "SNU International Summer Program",
              "22/6 - 25/7",
              "1.200.000 KRW cho 2 tín chỉ",
              "Hơn 70 môn, 5 tuần"
            ]
          ]
        }
      },
      {
        paragraphs: [
          "Ngoài học phí, bạn trả **phí nộp hồ sơ** 100.000 KRW ở Yonsei và Korea, 200.000 KRW ở SNU. Nhà ở trong khuôn viên Yonsei cho bốn tuần là 728.000 đến 1.120.000 KRW tùy loại phòng. Cộng vé máy bay, ăn uống và đi lại, một mùa hè bốn tuần thường rơi vào khoảng 4 đến 6 triệu KRW.",
          "Đắt hay rẻ phụ thuộc vào việc bạn có chuyển được tín chỉ hay không. Nếu trường mẹ công nhận, ba tín chỉ hè có thể thay một môn trong học kỳ, và như vậy chi phí hợp lý hơn nhiều so với một khóa học không tính điểm."
        ],
        heading: "Chi phí thật của một mùa hè là bao nhiêu?"
      },
      {
        paragraphs: [
          "Yonsei yêu cầu bạn đang là sinh viên hoặc đã được nhận vào một trường đại học ngoài Hàn Quốc, GPA tối thiểu 2.0 trên 4.0, sinh viên cao học cũng được nhận. Korea University mở đơn từ 19/1 đến 15/5/2026. Yonsei có hạn sớm 12/3 và hạn thường 7/5/2026, nộp sớm được giảm học phí.",
          "Nếu đi theo diện trao đổi, bạn nộp qua phòng quan hệ quốc tế của trường mình, không nộp trực tiếp. Hỏi trước về danh sách trường đối tác, số suất và điều kiện công nhận tín chỉ, vì ba thứ này quyết định chuyến đi có giá trị hay không."
        ],
        heading: "Điều kiện và cách nộp thế nào?"
      },
      {
        paragraphs: [
          "Sinh viên trao đổi thường nhận visa D-2 do trường host bảo lãnh. Người đi trại hè ngắn hạn có thể cần **visa D-2-8** cho khóa học dưới 90 ngày, tùy quốc tịch và thỏa thuận miễn visa. Công dân Việt Nam cần visa trước khi bay, không dùng K-ETA.",
          "Ba việc dễ quên: xác nhận chuyển tín chỉ bằng văn bản trước khi nộp, mua bảo hiểm y tế đủ thời gian lưu trú, và kiểm tra ngày nhận phòng vì ký túc xá thường mở trước ngày khai giảng một hôm. Đặt vé sát ngày nhận phòng để không phải trả thêm đêm khách sạn."
        ],
        heading: "Visa và những thứ dễ quên"
      }
    ],
    faq: [
      {
        q: "Đi hè có được chuyển tín chỉ không?",
        a: "Được, nếu trường bạn có thỏa thuận công nhận hoặc bạn xin duyệt trước bằng syllabus. Mỗi trường giới hạn số tín chỉ được chuyển và yêu cầu điểm tối thiểu, thường là C. Không duyệt trước thì rất khó xin lại."
      },
      {
        q: "Không có học bổng thì có nên đi không?",
        a: "Nên đi nếu bạn chuyển được tín chỉ và chọn được môn bổ ích cho ngành. Nếu chỉ để có ảnh đẹp thì chi phí không xứng. Một số chương trình có giảm giá nộp sớm hoặc ưu đãi cho trường đối tác, nên hỏi trước."
      },
      {
        q: "Du học hè cho học sinh cấp 3 khác gì?",
        a: "Chương trình cho học sinh phổ thông thường là trại hè tiếng Hàn hoặc văn hóa 2 đến 4 tuần, không có tín chỉ đại học và đi theo đoàn. Mục tiêu là trải nghiệm, nên đừng so học phí với trại hè đại học."
      }
    ],
    sources: [
      {
        title: "Yonsei International Summer School 2026 - Đại học Quốc gia Singapore",
        url: "https://nus.edu.sg/gro/docs/default-source/prog/isp/kr/swp_yonsei_summer.pdf"
      },
      {
        title: "Korea University International Summer Campus 2026 - Đại học Quốc gia Đài Loan",
        url: "https://studyabroad.ntu.edu.tw/wp-content/uploads/2026/03/Korea-Univ.-2026-International-Summer-Campus_General-Information.pdf"
      },
      {
        title: "SNU International Summer Program 2026 - IIT Madras",
        url: "https://ge.iitm.ac.in/programs/student-outbound/summer-winter-programs/opportunities/2026-snu-international-summer-program"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "nganh-ngoai-ngu-han-quoc",
    category: "du-hoc",
    title: "Học ngành tiếng Hàn ở Hàn Quốc: trường nào, học gì, ra làm gì?",
    description: "Các ngành tiếng Hàn, ngôn ngữ học và biên phiên dịch tại Hàn Quốc: trường mạnh, học phí 2026, điều kiện TOPIK cụ thể và việc làm sau tốt nghiệp.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        paragraphs: [
          "Trung tâm dạy bạn nghe nói đọc viết để giao tiếp. Ngành đại học dạy **ngôn ngữ như một đối tượng nghiên cứu**: ngữ pháp lịch sử, ngữ âm, văn học, phương pháp dạy tiếng Hàn cho người nước ngoài. Bạn sẽ đọc bài báo học thuật tiếng Hàn và viết tiểu luận bằng tiếng Hàn.",
          "Vì vậy đầu vào cao hơn hẳn. Hầu hết trường yêu cầu TOPIK 3 trở lên, trường top yêu cầu 4 đến 5, và bạn phải cạnh tranh với sinh viên Hàn Quốc trong các môn chuyên ngành. Đổi lại, bằng này có giá trị khi bạn muốn dạy, dịch hoặc làm việc bằng tiếng Hàn ở mức chuyên môn."
        ],
        heading: "Học ngành tiếng Hàn khác gì học tiếng Hàn ở trung tâm?"
      },
      {
        paragraphs: [
          "Có năm hướng chính, khác nhau ở mục tiêu nghề nghiệp chứ không chỉ ở tên gọi."
        ],
        heading: "Những ngành nào liên quan đến tiếng Hàn?",
        items: [
          "- 국어국문학: ngôn ngữ và văn học Hàn Quốc, nặng về văn học và ngữ pháp lịch sử.",
          "- 국어교육: đào tạo giáo viên dạy tiếng Hàn cho học sinh Hàn, ra trường có chứng chỉ sư phạm.",
          "- 한국어교육: dạy tiếng Hàn cho người nước ngoài, thường nằm trong khoa riêng cho du học sinh.",
          "- 언어학 hoặc ngôn ngữ và nhận thức: nghiên cứu cấu trúc ngôn ngữ, dễ ghép với AI và xử lý ngôn ngữ tự nhiên.",
          "- 통번역: biên dịch và phiên dịch, thường là ngành cao học hoặc chương trình riêng ở trường ngoại ngữ."
        ]
      },
      {
        paragraphs: [
          "Bốn nhóm trường dưới đây đại diện cho bốn hướng khác nhau. Học phí là mức công bố cho năm 2026, một học kỳ, và có thể thay đổi theo ngành."
        ],
        heading: "Trường nào nên chọn?",
        table: {
          head: [
            "Trường",
            "Ngành tiêu biểu",
            "Học phí một học kỳ",
            "Ghi chú"
          ],
          rows: [
            [
              "Đại học Quốc gia Seoul",
              "국어국문학, 국어교육",
              "Trung bình 6.034.163 KRW/năm",
              "Học phí thấp, cạnh tranh cao"
            ],
            [
              "Yonsei",
              "국어국문학",
              "4.770.000 KRW kỳ đầu",
              "Kỳ sau 4.556.000 KRW"
            ],
            [
              "Korea University",
              "국어국문학, 한국어교육",
              "Theo bảng phí của trường",
              "Học bổng theo TOPIK"
            ],
            [
              "Hankuk University of Foreign Studies",
              "KFL: dạy và biên phiên dịch tiếng Hàn",
              "Theo bảng phí của trường",
              "Khoa KFL chỉ nhận du học sinh"
            ]
          ]
        }
      },
      {
        paragraphs: [
          "Nhóm nhân văn rẻ hơn kỹ thuật. Tại Yonsei, ngành ngôn ngữ và văn học Hàn Quốc thuộc khối nhân văn: **4.770.000 KRW** cho học kỳ đầu và 4.556.000 KRW các học kỳ sau. SNU có học phí trung bình 6.034.163 KRW cho cả năm, thuộc nhóm thấp nhất trong các trường top.",
          "Học bổng đầu vào thường gắn với TOPIK. HUFS tặng toàn bộ học phí một học kỳ cho người có **TOPIK 6** và nửa học phí cho TOPIK 5. Sinh viên đang học có học bổng GPA từ 700.000 đến 1.000.000 KRW nếu đủ 12 tín chỉ và GPA 3.5 trở lên."
        ],
        heading: "Học phí và học bổng thế nào?"
      },
      {
        paragraphs: [
          "Đường phổ biến nhất là dạy tiếng Hàn ở Việt Nam, làm biên phiên dịch, xử lý nội dung và bản địa hóa cho công ty Hàn, hoặc làm nhân sự, thư ký, điều phối dự án cần tiếng Hàn. Một số học lên cao học để dạy đại học hoặc làm nghiên cứu.",
          "Cảnh báo thực tế: bằng ngôn ngữ một mình ngày càng yếu thế. Người Hàn gốc, người Việt lớn lên ở Hàn và sinh viên có thêm kỹ năng khác cạnh tranh trực tiếp. Nếu chọn ngành này, hãy ghép với một ngành hai như kinh doanh, luật, du lịch hoặc công nghệ, và lấy TOPIK 6 trước khi tốt nghiệp."
        ],
        heading: "Ra trường làm gì?"
      }
    ],
    faq: [
      {
        q: "Không có TOPIK 5 hoặc 6 thì có học được không?",
        a: "Được, nếu bạn vào được ngành và theo kịp. Nhiều trường nhận TOPIK 3 kèm điều kiện học tiếng bổ sung trong năm đầu. Nhưng thiếu tiếng Hàn sẽ khó qua các môn văn học, nên hãy học lên 4 trước."
      },
      {
        q: "Ngành 한국어교육 và 국어교육 khác nhau thế nào?",
        a: "한국어교육 dạy tiếng Hàn cho người nước ngoài, phù hợp nếu bạn muốn làm giáo viên ở Việt Nam. 국어교육 đào tạo giáo viên ngữ văn cho trường Hàn Quốc, đòi tiếng Hàn gần bản ngữ và rất ít suất cho du học sinh."
      },
      {
        q: "Học ngành này có dễ xin việc ở Hàn không?",
        a: "Không dễ. Dạy tiếng Hàn cho người Hàn gần như không mở cho người nước ngoài, còn việc văn phòng cần tiếng Hàn thường ưu tiên người bản ngữ. Cơ hội thật nằm ở biên phiên dịch, bản địa hóa và thương mại với Việt Nam."
      }
    ],
    sources: [
      {
        title: "Hướng dẫn tuyển sinh quốc tế 2026 - Đại học Ngoại ngữ Hankuk",
        url: "https://international.hufs.ac.kr/sites/international/contents/files/2026fall/HUFS_2026_Fall_Admission_guide(ENG)_update_ver.pdf"
      },
      {
        title: "Học phí đại học cho du học sinh 2026 - Đại học Yonsei",
        url: "https://www.yonsei.ac.kr/sites/en_sc/down/2026_fee1.pdf"
      },
      {
        title: "Học phí và đăng ký học kỳ - Đại học Quốc gia Seoul",
        url: "https://en.snu.ac.kr/academics/resources/registration"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "nganh-cntt-han-quoc",
    category: "du-hoc",
    title: "Học CNTT ở Hàn Quốc: trường mạnh, học phí và cơ hội việc làm",
    description: "Học khoa học máy tính tại Hàn Quốc: trường nào mạnh, học phí 2026, yêu cầu tiếng Hàn hay tiếng Anh và cơ hội việc làm sau tốt nghiệp ra sao.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        paragraphs: [
          "Đáng nếu bạn muốn học trong một nền công nghiệp **bán dẫn, AI và game** lớn, có thực tập tại công ty thật và ở lại làm việc. Không đáng nếu bạn chỉ muốn bằng nhanh, rẻ: phần lớn chương trình đại học dạy bằng tiếng Hàn và học phí tư thục ngang một năm học ở nhiều nước châu Á."
        ],
        heading: "Học CNTT ở Hàn Quốc có đáng không?"
      },
      {
        paragraphs: [
          "Bốn nhóm dưới đây khác nhau về học phí và ngôn ngữ giảng dạy. Học phí là mức công bố 2026 cho một học kỳ, ngành máy tính."
        ],
        heading: "Trường nào mạnh về CNTT?",
        table: {
          head: [
            "Trường",
            "Thế mạnh",
            "Học phí một học kỳ",
            "Ngôn ngữ"
          ],
          rows: [
            [
              "SNU",
              "Khoa học máy tính, AI, hệ thống",
              "Trung bình 6.034.163 KRW/năm",
              "Chủ yếu tiếng Hàn"
            ],
            [
              "KAIST",
              "Nghiên cứu, robot, bán dẫn",
              "Có gói học bổng riêng",
              "Nhiều môn tiếng Anh"
            ],
            [
              "Yonsei",
              "School of Computing, AI",
              "6.218.000 KRW kỳ đầu",
              "Tiếng Hàn, một số môn Anh"
            ],
            [
              "POSTECH, UNIST",
              "Kỹ thuật, vật liệu, AI",
              "Có gói học bổng riêng",
              "Nhiều môn tiếng Anh"
            ]
          ]
        }
      },
      {
        paragraphs: [
          "Tại Yonsei, School of Computing thu 6.218.000 KRW cho học kỳ đầu và 6.004.000 KRW các học kỳ sau, tính theo bảng phí du học sinh 2026. SNU, trường công, có học phí trung bình 6.034.163 KRW cho cả năm học, thấp hơn nhiều so với mặt bằng tư thục.",
          "Ở quy mô toàn quốc, học phí trung bình năm 2026 là **7,27 triệu KRW** một năm; tư thục 8,23 triệu, công lập 4,25 triệu. Ngành kỹ thuật trung bình 7,67 triệu KRW một năm, cao hơn nhân văn và khoa học tự nhiên nhưng thấp hơn y khoa. Đây là số cho sinh viên nói chung, du học sinh thường đóng cao hơn một chút."
        ],
        heading: "Học phí cụ thể là bao nhiêu?"
      },
      {
        paragraphs: [
          "Đa số chương trình đại học dạy bằng tiếng Hàn, kể cả ở trường top. Các viện khoa học công nghệ như KAIST, POSTECH, UNIST có tỷ lệ môn tiếng Anh cao hơn, nhưng đời sống và thực tập vẫn cần tiếng Hàn. Muốn học thẳng bằng tiếng Anh ở trường lớn, bạn thường phải vào chương trình quốc tế riêng, học phí cao hơn.",
          "Mức tiếng Hàn thực tế để theo kịp năm ba là **TOPIK 4**, tốt nhất là 5. Nếu chỉ có 3, bạn sẽ vật lộn với bài giảng và nhóm làm việc, dù điểm đầu vào vẫn đủ. Nhiều trường cho học tiếng Hàn một năm trước khi vào chuyên ngành, hãy tính thêm thời gian và tiền cho năm đó."
        ],
        heading: "Học bằng tiếng Anh hay tiếng Hàn?"
      },
      {
        paragraphs: [
          "Hàn Quốc có Samsung, SK hynix, Naver, Kakao, LG và một lớp startup khá dày. Sinh viên CNTT thường đi thực tập từ năm ba, và nhiều người nhận việc trước khi tốt nghiệp. Vị trí kỹ thuật cho người nước ngoài dùng visa lao động chuyên môn E-7, sau khi đã có bằng và hợp đồng.",
          "Rào cản lớn nhất không phải kỹ thuật mà là tiếng Hàn và văn hóa công sở. Phỏng vấn, họp nhóm và tài liệu nội bộ đều bằng tiếng Hàn ở phần lớn công ty. Ai có portfolio dự án thật, thực tập ở công ty Hàn và TOPIK 5 trở lên sẽ có lợi thế rõ rệt so với người chỉ có điểm cao."
        ],
        heading: "Cơ hội việc làm sau tốt nghiệp thế nào?"
      }
    ],
    faq: [
      {
        q: "Học CNTT ở Hàn bằng tiếng Anh có được không?",
        a: "Có, nhưng lựa chọn hẹp hơn và học phí thường cao hơn. Các chương trình quốc tế ở trường lớn và nhiều khoa ở KAIST, POSTECH, UNIST dạy tiếng Anh. Tuy vậy thực tập và tuyển dụng vẫn cần tiếng Hàn."
      },
      {
        q: "Chi phí bốn năm khoảng bao nhiêu?",
        a: "Trường công như SNU khoảng 6 triệu KRW một năm, bốn năm khoảng 24 triệu. Trường tư như Yonsei khoảng 12 triệu một năm, bốn năm khoảng 48 triệu. Cộng nhà ở, ăn uống và bảo hiểm, chi phí thực tế thường gấp rưỡi học phí."
      },
      {
        q: "Có cần bằng CNTT mới xin được việc ở Hàn không?",
        a: "Không bắt buộc nhưng rất có lợi. Người có bằng ngành khác vẫn vào được nếu có portfolio và kinh nghiệm, nhất là ở startup. Tuy nhiên visa E-7 xét bằng cấp với mô tả công việc, nên bằng đúng ngành giúp hồ sơ trơn hơn."
      }
    ],
    sources: [
      {
        title: "Học phí đại học cho du học sinh 2026 - Đại học Yonsei",
        url: "https://www.yonsei.ac.kr/sites/en_sc/down/2026_fee1.pdf"
      },
      {
        title: "Học phí và đăng ký học kỳ - Đại học Quốc gia Seoul",
        url: "https://en.snu.ac.kr/academics/resources/registration"
      },
      {
        title: "Học phí đại học Hàn Quốc 2026: phân tích - Korea JoongAng Daily",
        url: "https://www.koreajoongangdaily.com/korea/at-korean-universities-higher-tuition-doesnt-always-translate-to-higher-spending-on-students/12917383"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "gks-u-ho-so-chi-tiet",
    category: "hoc-bong",
    title: "Hồ sơ GKS-U 2027: từng mục, thư giới thiệu và lịch nộp",
    description: "Hồ sơ GKS-U 2027 gồm những gì, viết personal statement và study plan bao nhiêu ký tự, thư giới thiệu do ai ký và các mốc nộp cần nhớ chính xác.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        paragraphs: [
          "Hồ sơ gồm bốn phần: đơn trực tuyến, hai bài viết, một thư giới thiệu và bộ giấy tờ chứng minh. Tất cả nộp qua hệ thống của studyinkorea trong khung thời gian công bố, sau đó in ra, ký và nộp bản giấy cho cơ quan đã giới thiệu bạn."
        ],
        heading: "Hồ sơ GKS-U gồm những mục nào?",
        table: {
          head: [
            "Mục",
            "Nội dung",
            "Ai làm"
          ],
          rows: [
            [
              "Form 1 - đơn đăng ký",
              "Thông tin cá nhân, trường, ngành, chọn tối đa 3 trường",
              "Bạn điền online"
            ],
            [
              "Personal statement",
              "Vì sao bạn chọn Hàn Quốc và ngành này",
              "Bạn viết"
            ],
            [
              "Study plan",
              "Kế hoạch học, môn sẽ học, mục tiêu nghề",
              "Bạn viết"
            ],
            [
              "Thư giới thiệu",
              "Một lá, người ký nêu quan hệ và nhận xét",
              "Giáo viên hoặc hiệu trưởng"
            ],
            [
              "Giấy tờ chứng minh",
              "Quốc tịch, quan hệ gia đình, bằng và bảng điểm đã apostille",
              "Cơ quan cấp, bạn xin"
            ],
            [
              "Khám sức khỏe tự khai",
              "15 câu hỏi, khai trung thực",
              "Bạn khai"
            ]
          ]
        }
      },
      {
        paragraphs: [
          "Hướng dẫn chính thức giới hạn **3.000 ký tự tiếng Hàn hoặc 5.000 ký tự tiếng Anh**, tính cả dấu cách, cho mỗi bài. Đây là giới hạn cứng trên hệ thống, không xin ngoại lệ được. Bạn chọn viết bằng tiếng Hàn hay tiếng Anh, không nộp cả hai.",
          "Personal statement trả lời bạn là ai và vì sao bạn muốn học: hoàn cảnh, nền tảng học tập, lý do chọn Hàn Quốc, lý do chọn ngành. Study plan trả lời bạn sẽ học gì: tên trường, ngành, môn muốn học, kế hoạch học tiếng Hàn, dự định sau tốt nghiệp. Đừng viết hai bài giống nhau, hội đồng đọc liền nhau và sẽ thấy ngay."
        ],
        heading: "Viết personal statement và study plan bao nhiêu ký tự?"
      },
      {
        paragraphs: [
          "Ứng viên diện thông thường được chọn **tối đa ba trường**, trong đó ít nhất một trường **Type B**. Diện R-GKS chỉ được chọn hai trường Type B. Nếu bạn ghi một trường Type A vào ô dành cho Type B, hồ sơ bị loại ngay từ vòng xét, không phải chờ đến phỏng vấn.",
          "Danh sách trường và ngành hợp lệ nằm trong file University Information trên trang thông báo của studyinkorea; không phải mọi khoa đều nhận. Chọn theo thứ tự thật lòng: trường mơ ước trước, trường chắc chắn sau."
        ],
        heading: "Chọn trường và ngành ra sao?"
      },
      {
        paragraphs: [
          "Chu kỳ 2027 đã đóng. Các mốc dưới đây là lịch thực tế của đại sứ quán Hàn Quốc tại Philippines; đại sứ quán ở Việt Nam thường dùng cùng khung, có thể lệch vài ngày."
        ],
        heading: "Lịch nộp GKS-U 2027 ra sao?",
        table: {
          head: [
            "Mốc",
            "Ngày"
          ],
          rows: [
            [
              "Công bố hướng dẫn",
              "9/9/2026"
            ],
            [
              "Nộp online",
              "15/9 - 30/9/2026, 18:00 KST"
            ],
            [
              "Kết quả vòng hồ sơ",
              "8/10/2026"
            ],
            [
              "Phỏng vấn",
              "15/10/2026"
            ],
            [
              "Công bố trúng tuyển",
              "16/10/2026"
            ],
            [
              "Nộp bản gốc",
              "20/10/2026"
            ]
          ]
        }
      },
      {
        paragraphs: [
          "Phần lớn hồ sơ bị loại không phải vì học lực mà vì lỗi giấy tờ. Sáu lỗi dưới đây lặp lại mỗi mùa."
        ],
        heading: "Lỗi hồ sơ nào hay bị loại nhất?",
        items: [
          "- Thiếu apostille hoặc hợp pháp hóa lãnh sự trên bằng và bảng điểm; giấy photo không thay thế được.",
          "- Tên trên đơn khác hộ chiếu, kể cả thứ tự họ tên hoặc dấu.",
          "- Khai GPA sai thang điểm; hệ thống chỉ nhận 4.0, 4.3, 4.5, 5.0 hoặc thang 100.",
          "- Tạo nhiều tài khoản để nộp lại; hệ thống chỉ công nhận một tài khoản và có thể loại toàn bộ.",
          "- Nộp sát hạn 18:00 KST, khi hệ thống quá tải và không thể sửa."
        ]
      }
    ],
    faq: [
      {
        q: "GKS-U 2027 còn nộp được không?",
        a: "Không, cửa nộp đóng ngày 30/9/2026. Chu kỳ tiếp theo dự kiến công bố tháng 9/2027 cho năm học 2028, cấu trúc thường giữ nguyên. Trong lúc chờ, hãy chuẩn bị TOPIK, bằng và bảng điểm apostille, đừng chờ thông báo rồi mới làm."
      },
      {
        q: "Có bắt buộc phải có TOPIK không?",
        a: "Không bắt buộc, nhưng có chứng chỉ là lợi thế. Hồ sơ được chấm theo học lực, bài luận, thư giới thiệu và kế hoạch học. Người chưa có TOPIK vẫn nộp được và sẽ học một năm tiếng Hàn nếu trúng tuyển."
      },
      {
        q: "Thư giới thiệu nộp bản gốc hay bản scan?",
        a: "Vòng đầu nộp bản scan do người viết ký, tải lên hệ thống cùng hồ sơ. Bản gốc chỉ cần khi bạn qua vòng hồ sơ và được yêu cầu nộp giấy tờ. Giữ phong bì có chữ ký giáp lai của người viết."
      }
    ],
    sources: [
      {
        title: "Thông báo GKS-U 2027 - Study in Korea",
        url: "https://www.studyinkorea.go.kr/en/plan/gksNoticeRead.do?bbsId=BBSMSTR_000000000461&nttId=4522"
      },
      {
        title: "Hướng dẫn nộp đơn GKS trực tuyến - Study in Korea",
        url: "https://www.studyinkorea.go.kr/public/v3/download/gks_undergraduate_user_guide.pdf"
      },
      {
        title: "Thông báo GKS-U 2027 của Đại sứ quán Hàn Quốc tại Philippines",
        url: "https://www.mofa.go.kr/ph-en/brd/m_3272/view.do?seq=761105"
      },
      {
        title: "Chương trình GKS và hạn mức - Study in Korea",
        url: "https://www.studyinkorea.go.kr/en/plan/scholarship.do"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "gks-g-ho-so-chi-tiet",
    category: "hoc-bong",
    title: "Hồ sơ GKS-G: đề cương nghiên cứu và phỏng vấn đại sứ quán",
    description: "Hồ sơ GKS-G gồm những form nào, khi nào cần đề cương nghiên cứu, một thư giới thiệu và buổi phỏng vấn đại sứ quán diễn ra cụ thể như thế nào.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        paragraphs: [
          "Bộ hồ sơ có mười form đánh số, nhưng chỉ bốn form do bạn viết là quan trọng nhất: đơn, personal statement, study plan và thư giới thiệu. Phần còn lại là giấy tờ chứng minh, phải có apostille hoặc hợp pháp hóa lãnh sự."
        ],
        heading: "Hồ sơ GKS-G gồm những form nào?",
        table: {
          head: [
            "Form",
            "Nội dung",
            "Bắt buộc với"
          ],
          rows: [
            [
              "Form 1",
              "Đơn đăng ký, chọn trường và ngành",
              "Tất cả"
            ],
            [
              "Form 2",
              "Personal statement",
              "Tất cả"
            ],
            [
              "Form 3",
              "Study plan",
              "Thạc sĩ và tiến sĩ"
            ],
            [
              "Form 4",
              "Research proposal",
              "Chỉ research program"
            ],
            [
              "Form 5",
              "Một thư giới thiệu",
              "Tất cả"
            ],
            [
              "Form 9",
              "Khám sức khỏe tự khai",
              "Tất cả"
            ]
          ]
        }
      },
      {
        paragraphs: [
          "Không, trừ khi bạn nộp **research program** kéo dài 6 tháng hoặc 1 năm. Ứng viên thạc sĩ và tiến sĩ chỉ nộp study plan. Nhiều người nhầm chỗ này và viết một đề cương dài không ai chấm, trong khi study plan lại sơ sài.",
          "Đề cương nên có sáu phần: câu hỏi nghiên cứu, khoảng trống trong tài liệu, phương pháp và dữ liệu, tiến độ theo tháng, kết quả mong đợi, và lý do chọn trường, giáo sư hướng dẫn. Nêu tên ít nhất một bài báo của giáo sư đó và giải thích bạn sẽ nối tiếp công trình ấy thế nào."
        ],
        heading: "Đề cương nghiên cứu có bắt buộc không?"
      },
      {
        paragraphs: [
          "GKS-G yêu cầu đúng **một lá**, theo mẫu **Form 5**. Người giới thiệu phải khai thông tin của mình trên hệ thống trực tuyến, sau đó thư có chữ ký hoặc dấu được scan và tải lên. Bản gốc chỉ nộp khi bạn qua vòng hồ sơ.",
          "Nếu nộp qua university track, nhiều trường yêu cầu phong bì dán kín, ký giáp lai qua nắp và gửi kèm hồ sơ giấy. Đừng để người viết đưa bạn bản mở rồi tự dán lại, vì chữ ký giáp lai sẽ không khớp và hồ sơ bị coi là không hợp lệ."
        ],
        heading: "Thư giới thiệu nộp thế nào?"
      },
      {
        paragraphs: [
          "Chỉ ứng viên qua vòng hồ sơ mới được mời phỏng vấn, thường 10 đến 20 phút, trực tiếp tại đại sứ quán, một số nơi cho phép online nếu có lý do. Hội đồng hỏi vì sao chọn Hàn Quốc, vì sao chọn trường và ngành, kế hoạch học, và bạn sẽ làm gì sau khi về nước.",
          "Chuẩn bị bằng tiếng Hàn hoặc tiếng Anh, tùy hội đồng. Câu trả lời tốt nêu số liệu cụ thể: tên giáo sư, tên lab, môn học, kế hoạch nghiên cứu. Mang theo bản gốc bằng, bảng điểm và hộ chiếu, vì một số đại sứ quán kiểm tra giấy tờ ngay tại buổi phỏng vấn."
        ],
        heading: "Phỏng vấn đại sứ quán diễn ra thế nào?"
      },
      {
        paragraphs: [
          "Chu kỳ 2026 mở từ 12 đến 25/2, theo giờ Hàn Quốc. Hướng dẫn 2027 dự kiến công bố vào tháng 2/2027, sát ngày nộp, nên mọi thứ phải chuẩn bị từ trước."
        ],
        heading: "Lịch nộp và mốc cần nhớ",
        table: {
          head: [
            "Mốc",
            "Thời gian 2026"
          ],
          rows: [
            [
              "Nộp online",
              "12/2 - 25/2, 18:00 KST"
            ],
            [
              "Kết quả vòng đại sứ quán",
              "Trước 16/3"
            ],
            [
              "Hồ sơ tới NIIED",
              "Trước 1/4"
            ],
            [
              "Kết quả vòng NIIED",
              "Đầu tháng 5"
            ],
            [
              "Kết quả vòng trường",
              "Trước 5/6"
            ],
            [
              "Kết quả cuối",
              "Trước 30/6"
            ]
          ]
        }
      }
    ],
    faq: [
      {
        q: "Có được nộp cả diện đại sứ quán và diện trường không?",
        a: "Không. Mỗi người chỉ chọn một diện, nộp trùng bị loại ở mọi vòng. Nếu trượt diện đại sứ quán, bạn có thể nộp diện trường trong cùng năm vì lịch diện trường xếp muộn hơn để cho phép điều này. Kiểm tra ngày của từng trường."
      },
      {
        q: "GPA 2.5 trên 4.0 có đủ điều kiện không?",
        a: "Không đủ theo ngưỡng công bố. GKS-G yêu cầu CGPA từ 2.64/4.0, 2.80/4.3, 2.91/4.5, 3.23/5.0, hoặc điểm 80/100, hoặc top 20% lớp. Bảng điểm dùng thang khác phải có bản quy đổi do trường xác nhận, hãy xin trước khi nộp."
      },
      {
        q: "Học bổng GKS-G trả bao nhiêu mỗi tháng?",
        a: "Theo hướng dẫn 2026, trợ cấp công bố theo năm: 14,4 triệu KRW cho năm học tiếng Hàn, 16,56 triệu KRW cho năm chuyên ngành, tức khoảng 1,2 và 1,38 triệu mỗi tháng. Thêm vé máy bay, học phí tối đa 5 triệu KRW mỗi học kỳ."
      }
    ],
    sources: [
      {
        title: "Hướng dẫn GKS-G 2026 - NIIED",
        url: "https://www.esteri.it/wp-content/uploads/2026/02/2026-GKS-G-Application-Guidelines-English.pdf"
      },
      {
        title: "Thông báo GKS-G 2026 của Đại sứ quán Hàn Quốc tại Campuchia",
        url: "https://www.mofa.go.kr/kh-en/brd/m_25856/view.do?seq=78"
      },
      {
        title: "Thông báo GKS-G 2026 - Study in Korea",
        url: "https://www.studyinkorea.go.kr/ko/plan/gksNoticeRead.do?bbsId=BBSMSTR_000000000461&nttId=4420"
      },
      {
        title: "Chương trình và hạn mức GKS - Study in Korea",
        url: "https://www.studyinkorea.go.kr/en/plan/scholarship.do"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "viet-bai-luan-gks",
    category: "hoc-bong",
    title: "Personal statement và study plan GKS: bố cục và lỗi hay gặp",
    description: "Bố cục từng đoạn cho personal statement và study plan của GKS, giới hạn ký tự, những lỗi khiến bài bị loại và quy trình viết trong hai tuần.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        paragraphs: [
          "Personal statement kể bạn là ai và vì sao bạn xứng đáng: hoàn cảnh, nền tảng, động lực, khó khăn đã vượt. Study plan nói bạn sẽ làm gì trong 2 đến 4 năm tới: học môn nào, nghiên cứu gì, ra trường làm gì. Một bài là quá khứ dẫn tới hiện tại, bài kia là hiện tại dẫn tới tương lai.",
          "Hội đồng đọc hai bài liền nhau, nên chi tiết trùng lặp là lãng phí đất. Nếu personal statement đã kể chuyện bạn tự học lập trình, **study plan** chỉ cần nói bạn sẽ học tiếp môn nào."
        ],
        heading: "Personal statement và study plan khác nhau ở đâu?"
      },
      {
        paragraphs: [
          "Năm đoạn dưới đây là bộ xương, bạn thay nội dung chứ đừng đổi thứ tự."
        ],
        heading: "Bố cục personal statement nên thế nào?",
        items: [
          "- Đoạn 1: một tình huống cụ thể đưa bạn đến ngành này, không mở bằng câu về thế giới hiện đại.",
          "- Đoạn 2: nền tảng học tập và việc làm, nêu thành tích có số liệu hoặc sản phẩm cụ thể.",
          "- Đoạn 3: vì sao Hàn Quốc, vì sao ngành này, gắn với một vấn đề bạn đã quan sát được.",
          "- Đoạn 4: khó khăn và cách bạn xử lý, cho thấy bạn chịu được áp lực học ở nước ngoài."
        ]
      },
      {
        paragraphs: [
          "Study plan có sáu phần, viết theo đúng thứ tự này thì người đọc không phải đoán."
        ],
        heading: "Bố cục study plan nên thế nào?",
        items: [
          "- Mục tiêu nghề nghiệp trong 5 năm, một câu, không chung chung kiểu trở thành chuyên gia giỏi.",
          "- Lý do chọn trường và ngành: tên khoa, tên môn, tên giáo sư hoặc lab bạn muốn vào.",
          "- Kế hoạch học tiếng Hàn: mục tiêu TOPIK theo từng năm và cách bạn sẽ đạt.",
          "- Kế hoạch học thuật: môn bắt buộc, môn tự chọn, thực tập hoặc dự án.",
          "- Kế hoạch nghiên cứu hoặc đồ án tốt nghiệp, nếu chương trình yêu cầu."
        ]
      },
      {
        paragraphs: [
          "Với GKS-U, mỗi bài tối đa **3.000 ký tự tiếng Hàn hoặc 5.000 ký tự tiếng Anh**, tính cả dấu cách. Với GKS-G, giới hạn nằm trong form và hướng dẫn từng năm, thường tính theo trang, nên đọc kỹ form trước khi viết chứ đừng viết xong mới đếm.",
          "Không đổi font, không thêm ảnh, không chèn bảng vào bài luận. Nộp đúng định dạng hệ thống yêu cầu, đặt tên file theo hướng dẫn và giữ một bản PDF để đối chiếu khi hệ thống cắt chữ. Dấu cách và xuống dòng cũng bị tính."
        ],
        heading: "Giới hạn ký tự và định dạng ra sao?"
      },
      {
        paragraphs: [
          "Lỗi nặng nhất là copy bài mẫu; hội đồng đọc hàng trăm bài mỗi mùa và nhận ra giọng văn mẫu ngay. Lỗi thứ hai là kể lâu về tuổi thơ mà không nói gì về ngành. Lỗi thứ ba là nêu tên trường mà không nêu môn hay giáo sư cụ thể.",
          "Quy trình **hai tuần**: ba ngày lập dàn ý và thu thập số liệu, bốn ngày viết bản nháp, ba ngày nhờ một người không biết bạn đọc và chỉ chỗ không hiểu, hai ngày sửa, hai ngày đếm ký tự và kiểm tra định dạng. Đừng nhờ quá nhiều người, bài sẽ thành ghép nhiều giọng và mất cá tính."
        ],
        heading: "Lỗi thường gặp và cách viết trong hai tuần"
      }
    ],
    faq: [
      {
        q: "Có nên nhờ người bản xứ sửa bài không?",
        a: "Nên nhờ sửa ngữ pháp, đừng nhờ viết lại. Người sửa giỏi giữ giọng của bạn và chỉ chỗ tối nghĩa. Nếu bài sau khi sửa nghe như văn của người khác, hội đồng sẽ thấy lệch với thư giới thiệu và bảng điểm."
      },
      {
        q: "Dùng AI viết bài luận có bị phát hiện không?",
        a: "Không có gì đảm bảo, và rủi ro không đáng. Hội đồng đọc nhiều bài cùng mùa nên nhận ra cấu trúc giống nhau, còn phỏng vấn sẽ hỏi đúng những gì bạn viết. Dùng AI gợi ý dàn ý thì hợp lý hơn để nó viết cả bài."
      },
      {
        q: "Có cần dịch bài sang tiếng Hàn không?",
        a: "Không bắt buộc. Bạn chọn một ngôn ngữ và nộp đúng ngôn ngữ đó, bản dịch không được cộng điểm. Nếu tiếng Hàn chưa chắc, viết tiếng Anh và giải thích kế hoạch học tiếng Hàn trong study plan sẽ thuyết phục hơn."
      }
    ],
    sources: [
      {
        title: "Hướng dẫn nộp đơn GKS trực tuyến - Study in Korea",
        url: "https://www.studyinkorea.go.kr/public/v3/download/gks_undergraduate_user_guide.pdf"
      },
      {
        title: "Thông báo GKS-U 2027 của Đại sứ quán Hàn Quốc tại Philippines",
        url: "https://www.mofa.go.kr/ph-en/brd/m_3272/view.do?seq=761105"
      },
      {
        title: "Hướng dẫn GKS-G 2026 - NIIED",
        url: "https://www.esteri.it/wp-content/uploads/2026/02/2026-GKS-G-Application-Guidelines-English.pdf"
      },
      {
        title: "Thông báo GKS-U 2027 - Study in Korea",
        url: "https://www.studyinkorea.go.kr/en/plan/gksNoticeRead.do?bbsId=BBSMSTR_000000000461&nttId=4522"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "thu-gioi-thieu-hoc-bong-han",
    category: "hoc-bong",
    title: "Thư giới thiệu xin học bổng Hàn: ai ký, viết gì, nộp thế nào?",
    description: "Thư giới thiệu cho GKS và học bổng trường Hàn: người ký phù hợp, bố cục một trang, cách nộp bản gốc và những lỗi thường gặp khiến thư mất giá trị.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        paragraphs: [
          "Người ký phải biết bạn đủ lâu để kể được một câu chuyện cụ thể. Với GKS-U, đó là giáo viên chủ nhiệm, giáo viên bộ môn hoặc hiệu trưởng. Với GKS-G và học bổng sau đại học, đó là giáo sư hướng dẫn, trưởng khoa hoặc quản lý trực tiếp nếu bạn đã đi làm.",
          "Chức danh cao không bù được việc người ký không biết bạn. Một lá thư của hiệu trưởng với câu chung chung yếu hơn nhiều một lá thư của giáo viên dạy bạn hai năm, có ví dụ về bài tập lớn và cách bạn xử lý nhóm. Nếu cần chọn, chọn người **biết rõ**."
        ],
        heading: "Ai nên ký thư giới thiệu?"
      },
      {
        paragraphs: [
          "Thư dài một trang, có sáu phần. Đừng viết quá hai trang, người đọc chỉ cần biết bạn học thế nào và vì sao bạn phù hợp với học bổng này."
        ],
        heading: "Một lá thư tốt gồm những phần nào?",
        table: {
          head: [
            "Phần",
            "Nội dung",
            "Độ dài"
          ],
          rows: [
            [
              "Mở",
              "Người ký là ai, biết bạn bao lâu, trong hoàn cảnh nào",
              "2-3 câu"
            ],
            [
              "Học tập",
              "Thứ hạng, môn mạnh, một con số cụ thể",
              "3-4 câu"
            ],
            [
              "Ví dụ",
              "Một việc bạn làm và kết quả, không kể chung",
              "4-6 câu"
            ],
            [
              "Phẩm chất",
              "Tự lập, kiên trì, làm việc nhóm, gắn với ví dụ trên",
              "2-3 câu"
            ],
            [
              "Phù hợp",
              "Vì sao bạn hợp với ngành và học bổng này",
              "2-3 câu"
            ],
            [
              "Kết",
              "Khuyến nghị rõ ràng, thông tin liên hệ của người ký",
              "2 câu"
            ]
          ]
        }
      },
      {
        paragraphs: [
          "Một trang, khoảng **400 đến 600 chữ**. Thư ngắn thường mạnh hơn vì mỗi câu phải mang thông tin. Tránh những câu như em là sinh viên năng động, nhiệt tình, có tinh thần học hỏi, vì câu nào cũng đúng với mọi người.",
          "Thay vào đó, nêu số liệu: đứng thứ ba trong lớp 42 người, giành giải nhì cuộc thi lập trình cấp trường, hoặc hoàn thành dự án dịch 60 trang trong sáu tuần. Nếu người ký không nhớ con số, hãy đưa họ bảng tóm tắt một trang về thành tích của bạn kèm theo bản nháp để họ sửa."
        ],
        heading: "Viết bao nhiêu là đủ?"
      },
      {
        paragraphs: [
          "Với GKS-U và GKS-G diện đại sứ quán, bạn scan thư đã ký và tải lên hệ thống, đồng thời nhập thông tin người giới thiệu. Bản gốc chỉ nộp khi được yêu cầu, thường sau khi qua vòng hồ sơ. Đừng để người ký đưa bản mở rồi tự cho vào phong bì.",
          "Với diện trường và nhiều học bổng riêng, trường yêu cầu phong bì dán kín, ký giáp lai qua nắp, đôi khi gửi thẳng từ người viết. Thư giới thiệu không cần **apostille**, nhưng phải có chữ ký tay và ngày. Bản photo, chữ ký scan dán vào file Word đều bị coi là không hợp lệ."
        ],
        heading: "Nộp thư thế nào?"
      },
      {
        paragraphs: [
          "Sáu lỗi dưới đây khiến thư bị đánh giá thấp hoặc bị coi là không hợp lệ."
        ],
        heading: "Lỗi nào khiến thư mất giá trị?",
        items: [
          "- Người ký không biết bạn, chỉ ký vì quen biết gia đình; hội đồng sẽ hỏi và lộ ngay.",
          "- Thư do bạn viết hoàn toàn, người ký không sửa một chữ, dẫn đến giọng văn giống bài luận của bạn.",
          "- Khen chung chung, không có ví dụ hay con số nào.",
          "- Sai tên trường, tên học bổng hoặc gửi một bản cho nhiều nơi mà không sửa.",
          "- Thiếu chữ ký tay, ngày, hoặc thông tin liên hệ để hội đồng xác minh.",
          "- Nộp bản scan mờ, nghiêng, che mất con dấu."
        ]
      }
    ],
    faq: [
      {
        q: "Nhờ giáo viên cũ đã nghỉ hưu có được không?",
        a: "Được, miễn là người đó biết bạn và còn liên hệ được. Ghi rõ chức danh cũ, trường cũ và email cá nhân. Nếu hội đồng không xác minh được, lá thư mất trọng lượng, nên hỏi trước xem người ký có sẵn sàng trả lời email."
      },
      {
        q: "Thư giới thiệu có cần viết bằng tiếng Hàn không?",
        a: "Không bắt buộc với GKS, tiếng Anh được chấp nhận và phổ biến hơn. Nếu người ký là giáo sư Hàn Quốc thì tiếng Hàn tự nhiên hơn. Điều quan trọng là thư cùng ngôn ngữ với phần còn lại của hồ sơ."
      },
      {
        q: "Nên xin thư trước hạn bao lâu?",
        a: "Ít nhất ba tuần. Giáo viên thường viết vào cuối tuần hoặc sau giờ lên lớp và cần thời gian đọc bảng tóm tắt của bạn. Xin trước một tháng là an toàn, nhắc lại một lần vào tuần cuối kèm hạn nộp thật."
      }
    ],
    sources: [
      {
        title: "Hướng dẫn nộp đơn GKS trực tuyến - Study in Korea",
        url: "https://www.studyinkorea.go.kr/public/v3/download/gks_undergraduate_user_guide.pdf"
      },
      {
        title: "Thông báo GKS-G 2026 của Đại sứ quán Hàn Quốc tại Campuchia",
        url: "https://www.mofa.go.kr/kh-en/brd/m_25856/view.do?seq=78"
      },
      {
        title: "Hướng dẫn GKS-G 2026 - NIIED",
        url: "https://www.esteri.it/wp-content/uploads/2026/02/2026-GKS-G-Application-Guidelines-English.pdf"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "hoc-bong-dai-hoc-quoc-gia-seoul",
    category: "hoc-bong",
    title: "Học bổng Đại học Quốc gia Seoul (SNU): các loại và điều kiện",
    description: "Học bổng SNU cho sinh viên quốc tế gồm GKS, GSFS, SPF và học bổng khóa tiếng Hàn, kèm mức hỗ trợ, điều kiện GPA và cách nộp đơn cho từng loại.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Học bổng SNU cho sinh viên quốc tế gồm những loại nào?",
        paragraphs: [
          "SNU có bốn nhóm học bổng cho người nước ngoài: **GKS** do chính phủ Hàn cấp, **GSFS** và **SPF** do trường cấp cho bậc sau đại học, và học bổng của khóa tiếng Hàn. Mỗi nhóm có điều kiện và hạn nộp riêng, không dùng chung một đơn.",
          "Điểm nhiều bạn hiểu nhầm là học bổng không tự động đi kèm khi trúng tuyển. Bạn phải tích ô xin học bổng ngay trong đơn xét tuyển trực tuyến, hoặc được khoa đề cử. Nộp sau khi có kết quả thường không được xét."
        ]
      },
      {
        heading: "GSFS và SPF khác nhau ở đâu?",
        paragraphs: [
          "**GSFS** (Graduate Scholarship for Excellent Foreign Students) dành cho tân học viên thạc sĩ hoặc tiến sĩ đến từ Đông Á, Đông Nam Á và Trung Á. Mức hỗ trợ là miễn toàn bộ học phí tối đa 4 học kỳ cộng 500.000 won mỗi tháng.",
          "**SPF** (SNU President Fellowship) hẹp hơn: dành cho giảng viên đại học ở nước đang phát triển chưa có bằng tiến sĩ và vừa trúng tuyển PhD tại SNU. Học bổng gồm miễn học phí 6 học kỳ, 1,5 đến 2 triệu won mỗi tháng trong 3 đến 4 năm, vé máy bay khứ hồi và bảo hiểm y tế."
        ],
        table: {
          head: [
            "Chương trình",
            "Dành cho ai",
            "Mức hỗ trợ",
            "Điều kiện duy trì"
          ],
          rows: [
            [
              "GSFS",
              "Tân học viên sau đại học Đông Á, Đông Nam Á, Trung Á",
              "100% học phí 4 học kỳ và 500.000 won/tháng",
              "GPA tích lũy 3,0"
            ],
            [
              "SPF",
              "Giảng viên đại học nước đang phát triển chưa có PhD",
              "100% học phí 6 học kỳ, 1,5 đến 2 triệu won/tháng, vé máy bay",
              "Khoảng 8 suất mỗi kỳ, có phỏng vấn"
            ],
            [
              "GKS bậc đại học",
              "Sinh viên quốc tế nộp qua đại sứ quán Hàn",
              "100% học phí 8 học kỳ, 1,2 triệu won/tháng, 1 năm tiếng Hàn",
              "Đạt TOPIK 3 trong năm đầu"
            ]
          ]
        }
      },
      {
        heading: "GPA và tiếng Hàn: giữ học bổng khó không?",
        paragraphs: [
          "GSFS yêu cầu **GPA tích lũy 3,0** vào cuối mỗi học kỳ, theo thang 4,5 của Hàn. Tụt dưới ngưỡng này thì khoản hỗ trợ dừng từ kỳ sau.",
          "Với GKS bậc đại học, bạn phải đạt TOPIK 3 trong vòng một năm học tiếng Hàn, nếu không sẽ không được chuyển vào chương trình cấp bằng. Hạn chót thường trùng với hạn nộp hồ sơ nhập học."
        ]
      },
      {
        heading: "Có phải nộp đơn học bổng riêng không?",
        paragraphs: [
          "Phần lớn chương trình không có đơn riêng. Bạn tích ô xin học bổng trong đơn xét tuyển trực tuyến, sau đó gửi giấy tờ chứng minh cho Phòng Công tác Quốc tế (OGA). Riêng SPF có thêm một vòng phỏng vấn sau khi trúng tuyển."
        ],
        items: [
          "- Nộp đơn xét tuyển và tích ô xin học bổng cùng lúc.",
          "Chuẩn bị bảng điểm, chứng chỉ TOPIK hoặc IELTS, thư giới thiệu của khoa.",
          "- Xem danh sách khoa tham gia GSFS trên trang scholarship-finder của OGA, danh sách đổi mỗi kỳ.",
          "- Hỏi intlscholarship@snu.ac.kr nếu chưa rõ khoa của bạn có trong danh sách."
        ]
      },
      {
        heading: "Nên chuẩn bị gì trước khi nộp?",
        paragraphs: [
          "Chuẩn bị sớm nhất là chứng chỉ tiếng. GSFS không nêu mức TOPIK tối thiểu, nhưng khoa sẽ so bạn với ứng viên có TOPIK 6 hoặc IELTS 7,0. Nếu nhắm SPF, điều kiện tiên quyết là vị trí giảng viên ở trường đại học trong nước, nên xác nhận với trường bạn đang dạy."
        ]
      }
    ],
    faq: [
      {
        q: "Học bổng SNU có bắt buộc TOPIK không?",
        a: "GSFS và SPF không nêu mức TOPIK tối thiểu, nhưng hồ sơ có chứng chỉ tiếng Hàn hoặc tiếng Anh được đánh giá cao hơn. GKS bậc đại học bắt buộc đạt TOPIK 3 trong năm học tiếng đầu tiên, nếu không bạn không được vào chương trình cấp bằng. Điều kiện đổi theo kỳ, nên kiểm tra lại trước khi nộp."
      },
      {
        q: "Sinh viên đại học tự nộp có xin được học bổng toàn phần của SNU không?",
        a: "Ngoài GKS phải nộp qua đại sứ quán, SNU không có học bổng toàn phần cho sinh viên đại học tự nộp. Tiền của trường chủ yếu ở bậc sau đại học, gồm GSFS và SPF, cộng vài khoản nhỏ của từng khoa. Bạn nên hỏi phòng công tác quốc tế và xem trang học bổng của khoa mình chọn."
      },
      {
        q: "Bao lâu thì có kết quả học bổng?",
        a: "Kết quả thường công bố cùng đợt với kết quả trúng tuyển, sau đó vài tuần mới có thư xác nhận mức hỗ trợ. Với SPF, bạn còn một vòng phỏng vấn nên thời gian dài hơn. Đừng đặt vé máy bay hay ký hợp đồng nhà ở trước khi có thư chính thức, vì mức hỗ trợ có thể khác dự kiến."
      }
    ],
    sources: [
      {
        title: "Undergraduate Scholarships - Seoul National University Admissions",
        url: "https://en.snu.ac.kr/admission/undergraduate/scholarships/before_admission"
      },
      {
        title: "Graduate Scholarship for Excellent Foreign Students (GSFS) - SNU Office of Global Affairs",
        url: "https://oga.snu.ac.kr/scholarship/graduate-scholarship-for-excellent-foreign-students-gsfs"
      },
      {
        title: "Scholarships for graduate applicants: SPF and GSFS - SNU Admissions",
        url: "https://en-cdn.snu.ac.kr/admission/graduate/scholarships/before_application"
      },
      {
        title: "Korean Language Course scholarships - Seoul National University",
        url: "https://en.snu.ac.kr/admission/language/scholarships"
      }
    ],
    cta: {
      href: "/hoc-bong",
      label: "Xem các bài về học bổng"
    }
  },
  {
    slug: "hoc-bong-kaist",
    category: "hoc-bong",
    title: "Học bổng KAIST: toàn phần, điều kiện và quy trình nộp",
    description: "KAIST cấp học bổng toàn phần tự động cho sinh viên quốc tế trúng tuyển: miễn học phí 8 học kỳ, 350.000 won/tháng. Điều kiện GPA và cách nộp.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Học bổng KAIST có phải thi tuyển riêng không?",
        paragraphs: [
          "Không có kỳ thi riêng: KAIST cấp học bổng tự động cho sinh viên quốc tế trúng tuyển. Bạn chỉ cần tích ô **KAIST Scholarship** trong phần nguồn tài chính của đơn xét tuyển, rồi nhận miễn toàn bộ học phí 8 học kỳ, 350.000 won mỗi tháng và bảo hiểm y tế.",
          "Trường ghi rõ mọi hồ sơ được xét như nhau, không có vòng đánh giá riêng cho ứng viên xin tiền. Học bổng vì thế gắn với việc bạn có được nhận hay không."
        ]
      },
      {
        heading: "Bậc đại học được hỗ trợ những gì?",
        paragraphs: [
          "Gói hỗ trợ gồm học phí, sinh hoạt phí và bảo hiểm. Mức 350.000 won mỗi tháng không đủ sống ở Daejeon, nên phần lớn sinh viên vẫn cần thêm tiền từ gia đình hoặc việc làm thêm trong khuôn khổ visa D-2.",
          "Điều kiện duy trì khá mềm: sau năm nhất, bạn phải giữ **GPA trên 2,7 trên thang 4,3**. Ngưỡng này thấp hơn học bổng theo thành tích của trường tư, nhưng vẫn là lý do phổ biến khiến sinh viên mất suất khi vướng môn cơ sở khó."
        ],
        table: {
          head: [
            "Khoản hỗ trợ",
            "Mức",
            "Ghi chú"
          ],
          rows: [
            [
              "Học phí",
              "Miễn 100% trong 8 học kỳ",
              "Áp dụng từ học kỳ đầu"
            ],
            [
              "Sinh hoạt phí",
              "350.000 won/tháng",
              "Trả hàng tháng vào tài khoản"
            ],
            [
              "Bảo hiểm y tế",
              "Trường chi trả",
              "Bắt buộc với du học sinh"
            ],
            [
              "Điều kiện duy trì",
              "GPA trên 2,7/4,3 sau năm nhất",
              "Kiểm tra theo từng học kỳ"
            ]
          ]
        }
      },
      {
        heading: "Bậc sau đại học: KGPS và KPS là gì?",
        paragraphs: [
          "Ở bậc sau đại học, KAIST nói **94% sinh viên quốc tế** đang hưởng học bổng. Gói này gồm miễn toàn bộ học phí và một khoản sinh hoạt phí tối thiểu, chia thành hai chương trình: **KGPS** cho học viên thạc sĩ và tiến sĩ, **KPS** cho nghiên cứu sinh tiến sĩ.",
          "Trường không hứa một mức cố định. Trang tuyển sinh ghi rõ tỉ lệ học bổng có thể khác nhau giữa các ứng viên, và phần lớn sinh viên đạt tự chủ tài chính nhờ thêm thu nhập từ đề tài của phòng lab."
        ]
      },
      {
        heading: "Một năm học ở KAIST tốn bao nhiêu?",
        paragraphs: [
          "Bảng dưới đây là số của năm học 2023 do KAIST công bố, để bạn hình dung tổng chi phí trước khi có học bổng. Học phí chiếm phần lớn, còn lại là nhà ở và ăn uống.",
          "Khi đã có học bổng, bạn chỉ cần lo phần sinh hoạt khoảng 11 triệu won mỗi năm. Hãy kiểm lại con số này trên trang tuyển sinh vì học phí Hàn Quốc điều chỉnh theo từng năm."
        ],
        table: {
          head: [
            "Khoản",
            "Một năm (won)",
            "Ghi chú"
          ],
          rows: [
            [
              "Học phí",
              "19.118.000",
              "Số công bố năm 2023"
            ],
            [
              "Nhà ở ký túc xá",
              "1.400.000",
              "Trong trường"
            ],
            [
              "Ăn uống",
              "7.000.000",
              "Ước tính một người"
            ],
            [
              "Bảo hiểm y tế",
              "1.726.080",
              "Bảo hiểm quốc gia"
            ],
            [
              "Tổng cộng",
              "30.188.787",
              "Đã gồm học phí"
            ]
          ]
        }
      },
      {
        heading: "Nộp hồ sơ KAIST cần lưu ý gì?",
        paragraphs: [
          "Học bổng không có hạn riêng, nhưng đơn nhập học thì có, và hồ sơ chỉ được xét khi đã đầy đủ. Chuẩn bị các mục sau trước khi mở form."
        ],
        items: [
          "- Tích đúng ô KAIST Scholarship ở phần Statement of Financial Resources.",
          "- Chuẩn bị bảng điểm, chứng chỉ tiếng Anh hoặc TOPIK và thư giới thiệu theo yêu cầu.",
          "- Kiểm tra học phí và mức sinh hoạt phí hiện hành trước khi tính ngân sách.",
          "- Nếu học sau đại học, hỏi giáo sư hướng dẫn về đề tài có trả lương."
        ]
      }
    ],
    faq: [
      {
        q: "Học bổng KAIST có cần nộp đơn riêng không?",
        a: "Không. Bạn chỉ tích ô KAIST Scholarship trong phần nguồn tài chính của đơn xét tuyển. Nếu được nhận, học bổng được cấp tự động cùng thư trúng tuyển, không có vòng phỏng vấn hay hồ sơ thứ hai. Điều quan trọng nhất là hồ sơ nhập học, không phải giấy tờ tài chính."
      },
      {
        q: "350.000 won mỗi tháng có đủ sống ở Daejeon không?",
        a: "Không đủ. Ký túc xá và bữa ăn trong trường rẻ hơn Seoul, nhưng một sinh viên vẫn cần khoảng 700.000 đến 900.000 won mỗi tháng cho nhà ở, ăn uống và đi lại. Phần lớn sinh viên Việt Nam bù thêm bằng tiền gia đình, học bổng ngoài hoặc việc làm thêm trong giới hạn giờ visa D-2 cho phép."
      },
      {
        q: "Mất học bổng KAIST có xin lại được không?",
        a: "Trường không nêu cơ chế xin lại, nên hãy coi như mất là mất cho học kỳ đó. Cách thực tế là giữ GPA trên 2,7, tránh dồn quá nhiều môn nặng vào một kỳ, và hỏi cố vấn học tập ngay khi điểm giữa kỳ có vấn đề. Học bổng theo thành tích của khoa có thể bù lại một phần."
      }
    ],
    sources: [
      {
        title: "KAIST Scholarship for international undergraduates - KAIST Admissions",
        url: "https://admission.kaist.ac.kr/intl-undergraduate/support/scholarships/kaist"
      },
      {
        title: "KAIST Scholarship for international graduate students - KAIST Admissions",
        url: "https://admission.kaist.ac.kr/intl-graduate/FinancialSupport/Scholarship/KAISTScholarship"
      },
      {
        title: "Cost of Studying at KAIST - KAIST Admissions",
        url: "https://admission.kaist.ac.kr/intl-graduate/FinancialSupport/CostofAttendance"
      },
      {
        title: "Scholarship Types - KAIST Academics",
        url: "https://www.kaist.ac.kr/en/html/edu/03100502.html"
      }
    ],
    cta: {
      href: "/hoc-bong",
      label: "Xem các bài về học bổng"
    }
  },
  {
    slug: "hoc-bong-yonsei-korea",
    category: "hoc-bong",
    title: "Học bổng Yonsei và Korea University: giảm bao nhiêu theo TOPIK, GPA?",
    description: "Korea University giảm 100% học phí cho nhóm điểm cao nhất, 50% cho nhóm khá; Yonsei xét theo GPA và TOPIK 3-4. Bảng mức giảm và điều kiện giữ.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Hai trường giảm học phí theo TOPIK và GPA như thế nào?",
        paragraphs: [
          "Cả hai trường đều giảm học phí theo thành tích nhưng cơ chế khác nhau. **Korea University** công bố bảng mức giảm cố định ngay khi xét tuyển, từ 100% cho nhóm điểm cao nhất xuống 50%, cộng thưởng nhỏ theo TOPIK. **Yonsei** chủ yếu trao học bổng tân sinh viên toàn phần hoặc bán phần, rồi xét tiếp theo GPA từng kỳ.",
          "TOPIK cao giúp bạn vào nhóm giảm nhiều hơn, nhưng GPA quyết định bạn giữ được bao lâu. Trường xét lại mỗi học kỳ, không phải một lần cho bốn năm."
        ]
      },
      {
        heading: "Bảng mức giảm học phí của Korea University",
        paragraphs: [
          "Bảng dưới đây là mức dành cho sinh viên quốc tế trúng tuyển qua đặc cách. Học bổng được cấp tự động, trừ ba trường hợp phải nộp đơn riêng là Challenge A, Challenge B và Bright Futures A."
        ],
        table: {
          head: [
            "Học bổng",
            "Điều kiện",
            "Mức giảm",
            "Thời hạn"
          ],
          rows: [
            [
              "Anam Global",
              "Điểm xét tuyển cao nhất nhóm ngành",
              "100% học phí",
              "8 kỳ"
            ],
            [
              "KU STEM",
              "Sinh viên ngành STEM nổi bật",
              "100% học phí",
              "4 kỳ"
            ],
            [
              "Global Leader B",
              "Kết quả xét tuyển tốt",
              "50% học phí",
              "4 kỳ"
            ],
            [
              "Challenge C",
              "TOPIK 5 hoặc 6 trước nhập học",
              "300.000 hoặc 500.000 won",
              "1 học kỳ"
            ],
            [
              "Excellence A",
              "GPA cao trong kỳ đang học",
              "100% học phí",
              "Theo kỳ"
            ],
            [
              "High Achievers",
              "GPA cao trong 2 kỳ gần nhất",
              "50% học phí",
              "Theo kỳ"
            ]
          ]
        }
      },
      {
        heading: "TOPIK ảnh hưởng đến mức giảm ra sao?",
        paragraphs: [
          "TOPIK tác động theo hai hướng. Trước khi nhập học, **Challenge C** thưởng 500.000 won cho TOPIK 6 và 300.000 won cho TOPIK 5, nhưng chỉ một học kỳ. Sau khi đã học, **Challenge B** thưởng 300.000 won nếu bạn đạt TOPIK 6.",
          "Với các mức lớn, TOPIK không bắt buộc mà là lợi thế khi xếp hạng ứng viên. Một bạn TOPIK 5 với học bạ trung bình thường thua bạn TOPIK 3 có học bạ mạnh hơn, vì trường đọc cả hồ sơ, không lọc theo chứng chỉ."
        ]
      },
      {
        heading: "Yonsei khác Korea University ở điểm nào?",
        paragraphs: [
          "Yonsei không công bố bảng giảm theo cấp TOPIK . Ở Global Leaders College, học bổng tân sinh viên là toàn phần hoặc bán phần; học bổng theo nhu cầu cần GPA 2,5, tối thiểu 12 tín chỉ và **TOPIK 3 ở hai năm đầu, TOPIK 4 từ năm ba**. Học bổng thành tích chọn trong nhóm 15 đến 20% cao nhất.",
          "Nói cách khác, Yonsei dùng TOPIK như điều kiện để được xét hỗ trợ, còn Korea University dùng nó như khoản thưởng cộng thêm. Nếu tiếng Hàn còn yếu, KU dễ đoán hơn vì mức giảm gắn với hạng xét tuyển ngay từ đầu."
        ],
        items: [
          "- Kiểm tra học bổng theo khoa: Yonsei có UIC dạy tiếng Anh và GLC dạy tiếng Hàn, bảng riêng.",
          "- Giữ trên 12 tín chỉ mỗi kỳ, dưới mức này nhiều học bổng tự dừng.",
          "- Hỏi văn phòng quốc tế trước khi nhận hai học bổng cùng lúc."
        ]
      },
      {
        heading: "Bậc sau đại học thì sao?",
        paragraphs: [
          "Korea University chia học bổng sau đại học thành hai loại. Loại A cần **GPA 4,0/4,5**, cộng TOEFL iBT 90, IELTS 7,0 hoặc TOPIK 6 và phải được khoa đề cử. Loại B hạ xuống GPA 3,5/4,5 với TOEFL 82, IELTS 6,0 hoặc TOPIK 4.",
          "Yonsei có học bổng đồng hành cho du học sinh sau đại học: 2 triệu won mỗi kỳ cho thạc sĩ, 3 triệu won mỗi kỳ cho tiến sĩ, tối đa 4 hoặc 6 kỳ. Người đang được miễn toàn bộ học phí không nhận cùng lúc."
        ]
      }
    ],
    faq: [
      {
        q: "Cần GPA bao nhiêu để giữ học bổng Korea University?",
        a: "Ngưỡng gia hạn là GPA 3,5 cho Anam Global, KU STEM, Global Leader A và KU Together; nhóm còn lại như Global Leader B, Bright Futures B và C cần GPA 3,0. Đây là GPA tích lũy theo thang 4,5, xét lại mỗi học kỳ. Trượt một kỳ là mất suất cho kỳ đó."
      },
      {
        q: "TOPIK 4 có xin được học bổng Yonsei không?",
        a: "Có, chủ yếu ở dạng học bổng theo nhu cầu. Ở Global Leaders College, sinh viên năm ba và năm tư cần TOPIK 4 để đủ điều kiện xét hỗ trợ tài chính, kèm GPA 2,5 và tối thiểu 12 tín chỉ. Mức hỗ trợ phụ thuộc hồ sơ tài chính và phỏng vấn với cố vấn, không phải mức cố định."
      },
      {
        q: "Học bổng KU có cộng dồn với GKS không?",
        a: "Thông thường không. GKS đã trả toàn bộ học phí và sinh hoạt phí, nên trường không xếp thêm suất miễn học phí cho cùng thời gian. Vài khoản nhỏ như thưởng TOPIK có thể vẫn được xét, nhưng nên hỏi văn phòng quốc tế bằng văn bản trước khi nhận."
      }
    ],
    sources: [
      {
        title: "Scholarships for international undergraduates - Korea University Global Service Center",
        url: "https://gsc.korea.ac.kr/gsc/DegreeUndergraduate/Scholarships/Scholarships.do"
      },
      {
        title: "KU Graduate School scholarships for international students - Korea University",
        url: "https://graduate2.korea.ac.kr/scholarship/scholarships.html"
      },
      {
        title: "Global Leaders College scholarships - Yonsei University",
        url: "https://glc.yonsei.ac.kr/en/scholarship/"
      },
      {
        title: "Foreigner Special Scholarship - Yonsei University Graduate School",
        url: "https://graduate.yonsei.ac.kr/graduate_en/academic/scholarship02.do"
      }
    ],
    cta: {
      href: "/hoc-bong",
      label: "Xem các bài về học bổng"
    }
  },
  {
    slug: "hoc-bong-hyundai-lg-sk",
    category: "hoc-bong",
    title: "Học bổng tập đoàn Hàn Quốc: Hyundai, LG, SK, Samsung có gì?",
    description: "Hyundai và SK có học bổng cho du học sinh Việt, còn LG và Samsung gần như chỉ hỗ trợ sinh viên Hàn. Xem mức hỗ trợ, điều kiện từng tập đoàn.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Học bổng tập đoàn Hàn Quốc có dành cho du học sinh Việt không?",
        paragraphs: [
          "Có, nhưng rất ít suất và không phải tập đoàn nào cũng mở. Hai cửa rõ ràng nhất hiện nay là **quỹ Hyundai Motor Chung Mong-Koo** cho nghiên cứu sinh sau đại học và **SK Global Scholarship** cho thạc sĩ ngành bán dẫn hoặc AI. Việt Nam nằm trong danh sách quốc gia được nhận của cả hai.",
          "Ngược lại, LG và Samsung dồn tiền cho sinh viên Hàn và các dự án giáo dục trong nước. Nếu bạn tìm học bổng toàn phần bậc đại học của Samsung, gần như chắc chắn sẽ không thấy chương trình nào mở cho người nước ngoài."
        ]
      },
      {
        heading: "So sánh nhanh bốn tập đoàn",
        paragraphs: [
          "Bảng dưới đây tóm tắt phạm vi và mức hỗ trợ đã công bố. Cột ghi chú quan trọng nhất, vì nó cho biết bạn có nộp được hay không."
        ],
        table: {
          head: [
            "Tập đoàn hoặc quỹ",
            "Dành cho ai",
            "Mức hỗ trợ",
            "Ghi chú"
          ],
          rows: [
            [
              "Hyundai Chung Mong-Koo",
              "Nghiên cứu sinh từ 15 nước, có Việt Nam",
              "Theo chương trình của quỹ",
              "Không nhận cùng học bổng chính phủ"
            ],
            [
              "SK (qua Korea University)",
              "Thạc sĩ bán dẫn hoặc AI, IT",
              "Học phí 7.392.000 won mỗi kỳ trong 4 kỳ",
              "Có Việt Nam trong danh sách"
            ],
            [
              "LG Yonam",
              "Sinh viên Hàn, dự án văn hoá",
              "Học bổng, hoà nhạc trường, đào tạo nước ngoài",
              "Không công bố suất cho du học sinh"
            ],
            [
              "Samsung Dream",
              "Học sinh phổ thông Hàn",
              "Học bổng và mentoring",
              "Không có chương trình cấp bằng cho người nước ngoài"
            ]
          ]
        }
      },
      {
        heading: "Hyundai Chung Mong-Koo: cửa rộng nhất cho người Việt",
        paragraphs: [
          "Quỹ Hyundai Motor Chung Mong-Koo đặt mục tiêu đào tạo 1.000 nhân tài trong 5 năm 2026 đến 2030, chia năm lĩnh vực. Một lĩnh vực dành riêng cho người nước ngoài học tiếng Hàn và nghiên cứu Hàn Quốc, một lĩnh vực khác cho tài năng cổ điển và ballet.",
          "Học bổng toàn cầu của quỹ xét tân nghiên cứu sinh từ 15 quốc gia, trong đó có Việt Nam, và không cho nhận trùng với học bổng của chính phủ. Điều kiện này hay bị bỏ qua: người đang có **GKS** không đủ tư cách nộp."
        ]
      },
      {
        heading: "SK Global: học bổng gắn với ngành bán dẫn",
        paragraphs: [
          "**SK Global Scholarship** chạy qua Korea University, chỉ nhận thạc sĩ ngành bán dẫn hoặc AI, IT. Gói hỗ trợ gồm học phí 7.392.000 won mỗi kỳ trong 4 kỳ, phí nhập học 1.142.000 won, sinh hoạt phí 1,5 triệu won mỗi tháng trong 2 năm, vé máy bay tối đa 3 triệu won và bảo hiểm.",
          "Chương trình có thêm khoá tiếng Hàn tuỳ chọn trước khi vào học, phần vượt quá 1 triệu won do trường thu. Đây là một trong ít học bổng doanh nghiệp trả gần đủ chi phí sống ở Seoul, nhưng chỉ mở cho vài chục quốc gia và một nhóm ngành hẹp."
        ]
      },
      {
        heading: "Vì sao LG và Samsung khó với du học sinh?",
        paragraphs: [
          "Quỹ LG Yonam thành lập năm 1969, hoạt động chính là học bổng, hoà nhạc học đường, đào tạo cán bộ ra nước ngoài, vận hành LG Arts Center và thư viện Sangnam. Trang quỹ không công bố chương trình nào cho sinh viên quốc tế tại Hàn.",
          "Samsung Dream Scholarship Foundation tập trung vào học sinh phổ thông và sinh viên Hàn có hoàn cảnh khó khăn, cộng khoản tài trợ giáo dục. Muốn biết có suất cho người nước ngoài, bạn phải kiểm lại trên trang tuyển sinh của từng trường, vì tập đoàn thường chuyển tiền qua trường chứ không nhận hồ sơ trực tiếp."
        ]
      }
    ],
    faq: [
      {
        q: "Học bổng Hyundai Chung Mong-Koo có bắt buộc về nước làm việc không?",
        a: "Trang của quỹ không nêu điều kiện phải về nước làm việc, nhưng chương trình có hoạt động cộng đồng, mentoring và mạng cựu học viên, nên bạn nên đọc kỹ cam kết khi được nhận. Điều kiện chắc chắn có là không được nhận trùng học bổng chính phủ trong cùng thời gian."
      },
      {
        q: "Sinh viên đại học có xin được học bổng SK Global không?",
        a: "Không. SK Global chỉ dành cho bậc thạc sĩ tại Korea University, trong hai nhóm ngành bán dẫn và AI hoặc IT. Nếu bạn đang học đại học, hướng thực tế hơn là học bổng của trường như Anam Global hoặc KU STEM, rồi nộp SK Global khi lên thạc sĩ."
      },
      {
        q: "Có nên nộp nhiều học bổng tập đoàn cùng lúc?",
        a: "Nên nộp, nhưng phải đọc điều kiện trùng lặp. Hầu hết quỹ yêu cầu không nhận đồng thời học bổng khác, và một số đòi hoàn tiền nếu phát hiện sau. Hãy ghi rõ trong hồ sơ những khoản bạn đang nhận để tránh bị loại ở vòng xác minh."
      }
    ],
    sources: [
      {
        title: "Hyundai Motor Chung Mong-Koo Foundation scholarship introduction",
        url: "https://www.cmkfoundation-scholarship.org/intro"
      },
      {
        title: "SK Global Scholarship - Korea University Graduate School",
        url: "https://graduate2.korea.ac.kr/scholarship/skscholarships.html"
      },
      {
        title: "2026 Hyundai Chung Mong-Koo Global Scholarship notice - SNU Electrical and Computer Engineering",
        url: "http://ece.snu.ac.kr/community/schoarships?md=v&bbsidx=57855"
      },
      {
        title: "LG Yonam Foundation overview - LG",
        url: "https://www.lg.or.kr/eng/pages/about/foundation.do"
      },
      {
        title: "Samsung Dream Scholarship Foundation",
        url: "https://eng.sdream.or.kr/pages/wwd-globaldream.html"
      }
    ],
    cta: {
      href: "/hoc-bong",
      label: "Xem các bài về học bổng"
    }
  },
  {
    slug: "hoc-bong-nganh-it-han-quoc",
    category: "hoc-bong",
    title: "Học bổng ngành IT, kỹ thuật Hàn Quốc: chính phủ và doanh nghiệp",
    description: "Học IT và kỹ thuật ở Hàn có ba nguồn tiền: GKS của chính phủ, học bổng toàn phần của trường như KAIST, và học bổng doanh nghiệp như SK. Mức và điều kiện.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Học bổng ngành IT và kỹ thuật ở Hàn có những nguồn nào?",
        paragraphs: [
          "Có ba nguồn chính. **GKS** của chính phủ trả học phí và sinh hoạt phí cho mọi ngành, trong đó kỹ thuật được ưu tiên. Các trường như **KAIST** cấp học bổng toàn phần gần như mặc định cho sinh viên quốc tế. Doanh nghiệp như **SK** tài trợ qua một trường cụ thể, gắn với ngành bán dẫn hoặc AI.",
          "Thứ tự nộp nên theo độ chắc: học bổng của trường trước, vì bạn biết kết quả cùng lúc với thư trúng tuyển. GKS nộp qua đại sứ quán từ tháng 9 và cạnh tranh theo tỉnh, còn học bổng doanh nghiệp chỉ mở vài chục suất mỗi năm."
        ]
      },
      {
        heading: "Bảng so sánh ba nguồn học bổng",
        paragraphs: [
          "Số liệu dưới đây lấy từ trang tuyển sinh của trường và trang học bổng của chương trình. Học phí và mức sinh hoạt đổi theo năm, nên kiểm lại trước khi tính toán."
        ],
        table: {
          head: [
            "Nguồn",
            "Chương trình",
            "Mức hỗ trợ",
            "Điều kiện chính"
          ],
          rows: [
            [
              "Chính phủ",
              "GKS nộp qua đại sứ quán",
              "100% học phí 8 kỳ, 1,2 triệu won/tháng",
              "TOPIK 3 trong năm đầu"
            ],
            [
              "Trường",
              "KAIST Scholarship đại học",
              "100% học phí 8 kỳ, 350.000 won/tháng",
              "GPA 2,7/4,3 sau năm nhất"
            ],
            [
              "Trường",
              "KAIST sau đại học, KGPS và KPS",
              "100% học phí và sinh hoạt phí",
              "94% du học sinh nhận"
            ],
            [
              "Doanh nghiệp",
              "SK Global tại Korea University",
              "7.392.000 won/kỳ, 1,5 triệu won/tháng",
              "Thạc sĩ bán dẫn hoặc AI"
            ]
          ]
        }
      },
      {
        heading: "GKS: nguồn lớn nhất nhưng cạnh tranh nhất",
        paragraphs: [
          "Gói GKS bậc đại học gồm miễn toàn bộ học phí 8 học kỳ, 1,2 triệu won mỗi tháng, vé máy bay khứ hồi và một năm học tiếng Hàn. Đây là khoản duy nhất trong ba nguồn trả đủ chi phí sống ở Seoul.",
          "Đổi lại, bạn phải đạt **TOPIK 3 trong vòng một năm** học tiếng, nếu không sẽ không được vào chương trình cấp bằng. Ngành kỹ thuật không có chỉ tiêu riêng, nhưng hồ sơ có giải olympiad hoặc dự án phần cứng được đánh giá cao hơn."
        ]
      },
      {
        heading: "Trường kỹ thuật trả tiền cho gần như mọi sinh viên",
        paragraphs: [
          "KAIST nói **94% sinh viên quốc tế** sau đại học hưởng học bổng của trường, gồm miễn học phí và sinh hoạt phí tối thiểu. Bậc đại học nhận miễn 100% học phí 8 học kỳ cộng 350.000 won mỗi tháng và bảo hiểm y tế.",
          "Học phí một năm của KAIST là 19.118.000 won theo số công bố cho năm học 2023, nên học bổng tiết kiệm khoản lớn nhất. Sinh viên sau đại học thường bù phần sinh hoạt bằng thu nhập từ đề tài phòng lab."
        ]
      },
      {
        heading: "Học bổng doanh nghiệp: ít suất, ngành hẹp",
        paragraphs: [
          "SK Global Scholarship chạy qua Korea University, chỉ nhận thạc sĩ bán dẫn hoặc AI, IT, với học phí 7.392.000 won mỗi kỳ trong 4 kỳ và 1,5 triệu won mỗi tháng trong 2 năm. Việt Nam nằm trong danh sách các nước Đông Nam Á.",
          "Số suất ít nên hãy chuẩn bị theo hướng chuyên môn rõ ràng thay vì nộp đại trà. Một dự án cụ thể có giá trị hơn nhiều chứng chỉ rời."
        ],
        items: [
          "- Chọn hướng hẹp như bán dẫn, vi mạch hoặc học máy và thể hiện bằng dự án cụ thể.",
          "- Hỏi giáo sư hướng dẫn về học bổng phòng lab trước khi nộp.",
          "- Đọc điều kiện không nhận trùng học bổng chính phủ.",
          "- Kiểm tra học phí và sinh hoạt trên trang tuyển sinh trước khi tính chi phí."
        ]
      }
    ],
    faq: [
      {
        q: "Học IT ở Hàn có cần TOPIK cao không?",
        a: "Không bắt buộc với chương trình dạy bằng tiếng Anh, nhưng TOPIK 3 là ngưỡng phổ biến để xin học bổng và làm việc sau tốt nghiệp. GKS bậc đại học yêu cầu TOPIK 3 trong năm học tiếng đầu tiên, còn thạc sĩ tiếng Anh thường chỉ cần IELTS 6.5 hoặc TOEFL iBT 83."
      },
      {
        q: "Có học bổng nào chỉ dành cho ngành kỹ thuật không?",
        a: "Có. KU STEM của Korea University miễn 100% học phí trong 4 học kỳ cho sinh viên STEM nổi bật, và KOSAF có học bổng riêng cho sinh viên khoa học kỹ thuật. Học bổng chính phủ và của trường như KAIST mở cho mọi ngành, nhưng hồ sơ kỹ thuật thường được ưu tiên khi xét."
      },
      {
        q: "Nên học thạc sĩ kỹ thuật ở trường nào để dễ có học bổng?",
        a: "KAIST là lựa chọn dễ đoán nhất vì học bổng gần như mặc định và không cần đơn riêng. Korea University hấp dẫn nếu bạn nhắm bán dẫn hoặc AI vì có SK Global, nhưng chỉ vài chục suất mỗi năm. Hãy so cả chi phí sống: Daejeon rẻ hơn Seoul khoảng 20 đến 30% tiền nhà."
      }
    ],
    sources: [
      {
        title: "Undergraduate Scholarships including GKS - Seoul National University",
        url: "https://en.snu.ac.kr/admission/undergraduate/scholarships/before_admission"
      },
      {
        title: "KAIST Scholarship for international undergraduates - KAIST Admissions",
        url: "https://admission.kaist.ac.kr/intl-undergraduate/support/scholarships/kaist"
      },
      {
        title: "Cost of Studying at KAIST - KAIST Admissions",
        url: "https://admission.kaist.ac.kr/intl-graduate/FinancialSupport/CostofAttendance"
      },
      {
        title: "SK Global Scholarship - Korea University Graduate School",
        url: "https://graduate2.korea.ac.kr/scholarship/skscholarships.html"
      },
      {
        title: "Types of grants and scholarships - Korea Student Aid Foundation",
        url: "https://www.kosaf.go.kr/eng/jsp/aid/aid02_01_01.jsp"
      }
    ],
    cta: {
      href: "/hoc-bong",
      label: "Xem các bài về học bổng"
    }
  },
  {
    slug: "hoc-bong-tien-si-han-quoc",
    category: "hoc-bong",
    title: "Học bổng tiến sĩ Hàn Quốc: BK21, học bổng trường và trợ giảng",
    description: "Tiến sĩ ở Hàn thường được trả tiền qua ba kênh: BK21, học bổng toàn phần của trường và trợ giảng, RA. Mức thực nhận và cách chọn nhóm nghiên cứu.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Học bổng tiến sĩ ở Hàn gồm những khoản nào?",
        paragraphs: [
          "Tiền cho nghiên cứu sinh tiến sĩ thường đến từ ba kênh: **BK21** của chính phủ trả qua nhóm nghiên cứu, học bổng toàn phần của trường như SPF hay KPS, và tiền công từ trợ giảng hoặc đề tài. Ba khoản này cộng lại mới đủ sống, hiếm khi một khoản nào làm được điều đó.",
          "Khác với bậc đại học, học bổng tiến sĩ gắn với người hướng dẫn hơn là với trường. Cùng một trường, nhóm có BK21 trả 1,6 triệu won mỗi tháng, nhóm không có chỉ trả tiền đề tài không đều."
        ]
      },
      {
        heading: "Mức hỗ trợ hiện nay là bao nhiêu?",
        paragraphs: [
          "Bảng dưới đây lấy mức công bố trên trang BK21 của một trường đại học quốc lập, cộng mức của chương trình học bổng toàn phần. Mức BK21 có thể khác giữa các nhóm, nên đây là con số tham chiếu chứ không phải cam kết."
        ],
        table: {
          head: [
            "Nguồn",
            "Mức hỗ trợ",
            "Ghi chú"
          ],
          rows: [
            [
              "BK21, học viên thạc sĩ",
              "1.000.000 won/tháng",
              "Trong nhóm được chọn"
            ],
            [
              "BK21, nghiên cứu sinh tiến sĩ",
              "1.600.000 won/tháng",
              "Mức cao nhất trong ba bậc"
            ],
            [
              "BK21, nghiên cứu sinh đã xong học phần",
              "1.300.000 won/tháng",
              "Giai đoạn viết luận"
            ],
            [
              "Học bổng trường, SPF hoặc KPS",
              "100% học phí và sinh hoạt phí",
              "Cạnh tranh, thường có phỏng vấn"
            ],
            [
              "Trợ giảng trong nhóm BK21",
              "400.000 won/tháng",
              "Khoảng 25 giờ mỗi tháng"
            ]
          ]
        }
      },
      {
        heading: "BK21 là gì và vì sao phải chọn đúng nhóm?",
        paragraphs: [
          "BK21 là chương trình của chính phủ tài trợ cho các nhóm nghiên cứu mạnh. Giai đoạn bốn hiện có 68 trường tham gia với 579 nhóm, ngân sách khoảng 526 tỷ won, chia thành nhóm đào tạo nhân tài tương lai và nhóm đổi mới.",
          "Tiền chảy về nhóm, không chảy về cá nhân. Vì vậy khi tìm lab, câu hỏi đầu tiên nên là nhóm này có thuộc BK21 không, và mức trả cho nghiên cứu sinh nước ngoài là bao nhiêu. Có trường còn có suất BK SRS miễn học phí kỳ đầu cho 10 tân nghiên cứu sinh nước ngoài trong nhóm."
        ]
      },
      {
        heading: "Học bổng toàn phần của trường: SPF và KPS",
        paragraphs: [
          "**SPF** của SNU dành cho giảng viên đại học ở nước đang phát triển chưa có bằng tiến sĩ, khoảng 8 suất mỗi kỳ. Gói gồm miễn học phí 6 học kỳ, 1,5 đến 2 triệu won mỗi tháng trong 3 đến 4 năm, vé máy bay và bảo hiểm y tế.",
          "KAIST đi hướng khác: **94% sinh viên quốc tế** sau đại học nhận học bổng của trường, gồm miễn học phí và sinh hoạt phí tối thiểu, chia thành KGPS và KPS cho nghiên cứu sinh tiến sĩ. Học phí một năm ở đây là 19.118.000 won, nên phần được miễn là khoản lớn nhất."
        ]
      },
      {
        heading: "Trợ giảng, RA và cách chọn lab",
        paragraphs: [
          "Tiền trợ giảng và RA không tự đến, bạn phải thương lượng với giáo sư hướng dẫn. Hãy hỏi bằng văn bản trước khi nhận offer."
        ],
        items: [
          "- Hỏi rõ mức trả hàng tháng, số giờ và việc có được gia hạn qua từng học kỳ hay không.",
          "- Kiểm tra nhóm có thuộc BK21 không, vì chênh lệch giữa có và không có có thể gấp đôi.",
          "- Hỏi tỉ lệ nghiên cứu sinh nước ngoài tốt nghiệp đúng hạn, đây là dấu hiệu thực tế hơn bảng xếp hạng.",
          "- Đọc điều kiện hoàn trả nếu bạn bỏ học giữa chương trình."
        ]
      }
    ],
    faq: [
      {
        q: "Học tiến sĩ ở Hàn có đủ sống bằng học bổng không?",
        a: "Thường đủ nếu bạn nằm trong nhóm BK21 hoặc có học bổng toàn phần của trường. Mức 1,6 triệu won mỗi tháng cộng tiền trợ giảng khoảng 400.000 won là mức sống được ở Daejeon, chật vật hơn ở Seoul. Nếu chỉ có tiền đề tài không đều, bạn nên chuẩn bị thêm 6 tháng chi phí dự phòng."
      },
      {
        q: "Có cần bằng thạc sĩ mới xin được học bổng tiến sĩ không?",
        a: "Phần lớn chương trình tiến sĩ yêu cầu bằng thạc sĩ, nhưng một số nhận sinh viên tích hợp thạc sĩ lên tiến sĩ ngay sau đại học. Với nhóm BK21, sinh viên tích hợp vẫn được tính vào chỉ tiêu và nhận tiền như nghiên cứu sinh, nên hãy hỏi giáo sư về đường này nếu bạn muốn rút ngắn thời gian."
      },
      {
        q: "SPF có dành cho người Việt không?",
        a: "Có, miễn là bạn đang là giảng viên một trường đại học lớn ở Việt Nam và chưa có bằng tiến sĩ. Điều kiện này loại phần lớn ứng viên tự do, vì chương trình nhắm vào việc đào tạo đội ngũ giảng viên cho các nước đang phát triển. Nếu bạn chỉ vừa tốt nghiệp thạc sĩ, hãy nhắm học bổng của trường hoặc BK21."
      }
    ],
    sources: [
      {
        title: "BK21 FOUR scholarship and research support - Chonnam National University",
        url: "https://bk21.jnu.ac.kr/bk21/6446/subview.do"
      },
      {
        title: "BrainKorea21 Four programme overview - National Research Foundation",
        url: "https://bk21four.nrf.re.kr"
      },
      {
        title: "SNU President Fellowship and GSFS - SNU Admissions",
        url: "https://en-cdn.snu.ac.kr/admission/graduate/scholarships/before_application"
      },
      {
        title: "KAIST Scholarship for international graduate students - KAIST Admissions",
        url: "https://admission.kaist.ac.kr/intl-graduate/FinancialSupport/Scholarship/KAISTScholarship"
      },
      {
        title: "KU Graduate School scholarships for international students - Korea University",
        url: "https://graduate2.korea.ac.kr/scholarship/scholarships.html"
      }
    ],
    cta: {
      href: "/hoc-bong",
      label: "Xem các bài về học bổng"
    }
  },
  {
    slug: "hoc-bong-ngan-han-trai-he",
    category: "hoc-bong",
    title: "Học bổng ngắn hạn, trại hè và khóa tiếng Hàn có học bổng",
    description: "Trại hè Yonsei giảm 1 triệu won học phí cộng 900.000 won nhà ở, khóa tiếng Hàn SNU có thể miễn 100% cấp tiếp theo. Ai được xét và cần chuẩn bị gì.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Học bổng ngắn hạn và trại hè có đáng để xin không?",
        paragraphs: [
          "Đáng xin, nhưng cần hiểu đúng bản chất. Học bổng ngắn hạn gần như chỉ giảm học phí của khóa học, không trả sinh hoạt phí và không đủ để bạn sống ở Hàn. Giá trị thật nằm ở trải nghiệm lớp học, thư giới thiệu của giáo sư và việc bạn biết mình có hợp môi trường hay không.",
          "Với khóa tiếng Hàn, học bổng lại có giá trị thực tế hơn: miễn một học kỳ học phí là khoản vài triệu won. Chứng chỉ **TOPIK** bạn đạt được còn dùng tiếp cho hồ sơ du học dài hạn."
        ]
      },
      {
        heading: "Những chương trình nào đang có học bổng?",
        paragraphs: [
          "Bảng dưới đây tóm tắt bốn chương trình phổ biến với người Việt, theo trang chính thức của từng trường. Mức hỗ trợ đổi theo kỳ, nên đọc lại điều kiện trước khi nộp."
        ],
        table: {
          head: [
            "Chương trình",
            "Mức hỗ trợ",
            "Điều kiện chính"
          ],
          rows: [
            [
              "Trại hè Yonsei, học bổng Kim Suk-Hi",
              "1.000.000 won học phí và 900.000 won nhà ở",
              "Học 2 đến 3 môn, chứng minh thu nhập gia đình"
            ],
            [
              "Khóa tiếng Hàn SNU",
              "100% học phí cấp tiếp theo",
              "5 cấp liên tiếp đạt điểm danh hoàn hảo hoặc danh dự"
            ],
            [
              "Khóa tiếng Hàn Hongik",
              "30% học phí và nhà ở",
              "Hoàn thành 2 học kỳ với điểm từ 4 trở lên"
            ],
            [
              "GKS, năm dự bị tiếng Hàn",
              "Học phí và sinh hoạt phí",
              "Trúng tuyển GKS, đạt TOPIK 3 trong năm đầu"
            ]
          ]
        }
      },
      {
        heading: "Trại hè Yonsei: ai được xét học bổng?",
        paragraphs: [
          "Học bổng **Kim Suk-Hi** của trại hè Yonsei dành cho sinh viên đóng học phí, tức người tự nộp chứ không đi theo diện trao đổi có trường nhà trả tiền. Bạn phải đăng ký 2 đến 3 môn trong kỳ hè thì mới đủ điều kiện.",
          "Hồ sơ gồm tờ khai thu nhập của bố mẹ, bài luận giải thích lý do cần hỗ trợ và thư giới thiệu của giáo sư. Tổng học bổng không vượt quá học phí, và kết quả chỉ thông báo cho người được chọn qua email."
        ]
      },
      {
        heading: "Khóa tiếng Hàn: chỗ dễ có học bổng nhất",
        paragraphs: [
          "Trung tâm tiếng Hàn của SNU thưởng **100% học phí** cấp tiếp theo cho học viên hoàn thành 5 cấp liên tiếp với điểm danh hoàn hảo hoặc danh dự. Ngoài ra học viên có điểm cao và được giáo viên giới thiệu có thể nhận 300.000 won.",
          "Hongik giảm 30% học phí và nhà ở cho người hoàn thành từ 2 học kỳ tại viện ngôn ngữ của trường với điểm 4 trở lên. Đây là mức nhỏ, nhưng cộng với học phí khóa tiếng vốn đã thấp hơn đại học, chi phí thực giảm đáng kể."
        ]
      },
      {
        heading: "Cần chuẩn bị gì trước khi đăng ký?",
        paragraphs: [
          "Ba việc dưới đây quyết định bạn có dùng được học bổng hay không. Cả ba đều phải làm trước khi đóng tiền."
        ],
        items: [
          "- Kiểm tra loại **visa**: khóa tiếng Hàn dài hạn cần visa D-4, trại hè ngắn thường đi diện miễn thị thực.",
          "- Đọc chính sách hoàn tiền, vì học bổng công bố sau khi bạn đã đóng học phí.",
          "- Nộp hồ sơ học bổng cùng hạn với hồ sơ khóa học, không chờ có kết quả nhập học.",
          "- Giữ lại biên lai và thư xác nhận để đối chiếu khi nhận tiền hoàn."
        ]
      }
    ],
    faq: [
      {
        q: "Học bổng trại hè có trả tiền vé máy bay không?",
        a: "Không. Học bổng của trại hè Yonsei chỉ gồm học phí và phí nhà ở, tối đa bằng học phí bạn đã đóng. Vé máy bay, ăn uống và chi tiêu cá nhân bạn tự lo. Hãy tính tổng chi phí chuyến đi trước khi nộp, đừng chỉ nhìn con số học bổng."
      },
      {
        q: "Không có TOPIK thì có xin được học bổng khóa tiếng Hàn không?",
        a: "Được, vì phần lớn học bổng của khóa tiếng Hàn xét theo kết quả học trong lớp chứ không theo chứng chỉ đầu vào. SNU xét chuỗi 5 cấp đạt điểm danh hoàn hảo hoặc danh dự, Hongik xét điểm trung bình từ 4 trở lên sau 2 học kỳ. Bạn vẫn cần chứng chỉ TOPIK nếu muốn dùng kết quả cho hồ sơ du học."
      },
      {
        q: "Có nên đi trại hè để tăng cơ hội học bổng dài hạn?",
        a: "Có ích nhưng đừng coi là đường tắt. Trại hè giúp bạn có thư giới thiệu, làm quen giáo sư và biết mình có hợp với trường, những thứ hồ sơ dài hạn đánh giá cao. Tuy nhiên học bổng dài hạn vẫn xét theo bảng điểm và chứng chỉ, nên đừng đánh đổi học kỳ chính ở nhà để đi trại hè."
      }
    ],
    sources: [
      {
        title: "YISS scholarships - Yonsei International Summer School",
        url: "https://summer.yonsei.ac.kr/summer/application/scholarships.do"
      },
      {
        title: "Korean Language Course scholarships - Seoul National University",
        url: "https://en.snu.ac.kr/admission/language/scholarships"
      },
      {
        title: "Hongik Global Scholarship, Korean Language Scholarship - Hongik University",
        url: "https://www.hongik.ac.kr/en/academics/hongik-global-scholarship.do"
      },
      {
        title: "Undergraduate Scholarships including GKS - Seoul National University",
        url: "https://en.snu.ac.kr/admission/undergraduate/scholarships/before_admission"
      }
    ],
    cta: {
      href: "/hoc-bong",
      label: "Xem các bài về học bổng"
    }
  },
  {
    slug: "hoc-bong-nghe-thuat-han-quoc",
    category: "hoc-bong",
    title: "Học bổng ngành nghệ thuật, thiết kế, âm nhạc ở Hàn Quốc",
    description: "K-Arts có học phí 4,8 triệu won một năm và 61% sinh viên nhận học bổng; Hongik giảm 100% cho GPA 4,0; AMA+ trả toàn phần cho người nước ngoài.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Học bổng ngành nghệ thuật ở Hàn có dễ hơn ngành khác không?",
        paragraphs: [
          "Ngành nghệ thuật ở Hàn dễ hơn ở học phí nhưng khó ở đầu vào. Trường công lập như **K-Arts** giữ học phí 4,8 triệu won một năm và đóng băng suốt 18 năm, nên khoản cần bù vốn đã nhỏ. Đổi lại bạn phải qua vòng thi thực hành và portfolio, nơi tỉ lệ chọi cao hơn ngành thường.",
          "Với người nước ngoài, con đường rõ nhất là **AMA+** của K-Arts, học bổng toàn phần do chính phủ tài trợ, và bảng giảm học phí theo GPA của **Hongik**, trường đứng đầu về thiết kế và mỹ thuật. Cả hai đều xét hồ sơ tác phẩm trước tiên."
        ]
      },
      {
        heading: "So sánh các nguồn hỗ trợ chính",
        paragraphs: [
          "Bảng dưới đây lấy số từ trang tài chính của K-Arts và trang học bổng Hongik. Các mức này áp dụng cho sinh viên quốc tế trừ khi có ghi chú."
        ],
        table: {
          head: [
            "Trường hoặc chương trình",
            "Mức hỗ trợ",
            "Điều kiện"
          ],
          rows: [
            [
              "K-Arts, học bổng chung",
              "61% sinh viên có học bổng, bình quân 1.439.452 won",
              "Theo thành tích, hoàn cảnh hoặc tài năng"
            ],
            [
              "AMA+ của K-Arts",
              "Toàn phần, 800.000 won/tháng, vé máy bay",
              "Người nước ngoài, xét hồ sơ nghệ thuật"
            ],
            [
              "Hongik, học bổng GPA",
              "100% học phí khi GPA từ 4,0",
              "Tối thiểu 12 tín chỉ học kỳ trước"
            ],
            [
              "Hongik, học bổng tiếng Hàn",
              "50 đến 70% học phí và nhà ở",
              "TOPIK 4, 5 hoặc 6 khi nhập học"
            ],
            [
              "Hyundai Chung Mong-Koo",
              "Theo chương trình của quỹ",
              "Tài năng cổ điển và ballet"
            ]
          ]
        }
      },
      {
        heading: "AMA+ là gì và trả những gì?",
        paragraphs: [
          "AMA+ (Art Major Asian plus) là chương trình học bổng toàn phần của K-Arts dành cho sinh viên nghệ thuật châu Á. Gói gồm vé máy bay khứ hồi, 800.000 won mỗi tháng, miễn toàn bộ học phí, 200.000 won hỗ trợ nhập cảnh và tối đa 1 triệu won cho luận văn tốt nghiệp.",
          "Chương trình còn trả 100.000 won mỗi tháng cho chứng chỉ tiếng Hàn năm đầu, bảo hiểm y tế quốc gia và 6 tháng học tiếng cấp tốc trước khi vào học. Hồ sơ nộp theo hướng dẫn công bố vào tháng 4 hàng năm."
        ]
      },
      {
        heading: "Hongik giảm theo GPA và TOPIK thế nào?",
        paragraphs: [
          "Hongik chia mức giảm theo GPA học kỳ trước: từ 4,0 trở lên được miễn toàn bộ học phí, 3,5 đến dưới 4,0 giảm 80%, 3,0 đến dưới 3,5 giảm 60%, 2,5 đến dưới 3,0 giảm 40%, và 2,0 đến dưới 2,5 nhận 1,2 triệu won. Cần tối thiểu 12 tín chỉ trong kỳ trước.",
          "Với tiếng Hàn, tân sinh viên có TOPIK 4 được giảm 50% học phí và nhà ở, TOPIK 5 là 60%, TOPIK 6 là 70%, nhưng chỉ một học kỳ ở cơ sở Seoul. Riêng ngành kiến trúc và mỹ thuật cần TOPIK 5 trở lên."
        ]
      },
      {
        heading: "Chuẩn bị hồ sơ nghệ thuật cần gì?",
        paragraphs: [
          "Điểm khác biệt lớn nhất so với hồ sơ ngành thường là portfolio và vòng thi thực hành. Bốn việc dưới đây nên làm trước khi mở đơn."
        ],
        items: [
          "- Dựng portfolio 10 đến 15 tác phẩm theo đúng yêu cầu của khoa, không nộp ảnh chụp vội.",
          "- Đặt mục tiêu TOPIK 4, riêng mỹ thuật và kiến trúc nên nhắm TOPIK 5 để đủ điều kiện học bổng.",
          "- Chuẩn bị bài thi thực hành theo đề mẫu của năm trước, vì thời gian thi thường rất ngắn.",
          "- Kiểm lại học phí và hạn nộp trên trang tuyển sinh trước khi tính ngân sách."
        ]
      }
    ],
    faq: [
      {
        q: "Học phí trường nghệ thuật ở Hàn có cao hơn ngành thường không?",
        a: "Trường công như K-Arts thấp hơn nhiều: 4,8 triệu won một năm, so với mức trung bình 7,1 triệu won của đại học tư. Trường tư nổi tiếng về thiết kế như Hongik thì cao hơn, nên học bổng theo GPA quyết định chi phí thực bạn phải trả."
      },
      {
        q: "AMA+ có yêu cầu kinh nghiệm triển lãm không?",
        a: "Hướng dẫn của chương trình tập trung vào hồ sơ nghệ thuật và tiềm năng phát triển, không nêu yêu cầu phải có triển lãm cá nhân. Tuy vậy, tác phẩm đã tham gia triển lãm hoặc đoạt giải vẫn là lợi thế khi so với ứng viên cùng trình độ. Hãy đọc hướng dẫn tuyển sinh của năm bạn nộp để biết chi tiết."
      },
      {
        q: "Không có TOPIK thì có học được ngành nghệ thuật không?",
        a: "Có, vì AMA+ có 6 tháng học tiếng Hàn cấp tốc trước khi vào học và nhiều chương trình dạy bằng tiếng Anh ở bậc sau đại học. Tuy nhiên bậc đại học học bằng tiếng Hàn gần như bắt buộc TOPIK 3 trở lên, và học bổng tiếng Hàn của Hongik chỉ xét từ TOPIK 4."
      }
    ],
    sources: [
      {
        title: "Tuition, grants and scholarships - Korea National University of Arts",
        url: "https://www.karts.ac.kr/en/karts/finance.do"
      },
      {
        title: "AMA+ Art Major Asian plus scholarship - Korea National University of Arts",
        url: "https://www.karts.ac.kr/en/karts/ama.do"
      },
      {
        title: "Hongik Global Scholarship - Hongik University",
        url: "https://www.hongik.ac.kr/en/academics/hongik-global-scholarship.do"
      },
      {
        title: "Hyundai Motor Chung Mong-Koo Foundation scholarship introduction",
        url: "https://www.cmkfoundation-scholarship.org/intro"
      }
    ],
    cta: {
      href: "/hoc-bong",
      label: "Xem các bài về học bổng"
    }
  },
  {
    slug: "hoc-bong-tieng-han-mien-phi",
    category: "hoc-bong",
    title: "Học tiếng Hàn miễn phí: Sejong, KIIP và học bổng ngôn ngữ",
    description: "Ba con đường học tiếng Hàn gần như không tốn học phí: lớp Sejong, chương trình KIIP ở Hàn và học bổng ngôn ngữ của trường đại học. Điều kiện và cách đăng ký.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Học tiếng Hàn miễn phí ở đâu?",
        paragraphs: [
          "Có ba con đường chính. **Lớp Sejong** (세종학당) do chính phủ Hàn tài trợ, học phí thấp và có cả lớp online. **KIIP** (사회통합프로그램) của Bộ Tư pháp dành cho người cư trú hợp pháp tại Hàn, tổng 415 giờ học tiếng Hàn. **Học bổng ngôn ngữ** của trường đại học thì tuỳ trường, thường gắn với điểm TOPIK.",
          "Điểm chung của cả ba là bạn vẫn phải trả tiền sách và đi lại, và vẫn phải thi TOPIK nếu muốn có chứng chỉ dùng cho du học hay xin việc. Không kênh nào cấp thẳng chứng chỉ năng lực thay cho TOPIK."
        ],
        table: {
          head: [
            "Kênh",
            "Ai học được",
            "Chi phí thực tế"
          ],
          rows: [
            [
              "Sejong (세종학당)",
              "Mọi người, không cần cư trú tại Hàn",
              "Học phí thấp, có lớp online mở"
            ],
            [
              "KIIP (사회통합프로그램)",
              "Người đã đăng ký cư trú hợp pháp tại Hàn",
              "Thấp, mức thu do cơ sở quy định"
            ],
            [
              "Học bổng ngôn ngữ của trường",
              "Ứng viên được trường nhận",
              "Giảm hoặc miễn học phí lớp tiếng"
            ]
          ]
        }
      },
      {
        heading: "Sejong: lớp gần như miễn phí ở Việt Nam và trên mạng",
        paragraphs: [
          "Sejong là mạng lưới lớp tiếng Hàn do chính phủ Hàn tài trợ qua Quỹ Sejong, mở tại các trường đại học và trung tâm văn hoá ở nhiều nước, trong đó có Việt Nam. Học phí thường thấp hơn học viện tư, nhưng không phải lúc nào cũng bằng 0. Bạn cần làm bài kiểm tra xếp lớp trước khi vào học.",
          "Kênh online mở cho người ở bất kỳ đâu: **Online Sejong** (iksi.or.kr) tuyển sinh theo từng kỳ, còn **Nuri Sejong** (nuri.iksi.or.kr) có học liệu, bài luyện và bài kiểm tra trình độ dùng tự do. Bắt đầu từ đây nếu chưa có điều kiện đến lớp."
        ]
      },
      {
        heading: "KIIP: 415 giờ học tiếng Hàn ở Hàn Quốc",
        paragraphs: [
          "KIIP do Bộ Tư pháp Hàn vận hành, dành cho người nước ngoài cư trú hợp pháp. Chương trình gồm các bậc 0 đến 4 về tiếng Hàn và văn hoá, tổng **415 giờ**, cộng bậc 5 về hiểu xã hội Hàn khoảng 70 giờ.",
          "Hoàn thành KIIP được dùng cho hồ sơ thường trú F-5, cho điểm tiếng Hàn trong hệ thống F-2, và một số trường đại học chấp nhận chứng nhận này thay cho yêu cầu tiếng Hàn. Học phí thấp nhưng không miễn hoàn toàn, mức thu do cơ sở đào tạo quy định. Đăng ký và xem cơ sở gần nhất trên socinet.go.kr."
        ]
      },
      {
        heading: "Học bổng ngôn ngữ của trường đại học",
        paragraphs: [
          "Nhiều trường Hàn có học viện tiếng Hàn riêng và dùng điểm TOPIK làm điều kiện giảm học phí cho khoá tiếng lẫn năm nhất. Mức giảm và điều kiện khác nhau theo trường, có trường chỉ áp dụng cho học viên đăng ký trọn khoá.",
          "Cách kiểm tra nhanh: vào trang của văn phòng phụ trách sinh viên quốc tế, tìm mục học bổng cho sinh viên mới, đọc kỹ yêu cầu TOPIK và thời hạn. Đừng dựa vào bài đăng nhóm du học, vì mức giảm đổi mỗi kỳ."
        ]
      },
      {
        heading: "Lộ trình 12 tháng không tốn học phí",
        paragraphs: [
          "Kế hoạch dưới đây giả định bạn tự học 1-2 giờ mỗi ngày và chỉ trả tiền sách, đi lại, lệ phí thi."
        ],
        items: [
          "- Tháng 1-2: học bảng chữ cái và phát âm bằng học liệu mở trên Nuri Sejong.",
          "- Tháng 3-5: vào một lớp Sejong gần nhất, hoặc lớp online nếu nơi bạn ở không có lớp offline.",
          "- Tháng 6: thi TOPIK I lấy 2급 làm mốc, dùng đề thi thử trên topik.go.kr.",
          "- Tháng 7-10: học lên TOPIK II, mục tiêu 3급, song song tìm học bổng của 3-5 trường.",
          "- Tháng 11-12: nộp hồ sơ học bổng và giữ một phương án dự phòng có học phí thấp."
        ]
      }
    ],
    faq: [
      {
        q: "Học online miễn phí có được cấp chứng chỉ không?",
        a: "Online Sejong cấp giấy hoàn thành khoá, nhưng giấy này không thay được TOPIK. Chứng chỉ năng lực tiếng Hàn dùng cho du học, visa và xin việc vẫn là TOPIK do NIIED tổ chức. KIIP thì có chứng nhận hoàn thành từng bậc, dùng cho hồ sơ cư trú."
      },
      {
        q: "Người ở Việt Nam học KIIP được không?",
        a: "Không. KIIP yêu cầu bạn đã đăng ký cư trú và đang sống hợp pháp tại Hàn, học tại cơ sở được chỉ định. Ở Việt Nam, con đường tương đương là lớp Sejong, lớp tiếng Hàn của trường đại học, hoặc khoá online của Quỹ Sejong."
      },
      {
        q: "Không có TOPIK thì có xin được học bổng tiếng Hàn không?",
        a: "Có, nhưng ít. Phần lớn học bổng của trường gắn với TOPIK 3 trở lên; một số quỹ vẫn nhận ứng viên chưa có TOPIK nếu bài luận và kế hoạch học đủ thuyết phục. Thi thử trước để biết mình đang ở đâu."
      }
    ],
    sources: [
      {
        title: "사회통합프로그램 과정 및 이수시간 - 법무부 사회통합정보망",
        url: "https://www.socinet.go.kr/soci/contents/PgmCosCopl.jsp?q_global_menu_id=S_SIP_SUB02"
      },
      {
        title: "Nuri King Sejong Institute - King Sejong Institute Foundation",
        url: "https://nuri.iksi.or.kr/"
      },
      {
        title: "Online King Sejong Institute - King Sejong Institute Foundation",
        url: "https://www.iksi.or.kr/lms/main/main.do"
      },
      {
        title: "TOPIK - IIG Việt Nam",
        url: "https://iigvietnam.com/vi/bai-thi/topik"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "hoc-bong-sau-dai-hoc-my-thac-si",
    category: "hoc-bong",
    title: "Học bổng thạc sĩ: Hàn Quốc, Nhật, Đài hay châu Âu?",
    description: "So sánh học bổng thạc sĩ cho người Việt: GKS-G của Hàn, MEXT của Nhật, học bổng Bộ Giáo dục Đài và Erasmus Mundus của châu Âu. Mức tiền và điều kiện.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Nên học thạc sĩ ở đâu?",
        paragraphs: [
          "Không có câu trả lời chung. **Hàn Quốc** mạnh về học bổng toàn phần và ngành kỹ thuật; Nhật trả sinh hoạt phí cao; Đài yêu cầu thấp và gần Việt Nam; châu Âu trả trợ cấp nhưng cạnh tranh theo từng chương trình. Chọn theo ngôn ngữ bạn học được, đừng chọn theo bảng xếp hạng.",
          "Chi phí thật của một khoá thạc sĩ gồm học phí, chỗ ở và bảo hiểm. Học bổng toàn phần xử lý cả ba; học bổng một phần thường chỉ xử lý học phí, phần còn lại bạn tự lo."
        ],
        table: {
          head: [
            "Nơi học",
            "Học phí",
            "Sinh hoạt phí",
            "Điểm cần biết"
          ],
          rows: [
            [
              "Hàn Quốc (GKS-G)",
              "Miễn toàn bộ",
              "Có trợ cấp hằng tháng",
              "2.000 suất cho bậc sau đại học năm 2026"
            ],
            [
              "Nhật (MEXT)",
              "Miễn toàn bộ",
              "143.000-145.000 yên/tháng",
              "Thi viết và phỏng vấn ở đại sứ quán"
            ],
            [
              "Đài (MOE)",
              "Hỗ trợ có trần",
              "Trợ cấp hằng tháng",
              "Nộp qua văn phòng đại diện Đài"
            ],
            [
              "châu Âu (Erasmus Mundus)",
              "Miễn học phí tham gia",
              "Trợ cấp sinh hoạt",
              "Hạn nộp tháng 10 đến tháng 1"
            ]
          ]
        }
      },
      {
        heading: "Hàn Quốc: GKS-G có gì?",
        paragraphs: [
          "**GKS-G** 2026 dự kiến tiếp nhận 2.000 học viên sau đại học, theo hai đường: qua đại sứ quán Hàn tại nước bạn, hoặc nộp thẳng cho trường được chỉ định. Học bổng gồm học phí, sinh hoạt phí, vé máy bay và bảo hiểm.",
          "Đường đại sứ quán cạnh tranh theo từng nước; đường trường phụ thuộc chỉ tiêu của trường và ngành. Hồ sơ cần kế hoạch học tập, thư giới thiệu và chứng chỉ tiếng, trong đó TOPIK 3 trở lên là lợi thế rõ rệt."
        ]
      },
      {
        heading: "Nhật: MEXT trả bao nhiêu?",
        paragraphs: [
          "Học bổng **MEXT** trả 143.000 đến 145.000 yên mỗi tháng cho nghiên cứu sinh và học viên cao học, miễn học phí và có vé máy bay khứ hồi. Mức cho bậc đại học thấp hơn, khoảng 117.000 yên một tháng.",
          "Bạn nộp qua đại sứ quán Nhật, có thi viết và phỏng vấn, hoặc qua trường nếu trường có chỉ tiêu. Yêu cầu tiếng Nhật tuỳ ngành; nhiều chương trình dạy bằng tiếng Anh vẫn đòi chứng chỉ tiếng Anh."
        ]
      },
      {
        heading: "Đài và châu Âu khác gì?",
        paragraphs: [
          "Học bổng của Bộ Giáo dục Đài trả sinh hoạt phí hằng tháng và hỗ trợ học phí, nộp qua văn phòng đại diện Đài tại Việt Nam. Thủ tục gọn hơn GKS, nhưng phần hỗ trợ học phí có trần nên vẫn phải tính tiền chênh.",
          "Erasmus Mundus của EU là chương trình thạc sĩ liên kết nhiều trường: học bổng trả chi phí tham gia, đi lại, visa và trợ cấp sinh hoạt. Hạn nộp thường từ tháng 10 đến tháng 1 cho khoá năm sau, học 1-2 năm, giảng dạy bằng tiếng Anh."
        ]
      },
      {
        heading: "Chọn thế nào cho đúng hồ sơ của bạn?",
        paragraphs: [
          "Bốn tiêu chí nên cân trước khi nộp: ngôn ngữ bạn đủ mạnh, thời gian học, khả năng ở lại làm việc sau tốt nghiệp, và mức tiền thực nhận sau khi trừ chi phí sống."
        ],
        items: [
          "- Tiếng Anh tốt, muốn học ở nhiều nước trong 1-2 năm: Erasmus Mundus.",
          "- Muốn gần Việt Nam, chi phí thấp, thủ tục gọn: Đài.",
          "- Muốn ở lại làm việc sau khi học: Hàn hoặc Nhật, nhưng phải tính visa và tiếng bản địa.",
          "- Cần học phí bằng 0 và có phòng thí nghiệm phù hợp: GKS-G đường trường."
        ]
      }
    ],
    faq: [
      {
        q: "Học bổng nào dễ xin nhất?",
        a: "Không có cái nào dễ. Đài và vài chương trình châu Âu có thủ tục gọn hơn nhưng số suất ít. GKS-G nhiều suất hơn nhưng cạnh tranh theo nước và theo trường, nên chọn đường phù hợp với hồ sơ của bạn thay vì nộp tràn."
      },
      {
        q: "Có cần biết tiếng bản địa không?",
        a: "Không bắt buộc với chương trình dạy bằng tiếng Anh, nhưng thiếu tiếng bản địa sẽ khó xin việc sau khi tốt nghiệp. Nhiều chương trình của MEXT và GKS có phần học tiếng trong năm đầu, nên tính thời gian đó vào kế hoạch."
      },
      {
        q: "Nộp nhiều học bổng cùng lúc được không?",
        a: "Được, nhưng phải đọc điều kiện loại trừ. Học bổng toàn phần thường không cho nhận trùng, và một số chương trình yêu cầu bạn xác nhận không có nguồn tài trợ khác. Nộp song song một học bổng toàn phần và một học bổng của trường là cách an toàn."
      }
    ],
    sources: [
      {
        title: "2026 GKS-G Application Guidelines - Study in Korea (NIIED)",
        url: "https://www.studyinkorea.go.kr/ko/plan/gksNoticeRead.do?bbsId=BBSMSTR_000000000461&nttId=4420"
      },
      {
        title: "Japanese Government (MEXT) Scholarship - Study in Japan",
        url: "https://www.studyinjapan.go.jp/en/planning/scholarships/mext-scholarships"
      },
      {
        title: "Erasmus Mundus Joint Masters - European Commission",
        url: "https://erasmus-plus.ec.europa.eu/opportunities/individuals/students/erasmus-mundus-joint-masters"
      },
      {
        title: "Study in Taiwan - Ministry of Education Taiwan",
        url: "https://www.studyintaiwan.org/"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "sai-lam-khi-san-hoc-bong-han",
    category: "hoc-bong",
    title: "7 lỗi khi săn học bổng Hàn và cách sửa",
    description: "Bảy lỗi khiến hồ sơ học bổng Hàn bị loại từ vòng giấy tờ: nộp sát hạn, chọn sai đường, thiếu TOPIK, thư giới thiệu chung chung. Cách sửa từng lỗi.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Lỗi nào khiến hồ sơ bị loại sớm nhất?",
        paragraphs: [
          "Lỗi nặng nhất là **nộp sát hạn và không đọc guideline**: hồ sơ thiếu giấy tờ, sai mẫu, hoặc chọn sai đường nộp nên bị loại trước khi ai đó đọc bài luận. Nhóm lỗi thứ hai là hồ sơ tiếng: không có TOPIK, chứng chỉ hết hạn, hoặc điểm thấp hơn mức trường yêu cầu."
        ],
        items: [
          "- Nộp trong 48 giờ cuối, không còn thời gian sửa lỗi giấy tờ.",
          "- Đọc bài đăng trên nhóm du học thay vì đọc guideline chính thức.",
          "- Chọn sai đường: nộp trường trong khi chỉ tiêu đi qua đại sứ quán.",
          "- Không có TOPIK hoặc chứng chỉ tiếng Anh còn hạn.",
          "- Thư giới thiệu chung chung, không nói được việc bạn đã làm.",
          "- Kế hoạch học tập không gắn với giảng viên hay phòng thí nghiệm nào.",
          "- Không kiểm tra hồ sơ công chứng, dịch thuật trước khi gửi."
        ]
      },
      {
        heading: "Vì sao nộp sát hạn lại mất suất?",
        paragraphs: [
          "Học bổng Hàn thường có hai đường: qua đại sứ quán Hàn tại nước bạn, hoặc nộp thẳng cho trường được chỉ định. Mỗi đường có hạn riêng, mẫu đơn riêng và cách nộp riêng; nộp sai đường thì hồ sơ không được chuyển sang đường còn lại.",
          "Cổng nộp cũng đóng khi hết chỗ, không chờ đến hạn cuối. Với các kỳ thi lấy chứng chỉ tiếng, cơ quan tổ chức tại Việt Nam cũng đóng đăng ký sớm hơn ngày thi khá lâu, nên đặt lịch thi trước khi lên kế hoạch hồ sơ."
        ]
      },
      {
        heading: "Thiếu TOPIK thì mất bao nhiêu cơ hội?",
        paragraphs: [
          "TOPIK không phải điều kiện duy nhất, nhưng là bộ lọc rẻ nhất mà hội đồng dùng. Ở nhiều chương trình, **TOPIK 3** là mức tối thiểu để được xét, và **TOPIK 4** trở lên mới có điểm cộng rõ ràng.",
          "Nếu bạn học bằng tiếng Anh, chứng chỉ tiếng Anh thay được phần nào, nhưng đừng để cả hai loại cùng thiếu. Chọn một hướng, thi lấy một chứng chỉ còn hạn ít nhất hai năm, rồi mới viết bài luận."
        ]
      },
      {
        heading: "Chọn trường theo bảng xếp hạng có sai không?",
        paragraphs: [
          "Không sai, nhưng chưa đủ. Đường nộp thẳng vào trường phụ thuộc chỉ tiêu của từng khoa, và một trường hạng cao có thể có ít suất hơn trường hạng giữa nhưng cùng ngành. Đọc danh sách trường nhận học bổng trước, rồi mới xếp hạng chúng.",
          "Yếu tố quyết định thường là sự khớp giữa kế hoạch học tập và giảng viên hướng dẫn. Một email hỏi thăm tử tế gửi trước ba tháng có giá trị hơn một bài luận nêu tên trường mà không nêu ai."
        ]
      },
      {
        heading: "Bảng lỗi và cách sửa",
        paragraphs: [
          "Dùng bảng dưới như danh sách kiểm trước khi bấm gửi. Mỗi dòng là một lỗi đã làm hỏng hồ sơ của người khác."
        ],
        table: {
          head: [
            "Lỗi",
            "Dấu hiệu",
            "Cách sửa"
          ],
          rows: [
            [
              "Nộp muộn",
              "Còn dưới 3 ngày mà chưa công chứng",
              "Chốt hồ sơ sớm 2 tuần, gửi bản nháp cho người đọc"
            ],
            [
              "Sai đường nộp",
              "Nộp trường nhưng chỉ tiêu nằm ở đại sứ quán",
              "Đọc lại mục application track trong guideline"
            ],
            [
              "Thiếu tiếng",
              "Không có TOPIK, chứng chỉ sắp hết hạn",
              "Thi TOPIK trước, chứng chỉ còn hạn 2 năm"
            ],
            [
              "Thư giới thiệu yếu",
              "Thư khen chung, không có ví dụ",
              "Đưa người viết 1 trang thành tích kèm số liệu"
            ],
            [
              "Kế hoạch mơ hồ",
              "Không nêu giảng viên, phòng thí nghiệm",
              "Nêu 2-3 người và lý do khớp hướng nghiên cứu"
            ]
          ]
        }
      }
    ],
    faq: [
      {
        q: "Nộp học bổng khi chưa có TOPIK được không?",
        a: "Được với một số chương trình dạy bằng tiếng Anh, nhưng bạn sẽ cạnh tranh yếu hơn. Nếu còn thời gian, thi TOPIK I trước để có mốc 2급 trong hồ sơ, rồi thi lên TOPIK II sau. Đừng để trống cả hai loại chứng chỉ."
      },
      {
        q: "Có nên nộp cả đường đại sứ quán và đường trường?",
        a: "Không, mỗi ứng viên chỉ được chọn một đường trong cùng một kỳ. Nộp cả hai sẽ bị loại. Hãy đọc chỉ tiêu từng đường, chọn đường mà hồ sơ của bạn mạnh hơn, và giữ đường còn lại cho kỳ sau."
      },
      {
        q: "Thư giới thiệu cần mấy thư?",
        a: "Thường hai thư, từ giảng viên hoặc người quản lý trực tiếp. Chất lượng quan trọng hơn số lượng: một thư nêu được việc bạn đã làm và kết quả cụ thể có giá trị hơn ba thư khen chung. Xin thư sớm ít nhất một tháng."
      }
    ],
    sources: [
      {
        title: "2026 GKS-G Application Guidelines - Study in Korea (NIIED)",
        url: "https://www.studyinkorea.go.kr/ko/plan/gksNoticeRead.do?bbsId=BBSMSTR_000000000461&nttId=4420"
      },
      {
        title: "시험 소개 및 등급 - TOPIK",
        url: "https://www.topik.go.kr/HMENU0/HMENU00016.do"
      },
      {
        title: "Thông báo kỳ thi TOPIK 109 - IIG Việt Nam",
        url: "https://online.iigvietnam.com/vi/news/thong-bao-ky-thi-nang-luc-tieng-han-topik-109"
      },
      {
        title: "TOPIK - IIG Việt Nam",
        url: "https://iigvietnam.com/vi/bai-thi/topik"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "topik-i-va-topik-ii-khac-gi",
    category: "ky-thi",
    title: "TOPIK I và TOPIK II khác gì? Cấu trúc và cách chọn",
    description: "TOPIK I gồm nghe và đọc, 200 điểm, cấp 1-2. TOPIK II thêm phần viết, 300 điểm, cấp 3-6. So sánh cấu trúc, thang điểm và cách chọn kỳ thi phù hợp.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "TOPIK I và TOPIK II khác gì nhau?",
        paragraphs: [
          "**TOPIK I** chỉ có nghe và đọc, 70 câu, 200 điểm, 100 phút, cấp 1-2. **TOPIK II** có thêm phần viết, 104 câu, 300 điểm, 180 phút chia hai 교시, cấp 3-6. Hai kỳ thi chung một hệ thống điểm nhưng khác hoàn toàn về độ khó và mục đích sử dụng."
        ],
        table: {
          head: [
            "Hạng mục",
            "TOPIK I",
            "TOPIK II"
          ],
          rows: [
            [
              "Cấp độ",
              "1급, 2급",
              "3급, 4급, 5급, 6급"
            ],
            [
              "Môn thi",
              "Nghe, Đọc",
              "Nghe, Viết, Đọc"
            ],
            [
              "Số câu",
              "30 nghe + 40 đọc",
              "50 nghe + 4 viết + 50 đọc"
            ],
            [
              "Thời gian",
              "100 phút, 1교시",
              "180 phút, 2교시"
            ],
            [
              "Điểm tối đa",
              "200",
              "300"
            ]
          ]
        }
      },
      {
        heading: "Điểm bao nhiêu thì đỗ từng cấp?",
        paragraphs: [
          "Chi tiết cấu trúc và thang điểm bài sơ cấp có trong bài [TOPIK 1 là gì](/blog/topik-1-la-gi).",
          "Không có khái niệm trượt, chỉ có điểm quyết định cấp. Với TOPIK I, **80 điểm** là cấp 1 và 140 điểm là cấp 2. Với TOPIK II, mốc lần lượt là 120, 150, 190 và 230 điểm cho cấp 3 đến cấp 6.",
          "Vì thang điểm khác nhau, đừng so điểm TOPIK I với TOPIK II. Một người được 180/200 ở TOPIK I vẫn có thể chỉ đạt cấp 3 ở TOPIK II, vì phần viết và độ dài bài đọc tăng mạnh."
        ],
        table: {
          head: [
            "Cấp",
            "Khoảng điểm",
            "Mô tả ngắn"
          ],
          rows: [
            [
              "1급",
              "80-139",
              "Khoảng 800 từ vựng, câu giao tiếp cơ bản"
            ],
            [
              "2급",
              "140-200",
              "Khoảng 1.500-2.000 từ, đoạn văn ngắn"
            ],
            [
              "3급",
              "120-149",
              "Sinh hoạt hằng ngày, quan hệ xã hội cơ bản"
            ],
            [
              "4급",
              "150-189",
              "Tin tức đơn giản, công việc thường ngày"
            ],
            [
              "5급",
              "190-229",
              "Học thuật và công việc chuyên môn"
            ],
            [
              "6급",
              "230-300",
              "Chủ đề trừu tượng, độ chính xác cao"
            ]
          ]
        }
      },
      {
        heading: "Nên chọn kỳ thi nào?",
        paragraphs: [
          "Chọn theo mục tiêu, không theo tự tin. Nếu bạn mới học 6-12 tháng, TOPIK I đủ để có chứng chỉ xin visa D-4 và làm quen áp lực phòng thi. Nếu bạn cần điều kiện nhập học đại học hoặc xin việc, **TOPIK II** mới là thứ hồ sơ của bạn cần."
        ],
        items: [
          "- Du học tiếng D-4: TOPIK I cấp 2 là mức hay được yêu cầu.",
          "- Nhập học đại học hoặc cao học: thường cần TOPIK 3-4.",
          "- Xin việc ở công ty Hàn: TOPIK 4 trở lên mới có lợi thế rõ.",
          "- Định cư hoặc visa dài hạn: kiểm tra yêu cầu riêng của từng diện.",
          "- Mới học dưới 1 năm: thi TOPIK I trước, đừng nhảy thẳng."
        ]
      },
      {
        heading: "Lệ phí và chỗ thi",
        paragraphs: [
          "Tại Hàn Quốc, lệ phí là **40.000 won** cho TOPIK I và **55.000 won** cho TOPIK II. Tại Việt Nam, IIG thu 550.000 đồng và 770.000 đồng, đã gồm VAT, theo thông báo từng kỳ.",
          "TOPIK I thi buổi sáng, TOPIK II thi từ đầu giờ chiều và chia hai 교시, nghỉ khoảng 30 phút giữa hai phần. Đăng ký qua topik.go.kr nếu thi ở Hàn, qua cổng của IIG nếu thi ở Việt Nam; đăng ký đóng khi hết chỗ nên đừng chờ."
        ]
      },
      {
        heading: "Lộ trình từ số 0 đến TOPIK II",
        paragraphs: [
          "Một lộ trình thực tế mất 12-18 tháng với người học 1-2 giờ mỗi ngày: 3 tháng đầu xây bảng chữ và ngữ pháp cơ bản, 3 tháng tiếp luyện đề TOPIK I, sau đó mới chuyển sang dạng bài TOPIK II.",
          "Đừng học TOPIK II bằng cách làm đề liên tục khi chưa có 2.000 từ. Phần đọc và nghe của TOPIK II dựa trên vốn từ rộng, nên thiếu từ thì mẹo làm bài cũng không cứu được điểm."
        ]
      }
    ],
    faq: [
      {
        q: "Thi TOPIK I có được dùng để xin việc không?",
        a: "Có nhưng ít giá trị. Hầu hết công ty Hàn yêu cầu TOPIK 4 trở lên cho vị trí cần tiếng Hàn, và một số nơi yêu cầu 5. TOPIK I phù hợp hơn với hồ sơ du học tiếng hoặc điều kiện visa ngắn hạn."
      },
      {
        q: "Có thể thi TOPIK II mà không thi TOPIK I không?",
        a: "Được. Hai kỳ thi độc lập, không yêu cầu thi tuần tự. Nhiều người học đủ 3-4급 rồi thi thẳng TOPIK II. Chỉ cần lưu ý lệ phí cao hơn và phần viết đòi kỹ năng khác hẳn phần đọc."
      },
      {
        q: "Điểm TOPIK có giá trị bao lâu?",
        a: "Chứng chỉ TOPIK có thời hạn, và hầu hết trường và công ty chỉ nhận chứng chỉ còn hiệu lực tại thời điểm nộp. Vì vậy hãy tính ngược từ hạn nộp hồ sơ để chọn kỳ thi, đừng thi quá sớm rồi để hết hạn."
      }
    ],
    sources: [
      {
        title: "문항 구성 - TOPIK (PBT)",
        url: "https://www.topik.go.kr/HMENU0/HMENU00017.do"
      },
      {
        title: "시험 소개 및 등급 - TOPIK (PBT)",
        url: "https://www.topik.go.kr/HMENU0/HMENU00016.do"
      },
      {
        title: "평가 기준 - TOPIK (PBT)",
        url: "https://www.topik.go.kr/HMENU0/HMENU00018.do"
      },
      {
        title: "Thông báo kỳ thi TOPIK 109 - IIG Việt Nam",
        url: "https://online.iigvietnam.com/vi/news/thong-bao-ky-thi-nang-luc-tieng-han-topik-109"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "topik-ibt-thi-tren-may",
    category: "ky-thi",
    title: "TOPIK IBT: thi trên máy khác gì thi giấy?",
    description: "TOPIK IBT ít câu hơn, thời gian ngắn hơn, phần Viết gõ phím. So sánh với PBT, cấu trúc điểm và cách đăng ký thi trên máy tại Hà Nội, Đà Nẵng, TP.HCM.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "TOPIK IBT là gì và khác gì thi giấy?",
        paragraphs: [
          "**TOPIK IBT** là bài thi trên máy tính, cùng hệ thống cấp độ và cùng giá trị với thi giấy, nhưng ít câu hơn và chạy trong thời gian ngắn hơn: TOPIK I còn 70 phút, TOPIK II còn 125 phút và không có giờ nghỉ giữa các phần.",
          "Khác biệt lớn nhất nằm ở **phần Viết**. Bạn gõ phím thay vì viết tay, số câu viết giảm từ 4 xuống 3, và có thể sửa bài trước khi nộp. Nghe thì nghe bằng tai nghe riêng thay vì loa phòng thi."
        ],
        table: {
          head: [
            "Hạng mục",
            "Thi giấy (PBT)",
            "Thi máy (IBT)"
          ],
          rows: [
            [
              "TOPIK I: số câu",
              "70",
              "52"
            ],
            [
              "TOPIK I: thời gian",
              "100 phút",
              "70 phút"
            ],
            [
              "TOPIK II: số câu",
              "104",
              "63"
            ],
            [
              "TOPIK II: thời gian",
              "180 phút, 2교시",
              "125 phút, không nghỉ"
            ],
            [
              "Phần Viết",
              "4 câu, viết tay",
              "3 câu, gõ phím"
            ],
            [
              "Lệ phí tại Hàn",
              "40.000 / 55.000 won",
              "70.000 / 95.000 won"
            ]
          ]
        }
      },
      {
        heading: "Cấu trúc và thang điểm IBT",
        paragraphs: [
          "TOPIK I IBT có 26 câu nghe trong 30 phút và 26 câu đọc trong 40 phút, mỗi phần 200 điểm, tổng 400 điểm. TOPIK II IBT có 30 câu nghe trong 35 phút, 30 câu đọc trong 40 phút và 3 câu viết trong 50 phút, tổng 600 điểm.",
          "Vì thang điểm khác PBT, mốc cấp cũng khác. Đừng lấy điểm IBT so với bảng điểm thi giấy: **cấp 2 của IBT là 236-400 điểm**, còn cấp 2 của PBT là 140-200 điểm."
        ],
        table: {
          head: [
            "Cấp",
            "TOPIK I IBT",
            "TOPIK II IBT"
          ],
          rows: [
            [
              "1급",
              "121-235",
              "-"
            ],
            [
              "2급",
              "236-400",
              "-"
            ],
            [
              "3급",
              "-",
              "191-290"
            ],
            [
              "4급",
              "-",
              "291-360"
            ],
            [
              "5급",
              "-",
              "361-430"
            ],
            [
              "6급",
              "-",
              "431-600"
            ]
          ]
        }
      },
      {
        heading: "Đăng ký thi IBT ở Việt Nam thế nào?",
        paragraphs: [
          "IIG Việt Nam được NIIED uỷ quyền tổ chức TOPIK IBT từ năm 2025, và Việt Nam nằm trong nhóm nước triển khai sớm. Kỳ IBT 12 thi ngày 21/03/2026 tại Hà Nội, Đà Nẵng và TP.HCM, lệ phí 900.000 đồng cho TOPIK I và 1.350.000 đồng cho TOPIK II.",
          "Bạn đăng ký trên cổng topik.iigvietnam.com, chuẩn bị ảnh thẻ 3x4 và ảnh giấy tờ tuỳ thân, và phải thanh toán trong 15 phút sau khi hoàn tất thông tin, nếu không hồ sơ bị huỷ. Đăng ký đóng khi hết chỗ, thường trước ngày thi khoảng hai tháng."
        ]
      },
      {
        heading: "Mẹo làm bài trên máy",
        paragraphs: [
          "Phần lớn điểm mất ở IBT không đến từ kiến thức mà từ thao tác: gõ chậm, bấm nhầm, không quen cuộn trang đọc dài trên màn hình."
        ],
        items: [
          "- Luyện gõ tiếng Hàn bằng bộ gõ chuẩn, đặt mục tiêu 250-300 ký tự mỗi 10 phút.",
          "- Làm bài thử trên phần IBT 체험하기 của topik.go.kr để quen giao diện và dạng câu kéo thả.",
          "- Với phần Viết, viết nháp ý chính ra giấy nháp trước rồi mới gõ, tránh sửa liên tục.",
          "- Dùng tai nghe và kiểm tra âm lượng ở câu nghe đầu tiên, đừng chờ đến câu khó.",
          "- Canh thời gian theo phần, hết giờ phần nào hệ thống chuyển phần đó.",
          "- Đánh dấu câu chưa chắc để quay lại, nhưng đừng để trống trước khi hết giờ."
        ]
      },
      {
        heading: "IBT có thay thế thi giấy chưa?",
        paragraphs: [
          "Chưa. Thi giấy vẫn là kênh chính vì có mặt ở nhiều nước hơn, còn IBT mở rộng dần theo từng năm. Theo lịch công bố trên topik.go.kr, năm 2027 có **6 kỳ IBT**, từ kỳ 17 ngày 20/02 đến kỳ 22 ngày 27/11.",
          "Nếu nơi bạn ở có điểm IBT, thi máy thường có lợi thế về thời gian chờ kết quả và ít câu hơn. Nếu không, đừng dồn hết kế hoạch vào IBT: chọn kỳ thi giấy gần nhất làm phương án chính."
        ]
      }
    ],
    faq: [
      {
        q: "Điểm IBT có được công nhận như điểm thi giấy không?",
        a: "Có. Theo topik.go.kr, IBT có cùng giá trị và cùng hệ thống cấp độ với thi giấy, dùng được cho du học, visa và xin việc. Chỉ thang điểm và số câu khác, nên khi khai điểm phải ghi rõ là IBT để tránh so nhầm."
      },
      {
        q: "Thi IBT có khó hơn thi giấy không?",
        a: "Không khó hơn về kiến thức, nhưng khó hơn về thao tác. Ít câu hơn nghĩa là mỗi câu nặng điểm hơn, và phần Viết gõ phím đòi kỹ năng khác viết tay. Người gõ chậm thường mất 5-10 phút ở phần Viết."
      },
      {
        q: "Bao lâu thì có kết quả IBT?",
        a: "Kết quả được công bố theo lịch của từng kỳ, thường sớm hơn thi giấy. Ngày công bố cụ thể nằm trong thông báo kỳ thi của IIG và trong mục lịch thi trên topik.go.kr, nên kiểm tra trước khi đặt kế hoạch nộp hồ sơ."
      }
    ],
    sources: [
      {
        title: "토픽 IBT 시험 소개 - TOPIK",
        url: "https://www.topik.go.kr/HMENU0/HMENU00595.do"
      },
      {
        title: "토픽 IBT 문항 구성 - TOPIK",
        url: "https://www.topik.go.kr/HMENU0/HMENU00735.do"
      },
      {
        title: "토픽 IBT 등급 체계 - TOPIK",
        url: "https://www.topik.go.kr/HMENU0/HMENU00597.do"
      },
      {
        title: "TOPIK IBT - IIG Việt Nam",
        url: "https://iigvietnam.com/vi/bai-thi/topik-ibt"
      },
      {
        title: "Thông báo kỳ thi TOPIK IBT 12 - IIG Việt Nam",
        url: "https://online.iigvietnam.com/vi/news/thong-bao-ky-thi-nang-luc-tieng-han-topik-ibt-12"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "topik-speaking-malhagi",
    category: "ky-thi",
    title: "TOPIK 말하기: 6 câu, 30 phút và cách luyện",
    description: "TOPIK 말하기 có 6 câu, 30 phút, 200 điểm, chấm theo nội dung, ngôn ngữ và độ truyền đạt. Cấu trúc từng câu, thang điểm và cách luyện nói tại Việt Nam.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "TOPIK 말하기 là gì?",
        paragraphs: [
          "**TOPIK 말하기** là bài thi nói riêng của TOPIK, gồm **6 câu** trong **30 phút**, tổng 200 điểm, chia 6 cấp. Bạn thi trên máy tính có micro, nghe câu hỏi qua tai nghe và trả lời trong thời gian đếm ngược, không có giám khảo ngồi đối diện.",
          "Đây là kỳ thi tách riêng, không nằm trong TOPIK I hay TOPIK II. Lệ phí 80.000 won, chứng chỉ có giá trị hai năm, và các kỳ hiện ghi lịch thi trong nước Hàn Quốc."
        ],
        table: {
          head: [
            "Câu",
            "Dạng",
            "Chuẩn bị",
            "Trả lời"
          ],
          rows: [
            [
              "1",
              "Trả lời câu hỏi",
              "20 giây",
              "30 giây"
            ],
            [
              "2",
              "Đóng vai theo tranh",
              "30 giây",
              "40 giây"
            ],
            [
              "3",
              "Kể chuyện theo tranh",
              "40 giây",
              "60 giây"
            ],
            [
              "4",
              "Hoàn thành hội thoại",
              "40 giây",
              "60 giây"
            ],
            [
              "5",
              "Phân tích số liệu",
              "70 giây",
              "80 giây"
            ],
            [
              "6",
              "Trình bày ý kiến",
              "70 giây",
              "80 giây"
            ]
          ]
        }
      },
      {
        heading: "Sáu câu hỏi kiểm tra gì?",
        paragraphs: [
          "Câu 1-2 là phần khởi động: trả lời câu hỏi cá nhân và đóng vai theo tình huống trong tranh. Câu 3-4 nâng lên mức kể lại và hoàn thành hội thoại, đòi bạn giữ mạch và dùng đúng kính ngữ theo vai.",
          "Câu 5-6 là phần nặng nhất: đọc biểu đồ rồi mô tả xu hướng, và nêu quan điểm có lý lẽ. Hai câu này chiếm phần lớn khác biệt giữa cấp 3 và cấp 5."
        ]
      },
      {
        heading: "Chấm điểm thế nào?",
        paragraphs: [
          "Giám khảo chấm theo ba nhóm: **nội dung và thực hiện nhiệm vụ**, **sử dụng ngôn ngữ**, và **độ truyền đạt**. Nhóm thứ ba chấm phát âm, ngữ điệu và tốc độ nói, nên nói đúng ngữ pháp mà đọc như máy vẫn bị trừ.",
          "Thang điểm khá dốc: dưới 20 điểm là không đạt, 20-49 là cấp 1, 50-89 cấp 2, 90-109 cấp 3, 110-129 cấp 4, 130-159 cấp 5, 160-200 cấp 6."
        ],
        table: {
          head: [
            "Mức",
            "Khoảng điểm",
            "Đặc điểm"
          ],
          rows: [
            [
              "Không đạt",
              "0-19",
              "Chưa trả lời được câu hỏi quen thuộc"
            ],
            [
              "1급-2급",
              "20-89",
              "Trả lời ngắn, nhiều lỗi, phát âm khó nghe"
            ],
            [
              "3급-4급",
              "90-129",
              "Nói được chủ đề quen, lỗi vẫn xuất hiện"
            ],
            [
              "5급-6급",
              "130-200",
              "Lập luận mạch lạc, ngữ điệu tự nhiên"
            ]
          ]
        }
      },
      {
        heading: "Luyện sáu dạng câu thế nào?",
        paragraphs: [
          "Luyện nói hiệu quả nhất là ghi âm và nghe lại, vì bạn không tự thấy mình nói sai ở đâu. Mỗi ngày 15 phút bấm giờ đúng thời gian thi còn hơn một giờ nói không giới hạn."
        ],
        items: [
          "- Câu 1: chuẩn bị 10 câu trả lời mẫu về bản thân, tập nói trong 30 giây.",
          "- Câu 2: học bộ khung đóng vai, luôn mở đầu bằng lời chào và kết bằng lời cảm ơn.",
          "- Câu 3: tập kể theo thứ tự thời gian, dùng từ nối rõ ràng giữa các tranh.",
          "- Câu 4: luyện đổi kính ngữ theo vai, đây là chỗ mất điểm nhiều nhất.",
          "- Câu 5: học 5 mẫu mô tả biểu đồ, tập đọc số liệu thành câu hoàn chỉnh.",
          "- Câu 6: viết dàn ý 3 phần trước khi nói, mỗi phần một câu chủ đề."
        ]
      },
      {
        heading: "Thi ở đâu và có đáng thi không?",
        paragraphs: [
          "Hiện các kỳ thi nói được ghi lịch trong nước Hàn Quốc, chưa có điểm thi tại Việt Nam, nên người học ở Việt Nam phải tính chuyện sang Hàn hoặc chờ khi kỳ thi mở rộng. Đây là lý do bài thi này vẫn ít phổ biến với người Việt so với TOPIK I và II.",
          "Giá trị thực dụng: bài nói được dùng cho tuyển sinh và tuyển dụng tuỳ cơ quan, và theo topik.go.kr, điểm từ 4급 trở lên được cộng 3 điểm khi xét học bổng du học tự túc của GKS. Nếu bạn nhắm học bổng hoặc ngành cần nói, đây là điểm cộng hiếm."
        ]
      }
    ],
    faq: [
      {
        q: "Có thể thi TOPIK 말하기 ở Việt Nam chưa?",
        a: "Chưa. IIG Việt Nam hiện tổ chức TOPIK thi giấy và TOPIK IBT, còn bài nói được ghi lịch thi trong nước Hàn Quốc. Muốn thi, bạn phải sang Hàn hoặc theo dõi thông báo mở rộng địa điểm của NIIED."
      },
      {
        q: "Không giỏi tiếng Hàn có nên thi bài nói?",
        a: "Chỉ nên thi khi bạn đã ở mức 3급 trở lên, vì dưới mức đó điểm thấp và không dùng được cho hồ sơ nào. Nếu mục tiêu là học bổng, hãy chắc phần nghe và đọc trước, rồi mới luyện nói."
      },
      {
        q: "Bài nói khác gì phần Viết của TOPIK II?",
        a: "Viết kiểm tra khả năng tổ chức văn bản, còn nói kiểm tra phản xạ và độ truyền đạt trong thời gian ngắn. Người viết tốt vẫn có thể nói vấp, nên phải luyện bấm giờ và ghi âm riêng, không thể suy ra từ điểm Viết."
      }
    ],
    sources: [
      {
        title: "토픽 말하기 평가 시험 소개 - TOPIK",
        url: "https://www.topik.go.kr/HMENU0/HMENU00048.do"
      },
      {
        title: "토픽 말하기 평가 등급 체계 - TOPIK",
        url: "https://www.topik.go.kr/HMENU0/HMENU00598.do"
      },
      {
        title: "TOPIK IBT - IIG Việt Nam",
        url: "https://iigvietnam.com/vi/bai-thi/topik-ibt"
      },
      {
        title: "문항 구성 - TOPIK (PBT)",
        url: "https://www.topik.go.kr/HMENU0/HMENU00017.do"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "topik-viet-cau-51-52",
    category: "ky-thi",
    title: "Viết TOPIK câu 51-52: dạng đề, công thức, lỗi mất điểm",
    description: "Câu 51-52 là hai câu điền từ vào chỗ trống trong phần Viết TOPIK II. Dạng đề hay gặp, công thức làm bài và những lỗi khiến bạn mất điểm oan.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Câu 51-52 là gì?",
        paragraphs: [
          "Câu 51 và 52 là hai câu đầu của phần Viết trong **TOPIK II**, thuộc dạng **문장완성형** (điền câu): bạn đọc một đoạn ngắn có chỗ trống và viết phần còn thiếu. Cả hai câu đều là tự luận ngắn, không có đáp án để chọn, và được chấm theo hai nhóm nội dung và ngôn ngữ.",
          "Phần Viết có 4 câu, 100 điểm trên tổng 300 điểm của TOPIK II. Câu 51-52 là hai câu dễ lấy điểm nhất, vì đáp án thường chỉ là một cụm ngữ pháp hoặc một mệnh đề ngắn, không cần lập luận dài."
        ]
      },
      {
        heading: "Dạng đề thường gặp",
        paragraphs: [
          "Câu 51 thường là văn bản thực dụng: thông báo, quảng cáo, tin nhắn, email ngắn, mỗi câu có hai chỗ trống cần điền. Câu 52 là đoạn giải thích hoặc so sánh ngắn, cũng hai chỗ trống, nhưng đòi bạn hiểu quan hệ giữa hai vế."
        ],
        table: {
          head: [
            "Câu",
            "Loại văn bản",
            "Trọng tâm ngữ pháp",
            "Độ dài đáp án"
          ],
          rows: [
            [
              "51",
              "Thông báo, quảng cáo, tin nhắn",
              "Đuôi câu, thì, kính ngữ",
              "Một cụm ngắn"
            ],
            [
              "52",
              "Đoạn giải thích, so sánh",
              "Từ nối, quan hệ nguyên nhân - kết quả",
              "Một mệnh đề"
            ]
          ]
        }
      },
      {
        heading: "Công thức làm bài",
        paragraphs: [
          "Đừng đọc từng chỗ trống rồi đoán. Đọc hết đoạn trước, xác định câu đó đang làm gì: thông báo cho ai, yêu cầu gì, giải thích cái gì. Sau đó mới nhìn vào chỗ trống."
        ],
        items: [
          "- Bước 1: đọc cả đoạn, gạch chân từ nối và đuôi câu đã có.",
          "- Bước 2: xác định quan hệ giữa hai vế: nguyên nhân, đối lập, mục đích hay điều kiện.",
          "- Bước 3: chọn đuôi câu khớp với văn phong, thông báo dùng đuôi lịch sự, đoạn giải thích dùng đuôi trung tính.",
          "- Bước 4: viết ngắn nhất có thể, một mệnh đề đủ nghĩa, không thêm ý ngoài đề.",
          "- Bước 5: đọc lại cả câu sau khi điền, kiểm tra thì và chia động từ."
        ]
      },
      {
        heading: "Lỗi nào mất điểm oan?",
        paragraphs: [
          "Lỗi phổ biến nhất là **sai đuôi câu**. Đoạn đã dùng đuôi 습니다 mà bạn điền đuôi 해요, hoặc ngược lại, thì câu đúng nghĩa vẫn bị trừ vì không thống nhất văn phong.",
          "Lỗi thứ hai là sai thì và chia động từ bất quy tắc. Nhiều bạn viết đúng từ nhưng sai dạng chia nên mất điểm cả câu. Lỗi thứ ba là viết quá dài: thêm một mệnh đề không có trong ý của đoạn làm câu lệch nghĩa."
        ]
      },
      {
        heading: "Luyện trong hai tuần thế nào?",
        paragraphs: [
          "Hai tuần là đủ để ăn chắc hai câu này nếu bạn luyện đúng cách. Mỗi ngày làm 5 câu 51 và 5 câu 52 từ đề cũ, bấm giờ 5 phút cho cả 10 câu, rồi so với đáp án và ghi lại lỗi theo loại.",
          "Sau 10 ngày, nhóm lỗi của bạn sẽ lộ ra: sai đuôi câu, sai từ nối, hay sai chính tả. Sửa đúng nhóm đó hiệu quả hơn làm thêm 100 câu mới. Câu 53-54 là dạng viết luận dài, cần chiến lược khác, nên đừng luyện chung một kiểu."
        ]
      }
    ],
    faq: [
      {
        q: "Câu 51-52 chiếm bao nhiêu điểm?",
        a: "Toàn bộ phần Viết là 100 điểm trên 300 điểm của TOPIK II, chia cho 4 câu. Hai câu 51-52 là phần ngắn nhất nên điểm từng câu thấp hơn 53-54, nhưng đây là chỗ dễ lấy trọn điểm nhất nếu bạn chắc ngữ pháp cơ bản."
      },
      {
        q: "Có được viết dài hơn yêu cầu không?",
        a: "Không nên. Đề chỉ yêu cầu điền phần còn thiếu, viết thêm ý ngoài đoạn dễ làm lệch nghĩa và bị trừ ở tiêu chí thực hiện nhiệm vụ. Một mệnh đề đúng ngữ pháp, đúng văn phong, đủ nghĩa là đủ điểm."
      },
      {
        q: "Sai chính tả có bị trừ điểm không?",
        a: "Có. Tiêu chí ngôn ngữ chấm cả ngữ pháp và từ vựng, nên lỗi chính tả và chia động từ đều bị tính. Với câu ngắn, một lỗi chia động từ có thể làm mất phần lớn điểm của cả câu, nên hãy đọc lại trước khi chuyển câu."
      }
    ],
    sources: [
      {
        title: "문항 구성 - TOPIK (PBT)",
        url: "https://www.topik.go.kr/HMENU0/HMENU00017.do"
      },
      {
        title: "시험 소개 및 등급 - TOPIK (PBT)",
        url: "https://www.topik.go.kr/HMENU0/HMENU00016.do"
      },
      {
        title: "평가 기준 - TOPIK (PBT)",
        url: "https://www.topik.go.kr/HMENU0/HMENU00018.do"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "topik-doc-hieu-chien-luoc",
    category: "ky-thi",
    title: "Đọc hiểu TOPIK II: chiến lược theo từng dạng câu",
    description: "Phần đọc TOPIK II có 50 câu trong 70 phút và 100 điểm. Cách chia thời gian, xử lý sáu dạng câu thường gặp và giữ tốc độ khi bài đọc ngày càng dài.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Đọc hiểu TOPIK II có gì?",
        paragraphs: [
          "Phần đọc của **TOPIK II** gồm **50 câu trong 70 phút**, chiếm 100 điểm trên tổng 300. Trung bình bạn có 84 giây mỗi câu, nhưng câu đầu ngắn và câu cuối dài gấp nhiều lần, nên chia đều thời gian là cách nhanh nhất để hết giờ khi còn 10 câu.",
          "Điểm phần đọc **không dồn vào một câu khó nào**. Mất 5 phút cho một câu cuối nghĩa là mất 4-5 câu dễ phía trước, và đó là lỗi phổ biến nhất của người mới thi."
        ]
      },
      {
        heading: "Chia thời gian thế nào?",
        paragraphs: [
          "Cách chia dưới đây dựa trên việc độ khó tăng dần theo số câu. Bạn nên tự chỉnh theo tốc độ thật sau 2-3 đề luyện có bấm giờ.",
          "Nguyên tắc: **nhóm câu dễ phải xong trước nửa thời gian**, để phần còn lại đủ cho các đoạn dài."
        ],
        table: {
          head: [
            "Nhóm câu",
            "Thời gian",
            "Mục tiêu"
          ],
          rows: [
            [
              "Câu 1-20",
              "20 phút",
              "Đúng 18-20 câu, gần như không đọc lại"
            ],
            [
              "Câu 21-38",
              "25 phút",
              "Đúng 12-15 câu, chấp nhận bỏ 2-3 câu"
            ],
            [
              "Câu 39-50",
              "20 phút",
              "Đọc kỹ 6-8 đoạn, đoán phần còn lại"
            ],
            [
              "5 phút cuối",
              "5 phút",
              "Tô hết ô trống, không bỏ trắng"
            ]
          ]
        }
      },
      {
        heading: "Sáu dạng câu và cách xử lý",
        paragraphs: [
          "Mỗi dạng câu có một dấu hiệu riêng trong đề. Nhận ra dấu hiệu trước khi đọc hết đoạn giúp bạn tiết kiệm 20-30 giây mỗi câu, đủ để cứu 5-6 câu cuối."
        ],
        table: {
          head: [
            "Dạng",
            "Dấu hiệu",
            "Cách làm"
          ],
          rows: [
            [
              "Ngữ pháp trong câu",
              "Câu rất ngắn, 2 đáp án gần giống",
              "Đọc cả câu, xác định quan hệ rồi mới chọn"
            ],
            [
              "Từ vựng trong ngữ cảnh",
              "Từ được in đậm, hỏi nghĩa gần nhất",
              "Thay từng đáp án vào câu, chọn cái giữ nguyên nghĩa"
            ],
            [
              "Sắp xếp câu",
              "4 câu rời cần xếp thành đoạn",
              "Tìm câu mở đầu và từ nối, xếp theo cặp"
            ],
            [
              "Chèn câu vào đoạn",
              "Một câu cho sẵn, 4 vị trí",
              "Đọc câu trước và sau vị trí chèn, tìm đại từ thay thế"
            ],
            [
              "Ý chính của đoạn",
              "Hỏi 주제, 요지",
              "Đọc câu đầu và câu cuối mỗi đoạn, bỏ ví dụ"
            ],
            [
              "Thái độ tác giả",
              "Hỏi 태도, 생각",
              "Tìm tính từ đánh giá và câu khẳng định cuối bài"
            ]
          ]
        }
      },
      {
        heading: "Từ vựng quyết định tốc độ",
        paragraphs: [
          "Không có mẹo nào bù được vốn từ thiếu. Ở tốc độ 84 giây mỗi câu, mỗi lần dừng tra nghĩa là mất một câu khác. Vì vậy học từ theo cụm xuất hiện trong đề cũ hiệu quả hơn học danh sách từ rời.",
          "Cách làm thực tế: sau mỗi đề, gom 20-30 từ mới, ghi kèm câu gốc, và ôn lại sau 1 ngày, 3 ngày, 7 ngày. Sau 10 đề bạn sẽ gặp lại phần lớn trong số đó, vì đề TOPIK lặp chủ đề rất đều."
        ]
      },
      {
        heading: "Luyện đề thế nào cho đúng?",
        paragraphs: [
          "Luyện đọc không bấm giờ thì gần như vô ích, vì kỹ năng cần xây là tốc độ ra quyết định, không phải hiểu bài."
        ],
        items: [
          "- Làm trọn 50 câu trong 70 phút, không dừng tra từ.",
          "- Chấm điểm, ghi rõ câu sai vì từ vựng, vì ngữ pháp hay vì đọc sai đề.",
          "- Đọc lại các đoạn sai không giới hạn thời gian, ghi từ mới kèm câu gốc.",
          "- Làm lại đề đó sau một tuần, mục tiêu tăng 5-8 điểm.",
          "- Trước kỳ thi hai tuần, chỉ ôn nhóm lỗi của mình, không làm đề mới."
        ]
      }
    ],
    faq: [
      {
        q: "Có nên đọc hết đoạn trước khi xem câu hỏi?",
        a: "Với đoạn ngắn thì nên, với đoạn dài thì không. Đọc câu hỏi trước để biết cần tìm gì, rồi đọc lướt tìm đoạn chứa thông tin. Cách này tiết kiệm thời gian và tránh việc đọc lại đoạn dài hai lần."
      },
      {
        q: "Bao nhiêu điểm đọc là đủ để đạt TOPIK 4?",
        a: "Không có mức cố định cho từng phần, vì điểm xét theo tổng ba phần. Nhưng để chắc chắn, bạn nên giữ phần đọc và nghe ở mức khá, vì phần viết thường là chỗ mất điểm nhất với người tự học."
      },
      {
        q: "Không kịp đọc câu cuối thì làm gì?",
        a: "Tô một đáp án cho tất cả ô còn trống trước khi hết giờ, vì đề không trừ điểm câu sai. Chọn cùng một đáp án cho các câu chưa đọc để tăng xác suất, đừng để trắng vì chắc chắn mất điểm."
      }
    ],
    sources: [
      {
        title: "문항 구성 - TOPIK (PBT)",
        url: "https://www.topik.go.kr/HMENU0/HMENU00017.do"
      },
      {
        title: "시험 소개 및 등급 - TOPIK (PBT)",
        url: "https://www.topik.go.kr/HMENU0/HMENU00016.do"
      },
      {
        title: "평가 기준 - TOPIK (PBT)",
        url: "https://www.topik.go.kr/HMENU0/HMENU00018.do"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "topik-nghe-hieu-chien-luoc",
    category: "ky-thi",
    title: "Chiến lược nghe hiểu TOPIK II: 50 câu và cách giữ nhịp",
    description: "Phần nghe TOPIK II có 50 câu, 100 điểm trong 180 phút. Cách chia nhịp theo nhóm câu, xử lý câu khó và luyện bằng đề thi thật để không mất điểm oan.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Phần nghe TOPIK II có gì?",
        paragraphs: [
          "Phần nghe TOPIK II gồm **50 câu, 100 điểm**, nằm trong 180 phút của bài thi và chiếm một phần ba tổng điểm 300. Mỗi câu đúng được 2 điểm, không trừ điểm câu sai. Băng phát một lần, bạn tô đáp án ngay khi nghe xong rồi đi tiếp, không có thời gian quay lại.",
          "Nội dung đi từ dễ đến khó: hội thoại ngắn về đời sống, hội thoại dài hơn, bài giảng, rồi phỏng vấn và tin tức. Ba nhóm này đòi ba cách nghe khác nhau, nên chiến lược phải đổi theo nhóm câu chứ không dùng một cách cho cả 50 câu.",
          "Vì mỗi câu chỉ hai điểm, bạn mất rất nhanh. Nếu đang đứng đúng mốc 150 điểm của 4급, sai thêm tám câu là 16 điểm, tức rơi xuống 3급. Con số đó giải thích vì sao giữ nhịp quan trọng hơn cố hiểu từng từ."
        ]
      },
      {
        heading: "Giữ nhịp 50 câu thế nào?",
        paragraphs: [
          "Điểm mấu chốt là **không để một câu khó kéo theo ba câu sau**. Thời gian cho mỗi câu rất ngắn, phần lớn là khoảng lặng giữa hai câu, nên quyết định phải xong trước khi băng chuyển tiếp. Cách chia nhóm dưới đây là kinh nghiệm luyện đề, không phải quy định của ban tổ chức.",
          "Một cách giữ nhịp: trước mỗi câu, mắt đọc bốn đáp án và đoán tình huống; khi băng bắt đầu, bạn chỉ cần xác nhận hoặc bác bỏ dự đoán. Nghe chủ động kiểu này nhanh hơn nhiều so với nghe hết rồi mới hiểu.",
          "Nhóm câu 35-42 là chỗ dễ mất nhịp nhất, vì bài giảng dài và không có khoảng nghỉ để bạn bắt kịp. Hãy chấp nhận bỏ một chi tiết để giữ được câu hỏi chính, thay vì cố ghi mọi thứ rồi trượt cả hai."
        ],
        table: {
          head: [
            "Nhóm câu",
            "Dạng thường gặp",
            "Cách xử lý"
          ],
          rows: [
            [
              "Câu 1-20",
              "Hội thoại ngắn: mua hàng, hẹn gặp, chỉ đường",
              "Nghe xong chọn ngay, không rà lại"
            ],
            [
              "Câu 21-34",
              "Hội thoại dài, tìm ý chính và thái độ người nói",
              "Đọc trước bốn đáp án trong lúc chờ"
            ],
            [
              "Câu 35-42",
              "Bài giảng, phát thanh, nội dung học thuật",
              "Ghi hai ba từ khoá, không ghi cả câu"
            ],
            [
              "Câu 43-50",
              "Phỏng vấn, tin tức, câu hỏi suy luận",
              "Chọn theo mạch bài, bỏ chi tiết lạc"
            ]
          ]
        }
      },
      {
        heading: "Ba lỗi làm mất điểm oan",
        paragraphs: [
          "Ba lỗi dưới đây không đến từ vốn từ hay phát âm, mà từ cách làm bài. Sửa được chúng, điểm nghe thường tăng rõ trong hai đến ba tuần luyện đề.",
          "Từ câu 41 trở đi, đáp án đúng thường diễn đạt lại ý chứ không lặp từ trong bài. Nếu bạn vẫn đang dò từ khoá y nguyên, bạn sẽ chọn đúng vào đáp án nhiễu do người ra đề cài sẵn."
        ],
        items: [
          "- Dừng lại nghĩ về câu vừa lỡ: băng không chờ, bạn mất luôn hai câu tiếp theo.",
          "- Dịch từng từ sang tiếng Việt: đến cuối câu thì người nói đã sang ý mới.",
          "- Không đọc đáp án trước: nghe xong mới đọc thì bốn lựa chọn gần giống nhau không còn phân biệt được.",
          "- Ghi chú quá nhiều: giấy nháp đầy nhưng mắt không kịp nhìn lại."
        ]
      },
      {
        heading: "Luyện 8 tuần với đề thi thật",
        paragraphs: [
          "**Đề công bố trên trang chính thức** của TOPIK là tài liệu sát nhất: cùng giọng đọc, cùng tốc độ, cùng kiểu câu hỏi. Tải một bộ, làm đủ 50 câu, chấm theo thang 100 điểm để biết mình đang ở đâu trước khi chọn lộ trình.",
          "Tuần 1-2 nghe lại băng sau khi làm và chép chính tả những câu sai. Tuần 3-5 làm trọn một bộ mỗi tuần, bấm giờ như thi thật. Tuần 6-8 làm hai bộ mỗi tuần, chỉ ôn lại câu sai theo dạng thay vì nghe lại cả bài.",
          "Đừng làm hết đề trong một ngày. Mỗi bộ nên được dùng ba lần: lần đầu bấm giờ, lần hai nghe lại từng câu sai, lần ba đọc lời thoại và ghi lại từ mới. Cách này biến một bộ đề thành ba buổi học khác nhau."
        ]
      },
      {
        heading: "Thi xong phần nghe thì làm gì?",
        paragraphs: [
          "Băng kết thúc là bạn chuyển sang phần viết trong cùng lượt thi đầu. Đừng lấy thời gian viết để rà lại phần nghe: câu đã tô thì **giữ nguyên**, vì sửa theo cảm giác thường sai nhiều hơn đúng.",
          "Trước khi hết giờ, hãy kiểm tra xem có câu nào tô hai ô hoặc tô lệch dòng. Lỗi kỹ thuật này mất điểm oan mà không ai báo cho bạn, và nó xảy ra thường xuyên khi bạn tô vội ở những câu cuối.",
          "Sau buổi thi, ghi lại ba con số: số câu đúng, số câu sai vì không kịp, số câu sai vì không hiểu. Hai loại sai này cần hai cách chữa khác nhau, nên đừng gộp chúng thành một cảm giác chung là nghe kém."
        ]
      }
    ],
    faq: [
      {
        q: "Phần nghe TOPIK II có được nghe lại không?",
        a: "Không. Băng chỉ phát một lần rồi chuyển câu tiếp sau một khoảng lặng ngắn. Vì vậy bạn phải tô đáp án ngay, không chờ đến cuối bài. Nếu lỡ một câu, hãy chọn đại một đáp án rồi bỏ qua, vì cố nhớ lại sẽ làm mất thêm hai đến ba câu sau."
      },
      {
        q: "Mới học tiếng Hàn thì luyện nghe bằng gì?",
        a: "Bắt đầu bằng đề TOPIK I, phần hội thoại ngắn, vì tốc độ chậm và từ vựng quen thuộc. Nghe một câu, dừng, đọc lời thoại, rồi nghe lại. Khi đã nghe được khoảng tám phần mười câu của một bộ TOPIK I, hãy chuyển sang nửa đầu đề TOPIK II."
      },
      {
        q: "Nghe tin tức Hàn Quốc mỗi ngày có tăng điểm nhanh?",
        a: "Tin tức giúp quen tốc độ và từ vựng xã hội, nhưng không thay được luyện đề. Tin tức không có câu hỏi, không có bốn đáp án gần giống nhau, nên bạn không hình thành được phản xạ chọn đáp án. Hãy dùng tin tức như bài tập phụ, mỗi ngày mười lăm phút."
      }
    ],
    sources: [
      {
        title: "TOPIK test format and levels - National Institute for International Education",
        url: "https://www.niied.go.kr/web/NIIED/contents/niiedEng/eng_topikOverview"
      },
      {
        title: "TOPIK 기출문제 (đề thi các kỳ trước) - topik.go.kr",
        url: "https://www.topik.go.kr/TWSTDY/TWSTDY0090.do"
      },
      {
        title: "TOPIK 한국어능력시험 - trang chính thức",
        url: "https://www.topik.go.kr/"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "topik-tu-vung-theo-cap",
    category: "ky-thi",
    title: "Từ vựng theo từng cấp TOPIK: cần bao nhiêu và học thế nào",
    description: "Mỗi cấp TOPIK cần bao nhiêu từ? Con số tham chiếu từ khung giáo trình chuẩn, cách chia ba vòng học và hai lỗi khiến bạn học mãi mà vẫn không vào.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Mỗi cấp TOPIK cần bao nhiêu từ vựng?",
        paragraphs: [
          "TOPIK không công bố danh sách từ vựng cho từng kỳ thi. Con số tham chiếu chính thức nằm trong **Khung giáo trình chuẩn tiếng Hàn quốc tế** của Viện Ngôn ngữ Quốc gia Hàn Quốc: 10.635 từ chia cho sáu cấp, từ 735 từ ở cấp 1 đến 2.580 từ ở cấp 6.",
          "Nghĩa là học hết cấp 6 cần khoảng 10.600 từ, gấp hơn mười bốn lần cấp 1. Nhưng bạn không cần học đủ trước khi thi: mỗi cấp chỉ chồng thêm khoảng 1.100 đến 2.600 từ mới, và phần lớn số đó lặp lại trong đề.",
          "Nếu chỉ còn ba tháng, hãy tính ngược từ mục tiêu. Học 20 từ mới mỗi ngày là khoảng 1.800 từ trong ba tháng, vừa đủ đi từ cấp 2 lên cấp 3 nếu bạn ôn đều; nhảy lên cấp 5 trong cùng thời gian là kế hoạch không khả thi."
        ]
      },
      {
        heading: "Bảng từ vựng theo cấp",
        paragraphs: [
          "Đang ôn cấp 1–2? Xem cấu trúc đề và thang điểm trong bài [TOPIK 1 là gì](/blog/topik-1-la-gi).",
          "Cột cộng dồn là số từ bạn phải nhớ nếu học đều từ cấp 1. Cột mục tiêu là khoảng điểm tương ứng của cấp đó trong bài thi TOPIK I hoặc TOPIK II. Các mốc điểm lấy theo thang chính thức của kỳ thi, không phải mốc do trường hay học bổng tự đặt."
        ],
        table: {
          head: [
            "Cấp",
            "Từ mới",
            "Cộng dồn",
            "Điểm thi tương ứng"
          ],
          rows: [
            [
              "1급",
              "735",
              "735",
              "TOPIK I từ 80 điểm"
            ],
            [
              "2급",
              "1.100",
              "1.835",
              "TOPIK I từ 140 điểm"
            ],
            [
              "3급",
              "1.655",
              "3.490",
              "TOPIK II từ 120 điểm"
            ],
            [
              "4급",
              "2.200",
              "5.690",
              "TOPIK II từ 150 điểm"
            ],
            [
              "5급",
              "2.365",
              "8.055",
              "TOPIK II từ 190 điểm"
            ],
            [
              "6급",
              "2.580",
              "10.635",
              "TOPIK II từ 230 điểm"
            ]
          ]
        }
      },
      {
        heading: "Vì sao không nên học đủ 10.635 từ trước khi thi?",
        paragraphs: [
          "Vì đề không kiểm tra danh sách, mà kiểm tra khả năng dùng từ trong ngữ cảnh. Một người nhớ 4.000 từ nhưng đọc được câu ghép, đoán được từ lạ sẽ ăn điểm hơn người thuộc 6.000 từ mà chỉ nhận ra từ khi đứng riêng lẻ.",
          "Con số 10.635 là mốc để biết mình đang ở đâu, không phải điều kiện để đăng ký thi. Nếu mục tiêu là 4급, vùng cần chắc là khoảng 5.700 từ cộng dồn, cộng thêm khả năng đọc câu dài và nắm ý chính của đoạn.",
          "Cách kiểm tra nhanh: mở một đoạn đọc của đề ở cấp bạn nhắm tới và đếm số từ lạ trong 100 từ đầu. Dưới năm từ lạ là bạn đã sẵn sàng cho cấp ấy; trên mười từ thì nên lùi lại một cấp để xây nền."
        ]
      },
      {
        heading: "Học theo cấp: ba vòng",
        paragraphs: [
          "Chia mỗi cấp thành ba vòng giúp bạn không bị ngợp và không học trước quá xa. Mỗi vòng có một tiêu chí rõ ràng để biết khi nào chuyển tiếp.",
          "**Vòng 2 là vòng tốn thời gian nhất**, chiếm khoảng một nửa thời gian học của mỗi cấp. Đừng bỏ qua nó để nhảy sang vòng 3, vì vòng 3 chỉ có nghĩa khi bạn đã gặp từ trong câu ít nhất vài lần."
        ],
        items: [
          "- Vòng 1, nhận mặt: học 300 đến 400 từ đầu của cấp, chỉ cần nhìn ra nghĩa trong hai giây.",
          "- Vòng 2, dùng được: đặt mỗi từ vào một câu lấy từ đề hoặc bài đọc, không tự viết câu mới.",
          "- Vòng 3, phân biệt: gom các cặp dễ lẫn như 비슷하다 và 같다, rồi làm câu hỏi chọn từ đúng."
        ]
      },
      {
        heading: "Hai lỗi hay gặp khi học từ theo cấp",
        paragraphs: [
          "Lỗi thứ nhất là học từ đơn lẻ bằng thẻ một mặt. Bạn thuộc nghĩa tiếng Việt nhưng không nhận ra từ khi nó chia đuôi hay đứng trong câu bị động. Hãy học theo cụm, ví dụ đặt câu với dạng chia thường gặp.",
          "Lỗi thứ hai là nhảy cấp theo cảm hứng: tuần này học 5급, tuần sau quay lại 2급 vì thấy khó. Mỗi lần nhảy như vậy bạn mất chuỗi ôn tập, và những từ đã học không được gặp lại đúng lúc nên trôi mất.",
          "Cách chữa cho cả hai lỗi giống nhau: giữ **một tệp từ duy nhất cho mỗi cấp**, và chỉ thêm từ mới khi từ cũ đã qua vòng 2. Tệp càng gọn, bạn càng dễ ôn và càng ít bỏ dở giữa đường."
        ]
      }
    ],
    faq: [
      {
        q: "TOPIK có công bố danh sách từ vựng chính thức không?",
        a: "Không. Ban tổ chức không phát hành danh sách từ cho từng cấp hay từng kỳ. Con số hay được dẫn lại là bộ từ của khung giáo trình chuẩn tiếng Hàn quốc tế, dùng làm mốc tham chiếu cho giáo trình và trường học, không phải đề cương ôn thi."
      },
      {
        q: "Học 2.000 từ có đủ thi TOPIK 4 không?",
        a: "Không đủ nếu chỉ tính số lượng. Cấp 4 tương ứng khoảng 5.690 từ cộng dồn theo khung tham chiếu. Tuy vậy người có 3.000 từ dùng tốt, đọc được câu dài và đoán từ trong ngữ cảnh vẫn có thể đạt 4급, còn người thuộc 5.000 từ mà không đọc được đoạn văn thì khó."
      },
      {
        q: "Nên học từ theo chủ đề hay theo cấp?",
        a: "Theo cấp trước, theo chủ đề sau. Cấp cho bạn biết khối lượng và độ khó tăng dần, còn chủ đề giúp nhớ theo cụm như bệnh viện, ngân hàng, tuyển dụng. Cách hợp lý là học theo cấp, và trong mỗi cấp gom từ thành bốn năm chủ đề gần với đề thi."
      }
    ],
    sources: [
      {
        title: "Khung giáo trình chuẩn tiếng Hàn quốc tế: số từ theo cấp - Viện Ngôn ngữ Quốc gia Hàn Quốc",
        url: "https://www.korean.go.kr/nkview/nklife/2018_2/28_0203.pdf"
      },
      {
        title: "TOPIK test format and levels - National Institute for International Education",
        url: "https://www.niied.go.kr/web/NIIED/contents/niiedEng/eng_topikOverview"
      },
      {
        title: "TOPIK 기출문제 (đề thi các kỳ trước) - topik.go.kr",
        url: "https://www.topik.go.kr/TWSTDY/TWSTDY0090.do"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "kiip-la-gi",
    category: "ky-thi",
    title: "KIIP là gì? 5 cấp, thời gian học và lợi ích visa, quốc tịch",
    description: "KIIP là chương trình hội nhập của Bộ Tư pháp Hàn Quốc: 5 cấp, tổng 515 giờ học, miễn chứng minh tiếng Hàn khi xin thường trú và miễn phỏng vấn quốc tịch.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "KIIP là gì?",
        paragraphs: [
          "KIIP là **Chương trình hội nhập xã hội Hàn Quốc** (Korea Immigration and Integration Program), do Bộ Tư pháp Hàn Quốc vận hành qua cổng thông tin socinet.go.kr. Chương trình gồm các lớp tiếng Hàn và hiểu biết xã hội, chia theo cấp, dành cho người nước ngoài đang sống tại Hàn Quốc.",
          "Điểm khác biệt so với các lớp tiếng Hàn thương mại: KIIP là chương trình của nhà nước, gắn với hồ sơ thường trú và quốc tịch. Học xong một cấp, kết quả được ghi nhận trên hệ thống của Bộ Tư pháp, và chính kết quả đó tạo ra các quyền lợi về cư trú.",
          "Vì gắn với hồ sơ, KIIP không phải chỗ học giao tiếp nhanh. Lớp học nặng về ngữ pháp, đọc hiểu và kiến thức xã hội, đúng những gì bài kiểm tra cuối cấp và bài tổng hợp của Bộ Tư pháp hỏi."
        ]
      },
      {
        heading: "5 cấp KIIP học bao nhiêu giờ?",
        paragraphs: [
          "Chương trình có một cấp 0 dự bị và năm cấp chính. Cấp 1 đến cấp 4 mỗi cấp 100 giờ; cấp 5 gồm 70 giờ cơ bản và 30 giờ chuyên sâu. Cộng cả cấp 0, người học cần khoảng 515 giờ để đi hết chương trình.",
          "Mỗi cấp kết thúc bằng một bài đánh giá riêng, không phải một kỳ thi chung. Cấp 4 kết thúc bằng bài đánh giá giữa chương trình, còn cấp 5 có hai bài tổng hợp khác nhau: một cho thường trú, một cho quốc tịch."
        ],
        table: {
          head: [
            "Cấp",
            "Nội dung",
            "Số giờ",
            "Bài đánh giá"
          ],
          rows: [
            [
              "0",
              "Dự bị, làm quen chữ và lớp học",
              "15",
              "Không có"
            ],
            [
              "1",
              "Sơ cấp 1",
              "100",
              "Đánh giá cấp 1"
            ],
            [
              "2",
              "Sơ cấp 2",
              "100",
              "Đánh giá cấp 2"
            ],
            [
              "3",
              "Trung cấp 1",
              "100",
              "Đánh giá cấp 3"
            ],
            [
              "4",
              "Trung cấp 2",
              "100",
              "Đánh giá giữa chương trình"
            ],
            [
              "5",
              "Cơ bản 70 giờ và chuyên sâu 30 giờ",
              "100",
              "Tổng hợp cho thường trú, tổng hợp cho quốc tịch"
            ]
          ]
        }
      },
      {
        heading: "Học KIIP được miễn những gì?",
        paragraphs: [
          "Đây là phần khiến KIIP đáng học với người định ở lâu. Hoàn thành chương trình giúp bạn **được miễn chứng minh năng lực tiếng Hàn** khi xin thường trú, và miễn cả bước thực địa kiểm tra điều kiện sống, theo danh sách quyền lợi của Bộ Tư pháp.",
          "Với các loại visa khác, kết quả KIIP được tính điểm cộng và cũng thay cho giấy chứng minh tiếng Hàn. Với hồ sơ xin visa từ nước ngoài, chương trình được nêu là một cách miễn chứng minh năng lực tiếng Hàn.",
          "Nói cách khác, KIIP không chỉ là lớp học. Nó là một loại giấy tờ: bạn dùng kết quả để bớt giấy tờ ở những bước mà người khác phải nộp chứng chỉ TOPIK hoặc lịch sử cư trú."
        ],
        items: [
          "- Xin thường trú: miễn chứng minh năng lực tiếng Hàn, miễn thực địa kiểm tra.",
          "- Đổi hoặc xin loại visa khác: được tính điểm cộng, miễn chứng minh tiếng Hàn.",
          "- Xin visa từ nước ngoài: có thể dùng để miễn chứng minh năng lực tiếng Hàn.",
          "- Xin quốc tịch: bài kiểm tra viết được thay bằng bài tổng hợp của KIIP."
        ]
      },
      {
        heading: "KIIP và quốc tịch Hàn Quốc",
        paragraphs: [
          "Từ ngày 1 tháng 3 năm 2018, bài kiểm tra viết khi xin quốc tịch được thay bằng **bài tổng hợp dành cho người xin quốc tịch** trong KIIP. Ai học hết cấp 5 cơ bản và chuyên sâu rồi đỗ bài này sẽ được miễn phỏng vấn quốc tịch.",
          "Người chưa học hết vẫn có đường khác: sau khi nộp hồ sơ xin quốc tịch, trong vòng một năm bạn được dự bài tổng hợp tối đa ba lần. Đỗ theo đường này thì hồ sơ được xét, nhưng không được miễn phỏng vấn và không được ghi nhận là đã hoàn thành chương trình.",
          "Cả hai đường đều rút ngắn thời gian chờ xét hồ sơ. Điều này quan trọng vì thời gian xử lý hồ sơ quốc tịch tính bằng năm, và mỗi bước thiếu giấy tờ đều đẩy bạn lùi lại phía sau."
        ]
      },
      {
        heading: "Ai nên học KIIP, ai không cần?",
        paragraphs: [
          "Người có kế hoạch ở lại dài hạn nên tính KIIP sớm: vợ chồng của công dân Hàn, người lao động đã ổn định việc làm, người đang chuẩn bị hồ sơ thường trú. Với nhóm này, 515 giờ học đổi lấy việc bớt hẳn một tầng giấy tờ.",
          "Du học sinh ngắn hạn thì thường không cần. Nếu bạn học hai năm rồi về, chứng chỉ TOPIK phục vụ tốt hơn cho tuyển sinh, học bổng và xin việc, còn KIIP chỉ có giá trị khi gắn với hồ sơ cư trú.",
          "Điều kiện tham gia và cách xếp cấp được kiểm tra qua bài đánh giá đầu vào trên socinet, nên hãy xem theo loại visa và địa phương của bạn thay vì theo lời kể. Mỗi văn phòng quản lý có thể có lịch lớp và quy định nhận hồ sơ khác nhau."
        ]
      }
    ],
    faq: [
      {
        q: "Học KIIP có mất tiền không?",
        a: "Học phí lớp học do nhà nước chi trả, nên phần lớn người học không phải đóng tiền lớp. Tuy vậy vẫn có các khoản như sách giáo trình và lệ phí cho bài đánh giá đầu vào hoặc bài tổng hợp. Mức phí thay đổi theo địa phương và theo từng đợt, nên kiểm tra trên socinet trước khi đăng ký."
      },
      {
        q: "TOPIK 4급 có được miễn học KIIP không?",
        a: "Không miễn cả chương trình. Điểm TOPIK được dùng khi xếp cấp đầu vào, nên người có trình độ khá có thể vào thẳng cấp cao hơn thay vì học từ cấp 1. Nhưng quyền lợi về thường trú và quốc tịch chỉ tính khi bạn hoàn thành các cấp theo quy định, không tính theo điểm xếp cấp."
      },
      {
        q: "KIIP khác lớp tiếng Hàn ở trung tâm thế nào?",
        a: "KIIP là chương trình của Bộ Tư pháp, có giáo trình và bài đánh giá thống nhất, kết quả được ghi vào hồ sơ cư trú. Trung tâm tư nhân dạy theo mục tiêu riêng, thường nhanh hơn về giao tiếp nhưng không tạo ra quyền lợi giấy tờ. Chọn bên nào là chọn giữa tốc độ học và giá trị hồ sơ."
      }
    ],
    sources: [
      {
        title: "사회통합프로그램 과정 및 이수시간 (các cấp và số giờ học) - socinet.go.kr",
        url: "https://www.socinet.go.kr/soci/contents/PgmCosCopl.jsp?q_global_menu_id=S_SIP_SUB02"
      },
      {
        title: "사회통합프로그램 도입취지와 이수혜택 (quyền lợi khi hoàn thành) - socinet.go.kr",
        url: "https://www.socinet.go.kr/soci/contents/PgmIntrPurp.jsp?q_global_menu_id=S_SIP_SUB01"
      },
      {
        title: "영주 및 귀화 신청 안내 (thường trú và quốc tịch) - socinet.go.kr",
        url: "https://www.socinet.go.kr/soci/contents/PgmConnLt.jsp?q_global_menu_id=S_SIP_SUB13"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "eps-topik-thi-tieng-han-di-lam",
    category: "ky-thi",
    title: "EPS-TOPIK là gì? Kỳ thi tiếng Hàn để đi làm ở Hàn Quốc",
    description: "EPS-TOPIK gồm 40 câu, 100 điểm, 50 phút, dùng cho visa E-9. Khác TOPIK ở chỗ không chia cấp, không có phần viết, và xét đỗ theo tương quan điểm từng ngành.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "EPS-TOPIK là gì?",
        paragraphs: [
          "EPS-TOPIK là **kỳ thi tiếng Hàn của chương trình cấp phép việc làm** (Employment Permit System), do Cơ quan Phát triển Nguồn nhân lực Hàn Quốc tổ chức cho người nước ngoài muốn sang làm việc theo visa E-9. Bài thi có 40 câu, 100 điểm, làm trong 50 phút.",
          "Kết quả không phải chứng chỉ năng lực tiếng Hàn như TOPIK. Nó là điều kiện để vào **danh sách ứng viên**: người đỗ được đưa vào danh sách, chủ sử dụng lao động chọn từ danh sách đó, rồi hồ sơ mới đi tiếp sang bước xin visa.",
          "Vì vậy mục tiêu của bạn không phải học tiếng Hàn cho đẹp hồ sơ, mà là vượt qua một bài kiểm tra chọn người. Hai kỳ thi phục vụ hai mục đích khác nhau, và chuẩn bị cho chúng cũng khác nhau."
        ]
      },
      {
        heading: "Cấu trúc bài thi EPS-TOPIK",
        paragraphs: [
          "Bài thi chia đều cho hai kỹ năng, mỗi kỹ năng 20 câu, 50 điểm, 25 phút. Không có phần viết, không có phần nói, không có câu hỏi mở. Toàn bộ là trắc nghiệm bốn lựa chọn.",
          "Phần đọc gồm từ vựng và ngữ pháp, đọc hiểu thông tin thực tế như biển báo và mẫu đơn, rồi đọc hiểu đoạn. Phần nghe gồm nghe âm và chữ, nghe kèm hình ảnh, rồi nghe hội thoại hoặc câu chuyện ngắn."
        ],
        table: {
          head: [
            "Phần",
            "Nội dung",
            "Số câu",
            "Điểm",
            "Thời gian"
          ],
          rows: [
            [
              "Nghe",
              "Âm và chữ, hình ảnh, hội thoại hoặc câu chuyện",
              "20",
              "50",
              "25 phút"
            ],
            [
              "Đọc",
              "Từ vựng và ngữ pháp, thông tin thực tế, đọc hiểu",
              "20",
              "50",
              "25 phút"
            ],
            [
              "Tổng",
              "Trắc nghiệm bốn lựa chọn",
              "40",
              "100",
              "50 phút"
            ]
          ]
        }
      },
      {
        heading: "EPS-TOPIK khác TOPIK ở đâu?",
        paragraphs: [
          "Khác biệt lớn nhất là **không có ngưỡng điểm cố định**. TOPIK đỗ theo mốc điểm công bố trước, còn EPS-TOPIK xét theo tương quan: điểm phải trên mức sàn của ngành bạn chọn, và thứ tự lấy từ cao xuống thấp cho đến hết chỉ tiêu.",
          "Điều đó nghĩa là không có câu trả lời cố định cho câu hỏi cần bao nhiêu điểm. Cùng một mức điểm có thể đỗ ngành này và trượt ngành khác, tùy số người nộp và chỉ tiêu từng đợt. Đây là lý do các con số truyền miệng trên diễn đàn ít giá trị.",
          "Khác biệt thứ hai là phạm vi. TOPIK kiểm tra tiếng Hàn học thuật và xã hội để học đại học hoặc làm việc chuyên môn; EPS-TOPIK bám sát tiếng Hàn trong nhà máy, công trường và sinh hoạt công nghiệp, đúng phần từ vựng của bộ giáo trình chuẩn do cơ quan này phát hành."
        ]
      },
      {
        heading: "Điều kiện dự thi gồm những gì?",
        paragraphs: [
          "Kỳ thi dành cho người từ 18 đến 39 tuổi, không có tiền án, chưa từng bị trục xuất khỏi Hàn Quốc và không thuộc diện bị cấm nhập cảnh. Đây là các điều kiện công bố trên trang của kỳ thi, không phải tiêu chí do trung tâm luyện thi đặt ra.",
          "Có thêm giới hạn về thời gian đã từng dùng visa E-9 hoặc E-10: mỗi loại không quá 5 năm, và tổng thời gian dùng cả hai loại cũng không quá 5 năm. Người đã đi và về nhiều lần cần kiểm tra kỹ mốc này trước khi đăng ký."
        ],
        items: [
          "- Tuổi từ 18 đến 39 tại thời điểm đăng ký.",
          "- Không có tiền án, không từng bị trục xuất khỏi Hàn Quốc.",
          "- Không thuộc diện bị hạn chế nhập cảnh.",
          "- Thời gian dùng visa E-9 không quá 5 năm, visa E-10 không quá 5 năm, tổng hai loại không quá 5 năm."
        ]
      },
      {
        heading: "Ôn EPS-TOPIK thế nào cho đúng?",
        paragraphs: [
          "Tài liệu gốc là **bộ giáo trình chuẩn** của kỳ thi, tải miễn phí trên trang chính thức. Học hết bộ này quan trọng hơn học giáo trình giao tiếp, vì câu hỏi lấy từ đúng phạm vi từ vựng và mẫu câu trong đó.",
          "Vì mỗi phần chỉ 25 phút cho 20 câu, tốc độ là yếu tố quyết định. Hãy luyện đọc biển báo, mẫu đơn và đoạn ngắn trong thời gian giới hạn, thay vì đọc kỹ từng chữ. Một câu sai vì chậm chân đau như một câu sai vì không biết từ.",
          "Cuối cùng, hãy học theo ngành bạn định nộp. Từ vựng nhà máy, xây dựng, nông nghiệp hay ngư nghiệp khác nhau khá nhiều, và phần đọc hiểu thực tế thường rơi vào đúng ngành đó."
        ]
      }
    ],
    faq: [
      {
        q: "EPS-TOPIK có cần học viết không?",
        a: "Không. Bài thi chỉ có trắc nghiệm bốn lựa chọn, không có phần viết hay phần nói. Vì vậy đừng dành thời gian luyện viết luận hay sửa phát âm từng âm tiết. Hãy dồn thời gian vào nghe hiểu nhanh và đọc thông tin thực tế, đúng hai phần được chấm điểm."
      },
      {
        q: "Đỗ EPS-TOPIK có được sang Hàn ngay không?",
        a: "Không. Đỗ chỉ đưa bạn vào danh sách ứng viên. Sau đó chủ sử dụng lao động chọn hồ sơ, hai bên ký hợp đồng, rồi bạn mới làm thủ tục xin visa E-9. Thời gian chờ phụ thuộc chỉ tiêu và ngành, có thể kéo dài nhiều tháng."
      },
      {
        q: "Điểm EPS-TOPIK giữ được bao lâu?",
        a: "Kết quả được dùng cho các đợt tuyển trong thời hạn do cơ quan tổ chức công bố, và mỗi đợt có quy định riêng về việc dùng lại điểm cũ. Vì con số này thay đổi theo đợt, hãy đọc thông báo tuyển dụng của đợt bạn nộp thay vì dựa vào mốc của đợt trước."
      }
    ],
    sources: [
      {
        title: "한국어능력시험 소개: cấu trúc 40 câu, 100 điểm, 50 phút - EPS-TOPIK",
        url: "https://epstopik.hrdkorea.or.kr/epstopik/abot/exam/selectTopikDesc.do?lang=ko"
      },
      {
        title: "What is EPS-TOPIK: structure and eligibility - EPS-TOPIK",
        url: "https://epstopik.hrdkorea.or.kr/epstopik/abot/exam/selectTopikDesc.do?lang=en"
      },
      {
        title: "한국어표준교재 (giáo trình chuẩn của kỳ thi) - 외국인고용관리시스템",
        url: "https://www.eps.go.kr/exam/The_Standard_Textbook_of_EPS-TOPIK.pdf"
      },
      {
        title: "외국인고용관리시스템 (hệ thống cấp phép việc làm) - eps.go.kr",
        url: "https://www.eps.go.kr/eo/EmployJobProc.eo?tabGb=06"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "topik-vs-ska-nen-thi-cai-nao",
    category: "ky-thi",
    title: "TOPIK hay SKA: nên thi cái nào cho mục tiêu của bạn?",
    description: "TOPIK được công nhận rộng, SKA miễn phí và có cả phần nói. So sánh số câu, lệ phí, thang điểm, số đợt thi và nơi công nhận để chọn đúng kỳ thi cho mục tiêu.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Nên thi TOPIK hay SKA?",
        paragraphs: [
          "Nếu mục tiêu là **du học, xin visa hoặc tuyển dụng**, hãy thi TOPIK, vì hầu hết trường và công ty ghi mức TOPIK trong điều kiện tuyển. Chọn SKA khi bạn cần một bài có cả bốn kỹ năng, muốn thi miễn phí, hoặc trường bạn nhắm tới nằm trong danh sách chấp nhận SKA.",
          "Hai kỳ thi không thay thế nhau hoàn toàn. TOPIK là **thước đo chuẩn** của thị trường, còn SKA là lựa chọn mới, rẻ và tiện hơn ở một số nơi, nhưng độ phủ hồ sơ còn hẹp.",
          "Bài này so sánh theo tiêu chí bạn thực sự phải cân: ai công nhận, thi mấy lần một năm, bao nhiêu tiền, và bài thi hỏi gì."
        ]
      },
      {
        heading: "So sánh nhanh TOPIK và SKA",
        paragraphs: [
          "Số liệu dưới đây lấy từ trang chính thức của hai kỳ thi và bảng công bố của Quỹ Học viện Vua Sejong. Lệ phí TOPIK tính theo won, áp dụng cho thí sinh đăng ký tại Hàn Quốc.",
          "Khác biệt về nội dung cũng đáng cân: câu hỏi SKA bám vào tình huống đời sống như hỏi đường, mua hàng, sắp lịch; TOPIK dùng nhiều ngữ liệu học thuật và nghề nghiệp hơn. Nếu đề TOPIK khiến bạn thấy xa vốn sống của mình, SKA sẽ dễ thở hơn."
        ],
        table: {
          head: [
            "Tiêu chí",
            "TOPIK (bản giấy)",
            "SKA"
          ],
          rows: [
            [
              "Kỹ năng",
              "Nghe, đọc, viết; nói thi riêng",
              "Nghe, đọc, viết, nói trong một bài"
            ],
            [
              "Số câu",
              "104 câu ở TOPIK II",
              "113 câu"
            ],
            [
              "Thời gian",
              "180 phút ở TOPIK II",
              "170 phút"
            ],
            [
              "Thang điểm",
              "300 điểm, 6 cấp",
              "800 điểm, 6 cấp"
            ],
            [
              "Lệ phí",
              "40.000 won cho TOPIK I, 55.000 won cho TOPIK II",
              "Miễn phí"
            ],
            [
              "Số đợt",
              "15 đợt trong năm 2027",
              "3 đợt trong năm 2026"
            ],
            [
              "Nơi công nhận",
              "Hầu hết trường đại học và doanh nghiệp",
              "Một số trường và học bổng cụ thể"
            ]
          ]
        }
      },
      {
        heading: "SKA được công nhận ở đâu?",
        paragraphs: [
          "Theo danh sách công bố tới tháng 12 năm 2025, SKA được dùng cho điều kiện visa du học tại đại sứ quán Hàn Quốc ở Uzbekistan, cho điều kiện nhập học của một nhóm trường gồm Đại học Korea, Kookmin, Wonkwang, Yeungnam, Kyungwoon, Sungkyul và Anyang, cùng một số chương trình riêng.",
          "SKA cũng được dùng khi tuyển học giả của Quỹ POSCO TJ Park, tức có giá trị thật trong một số hồ sơ học bổng. Nhưng so với TOPIK, danh sách này vẫn ngắn, và phần lớn trường không nêu SKA trong điều kiện tuyển.",
          "Điểm mạnh khác của SKA là **miễn phí và có phần nói tính vào tổng điểm**. Với người mạnh giao tiếp nhưng yếu viết luận, đây là lợi thế rõ, vì TOPIK tách phần nói thành kỳ thi riêng và phần nói đó chưa được tổ chức ở nước ngoài."
        ]
      },
      {
        heading: "Khi nào SKA là lựa chọn tốt hơn?",
        paragraphs: [
          "Ba tình huống SKA hợp lý: bạn chưa có hồ sơ du học và chỉ muốn biết trình độ mình đang ở đâu; trường bạn nhắm tới có tên trong danh sách chấp nhận; hoặc bạn cần một bài có điểm nói để nộp cho chương trình học bổng cụ thể."
        ],
        items: [
          "- Cần kiểm tra trình độ miễn phí trước khi quyết định có thi TOPIK hay không.",
          "- Đang ở gần một Học viện Vua Sejong và không tiện đi tới điểm thi TOPIK.",
          "- Hồ sơ học bổng hoặc trường nhắm tới có nêu SKA trong điều kiện.",
          "- Muốn có điểm nói nhưng không thể dự TOPIK Speaking vì kỳ thi này chưa mở ở nước ngoài."
        ]
      },
      {
        heading: "Có nên thi cả hai?",
        paragraphs: [
          "Với người có thời gian, thi SKA trước rồi thi TOPIK sau là cách hợp lý. SKA miễn phí, cho bạn một điểm chuẩn và một buổi thi thật, còn TOPIK vẫn là giấy tờ chính trong hồ sơ.",
          "Đừng đảo ngược thứ tự nếu bạn đang gấp hạn nộp. Ôn cho SKA không thay được ôn cho TOPIK, vì dạng câu và độ khó ngữ liệu khác nhau; dùng SKA như bước kiểm tra thì có ích, dùng nó như bước luyện đề thì lệch mục tiêu.",
          "Cuối cùng, hãy đọc điều kiện tuyển của đúng trường hoặc đúng công ty bạn nhắm tới. Một dòng trong thông báo tuyển sinh có giá trị hơn mọi bảng so sánh chung, kể cả bảng trong bài này."
        ]
      }
    ],
    faq: [
      {
        q: "SKA có thay được TOPIK khi xin visa không?",
        a: "Chỉ trong một số trường hợp cụ thể. Hiện SKA được nêu trong điều kiện visa du học tại đại sứ quán Hàn Quốc ở Uzbekistan, không phải quy định chung cho mọi nước. Nếu bạn xin visa ở Việt Nam hoặc xin visa lao động, hãy dùng TOPIK và kiểm tra thông báo của cơ quan tiếp nhận hồ sơ."
      },
      {
        q: "Thi SKA có khó hơn TOPIK không?",
        a: "Không hẳn. SKA có thêm phần nói và phần viết ngắn, nên người viết tốt nhưng nói kém sẽ thấy khó hơn. Ngược lại, ngữ liệu SKA gần đời sống hơn, ít đoạn học thuật dài. Độ khó tùy điểm mạnh của bạn chứ không theo một thứ hạng chung."
      },
      {
        q: "Nộp SKA cho trường không nêu trong danh sách thì sao?",
        a: "Rất có thể hồ sơ không được tính. Trường thường chỉ chấp nhận chứng chỉ họ đã ghi trong thông báo tuyển sinh, và danh sách chấp nhận SKA hiện còn ngắn. Hãy gửi email hỏi phòng tuyển sinh trước khi đăng ký thi, để không mất một đợt dự thi."
      }
    ],
    sources: [
      {
        title: "TOPIK test format and levels - National Institute for International Education",
        url: "https://www.niied.go.kr/web/NIIED/contents/niiedEng/eng_topikOverview"
      },
      {
        title: "Topik vs. SKA: which Korean language test is best for study and jobs? - Korea JoongAng Daily",
        url: "https://www.koreajoongangdaily.com/korea/as-demand-for-korean-tests-grows-a-new-exam-is-broadening-access-but-will-more-colleges-recognize-it/12916109"
      },
      {
        title: "SKA: the Sejong Korean Language Assessment, structure and recognition - King Sejong Institute Montreal",
        url: "https://coursdecoreen.ca/en/notice/ska-the-sejong-korean-language-assessment"
      },
      {
        title: "TOPIK 한국어능력시험 - trang chính thức",
        url: "https://www.topik.go.kr/"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "hoc-tieng-han-bang-anki",
    category: "meo-hoc",
    title: "Học tiếng Hàn bằng Anki: bộ thẻ, cài đặt và lịch ôn",
    description: "Anki giữ từ vựng tiếng Hàn trong trí nhớ dài hạn nếu bộ thẻ và cài đặt đúng. Cách dựng ba loại thẻ, bật FSRS, đặt giới hạn mỗi ngày và xử lý thẻ khó.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Vì sao nên học từ vựng tiếng Hàn bằng Anki?",
        paragraphs: [
          "Anki là phần mềm lặp lại ngắt quãng: mỗi thẻ được hẹn lại đúng lúc bạn sắp quên, nên bạn ôn ít hơn mà nhớ lâu hơn. Với tiếng Hàn, lợi thế lớn nhất là nó giữ được **khối lượng từ lớn** qua nhiều tháng mà không cần lịch ôn tự chế.",
          "Nhưng Anki không dạy bạn nói. Nó chỉ giữ những gì bạn đã hiểu, nên thẻ phải được tạo sau khi bạn đã gặp từ trong câu, trong bài đọc hoặc trong đề thi. Tạo thẻ trước khi hiểu là cách nhanh nhất để có một bộ thẻ đẹp mà vô dụng.",
          "Điều thứ hai cần biết trước khi bắt đầu: chi phí thật của Anki không phải thời gian tạo thẻ, mà là **số thẻ đến hạn mỗi ngày**. Thêm 50 thẻ mỗi ngày trong một tuần sẽ tạo ra một núi thẻ đến hạn vào tuần thứ ba."
        ]
      },
      {
        heading: "Bộ thẻ nên có những gì?",
        paragraphs: [
          "Đang cân nhắc giữa Anki và app khác? Xem bài [app học tiếng Hàn nào tốt](/blog/app-hoc-tieng-han).",
          "Ba loại thẻ dưới đây đủ cho hầu hết người học từ TOPIK 3 trở lên. Đừng làm cả ba cùng lúc; hãy bắt đầu với loại thứ nhất trong một tháng đầu, rồi thêm loại thứ hai khi nhịp ôn đã ổn định."
        ],
        table: {
          head: [
            "Loại thẻ",
            "Mặt trước",
            "Mặt sau",
            "Số thẻ mới mỗi ngày"
          ],
          rows: [
            [
              "Từ đơn",
              "Từ tiếng Hàn, kèm âm thanh",
              "Nghĩa, một câu ví dụ lấy từ đề",
              "10 đến 15"
            ],
            [
              "Cụm từ",
              "Một cụm hay gặp trong đề",
              "Nghĩa và ngữ cảnh dùng",
              "5 đến 10"
            ],
            [
              "Ngữ pháp",
              "Câu có chỗ trống",
              "Đuôi câu đúng và lý do chọn",
              "3 đến 5"
            ]
          ]
        }
      },
      {
        heading: "Cài đặt nào cần đổi?",
        paragraphs: [
          "Bật **FSRS**, thuật toán lập lịch mới của Anki, thay cho cách tính cũ. FSRS học từ chính lịch sử ôn của bạn nên lịch hẹn sát hơn, và bạn điều khiển độ dày của lịch bằng mức độ ghi nhớ mong muốn: đặt cao thì ôn nhiều hơn, đặt thấp thì ít hơn.",
          "Đặt giới hạn thẻ mới mỗi ngày thấp hơn khả năng thật của bạn, khoảng 10 đến 15 thẻ. Con số này không phải mục tiêu để đạt, mà là van an toàn: khi số thẻ đến hạn tăng, bạn giảm số thẻ mới chứ không bỏ buổi ôn.",
          "Đặt ngưỡng thẻ khó (leech) để Anki tự đánh dấu những thẻ bạn sai liên tục. Thẻ bị đánh dấu nghĩa là cách hỏi hiện tại không hiệu quả, nên sửa thẻ hoặc tách thành hai thẻ nhỏ, thay vì tiếp tục trả lời sai."
        ]
      },
      {
        heading: "Lịch ôn thực tế mỗi ngày",
        paragraphs: [
          "Một buổi ôn tốt kéo dài 15 đến 25 phút và làm đúng thứ tự: thẻ đến hạn trước, thẻ mới sau. Nếu bạn làm ngược, bạn sẽ tiêu hết thời gian vào thẻ mới và bỏ dở phần ôn lại, đúng phần quyết định việc nhớ lâu."
        ],
        items: [
          "- Ôn hết thẻ đến hạn, kể cả khi phải cắt bớt số thẻ mới trong ngày.",
          "- Trả lời thành tiếng với thẻ từ đơn, để luyện cả phát âm chứ không chỉ nhận mặt.",
          "- Dừng lại ở thẻ sai ba lần và sửa thẻ ngay trong buổi, đừng để sang hôm sau.",
          "- Dành 10 phút cuối tuần xóa thẻ trùng và thẻ đã quá dễ."
        ]
      },
      {
        heading: "Ba lỗi khiến bộ thẻ chết dần",
        paragraphs: [
          "Lỗi thứ nhất là thẻ một mặt chỉ có từ và nghĩa. Bạn nhận ra từ khi nhìn nhưng không dùng được khi nghe, vì mặt trước không có âm thanh và mặt sau không có câu.",
          "Lỗi thứ hai là nhồi cả năm nghĩa vào một thẻ. Mỗi lần ôn, bạn phải nhớ cả khối, sai một nghĩa là đánh dấu sai, và thẻ nhanh chóng thành thẻ khó. Hãy tách theo nghĩa hay dùng nhất.",
          "Lỗi thứ ba là bỏ buổi ôn rồi quay lại sau hai tuần. Lịch FSRS sẽ dồn thẻ đến hạn vào đúng ngày bạn quay lại, và cảm giác bị ngợp đó là lý do nhiều người bỏ Anki. Thà ôn 5 phút mỗi ngày còn hơn 40 phút mỗi tuần."
        ]
      }
    ],
    faq: [
      {
        q: "Mỗi ngày nên thêm bao nhiêu thẻ mới?",
        a: "Từ 10 đến 15 thẻ là mức bền cho người đi học hoặc đi làm, vì mỗi thẻ mới sẽ quay lại vài lần trong hai tuần đầu. Nếu bạn đang có việc ôn thi cấp tốc thì có thể lên 25, nhưng phải giảm ngay khi số thẻ đến hạn vượt 150 mỗi ngày."
      },
      {
        q: "Có nên dùng bộ thẻ tải sẵn trên mạng không?",
        a: "Dùng được nhưng nên chọn lọc. Bộ tải sẵn thường có 5.000 đến 10.000 thẻ, nhiều thẻ chứa từ bạn chưa gặp và sẽ không gặp trong ba tháng tới. Cách hợp lý là tải bộ lớn để tra, rồi tự tạo thẻ cho những từ bạn gặp trong đề hoặc bài đọc."
      },
      {
        q: "Anki có thay được việc luyện nghe và nói không?",
        a: "Không. Anki chỉ giữ từ và mẫu câu trong trí nhớ, không tạo phản xạ nghe hay nói. Bạn vẫn cần nghe đề thật và nói thành tiếng mỗi ngày. Giá trị của Anki là giải phóng thời gian: nhờ nó, buổi nghe của bạn không còn phải dừng lại tra từ."
      }
    ],
    sources: [
      {
        title: "Deck options: FSRS, learning steps, daily limits and leeches - Anki manual",
        url: "https://docs.ankiweb.net/deck-options.html"
      },
      {
        title: "Studying: how reviews and scheduling work - Anki manual",
        url: "https://docs.ankiweb.net/studying.html"
      },
      {
        title: "Anki downloads for desktop and mobile - apps.ankiweb.net",
        url: "https://apps.ankiweb.net/"
      },
      {
        title: "TOPIK 기출문제 (nguồn tạo thẻ từ đề thật) - topik.go.kr",
        url: "https://www.topik.go.kr/TWSTDY/TWSTDY0090.do"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "shadowing-tieng-han",
    category: "meo-hoc",
    title: "Shadowing tiếng Hàn: cách làm, thời lượng và lỗi thường gặp",
    description: "Shadowing là nói đuổi theo băng, chậm hơn người nói khoảng một giây. Chọn đoạn 30 giây, làm bốn bước, giữ 15 phút mỗi ngày và tránh bốn lỗi.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Shadowing là gì và có tác dụng gì?",
        paragraphs: [
          "Shadowing là nói đuổi theo băng thu âm, chậm hơn người nói khoảng một giây, không dừng lại để hiểu. Bạn lặp lại cả nhịp, trọng âm và chỗ ngắt hơi của người bản xứ, nên bài tập này tác động vào **phản xạ nói** chứ không phải vốn từ.",
          "Với tiếng Hàn, lợi ích rõ nhất là các đuôi câu và ngữ điệu câu hỏi. Người Việt thường nói tiếng Hàn đúng ngữ pháp nhưng phẳng về nhịp, và shadowing là cách sửa nhịp nhanh hơn học quy tắc phát âm.",
          "Nó không thay được học từ vựng hay luyện viết. Shadowing chỉ hiệu quả khi bạn đã hiểu đoạn băng ở mức tám phần mười; nói đuổi một đoạn không hiểu chỉ tạo ra âm thanh giống mà không có nghĩa."
        ]
      },
      {
        heading: "Chọn tài liệu nào?",
        paragraphs: [
          "Tiêu chí chọn rất đơn giản: có lời thoại, có bản thu rõ, và đoạn dài khoảng 20 đến 40 giây. Ba nguồn dưới đây đều miễn phí và có sẵn lời thoại để bạn đối chiếu.",
          "Đừng chọn tin tức, clip giải trí hay bài hát làm tài liệu chính. Chúng không có lời thoại đáng tin, thường có nhạc nền, và người nói không giữ nhịp đều. Những thứ đó dùng để nghe giải trí thì tốt, nhưng không dùng để sửa nhịp nói."
        ],
        table: {
          head: [
            "Nguồn",
            "Độ dài đoạn",
            "Phù hợp với"
          ],
          rows: [
            [
              "Đề TOPIK I, phần hội thoại",
              "15 đến 30 giây",
              "Người mới, cần nhịp chậm"
            ],
            [
              "Đề TOPIK II, phần hội thoại dài",
              "30 đến 60 giây",
              "Trung cấp, cần nói tự nhiên"
            ],
            [
              "Giáo trình chuẩn EPS-TOPIK",
              "20 đến 40 giây",
              "Người đi làm, từ vựng công xưởng"
            ]
          ]
        }
      },
      {
        heading: "Làm thế nào trong bốn bước?",
        paragraphs: [
          "Bốn bước dưới đây dành cho một đoạn 30 giây, làm trong khoảng 10 phút. Đừng đổi sang đoạn mới trong cùng buổi; độ lặp mới là phần tạo ra tiến bộ.",
          "Bước 3 là bước hay bị bỏ qua nhất. Nhiều người nghe xong, đọc lời thoại một lần rồi chuyển sang đoạn khác, nên không bao giờ nói đuổi đủ lâu để miệng quen với nhịp. Hãy giữ bước này ít nhất ba lượt cho mỗi đoạn."
        ],
        items: [
          "- Nghe trọn đoạn hai lần, không nhìn lời thoại, chỉ để nắm nội dung và nhịp.",
          "- Đọc lời thoại thành tiếng một lần, đánh dấu chỗ ngắt hơi và trọng âm bạn nghe được.",
          "- Nói đuổi theo băng, mắt nhìn lời thoại, chậm hơn người nói khoảng một giây.",
          "- Bỏ lời thoại, nói đuổi lại hai lần, rồi thu âm một lần và nghe lại để so nhịp."
        ]
      },
      {
        heading: "Bao nhiêu phút mỗi ngày là đủ?",
        paragraphs: [
          "**15 phút mỗi ngày** với **một đoạn duy nhất** tốt hơn 60 phút mỗi tuần với sáu đoạn. Cùng một đoạn nên được dùng lại ba đến năm ngày, vì đến ngày thứ ba bạn mới bắt đầu nói được mà không cần nhìn lời thoại.",
          "Nếu bạn đang luyện thi, hãy đặt shadowing ngay sau phần nghe của đề. Đoạn bạn vừa nghe sai là đoạn tốt nhất để nói đuổi, vì bạn đã có lý do cụ thể để nghe lại nó.",
          "Đừng đặt shadowing vào cuối buổi học khi đã mệt. Bài tập này cần tai và miệng cùng làm việc, nên 10 phút lúc tỉnh táo có giá trị hơn 25 phút lúc buồn ngủ."
        ]
      },
      {
        heading: "Bốn lỗi thường gặp",
        paragraphs: [
          "Lỗi đầu tiên là nói to hơn băng để át tiếng băng. Bạn cần nghe chính mình lệch chỗ nào so với người nói, nên hãy để âm lượng băng lớn hơn giọng bạn một chút.",
          "Lỗi thứ hai là chọn đoạn quá khó. Nếu bạn phải dừng lại tra từ ba lần trong 20 giây, đoạn đó chưa phù hợp để nói đuổi, hãy lùi xuống một cấp độ dễ hơn.",
          "Lỗi thứ ba là đọc thay vì nói đuổi: mắt bám lời thoại và miệng đọc đều, nhưng không còn bám nhịp của băng. Hãy bỏ lời thoại ở lượt cuối để kiểm tra xem bạn có thật sự bám được nhịp hay không. Lỗi thứ tư là đổi tài liệu liên tục: mỗi đoạn mới đòi tai làm quen lại từ đầu, và bạn không bao giờ đạt độ trôi cần thiết để sửa ngữ điệu."
        ]
      }
    ],
    faq: [
      {
        q: "Shadowing có cần hiểu hết đoạn băng không?",
        a: "Cần hiểu khoảng tám phần mười. Nếu hiểu dưới mức đó, bạn đang luyện bắt âm chứ không luyện nói, và rất khó biết mình có bám đúng nhịp hay không. Hãy đọc lời thoại trước một lượt, tra những từ chặn nghĩa, rồi mới nói đuổi."
      },
      {
        q: "Có thể vừa shadowing vừa học từ mới không?",
        a: "Không nên làm cùng lúc. Shadowing cần tai và miệng, còn ghi từ cần mắt và tay; làm gộp thì cả hai đều kém. Cách hợp lý là nói đuổi trước, sau đó ghi lại ba đến năm từ hay cụm bạn gặp trong đoạn vào bộ thẻ riêng."
      },
      {
        q: "Người mới bắt đầu nên shadowing bằng gì?",
        a: "Bắt đầu bằng hội thoại ngắn trong đề TOPIK I, vì tốc độ chậm, câu ngắn và có lời thoại chính thức. Chọn một đoạn 15 giây về chủ đề quen như mua hàng hoặc hẹn gặp, rồi giữ đúng đoạn đó trong ba ngày trước khi đổi. Ba ngày là mức tối thiểu để miệng bạn nói được câu đó mà không cần nhìn giấy."
      }
    ],
    sources: [
      {
        title: "TOPIK 기출문제: băng nghe và lời thoại các kỳ trước - topik.go.kr",
        url: "https://www.topik.go.kr/TWSTDY/TWSTDY0090.do"
      },
      {
        title: "한국어표준교재 EPS-TOPIK (hội thoại kèm lời thoại) - 외국인고용관리시스템",
        url: "https://www.eps.go.kr/exam/The_Standard_Textbook_of_EPS-TOPIK.pdf"
      },
      {
        title: "TOPIK test format and levels - National Institute for International Education",
        url: "https://www.niied.go.kr/web/NIIED/contents/niiedEng/eng_topikOverview"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "dictation-tieng-han",
    category: "meo-hoc",
    title: "Nghe chép chính tả tiếng Hàn: chọn tài liệu và quy trình 3 bước",
    description: "Nghe chép chính tả sửa đúng ba lỗi cùng lúc: bắt âm cuối, chia đuôi câu và viết đúng chính tả. Cách chọn đoạn 20 giây, chép theo cụm và ghi lỗi.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Nghe chép chính tả có tác dụng gì?",
        paragraphs: [
          "Chép chính tả là nghe một đoạn rồi viết lại đúng từng chữ. Bài tập này buộc bạn xử lý cùng lúc ba thứ mà đọc và nói không chạm tới: **bắt âm cuối**, **chia đuôi câu** và **viết đúng chính tả**.",
          "Với tiếng Hàn, âm cuối và biến âm là chỗ mất điểm nhiều nhất khi nghe. Khi chép, bạn không thể đoán theo nghĩa, vì phải viết ra chữ, nên chỗ nào nghe sai sẽ hiện ra ngay trên giấy.",
          "Bài tập này cũng là cách kiểm tra trình độ thật. Người hiểu ý đoạn văn vẫn có thể viết sai ba bốn chỗ trong một câu 15 chữ; nhìn những chỗ đó, bạn biết mình cần ôn phát âm hay ôn ngữ pháp."
        ]
      },
      {
        heading: "Chọn tài liệu: bắt đầu từ đâu?",
        paragraphs: [
          "Chọn đoạn có lời thoại chính thức để đối chiếu, và dài khoảng 20 giây. Bảng dưới đây xếp theo độ khó tăng dần; đừng bắt đầu ở dòng thứ ba nếu bạn chưa làm được dòng đầu.",
          "Lý do phải có lời thoại: không có nó, bạn không biết mình nghe sai ở đâu, và bài tập biến thành nghe hiểu thông thường. Lời thoại chính thức cũng cho bạn biết cách viết dấu cách và số, những thứ mà tai không bao giờ xác nhận được."
        ],
        table: {
          head: [
            "Tài liệu",
            "Độ dài",
            "Cái khó chính"
          ],
          rows: [
            [
              "Hội thoại ngắn TOPIK I",
              "15 đến 20 giây",
              "Âm cuối và số đếm"
            ],
            [
              "Hội thoại dài TOPIK II",
              "30 giây",
              "Biến âm, nói nhanh"
            ],
            [
              "Giáo trình chuẩn EPS-TOPIK",
              "20 đến 30 giây",
              "Từ vựng công việc"
            ],
            [
              "Tin tức ngắn",
              "30 đến 40 giây",
              "Tên riêng, số liệu"
            ]
          ]
        }
      },
      {
        heading: "Quy trình 3 bước",
        paragraphs: [
          "Ba bước dưới đây dành cho một đoạn 20 giây và mất khoảng 12 phút. Giữ đúng thứ tự, vì bước 2 chỉ có giá trị khi bạn chưa nhìn lời thoại.",
          "Đừng nghe lại cả đoạn khi đang chép. Nghe lại từng cụm ngắn giúp bạn nhớ đúng chỗ vừa dừng; nghe lại cả đoạn thì bạn phải dò lại từ đầu và dễ bỏ sót chữ ở giữa."
        ],
        items: [
          "- Nghe trọn đoạn hai lần, không viết gì, chỉ xác định có mấy câu và ai đang nói.",
          "- Nghe lại từng cụm 3 đến 5 giây, dừng sau mỗi cụm và viết ra, kể cả khi phải nghe lại cụm đó ba lần.",
          "- Mở lời thoại, so từng chữ, đánh dấu mọi chỗ khác và ghi lỗi vào một trong ba nhóm: âm, đuôi câu, chính tả."
        ]
      },
      {
        heading: "Ghi lỗi thế nào để không lặp lại?",
        paragraphs: [
          "Đừng chỉ gạch chân chỗ sai. Với mỗi lỗi, ghi bên cạnh điều bạn đã nghe nhầm, ví dụ nghe thành âm khác hoặc bỏ mất đuôi câu. Chính ghi chú đó mới giúp bạn nhận ra quy luật sai của mình.",
          "Sau mười đoạn, bạn sẽ thấy lỗi tụ lại thành hai ba nhóm, thường là âm cuối và đuôi câu. Lúc đó hãy dừng chép thêm và dành một tuần ôn đúng nhóm đó, rồi quay lại với đoạn khó hơn.",
          "Ghi lỗi cũng giúp bạn chọn tài liệu tiếp theo. Nếu phần lớn lỗi là tên riêng và số, bạn đang nghe bản tin quá sớm; nếu lỗi là đuôi câu, bạn cần ngữ pháp chứ không cần nghe nhiều hơn."
        ]
      },
      {
        heading: "Bao lâu thì thấy tiến bộ?",
        paragraphs: [
          "Với 12 phút mỗi ngày, phần lớn người học thấy số lỗi trên mỗi đoạn giảm rõ sau khoảng ba tuần. Đừng đo bằng cảm giác; hãy giữ một đoạn cũ và chép lại sau một tháng để so trực tiếp.",
          "Tiến bộ không đến đều. Có tuần bạn chép sạch một đoạn dễ, tuần sau sai chín chỗ trong đoạn khó hơn. Đó là dấu hiệu bạn đã tăng độ khó, không phải dấu hiệu bạn kém đi.",
          "Điều cần tránh là chép thật nhiều đoạn trong một ngày rồi nghỉ cả tuần. Chép chính tả là bài tập tai, và tai cần lặp lại đều đặn hơn là lặp lại nhiều."
        ]
      }
    ],
    faq: [
      {
        q: "Không có lời thoại thì có chép chính tả được không?",
        a: "Không nên. Không có lời thoại thì bạn không biết mình sai ở đâu, và bài tập biến thành nghe hiểu thông thường. Hãy chọn tài liệu có transcript chính thức như đề thi công bố hoặc giáo trình chuẩn, rồi mới chép."
      },
      {
        q: "Nên chép tay hay đánh máy?",
        a: "Chép tay tốt hơn cho người mới, vì bạn phải nhớ mặt chữ và viết đúng từng âm tiết. Đánh máy nhanh hơn nhưng bàn phím Hàn có gợi ý, nên lỗi chính tả dễ bị che mất. Khi đã quen, đánh máy giúp bạn chép được đoạn dài hơn trong cùng thời gian."
      },
      {
        q: "Chép chính tả có thay được luyện nói không?",
        a: "Không. Chép chính tả luyện tai và chính tả, không tạo phản xạ nói. Hai bài tập bổ sung cho nhau: chép giúp bạn nghe rõ âm cuối, còn nói đuổi giúp bạn tạo ra âm đó. Người chỉ chép thường hiểu tốt nhưng nói vẫn phẳng về nhịp."
      }
    ],
    sources: [
      {
        title: "TOPIK 기출문제: băng nghe kèm lời thoại - topik.go.kr",
        url: "https://www.topik.go.kr/TWSTDY/TWSTDY0090.do"
      },
      {
        title: "한국어표준교재 EPS-TOPIK (hội thoại kèm lời thoại) - 외국인고용관리시스템",
        url: "https://www.eps.go.kr/exam/The_Standard_Textbook_of_EPS-TOPIK.pdf"
      },
      {
        title: "TOPIK 한국어능력시험 - trang chính thức",
        url: "https://www.topik.go.kr/"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "luyen-viet-hangul",
    category: "meo-hoc",
    title: "Luyện viết Hangul: thứ tự nét đúng và cách tăng tốc độ",
    description: "Thứ tự nét của từng nhóm chữ Hangul, vì sao phải giữ đúng khung, lịch luyện 10 phút mỗi ngày và năm lỗi người Việt hay mắc khi viết tay trong giờ thi.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Viết Hangul đúng thứ tự nét là viết thế nào?",
        paragraphs: [
          "Thứ tự nét là quy ước viết mỗi chữ cái theo đúng chiều và đúng trình tự: phụ âm viết từ trái sang phải, từ trên xuống dưới; nguyên âm dọc viết nét sổ trước, nguyên âm ngang viết nét ngang trước. Viết đúng giúp chữ đều và nhanh tay hơn.",
          "Mỗi âm tiết nằm gọn trong một khung vuông: phụ âm đầu bên trái hoặc phía trên, nguyên âm bên phải hoặc phía dưới, phụ âm cuối (받침) ở dưới cùng. Ví dụ **가** [ga] gồm ㄱ rồi ㅏ, **한** [han] gồm ㅎ, ㅏ rồi ㄴ. Khung không đổi giữa các âm tiết."
        ]
      },
      {
        heading: "Vì sao phải viết đúng thứ tự nét?",
        paragraphs: [
          "Viết sai thứ tự không làm chữ sai nghĩa, nhưng làm chữ lệch khung, nét không đều và chậm hẳn khi phải viết nhanh trong giờ thi. Bài viết TOPIK chấm trên giấy, nên chữ rõ giúp bạn không mất điểm oan.",
          "Thứ tự này cũng là thứ tự chuẩn của bảng chữ cái, từ ㄱ đến ㅎ rồi từ ㅏ đến ㅣ. **한글 맞춤법** (chuẩn chính tả tiếng Hàn) quy định số lượng, thứ tự và tên gọi của các chữ cái tại điều 4, nên đây là mốc để tra."
        ]
      },
      {
        heading: "Thứ tự nét của từng nhóm chữ ra sao?",
        paragraphs: [
          "Bốn nhóm dưới đây phủ gần hết những gì bạn viết trong tháng đầu. Học theo nhóm dễ nhớ hơn học từng chữ rời."
        ],
        table: {
          head: [
            "Nhóm chữ",
            "Thứ tự nét",
            "Ví dụ"
          ],
          rows: [
            [
              "Nguyên âm dọc: ㅏ ㅑ ㅓ ㅕ ㅣ",
              "ㅏ ㅑ: nét sổ trước, gạch ngắn sau; ㅓ ㅕ: gạch ngắn trước",
              "아 [a], 어 [eo], 이 [i]"
            ],
            [
              "Nguyên âm ngang: ㅗ ㅛ ㅜ ㅠ ㅡ",
              "Nét ngang dài trước, gạch ngắn sau",
              "오 [o], 우 [u], 으 [eu]"
            ],
            [
              "Phụ âm khối: ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ",
              "Trái sang phải, trên xuống dưới",
              "가 [ga], 나 [na], 바 [ba]"
            ],
            [
              "Phụ âm có ㅎ: ㅎ ㅋ ㅌ",
              "Chấm ngắn trước, rồi nét ngang, rồi nét còn lại",
              "하 [ha], 카 [ka], 타 [ta]"
            ],
            [
              "Nguyên âm ghép: ㅘ ㅝ ㅢ",
              "Nguyên âm gốc trước, nguyên âm phụ sau",
              "와 [wa], 워 [wo], 의 [ui]"
            ]
          ]
        }
      },
      {
        heading: "Luyện tốc độ: mất bao lâu thì viết nhanh?",
        paragraphs: [
          "Không có mốc chung, nhưng cách luyện thì rõ: mỗi ngày 10 phút, viết chậm đúng thứ tự trước rồi tăng tốc. Đừng chuyển sang chữ mới khi chữ cũ còn lệch khung.",
          "Một lỗi phổ biến là chép thật nhiều chữ khác nhau trong một buổi. Viết 20 lần cùng một âm tiết dạy tay bạn khoảng cách và độ cao nét."
        ],
        items: [
          "- Tuần 1-2: 40 chữ cái theo thứ tự chuẩn, mỗi chữ 5 lần, nhìn mẫu.",
          "- Tuần 3-4: âm tiết ghép, đọc to khi viết.",
          "- Tuần 5-6: chép 5 câu ngắn mỗi ngày, bấm giờ.",
          "- Từ tuần 7: chính tả một đoạn 50 từ, không nhìn mẫu."
        ]
      },
      {
        heading: "Người Việt hay viết sai những chữ nào?",
        paragraphs: [
          "Phần lớn lỗi đến từ việc nhìn chữ theo kiểu chữ Latin: mắt quen nối nét và quen các cặp chữ đối xứng. Tiếng Hàn thì mỗi âm tiết là một khối riêng, và vài cặp chữ chỉ khác nhau ở độ dài một nét."
        ],
        items: [
          "- ㅓ và ㅗ: ㅓ có nét sổ dài bên phải, ㅗ có nét ngang dài ở dưới.",
          "- ㅡ và ㅜ: ㅜ có thêm nét sổ ngắn đi xuống.",
          "- ㅐ và ㅔ: khác vị trí nét ngang ngắn; đọc to để phân biệt 개 [gae] và 게 [ge].",
          "- Đặt 받침 lệch sang phải thay vì căn giữa dưới khung.",
          "- Viết dính các âm tiết; mỗi âm tiết giữ khung riêng."
        ]
      }
    ],
    faq: [
      {
        q: "Có nhất thiết phải viết đúng thứ tự nét không?",
        a: "Không ai chấm thứ tự nét, nhưng nó quyết định chữ có đều khung hay không. Viết sai thứ tự thường kéo theo nét lệch và tốc độ chậm khi phải viết nhanh. Nếu bạn chỉ gõ phím thì bỏ qua được; nếu thi TOPIK hoặc điền giấy tờ bằng tay thì nên sửa từ đầu."
      },
      {
        q: "Mỗi ngày nên luyện viết bao lâu?",
        a: "Mười phút tập trung là đủ cho giai đoạn đầu, miễn là bạn viết chậm và nhìn mẫu. Viết một tiếng nhưng sai thứ tự chỉ tạo thói quen xấu. Khi đã thuộc khung, giảm còn 5 phút mỗi ngày để giữ tay, và dồn thời gian còn lại sang đọc và nghe."
      },
      {
        q: "Người lớn học có cần tập viết lại từ đầu không?",
        a: "Có, nhưng không lâu. Người đã đọc được Hangul thường chỉ mất hai đến ba tuần để viết đúng khung, vì vấn đề không phải nhận mặt chữ mà là khoảng cách và độ cao nét. Cách nhanh nhất là chép lại những câu bạn đang học nói."
      }
    ],
    sources: [
      {
        title: "온라인가나다: 한글 자모의 배열 순서 - 국립국어원",
        url: "https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&qna_seq=310629&pageIndex=1"
      },
      {
        title: "한국어 어문 규범 - 국립국어원",
        url: "https://korean.go.kr/kornorms"
      },
      {
        title: "국립한글박물관",
        url: "https://www.hangeul.go.kr"
      },
      {
        title: "한국어기초사전 - 국립국어원",
        url: "https://krdict.korean.go.kr"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "phat-am-tieng-han-co-ban",
    category: "meo-hoc",
    title: "Phát âm tiếng Hàn cơ bản: biến âm, trọng âm và lỗi người Việt hay mắc",
    description: "Sáu kiểu biến âm cơ bản kèm ví dụ, cách xử lý trọng âm và ngữ điệu, cùng những cặp âm người Việt hay đọc lẫn và cách sửa từng cặp bằng câu ngắn.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Phát âm tiếng Hàn khó nhất ở đâu?",
        paragraphs: [
          "Khó nhất không phải từng chữ cái mà là chuyện âm thay đổi khi ghép lại: 한국 viết và đọc như nhau, nhưng 한국어 thành [한구거]. Người học phải nhớ quy tắc **biến âm**, và tai phải quen với ba loại phụ âm mà tiếng Việt không phân biệt rõ.",
          "Tin tốt là các quy tắc này có văn bản chính thức: **표준 발음법** (quy tắc phát âm chuẩn) do Viện Ngôn ngữ Quốc gia Hàn Quốc ban hành, kèm giải thích từng điều. Bạn không cần đoán cách đọc, chỉ cần tra."
        ]
      },
      {
        heading: "Biến âm là gì và có những kiểu nào?",
        paragraphs: [
          "Chưa đọc được chữ Hangul? Bắt đầu từ bài [bảng chữ cái tiếng Hàn](/blog/bang-chu-cai-tieng-han).",
          "Biến âm là việc âm cuối của âm tiết trước bị kéo theo âm đầu của âm tiết sau. Sáu kiểu dưới đây xuất hiện trong hầu hết câu nói hằng ngày, nên học trước sẽ đỡ phải sửa về sau.",
          "Đừng học cả bảng trong một buổi. Nắm ba kiểu hay gặp nhất là nối âm, căng âm và trung hoà âm cuối, rồi thêm dần khi gặp từ mới; mỗi quy tắc sẽ gắn với một từ cụ thể nên nhớ lâu hơn."
        ],
        table: {
          head: [
            "Hiện tượng",
            "Ví dụ",
            "Cách đọc"
          ],
          rows: [
            [
              "Nối âm (연음)",
              "한국어",
              "[한구거] han-gu-geo"
            ],
            [
              "Mũi hoá (비음화)",
              "국물",
              "[궁물] gung-mul"
            ],
            [
              "Căng âm (경음화)",
              "학교",
              "[학꾜] hak-kkyo"
            ],
            [
              "Trung hoà âm cuối (평파열음화)",
              "꽃, 앞",
              "[꼳] kkot, [압] ap"
            ],
            [
              "Nuốt ㅎ (ㅎ 탈락)",
              "좋아",
              "[조아] jo-a"
            ],
            [
              "Vòm hoá (구개음화)",
              "굳이",
              "[구지] gu-ji"
            ]
          ]
        }
      },
      {
        heading: "Trọng âm và ngữ điệu tiếng Hàn ra sao?",
        paragraphs: [
          "Tiếng Hàn không có thanh điệu như tiếng Việt, nên người Việt hay vô thức gán dấu vào từng âm tiết và nghe thành lơ lớ. Tiếng Hàn dùng độ dài và ngữ điệu của cả cụm: âm tiết đầu cụm rõ và hơi cao hơn, cuối câu lên giọng khi hỏi và xuống giọng khi kể.",
          "Vì vậy đừng luyện từng âm tiết rời. Hãy luyện cả câu ngắn ba đến năm từ, và nghe lại bản ghi của mình cạnh bản gốc."
        ]
      },
      {
        heading: "Người Việt hay đọc lẫn những âm nào?",
        paragraphs: [
          "Bốn nhóm dưới đây giải thích phần lớn lỗi nghe hiểu trong hội thoại. Mỗi nhóm sửa được bằng cặp từ tối thiểu, tức hai từ chỉ khác nhau đúng một âm."
        ],
        items: [
          "- ㅓ và ㅗ: 어 [eo] khác 오 [o] ở độ tròn môi. Đọc 어 với miệng không tròn, 오 với môi tròn rõ.",
          "- ㅡ và ㅜ: 으 [eu] là âm giữa, môi không tròn; 우 [u] tròn môi. Cặp 블 [beul] và 불 [bul] cho thấy rõ.",
          "- ㄱ ㄲ ㅋ: ba mức căng, không phải ba âm khác hẳn. 가 [ga] nhẹ, 까 [kka] căng, 카 [ka] bật hơi.",
          "- Âm cuối: tiếng Hàn chỉ đọc được bảy âm cuối là ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅇ, nên 밥 [bap] và 밧 [bat] nghe giống nhau.",
          "- Nuốt hẳn âm cuối, ví dụ 사람 đọc thành [sa-ra], khiến người nghe không nhận ra từ."
        ]
      },
      {
        heading: "Luyện phát âm thế nào khi không có người sửa?",
        paragraphs: [
          "Mỗi ngày 10 phút **shadowing**, tức nhại lại ngay sau khi nghe một câu ngắn, hiệu quả hơn đọc bảng chữ cái. Ghi âm giọng mình rồi so với bản gốc là cách duy nhất phát hiện lỗi bạn không tự nghe thấy.",
          "Khi tra cách đọc một từ, dùng từ điển có phát âm chuẩn thay vì đoán theo mặt chữ. Với từ khó, đọc thêm phần giải thích quy tắc để hiểu vì sao đọc vậy."
        ]
      }
    ],
    faq: [
      {
        q: "Học biến âm trước hay học từ vựng trước?",
        a: "Học song song, nhưng đừng học hết bảng biến âm ngay tuần đầu. Nắm ba kiểu phổ biến nhất là nối âm, căng âm và trung hoà âm cuối, rồi học tiếp khi gặp từ mới. Cách này giữ cho mỗi quy tắc gắn với một từ cụ thể, dễ nhớ hơn nhiều so với học thuộc danh sách quy tắc trước khi có vốn từ."
      },
      {
        q: "Người Việt có cần bỏ thanh điệu khi nói tiếng Hàn không?",
        a: "Không cần bỏ thanh điệu, chỉ cần ngừng áp nó lên từng âm tiết tiếng Hàn. Khi nói, giữ độ cao ổn định trong một cụm và để ngữ điệu lên xuống ở cuối câu. Nghe lại bản ghi là cách nhanh nhất nhận ra mình đang lên xuống giữa câu như đang đọc tiếng Việt."
      },
      {
        q: "Học bao lâu thì nghe được người Hàn nói?",
        a: "Không có mốc cố định, nhưng tai quen âm mới thường sau vài tuần nghe đều mỗi ngày, không phải sau vài buổi. Yếu tố quyết định là số giờ nghe có tập trung chứ không phải số tháng. Nghe kèm phụ đề, dừng lại ở câu không hiểu rồi nghe lại, hiệu quả hơn nghe thụ động rất nhiều."
      }
    ],
    sources: [
      {
        title: "표준 발음법 해설 - 국립국어원",
        url: "https://www.korean.go.kr/front/page/pageView.do?page_id=P000097&mn_id=95"
      },
      {
        title: "한국어 어문 규범 - 국립국어원",
        url: "https://korean.go.kr/kornorms"
      },
      {
        title: "한국어기초사전 - 국립국어원",
        url: "https://krdict.korean.go.kr"
      },
      {
        title: "한국어능력시험(TOPIK) 안내 - 국립국제교육원",
        url: "https://www.niied.go.kr/web/niied/contents/niied_topik"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "tu-han-han-tieng-han",
    category: "meo-hoc",
    title: "Từ Hán-Hàn: cách học để nhân đôi vốn từ tiếng Hàn",
    description: "Vì sao người Việt có lợi thế với từ Hán-Hàn, cách học theo họ từ gốc để một chữ được bốn từ, năm từ dễ hiểu sai và cách ghi chép để nhớ lâu khi đọc báo.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Từ Hán-Hàn là gì?",
        paragraphs: [
          "Từ Hán-Hàn là những từ tiếng Hàn gốc chữ Hán, đọc theo âm Hàn. Chúng chiếm phần lớn vốn từ học thuật và trừu tượng, nên biết cách nhận diện giúp bạn đoán nghĩa từ mới nhanh hơn nhiều so với học từng từ riêng lẻ. Người Việt có lợi thế vì đã có sẵn lớp từ Hán-Việt tương ứng.",
          "Ví dụ **학교** là 學校, đọc theo âm Hán-Việt là học hiệu, nghĩa là trường học. **도서관** là 圖書館, âm Hán-Việt đồ thư quán, nghĩa là thư viện. Hai từ này gần như dịch thẳng được sang tiếng Việt."
        ]
      },
      {
        heading: "Vì sao người Việt học nhanh hơn?",
        paragraphs: [
          "Vì mỗi chữ Hán có một âm Hán-Việt khá ổn định, và âm Hàn của cùng chữ đó cũng ổn định. Ghép hai bảng âm lại, bạn có một cầu nối: gặp từ Hàn mới, đoán âm Hán-Việt, rồi suy ra nghĩa.",
          "Cầu nối này không hoàn hảo, nhưng đúng thường xuyên đến mức đáng để luyện. Bảng dưới là vài cặp bạn sẽ gặp trong tuần đầu học giáo trình."
        ],
        table: {
          head: [
            "Âm Hàn",
            "Hán-Việt",
            "Từ ví dụ"
          ],
          rows: [
            [
              "학",
              "học",
              "학생 學生 [haksaeng] học sinh"
            ],
            [
              "국",
              "quốc",
              "한국 韓國 [hanguk] Hàn Quốc"
            ],
            [
              "인",
              "nhân",
              "한국인 韓國人 [hangugin] người Hàn Quốc"
            ],
            [
              "수",
              "thuỷ",
              "수영 水泳 [suyeong] bơi lội"
            ],
            [
              "대",
              "đại",
              "대학교 大學校 [daehakgyo] đại học"
            ],
            [
              "년",
              "niên",
              "작년 昨年 [jangnyeon] năm ngoái"
            ]
          ]
        }
      },
      {
        heading: "Học theo họ từ thế nào để một chữ được bốn từ?",
        paragraphs: [
          "Cách hiệu quả nhất là học theo họ từ. Chọn một chữ gốc, gom bốn đến sáu từ chứa nó, rồi học cả cụm trong một lần. Não nhớ theo mạng, không nhớ theo danh sách phẳng.",
          "Với chữ 학 學, bạn gom 학교 (trường học), 학생 (học sinh), **유학** (du học) và 학원 (trung tâm học thêm). Bốn từ, một chữ gốc, và mỗi từ mới chỉ cần nhớ thêm một âm tiết."
        ]
      },
      {
        heading: "Những từ Hán-Hàn nào dễ hiểu sai?",
        paragraphs: [
          "Không phải từ nào cũng dịch thẳng được. Một số từ dùng chữ Hán quen thuộc nhưng nghĩa đã trôi khác tiếng Việt, và đây là nhóm gây hiểu nhầm nhiều nhất khi đọc."
        ],
        items: [
          "- **약속** 約束: là lời hẹn, lời hứa, không phải sự ràng buộc như ước thúc trong tiếng Việt.",
          "- **취미** 趣味: là sở thích, không phải cảm giác thú vị.",
          "- 신문 新聞: là tờ báo, không phải tin mới. Tin tức là 뉴스.",
          "- **공부** 工夫: là việc học, không phải công phu hay khổ luyện.",
          "- 편지 便紙: là lá thư giấy, nghĩa hẹp hơn chữ tiện giấy trong tiếng Việt."
        ]
      },
      {
        heading: "Ghi chép từ Hán-Hàn thế nào cho nhớ?",
        paragraphs: [
          "Mỗi từ mới, ghi bốn thứ trong một dòng: chữ Hàn, chữ Hán nếu tra được, nghĩa tiếng Việt, và một câu ví dụ ngắn. Chữ Hán là mắt xích nối với những từ đã biết, còn câu ví dụ giữ từ đó trong ngữ cảnh.",
          "Từ điển chuẩn tiếng Hàn có ghi chữ Hán cho đầu mục gốc Hán, nên bạn không phải tự đoán. Tra một lần, ghi một dòng, và mỗi tuần đọc lại các dòng cũ một lượt; đó là toàn bộ hệ thống bạn cần."
        ]
      }
    ],
    faq: [
      {
        q: "Có cần học chữ Hán để học từ Hán-Hàn không?",
        a: "Không bắt buộc, nhưng biết mặt chữ giúp nhớ và đoán nhanh hơn. Bạn chỉ cần nhận được chữ Hán của những từ hay gặp, không cần viết được. Nếu không muốn học chữ Hán, vẫn dùng được âm Hán-Việt làm cầu nối, chỉ là thiếu một lớp kiểm tra khi hai từ cùng âm nhưng khác nghĩa."
      },
      {
        q: "Từ Hán-Hàn có chiếm đa số vốn từ không?",
        a: "Chúng rất phổ biến trong văn viết, học thuật và báo chí, nhưng trong hội thoại hằng ngày thì từ thuần Hàn xuất hiện nhiều hơn bạn tưởng. Vì vậy đừng học lệch: dùng từ Hán-Hàn để đọc hiểu và mở rộng nhanh, nhưng vẫn phải học động từ, tính từ thuần Hàn để nói tự nhiên."
      },
      {
        q: "Học bao nhiêu từ Hán-Hàn một tuần là hợp lý?",
        a: "Khoảng ba đến năm chữ gốc mỗi tuần, mỗi chữ kèm bốn từ, tức 12 đến 20 từ. Con số này đủ để bạn gặp lại chúng trong bài đọc cùng tuần mà không biến việc học thành danh sách thuộc lòng. Quan trọng hơn số lượng là việc bạn có gặp lại các từ đó trong câu thật hay không."
      }
    ],
    sources: [
      {
        title: "표준국어대사전 - 국립국어원",
        url: "https://stdict.korean.go.kr/main/main.do"
      },
      {
        title: "한국어기초사전 - 국립국어원",
        url: "https://krdict.korean.go.kr"
      },
      {
        title: "한국어 어문 규범 - 국립국어원",
        url: "https://korean.go.kr/kornorms"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "luong-tu-tieng-han",
    category: "meo-hoc",
    title: "Lượng từ tiếng Hàn: 개, 명, 권, 장 và cách nhớ",
    description: "Tám lượng từ dùng nhiều nhất kèm ví dụ, cách chọn số thuần Hàn hay số Hán-Hàn, và mẹo nhớ theo hình dạng đồ vật thay vì học thuộc cả bảng dài.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Lượng từ trong tiếng Hàn là gì?",
        paragraphs: [
          "Lượng từ là từ đứng sau số để chỉ bạn đang đếm cái gì: hai **개** cho hai vật, ba **명** cho ba người, một **권** cho một cuốn sách. Tiếng Việt cũng có lượng từ như cái, con, quyển, tờ, nhưng tiếng Hàn bắt buộc phải có chúng và chọn sai thì câu nghe rất lạ.",
          "Số lượng lượng từ cần cho giao tiếp hằng ngày không nhiều. Tám từ dưới đây phủ phần lớn tình huống mua hàng, đếm người và đếm đồ trong nhà."
        ]
      },
      {
        heading: "Những lượng từ nào phải nhớ trước?",
        paragraphs: [
          "Học theo nhóm nghĩa thay vì theo thứ tự bảng chữ cái. Người, sách vở, giấy tờ và đồ vật là bốn nhóm bạn gặp mỗi ngày, nên chúng đáng học trước."
        ],
        table: {
          head: [
            "Lượng từ",
            "Dùng cho",
            "Ví dụ"
          ],
          rows: [
            [
              "개",
              "đồ vật thông thường",
              "사과 두 개 [sagwa du gae] hai quả táo"
            ],
            [
              "명",
              "người, lịch sự vừa",
              "학생 세 명 [haksaeng se myeong] ba học sinh"
            ],
            [
              "분",
              "người, kính ngữ",
              "선생님 두 분 [seonsaengnim du bun] hai thầy cô"
            ],
            [
              "권",
              "sách, vở",
              "책 한 권 [chaek han gwon] một cuốn sách"
            ],
            [
              "장",
              "tờ giấy, vé, ảnh",
              "표 두 장 [pyo du jang] hai tấm vé"
            ],
            [
              "마리",
              "con vật",
              "고양이 한 마리 [goyangi han mari] một con mèo"
            ],
            [
              "병",
              "chai, lọ",
              "물 한 병 [mul han byeong] một chai nước"
            ],
            [
              "대",
              "máy móc, xe",
              "자동차 한 대 [jadongcha han dae] một chiếc ô tô"
            ]
          ]
        }
      },
      {
        heading: "개 có dùng cho người được không?",
        paragraphs: [
          "Không, và đây là lỗi khiến người nghe phản ứng mạnh. 개 dùng cho đồ vật; với người bạn dùng **명** trong câu thường và **분** khi nói về người lớn tuổi hoặc người cần kính trọng. Nói bạn bè là 두 명, nói thầy cô là 두 분.",
          "Cũng đừng nhầm 분 với 사람. 사람 là danh từ nghĩa người, còn 분 là lượng từ kính ngữ; câu 두 분 đã đủ, không cần thêm 사람."
        ]
      },
      {
        heading: "Khi nào dùng số thuần Hàn, khi nào dùng số Hán-Hàn?",
        paragraphs: [
          "Đếm đồ vật và đếm người thì dùng số thuần Hàn: 하나, 둘, 셋, 넷, và trước lượng từ chúng rút gọn thành 한, 두, 세, 네. Vì vậy bạn nói 한 개 chứ không phải 하나 개, và 세 명 chứ không phải 셋 명.",
          "Số Hán-Hàn dùng cho tiền, phút, ngày, tháng, năm và số lớn: 만 원, 삼십 분, 이 년. Nếu đang đếm một thứ có lượng từ, nghĩ tới số thuần Hàn trước; nếu nói về thời gian, tiền hoặc con số trên giấy tờ, dùng số Hán-Hàn."
        ]
      },
      {
        heading: "Cách nhớ lượng từ mà không cần học thuộc",
        paragraphs: [
          "Gắn mỗi lượng từ với một đồ vật bạn nhìn thấy hằng ngày và một câu cố định. Não nhớ hình ảnh và câu tốt hơn nhớ cặp từ - nghĩa, nên một câu như 책 한 권 trên bàn sẽ dính hơn một dòng trong bảng.",
          "Một mẹo nữa là nhóm theo hình dạng: 장 cho thứ mỏng và phẳng, 권 cho thứ gấp được, 병 cho thứ đựng chất lỏng, 대 cho thứ có máy. Khi quên, hãy hỏi đồ vật đó trông thế nào thay vì cố nhớ tên lượng từ."
        ],
        items: [
          "- Mỗi tuần chọn hai lượng từ, đặt năm câu với đồ vật trong phòng bạn.",
          "- Khi đi siêu thị, đếm to bằng tiếng Hàn: 사과 세 개, 물 두 병.",
          "- Ghi lỗi sai vào một chỗ; dùng 개 cho người là lỗi cần nhớ nhất.",
          "- Đọc lại bảng tám lượng từ mỗi sáng, không cần viết lại."
        ]
      }
    ],
    faq: [
      {
        q: "Có bao nhiêu lượng từ trong tiếng Hàn?",
        a: "Nhiều hơn một trăm nếu tính cả từ chuyên ngành, nhưng chỉ khoảng hai mươi từ xuất hiện thường xuyên trong đời sống. Bạn không cần học hết. Học tám từ phổ biến nhất trước, rồi thêm khi gặp, vì lượng từ hiếm thường gắn với một nghề hoặc một loại hàng cụ thể."
      },
      {
        q: "Người và động vật có dùng chung lượng từ không?",
        a: "Không. Người dùng 명 hoặc 분, động vật dùng 마리. Nói 고양이 두 마리 cho hai con mèo, và 학생 두 명 cho hai học sinh. Nhầm hai nhóm này nghe khá nặng, tương tự việc gọi người bằng từ dùng cho đồ vật trong tiếng Việt."
      },
      {
        q: "Số thuần Hàn có dùng được với số lớn không?",
        a: "Chỉ đến 99, và thực tế người Hàn hiếm khi dùng số thuần Hàn quá 20 khi đếm đồ vật. Với số lớn, người ta chuyển sang số Hán-Hàn hoặc nói theo đơn vị như chục, trăm. Nếu bạn cần nói 35 quyển sách, cách tự nhiên là dùng số Hán-Hàn với lượng từ phù hợp."
      }
    ],
    sources: [
      {
        title: "한국어기초사전 - 국립국어원",
        url: "https://krdict.korean.go.kr"
      },
      {
        title: "표준국어대사전 - 국립국어원",
        url: "https://stdict.korean.go.kr/main/main.do"
      },
      {
        title: "한국어 어문 규범 - 국립국어원",
        url: "https://korean.go.kr/kornorms"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "kinh-ngu-tieng-han",
    category: "meo-hoc",
    title: "Kính ngữ tiếng Hàn: khi nào dùng và bảng đuôi câu cơ bản",
    description: "Ba trục của kính ngữ tiếng Hàn, bảng đuôi câu từ trang trọng tới thân mật, cách dùng -시- và những lỗi khiến câu nghe lệch vai trong hội thoại.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Kính ngữ tiếng Hàn dùng khi nào?",
        paragraphs: [
          "Kính ngữ dùng khi nói với người lớn tuổi hơn, người bạn chưa thân, người ở vị trí cao hơn trong công việc hoặc lần đầu gặp. Kính ngữ không phải một thì riêng mà là ba lớp cùng lúc: nâng người được nói tới, hạ mình, và chọn đuôi câu phù hợp với người nghe.",
          "Người Việt thường chỉ chú ý lớp thứ ba, tức đuôi câu, rồi quên mất lớp nâng chủ thể. Kết quả là câu nghe lịch sự nhưng vẫn sai vai, ví dụ nói thầy giáo đi học bằng động từ dùng cho mình."
        ]
      },
      {
        heading: "Bảng đuôi câu cơ bản gồm những gì?",
        paragraphs: [
          "Chưa vững ngữ pháp nền? Xem trước bài [ngữ pháp tiếng Hàn sơ cấp](/blog/ngu-phap-tieng-han-so-cap).",
          "Sáu đuôi câu dưới đây đủ cho phần lớn tình huống từ lúc mới học. Cột mức độ cho biết dùng với ai; chọn sai mức độ là lỗi người Hàn nhận ra ngay, còn chia sai đuôi thì họ vẫn hiểu."
        ],
        table: {
          head: [
            "Đuôi câu",
            "Mức độ",
            "Ví dụ"
          ],
          rows: [
            [
              "-ㅂ니다 / -습니다",
              "trang trọng, lịch sự",
              "갑니다 [gamnida] tôi đi"
            ],
            [
              "-아요 / -어요",
              "lịch sự thường ngày",
              "가요 [gayo] tôi đi"
            ],
            [
              "-아 / -어",
              "thân mật, ngang hàng",
              "가 [ga] đi nhé"
            ],
            [
              "-(으)세요",
              "yêu cầu lịch sự",
              "가세요 [gaseyo] mời đi"
            ],
            [
              "-(으)ㅂ시다",
              "rủ rê cùng làm",
              "갑시다 [gapsida] chúng ta đi"
            ],
            [
              "-시-",
              "nâng chủ thể",
              "선생님이 가세요 [seonsaengnimi gaseyo] thầy đi"
            ]
          ]
        }
      },
      {
        heading: "Kính ngữ chủ thể: khi nào thêm -시-?",
        paragraphs: [
          "Thêm -시- khi chủ ngữ của câu là người cần kính trọng: thầy cô, bố mẹ người khác, khách hàng, sếp. Câu 저는 갑니다 không có -시- vì chủ ngữ là bạn; câu 선생님은 가십니다 có -시- vì chủ ngữ là người trên.",
          "Một số động từ đổi hẳn từ, không chỉ thêm -시-. Nhóm này phải học thuộc vì không suy ra được từ quy tắc."
        ],
        items: [
          "- 먹다 (ăn) thành **드시다**: 선생님은 진지를 드세요.",
          "- 있다 (có, ở) thành **계시다**: 사장님은 사무실에 계세요.",
          "- 자다 (ngủ) thành **주무시다**: 할머니는 일찍 주무세요.",
          "- 말하다 (nói) thành **말씀하시다**: 부장님이 말씀하셨어요.",
          "- 아프다 (đau, ốm) thành **편찮으시다**: 어머니가 편찮으세요."
        ]
      },
      {
        heading: "Khi nào không dùng kính ngữ?",
        paragraphs: [
          "Không dùng kính ngữ cho chính mình và cho người nhà mình khi nói với người bề trên. Câu đúng là 저는 학생입니다, không phải 저는 학생이십니다. Tương tự, khi nói với sếp về bố mình, bạn dùng 아버지가, không dùng 아버지께서.",
          "Cũng đừng dùng kính ngữ với bạn thân cùng tuổi hoặc người ít tuổi hơn trong quan hệ gần gũi, vì nghe sẽ thành xa cách hoặc mỉa mai. Chọn mức độ là chuyện quan hệ, không phải chuyện đúng sai ngữ pháp."
        ]
      },
      {
        heading: "Người Việt hay mắc lỗi kính ngữ nào?",
        paragraphs: [
          "Bốn lỗi dưới đây lặp lại ở hầu hết người mới học, và đều sửa được nhanh nếu biết trước. Lỗi thứ nhất là dùng -시- cho mình, thường vì nghe nhiều câu kính ngữ nên tưởng đó là cách nói lịch sự chung."
        ],
        items: [
          "- 저는 가십니다: sai, vì -시- không dùng cho mình. Đúng là 저는 갑니다.",
          "- 드시다 dùng cho mình: 저는 먹습니다, không phải 저는 드십니다.",
          "- Trộn 저 và 나 trong cùng câu: 저 là khiêm nhường, 나 là thân mật, không đứng cạnh nhau.",
          "- Dùng -아/어 với người lạ vì nghe tự nhiên: với người chưa quen, hãy dùng -아요/어요 hoặc -ㅂ니다."
        ]
      }
    ],
    faq: [
      {
        q: "Người Hàn có bắt buộc dùng kính ngữ với người lạ không?",
        a: "Có, gần như mặc định. Với người chưa quen, người bán hàng lớn tuổi hay đồng nghiệp mới, bạn nên dùng -아요/어요 hoặc -ㅂ니다 cho tới khi họ đề nghị nói thoải mái. Dùng thân mật quá sớm bị coi là thiếu tôn trọng, còn dùng kính ngữ với bạn thân thì chỉ hơi khách sáo, không gây hại."
      },
      {
        q: "Có cần học hết bảng kính ngữ ngay tuần đầu không?",
        a: "Không. Học -ㅂ니다, -아요/어요 và -시- trước, vì ba mẫu này phủ phần lớn câu bạn sẽ nói trong sáu tháng đầu. Nhóm động từ đổi hẳn như 드시다, 계시다, 주무시다 học dần khi gặp, mỗi tuần một hai từ, và luôn học kèm câu ví dụ để nhớ ngữ cảnh."
      },
      {
        q: "Nói tiếng Hàn với người nhà mình cũng phải kính ngữ à?",
        a: "Với bố mẹ và ông bà thì có, vì tiếng Hàn phân biệt theo tuổi trong gia đình. Bạn dùng kính ngữ với bố mẹ, nhưng khi kể về họ với người ngoài lớn tuổi hơn thì lại hạ họ xuống. Đây là điểm khác với tiếng Việt, nơi bạn thường giữ nguyên cách gọi trong cả hai tình huống."
      }
    ],
    sources: [
      {
        title: "한국어기초사전 - 국립국어원",
        url: "https://krdict.korean.go.kr"
      },
      {
        title: "한국어 어문 규범 - 국립국어원",
        url: "https://korean.go.kr/kornorms"
      },
      {
        title: "표준국어대사전 - 국립국어원",
        url: "https://stdict.korean.go.kr/main/main.do"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "tieu-tu-tieng-han",
    category: "meo-hoc",
    title: "Tiểu từ tiếng Hàn: phân biệt 은/는, 이/가, 을/를 bằng ví dụ",
    description: "Khi nào dùng 은/는, khi nào dùng 이/가, cách chọn dạng có hay không có 받침, và ví dụ đối chiếu để tự kiểm câu mình viết trước khi nộp bài cho giáo viên.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Tiểu từ trong tiếng Hàn là gì?",
        paragraphs: [
          "**Tiểu từ** là những hậu tố gắn sau danh từ để đánh dấu vai trò của danh từ đó trong câu: chủ đề, chủ ngữ, tân ngữ, nơi chốn. Tiếng Hàn không dựa vào trật tự từ như tiếng Việt, nên tiểu từ chính là thứ cho biết ai làm gì với ai.",
          "Vì vậy bỏ tiểu từ không làm câu ngắn hơn mà làm câu mơ hồ. Người mới học thường bỏ vì nghe tự nhiên, nhưng người Hàn sẽ phải hỏi lại."
        ]
      },
      {
        heading: "은/는 và 이/가 khác nhau thế nào?",
        paragraphs: [
          "Tiểu từ là một phần của nhóm 30 cấu trúc trong bài [ngữ pháp tiếng Hàn sơ cấp](/blog/ngu-phap-tieng-han-so-cap).",
          "Cách giải thích gọn nhất: 은/는 đánh dấu **chủ đề**, tức điều câu nói về, và thường mang sắc thái đối lập hoặc thông tin đã biết. 이/가 đánh dấu **chủ ngữ**, thường dùng khi giới thiệu thông tin mới hoặc nhấn mạnh ai làm việc đó.",
          "Bảng dưới gồm bốn tiểu từ bạn gặp nhiều nhất trong câu đầu tiên của mọi bài học."
        ],
        table: {
          head: [
            "Tiểu từ",
            "Vai trò",
            "Ví dụ"
          ],
          rows: [
            [
              "은 / 는",
              "chủ đề, đối lập, thông tin đã biết",
              "저는 학생입니다 [jeoneun haksaengimnida] tôi là học sinh"
            ],
            [
              "이 / 가",
              "chủ ngữ, thông tin mới, nhấn mạnh",
              "제가 했습니다 [jega haetseumnida] chính tôi đã làm"
            ],
            [
              "을 / 를",
              "tân ngữ",
              "밥을 먹어요 [babeul meogeoyo] ăn cơm"
            ],
            [
              "에 / 에서",
              "đích đến, thời điểm / nơi diễn ra hành động",
              "학교에 가요 [hakgyoe gayo] đi đến trường"
            ]
          ]
        }
      },
      {
        heading: "Ví dụ nào cho thấy rõ khác biệt?",
        paragraphs: [
          "Hãy đặt hai câu cạnh nhau và tự hỏi câu nào trả lời được câu hỏi nào. 저는 학생입니다 trả lời câu hỏi bạn là ai, còn 제가 했습니다 trả lời câu hỏi ai đã làm việc này.",
          "Một mẹo thực dụng: nếu trong câu có ý so sánh với người khác hoặc chuyển sang chủ đề khác, dùng 은/는. Nếu đang trả lời câu hỏi ai, cái gì, dùng 이/가."
        ],
        items: [
          "- 누가 왔어요? (ai đến thế?) trả lời 제가 왔어요 [jega wasseoyo], không phải 저는 왔어요.",
          "- 저는 커피를 좋아해요 [jeoneun keopireul joahaeyo] ngụ ý người khác có thể thích thứ khác.",
          "- 한국어가 어려워요 [hangugeoga eoryeowoyo] giới thiệu thông tin mới: tiếng Hàn khó.",
          "- 한국어는 어려워요 ngụ ý so sánh: tiếng Hàn thì khó, còn môn khác thì không."
        ]
      },
      {
        heading: "Chọn dạng có 받침 hay không có 받침?",
        paragraphs: [
          "Quy tắc chỉ là chuyện âm cuối. Danh từ kết thúc bằng phụ âm thì dùng 은, 이, 을; kết thúc bằng nguyên âm thì dùng 는, 가, 를. 책은, 학생이, 밥을 ở một bên; 커피는, 제가, 영화를 ở bên kia.",
          "Lỗi hay gặp là chọn theo cảm giác, nên câu nghe lơ lớ dù ngữ pháp đúng. Đọc to cả cụm danh từ cộng tiểu từ sẽ giúp tai bạn tự sửa nhanh hơn việc nhớ quy tắc."
        ]
      },
      {
        heading: "Khi nào dùng 이/가 với 있다, 없다, 좋다?",
        paragraphs: [
          "Với 있다, 없다 và các tính từ chỉ cảm giác như 좋다, 싫다, 어렵다, chủ thể thường nhận 이/가 chứ không phải 을/를. Vì vậy bạn nói 시간이 없어요 [sigani eopseoyo] chứ không phải 시간을 없어요.",
          "Đây là nhóm câu rất hay xuất hiện trong bài thi nói và viết ở trình độ sơ cấp, nên học thuộc vài mẫu nguyên khối sẽ nhanh hơn suy luận từng câu."
        ]
      }
    ],
    faq: [
      {
        q: "Có mẹo nào để biết dùng 은/는 hay 이/가 không?",
        a: "Có một mẹo ngắn: hỏi câu này đang trả lời câu hỏi nào. Nếu trả lời ai, cái gì thì dùng 이/가; nếu đang mở chủ đề hoặc so sánh với thứ khác thì dùng 은/는. Mẹo này không đúng tuyệt đối nhưng xử lý được phần lớn câu bạn viết ở trình độ sơ và trung cấp."
      },
      {
        q: "Bỏ tiểu từ có bị coi là sai không?",
        a: "Trong hội thoại thân mật, người Hàn hay lược bỏ tiểu từ và câu vẫn hiểu được. Nhưng trong văn viết, bài thi và câu có nhiều danh từ, bỏ tiểu từ làm câu mơ hồ. Người mới học nên giữ tiểu từ cho tới khi nghe quen, vì bỏ sớm thường dẫn tới câu sai vai chứ không phải câu tự nhiên hơn."
      },
      {
        q: "을/를 có bao giờ đứng trước chủ ngữ không?",
        a: "Trật tự câu tiếng Hàn khá linh hoạt, nên tân ngữ có thể đứng trước chủ ngữ mà nghĩa không đổi, miễn là tiểu từ đúng. Ví dụ 밥을 저는 먹었어요 vẫn hiểu là tôi đã ăn cơm. Chính vì thế tiểu từ quan trọng hơn trật tự từ trong tiếng Hàn."
      }
    ],
    sources: [
      {
        title: "한국어기초사전 - 국립국어원",
        url: "https://krdict.korean.go.kr"
      },
      {
        title: "한국어 어문 규범 - 국립국어원",
        url: "https://korean.go.kr/kornorms"
      },
      {
        title: "표준국어대사전 - 국립국어원",
        url: "https://stdict.korean.go.kr/main/main.do"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "sentence-mining-tieng-han",
    category: "meo-hoc",
    title: "Sentence mining tiếng Hàn: biến phim, tin thành tài liệu học",
    description: "Cách chọn câu đáng đưa vào thẻ, quy trình năm bước từ phim và tin thật, mẫu thẻ ba dòng và số câu nên làm mỗi ngày khi luyện thi nói và viết.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Sentence mining là gì?",
        paragraphs: [
          "**Sentence mining** là cách học từ vựng bằng cách lấy nguyên câu từ nội dung thật như phim, tin, bài hát, rồi biến mỗi câu thành một thẻ học có âm thanh và ngữ cảnh. Thay vì học từ rời, bạn học đúng câu mà người Hàn đã nói, kèm tình huống dùng nó.",
          "Cách này hiệu quả vì não nhớ ngữ cảnh tốt hơn nhớ danh sách. Một câu bạn nghe trong lúc xem phim có hình ảnh, giọng điệu và cảm xúc đi kèm, nên khi gặp lại từ đó bạn nhớ luôn cả câu."
        ]
      },
      {
        heading: "Chọn câu nào để đưa vào thẻ?",
        paragraphs: [
          "Tiêu chuẩn thực dụng là câu chỉ có một **chỗ bạn chưa hiểu**. Nếu có ba từ mới trong một câu, bạn sẽ phải học ba thứ cùng lúc và dễ bỏ cuộc; nếu không có từ mới nào, câu đó không dạy gì.",
          "Câu cũng nên ngắn, đủ để đọc trong ba giây, và là câu bạn có khả năng dùng lại. Câu thoại trong phim truyền hình, câu mở đầu bản tin, câu ví dụ trong từ điển đều đạt tiêu chuẩn này; câu văn dài trong báo luận thì thường không."
        ]
      },
      {
        heading: "Quy trình năm bước gồm những gì?",
        paragraphs: [
          "Cả quy trình chỉ cần một buổi tối cho mỗi tập phim, và mười phút mỗi ngày để ôn. Điểm quan trọng là không cắt **âm thanh**: thẻ thiếu âm thanh biến việc học thành đọc chữ, trong khi thứ bạn cần là nghe ra câu đó trong lúc nói chuyện thật."
        ],
        items: [
          "- Bước 1: xem một đoạn 10 phút có phụ đề tiếng Hàn, dừng ở câu bạn hiểu ý nhưng chưa hiểu chữ.",
          "- Bước 2: chép nguyên câu, kèm mốc thời gian để tìm lại đoạn âm thanh.",
          "- Bước 3: tra từ chưa biết trong từ điển học tiếng Hàn, ghi nghĩa và cách đọc.",
          "- Bước 4: cắt đoạn âm thanh đúng câu đó và gắn vào thẻ.",
          "- Bước 5: ôn thẻ theo lịch giãn cách, mỗi ngày 10 phút, đọc to trước khi xem đáp án."
        ]
      },
      {
        heading: "Một thẻ nên có những gì?",
        paragraphs: [
          "Giữ thẻ ở ba dòng để bạn không dành cả buổi tối làm thẻ thay vì học. Mặt trước là câu hỏi, mặt sau là đáp án ngắn, và một dòng ghi chú về chỗ bạn gặp câu đó."
        ],
        table: {
          head: [
            "Mặt trước",
            "Mặt sau",
            "Ghi chú"
          ],
          rows: [
            [
              "Câu có chỗ trống: 저는 매일 아침에 ___을 해요.",
              "운동 [undong] thể dục",
              "Từ phim, tập 3, phút 12"
            ],
            [
              "Câu đầy đủ: 시간이 없어서 못 갔어요.",
              "Không có thời gian nên tôi không đi được.",
              "Mẫu -아서/어서 + 못"
            ],
            [
              "Âm thanh của câu, phát khi bấm",
              "Nghĩa tiếng Việt, không phải chữ Hàn",
              "Nghe trước, đọc sau"
            ]
          ]
        }
      },
      {
        heading: "Một ngày nên mine bao nhiêu câu?",
        paragraphs: [
          "Năm đến mười câu mỗi ngày là mức bền vững với người đi học hoặc đi làm, vì mỗi câu cần thời gian ôn lại nhiều lần mới vào. Làm 30 câu trong một ngày rồi nghỉ ba ngày thì tổng số câu nhớ được thấp hơn nhiều.",
          "Nếu bạn đang luyện thi, hãy mine từ chính đề thi cũ thay vì phim, vì câu trong đề dùng đúng văn phong và chủ đề bạn sẽ gặp. Đề cũ của TOPIK có sẵn trên trang chính thức, kèm đáp án, nên không cần nguồn khác."
        ]
      }
    ],
    faq: [
      {
        q: "Không biết cắt âm thanh thì có học được không?",
        a: "Được, nhưng chậm hơn. Bạn có thể dùng câu ví dụ có sẵn âm thanh trong từ điển học tiếng Hàn, hoặc tự đọc to rồi ghi lại bằng điện thoại. Điều cần tránh là thẻ chỉ có chữ, vì khi đó bạn luyện đọc chứ không luyện nghe ra câu trong hội thoại thật."
      },
      {
        q: "Có nên mine câu quá khó so với trình độ không?",
        a: "Không nên. Câu có ba từ mới trở lên thường khiến bạn phải tra liên tục và nhớ không nổi, vì không có chỗ nào để neo vào. Hãy chọn câu chỉ thiếu một từ; khi vốn từ tăng, câu khó tự nhiên trở thành câu vừa sức mà không cần đổi phương pháp."
      },
      {
        q: "Bao lâu thì thấy kết quả?",
        a: "Kết quả rõ nhất thường đến sau vài tuần, khi bạn bắt đầu nhận ra từ đã mine xuất hiện lại trong nội dung mới. Đây là dấu hiệu tốt hơn số thẻ đã tạo, vì nó cho thấy từ đã chuyển từ danh sách sang vốn nghe hiểu. Đừng đo bằng số thẻ mỗi ngày."
      }
    ],
    sources: [
      {
        title: "한국어기초사전 - 국립국어원",
        url: "https://krdict.korean.go.kr"
      },
      {
        title: "TOPIK 공식 누리집 - 국립국제교육원",
        url: "https://www.topik.go.kr"
      },
      {
        title: "한국어능력시험(TOPIK) 안내 - 국립국제교육원",
        url: "https://www.niied.go.kr/web/niied/contents/niied_topik"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "ke-hoach-hoc-tieng-han-6-thang",
    category: "meo-hoc",
    title: "Kế hoạch học tiếng Hàn 6 tháng từ 0 tới TOPIK 4",
    description: "TOPIK 4 cần bao nhiêu điểm, chia sáu tháng thành bốn giai đoạn, việc cần làm mỗi ngày và những chỗ kế hoạch hay đổ vỡ trước ngày thi chính thức.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Sáu tháng từ 0 lên TOPIK 4 có khả thi không?",
        paragraphs: [
          "Khả thi nếu bạn học đều 2 đến 3 giờ mỗi ngày và đã quen tự học. **TOPIK 4** là 150 đến 189 điểm trên thang 300 của bài TOPIK II, tức khoảng một nửa số điểm, nên bạn không cần giỏi toàn diện mà cần đúng ba kỹ năng nghe, đọc, viết ở mức trung cấp.",
          "Điều kiện thứ hai là bạn phải thi đúng bài. TOPIK II gồm 50 câu nghe, 50 câu đọc và 4 câu viết, làm trong 180 phút; biết cấu trúc này từ tháng đầu sẽ đổi cách bạn phân bổ thời gian."
        ]
      },
      {
        heading: "TOPIK 4 nằm ở đâu trong thang điểm?",
        paragraphs: [
          "Bảng dưới là thang điểm của bài thi trên giấy, theo hướng dẫn của Viện Giáo dục Quốc tế Hàn Quốc. Bài thi trên máy có thang điểm khác, nên khi đăng ký bạn cần xem đúng loại bài mình thi."
        ],
        table: {
          head: [
            "Cấp",
            "Điểm bài trên giấy",
            "Ý nghĩa thực dụng"
          ],
          rows: [
            [
              "TOPIK 1급",
              "80-139 trên 200",
              "Đủ cho câu giao tiếp đơn giản"
            ],
            [
              "TOPIK 2급",
              "140-200 trên 200",
              "Sinh hoạt hằng ngày ở mức cơ bản"
            ],
            [
              "TOPIK 3급",
              "120-149 trên 300",
              "Học đại học còn khó, đủ cho một số việc làm"
            ],
            [
              "TOPIK 4급",
              "150-189 trên 300",
              "Mức thường được yêu cầu cho nhập học và việc làm"
            ],
            [
              "TOPIK 5급",
              "190-229 trên 300",
              "Đọc báo, làm việc chuyên môn"
            ],
            [
              "TOPIK 6급",
              "230-300 trên 300",
              "Gần mức người bản ngữ ở văn viết"
            ]
          ]
        }
      },
      {
        heading: "Chia 6 tháng thành mấy giai đoạn?",
        paragraphs: [
          "Bốn giai đoạn, mỗi giai đoạn có **một mục tiêu đo được**. Đừng học tràn lan theo giáo trình từ trang đầu tới trang cuối, vì bạn sẽ hết thời gian trước khi chạm tới phần thi."
        ],
        table: {
          head: [
            "Giai đoạn",
            "Mục tiêu",
            "Việc chính"
          ],
          rows: [
            [
              "Tháng 1",
              "Đọc và viết được bảng chữ cái",
              "Bảng chữ cái, quy tắc phát âm, 300 từ đầu tiên"
            ],
            [
              "Tháng 2-3",
              "Nắm ngữ pháp sơ cấp",
              "Tiểu từ, đuôi câu, thì cơ bản, 1.000 từ"
            ],
            [
              "Tháng 4-5",
              "Chuyển sang đề thi thật",
              "Mỗi tuần một đề nghe và một đề đọc, chữa kỹ phần sai"
            ],
            [
              "Tháng 6",
              "Ổn định điểm và luyện viết",
              "Viết 2 câu luận mỗi tuần, thi thử đúng giờ"
            ]
          ]
        }
      },
      {
        heading: "Mỗi ngày nên học những gì?",
        paragraphs: [
          "Chia ngày theo kỹ năng chứ không theo giáo trình, vì điểm đến là bài thi bốn phần chứ không phải hết sách. Một ngày tốt có nghe, có đọc, có ôn lại và có một phần nói hoặc viết."
        ],
        items: [
          "- 30 phút nghe chép chính tả một đoạn ngắn, rồi so với phụ đề.",
          "- 40 phút đọc một bài và ghi lại 5 từ mới kèm câu ví dụ.",
          "- 20 phút ôn thẻ cũ, đọc to trước khi xem đáp án.",
          "- 30 phút ngữ pháp mới, mỗi điểm làm 5 câu tự đặt.",
          "- 15 phút viết hoặc nói lại nội dung vừa học bằng lời của bạn."
        ]
      },
      {
        heading: "Kế hoạch hay đổ vỡ ở đâu?",
        paragraphs: [
          "Chỗ đổ vỡ phổ biến nhất là **tháng thứ tư**: người học nhận ra mình hiểu bài nhưng làm đề vẫn sai nhiều, và bỏ cuộc vì tưởng đã học sai cách. Thực tế đây là giai đoạn bình thường, vì làm đề là một kỹ năng riêng cần luyện.",
          "Chỗ thứ hai là học lệch: dành gần hết thời gian cho ngữ pháp và từ vựng, gần như không luyện nghe. Nghe chiếm một phần lớn số câu trong bài, nên thiếu phần này thì điểm trần của bạn thấp hơn nhiều so với vốn từ."
        ]
      }
    ],
    faq: [
      {
        q: "Không học mỗi ngày được thì có nên theo kế hoạch này không?",
        a: "Vẫn theo được, nhưng hãy giữ ba buổi mỗi tuần thay vì cố học bù vào cuối tuần. Ngôn ngữ cần khoảng cách đều để nhớ, nên ba buổi 90 phút rải trong tuần tốt hơn một buổi 5 tiếng. Nếu lịch bận, giảm số từ mới chứ đừng bỏ phần nghe."
      },
      {
        q: "Nên học theo giáo trình nào cho 6 tháng này?",
        a: "Chọn một bộ sơ cấp có cả nghe và bài tập, học hết hai cuốn trong ba tháng đầu, rồi chuyển sang đề thi thật. Đừng đổi bộ giữa đường, vì mỗi bộ xếp từ vựng khác nhau và bạn sẽ học lại những từ đã biết. Đề cũ trên trang TOPIK là tài liệu miễn phí, dùng được ngay."
      },
      {
        q: "Có cần thi thử trước ngày thi thật không?",
        a: "Nên thi thử ít nhất hai lần, đúng giờ, đúng thứ tự các phần. Mục đích không phải lấy điểm cao mà để biết mình hết thời gian ở đâu và mất điểm ở dạng câu nào. Người không thi thử thường bị sốc vì phần đọc dài hơn dự kiến và không kịp làm câu cuối."
      }
    ],
    sources: [
      {
        title: "한국어능력시험(TOPIK) 안내 - 국립국제교육원",
        url: "https://www.niied.go.kr/web/niied/contents/niied_topik"
      },
      {
        title: "TOPIK 공식 누리집 - 국립국제교육원",
        url: "https://www.topik.go.kr"
      },
      {
        title: "한국어기초사전 - 국립국어원",
        url: "https://krdict.korean.go.kr"
      },
      {
        title: "한국어 어문 규범 - 국립국어원",
        url: "https://korean.go.kr/kornorms"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "ngay-thi-topik-can-mang-gi",
    category: "meo-hoc",
    title: "Ngày thi TOPIK cần mang gì? Giấy tờ, vật dụng và các mốc giờ",
    description: "Ngày thi TOPIK bạn chỉ cần phiếu báo dự thi và giấy tờ tuỳ thân, nhưng sai một mốc giờ là mất cả kỳ thi. Đây là danh sách đầy đủ và các lỗi cần tránh.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Ngày thi TOPIK cần mang gì?",
        paragraphs: [
          "Bạn cần đúng hai thứ: **수험표** (phiếu báo dự thi in ra giấy) và **신분증** (hộ chiếu hoặc giấy tờ có ảnh, ngày sinh, họ tên, còn hạn). Bút chì kim do giám thị phát tại phòng. Điện thoại và mọi thiết bị điện tử phải tắt nguồn và nộp trước giờ thi.",
          "Ngoài hai giấy tờ đó, mọi thứ khác chỉ là chuẩn bị thêm cho thoải mái. Giấy tờ sai hoặc hết hạn là lý do phổ biến nhất khiến thí sinh bị mời ra khỏi phòng ngay từ khâu kiểm tra đầu giờ."
        ]
      },
      {
        heading: "Mấy giờ phải có mặt? Các mốc giờ của TOPIK I và TOPIK II",
        paragraphs: [
          "Hướng dẫn của cơ quan đại diện Hàn Quốc ghi rõ thí sinh phải **vào phòng trước giờ bắt đầu 30 phút**, và sau khi bài thi đã bắt đầu thì không được vào nữa. Vì vậy giờ vào phòng mới là mốc bạn phải nhớ, không phải giờ phát đề.",
          "TOPIK II có hai 교시 (tiết thi) cách nhau khoảng 20 phút. Trong giờ nghỉ bạn vẫn phải ngồi tại chỗ, không được mở đề hay dùng điện thoại, và phải nộp lại phiếu trả lời của tiết trước đúng quy định."
        ],
        table: {
          head: [
            "Bài thi",
            "Vào phòng",
            "Bắt đầu",
            "Kết thúc"
          ],
          rows: [
            [
              "TOPIK I (듣기, 읽기)",
              "09:10",
              "09:40",
              "11:20"
            ],
            [
              "TOPIK II tiết 1 (듣기, 쓰기)",
              "12:20",
              "12:50",
              "14:40"
            ],
            [
              "TOPIK II tiết 2 (읽기)",
              "15:00",
              "15:10",
              "16:20"
            ]
          ]
        }
      },
      {
        heading: "Được mang gì và bị cấm mang gì?",
        paragraphs: [
          "Danh sách cấm không chỉ có điện thoại. Đồng hồ thông minh, tai nghe không dây, máy tính bỏ túi, từ điển giấy và từ điển điện tử, giấy nháp riêng đều không được dùng trong phòng thi.",
          "Một số phòng cho mang chai nước trong, đã bóc nhãn, để dưới sàn. Bạn nên hỏi giám thị khi vào phòng thay vì tự để lên bàn, vì mỗi điểm thi áp dụng hơi khác nhau."
        ],
        items: [
          "- **수험표**: in từ topik.go.kr, nên in hai bản để một bản trong balo.",
          "- **신분증**: hộ chiếu là lựa chọn an toàn nhất với du học sinh; thẻ sinh viên thường không được chấp nhận.",
          "- Bút chì thường và tẩy để nháp, bút chì kim sẽ được phát.",
          "- Không mang balô to vào chỗ ngồi, túi để ở khu vực giám thị chỉ định.",
          "- Không mang bất kỳ thiết bị nào có thể kết nối mạng."
        ]
      },
      {
        heading: "Những lỗi khiến bạn bị đình chỉ thi",
        paragraphs: [
          "Lỗi nặng nhất là để thiết bị điện tử kêu trong giờ thi. Chỉ cần chuông báo thức rung trong balo, giám thị đã có căn cứ lập biên bản, và hình thức xử lý không dừng ở việc thu bài.",
          "Lỗi thứ hai là viết sai phần. Trong giờ nghe bạn chỉ được tô đáp án phần nghe, trong giờ đọc và viết chỉ được làm phần tương ứng. Tô sang phần khác bị coi là vi phạm quy chế, kể cả khi bạn chỉ muốn tiết kiệm thời gian."
        ]
      },
      {
        heading: "Chuẩn bị từ hôm trước thế nào?",
        paragraphs: [
          "In 수험표 từ hôm trước và kiểm tra địa chỉ phòng thi trên bản đồ, không dựa vào tên trường. Nhiều trường có nhiều toà nhà cách nhau khá xa, và cổng thi có thể đóng trước giờ vào phòng.",
          "Đi sớm hơn dự tính 30 phút, mang theo hộ chiếu còn hạn ít nhất sáu tháng, và ăn nhẹ trước giờ thi. Với TOPIK II, buổi thi kéo dài hơn bốn tiếng nên việc ăn uống đúng cách ảnh hưởng trực tiếp tới sức tập trung ở phần viết. Nếu điểm thi ở xa, hãy đến từ đêm hôm trước và ở gần ga tàu điện ngầm, vì buổi sáng ngày thi rất dễ tắc đường."
        ]
      }
    ],
    faq: [
      {
        q: "Có được dùng bút chì của mình không?",
        a: "Bạn được mang bút chì và tẩy để nháp, nhưng phần trả lời trắc nghiệm phải tô bằng bút chì kim do giám thị phát tại phòng thi. Đừng mua bút chì kim bên ngoài rồi tự tô, vì máy chấm chỉ nhận đúng loại bút của kỳ thi và giám thị sẽ nhắc bạn đổi."
      },
      {
        q: "Đến muộn 5 phút có được vào thi không?",
        a: "Không. Quy định ghi rõ sau khi bài thi bắt đầu thì thí sinh không được vào phòng, không có ngoại lệ cho việc tắc đường hay thang máy đông. Bạn phải có mặt trước giờ bắt đầu 30 phút, nên hãy tính cả thời gian tìm phòng và xếp hàng kiểm tra giấy tờ."
      },
      {
        q: "Điện thoại tắt nguồn rồi để trong balo có sao không?",
        a: "Vẫn có rủi ro. Quy định yêu cầu nộp thiết bị cho giám thị, không chỉ tắt nguồn, vì báo thức có thể vẫn kêu. Cách an toàn nhất là để điện thoại ở nhà hoặc gửi ở khu vực giám thị chỉ định và chỉ nhận lại sau khi kết thúc bài thi."
      }
    ],
    sources: [
      {
        title: "TOPIK - Trang chính thức kỳ thi năng lực tiếng Hàn",
        url: "https://www.topik.go.kr/"
      },
      {
        title: "제96회 한국어능력시험 실시 안내 - Đại sứ quán Hàn Quốc tại Chile",
        url: "https://overseas.mofa.go.kr/cl-ko/brd/m_6536/view.do?seq=1347509"
      },
      {
        title: "베트남, 대입 시험에 한국어능력시험(TOPIK) 활용 결정 - Bộ Giáo dục Hàn Quốc",
        url: "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&lev=0&statusYN=W&s=moe&m=020402&opType=N&boardSeq=105271"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "han-quoc-tang-hoc-phi-2027",
    category: "tin-tuc",
    title: "Học phí đại học Hàn Quốc 2027: sinh viên quốc tế có phải đóng nhiều hơn?",
    description: "Từ 2027 Hàn Quốc bỏ học bổng quốc gia loại II, mở đường cho các trường tăng học phí. Sinh viên quốc tế chịu ảnh hưởng thế nào và cần kiểm tra gì?",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Học phí đại học Hàn Quốc 2027 có tăng không?",
        paragraphs: [
          "Từ 2027, Bộ Giáo dục Hàn Quốc bỏ **học bổng quốc gia loại II**, thứ vốn giữ học phí đứng yên, nên nhiều trường sẽ điều chỉnh học phí. Với sinh viên quốc tế, mức thu do từng trường tự quyết và một số trường ở Seoul đã thu cao hơn sinh viên trong nước."
        ]
      },
      {
        heading: "Chuyện gì thay đổi từ năm 2027?",
        paragraphs: [
          "Học bổng quốc gia loại II (국가장학금 Ⅱ유형) là khoản hỗ trợ gắn với việc nhà trường giữ học phí không tăng. Khi khoản này bị bỏ, áp lực giữ giá biến mất, và một số cựu hiệu trưởng trường tư ở địa phương nói thẳng với báo giáo dục rằng họ cần **hiện thực hoá học phí** để bù chi phí đào tạo.",
          "Bộ Giáo dục cũng cho biết sẽ dỡ các quy định phụ ngoài mức trần học phí theo luật. Riêng với sinh viên quốc tế, Bộ nói rõ việc thu cao hơn sinh viên trong nước là quyền tự quyết của trường, không phải quy định bắt buộc áp cho mọi trường."
        ]
      },
      {
        heading: "Vì sao trường lại thu học phí quốc tế cao hơn?",
        paragraphs: [
          "Một quan chức phụ trách quốc tế hoá của Bộ Giáo dục lập luận rằng sinh viên trong nước đóng học phí thấp hơn chi phí thật vì gia đình họ đã đóng thuế, còn sinh viên quốc tế thì không. Vì vậy chênh lệch học phí có lý do tài chính, không chỉ là phân biệt đối xử.",
          "Các trường cũng bị giám sát về việc cấp học bổng quá tay, vì học bổng cao bị coi là dấu hiệu của chương trình kém chất lượng. Trong hệ thống chứng nhận IEQAS có chỉ số **tỷ lệ gánh nặng học phí**: sinh viên quốc tế phải tự trả ít nhất 80% học phí, 70% với trường ngoài vùng thủ đô, và 80% với chương trình tiếng Hàn."
        ]
      },
      {
        heading: "Trường nào đang thay đổi trước?",
        paragraphs: [
          "Đại học Quốc gia Seoul (SNU) dự kiến mở **Global Talent Division** cho sinh viên quốc tế từ học kỳ thu 2027 và đang cân nhắc thu học phí cao hơn sinh viên Hàn Quốc. Lý do được đưa ra là chương trình có thêm tiếng Hàn tăng cường, lớp học nền và trợ giảng 1-1, nhưng mức cụ thể chưa chốt.",
          "Bù lại, SNU đang chuẩn bị gói hỗ trợ phủ toàn bộ học phí và 1 triệu won/tháng sinh hoạt phí cho khoảng ba học kỳ đầu, dự kiến áp cho khoảng 36 sinh viên khoá đầu tiên. Đây là **đang đề xuất**, chưa phải chính sách chung của trường cho các khoá sau."
        ]
      },
      {
        heading: "Sinh viên Việt Nam nên kiểm tra gì trước khi nộp hồ sơ?",
        paragraphs: [
          "Đừng so sánh học phí giữa các trường bằng con số trên trang tuyển sinh tiếng Việt. Hãy mở trang dành riêng cho sinh viên quốc tế, xem học phí theo từng ngành, rồi trừ đi học bổng thực tế bạn chắc chắn được nhận.",
          "Một điểm dễ bỏ qua là chính sách hoàn học phí. Bộ Giáo dục đang soạn hợp đồng mẫu với đại lý tuyển sinh và sửa Luật Giáo dục đại học để buộc trường hoàn tiền về tài khoản mang tên sinh viên nếu visa bị từ chối, nên hãy hỏi rõ điều khoản này trước khi chuyển tiền."
        ],
        items: [
          "- Học phí niêm yết của ngành, không phải học phí trung bình của trường.",
          "- Tỷ lệ học bổng và điều kiện duy trì học bổng từng năm.",
          "- Trường có chứng nhận IEQAS hay không, vì chứng nhận này gắn với xét visa.",
          "- Điều kiện hoàn học phí khi visa bị từ chối hoặc khi bạn đổi ý trước ngày nhập học.",
          "- Chi phí sống ở khu vực trường, vì học phí thấp hơn 2 triệu won/năm vẫn có thể đắt hơn nếu tiền nhà cao."
        ]
      }
    ],
    faq: [
      {
        q: "Có luật nào bắt buộc trường tăng học phí quốc tế không?",
        a: "Không. Không có văn bản nào áp một mức học phí riêng cho sinh viên quốc tế. Bộ Giáo dục chỉ bỏ học bổng quốc gia loại II từ 2027 và để các trường tự quyết mức thu, nên mỗi trường sẽ chọn cách khác nhau và thời điểm khác nhau."
      },
      {
        q: "Học bổng của trường có bù được phần tăng không?",
        a: "Tuỳ trường và tuỳ ngành. Học bổng dựa trên điểm đầu vào thường chỉ áp cho năm đầu, sau đó phụ thuộc điểm trung bình. Khi tính ngân sách, bạn nên giả định từ năm hai chỉ còn học bổng một phần và chuẩn bị tiền cho mức học phí đầy đủ."
      },
      {
        q: "SNU thu học phí quốc tế cao hơn từ khi nào?",
        a: "Chưa có mốc chính thức. Kế hoạch mới ở mức đang cân nhắc cho khoá đầu của Global Talent Division, dự kiến nhập học học kỳ thu 2027, và còn phải qua quy trình quyết định học phí của trường. Sinh viên các ngành khác hiện chưa bị ảnh hưởng."
      }
    ],
    sources: [
      {
        title: "빗장 풀린 등록금 규제, 외국인 유학생 등록금 현실화는 - 한국대학신문",
        url: "https://news.unn.net/news/articleView.html?idxno=587683"
      },
      {
        title: "SNU weighs full tuition coverage, 1m won monthly stipend for foreign students - The Korea Herald",
        url: "https://www.koreaherald.com/article/10930755"
      },
      {
        title: "Korea shifts international student policy from numbers to quality - The Korea Herald",
        url: "https://www.koreaherald.com/article/10866638"
      }
    ],
    cta: {
      href: "/hoc-bong",
      label: "Xem hướng dẫn săn học bổng"
    }
  },
  {
    slug: "thieu-ky-tuc-xa-han-quoc",
    category: "tin-tuc",
    title: "Thiếu ký túc xá ở Hàn Quốc: sinh viên Seoul ở đâu, giá thuê bao nhiêu?",
    description: "Chỉ 12,7% du học sinh ở Hàn được ở ký túc xá. Số còn lại phải thuê phòng trọ với tiền đặt cọc lớn, trong khi giá thuê ở Seoul vẫn tăng từng tháng.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Vì sao du học sinh Hàn Quốc thiếu chỗ ở?",
        paragraphs: [
          "Vì ký túc xá không đủ chỗ. Khảo sát của cơ quan thống kê Hàn Quốc cho thấy **91,9% du học sinh** thuê nhà hoặc ở ghép, chỉ **12,7%** ở ký túc xá. Tại Seoul, các trường chỉ đủ giường cho khoảng 11% sinh viên quốc tế, nên phần lớn phải tự tìm phòng ngoài với tiền đặt cọc lớn.",
          "Con số này không phải chuyện của riêng vài trường. Sức chứa ký túc xá bình quân của toàn bộ 408 trường đại học Hàn Quốc chỉ khoảng 22,2%, và ở vùng thủ đô còn thấp hơn, khoảng 17,8%. Ở phần lớn trường, sinh viên trong nước được ưu tiên giường trước, nên du học sinh vào sau thường chỉ còn suất ở khu xa."
        ]
      },
      {
        heading: "Bức tranh số liệu năm 2026",
        paragraphs: [
          "Hàn Quốc có khoảng 308.000 du học sinh tính đến tháng 12/2025, hơn một nửa tập trung ở Seoul, Gyeonggi và Incheon. Nguồn cung giường vì thế lệch hẳn so với nơi sinh viên thực sự đến học. Vì vậy bài toán chỗ ở tập trung ở Seoul chứ không rải đều cả nước."
        ],
        table: {
          head: [
            "Chỉ số",
            "Con số"
          ],
          rows: [
            [
              "Du học sinh tại Hàn (12/2025)",
              "Khoảng 308.000"
            ],
            [
              "Du học sinh thuê nhà hoặc ở ghép",
              "91,9%"
            ],
            [
              "Du học sinh ở ký túc xá",
              "12,7%"
            ],
            [
              "Sức chứa ký túc xá toàn quốc (10/2025)",
              "22,2%"
            ],
            [
              "Sức chứa ký túc xá vùng thủ đô",
              "17,8%"
            ],
            [
              "Sinh viên quốc tế ở Seoul không có giường trường",
              "Khoảng 56.200"
            ]
          ]
        }
      },
      {
        heading: "Giá thuê ở Seoul năm 2026 là bao nhiêu?",
        paragraphs: [
          "Giá thuê căn hộ toàn Seoul tăng khoảng 7,6% trong năm tính đến tháng 8/2026, đưa mức trung bình lần đầu vượt 1,3 triệu won/tháng. Với phòng studio quanh 10 trường đại học lớn, giá thuê tăng 7,7% lên khoảng **625.000 won/tháng**, chưa gồm điện nước và phí quản lý.",
          "Theo tính toán của Cushman & Wakefield, các trường ở Seoul có khoảng 62.900 sinh viên quốc tế theo chương trình cấp bằng vào tháng 4/2026, trong đó chỉ khoảng 6.700 người ở ký túc xá. Khoảng 56.200 người phải ra thị trường thuê nhà, và con số này có thể lên khoảng 64.700 vào năm 2028. Phần lớn sinh viên chọn studio gần ga tàu điện ngầm để giảm thời gian đi lại, dù giá cao hơn."
        ]
      },
      {
        heading: "Trường ưu tiên ký túc xá cho du học sinh: có nên không?",
        paragraphs: [
          "Một số trường chọn cách ưu tiên du học sinh khi phân giường, và ngay lập tức gặp phản ứng. Đầu năm 2026, Đại học Quốc gia Jeonbuk công bố sẽ dành ký túc xá lớn nhất cho sinh viên quốc tế để phục vụ một dự án quốc gia, rồi phải rút lại sau khi sinh viên trong nước phản đối.",
          "Câu chuyện cho thấy thiếu giường không chỉ là vấn đề tiền. Nó là cuộc chia phần giữa hai nhóm sinh viên cùng thiếu chỗ, nên các trường khó có giải pháp nhanh mà không gây tranh cãi. Nguồn cung mới cũng rất hạn chế: đến 2028 chỉ có thêm khoảng 2.300 giường từ các dự án đang xây."
        ]
      },
      {
        heading: "Tìm chỗ ở thế nào cho đỡ tốn?",
        paragraphs: [
          "Thứ tự thực tế là ký túc xá trước, rồi 고시원 hoặc share house, cuối cùng mới là 원룸 tự thuê. Ký túc xá rẻ nhất nhưng hết chỗ nhanh, 고시원 không cần đặt cọc lớn nhưng diện tích nhỏ, còn **원룸** cần tiền cọc có khi lên tới hàng chục triệu won. Nếu tiếng Hàn còn yếu, học kỳ đầu nên ở ký túc xá hoặc share house để có người hỗ trợ."
        ],
        items: [
          "- Nộp đơn ký túc xá ngay khi cổng mở, thường trước khi biết kết quả visa.",
          "- Hỏi trường về **기숙사 우선 배정** cho sinh viên năm nhất quốc tế.",
          "- Với 고시원, xem phòng trực tiếp và hỏi rõ có gồm điện, nước, cơm không.",
          "- Với 원룸, kiểm tra hợp đồng có ghi rõ tiền cọc, thời hạn và điều kiện hoàn cọc.",
          "- Đừng chuyển tiền cọc trước khi ký hợp đồng hoặc gặp chủ nhà."
        ]
      }
    ],
    faq: [
      {
        q: "Bao nhiêu phần trăm du học sinh Hàn ở ký túc xá?",
        a: "Theo khảo sát tình hình cư trú của người nước ngoài năm 2025, chỉ 12,7% du học sinh ở ký túc xá, trong khi 91,9% thuê nhà hoặc ở ghép. Tỷ lệ này thấp hơn nhiều so với mức 22,2% sức chứa bình quân của các trường, vì nhiều giường được dành cho sinh viên trong nước."
      },
      {
        q: "Không có ký túc xá thì ở đâu rẻ nhất?",
        a: "고시원 thường là lựa chọn rẻ nhất vì không cần đặt cọc lớn và nhiều nơi gồm cơm, nhưng phòng rất nhỏ và không có bếp riêng. Share house đắt hơn một chút nhưng có không gian chung, phù hợp nếu bạn muốn ở lâu dài và cần môi trường để nói tiếng Hàn mỗi ngày."
      },
      {
        q: "Tiền đặt cọc thuê nhà ở Seoul cao không?",
        a: "Cao so với ngân sách du học sinh. Hình thức 전월세 phổ biến đòi tiền cọc từ vài triệu đến vài chục triệu won, dù tháng nào cũng trả tiền thuê. Đây là lý do nhiều sinh viên chọn ký túc xá hoặc co-living, nơi cọc thấp nhưng giá thuê tháng cao hơn khoảng 20%."
      }
    ],
    sources: [
      {
        title: "유학생 10명 중 9명 전월세 거주, 기숙사 대신 원룸 - 연합뉴스",
        url: "https://www.yna.co.kr/view/AKR20260521067500371?section=economy%2Freal-estate"
      },
      {
        title: "Seoul's Student Housing Gap - Cushman & Wakefield",
        url: "https://www.cushmanwakefield.com/en/south-korea/insights/seouls-student-housing-gap"
      },
      {
        title: "Foreign student boom puts Seoul housing on global investors' radar - The Korea Herald",
        url: "https://www.koreaherald.com/article/10934781"
      },
      {
        title: "Korea shifts international student policy from numbers to quality - The Korea Herald",
        url: "https://www.koreaherald.com/article/10866638"
      }
    ],
    cta: {
      href: "/doi-song",
      label: "Xem kinh nghiệm sống ở Hàn"
    }
  },
  {
    slug: "han-quoc-thu-hut-sinh-vien-quoc-te",
    category: "tin-tuc",
    title: "Hàn Quốc đạt 300.000 du học sinh sớm một năm: chính sách đổi hướng ra sao?",
    description: "Hàn Quốc đạt mục tiêu 300.000 du học sinh trước hạn, với 307.464 người năm 2026. Chính sách mới chuyển từ chạy theo số lượng sang kiểm soát chất lượng.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Hàn Quốc đã đạt 300.000 du học sinh chưa?",
        paragraphs: [
          "Đã đạt, và sớm hơn kế hoạch một năm. Bộ Giáo dục Hàn Quốc công bố **307.464 du học sinh** trong năm 2026, tăng gần 70% so với khoảng 182.000 người năm 2023, trong khi mục tiêu 300.000 đặt cho năm 2027. Chiến lược Study Korea 300K vì thế kết thúc sớm và phải viết lại ưu tiên.",
          "Điều đáng chú ý là mục tiêu không đạt được nhờ một thay đổi lớn nào, mà nhờ mở rộng tuyển sinh ở các trường địa phương đang thiếu sinh viên trong nước, cộng với nhu cầu tăng ở các nước châu Á khi visa Mỹ, Anh, Canada chặt hơn. Nói cách khác, cung và cầu cùng lúc đẩy con số lên, chứ không phải một chính sách đơn lẻ."
        ]
      },
      {
        heading: "Mục tiêu 300.000 đã đi qua những mốc nào?",
        paragraphs: [
          "Tốc độ tăng nhanh đến mức chính phủ phải thừa nhận mục tiêu không còn là bài toán số lượng. Dưới đây là các mốc được Bộ Giáo dục công bố."
        ],
        table: {
          head: [
            "Mốc",
            "Số du học sinh"
          ],
          rows: [
            [
              "Năm 2023",
              "Khoảng 182.000"
            ],
            [
              "Mục tiêu đặt cho năm 2027",
              "300.000"
            ],
            [
              "Thực tế năm 2026",
              "307.464"
            ],
            [
              "Tỷ lệ tăng so với 2023",
              "Gần 70%"
            ]
          ]
        }
      },
      {
        heading: "Chính sách mới gồm những gì?",
        paragraphs: [
          "Bộ Giáo dục gọi đây là bước chuyển từ thu hút số lượng sang bảo vệ sinh viên và nâng chất lượng đào tạo. Trọng tâm thứ nhất là **hợp đồng mẫu** giữa trường và đại lý tuyển sinh, dự kiến ban hành trong tháng 10/2026, buộc hai bên cung cấp thông tin đúng về chương trình, học phí và điều kiện làm thêm.",
          "Trọng tâm thứ hai là tiền hoàn học phí. Khi visa bị từ chối, trường phải hoàn tiền trực tiếp vào tài khoản mang tên sinh viên, và Bộ dự định sửa Luật Giáo dục đại học để biến quy định này thành bắt buộc."
        ],
        items: [
          "- Hợp đồng mẫu với đại lý tuyển sinh, cấm quảng cáo sai và quảng cáo phóng đại.",
          "- Hoàn học phí qua tài khoản của sinh viên nếu visa bị từ chối.",
          "- Từ chu kỳ chứng nhận **IEQAS** 2029-2032, một số chỉ số về chất lượng sẽ thành bắt buộc.",
          "- Nâng tỷ lệ sinh viên quốc tế đạt chuẩn tiếng Hàn hoặc tiếng Anh từ 40% năm 2026 lên 60% năm 2030.",
          "- Trường không đạt kiểm định hoặc mất khả năng tài chính hai năm liền bị xếp nhóm thấp nhất, hạn chế cấp visa cho sinh viên mới."
        ]
      },
      {
        heading: "Điều gì thay đổi với du học sinh Việt Nam?",
        paragraphs: [
          "Thay đổi rõ nhất là ngưỡng tiếng Hàn. Việc nâng tỷ lệ sinh viên đạt chuẩn ngoại ngữ lên 60% vào năm 2030 nghĩa là các trường sẽ khó nhận sinh viên chưa có TOPIK, đặc biệt ở chương trình dạy bằng tiếng Hàn. Chuẩn bị TOPIK 3 trở lên trước khi nộp hồ sơ vì thế có lợi hơn là học tiếng Hàn sau khi nhập học.",
          "Thay đổi thứ hai là hợp đồng và hoàn tiền. Nếu bạn đi qua đại lý, hãy yêu cầu văn bản ghi rõ học phí, điều kiện hoàn và cam kết về chương trình. Từ 2026, TOPIK cũng được dùng trong xét tuyển đại học tại Việt Nam, nên điểm TOPIK có giá trị ở cả hai đầu."
        ]
      },
      {
        heading: "Lo ngại nào vẫn còn?",
        paragraphs: [
          "Giới học thuật cho rằng chính phủ đặt chỉ tiêu mà không chuẩn bị đủ nguồn lực. Giáo sư Jun Hyun Hong, người từng tư vấn cho chương trình, nói với Times Higher Education rằng cách làm này mang tính công nghiệp, chỉ nhìn con số mà bỏ qua chất lượng giảng dạy và mức độ hoà nhập của sinh viên.",
          "Hạ tầng là điểm yếu thứ hai. Mục tiêu 300.000 người đã đạt, nhưng số giường ký túc xá thì không tăng theo, và khoảng 56.000 sinh viên quốc tế ở Seoul vẫn phải thuê nhà ngoài. Nếu chất lượng và chỗ ở không theo kịp, danh tiếng của chính sách sẽ bị kéo lại."
        ]
      }
    ],
    faq: [
      {
        q: "Hàn Quốc đặt mục tiêu bao nhiêu du học sinh và đạt khi nào?",
        a: "Mục tiêu là 300.000 du học sinh vào năm 2027 theo chiến lược Study Korea 300K. Hàn Quốc đạt 307.464 người ngay trong năm 2026, tức sớm một năm, tăng gần 70% so với khoảng 182.000 người năm 2023. Vì đạt sớm nên chính phủ chuyển sang giai đoạn thứ hai tập trung vào chất lượng."
      },
      {
        q: "Chính sách mới có làm khó người chưa biết tiếng Hàn không?",
        a: "Có, chủ yếu với chương trình dạy bằng tiếng Hàn. Bộ Giáo dục đặt mục tiêu nâng tỷ lệ sinh viên quốc tế đạt chuẩn tiếng Hàn hoặc tiếng Anh từ 40% lên 60% vào năm 2030, và các trường sẽ phải tuyển chọn theo chỉ số này để giữ chứng nhận IEQAS. Học tiếng Hàn trước khi đi là cách an toàn nhất."
      },
      {
        q: "Nếu visa bị từ chối thì có được hoàn học phí?",
        a: "Theo kế hoạch của Bộ Giáo dục, trường phải hoàn học phí trực tiếp vào tài khoản mang tên sinh viên khi visa bị từ chối, và quy định này sẽ được đưa vào hợp đồng mẫu với đại lý tuyển sinh. Đây là chính sách đang triển khai, nên bạn vẫn cần đọc điều khoản cụ thể của từng trường."
      }
    ],
    sources: [
      {
        title: "Korea shifts international student policy from numbers to quality - The Korea Herald",
        url: "https://www.koreaherald.com/article/10866638"
      },
      {
        title: "Korea unlikely to meet 2027 target for 300k international students - Times Higher Education",
        url: "http://www.timeshighereducation.com/news/korea-unlikely-meet-2027-target-300k-international-students"
      },
      {
        title: "Seoul's Student Housing Gap - Cushman & Wakefield",
        url: "https://www.cushmanwakefield.com/en/south-korea/insights/seouls-student-housing-gap"
      },
      {
        title: "South Korea to attract 300,000 international students by 2027 - ICEF Monitor",
        url: "https://monitor.icef.com/2023/08/south-korea-aims-to-attract-300000-international-students-by-2027"
      }
    ],
    cta: {
      href: "/du-hoc",
      label: "Xem hướng dẫn du học Hàn Quốc"
    }
  },
  {
    slug: "quan-he-viet-han-2026",
    category: "tin-tuc",
    title: "Quan hệ Việt - Hàn 2026: thương mại 100 tỷ USD và cơ hội cho người học tiếng Hàn",
    description: "Kim ngạch Việt - Hàn đạt 89,5 tỷ USD năm 2025, đầu tư luỹ kế gần 99 tỷ USD. Năm 2026 hai bên chạm mốc 100 tỷ và mở kế hoạch công nghiệp mới.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Quan hệ Việt - Hàn năm 2026 có gì đáng chú ý?",
        paragraphs: [
          "Hai nước vừa chạm mốc **100 tỷ USD** ở cả thương mại hai chiều và đầu tư luỹ kế. Hàn Quốc là nhà đầu tư số 1 tại Việt Nam, đối tác thương mại và thị trường lao động lớn thứ ba. Năm 2026 là năm chuẩn bị cho 35 năm quan hệ ngoại giao vào 2027.",
          "Năm 2026 cũng là năm chuẩn bị cho kỷ niệm 35 năm thiết lập quan hệ ngoại giao vào 2027. Hai bên đang dùng mốc này để đẩy các kế hoạch hợp tác công nghiệp trung và dài hạn, thay vì chỉ trao đổi thương mại hàng hoá."
        ]
      },
      {
        heading: "Những con số chính của quan hệ kinh tế",
        paragraphs: [
          "Số liệu dưới đây lấy từ phát biểu của Thủ tướng tại diễn đàn kinh tế Việt - Hàn tháng 4/2026 và thông cáo của Bộ Công nghiệp Hàn Quốc tháng 11/2026. Hai nguồn này khớp nhau ở mốc 100 tỷ USD, nên có thể dùng làm mốc tham chiếu.",
          "Điểm cần lưu ý là thương mại đã tiến gần mức cân bằng hơn trước, khi hàng Việt Nam xuất sang Hàn tăng nhanh, nhưng Hàn Quốc vẫn xuất siêu lớn và đầu tư của Hàn vẫn tập trung vào sản xuất, điện tử và năng lượng. Vì vậy cơ hội việc làm đi theo ngành, không đi theo tổng kim ngạch."
        ],
        table: {
          head: [
            "Chỉ số",
            "Con số"
          ],
          rows: [
            [
              "Thương mại hai chiều năm 2025",
              "89,5 tỷ USD"
            ],
            [
              "Đầu tư luỹ kế của Hàn tại Việt Nam (3/2026)",
              "98,9 tỷ USD, 10.447 dự án"
            ],
            [
              "Mốc ghi nhận trong năm 2026",
              "100 tỷ USD thương mại và 100 tỷ USD đầu tư luỹ kế"
            ],
            [
              "Vị trí của Hàn Quốc tại Việt Nam",
              "Nhà đầu tư số 1, đối tác thương mại số 3"
            ],
            [
              "Kỷ niệm quan hệ ngoại giao",
              "35 năm vào năm 2027"
            ]
          ]
        }
      },
      {
        heading: "Kinh tế: ngoài giày dép và điện tử còn gì?",
        paragraphs: [
          "Kế hoạch hợp tác công nghiệp 2027-2030 mà Hàn Quốc đề xuất tập trung vào điện tử, đóng tàu, thép, vật liệu và linh kiện, thiết bị năng lượng. Đây là những ngành cần kỹ sư và kỹ thuật viên biết tiếng Hàn, không chỉ công nhân lắp ráp.",
          "Hai bên cũng bàn về điện hạt nhân, cụ thể là dự án **Ninh Thuận 2** sau khi Việt Nam chấm dứt hợp tác với Nhật Bản ở dự án này. Hàn Quốc giới thiệu kinh nghiệm từ các dự án tại UAE và CH Séc, kèm cam kết đào tạo nhân lực tại chỗ."
        ]
      },
      {
        heading: "Lao động: con đường E-9 còn rộng không?",
        paragraphs: [
          "Không còn rộng như giai đoạn 2023-2024. Số lao động nước ngoài theo chương trình cấp phép tuyển dụng (visa E-9) đạt mức cao nhất từ trước tới nay, 287.424 người tính đến tháng 7/2026, nhưng hạn ngạch tuyển mới đã giảm từ 165.000 năm 2024 xuống 130.000 năm 2025 và 80.000 năm 2026.",
          "Cơ cấu cũng lệch: 80% **lao động E-9** làm trong sản xuất, chỉ 0,5% ở ngành dịch vụ, nơi tỷ lệ được duyệt chỉ 59% dù thiếu người. Với người Việt muốn đi theo E-9, cạnh tranh ở ngành sản xuất sẽ cao hơn, còn dịch vụ vẫn khó vào vì điều kiện nhà ở và hồ sơ doanh nghiệp."
        ]
      },
      {
        heading: "Giáo dục và tiếng Hàn: lợi thế đang mở rộng",
        paragraphs: [
          "Tiếng Hàn đã trở thành môn học chính thức trong trường phổ thông Việt Nam từ 2021, và từ 2026, điểm TOPIK được dùng chính thức trong xét tuyển đại học tại Việt Nam. Theo Bộ Giáo dục Hàn Quốc, thí sinh có TOPIK 3 trở lên được miễn một môn tự chọn trong kỳ thi tốt nghiệp và quy đổi điểm sang điểm xét tuyển.",
          "Ở chiều ngược lại, Việt Nam là một trong những nguồn du học sinh lớn nhất của Hàn Quốc, trong tổng số 307.464 du học sinh nước này năm 2026. Nghĩa là tiếng Hàn có giá trị kép: dùng được ở trường đại học trong nước và là điều kiện vào đại học, làm việc tại Hàn."
        ]
      }
    ],
    faq: [
      {
        q: "Kim ngạch thương mại Việt - Hàn hiện nay là bao nhiêu?",
        a: "Thương mại hai chiều đạt 89,5 tỷ USD trong năm 2025, theo số liệu nêu tại diễn đàn kinh tế Việt - Hàn tháng 4/2026. Sang năm 2026, Bộ Công nghiệp Hàn Quốc ghi nhận thương mại và đầu tư luỹ kế của Hàn tại Việt Nam đều đã chạm mốc 100 tỷ USD."
      },
      {
        q: "Đi Hàn theo visa E-9 năm 2026 có khó hơn không?",
        a: "Khó hơn giai đoạn trước. Hạn ngạch tuyển mới giảm từ 165.000 năm 2024 xuống 130.000 năm 2025 và khoảng 80.000 năm 2026, trong khi số lao động E-9 đang ở Hàn đã lên mức kỷ lục 287.424 người. Cạnh tranh vì thế tập trung ở ngành sản xuất, nơi chiếm 80% số lao động."
      },
      {
        q: "Điểm TOPIK có được dùng để xét tuyển đại học ở Việt Nam?",
        a: "Có, từ năm 2026. Bộ Giáo dục và Đào tạo Việt Nam cho phép dùng điểm TOPIK trong xét tuyển, và theo Bộ Giáo dục Hàn Quốc, thí sinh đạt TOPIK 3 trở lên được miễn một môn tự chọn trong kỳ thi tốt nghiệp trung học phổ thông, đồng thời quy đổi điểm sang điểm xét tuyển đại học."
      }
    ],
    sources: [
      {
        title: "Vietnamese, Korean leaders attend economic cooperation roundtable - VietNamNet",
        url: "https://vietnamnet.vn/en/vietnamese-korean-leaders-attend-economic-cooperation-roundtable-2509744.html"
      },
      {
        title: "Korea and Vietnam Discuss Strategic Cooperation on Advanced Industries - MOTIR",
        url: "https://english.motir.go.kr/eng/article/EATCLdfa319ada/2811/view"
      },
      {
        title: "Foreign workers under employment permit system hit record 287,000 - Herald Business",
        url: "https://mbiz.heraldcorp.com/article/10859424"
      },
      {
        title: "베트남, 대입 시험에 한국어능력시험(TOPIK) 활용 결정 - Bộ Giáo dục Hàn Quốc",
        url: "https://www.moe.go.kr/boardCnts/viewRenew.do?boardID=294&lev=0&statusYN=W&s=moe&m=020402&opType=N&boardSeq=105271"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "kpop-concert-tai-viet-nam",
    category: "tin-tuc",
    title: "K-pop và làn sóng biểu diễn tại Việt Nam: cơ hội học tiếng Hàn",
    description: "BIGBANG kéo gần 90.000 khán giả tới Mỹ Đình trong hai đêm, vé máy bay tới Hà Nội tăng 74%. Làn sóng này là lớp học tiếng Hàn miễn phí nếu biết cách.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Vì sao concert K-pop lại thành chuyện học tiếng Hàn?",
        paragraphs: [
          "Vì mỗi concert là một buổi nghe hiểu thực tế với hàng chục nghìn người cùng tham gia. Khi BIGBANG diễn hai đêm 24 và 25/10/2026 tại sân vận động Mỹ Đình, ban tổ chức cho biết khoảng **90.000 khán giả** đã tới, phần lớn hát theo lời tiếng Hàn dù không học qua trường lớp.",
          "Concert cũng mang theo một lượng từ vựng rất cụ thể: **đặt vé, xếp hàng, mua đồ lưu niệm**, cổ vũ. Đó là những từ bạn dùng ngay được, khác với từ vựng trong đề thi TOPIK. Nhiều bạn học được cách phát âm và ngữ điệu trước cả khi mở sách."
        ]
      },
      {
        heading: "Làn sóng biểu diễn lớn đến mức nào?",
        paragraphs: [
          "Đây không còn là sự kiện lẻ. Theo dữ liệu của Trip.com, lượng đặt vé máy bay tới Hà Nội cho giai đoạn 23-26/10/2026 tăng **74%** so với cùng kỳ năm trước, và số hành khách tăng 76%. Riêng sau khi mở bán trước ngày 14/8, lượng đặt vé và phòng tăng gấp sáu lần mức trung bình ngày thường.",
          "Báo Chosun Daily của Hàn Quốc mô tả Việt Nam là thị trường ngày càng quan trọng cho biểu diễn K-pop ở Đông Nam Á, dựa trên việc vé bán hết nhanh, nhu cầu mua đồ chính thức cao và khán giả nhiều thế hệ. Với người học tiếng Hàn, đây là tín hiệu về nhu cầu phiên dịch, trợ lý sự kiện và nhân sự bản địa cho các công ty giải trí."
        ],
        table: {
          head: [
            "Chỉ số",
            "Con số"
          ],
          rows: [
            [
              "Khán giả hai đêm BIGBANG tại Mỹ Đình",
              "Khoảng 90.000"
            ],
            [
              "Đặt vé máy bay tới Hà Nội, 23-26/10/2026",
              "Tăng 74% so với cùng kỳ"
            ],
            [
              "Số hành khách tới Hà Nội cùng giai đoạn",
              "Tăng 76%"
            ],
            [
              "Đặt vé và phòng sau ngày mở bán trước 14/8",
              "Gấp 6 lần mức trung bình"
            ]
          ]
        }
      },
      {
        heading: "Từ vựng tiếng Hàn đi xem concert",
        paragraphs: [
          "Học theo cụm từ sẽ nhớ nhanh hơn học từng từ. Dưới đây là những cụm bạn gặp ngay từ lúc mua vé đến lúc ra về, kèm nghĩa và cách dùng thực tế.",
          "Một mẹo nhỏ: đọc phiên âm theo tiếng Việt sẽ sai âm cuối. Hãy nghe lại phát âm trên từ điển điện tử và đọc theo, đặc biệt với các từ có patchim như 응원봉 hay 입장."
        ],
        table: {
          head: [
            "Tiếng Hàn",
            "Nghĩa",
            "Dùng khi nào"
          ],
          rows: [
            [
              "콘서트",
              "concert, buổi diễn",
              "Mua vé, hỏi lịch diễn"
            ],
            [
              "티켓팅",
              "việc săn vé",
              "Nói về mở bán, hết vé"
            ],
            [
              "응원봉",
              "gậy cổ vũ",
              "Hỏi mua, hỏi pin"
            ],
            [
              "암표",
              "vé phe, vé chợ đen",
              "Cảnh báo khi mua lại vé"
            ],
            [
              "입장",
              "vào cửa",
              "Xếp hàng, kiểm tra vé"
            ],
            [
              "굿즈",
              "đồ lưu niệm chính thức",
              "Mua áo, album, lightstick"
            ],
            [
              "응원법",
              "cách cổ vũ theo bài",
              "Học trước khi đi diễn"
            ]
          ]
        }
      },
      {
        heading: "Học tiếng Hàn qua concert thế nào cho hiệu quả?",
        paragraphs: [
          "Đừng cố dịch cả bài hát. Chọn một bài, tìm lời và bản dịch, rồi học ba đến năm cụm bạn thực sự hiểu ngữ pháp. Với bài hát Hàn, phần lớn câu là cách nói thân mật, nên chỉ nên dùng để luyện nghe và từ vựng, không dùng làm mẫu viết luận TOPIK. Nếu muốn học nhanh, hãy chọn bài có phần rap chậm và lời rõ."
        ],
        items: [
          "- Nghe bản live trước, sau đó mới đọc lời để kiểm tra.",
          "- Ghi lại các cụm lặp đi lặp lại trong điệp khúc, đó thường là mẫu câu đơn giản.",
          "- Học tên bài bằng tiếng Hàn, vì bạn sẽ cần khi tìm kiếm.",
          "- Đừng học thuộc cả bài: ba cụm dùng được tốt hơn ba mươi cụm chỉ nhận ra mặt chữ."
        ]
      },
      {
        heading: "Đi concert ở Việt Nam cần lưu ý gì?",
        paragraphs: [
          "Vé chợ đen (**암표**) là rủi ro lớn nhất khi các show lớn bán hết nhanh. Vé chuyển nhượng không kiểm tra được thường bị chặn ở cổng, và ban tổ chức có quyền từ chối mà không hoàn tiền.",
          "Về ngôn ngữ, đừng ngại bắt chuyện với khán giả Hàn hoặc fan Việt học tiếng Hàn. Một câu chào ngắn, một câu hỏi về bài hát yêu thích là cách luyện nói ít áp lực nhất mà bạn có thể gặp ở Hà Nội hay TP.HCM. Ở Hà Nội, khu vực quanh Mỹ Đình có nhiều quán cà phê của fan Hàn, dễ bắt chuyện."
        ]
      }
    ],
    faq: [
      {
        q: "Concert K-pop ở Việt Nam có thường xuyên không?",
        a: "Ngày càng nhiều show lớn, đặc biệt ở Hà Nội và TP.HCM. Năm 2026 có hai đêm của BIGBANG tại sân Mỹ Đình với khoảng 90.000 khán giả, cùng nhiều show của nghệ sĩ Hàn khác. Tần suất tăng kéo theo nhu cầu nhân sự biết tiếng Hàn cho khâu tổ chức và phiên dịch."
      },
      {
        q: "Không biết tiếng Hàn có đi xem được không?",
        a: "Được. Phần lớn concert K-pop tại Việt Nam có màn hình phụ và MC nói tiếng Việt hoặc tiếng Anh. Tuy nhiên biết các cụm như 입장, 응원봉 hay 굿즈 sẽ giúp bạn xếp hàng, mua đồ và hiểu những gì nghệ sĩ nói giữa các bài hát."
      },
      {
        q: "Học tiếng Hàn qua lời bài hát có tốt không?",
        a: "Tốt cho nghe và từ vựng, không tốt cho ngữ pháp viết. Lời bài hát dùng nhiều cách nói thân mật, tỉnh lược và từ ngữ cảm xúc, nên nếu học theo để thi TOPIK bạn dễ viết sai văn phong. Hãy dùng lời bài hát như tài liệu nghe, còn ngữ pháp học theo giáo trình."
      }
    ],
    sources: [
      {
        title: "BIGBANG at 20: What Hanoi reveals about Vietnam's K-pop market - VOV",
        url: "https://english.vov.vn/en/culture/bigbang-at-20-what-hanoi-reveals-about-vietnams-k-pop-market-post1344622.vov"
      },
      {
        title: "Concert tourism fuels 74% spike in Hanoi travel ahead of BIGBANG shows - VOV",
        url: "https://english.vov.vn/en/travel/concert-tourism-fuels-74-spike-in-hanoi-travel-ahead-of-bigbang-shows-post1341189.vov"
      },
      {
        title: "BIGBANG concert sends Hanoi hotel bookings soaring - VOV",
        url: "https://english.vov.vn/en/travel/bigbang-concert-sends-hanoi-hotel-bookings-soaring-spurring-tourism-services-post1342205.vov"
      }
    ],
    cta: {
      href: "/tu-vung",
      label: "Học từ vựng theo chủ đề"
    }
  },
  {
    slug: "am-thuc-han-quoc-pho-bien-viet-nam",
    category: "tin-tuc",
    title: "Ẩm thực Hàn Quốc ở Việt Nam: vì sao phổ biến và bộ từ vựng cần biết",
    description: "Từ mì lạnh ở Tân Bình tới gói mì trong siêu thị, món Hàn đã thành phần quen của bữa ăn Việt. Bài này giải thích bối cảnh và bộ từ vựng đi kèm.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Vì sao ẩm thực Hàn phổ biến ở Việt Nam?",
        paragraphs: [
          "Vì ba thứ cộng lại: giá vừa phải, vị cay gần với khẩu vị Việt, và sự hiện diện của phim ảnh, âm nhạc Hàn. Mì gói, tương ớt và rong biển Hàn đã vào siêu thị Việt từ lâu, nên món Hàn không còn là món chỉ dành cho người sành ăn.",
          "Phía sau là cả một hệ thống sản xuất. Các tập đoàn thực phẩm Hàn đặt nhà máy tại Việt Nam không chỉ để bán cho người Việt mà còn để xuất sang Đông Nam Á, khiến giá nguyên liệu và độ sẵn có khác hẳn mười năm trước."
        ]
      },
      {
        heading: "Các hãng Hàn đã đầu tư vào Việt Nam thế nào?",
        paragraphs: [
          "Daesang chi 30 tỷ won mở rộng nhà máy tại Việt Nam và hiện có bốn nhà máy, doanh thu tại thị trường này đạt 201,6 tỷ won, gấp đôi sau năm năm. Paldo hoàn thành nhà máy thứ hai gần Tây Ninh, doanh thu công ty con tại Việt Nam đạt 79,7 tỷ won năm 2023, tăng 17,4%.",
          "Orion là cái tên quen thuộc nhất với bánh choco-pie, đạt doanh thu **475,5 tỷ won** tại Việt Nam năm 2023, tăng 62,8% so với 2020. Ottogi có hai nhà máy ở Bắc Ninh và Bình Dương, còn Hite Jinro đặt cơ sở sản xuất soju đầu tiên ở Thái Bình, dự kiến hoàn thành trong năm 2026. Điều này cũng giải thích vì sao giá kim chi và mì Hàn ở Việt Nam thấp hơn nhiều nước trong khu vực."
        ]
      },
      {
        heading: "Bộ từ vựng món Hàn thường gặp",
        paragraphs: [
          "Biết tên món bằng tiếng Hàn giúp bạn gọi đúng món trong nhà hàng Hàn ở Việt Nam và đọc thực đơn khi sang Hàn. Các từ dưới đây đều là từ gốc, không phải từ Hán Hàn, nên dễ nhớ.",
          "Lưu ý cách viết: **분식** chỉ quán ăn nhẹ kiểu Hàn, không phải 'đồ ăn vặt' nói chung. Còn **반찬** là các món phụ được dọn kèm và thường được thêm miễn phí."
        ],
        table: {
          head: [
            "Tiếng Hàn",
            "Nghĩa",
            "Ghi chú"
          ],
          rows: [
            [
              "김치",
              "kimchi",
              "Lên men, có nhiều loại theo vùng"
            ],
            [
              "떡볶이",
              "bánh gạo cay",
              "Món chủ lực của quán 분식"
            ],
            [
              "라면",
              "mì ăn liền",
              "Khác với mì nước nấu tại nhà"
            ],
            [
              "냉면",
              "mì lạnh",
              "Có nước dùng ướp đá, ăn mùa hè"
            ],
            [
              "비빔밥",
              "cơm trộn",
              "Trộn trước khi ăn, không trộn hết một lúc"
            ],
            [
              "갈비",
              "sườn nướng",
              "Thường cuốn với rau và lá vừng"
            ],
            [
              "반찬",
              "món phụ",
              "Được dọn kèm, nhiều nơi cho thêm"
            ]
          ]
        }
      },
      {
        heading: "Khu phố Hàn ở Sài Gòn có gì?",
        paragraphs: [
          "Khu quanh các đường Thăng Long, Trường Sơn, Hậu Giang và Tân Sơn Hoà ở quận Tân Bình được xem là phố Hàn của TP.HCM, với chợ, quán ăn và cửa hàng của người Hàn. Đây là nơi dễ tìm mì lạnh, cơm trộn và sườn nướng đúng kiểu nhất. Cuối tuần, khu này đông hơn vì nhiều gia đình Việt gốc Hàn và sinh viên Hàn tới ăn.",
          "Điều thú vị là những món này vốn là món theo mùa ở Hàn, như mì lạnh chỉ hợp mùa hè, nhưng ở Sài Gòn lại bán quanh năm vì khí hậu nóng. Đây cũng là ví dụ cho việc món ăn di chuyển và biến đổi theo nơi ở."
        ]
      },
      {
        heading: "Gọi món như người Hàn",
        paragraphs: [
          "Vài mẫu câu dưới đây đủ để bạn gọi món trong nhà hàng Hàn mà không cần mở ứng dụng dịch. Chúng đều ở dạng lịch sự, dùng được với người phục vụ lớn tuổi hơn. Người phục vụ thường trả lời bằng tiếng Hàn ngắn, nên đây là chỗ luyện nghe thật."
        ],
        items: [
          "- 이거 주세요: cho tôi món này.",
          "- 덜 맵게 해주세요: làm ít cay hơn giúp tôi.",
          "- 반찬 더 주세요: cho thêm món phụ.",
          "- 포장해 주세요: gói mang về.",
          "- 계산해 주세요: tính tiền giúp tôi."
        ]
      }
    ],
    faq: [
      {
        q: "Món Hàn nào dễ ăn nhất với người Việt?",
        a: "Bulgogi, cơm trộn và gà rán Hàn là ba món dễ ăn nhất vì vị ngọt mặn gần với khẩu vị Việt và không cay gắt. Nếu bạn mới thử, hãy gọi 비빔밥 và yêu cầu 덜 맵게, tức ít cay hơn, để làm quen với tương ớt Hàn trước khi ăn các món cay nặng."
      },
      {
        q: "Từ 분식 nghĩa là gì?",
        a: "분식 chỉ nhóm quán ăn nhẹ kiểu Hàn như 떡볶이, 김밥, 라면 và 튀김, không phải mọi loại đồ ăn vặt. Khi người Hàn nói đi ăn 분식, họ muốn nói tới bữa nhẹ, rẻ, ăn nhanh, thường có ở gần trường học và ga tàu điện ngầm."
      },
      {
        q: "Vì sao mì lạnh lại phổ biến ở Sài Gòn?",
        a: "Vì khí hậu. 냉면 vốn là món mùa hè ở Hàn, ăn với nước dùng ướp đá để giải nhiệt, nên khi sang Sài Gòn nó hợp thời tiết nóng và được bán quanh năm. Khu phố Hàn ở quận Tân Bình là nơi nhiều quán phục vụ món này nhất."
      }
    ],
    sources: [
      {
        title: "Korean food firms eye Vietnam as potential market - VietNamNet",
        url: "https://vietnamnet.vn/en/korean-food-firms-eye-vietnam-as-potential-market-2300227.html"
      },
      {
        title: "Độc đáo ẩm thực khu phố Hàn Quốc ở Sài Gòn - VnExpress",
        url: "https://vnexpress.net/doc-dao-am-thuc-khu-pho-han-quoc-o-sai-gon-3020958.html"
      },
      {
        title: "Gateway to Asean: South Korea bets on Vietnam hub for food expansion - SCMP",
        url: "https://www.scmp.com/week-asia/economics/article/3360840/gateway-asean-south-korea-bets-vietnam-hub-food-expansion"
      }
    ],
    cta: {
      href: "/tu-vung",
      label: "Học từ vựng theo chủ đề"
    }
  },
  {
    slug: "kinh-te-han-quoc-2026-ky-thuat-so",
    category: "tin-tuc",
    title: "Kinh tế Hàn Quốc 2026: AI, bán dẫn và việc làm cho người nước ngoài",
    description: "Hàn Quốc nâng dự báo tăng trưởng 2026 lên 3% nhờ chip AI, nhưng việc làm cho lao động nước ngoài lại thu hẹp. Đây là điều người đi làm cần biết.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Kinh tế Hàn Quốc 2026 tăng trưởng bao nhiêu?",
        paragraphs: [
          "Chính phủ Hàn Quốc nâng dự báo tăng trưởng GDP thực tế năm 2026 từ 2% lên **3%**, nhờ **xuất khẩu bán dẫn** phục vụ nhu cầu chip trí tuệ nhân tạo. GDP danh nghĩa dự báo tăng 12,3%, mức cao nhất từ 1996, còn lạm phát bình quân khoảng 2,6%.",
          "Con số này cao hơn dự báo của OECD và IMF, hai tổ chức cùng đưa mức 2,6%. Chính phủ cũng thừa nhận tăng trưởng tiềm năng của Hàn Quốc đang giảm, từ 1,85% năm 2025 xuống khoảng 1,66% năm 2026 theo OECD, nên bức tranh không hoàn toàn sáng."
        ]
      },
      {
        heading: "Ba trụ cột của kế hoạch tăng trưởng",
        paragraphs: [
          "Kế hoạch nửa cuối năm 2026 dồn vốn vào ba nhóm ngành: bán dẫn, AI vật lý và trung tâm dữ liệu AI, đặt tại các tỉnh Jeolla và Chungcheong với đầu tư lớn của Samsung Electronics và SK hynix. Chính phủ cũng lập quỹ mới từ nguồn thu thuế doanh nghiệp tăng thêm để đầu tư dài hạn.",
          "Về việc làm, mục tiêu là tạo hơn **200.000 việc làm cho người trẻ tới 2030**, chia đều 100.000 vị trí khu vực tư nhân trong ngành mới và 100.000 vị trí khu vực công gắn với ngành chiến lược. Đây là mục tiêu của chính phủ, chưa phải cam kết của doanh nghiệp."
        ],
        table: {
          head: [
            "Chỉ số 2026",
            "Con số"
          ],
          rows: [
            [
              "Tăng trưởng GDP thực tế",
              "3%"
            ],
            [
              "GDP danh nghĩa",
              "Tăng 12,3%"
            ],
            [
              "Lạm phát bình quân",
              "Khoảng 2,6%"
            ],
            [
              "Tăng trưởng tiềm năng (OECD)",
              "Khoảng 1,66%"
            ],
            [
              "Việc làm cho người trẻ tới 2030",
              "Hơn 200.000"
            ]
          ]
        }
      },
      {
        heading: "Việc làm cho người nước ngoài đang thay đổi thế nào?",
        paragraphs: [
          "Trong khi kinh tế tăng nhờ chip, cửa vào Hàn theo visa lao động phổ thông lại hẹp lại. **Số lao động E-9** đạt kỷ lục 287.424 người tính đến tháng 7/2026, nhưng hạn ngạch tuyển mới giảm từ 165.000 năm 2024 xuống 130.000 năm 2025 và khoảng 80.000 năm 2026.",
          "Cơ cấu cũng lệch rõ: 80% lao động E-9 tập trung ở sản xuất, 11,8% ở nông nghiệp, 5,4% thuỷ sản, và chỉ 0,5% ở dịch vụ. Ngành dịch vụ thiếu người nhưng chỉ 59% hồ sơ được duyệt, thường vì điều kiện nhà ở hoặc hồ sơ doanh nghiệp không đạt."
        ]
      },
      {
        heading: "Cơ hội nằm ở đâu nếu bạn biết tiếng Hàn?",
        paragraphs: [
          "Cơ hội dịch sang nhóm việc kỹ thuật: vận hành thiết bị, kiểm tra chất lượng, bảo trì dây chuyền bán dẫn và trung tâm dữ liệu. Đây là các vị trí mà nhà tuyển dụng cần người hiểu tài liệu kỹ thuật tiếng Hàn, không chỉ làm theo hiệu lệnh.",
          "Ngoài E-9, các chương trình visa tay nghề và visa điểm dành cho người tốt nghiệp đại học Hàn vẫn là đường dài hơn nhưng ổn định hơn. Điều kiện chung vẫn là TOPIK và bằng cấp được công nhận, nên đầu tư vào tiếng Hàn là khoản đầu tư có lãi kép."
        ],
        items: [
          "- Học từ vựng kỹ thuật theo ngành: 반도체, 공정, 설비, 유지보수.",
          "- Lấy TOPIK 3 trước khi nộp hồ sơ E-9 hoặc chương trình tay nghề.",
          "- Theo dõi hạn ngạch E-9 theo năm, vì con số thay đổi lớn giữa các năm.",
          "- Chuẩn bị hồ sơ chứng minh nhà ở, đây là lý do phổ biến khiến hồ sơ dịch vụ bị từ chối."
        ]
      },
      {
        heading: "Rủi ro nào cần tính trước?",
        paragraphs: [
          "Tăng trưởng 3% phụ thuộc vào một ngành. Nếu nhu cầu chip AI chững lại, xuất khẩu và việc làm trong chuỗi cung ứng sẽ chịu trước, trong khi kinh tế trong nước vẫn yếu. Chính phủ cũng nói rõ khoảng cách giữa ngành IT và phi IT, giữa vùng thủ đô và địa phương, đang rộng ra.",
          "Với người nước ngoài, hệ quả là việc làm ổn định tập trung ở một số khu công nghiệp nhất định, và chi phí sống ở Seoul vẫn tăng. Chọn nơi ở và ngành học theo đúng nơi có đầu tư sẽ thực tế hơn là chọn theo xếp hạng trường."
        ]
      }
    ],
    faq: [
      {
        q: "Kinh tế Hàn Quốc 2026 tăng trưởng nhờ đâu?",
        a: "Chủ yếu nhờ xuất khẩu bán dẫn phục vụ nhu cầu chip AI toàn cầu. Chính phủ nâng dự báo tăng trưởng từ 2% lên 3% và dự báo GDP danh nghĩa tăng 12,3%, mức cao nhất từ 1996. Đây là mức cao hơn dự báo 2,6% của OECD và IMF cho cùng năm."
      },
      {
        q: "Có nên đi Hàn theo visa E-9 trong năm 2026?",
        a: "Được, nhưng cạnh tranh cao hơn. Hạn ngạch tuyển mới giảm còn khoảng 80.000 năm 2026, thấp hơn nhiều so với 165.000 năm 2024, trong khi số lao động E-9 đang ở Hàn đã lên 287.424 người. Hồ sơ mạnh về tiếng Hàn và tay nghề sẽ có lợi thế rõ rệt."
      },
      {
        q: "Ngành nào dễ xin việc nhất cho người nước ngoài?",
        a: "Sản xuất vẫn là ngành lớn nhất, chiếm 80% lao động E-9, đặc biệt ở các khu công nghiệp quanh Seoul, Chungcheong và Jeolla nơi có đầu tư bán dẫn mới. Ngành dịch vụ thiếu người nhưng tỷ lệ duyệt hồ sơ chỉ 59%, nên khó vào hơn dù nhu cầu thực tế cao."
      }
    ],
    sources: [
      {
        title: "Korea eyes 3% growth in 2026 riding on AI chip boom - The Korea Times",
        url: "https://www.koreatimes.co.kr/economy/20260714/korea-eyes-3-growth-in-2026-riding-on-ai-chip-boom"
      },
      {
        title: "Foreign workers under employment permit system hit record 287,000 - Herald Business",
        url: "https://mbiz.heraldcorp.com/article/10859424"
      },
      {
        title: "Korea and Vietnam Discuss Strategic Cooperation on Advanced Industries - MOTIR",
        url: "https://english.motir.go.kr/eng/article/EATCLdfa319ada/2811/view"
      }
    ],
    cta: {
      href: "/viec-lam",
      label: "Xem hướng dẫn việc làm tại Hàn"
    }
  },
  {
    slug: "korean-language-test-o-viet-nam",
    category: "tin-tuc",
    title: "Thi tiếng Hàn tại Việt Nam: TOPIK, EPS-TOPIK và SKA khác nhau thế nào?",
    description: "TOPIK, EPS-TOPIK và SKA đều thi tại Việt Nam nhưng do ba tổ chức khác nhau chủ trì, mục đích và lịch thi khác nhau. So sánh và cách đăng ký.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Ở Việt Nam có những kỳ thi tiếng Hàn nào?",
        paragraphs: [
          "Có ba kỳ thi phổ biến. **TOPIK** do Viện Giáo dục Quốc tế Quốc gia Hàn Quốc tổ chức, dùng cho du học và xin việc. **EPS-TOPIK** do Cơ quan Phát triển Nguồn nhân lực Hàn Quốc tổ chức, chỉ phục vụ tuyển lao động phổ thông theo visa E-9. **SKA** do Quỹ Sejong tổ chức, dùng trong xét tuyển ở một số trường."
        ],
        table: {
          head: [
            "Kỳ thi",
            "Đơn vị tổ chức",
            "Dùng cho",
            "Đăng ký tại"
          ],
          rows: [
            [
              "TOPIK",
              "NIIED (Hàn Quốc)",
              "Du học, xét tuyển, xin việc",
              "topik.go.kr và đơn vị thi tại Việt Nam"
            ],
            [
              "EPS-TOPIK",
              "HRD Korea",
              "Tuyển lao động visa E-9",
              "epstopik.hrdkorea.or.kr"
            ],
            [
              "SKA",
              "Quỹ Sejong (KSIF)",
              "Xét tuyển, đánh giá năng lực",
              "ska.ksif.or.kr"
            ]
          ]
        }
      },
      {
        heading: "TOPIK: lịch thi và lệ phí năm 2026",
        paragraphs: [
          "Năm 2026 có sáu kỳ TOPIK PBT. Kỳ 105 thi ngày 12/4, kỳ 106 ngày 17/5, kỳ 107 ngày 5/7, kỳ 108 ngày 18/10, kỳ 109 ngày 15/11. Khu vực châu Á có thể thi lệch một ngày so với Hàn Quốc, nên hãy xem lịch của đơn vị tổ chức tại Việt Nam.",
          "Lệ phí theo công bố của Bộ Giáo dục Hàn Quốc: TOPIK I là 40.000 won, TOPIK II là 55.000 won cho bài PBT. Bài IBT là 70.000 và 95.000 won, bài thi nói 80.000 won. Tại Việt Nam, đơn vị tổ chức thu bằng đồng Việt Nam theo mức riêng từng kỳ."
        ]
      },
      {
        heading: "EPS-TOPIK khác TOPIK ở đâu?",
        paragraphs: [
          "EPS-TOPIK không chia cấp 1 đến 6. Bài thi gồm tiếng Hàn và phần hiểu biết về Hàn Quốc, kết quả dùng để xếp hạng trong đợt tuyển chọn của ngành bạn đăng ký. Bạn không tự chọn ngày thi mà phải vào đúng đợt do HRD Korea công bố cho từng quốc gia và từng ngành.",
          "Năm 2026, ví dụ đợt tuyển chọn theo điểm cho ngành lâm nghiệp tại Đà Nẵng mở đăng ký từ 23 đến 27/3 và thi ngày 14/5. Lịch thay đổi theo ngành và theo đợt, nên theo dõi trang EPS-TOPIK thay vì chờ một lịch cố định."
        ]
      },
      {
        heading: "SKA có đáng thi không?",
        paragraphs: [
          "SKA chia theo bậc năng lực và hiện được nhiều trường đại học Hàn Quốc dùng trong xét tuyển, trong đó có Đại học Khoa học Xã hội và Nhân văn TP.HCM ở phía Việt Nam. Năm 2026 có ba đợt: 14/3, 6/6 và 5/9, tổ chức tại các trung tâm Sejong và địa điểm thi chính thức.",
          "Điểm mạnh là lịch dày và thủ tục nhẹ hơn TOPIK. Điểm yếu là mức công nhận hẹp, chủ yếu trong hệ thống trường đã ký thỏa thuận. Nếu bạn cần chứng chỉ cho visa hoặc xin việc, TOPIK vẫn an toàn hơn."
        ]
      },
      {
        heading: "Nên chọn kỳ thi nào?",
        paragraphs: [
          "Chọn theo mục tiêu, không theo độ khó cảm tính:"
        ],
        items: [
          "- Du học, học bổng, xin việc chuyên môn: thi **TOPIK**, mục tiêu tối thiểu cấp 3 với đại học và cấp 4 với nhiều ngành.",
          "- Đi làm phổ thông theo visa E-9: chỉ EPS-TOPIK được chấp nhận, TOPIK cao cũng không thay được.",
          "- Đang học ở trung tâm Sejong hoặc nhắm trường có thỏa thuận SKA: thi SKA để tiết kiệm thời gian chờ.",
          "- Cần kết quả gấp: chọn kỳ IBT của TOPIK, có điểm sau khoảng ba tuần thay vì sáu đến bảy tuần."
        ]
      }
    ],
    faq: [
      {
        q: "TOPIK và EPS-TOPIK có thay thế nhau được không?",
        a: "Không. Hai kỳ thi phục vụ hai mục đích khác nhau. TOPIK đo năng lực tiếng Hàn học thuật, dùng cho du học và xin việc chuyên môn. EPS-TOPIK chỉ dùng trong tuyển chọn lao động phổ thông. Có TOPIK cao không giúp bạn bỏ qua EPS-TOPIK nếu muốn đi theo visa E-9, và ngược lại."
      },
      {
        q: "Thi TOPIK ở Việt Nam đăng ký ở đâu?",
        a: "Tại Việt Nam, IIG Việt Nam là đơn vị tổ chức thi TOPIK. Bạn đăng ký trực tuyến theo thông báo từng kỳ, nộp ảnh thẻ đúng quy cách và thanh toán lệ phí bằng đồng Việt Nam. Lịch và lệ phí mỗi kỳ do đơn vị này công bố, không dùng mức phí niêm yết của Hàn Quốc."
      },
      {
        q: "Bao lâu thì có kết quả TOPIK?",
        a: "Bài PBT thường có kết quả sau khoảng sáu đến bảy tuần, theo lịch công bố trong kế hoạch năm của NIIED. Bài IBT khoảng ba tuần. Chứng chỉ có giá trị hai năm, nên nếu cần nộp hồ sơ visa hoặc xét tuyển, hãy tính ngược từ hạn nộp thay vì thi quá sát ngày."
      }
    ],
    sources: [
      {
        title: "2026년 한국어능력시험 시행계획 공고 (Kế hoạch thi TOPIK 2026) - Bộ Giáo dục Hàn Quốc",
        url: "https://exam.topik.go.kr/nasdata/webnas/raonkeditordata/BBS//2025/10/20251031_093545671_74607.pdf"
      },
      {
        title: "TOPIK 한국어능력시험 - Viện Giáo dục Quốc tế Quốc gia",
        url: "https://www.topik.go.kr"
      },
      {
        title: "EPS-TOPIK 시험일 공고 - Cơ quan Phát triển Nguồn nhân lực Hàn Quốc",
        url: "https://epstopik.hrdkorea.or.kr/epstopik/abot/exam/sechduleGuideList.do?lang=ko"
      },
      {
        title: "세종한국어평가(SKA) 안내 - Quỹ Sejong",
        url: "https://www.ksif.or.kr/com/cmm/EgovContentView.do?menuNo=20107010"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "du-hoc-han-quoc-sau-topik-mien-thi",
    category: "tin-tuc",
    title: "Có TOPIK được miễn gì khi xét tuyển đại học ở Việt Nam?",
    description: "Từ 2026 chứng chỉ ngoại ngữ chỉ được quy đổi điểm hoặc cộng tối đa 1,5 điểm. TOPIK được tính thế nào, trường nào dùng và những hiểu nhầm hay gặp.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "TOPIK có được dùng để xét tuyển đại học ở Việt Nam không?",
        paragraphs: [
          "Có, nhưng không phải để thay cả một môn thi. Theo Thông tư 06/2026/TT-BGDĐT, chứng chỉ ngoại ngữ chỉ được dùng theo hai cách: quy đổi thành điểm môn ngoại ngữ trong tổ hợp xét tuyển, hoặc cộng điểm khuyến khích tối đa 1,5 điểm. **TOPIK** nằm trong nhóm chứng chỉ ngoại ngữ được các trường xem xét.",
          "Điểm quan trọng: Bộ không ban hành bảng quy đổi chung cho TOPIK. Mỗi trường tự quy định cấp mấy tương đương bao nhiêu điểm, có trường chỉ dùng cho ngành tiếng Hàn. Vì vậy câu hỏi đúng là trường bạn nộp quy định thế nào, không phải TOPIK 3 có được miễn thi không."
        ]
      },
      {
        heading: "Ba cách TOPIK được dùng trong tuyển sinh",
        paragraphs: [
          "Ba cách này không cộng dồn tùy ý. Trường có thể cho quy đổi, chỉ cộng điểm, hoặc mở phương thức riêng cho thí sinh có chứng chỉ."
        ],
        table: {
          head: [
            "Cách dùng",
            "Nghĩa là gì",
            "Lưu ý"
          ],
          rows: [
            [
              "Miễn thi ngoại ngữ tốt nghiệp THPT",
              "Thay bài thi ngoại ngữ trong kỳ thi tốt nghiệp",
              "Không phải xét tuyển đại học"
            ],
            [
              "Quy đổi điểm môn ngoại ngữ",
              "Đổi TOPIK thành điểm trong tổ hợp xét tuyển",
              "Mức đổi do trường quy định"
            ],
            [
              "Cộng điểm khuyến khích",
              "Cộng thêm vào tổng điểm xét tuyển",
              "Tối đa 1,5 điểm theo quy chế 2026"
            ]
          ]
        }
      },
      {
        heading: "Quy chế 2026 siết lại thế nào?",
        paragraphs: [
          "Trước đây nhiều trường cộng điểm rất cao cho chứng chỉ ngoại ngữ, có nơi gần như biến chứng chỉ thành vé vào cửa. Từ 2026, mức cộng tối đa là 1,5 điểm và chứng chỉ chỉ được dùng theo hai cách nêu trên, nhằm giảm chênh lệch giữa thí sinh có điều kiện học ngoại ngữ và người không có.",
          "Hệ thống xét tuyển xử lý theo hướng có lợi cho bạn: nếu vừa thi môn ngoại ngữ vừa có chứng chỉ, hệ thống so sánh và lấy kết quả cao hơn. Bạn không mất gì khi đăng ký thi môn tiếng Hàn hoặc tiếng Anh song song với việc chuẩn bị TOPIK."
        ]
      },
      {
        heading: "TOPIK cấp mấy là đủ?",
        paragraphs: [
          "Không có ngưỡng chung, nhưng thực tế các trường thường chia theo cấp như sau:"
        ],
        items: [
          "- **TOPIK 3**: mức tối thiểu để được xem xét ở phần lớn ngành có dùng tiếng Hàn, và là mức phổ biến để miễn thi ngoại ngữ tốt nghiệp THPT.",
          "- **TOPIK 4**: mức an toàn cho ngành Hàn Quốc học, ngôn ngữ Hàn, và nhiều trường dùng làm điều kiện nhận hồ sơ.",
          "- **TOPIK 5-6**: chủ yếu để cộng điểm hoặc tranh học bổng, ít trường đòi cao đến mức này cho đầu vào.",
          "- Nếu trường bạn nhắm không công bố cách quy đổi TOPIK, hãy gọi phòng tuyển sinh; đừng suy từ trường khác sang."
        ]
      },
      {
        heading: "Hai sai lầm hay gặp",
        paragraphs: [
          "Sai lầm lớn nhất là chuẩn bị TOPIK xong mới đọc đề án. Có trường nhận TOPIK nhưng chỉ ở một phương thức, có trường yêu cầu thêm học bạ hoặc chứng chỉ khác. Đọc trước để biết cần cấp mấy và có phải thi thêm môn gì.",
          "Sai lầm thứ hai là hiểu miễn thi ngoại ngữ thành miễn xét tuyển. Miễn thi tốt nghiệp chỉ giúp bạn không làm bài ngoại ngữ trong kỳ thi tốt nghiệp; điểm xét tuyển đại học vẫn tính theo tổ hợp trường quy định."
        ]
      }
    ],
    faq: [
      {
        q: "TOPIK 3 có được miễn thi tốt nghiệp THPT không?",
        a: "Được, nếu chứng chỉ nằm trong danh mục Bộ Giáo dục và Đào tạo công nhận và còn hạn. Bạn khai báo khi đăng ký dự thi tốt nghiệp và chọn mục miễn thi ngoại ngữ. Việc miễn thi chỉ áp dụng cho môn ngoại ngữ, không thay đổi điểm xét tuyển đại học."
      },
      {
        q: "Có bảng quy đổi TOPIK sang điểm đại học chung không?",
        a: "Không. Bộ Giáo dục và Đào tạo quy định nguyên tắc sử dụng chứng chỉ, còn mức quy đổi cụ thể do từng trường công bố trong đề án tuyển sinh. Cùng một mức TOPIK 4 có thể được 8 điểm ở trường này và chỉ được cộng 0,5 điểm ở trường khác, nên phải xem đúng đề án của trường bạn nộp."
      },
      {
        q: "TOPIK hết hạn thì có dùng được không?",
        a: "Không. Chứng chỉ TOPIK có giá trị hai năm kể từ ngày công bố kết quả, và cả trường lẫn cơ quan visa đều kiểm tra hạn này. Nếu bạn thi từ năm lớp 11 và nộp hồ sơ muộn vào năm lớp 12, chứng chỉ có thể đã hết hạn, nên hãy tính thời điểm thi theo hạn nộp."
      }
    ],
    sources: [
      {
        title: "Ban hành Quy chế tuyển sinh đại học năm 2026 (Thông tư 06/2026/TT-BGDĐT) - Bộ GD&ĐT",
        url: "https://moet.gov.vn/tin-tuc/tin-tong-hop2/ban-hanh-quy-che-tuyen-sinh-dai-hoc-nam-2026.html"
      },
      {
        title: "Quy đổi chứng chỉ ngoại ngữ trong tuyển sinh 2026 - Báo Điện tử Chính phủ",
        url: "https://baochinhphu.vn/quy-doi-chung-chi-ngoai-ngu-trong-tuyen-sinh-2026-thi-sinh-can-luu-y-gi-102260312215623604.htm"
      },
      {
        title: "TOPIK 한국어능력시험 - Viện Giáo dục Quốc tế Quốc gia",
        url: "https://www.topik.go.kr"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "sinh-vien-quoc-te-o-han-doi-song",
    category: "tin-tuc",
    title: "Sinh viên quốc tế ở Hàn: chi phí, cộng đồng và chuyện phân biệt",
    description: "Hơn 314.000 sinh viên quốc tế đang học ở Hàn, đông nhất là người Việt. Chi phí nhà ở thực tế, cộng đồng hỗ trợ và chuyện phân biệt đối xử ra sao.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Đời sống sinh viên quốc tế ở Hàn hiện nay thế nào?",
        paragraphs: [
          "Đông hơn trước rất nhiều. Theo Cơ quan Quản lý Xuất nhập cảnh Hàn Quốc, tính đến tháng 2/2026 có **314.397** sinh viên quốc tế, lần đầu vượt mốc 310.000, trong đó 238.905 người học đại học và sau đại học. Sinh viên Việt Nam đông nhất với **115.131** người.",
          "Đông nghĩa là dễ tìm cộng đồng hơn, nhưng cũng nghĩa là cạnh tranh việc làm thêm và chỗ ở gay hơn. Phần lớn sinh viên Việt Nam tự túc, nên bài toán chi phí là bài toán đầu tiên phải giải."
        ]
      },
      {
        heading: "Một tháng tốn bao nhiêu tiền?",
        paragraphs: [
          "Nhà ở là khoản lớn nhất và biến động nhất. Khảo sát tháng 7/2026 của một nền tảng bất động sản cho thấy căn one-room 33m2 gần mười trường đại học lớn ở Seoul có giá thuê trung bình 625.000 won, cộng 84.000 won phí quản lý."
        ],
        table: {
          head: [
            "Khoản",
            "Mức tham khảo",
            "Ghi chú"
          ],
          rows: [
            [
              "Thuê one-room gần đại học ở Seoul",
              "625.000 won/tháng",
              "Khảo sát 7/2026, chưa gồm quản lý"
            ],
            [
              "Phí quản lý",
              "84.000 won/tháng",
              "Cùng khảo sát, tăng từ 75.000 won"
            ],
            [
              "Tiền cọc",
              "10 triệu won",
              "Mức phổ biến trong khảo sát"
            ],
            [
              "Ký túc xá công (hạnh phúc ký túc xá)",
              "khoảng 260.000 won/tháng",
              "Giá bình quân, không phải trường nào cũng có"
            ]
          ]
        }
      },
      {
        heading: "Cộng đồng nào giúp bạn sống được?",
        paragraphs: [
          "Hội sinh viên Việt Nam ở từng trường là nơi hỏi đầu tiên: nhà ở, việc làm thêm, thủ tục gia hạn. Ngoài ra mỗi khu có trung tâm hỗ trợ người nước ngoài của chính quyền địa phương, thường dạy tiếng Hàn miễn phí hoặc giá thấp và có tư vấn pháp lý.",
          "Đừng chỉ sống trong nhóm người Việt. Bạn cùng phòng trong ký túc, câu lạc bộ trường và lớp tiếng Hàn là nơi tiếng Hàn tăng nhanh nhất, đồng thời là nơi bạn nghe thông tin việc làm trước khi nó lên mạng."
        ]
      },
      {
        heading: "Phân biệt đối xử: có thật, và xử lý thế nào?",
        paragraphs: [
          "Có, và không nên giả vờ là không. Một khảo sát với 144 sinh viên quốc tế tại Daejeon năm 2024 cho thấy **52%** từng bị phân biệt đối xử, hơn 40% trong số đó xảy ra ở trường, chủ yếu là bị loại khỏi nhóm, bị nói chuyện riêng bằng tiếng Hàn hoặc bị đối xử khác vì quốc tịch.",
          "Đáng chú ý là 48% không làm gì sau đó và 78% nói không có ai để nhờ. Đây là khảo sát địa phương, không đại diện cả nước, nhưng chỉ ra điểm yếu thật: sinh viên thường không biết kênh khiếu nại. Trường có trung tâm hỗ trợ sinh viên quốc tế, vụ việc nghiêm trọng có thể báo lên Ủy ban Nhân quyền."
        ]
      },
      {
        heading: "Chuẩn bị gì trước khi sang?",
        paragraphs: [
          "Bốn việc dưới đây giúp tháng đầu bớt sốc hơn nhiều:"
        ],
        items: [
          "- Tính đủ tiền cho ít nhất sáu tháng đầu, đừng dựa vào việc làm thêm ngay khi sang.",
          "- Chuẩn bị giấy xác nhận chỗ ở và bảo hiểm y tế trước khi nhập học; nhiều trường đòi khi đăng ký môn.",
          "- Học đến TOPIK 3 trước khi sang nếu có thể; nó mở khóa giờ làm thêm và giảm sốc ngôn ngữ.",
          "- Đừng chuyển tiền cọc thuê nhà cho người chưa gặp mặt, dù phòng trên ảnh trông rất ổn."
        ]
      }
    ],
    faq: [
      {
        q: "Sinh viên quốc tế có được làm thêm không?",
        a: "Được, nếu có giấy phép hoạt động ngoài chương trình của cơ quan xuất nhập cảnh. Sinh viên D-2 đủ điều kiện được làm 10 đến 25 giờ mỗi tuần tùy trình độ tiếng Hàn và bậc học, có thể nhiều hơn vào cuối tuần và kỳ nghỉ. Làm trước khi được duyệt là vi phạm và ảnh hưởng lần gia hạn sau."
      },
      {
        q: "Sống ở Seoul có đắt hơn tỉnh không?",
        a: "Đắt hơn rõ rệt, chủ yếu vì nhà ở. Thuê one-room gần trường ở Seoul đã hơn 600.000 won một tháng, chưa kể quản lý, trong khi ký túc xá công khoảng 260.000 won. Ở thành phố nhỏ, cùng số tiền thuê được chỗ rộng hơn, nhưng việc làm thêm ít hơn và lương theo giờ vẫn cùng mức tối thiểu."
      },
      {
        q: "Làm sao biết trường có hỗ trợ sinh viên quốc tế tốt?",
        a: "Xem trang của phòng hợp tác quốc tế: có bao nhiêu nhân viên nói được tiếng Việt hoặc tiếng Anh, có chương trình ghép sinh viên năm nhất với người đi trước không, có hỗ trợ tìm nhà và tư vấn visa không. Trường có trung tâm riêng thường xử lý giấy tờ nhanh hơn trường gom chung vào phòng đào tạo."
      }
    ],
    sources: [
      {
        title: "Number of foreign students in S. Korea surpasses 310,000 for 1st time - Yonhap",
        url: "https://en.yna.co.kr/view/AEN20260328000900320?section=national%2Fnational"
      },
      {
        title: "서울 대학가 월세 62만원인데 월 26만원 행복기숙사 늘린다 - Chosun Biz",
        url: "https://biz.chosun.com/real_estate/real_estate_general/2026/09/23/TIYMAIP5KBABDE7FQF6HFQXB3Q"
      },
      {
        title: "외국인 유학생 절반 이상 차별 겪어 (khảo sát Daejeon 2024) - Culture Journal Mac",
        url: "https://www.themac.co.kr/news/articleView.html?idxno=4535"
      },
      {
        title: "외국인 유학생 가이드북 - Study in Korea (NIIED)",
        url: "https://www.studyinkorea.go.kr/public/res/guide/employment_ko.pdf"
      }
    ],
    cta: {
      href: "/du-hoc",
      label: "Xem hướng dẫn du học"
    }
  },
  {
    slug: "muc-luong-toi-thieu-han-quoc",
    category: "doi-song",
    title: "Lương tối thiểu Hàn Quốc 2026-2027: mức hiện tại và cách tính lương tháng",
    description: "Lương tối thiểu Hàn Quốc đang áp dụng là 10.320 won/giờ, từ 1/1/2027 là 10.700 won. Cách tính lương tháng 209 giờ và áp dụng cho du học sinh.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Lương tối thiểu Hàn Quốc hiện tại là bao nhiêu?",
        paragraphs: [
          "Mức đang áp dụng cho năm 2026 là **10.320 won/giờ**, tăng 290 won so với năm 2025. Quy đổi theo ngày 8 giờ là 82.560 won, theo tháng 209 giờ là **2.156.880 won**. Mức này áp dụng cho mọi nơi làm việc, không phân biệt ngành nghề hay quy mô.",
          "Từ ngày 1/1/2027, mức mới là **10.700 won/giờ**, tăng 380 won tương đương 3,7%. Lương tháng theo 209 giờ là **2.236.300 won**. Bộ Việc làm và Lao động công bố và niêm yết ngày 5/8/2026, sau khi bác các kiến nghị của công đoàn và hiệp hội doanh nghiệp nhỏ."
        ]
      },
      {
        heading: "Vì sao lương tháng tính theo 209 giờ?",
        paragraphs: [
          "209 giờ không phải số giờ bạn làm. Đó là 40 giờ một tuần nhân với khoảng 4,345 tuần, cộng thêm 8 giờ của ngày nghỉ tuần có lương. Nói cách khác, lương tháng tối thiểu đã bao gồm **주휴수당**, khoản phụ cấp nghỉ tuần mà bạn được nhận dù không đi làm ngày đó.",
          "Nếu làm đủ 40 giờ mỗi tuần, mức sàn là 2.156.880 won. Nếu làm ít hơn, bạn nhân số giờ thực tế với 10.320 won rồi cộng phần nghỉ tuần theo tỷ lệ, chứ không lấy 2.156.880 chia đều cho mọi trường hợp."
        ]
      },
      {
        heading: "Bảng quy đổi theo giờ, ngày, tháng",
        paragraphs: [
          "Hai mức dưới đây là số chính thức, phần ngày và tháng tính theo cùng công thức 8 giờ và 209 giờ:"
        ],
        table: {
          head: [
            "Năm áp dụng",
            "Theo giờ",
            "Theo ngày 8 giờ",
            "Theo tháng 209 giờ"
          ],
          rows: [
            [
              "2026",
              "10.320 won",
              "82.560 won",
              "2.156.880 won"
            ],
            [
              "2027",
              "10.700 won",
              "85.600 won",
              "2.236.300 won"
            ]
          ]
        }
      },
      {
        heading: "Du học sinh làm thêm được bao nhiêu?",
        paragraphs: [
          "Mức tối thiểu áp dụng cho cả du học sinh làm thêm. Theo bảng giờ làm được phép năm 2026, sinh viên D-2 bậc đại học năm 1-2 có TOPIK 3 được làm 25 giờ mỗi tuần trong tuần, 30 giờ nếu thuộc diện ưu tiên; năm 3-4 cần TOPIK 4. Người chưa đạt chuẩn tiếng Hàn chỉ được 10 giờ.",
          "Với 25 giờ một tuần ở mức 10.320 won, thu nhập gộp khoảng 1,1 triệu won một tháng. Khoản này trang trải được một phần chi phí, không đủ nuôi toàn bộ việc học, và mọi giờ vượt mức cho phép đều là vi phạm ảnh hưởng đến visa."
        ]
      },
      {
        heading: "Bị trả dưới mức thì làm gì?",
        paragraphs: [
          "Bốn bước, theo thứ tự:"
        ],
        items: [
          "- Ghi lại giờ làm, bảng lương và tin nhắn trao đổi; đây là bằng chứng chính khi khiếu nại.",
          "- Hợp đồng ghi mức thấp hơn luật là vô hiệu ở phần đó, và chênh lệch vẫn phải trả đủ theo Luật Lương tối thiểu.",
          "- Nộp đơn qua cổng 노동포털 của Bộ Việc làm và Lao động hoặc đến văn phòng lao động nơi có nơi làm việc.",
          "- Đừng nghỉ việc ngay trước khi thu thập bằng chứng; báo cáo trước rồi mới tính bước tiếp theo."
        ]
      }
    ],
    faq: [
      {
        q: "Lương tối thiểu Hàn Quốc năm 2027 là bao nhiêu?",
        a: "10.700 won một giờ, tăng 3,7% so với mức 10.320 won của năm 2026. Quy đổi theo tháng 209 giờ là 2.236.300 won, theo ngày 8 giờ là 85.600 won. Mức này áp dụng từ ngày 1/1/2027 cho mọi nơi làm việc, không phân biệt ngành nghề, quy mô hay hình thức thuê."
      },
      {
        q: "Làm thêm 20 giờ một tuần thì được bao nhiêu?",
        a: "Khoảng 1,07 triệu won một tháng nếu tính theo tỷ lệ của mức lương tháng 209 giờ, tức một nửa. Con số thực tế còn phụ thuộc lịch làm, phụ cấp nghỉ tuần và các khoản khấu trừ như bảo hiểm, nên hãy yêu cầu bảng lương chi tiết để đối chiếu từng khoản."
      },
      {
        q: "주휴수당 là gì và có bắt buộc không?",
        a: "Đó là phụ cấp cho ngày nghỉ tuần có lương. Người làm đủ số ngày quy định trong tuần được coi như đã làm việc vào ngày nghỉ tuần và được trả thêm một ngày lương, tính theo lương giờ thường. Khoản này nằm trong lương tháng tối thiểu 209 giờ, nên nếu bạn làm đủ tuần, nó đã có trong con số 2.156.880 won."
      }
    ],
    sources: [
      {
        title: "2026년 적용 최저임금 - Ủy ban Lương tối thiểu Hàn Quốc",
        url: "https://www.minimumwage.go.kr/index.jsp"
      },
      {
        title: "2027년 최저임금 시간당 1만700원 확정 (thông báo của Bộ Việc làm và Lao động)",
        url: "https://v.daum.net/v/20260805173222729?f=p"
      },
      {
        title: "최저임금 현황 - Ủy ban Lương tối thiểu",
        url: "https://www.minimumwage.go.kr/minWage/policy/decisionMain.do"
      },
      {
        title: "2026년 외국인 유학생 시간제취업 허가 안내 - Jobploy",
        url: "https://www.jobploy.kr/ko/content/2026-international-student-part-time-work-permit-guide"
      }
    ],
    cta: {
      href: "/doi-song",
      label: "Xem thêm về đời sống ở Hàn"
    }
  },
  {
    slug: "quyen-loi-lao-dong-han-quoc",
    category: "doi-song",
    title: "Quyền lợi lao động cơ bản ở Hàn Quốc: hợp đồng, nghỉ phép, bảo hiểm",
    description: "Hợp đồng lao động, lương tháng, tăng ca, phép năm, trợ cấp thôi việc và bốn loại bảo hiểm bắt buộc mà người lao động nước ngoài tại Hàn được hưởng.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Trước khi bắt đầu làm, bạn có những quyền gì?",
        paragraphs: [
          "Quyền cơ bản nhất là **hợp đồng lao động bằng văn bản**, ghi rõ lương, giờ làm, ngày nghỉ và nơi làm việc, được giao cho bạn trước khi bắt đầu. Người sử dụng lao động phải trả lương ít nhất mỗi tháng một lần, bằng tiền hoặc chuyển khoản, đúng ngày đã thỏa thuận.",
          "Các quyền này áp dụng cho cả lao động nước ngoài, kể cả visa E-9 và H-2. Luật không có bản nhẹ hơn cho người nước ngoài: lương tối thiểu, giới hạn giờ làm, phụ cấp tăng ca và bảo hiểm đều như nhau."
        ]
      },
      {
        heading: "Lương và giờ làm được tính thế nào?",
        paragraphs: [
          "Mức chuẩn là 8 giờ một ngày và 40 giờ một tuần; giờ vượt mức tính là tăng ca và phải trả thêm. Bảng dưới là các mức tối thiểu theo luật, không phải mức công ty có thể tự hạ:"
        ],
        table: {
          head: [
            "Khoản",
            "Mức theo luật"
          ],
          rows: [
            [
              "Lương tháng",
              "Trả ít nhất một lần mỗi tháng, đúng ngày"
            ],
            [
              "Tăng ca",
              "Cộng thêm ít nhất 50% lương giờ thường"
            ],
            [
              "Làm đêm 22h-6h",
              "Cộng thêm ít nhất 50%"
            ],
            [
              "Làm ngày nghỉ",
              "50% cho 8 giờ đầu, 100% cho giờ vượt"
            ],
            [
              "Nghỉ tuần",
              "Có lương nếu làm đủ tuần quy định"
            ]
          ]
        }
      },
      {
        heading: "Nghỉ phép và trợ cấp thôi việc",
        paragraphs: [
          "Người làm đủ một năm có quyền nghỉ phép năm có lương, số ngày tăng theo thâm niên, phần chưa dùng được thanh toán khi nghỉ việc. Người làm chưa đủ năm vẫn có phép tính theo tháng làm việc. Nghỉ ốm, nghỉ thai sản và nghỉ vì việc gia đình có quy định riêng, không trừ vào phép năm.",
          "Khi nghỉ việc, bạn phải báo trước theo hợp đồng, thường 30 ngày. Làm đủ 12 tháng thì được **trợ cấp thôi việc** bằng 30 ngày lương bình quân cho mỗi năm làm việc. Với lao động E-9 và H-2, khoản này thường được chi qua bảo hiểm xuất cảnh do chủ đóng."
        ]
      },
      {
        heading: "Bốn loại bảo hiểm bắt buộc",
        paragraphs: [
          "Bốn loại là hưu trí quốc gia, bảo hiểm y tế, **bảo hiểm tai nạn lao động** và bảo hiểm việc làm. Người lao động và chủ cùng đóng, phần của bạn bị trừ vào lương hàng tháng. Bảo hiểm tai nạn lao động do chủ đóng toàn bộ, nên bị tai nạn trong giờ làm bạn vẫn được chi trả dù chưa đóng gì.",
          "Lao động nước ngoài còn có bảo hiểm xuất cảnh và có thể được hoàn tiền hưu trí khi về nước theo hiệp định. Đừng coi các khoản trừ là mất tiền: bảo hiểm y tế là thứ bạn dùng khi ốm, và viện phí không bảo hiểm cao hơn nhiều lần."
        ]
      },
      {
        heading: "Khi quyền bị xâm phạm, kêu ở đâu?",
        paragraphs: [
          "Bốn kênh dưới đây miễn phí, không cần luật sư:"
        ],
        items: [
          "- Chưa được trả lương: nộp đơn qua cổng 노동포털 của Bộ Việc làm và Lao động, hoặc đến văn phòng lao động nơi có nơi làm việc.",
          "- Bị giữ giấy tờ, bị đánh hoặc bị giam: gọi cảnh sát 112 và báo cơ quan xuất nhập cảnh; giữ giấy tờ tùy thân là hành vi bị cấm.",
          "- Bị quấy rối hoặc bắt nạt tại nơi làm việc: báo nội bộ trước, sau đó báo cơ quan lao động, vì từ 2019 luật buộc chủ phải điều tra.",
          "- Cần tư vấn miễn phí: trung tâm hỗ trợ lao động nước ngoài và trung tâm trợ giúp pháp lý của nhà nước."
        ]
      }
    ],
    faq: [
      {
        q: "Làm việc không có hợp đồng có được không?",
        a: "Không nên, và về phía chủ là vi phạm. Hợp đồng bằng văn bản ghi rõ lương, giờ làm, ngày nghỉ và nơi làm việc, được giao cho người lao động trước khi bắt đầu. Không có hợp đồng, bạn vẫn được luật bảo vệ nhưng chứng minh quan hệ lao động khó hơn nhiều khi có tranh chấp về lương hoặc tai nạn."
      },
      {
        q: "Làm thêm giờ có được từ chối không?",
        a: "Về nguyên tắc, tăng ca cần có thỏa thuận, không phải mệnh lệnh mặc định. Hợp đồng và nội quy thường quy định khung giờ tăng ca, nhưng bị ép làm quá giới hạn hoặc trả thiếu phụ cấp là vi phạm. Ghi lại giờ làm thực tế và báo cơ quan lao động nếu chủ không sửa."
      },
      {
        q: "Nghỉ việc trước hạn hợp đồng có bị phạt không?",
        a: "Bạn phải báo trước theo thời hạn trong hợp đồng, thường 30 ngày, và nên thông báo bằng văn bản. Nghỉ đúng quy trình thì không bị phạt, nhưng có thể mất một phần quyền lợi chưa đến hạn. Với visa E-9, việc nghỉ còn liên quan đến thủ tục đổi nơi làm việc, nên hãy hỏi cơ quan quản lý lao động trước khi tự ý bỏ việc."
      }
    ],
    sources: [
      {
        title: "외국인근로자 취업 - 임금 và 근로조건 (찾기쉬운 생활법령, Bộ Lập pháp Hàn Quốc)",
        url: "https://m.easylaw.go.kr/MOB/CsmInfoRetrieve.laf?csmSeq=2042&ccfNo=3&cciNo=1&cnpClsNo=4"
      },
      {
        title: "직장 내 괴롭힘 금지 제도 - Bộ Việc làm và Lao động",
        url: "https://www.moel.go.kr/policyitrd/policyItrdView.do?policy_itrd_sn=117"
      },
      {
        title: "노동포털 - Bộ Việc làm và Lao động (nộp đơn khiếu nại)",
        url: "https://labor.moel.go.kr"
      },
      {
        title: "외국인 유학생 가이드북, chương việc làm - Study in Korea",
        url: "https://www.studyinkorea.go.kr/public/res/guide/employment_ko.pdf"
      }
    ],
    cta: {
      href: "/doi-song",
      label: "Xem thêm về đời sống ở Hàn"
    }
  },
  {
    slug: "van-hoa-cong-so-han-quoc",
    category: "doi-song",
    title: "Văn hoá công sở Hàn Quốc: giờ giấc, 회식 và cách nói chuyện với cấp trên",
    description: "Giờ làm thực tế ở công sở Hàn, chuyện 회식 có bắt buộc không, cách xưng hô với cấp trên và những điều người mới đi làm ở Hàn rất hay hiểu sai.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Giờ giấc làm việc ở Hàn thế nào?",
        paragraphs: [
          "Mức chuẩn theo luật là 8 giờ một ngày, 40 giờ một tuần, cộng thêm giờ tăng ca có trả phụ cấp. **Giờ hành chính** phổ biến là 9h đến 18h, nghỉ trưa một giờ. Ở công ty nhỏ hoặc ngành sản xuất, làm thêm và làm sáng thứ Bảy vẫn còn khá phổ biến.",
          "Phần khó không nằm ở luật mà ở cách đọc không khí. Người Hàn thường đến sớm vài phút, không rời đi trước khi việc xong, và để ý xem cấp trên còn ngồi hay không. **눈치** là từ bạn sẽ nghe nhiều: nó không phải nịnh, mà là kỹ năng đọc tình huống."
        ]
      },
      {
        heading: "회식 là gì và có bắt buộc không?",
        paragraphs: [
          "**회식** là bữa ăn tập thể của phòng ban, thường sau giờ làm, có rượu và có thể kéo sang quán thứ hai. Chủ đề là để phá băng giữa các phòng, nên người mới thường được mời dự và được giới thiệu. Chi phí phần lớn do công ty trả qua thẻ tiếp khách, không chia đều.",
          "Nhưng văn hoá này đã đổi rõ rệt. Nhiều công ty chuyển sang một bữa duy nhất, tan sớm, không ép uống, và nhân viên trẻ coi việc về trước 9 giờ tối là bình thường. Về pháp lý, không có luật nào buộc bạn phải dự; ép tham dự bằng đe dọa hay phân biệt đối xử có thể bị xem là quấy rối nơi làm việc."
        ]
      },
      {
        heading: "Xưng hô và nói chuyện với cấp trên",
        paragraphs: [
          "Bốn tình huống dưới đây là chỗ người mới hay sai nhất:"
        ],
        table: {
          head: [
            "Tình huống",
            "Cách làm"
          ],
          rows: [
            [
              "Gọi cấp trên",
              "Dùng chức danh kèm 님, ví dụ 과장님, 부장님; không gọi thẳng tên"
            ],
            [
              "Trả lời",
              "Dùng đuôi lịch sự -습니다 hoặc -요, kể cả khi đang thân"
            ],
            [
              "Nhận việc",
              "Nói 네, 알겠습니다 thay vì im lặng hoặc chỉ gật đầu"
            ],
            [
              "Chưa hiểu yêu cầu",
              "Hỏi lại một lần, rõ ràng, ngay lúc đó"
            ]
          ]
        }
      },
      {
        heading: "Nên và không nên khi mới đi làm",
        paragraphs: [
          "Các điểm sau đúng ở gần như mọi công ty, từ công ty nhỏ đến tập đoàn:"
        ],
        items: [
          "- Đến sớm 10 phút trong tuần đầu; đúng giờ ở Hàn là đến trước giờ, không phải đúng phút.",
          "- Khi được hỏi tuổi hoặc tình trạng hôn nhân, đó thường là cách xếp vai vế, không phải tò mò; trả lời ngắn là đủ.",
          "- Đừng từ chối việc bằng cách im lặng; nói rõ bạn cần thêm thời gian hoặc cần hướng dẫn.",
          "- Gửi tin nhắn báo cáo ngắn sau mỗi việc được giao; ở Hàn, im lặng bị hiểu là chưa làm."
        ]
      },
      {
        heading: "Văn hoá này đang đổi theo hướng nào?",
        paragraphs: [
          "Hướng chính là bớt hình thức và bớt giờ. Công ty công nghệ dùng tên tiếng Anh, làm việc linh hoạt, họp ngắn; công ty truyền thống vẫn trọng chức danh và thâm niên. Khi phỏng vấn, hãy hỏi thẳng về giờ tan làm trung bình và tần suất 회식, vì đó là hai thứ ảnh hưởng đến bạn hàng ngày."
        ]
      }
    ],
    faq: [
      {
        q: "Không dự 회식 có bị đánh giá xấu không?",
        a: "Có thể, nhưng ít hơn trước rất nhiều. Ở nhiều công ty, dự một bữa đầu tiên rồi về sớm là cách an toàn để vừa có mặt vừa giữ giờ riêng. Nếu bạn có lý do rõ ràng, hãy nói trước với quản lý trực tiếp thay vì chỉ vắng mặt, và đừng biến việc vắng mặt thành chuyện thường lệ trong tuần đầu."
      },
      {
        q: "Có bị ép uống rượu không?",
        a: "Ít hơn trước và bạn có quyền từ chối. Nói ngắn gọn rằng bạn không uống được vì lý do sức khoẻ hoặc vì phải lái xe là đủ, và rót nước ngọt thay thế. Ép uống đến mức ảnh hưởng sức khoẻ hay công việc có thể bị coi là quấy rối nơi làm việc, nhất là khi bị lặp lại sau khi bạn đã từ chối."
      },
      {
        q: "Nên gọi cấp trên là gì?",
        a: "Dùng chức danh kèm 님, ví dụ 과장님 với trưởng phòng hoặc 부장님 với trưởng bộ phận. Đừng gọi tên riêng, kể cả khi người đó trẻ hơn bạn. Nếu chưa rõ chức danh, hỏi đồng nghiệp ngay ngày đầu; gọi sai chức danh bị coi là bất lịch sự hơn là hỏi trước."
      }
    ],
    sources: [
      {
        title: "직장 내 괴롭힘 금지 제도 - Bộ Việc làm và Lao động",
        url: "https://www.moel.go.kr/policyitrd/policyItrdView.do?policy_itrd_sn=117"
      },
      {
        title: "외국인근로자 취업: 근로시간 및 휴가 - 찾기쉬운 생활법령",
        url: "https://m.easylaw.go.kr/MOB/CsmInfoRetrieve.laf?csmSeq=2042&ccfNo=3&cciNo=1&cnpClsNo=1"
      },
      {
        title: "회식 문화 변화, 2차 없는 한자리 회식이 대세 - 매일일보",
        url: "https://www.m-i.kr/news/articleView.html?idxno=910109"
      }
    ],
    cta: {
      href: "/doi-song",
      label: "Xem thêm về đời sống ở Hàn"
    }
  },
  {
    slug: "thuc-tap-han-quoc",
    category: "doi-song",
    title: "Thực tập ở Hàn Quốc: tìm ở đâu, có lương không, chuyển thành việc chính thế nào?",
    description: "Thực tập ở Hàn có thể có lương hoặc không tuỳ loại. Nơi tìm thực tập, visa phù hợp và cách chuyển từ thực tập sang hợp đồng chính thức với công ty.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Thực tập ở Hàn có lương không?",
        paragraphs: [
          "Tuỳ loại. Nếu bạn được nhận như một người lao động, có hợp đồng, có giờ làm và được giao việc thật, bạn thuộc diện tối thiểu phải nhận **lương tối thiểu**. Nếu là thực tập gắn với tín chỉ, làm theo chương trình của trường và chỉ nhận trợ cấp đi lại, thì không tính là quan hệ lao động.",
          "Dạng thứ ba là thực tập của sinh viên đã tốt nghiệp hoặc sắp tốt nghiệp, thường 3 đến 6 tháng. Dạng này trả lương theo giờ hoặc theo tháng và được tính là kinh nghiệm khi bạn xin việc chính thức."
        ]
      },
      {
        heading: "Tìm thực tập ở đâu?",
        paragraphs: [
          "Bốn nguồn hiệu quả nhất, theo thứ tự nên thử:"
        ],
        items: [
          "- Trung tâm hỗ trợ thực tập của trường (**현장실습지원센터**); đây là nơi có danh sách doanh nghiệp đã ký với trường và có thể quy đổi tín chỉ.",
          "- Các trang tuyển dụng lớn như 잡코리아, 사람인, 링커리어, lọc theo từ khoá 인턴 và 체험형 인턴.",
          "- Chương trình của chính quyền địa phương và thành phố, ví dụ chương trình thực tập cho sinh viên quốc tế của Seoul, mở theo đợt và thường có trợ cấp.",
          "- Giới thiệu nội bộ từ giảng viên, anh chị khoá trên hoặc câu lạc bộ; ở Hàn kênh này hiệu quả hơn gửi hồ sơ lạnh."
        ]
      },
      {
        heading: "Visa nào cho từng loại thực tập?",
        paragraphs: [
          "Chọn sai visa là lỗi tốn kém nhất, vì nó ảnh hưởng lần gia hạn sau chứ không chỉ khoản phạt hiện tại:"
        ],
        table: {
          head: [
            "Loại thực tập",
            "Visa phù hợp",
            "Lưu ý"
          ],
          rows: [
            [
              "Thực tập trong kỳ nghỉ, sinh viên D-2",
              "D-2 kèm giấy phép làm thêm",
              "Phải xin phép trước khi bắt đầu"
            ],
            [
              "Thực tập sau tốt nghiệp, có bằng",
              "D-10-1",
              "Tối đa một năm cho mỗi công ty"
            ],
            [
              "Thực tập công nghệ cao, bằng STEM",
              "D-10-3",
              "Có giới hạn độ tuổi và ngành"
            ],
            [
              "Thực tập chuyển thành việc chính thức",
              "E-7",
              "Phải đổi visa trước ngày làm việc đầu tiên"
            ]
          ]
        }
      },
      {
        heading: "Làm sao chuyển thực tập thành việc chính?",
        paragraphs: [
          "Cách chuyển phổ biến nhất là được công ty nhận chính thức rồi đổi sang visa **E-7**, loại visa dành cho lao động chuyên môn có hợp đồng. Công ty phải chứng minh vị trí cần người có chuyên môn và bạn đáp ứng yêu cầu về bằng cấp, kinh nghiệm hoặc chứng chỉ tiếng Hàn.",
          "Vì vậy ngay từ tháng đầu, hãy hỏi quản lý xem vị trí này có mở đường chuyển chính thức không và cần điều kiện gì. Nếu câu trả lời là không, bạn đang dùng thời gian của mình để lấy kinh nghiệm, hãy tính toán thời hạn visa trước khi hết hạn."
        ]
      },
      {
        heading: "Ba điều dễ bỏ sót",
        paragraphs: [
          "Đừng ký giấy tờ ghi là thực tập nhưng công việc giống nhân viên toàn thời gian mà không có lương. Nếu bạn làm đủ giờ như nhân viên, luật lao động áp dụng cho bạn, kể cả khi hợp đồng ghi là thực tập. Giữ lại lịch làm việc và mô tả công việc để làm bằng chứng."
        ]
      }
    ],
    faq: [
      {
        q: "Thực tập không lương có hợp pháp không?",
        a: "Có, nhưng chỉ trong trường hợp thực tập gắn với chương trình học, có tín chỉ và không hình thành quan hệ lao động theo giờ. Nếu bạn phải làm đủ giờ như nhân viên, có người quản lý trực tiếp và bị giao việc thường xuyên, thì về bản chất là quan hệ lao động và phải được trả ít nhất mức tối thiểu."
      },
      {
        q: "Sinh viên D-2 có được thực tập không?",
        a: "Được, thường là trong kỳ nghỉ và trong giới hạn giờ làm thêm mà bạn được cấp. Bạn cần giấy phép hoạt động ngoài chương trình từ cơ quan xuất nhập cảnh, xin trước khi bắt đầu, và công việc phải phù hợp với ngành học. Làm trước khi được duyệt bị tính là làm việc không phép."
      },
      {
        q: "Thực tập có được tính vào thời gian xin việc lâu dài?",
        a: "Có thể, nhưng không tự động. Kinh nghiệm làm việc tại Hàn được tính điểm khi xin một số loại visa và khi chuyển sang visa định cư theo hệ thống điểm, với điều kiện có giấy xác nhận của công ty. Hãy xin giấy xác nhận thời gian làm việc trước khi kết thúc thực tập, vì sau đó liên lạc với công ty cũ khó hơn."
      }
    ],
    sources: [
      {
        title: "외국인 유학생 가이드북, chương 취업 và 구직비자 - Study in Korea",
        url: "https://www.studyinkorea.go.kr/public/res/guide/employment_ko.pdf"
      },
      {
        title: "D-10 구직비자 가이드 (cập nhật quy định 29/10/2025) - Seoulstart",
        url: "https://seoulstart.com/ko/guides/d-10-visa-guide"
      },
      {
        title: "2026 서울시 외국인 유학생 K-Marketer 양성 및 인턴십 - Đại học Soongsil",
        url: "https://scatch.ssu.ac.kr/%EA%B3%B5%EC%A7%80%EC%82%AC%ED%95%AD?f=&category=&paged=1&slug=2026-%EC%84%9C%EC%9A%B8%EC%8B%9C-%EB%A7%A4%EB%A0%A5%EC%9D%BC%EC%9E%90%EB%A6%AC-%EC%99%B8%EA%B5%AD%EC%9D%B8-%EC%9C%A0%ED%95%99%EC%83%9D-k-marketer-%EC%96%91%EC%84%B1-%EB%B0%8F-%EC%9D%B8&keyword="
      },
      {
        title: "2026 외국인 유학생 시간제취업 허가 안내 - Jobploy",
        url: "https://www.jobploy.kr/ko/content/2026-international-student-part-time-work-permit-guide"
      }
    ],
    cta: {
      href: "/doi-song",
      label: "Xem thêm về đời sống ở Hàn"
    }
  },
  {
    slug: "tim-viec-o-han-d10",
    category: "doi-song",
    title: "Tìm việc ở Hàn với visa D-10: điều kiện, thời hạn và cách xin",
    description: "Visa D-10 cho phép ở lại Hàn tìm việc, thực tập và chuẩn bị khởi nghiệp, tối đa 3 năm từ 2025. Điều kiện, hồ sơ và điều cấm cần biết trước khi nộp.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Visa D-10 là gì?",
        paragraphs: [
          "**D-10** là visa tìm việc, cho phép bạn ở lại Hàn hợp pháp trong lúc tìm việc, làm thực tập và chuẩn bị khởi nghiệp. Đây không phải visa lao động: bạn không được ký hợp đồng toàn thời gian và đi làm với tư cách D-10. Nó là cây cầu, không phải đích đến.",
          "Khi đã có việc, bạn phải đổi sang visa nhóm E, thường là E-7, trước ngày làm việc đầu tiên. Làm việc khi còn D-10 bị tính là hoạt động ngoài tư cách và ảnh hưởng trực tiếp đến lần xin visa sau."
        ]
      },
      {
        heading: "Điều kiện xin D-10 gồm những gì?",
        paragraphs: [
          "Có bốn mã, chọn theo hoàn cảnh của bạn. Điểm chung là phải có bằng đại học trở lên và mục tiêu tìm việc thuộc nhóm nghề chuyên môn E-1 đến E-7:"
        ],
        table: {
          head: [
            "Mã",
            "Dành cho",
            "Điều kiện chính"
          ],
          rows: [
            [
              "D-10-1",
              "Người tìm việc nói chung",
              "Tối thiểu 60/190 điểm, mục cơ bản từ 20 điểm"
            ],
            [
              "D-10-2",
              "Chuẩn bị khởi nghiệp công nghệ",
              "Tham gia chương trình OASIS, hướng tới visa D-8-4"
            ],
            [
              "D-10-3",
              "Thực tập công nghệ cao",
              "Bằng STEM, có giới hạn độ tuổi và ngành"
            ],
            [
              "D-10-T",
              "Nhân tài hàng đầu",
              "Thạc sĩ hoặc tiến sĩ của trường top 100"
            ]
          ]
        }
      },
      {
        heading: "Được ở Hàn bao lâu?",
        paragraphs: [
          "Lần cấp đầu là 6 tháng. Từ ngày 29/10/2025, tổng thời gian tối đa là **3 năm**, trước đây là 2 năm, và mỗi lần gia hạn là 1 năm thay vì 6 tháng. Thời gian thực tập tại một công ty cũng tăng lên 1 năm, và không còn giới hạn tổng thời gian thực tập.",
          "Người đang ở Hàn với visa D-2 được miễn chấm điểm và miễn chứng minh tài chính khi chuyển sang D-10 lần đầu. Nếu đã về nước, bạn phải xin trong vòng một năm kể từ ngày tốt nghiệp để giữ ưu đãi này."
        ]
      },
      {
        heading: "Hồ sơ và cách nộp",
        paragraphs: [
          "Bộ hồ sơ cơ bản gồm:"
        ],
        items: [
          "- Kế hoạch tìm việc, ghi rõ ngành, công ty mục tiêu và lịch trình bạn dự kiến.",
          "- Bằng tốt nghiệp hoặc giấy chứng nhận sẽ tốt nghiệp; bằng của trường Hàn thường được xác minh tự động.",
          "- Chứng chỉ TOPIK hoặc KIIP nếu có, vì đây là điểm cộng trong bảng chấm.",
          "- Chứng minh tài chính, trừ khi bạn thuộc diện được miễn khi chuyển từ D-2."
        ]
      },
      {
        heading: "Đang D-10 có được làm việc không?",
        paragraphs: [
          "Không được làm toàn thời gian. Bạn được thực tập trong giới hạn thời gian của mã visa, được làm việc ngắn hạn theo giấy phép và được chuẩn bị khởi nghiệp. Mọi hình thức nhận lương đều kiểm tra theo **tư cách lưu trú**, không theo tên gọi trong hợp đồng.",
          "Một chi tiết dễ bỏ sót: D-10 không xin qua giấy xác nhận cấp visa tại Hàn mà nộp trực tiếp tại đại sứ quán hoặc lãnh sự quán Hàn Quốc. Nếu bạn đang ở Hàn, bạn xin đổi tư cách lưu trú qua cổng điện tử của cơ quan xuất nhập cảnh."
        ]
      }
    ],
    faq: [
      {
        q: "Visa D-10 có được làm thêm không?",
        a: "Chỉ trong phạm vi được ghi trên giấy phép, thường là thực tập hoặc việc ngắn hạn đúng ngành. Làm toàn thời gian hay nhận lương đều đặn với tư cách D-10 là vi phạm, kể cả khi công ty gọi đó là thời gian thử việc. Khi có hợp đồng chính thức, hãy đổi sang E-7 trước ngày đi làm đầu tiên."
      },
      {
        q: "Xin D-10 mất bao lâu?",
        a: "Thời gian xử lý thay đổi theo cơ quan và mùa, thường vài tuần với hồ sơ đầy đủ. Điều quan trọng là nộp trước khi visa hiện tại hết hạn, vì nộp muộn bị tính là quá hạn và có thể phải xin visa mới từ nước ngoài. Hãy chuẩn bị hồ sơ trước khi tốt nghiệp một đến hai tháng."
      },
      {
        q: "D-10 khác D-2 ở điểm nào?",
        a: "D-2 là visa học tập, gắn với một trường và một chương trình, giới hạn giờ làm thêm. D-10 là visa tìm việc, không cần đăng ký học, cho phép thực tập và tìm việc toàn thời gian, nhưng không cho phép làm việc chính thức. Chuyển từ D-2 sang D-10 là bước bắt buộc nếu bạn muốn ở lại sau khi tốt nghiệp."
      }
    ],
    sources: [
      {
        title: "외국인 유학생 가이드북, mục 구직비자(D-10) - Study in Korea (NIIED)",
        url: "https://www.studyinkorea.go.kr/public/res/guide/employment_ko.pdf"
      },
      {
        title: "사증발급인정서 안내 (D-10 thuộc diện không cấp) - HiKorea, Bộ Tư pháp",
        url: "https://www.hikorea.go.kr/info/InfoDatail.pt?CAT_SEQ=272&PARENT_ID=132"
      },
      {
        title: "D-10 구직비자 가이드, quy định từ 29/10/2025 - Seoulstart",
        url: "https://seoulstart.com/ko/guides/d-10-visa-guide"
      },
      {
        title: "D-10 비자 제도 개정 안내 (29/10/2025) - Kowork",
        url: "https://kowork.kr/blog/d10-2025-update"
      }
    ],
    cta: {
      href: "/doi-song",
      label: "Xem thêm về đời sống ở Hàn"
    }
  },
  {
    slug: "visa-e7-4-viec-lam-ky-nang",
    category: "doi-song",
    title: "Visa E-7-4: điều kiện, cách tính điểm, lộ trình từ D-2, D-10",
    description: "Visa E-7-4 dành cho lao động E-9, E-10, H-2 đã ở Hàn 4 năm: bốn điều kiện bắt buộc, bảng điểm 300, ngưỡng 200 điểm và lộ trình thật từ D-2, D-10.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Visa E-7-4 là gì?",
        paragraphs: [
          "E-7-4 là visa **lao động kỹ năng** (숙련기능인력) do Bộ Tư pháp Hàn Quốc cấp cho người nước ngoài đã làm việc lâu năm tại Hàn theo diện E-9, E-10 hoặc H-2. Đây là **đổi tư cách lưu trú ngay trong nước**, không phải xin visa mới từ Việt Nam. Mỗi lần được ở tối đa 2 năm và gia hạn tiếp nếu vẫn đủ điều kiện.",
          "Khác biệt lớn nhất so với E-9 là không có mức trần tổng thời gian lưu trú, được bảo lãnh vợ/chồng và con sang sống cùng, và có đường dài hạn lên F-2 rồi F-5. Đổi lại, bạn phải chứng minh thu nhập, tiếng Hàn và uy tín với đúng công ty đang làm."
        ]
      },
      {
        heading: "Ai được đổi sang E-7-4?",
        paragraphs: [
          "Có **bốn điều kiện bắt buộc**, thiếu một cái là hồ sơ không được nhận, dù điểm cao đến đâu. Thời gian chỉ tính visa E-9, E-10 và H-2.",
          "Ngành được cấp phép gồm 6 nhóm: sản xuất chế tạo, công nghiệp nền tảng (뿌리산업), xây dựng, nông-lâm-chăn nuôi, đóng tàu, và ngư nghiệp - tàu ven biển. Ngoài 6 nhóm này, kể cả đủ 4 năm cũng không nộp được."
        ],
        table: {
          head: [
            "Điều kiện",
            "Yêu cầu"
          ],
          rows: [
            [
              "Thời gian ở Hàn",
              "4 năm trở lên trong 10 năm gần nhất, với visa E-9, E-10 hoặc H-2"
            ],
            [
              "Hợp đồng lao động",
              "Làm tiếp 2 năm tại nơi đang làm, lương năm từ 26 triệu won"
            ],
            [
              "Giới thiệu của công ty",
              "Công ty đã làm từ 1 năm trở lên đứng ra giới thiệu, bắt buộc"
            ],
            [
              "Điểm",
              "Từ 200/300 điểm, thu nhập và tiếng Hàn mỗi mục tối thiểu 50 điểm"
            ]
          ]
        }
      },
      {
        heading: "Cách tính điểm E-7-4: 300 điểm, lấy từ 200",
        paragraphs: [
          "Điểm gồm điểm cơ bản (thu nhập, tiếng Hàn, tuổi), điểm cộng (giới thiệu, thâm niên, chứng chỉ nghề, bằng đại học Hàn, bằng lái) và điểm trừ (án phạt, nợ thuế, vi phạm luật xuất nhập cảnh). Tổng 300 điểm, ngưỡng đỗ 200.",
          "Cái bẫy là hai mục thu nhập và tiếng Hàn phải đạt **tối thiểu 50 điểm mỗi mục**. Không có chuyện bù bằng điểm cộng: người thu nhập thấp vẫn trượt dù tổng trên 200."
        ],
        table: {
          head: [
            "Mục",
            "Cách tính",
            "Điểm"
          ],
          rows: [
            [
              "Thu nhập năm",
              "Bình quân 2 năm gần nhất, từ 25 triệu won",
              "50 - 120"
            ],
            [
              "Tiếng Hàn",
              "TOPIK 2 = 50, TOPIK 3 = 80, TOPIK 4 trở lên = 120",
              "50 - 120"
            ],
            [
              "Tuổi",
              "27-33 tuổi được cao nhất, 34-40 tuổi thấp hơn",
              "40 - 60"
            ],
            [
              "Công ty giới thiệu",
              "Bắt buộc, đồng thời là điểm cộng lớn nhất",
              "50"
            ],
            [
              "Thâm niên 3 năm tại nơi đang làm",
              "Tính từ ngày vào làm hiện tại",
              "20"
            ],
            [
              "Chứng chỉ nghề, bằng Hàn, bằng lái",
              "Cộng dồn nhiều mục",
              "10 - 20"
            ],
            [
              "Điểm trừ",
              "Phạt tiền, nợ thuế, vi phạm xuất nhập cảnh",
              "tối đa -50"
            ]
          ]
        }
      },
      {
        heading: "Nộp hồ sơ khi nào, ở đâu?",
        paragraphs: [
          "Năm 2026 Hàn Quốc cấp **33.000 suất** E-7-4, nộp từ 1/3 đến 31/12 qua 하이코리아 (hikorea.go.kr), chia theo số cuối năm sinh: thứ Hai nhận số 1 và 6, thứ Ba số 2 và 7, đến thứ Sáu là số 5 và 0. Hết suất là đóng cửa giữa năm, nên nộp sớm.",
          "Hồ sơ chủ yếu là giấy tờ chứng minh, không phải bài viết: đơn xin đổi tư cách lưu trú, hộ chiếu và thẻ cư trú, giấy xác nhận thu nhập 2 năm do cơ quan thuế cấp, chứng chỉ tiếng Hàn, hợp đồng lao động 2 năm, giấy giới thiệu của công ty, giấy phép kinh doanh và danh sách đóng bảo hiểm của công ty."
        ]
      },
      {
        heading: "Từ D-2 hoặc D-10 có đi thẳng E-7-4 được không?",
        paragraphs: [
          "Không. **E-7-4 chỉ dành cho người đã ở Hàn với E-9, E-10 hoặc H-2**, nên du học sinh D-2 và người đang tìm việc D-10 không thuộc diện này. Đây là hiểu nhầm phổ biến nhất khi đọc các bài tóm tắt về visa kỹ năng.",
          "Đường của du học sinh là D-2, sau khi tốt nghiệp đổi sang D-10 để tìm việc, rồi xin E-7-1 hoặc E-7-2 khi có hợp đồng đúng ngành. D-10-1 chấm theo bảng 190 điểm, cần tối thiểu 60 điểm và 20 điểm ở mục cơ bản; từ tháng 10/2025 thời gian tối đa của D-10 là 3 năm.",
          "E-9 đi 4 năm rồi lên E-7-4 là một đường; học đại học Hàn, đi D-10 rồi sang E-7-1 là đường khác."
        ]
      }
    ],
    faq: [
      {
        q: "Làm E-9 đủ 4 năm có chắc được E-7-4 không?",
        a: "Không chắc. Bốn năm chỉ là điều kiện đầu tiên. Bạn còn cần hợp đồng 2 năm với lương từ 26 triệu won, giấy giới thiệu của công ty đang làm, tổng 200 điểm và không vướng nợ thuế hay án phạt. Suất mỗi năm có hạn, năm 2026 là 33.000 suất, nên nộp sớm vẫn hơn."
      },
      {
        q: "Chưa có TOPIK thì có nộp được không?",
        a: "Có đường tạm đến 31/12/2026: nếu đủ các mục khác và tổng từ 150 điểm, bạn được hoãn yêu cầu tiếng Hàn tới lần gia hạn đầu tiên. Nhưng trong 2 năm đó phải đạt TOPIK 2 hoặc hoàn thành cấp 2 chương trình hội nhập xã hội, nếu không thời gian lưu trú bị rút còn 6 tháng và có thể bị huỷ."
      },
      {
        q: "E-7-4 có bảo lãnh được gia đình sang không?",
        a: "Được. Vợ/chồng và con dưới 18 tuổi xin visa đi kèm theo diện F-3, được ở cùng thời hạn với bạn. Điều kiện là bạn đã đáp ứng yêu cầu tiếng Hàn; người đang được hoãn tiếng Hàn thì chưa được mời gia đình, phải chờ đến khi có TOPIK 2 trở lên."
      }
    ],
    sources: [
      {
        title: "숙련기능인력(E-7-4) 취업비자 제도 개편 보도자료 - 법무부",
        url: "https://www.immigration.go.kr/bbs/immigration/214/495389/download.do"
      },
      {
        title: "E-7-4 점수표 và điều kiện - VISAS KOREA",
        url: "https://www.visaskorea.com/e-7-4-%EC%A0%90%EC%88%98%ED%91%9C"
      },
      {
        title: "하이코리아 전자민원 - 법무부 출입국",
        url: "https://www.hikorea.go.kr"
      },
      {
        title: "D-10 구직비자 가이드 2026 - Jobploy",
        url: "https://www.jobploy.kr/ko/content/d10-job-seeker-visa-guide-2026"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "viet-cv-tieng-han",
    category: "doi-song",
    title: "Viết CV tiếng Hàn: bố cục chuẩn, từ vựng và lỗi bị loại",
    description: "Hồ sơ xin việc ở Hàn cần hai tài liệu: 이력서 và 자기소개서. Bố cục từng mục, 4 câu hỏi tự luận, từ vựng nên có và 5 lỗi khiến hồ sơ bị loại ngay vòng đầu.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "CV tiếng Hàn khác CV tiếng Anh ở đâu?",
        paragraphs: [
          "Hồ sơ xin việc ở Hàn gồm hai tài liệu riêng: **이력서** là sơ yếu lý lịch dạng bảng, chỉ nêu sự thật; **자기소개서** là bài luận trả lời 4 mục cố định. Gửi một CV kiểu phương Tây hoặc chỉ gửi một trong hai thường bị loại ngay vòng hồ sơ, trước khi có ai đọc kỹ kinh nghiệm của bạn.",
          "Doanh nghiệp lớn dùng cổng 입사지원서 riêng, gộp hai phần vào một form. Doanh nghiệp vừa và nhỏ thường yêu cầu nộp hai file theo mẫu của 사람인 hoặc 잡코리아."
        ]
      },
      {
        heading: "Bố cục một CV tiếng Hàn gồm những mục nào?",
        paragraphs: [
          "이력서 đi theo thứ tự cố định dưới đây, mục mới nhất xếp trước. Mục tiêu của nó là để người tuyển dụng lướt 10 giây và thấy bạn đủ điều kiện, không phải để kể chuyện."
        ],
        table: {
          head: [
            "Mục",
            "Ghi gì",
            "Lưu ý"
          ],
          rows: [
            [
              "인적사항",
              "Tên, ngày sinh, quốc tịch, loại visa, địa chỉ, điện thoại",
              "Ghi rõ loại visa và ngày hết hạn"
            ],
            [
              "학력사항",
              "Trường, ngành, thời gian, điểm trung bình nếu tốt",
              "Xếp bằng cao nhất lên đầu"
            ],
            [
              "경력사항",
              "Công ty, vị trí, việc phụ trách, kết quả",
              "Động từ + con số, không kể lể"
            ],
            [
              "자격사항",
              "Chứng chỉ nghề, bằng lái, chứng chỉ ngoại ngữ",
              "Ghi ngày cấp"
            ],
            [
              "어학사항",
              "TOPIK, TOEIC, điểm và ngày thi",
              "Chỉ ghi điểm còn hiệu lực"
            ],
            [
              "기타",
              "Mục 병역사항 (nghĩa vụ quân sự)",
              "Người nước ngoài ghi 해당 없음"
            ]
          ]
        }
      },
      {
        heading: "자기소개서: 4 mục doanh nghiệp Hàn luôn hỏi",
        paragraphs: [
          "Đây là bài luận, không phải cover letter, và phải viết bằng **văn phong 격식체** (-습니다/합니다). Mỗi mục có giới hạn chữ riêng; viết thiếu hoặc vượt quá đều bị trừ.",
          "Mỗi mục 500 đến 1.000 chữ; họ chấm cả nội dung cụ thể và khả năng viết tiếng Hàn công sở."
        ],
        items: [
          "- 성장과정: nêu một giá trị và một câu chuyện đã hình thành nó, đừng kể tiểu sử gia đình.",
          "- 성격의 장단점: một điểm mạnh gắn với mô tả công việc, một điểm yếu thật kèm cách bạn sửa.",
          "- **지원동기**: dẫn một sản phẩm, một tin tức cụ thể của công ty; câu khen chung chung bị loại ngay.",
          "- **입사 후 포부**: năm đầu học gì, năm thứ hai và ba nhận thêm việc gì, gắn với đầu việc trong JD."
        ]
      },
      {
        heading: "Từ vựng và mẫu câu nên có trong hồ sơ",
        paragraphs: [
          "Dùng đúng thuật ngữ tuyển dụng quan trọng hơn dùng câu hoa mỹ. Người đọc hồ sơ của bạn là nhân sự, không phải giáo viên tiếng Hàn."
        ],
        items: [
          "- 이력서 / 자기소개서 / 입사지원서: sơ yếu lý lịch / bài giới thiệu bản thân / hồ sơ ứng tuyển.",
          "- 경력 (kinh nghiệm), 신입 (mới ra trường), 경력직 (đã có kinh nghiệm), 담당 업무 (việc phụ trách).",
          "- 성과 (kết quả đạt được), 협업 (phối hợp), 개선 (cải thiện), 자동화 (tự động hoá).",
          "- Mở đầu 지원동기: \"귀사의 ○○ 사업을 보고 지원했습니다\" (em ứng tuyển sau khi xem mảng ○○ của công ty).",
          "- Mở đầu 입사 후 포부: \"입사 후 1년은 ○○를 익히고, 2년차에는 ○○를 맡겠습니다\"."
        ]
      },
      {
        heading: "Những lỗi khiến hồ sơ bị bỏ qua",
        paragraphs: [
          "Phần lớn hồ sơ bị loại vì lỗi hình thức dưới đây, không phải vì thiếu kinh nghiệm."
        ],
        items: [
          "- Dịch CV tiếng Anh sang tiếng Hàn bằng máy: đúng ngữ pháp nhưng sai văn phong tuyển dụng.",
          "- Không ghi loại visa và thời hạn: nhà tuyển dụng không biết bạn có được phép làm việc hay không.",
          "- Khen công ty bằng câu ai cũng viết được, không có chi tiết nào chứng tỏ bạn đã tìm hiểu.",
          "- Nhồi thành tích vào 이력서: mục này để lọc nhanh, không phải nơi kể chuyện.",
          "- Đặt tên file tuỳ tiện; hãy theo mẫu công ty yêu cầu, ví dụ 홍길동_이력서.pdf."
        ]
      }
    ],
    faq: [
      {
        q: "Người nước ngoài có cần dán ảnh trong CV không?",
        a: "Phần lớn doanh nghiệp tư nhân vẫn dán ảnh 3x4 và vẫn có ô ngày sinh, dù luật cấm hỏi thông tin không liên quan công việc với công ty từ 30 nhân viên. Cơ quan công lập thì dùng mẫu blind, không ảnh và không tên trường. Nếu form có ô ảnh thì cứ dán, không bắt buộc thì bỏ cũng không sao."
      },
      {
        q: "TOPIK mấy thì viết được 자기소개서?",
        a: "Viết được từ TOPIK 3, nhưng mức 3 thường sai đuôi câu và lẫn văn nói với văn viết, đúng chỗ bị trừ nặng nhất. Mức an toàn là TOPIK 4. Dù ở mức nào, hãy nhờ một người Hàn đọc lại; lỗi ngữ pháp trong bài tự luận bị coi là lỗi năng lực, không phải lỗi đánh máy."
      },
      {
        q: "Có nên ghi mức lương mong muốn trong CV?",
        a: "Không nên đặt trong 이력서 hay 자기소개서; để dành cho buổi phỏng vấn hoặc bước thương lượng. Nếu form bắt buộc, ghi một khoảng theo mặt bằng ngành và ghi rõ là có thể thương lượng. Ghi con số quá cao so với vị trí sẽ bị loại trước khi phỏng vấn."
      }
    ],
    sources: [
      {
        title: "한국식 이력서 작성법 (2026) - Seoulstart",
        url: "https://seoulstart.com/ko/guides/korean-resume"
      },
      {
        title: "자기소개서 작성법 - Seoulstart",
        url: "https://seoulstart.com/ko/guides/korean-jasoseomun-guide"
      },
      {
        title: "외국인 한국 이력서 작성법 - SharedHomies",
        url: "https://sharedhomies.com/ko/%EB%B8%94%EB%A1%9C%EA%B7%B8/korean-resume-cv-guide-foreigners"
      },
      {
        title: "잡코리아 채용 정보",
        url: "https://www.jobkorea.co.kr"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "phong-van-xin-viec-han-quoc",
    category: "doi-song",
    title: "Phỏng vấn xin việc ở Hàn: câu hỏi thường gặp và cách trả lời",
    description: "Phỏng vấn ở doanh nghiệp Hàn gồm mấy vòng, 6 câu hỏi thường gặp, cách trả lời câu hỏi về visa và những lỗi khiến ứng viên nước ngoài bị loại.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Một buổi phỏng vấn ở Hàn diễn ra thế nào?",
        paragraphs: [
          "Doanh nghiệp Hàn thường tuyển qua **hai vòng phỏng vấn**: vòng 1 với quản lý trực tiếp, kiểm tra kỹ năng và kinh nghiệm; vòng 2 với lãnh đạo hoặc nhân sự cấp cao, xem thái độ và độ hợp văn hoá. Toàn bộ thường bằng **tiếng Hàn**, kể cả khi công việc dùng tiếng Anh.",
          "Buổi phỏng vấn luôn mở đầu bằng **1분 자기소개** (giới thiệu bản thân trong 60 giây). Đây là câu duy nhất bạn biết trước chắc chắn, nên hãy tập thành tiếng và bấm giờ, đừng đọc thuộc như máy."
        ]
      },
      {
        heading: "Câu hỏi thường gặp và ý người hỏi muốn nghe",
        paragraphs: [
          "Câu hỏi ở vòng 2 phần lớn lấy từ chính 자기소개서 bạn đã nộp, nên hãy đọc lại bài của mình trước khi vào phòng. Bảng dưới đây là 6 câu xuất hiện nhiều nhất với ứng viên nước ngoài."
        ],
        table: {
          head: [
            "Câu hỏi",
            "Họ muốn biết",
            "Cách trả lời"
          ],
          rows: [
            [
              "1분 자기소개를 해 주세요",
              "Bạn có nói gọn và rõ không",
              "Tên, nền tảng, lý do ứng tuyển, gói trong 60 giây"
            ],
            [
              "지원동기를 말씀해 주세요",
              "Bạn đã tìm hiểu công ty chưa",
              "Nêu một sản phẩm hoặc tin cụ thể, rồi nối với việc bạn sẽ làm"
            ],
            [
              "본인의 장단점은 무엇인가요?",
              "Bạn tự đánh giá có trung thực không",
              "Một điểm mạnh gắn JD, một điểm yếu thật kèm cách khắc phục"
            ],
            [
              "한국에서 얼마나 살았나요?",
              "Mức độ hoà nhập của bạn",
              "Mốc thời gian cụ thể, cách học tiếng, đừng xin lỗi vì tiếng Hàn"
            ],
            [
              "비자는 어떻게 되나요?",
              "Công ty có phải bảo lãnh không",
              "Loại visa, hạn, ai làm giấy tờ, bạn đã chuẩn bị gì"
            ],
            [
              "갈등을 어떻게 해결하셨나요?",
              "Cách bạn làm việc nhóm",
              "Một tình huống thật theo trình tự hoàn cảnh - việc làm - kết quả"
            ]
          ]
        }
      },
      {
        heading: "Trả lời câu hỏi về visa thế nào cho đúng?",
        paragraphs: [
          "Đây là câu quyết định với ứng viên nước ngoài, và là chỗ nhiều người mất điểm vì nói vòng. Nếu bạn có **F-2, F-4 hoặc F-5**, nói rõ ngay: công ty không cần bảo lãnh, được nhận vào làm luôn. Đây là lợi thế, đừng để người phỏng vấn phải hỏi lại.",
          "Nếu bạn đang **D-10 và cần chuyển sang E-7**, nói thẳng công ty phải làm gì, hồ sơ gồm gì, và bạn đã có sẵn bằng tốt nghiệp, TOPIK, hợp đồng. Giấu tình trạng visa chỉ làm mất thời gian cả hai bên, vì bước gửi hồ sơ sẽ lộ ra."
        ]
      },
      {
        heading: "Những lỗi làm mất điểm ngay từ phút đầu",
        paragraphs: [
          "Người phỏng vấn Hàn chấm cả nội dung và cách nói. Bốn lỗi dưới đây bị nhắc nhiều nhất trong các khảo sát doanh nghiệp về ứng viên bị loại."
        ],
        items: [
          "- Trả lời lan man: mỗi câu nên 40 đến 60 giây, hết ý thì dừng.",
          "- Nhìn xuống bàn, nói nhỏ, ậm ừ khi chưa nghĩ ra câu trả lời.",
          "- Nói xấu công ty cũ hoặc đồng nghiệp cũ, dù lý do chính đáng.",
          "- Hỏi về lương và ngày nghỉ ngay trong câu hỏi đầu tiên của bạn.",
          "- Khen công ty bằng câu chung chung mà bất kỳ ai cũng nói được."
        ]
      },
      {
        heading: "Trước buổi phỏng vấn nên chuẩn bị gì?",
        paragraphs: [
          "Chuẩn bị đúng thứ tự sẽ đỡ căng thẳng hơn là học thuộc thêm câu trả lời. Danh sách dưới đây đủ cho một buổi phỏng vấn ở doanh nghiệp vừa và nhỏ; doanh nghiệp lớn có thêm bài kiểm tra năng lực và bài tập nhóm."
        ],
        items: [
          "- Đọc lại 이력서 và 자기소개서 đã nộp, đánh dấu 3 chỗ có thể bị hỏi sâu.",
          "- Chuẩn bị 2 đến 3 con số về kết quả công việc cũ: doanh số, thời gian xử lý, tỷ lệ lỗi.",
          "- Tập 1분 자기소개 thành tiếng 5 lần, bấm giờ, ghi âm lại để nghe tốc độ.",
          "- Mang 외국인등록증, bản in hồ sơ, bút; đến sớm 10 đến 15 phút."
        ]
      }
    ],
    faq: [
      {
        q: "Tiếng Hàn chưa tốt có đi phỏng vấn được không?",
        a: "Được, nếu vị trí dùng tiếng Anh hoặc tiếng Việt và công ty đã biết trình độ của bạn từ hồ sơ. Hãy chuẩn bị phần giới thiệu bản thân và mô tả kinh nghiệm bằng tiếng Hàn thật chắc, phần còn lại có thể đề nghị nói chậm hoặc dùng tiếng Anh. Đừng nói mình giỏi tiếng Hàn rồi im lặng khi bị hỏi tiếp."
      },
      {
        q: "Có nên nhờ phiên dịch đi cùng?",
        a: "Chỉ khi công ty đồng ý trước. Tự dẫn người vào phòng phỏng vấn mà không báo thường bị coi là thiếu chuẩn bị. Với vị trí cần tiếng Hàn, phiên dịch còn làm giảm đánh giá về năng lực ngôn ngữ. Nếu cần, hãy xin công ty bố trí hoặc đề nghị phỏng vấn bằng tiếng Anh ngay từ email hẹn."
      },
      {
        q: "Bao lâu thì có kết quả phỏng vấn?",
        a: "Luật về tuyển dụng công bằng yêu cầu công ty thông báo kết quả không trì hoãn, nhưng không đặt mốc ngày cụ thể. Thực tế doanh nghiệp vừa thường trả lời trong 1 đến 2 tuần, doanh nghiệp lớn lâu hơn. Quá 2 tuần, bạn nên gửi email cảm ơn và hỏi tiến độ một lần, lịch sự và ngắn."
      }
    ],
    sources: [
      {
        title: "한국 회사 면접 준비 가이드 (2026) - Seoulstart",
        url: "https://seoulstart.com/ko/guides/korean-job-interview-guide"
      },
      {
        title: "외국인 구직자를 위한 면접 예상 질문 - KOWORK",
        url: "https://kowork.kr/blog/interview-questions"
      },
      {
        title: "1분 자기소개, 면접관은 뭘 듣고 싶을까 - 잡코리아",
        url: "https://www.jobkorea.co.kr/goodjob/tip/View?News_No=15062"
      },
      {
        title: "채용절차의 공정화에 관한 법률 안내 - 고용노동부",
        url: "https://www.moel.go.kr"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "hoan-thue-cuoi-nam-han-quoc",
    category: "doi-song",
    title: "Hoàn thuế và lương hưu khi về nước: thủ tục và thời hạn",
    description: "Về nước được lấy lại ba khoản: thuế thu nhập, lương hưu quốc gia và bảo hiểm mãn hạn xuất cảnh. Thủ tục, giấy tờ và hạn 5 năm cần nhớ trước khi bay.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Về nước thì được lấy lại những khoản nào?",
        paragraphs: [
          "Người lao động nước ngoài rời Hàn có thể lấy lại **ba khoản riêng biệt**: thuế thu nhập đã đóng thừa, tiền **bảo hiểm hưu trí quốc gia** (국민연금) trích từ lương hằng tháng, và bảo hiểm mãn hạn xuất cảnh (출국만기보험) mà công ty đóng thay cho trợ cấp thôi việc. Ba khoản do ba nơi chi, không gộp thành một.",
          "Nhiều người chỉ biết khoản thứ ba vì nó trả gần ngày bay; hai khoản còn lại lớn hơn và dễ mất nhất."
        ]
      },
      {
        heading: "Hoàn thuế thu nhập: làm ở đâu, hạn bao lâu?",
        paragraphs: [
          "Nếu công ty đã làm **연말정산** (quyết toán thuế cuối năm) vào tháng 2 thì phần lớn tiền thuế đã được xử lý. Nếu bạn nghỉ giữa năm, làm hai nơi trong một năm, hoặc thiếu giấy tờ giảm trừ, bạn phải tự khai; kỳ khai 종합소득세 là tháng 5 năm sau, và khai bổ sung (경정청구) được trong 5 năm.",
          "Cổng 홈택스 chỉ có tiếng Hàn, nên chuẩn bị trước: 원천징수영수증 do công ty cấp, 외국인등록증, và một tài khoản ngân hàng Hàn vì tiền hoàn trả về tài khoản Hàn. Nếu không đọc được tiếng Hàn, gọi 1588-0560, đường dây tư vấn tiếng Anh của cơ quan thuế."
        ]
      },
      {
        heading: "Lương hưu 국민연금: ai được lấy lại?",
        paragraphs: [
          "Không phải ai rời Hàn cũng được hoàn khoản này. Có ba đường, và đường dễ nhất dành cho người đi diện E-9 hoặc H-2.",
          "Số tiền hoàn là phần bạn đã đóng cộng lãi, không phải toàn bộ 9% mà công ty và bạn cùng đóng. Muốn biết chính xác mình có bao nhiêu, gọi **1355** hoặc đến chi nhánh gần nhất, đọc số thẻ cư trú."
        ],
        table: {
          head: [
            "Trường hợp",
            "Điều kiện",
            "Ghi chú"
          ],
          rows: [
            [
              "Đi làm diện E-9, H-2",
              "Không xét quốc tịch",
              "Được hoàn khi xuất cảnh"
            ],
            [
              "Nước có hiệp định an sinh với Hàn",
              "Theo nội dung hiệp định",
              "Hỏi 1355 theo quốc tịch"
            ],
            [
              "Nước áp dụng nguyên tắc đối ứng",
              "Nước đó cũng hoàn cho người Hàn",
              "Điều kiện thời gian khác nhau"
            ],
            [
              "Các trường hợp khác",
              "Thường không được hoàn",
              "Có thể cộng gộp thời gian đóng ở quê nhà"
            ]
          ]
        }
      },
      {
        heading: "Thời hạn và thủ tục: cần làm gì trước ngày bay?",
        paragraphs: [
          "Nộp được từ 1 tháng trước ngày xuất cảnh, và phải có vé máy bay đã xuất trình ngày đi. Công ty cũng phải báo giảm (자격상실) với cơ quan hưu trí thì hồ sơ mới chạy; đừng chỉ nghe công ty nói mà hãy gọi 1355 kiểm tra lại.",
          "Có ba cách nhận: chuyển vào tài khoản Hàn, chuyển về tài khoản Việt Nam, hoặc nhận ngoại tệ tại sân bay Incheon trong ngày bay; bay từ sân bay khác thì phải chuyển khoản."
        ],
        items: [
          "- Giấy tờ cơ bản: đơn yêu cầu hoàn, hộ chiếu hoặc thẻ cư trú, vé máy bay, số tài khoản nhận tiền.",
          "- Nộp tại chi nhánh 국민연금 nào cũng được.",
          "- Nếu chọn nhận tại sân bay, giữ lại giấy tiếp nhận để đổi thành lệnh chi trả.",
          "- **Đừng đóng tài khoản Hàn** trước khi tiền về; tiền chỉ được chuyển sau khi xác nhận bạn đã xuất cảnh."
        ]
      },
      {
        heading: "Về Việt Nam rồi mới làm có được không?",
        paragraphs: [
          "Được, nhưng chậm và phụ thuộc giấy tờ. Lương hưu: gửi hồ sơ qua bưu điện tới 국민연금. Thuế: khai bổ sung qua 홈택스 nếu còn chứng thư số, hoặc nộp bản giấy.",
          "Hạn cuối đáng nhớ là **5 năm** kể từ ngày phát sinh quyền, tính theo ngày xuất cảnh. Quá 5 năm thì mất quyền, không xin gia hạn được. Vì vậy hãy xử lý trong vòng vài tháng sau khi về, đừng để đến lúc cần tiền mới nhớ."
        ]
      }
    ],
    faq: [
      {
        q: "Bao lâu thì nhận được tiền hoàn lương hưu?",
        a: "Tiền chỉ được chuyển sau khi cơ quan hưu trí xác nhận bạn đã xuất cảnh, nên thường vài ngày đến vài tuần sau ngày bay, tuỳ cách nhận. Nhận tại sân bay thì trong ngày. Chuyển về tài khoản Việt Nam lâu nhất vì qua ngân hàng trung gian và có thể bị trừ phí chuyển tiền."
      },
      {
        q: "Làm sao biết mình đã đóng lương hưu bao nhiêu?",
        a: "Xem phiếu lương hằng tháng xem có dòng 국민연금 không, rồi gọi 1355 hoặc đến chi nhánh 국민연금, đọc tên, ngày sinh và số thẻ cư trú để được in lịch sử đóng. Nếu số tháng đóng ít hơn số tháng bạn đã làm, có thể công ty báo thiếu; hỏi luôn khi còn ở Hàn sẽ dễ sửa hơn."
      },
      {
        q: "Nghỉ việc rồi về nước ngay, có mất khoản nào không?",
        a: "Không mất nếu bạn làm đủ thủ tục, nhưng dễ bị chậm. Thiếu giấy xác nhận xuất cảnh thì hồ sơ lương hưu bị treo; không có 원천징수영수증 thì không khai thuế được. Hãy xin công ty cấp giấy tờ trước ngày bay và giữ một tài khoản Hàn còn hoạt động."
      }
    ],
    sources: [
      {
        title: "국민연금 반환일시금 안내 - 국민연금공단",
        url: "https://www.npsonair.kr/dictionary/detail.html?strIdx=2697"
      },
      {
        title: "국민연금공단 공식 홈페이지",
        url: "https://www.nps.or.kr"
      },
      {
        title: "국민연금 반환일시금 - 외국인 근로자 체크리스트 (2026)",
        url: "https://lacha.co.kr/korea-guide/ko/nps-lump-sum-refund-foreigner"
      },
      {
        title: "홈택스 - 국세청",
        url: "https://www.hometax.go.kr"
      },
      {
        title: "5월 종합소득세와 홈택스 안내 (2026)",
        url: "https://lacha.co.kr/korea-guide/ko/hometax-english-foreigner-tax-filing"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "cuoc-song-o-han-quoc-chi-phi",
    category: "doi-song",
    title: "Chi phí sống ở Hàn 2026: nhà, ăn, đi lại, điện thoại",
    description: "Số liệu 2026 về chi phí sống ở Hàn: tiền thuê phòng ở Seoul, chi tiêu hộ một người, lương tối thiểu, và cách chia ngân sách theo từng tháng.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Sống ở Hàn một tháng tốn bao nhiêu?",
        paragraphs: [
          "Theo khảo sát hộ gia đình, **hộ một người ở Hàn chi khoảng 1,69 triệu won/tháng** (20,26 triệu won/năm), trong khi bình quân mọi hộ là 3,1 triệu won/tháng. Ở Seoul, riêng tiền thuê phòng đã khoảng **71 vạn won**, nên sinh viên thường cần 1,2 đến 2 triệu won mỗi tháng.",
          "Đây là mức tham khảo: cùng một thành phố, người ở ký túc xá và người thuê căn hộ riêng chênh nhau cả triệu won. Hãy đọc bảng dưới đây như khung để tự tính, rồi thay bằng giá thật của khu bạn sẽ ở."
        ]
      },
      {
        heading: "Nhà ở: khoản chiếm nhiều nhất",
        paragraphs: [
          "Khảo sát tháng 3/2026 của 다방, dựa trên giá giao dịch thật của Bộ Đất đai, cho thấy **phòng một người (원룸) ở Seoul có giá thuê bình quân 710.000 won/tháng với tiền đặt cọc 10 triệu won**, tăng 4 vạn won so với tháng trước. Quận Gangnam cao nhất, gấp khoảng 1,4 lần mức bình quân.",
          "Tiền đặt cọc là phần dễ bị bỏ qua khi lập ngân sách. Kiểu **전세** (đặt cọc lớn, không trả tiền thuê hằng tháng) có mức bình quân 213,86 triệu won cho cùng loại phòng, gần như không khả thi với người mới sang nếu không vay. Ngoài tiền thuê còn 관리비, phí quản lý toà nhà, thường tính riêng theo mức tiêu thụ điện nước."
        ]
      },
      {
        heading: "Ăn uống, đi lại, điện thoại: phần dễ cắt nhất",
        paragraphs: [
          "Ba khoản này không lớn nhưng quyết định bạn còn dư hay không. Ăn ngoài ở Hàn đắt hơn nấu ăn tại nhà nhiều lần, nên sinh viên ở ký túc xá hoặc phòng có bếp thường tiết kiệm hơn rõ rệt so với người ăn cơm tiệm mỗi bữa.",
          "Đi lại bằng tàu điện và xe buýt với thẻ T-money rẻ hơn taxi rất nhiều; nhiều trường có tuyến xe đưa đón. Về điện thoại, gói của ba nhà mạng lớn đắt, còn **gói 알뜰폰 (MVNO)** chỉ khoảng một nửa, đổi sau khi đã có thẻ cư trú và tài khoản ngân hàng."
        ]
      },
      {
        heading: "Bảng chi phí tham khảo 2026",
        paragraphs: [
          "Các con số dưới đây đều lấy từ nguồn công bố trong năm 2026, làm tròn. Chúng là mức bình quân toàn quốc hoặc toàn Seoul, không phải giá bạn sẽ gặp ở khu cụ thể."
        ],
        table: {
          head: [
            "Khoản",
            "Mức tham khảo",
            "Nguồn"
          ],
          rows: [
            [
              "Lương tối thiểu",
              "10.320 won/giờ, 2.156.880 won/tháng",
              "Bộ Việc làm"
            ],
            [
              "Thuê 원룸 ở Seoul",
              "710.000 won/tháng, đặt cọc 10 triệu won",
              "다방 3/2026"
            ],
            [
              "전세 원룸 ở Seoul",
              "Bình quân 213,86 triệu won",
              "다방 3/2026"
            ],
            [
              "Chi tiêu hộ một người",
              "Khoảng 1,69 triệu won/tháng",
              "Khảo sát hộ gia đình"
            ],
            [
              "Chi tiêu bình quân mọi hộ",
              "3,1 triệu won/tháng",
              "Quý 1/2026"
            ],
            [
              "Bảo hiểm bốn loại",
              "Khoảng 9% lương, chia đôi với công ty",
              "국민연금"
            ]
          ]
        }
      },
      {
        heading: "Sinh viên và người đi làm khác nhau thế nào?",
        paragraphs: [
          "Sinh viên thường ở ký túc xá hoặc phòng trọ nhỏ, ăn căn tin trường, đi bộ hoặc xe buýt, nên tổng chi thấp hơn con số bình quân ở trên. Người đi làm phải cộng thêm **bảo hiểm bốn loại** (khoảng 9% lương, chia đôi với công ty), tiền đặt cọc lớn hơn và tiền đi lại hằng ngày.",
          "Cách lập ngân sách thực tế: lấy lương tối thiểu tháng 2.156.880 won làm mốc thấp nhất, trừ tiền nhà và 관리비 trước, phần còn lại chia cho ăn, đi lại, điện thoại. Nếu bạn đi làm thêm theo diện D-2 hoặc D-10, hãy nhớ giới hạn giờ làm theo quy định của visa, đừng tính thu nhập vượt hạn mức vào kế hoạch."
        ]
      }
    ],
    faq: [
      {
        q: "1,5 triệu won/tháng có đủ sống ở Seoul không?",
        a: "Đủ nếu bạn ở ký túc xá hoặc phòng trọ giá rẻ và tự nấu ăn. Không đủ nếu thuê 원룸 với giá bình quân 710.000 won, vì chỉ riêng nhà và 관리비 đã gần nửa ngân sách. Con số 1,5 triệu won chỉ hợp lý khi tiền nhà đã nằm ngoài khoản đó, ví dụ ở ký túc xá trường."
      },
      {
        q: "Có nên thuê nhà trước khi sang Hàn không?",
        a: "Không nên với người sang lần đầu. Bạn chưa xem được phòng, chưa biết tuyến xe, và chuyển tiền đặt cọc trước dễ bị lừa. Hãy ở ký túc xá hoặc phòng thuê theo tuần trong tháng đầu, rồi tìm nhà sau khi đã đến và có thẻ cư trú, tài khoản ngân hàng."
      },
      {
        q: "Tiền đặt cọc có lấy lại được không?",
        a: "Được, nếu hợp đồng còn hạn và phòng không hư hỏng ngoài mức hao mòn bình thường. Giữ hợp đồng, ảnh chụp tình trạng phòng ngày nhận, và biên lai chuyển tiền. Chủ nhà thường trả trong vài tuần sau khi bạn dọn đi, nên đừng đặt cọc nhiều hơn mức bạn có thể chờ."
      }
    ],
    sources: [
      {
        title: "2026년 적용 최저임금 시간급 10,320원 - 고용노동부",
        url: "https://moel.go.kr/news/enews/report/enewsView.do?bbs_id=12&news_seq=18144&pa="
      },
      {
        title: "서울 원룸 월세 71만원 - 매일경제",
        url: "https://www.mk.co.kr/news/realestate/12025023"
      },
      {
        title: "2026년 1분기 가계동향조사 - 데일리안",
        url: "https://v.daum.net/v/20260528120145042?f=p"
      },
      {
        title: "1인 가구 연 소득과 지출 - 뉴스1",
        url: "https://www.news1.kr/economy/trend/6002484"
      },
      {
        title: "국민연금공단 - 보험료율 안내",
        url: "https://www.nps.or.kr"
      }
    ],
    cta: {
      href: "/topik",
      label: "Xem lộ trình TOPIK"
    }
  },
  {
    slug: "gks-dai-hoc-han-quoc",
    category: "du-hoc",
    title: "Học bổng GKS bậc đại học 2027: điều kiện, hồ sơ, hạn nộp và trợ cấp",
    description: "GKS đại học 2027 có 286 suất, nộp online đến 18h ngày 30/9/2026, kết quả cuối cùng 7/1/2027. Xem kỹ điều kiện tuổi, GPA, bộ hồ sơ và mức trợ cấp thực tế.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "GKS bậc đại học 2027 có bao nhiêu suất và nộp khi nào?",
        paragraphs: [
          "Kỳ 2027 có **286 suất**: 156 suất theo đường đại sứ quán, 100 suất UIC và 30 suất cao đẳng theo đường đại học. Cổng nộp trực tuyến mở từ **15/9 đến 18h ngày 30/9/2026** theo giờ Hàn Quốc, kết quả cuối dự kiến **7/1/2027**. Đây là học bổng toàn phần của Chính phủ Hàn Quốc."
        ]
      },
      {
        heading: "Điều kiện dự tuyển gồm những gì?",
        paragraphs: [
          "Bạn phải **dưới 25 tuổi**, tức sinh sau ngày 1/3/2002, giữ quốc tịch nước ngoài và chưa từng tốt nghiệp trung học phổ thông hoặc cao đẳng tại Hàn Quốc. Người mang hai quốc tịch trong đó có Hàn, hoặc cha mẹ từng có quốc tịch Hàn mà chưa từ bỏ, đều không đủ điều kiện.",
          "Học lực cần đạt một trong ba mốc: điểm trung bình **80/100**, nằm trong **top 20%** của lớp, hoặc CGPA tối thiểu **2,64/4,0** (tương đương 2,80/4,3 hay 2,91/4,5). Bảng điểm không ghi CGPA thì phải nộp bản quy đổi do trường cũ xác nhận, không được tự làm.",
          "Người đã có bằng đại học cũng không được nộp. Ngoài ra, bạn không được từng nhận học bổng bậc học của Chính phủ Hàn, và không thuộc nhóm từng trúng GKS rồi bỏ trước khi nhập học trong **3 năm** gần nhất."
        ]
      },
      {
        heading: "Hồ sơ cần chuẩn bị những giấy tờ nào?",
        paragraphs: [
          "Bộ hồ sơ gồm 7 biểu mẫu (Form 1–7), thư giới thiệu, bằng tốt nghiệp THPT và học bạ có **apostille hoặc xác nhận lãnh sự**, hộ chiếu, giấy chứng nhận quan hệ gia đình và chứng chỉ TOPIK hoặc IELTS.",
          "Bài luận gồm personal statement và study plan, viết trực tiếp trên hệ thống với giới hạn **3.000 ký tự tiếng Hàn hoặc 5.000 ký tự tiếng Anh**. Phần giải thưởng và hoạt động chỉ nhận tối đa **5 tài liệu**, nên chọn cái liên quan trực tiếp đến ngành bạn xin học.",
          "Thiếu apostille hoặc nộp bản dịch không công chứng là lỗi bị loại phổ biến nhất ở vòng sơ loại. Giấy tờ phải nộp đúng bản gốc khi qua vòng 1, không phải bản scan."
        ]
      },
      {
        heading: "Trợ cấp của GKS-U 2027 gồm những khoản nào?",
        paragraphs: [
          "Học phí do NIIED trả **tối đa 5 triệu KRW/năm**; phần vượt và phí nhập học do trường đài thọ. Năm học tiếng Hàn được cấp **5,2 triệu KRW/năm**, vé máy bay hạng phổ thông một lượt đến Hàn.",
          "Sinh hoạt phí là khoản gộp: **13,56 triệu KRW/năm** trong năm học tiếng và **14,4 triệu KRW/năm** khi vào chuyên ngành. Trong đó đã gồm tiền ở, bảo hiểm y tế, lệ phí thi TOPIK, trợ cấp tiếng Hàn và trợ cấp tốt nghiệp, nên bạn phải tự cân đối tiền nhà.",
          "Học bổng kéo dài **5–7 năm**, gồm 1 năm tiếng và 4–6 năm đại học. Ai có TOPIK 5–6 được miễn hẳn năm tiếng và nhận trợ cấp tiếng Hàn ngay từ đầu."
        ]
      },
      {
        heading: "Hai đường nộp khác nhau thế nào?",
        paragraphs: [
          "Đường đại sứ quán nộp online và chọn tối đa **3 trường**, bắt buộc ít nhất một trường Type B (trường khu vực). Đường đại học do từng trường tự tuyển, bạn chỉ chọn **1 trường, 1 ngành**, và được nộp lại nếu trượt vòng 1 đại sứ quán.",
          "Đường đại học có 100 suất UIC cho ngành khoa học – kỹ thuật gắn doanh nghiệp và 30 suất cao đẳng. Đường đại sứ quán chia theo chỉ tiêu quốc gia: Việt Nam có **1 suất general và 1 suất R-GKS** trong kỳ 2027.",
          "Chọn cả 3 trường đều top đầu là cách tự loại mình, vì vòng 3 do chính các trường xét và trượt cả 3 là hết cơ hội trong kỳ đó."
        ]
      },
      {
        heading: "Những lỗi khiến hồ sơ GKS bị loại",
        paragraphs: [
          "Phần lớn hồ sơ trượt không phải vì học lực mà vì lỗi thủ tục. Kiểm tra danh sách dưới đây trước khi bấm nộp."
        ],
        items: [
          "Nộp sau 18h ngày 30/9/2026 giờ Hàn Quốc: hệ thống đóng và không gia hạn.",
          "Chọn trường hoặc ngành không có trong file University Information của kỳ 2027.",
          "Không gửi bản gốc cho đại sứ quán sau khi qua vòng 1.",
          "Bỏ học trong 3 tháng đầu sau khi nhập học: phải hoàn lại toàn bộ tiền đã nhận, gồm vé máy bay và sinh hoạt phí.",
          "Xin đổi ngành sau khi trúng tuyển: đề án không cho phép."
        ]
      }
    ],
    faq: [
      {
        q: "Không có TOPIK hay IELTS thì có nộp được GKS-U không?",
        a: "Được, hai chứng chỉ này không bắt buộc. Nhưng điểm ngoại ngữ được tính ở vòng xét năng lực: TOPIK 5 trở lên đạt 100% điểm ngôn ngữ, TOPIK 3 khoảng 80%, IELTS 6.0 khoảng 70%. Không có điểm nào thì bạn mất phần lớn điểm của mục này."
      },
      {
        q: "Trượt vòng 1 đại sứ quán có còn cơ hội?",
        a: "Có. Đường đại học nhận hồ sơ đến tháng 11/2026 theo lịch riêng của từng trường, và đề án cho phép người trượt vòng 1 đại sứ quán nộp lại. Cần kiểm tra hạn của trường trước khi kết quả vòng 1 được công bố."
      },
      {
        q: "GKS-U có bắt buộc học 1 năm tiếng Hàn?",
        a: "Không, nếu bạn đã có TOPIK 5 hoặc 6 khi nộp. Trường hợp đạt TOPIK 5–6 trong 6 tháng đầu của năm tiếng thì được miễn 6 tháng còn lại và vào chuyên ngành từ học kỳ tháng 9/2027."
      }
    ],
    sources: [
      {
        title: "Study in Korea – 2027 GKS Undergraduate Application Guidelines (NIIED)",
        url: "https://www.studyinkorea.go.kr/en/plan/gksNoticeRead.do?bbsId=BBSMSTR_000000000461&nttId=4522"
      },
      {
        title: "Study in Korea – 2027 GKS-U University Track notice",
        url: "https://www.studyinkorea.go.kr/en/plan/gksNoticeRead.do?bbsId=BBSMSTR_000000000461&nttId=4527"
      },
      {
        title: "Study in Korea – GKS online application user guide",
        url: "https://www.studyinkorea.go.kr/public/v3/download/gks_undergraduate_user_guide.pdf"
      }
    ]
  },
  {
    slug: "gks-thac-si-tien-si-han-quoc",
    category: "du-hoc",
    title: "GKS thạc sĩ và tiến sĩ: điều kiện, quy trình 3 vòng và mức trợ cấp",
    description: "GKS-G 2026 tuyển 2.000 suất, thạc sĩ học 3 năm, tiến sĩ 4 năm, sinh hoạt phí 16,56 triệu KRW/năm. Xem điều kiện tuổi, GPA, lịch nộp và cách chọn đường.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "GKS thạc sĩ – tiến sĩ là gì và có bao nhiêu suất?",
        paragraphs: [
          "GKS-G là học bổng toàn phần của Chính phủ Hàn cho bậc thạc sĩ và tiến sĩ. Kỳ 2026 tuyển **2.000 suất**, gồm 800 qua đại sứ quán và 1.200 qua trường. Thạc sĩ học **3 năm** (1 năm tiếng + 2 năm chuyên ngành), tiến sĩ **4 năm** (1 + 3). Đề án 2027 chưa công bố."
        ]
      },
      {
        heading: "Điều kiện về tuổi, bằng cấp và học lực",
        paragraphs: [
          "Bạn phải **dưới 40 tuổi**, tức sinh sau ngày 1/9/1986. Giảng viên đang công tác tại nước nhận viện trợ ODA được nới đến **dưới 45 tuổi**, sinh sau 1/9/1981.",
          "Bậc thạc sĩ cần bằng cử nhân, bậc tiến sĩ cần bằng thạc sĩ. Học lực phải đạt **80/100**, top 20% của lớp, hoặc CGPA tối thiểu 2,64/4,0 – 2,80/4,3 – 2,91/4,5 – 3,23/5,0.",
          "Bạn không đủ điều kiện nếu đã tốt nghiệp đại học Hàn Quốc, kể cả học online, hoặc từng nhận học bổng bậc học của một cơ quan chính phủ Hàn khác ngoài NIIED."
        ]
      },
      {
        heading: "Quy trình 3 vòng và mốc thời gian kỳ 2026",
        paragraphs: [
          "Đường đại sứ quán qua 3 vòng: đại sứ quán sơ tuyển, NIIED xét hồ sơ, rồi 3 trường bạn chọn xét lần cuối. Đường đại học chỉ có 2 vòng vì trường đã xét trước khi chuyển sang NIIED.",
          "Kỳ 2026 mở cổng từ 11h ngày **12/2** đến 18h ngày **25/2/2026** giờ Hàn Quốc. Kết quả vòng 1 ngày 17/3, hồ sơ đến NIIED trước 1/4, kết quả vòng 2 đầu tháng 5, vòng 3 công bố trước 6/6."
        ],
        table: {
          head: [
            "Mốc",
            "Thời gian (2026)"
          ],
          rows: [
            [
              "Nộp hồ sơ",
              "12–25/2"
            ],
            [
              "Kết quả vòng 1",
              "17/3"
            ],
            [
              "Hồ sơ đến NIIED",
              "1/4"
            ],
            [
              "Kết quả vòng 2",
              "đầu tháng 5"
            ],
            [
              "Kết quả vòng 3",
              "6/6"
            ],
            [
              "Chốt trường",
              "12/6"
            ],
            [
              "Kết quả cuối",
              "cuối tháng 6"
            ]
          ]
        }
      },
      {
        heading: "Trợ cấp GKS-G 2026 gồm những gì?",
        paragraphs: [
          "Học phí được trả **tối đa 5 triệu KRW/năm**, phần vượt và phí nhập học do trường chịu. Năm học tiếng Hàn được cấp **5,2 triệu KRW**, chia làm 4 quý.",
          "Sinh hoạt phí phụ thuộc giai đoạn: **14,4 triệu KRW/năm** trong năm tiếng, **16,56 triệu KRW/năm** khi học chuyên ngành, và **20,88 triệu KRW/năm** với chương trình nghiên cứu. Đây là khoản gộp gồm nhà ở, bảo hiểm, lệ phí TOPIK và trợ cấp tiếng Hàn."
        ],
        table: {
          head: [
            "Khoản",
            "Mức 2026"
          ],
          rows: [
            [
              "Học phí",
              "tối đa 5 triệu KRW/năm"
            ],
            [
              "Học tiếng Hàn",
              "5,2 triệu KRW/năm (4 quý)"
            ],
            [
              "Vé máy bay",
              "hạng phổ thông, theo thực chi"
            ],
            [
              "Sinh hoạt phí năm tiếng",
              "14,4 triệu KRW/năm"
            ],
            [
              "Sinh hoạt phí chuyên ngành",
              "16,56 triệu KRW/năm"
            ],
            [
              "Sinh hoạt phí nghiên cứu",
              "20,88 triệu KRW/năm"
            ]
          ]
        }
      },
      {
        heading: "Nên chọn đường đại sứ quán hay đường đại học?",
        paragraphs: [
          "Đường đại sứ quán có 800 suất nhưng chia theo quốc tịch, nên bạn cạnh tranh với ứng viên cùng nước. Đường đại học có 1.200 suất, trong đó 480 suất R-GKS, 403 suất R&D và 80 suất Global Network.",
          "Đường đại học cho phép bạn liên hệ giáo sư và phòng sau đại học trước khi nộp; các suất R&D và Global Network do trường tự chọn theo tiêu chí riêng, không theo bảng điểm chung.",
          "Bạn chỉ được nộp một đường. Nộp cả hai hoặc khai hai ngành trong cùng một hồ sơ đều bị loại."
        ]
      },
      {
        heading: "Những điểm dễ bị bỏ qua",
        paragraphs: [
          "Đề án GKS-G 2027 chưa được công bố, thường vào tháng 2 hằng năm. Các mốc phía trên là của kỳ 2026 để bạn căn lịch chuẩn bị trước."
        ],
        items: [
          "TOPIK 5–6 được miễn năm tiếng; sinh viên học 100% bằng tiếng Anh và giảng viên ODA cũng có thể xin miễn.",
          "Ứng viên Trung Quốc và Séc không được cấp vé khứ hồi theo thỏa thuận giữa hai chính phủ.",
          "Bỏ học trong 3 tháng đầu sau khi nhập học phải hoàn lại toàn bộ tiền đã nhận.",
          "Hồ sơ nghiên cứu không được cấp học phí và học phí tiếng Hàn, chỉ có sinh hoạt phí.",
          "Chuyển sang trường khác sau khi trúng tuyển gần như không được chấp thuận."
        ]
      }
    ],
    faq: [
      {
        q: "Chưa có TOPIK có nộp được GKS-G không?",
        a: "Được. Đề án cho phép nộp khi chưa có chứng chỉ TOPIK hợp lệ, nhưng điểm ngôn ngữ vẫn được tính khi xét và bạn phải đạt yêu cầu tiếng Hàn để vào năm học tiếng. Có TOPIK 3 trở lên là lợi thế rõ rệt."
      },
      {
        q: "Đã học đại học ở Hàn Quốc có nộp GKS-G được không?",
        a: "Không. Người đã tốt nghiệp hoặc dự kiến tốt nghiệp đại học Hàn Quốc, kể cả chương trình online, đều không đủ điều kiện. Quy định này áp dụng cho cả bậc thạc sĩ và tiến sĩ."
      },
      {
        q: "Có được nộp cả đường đại sứ quán và đường đại học?",
        a: "Không. Mỗi ứng viên chỉ được nộp một đường và một ngành trong một trường. Nộp trùng sẽ bị loại ở khâu kiểm tra hồ sơ."
      }
    ],
    sources: [
      {
        title: "Study in Korea – 2026 GKS Graduate Application Guidelines (NIIED, bản 20/2/2026)",
        url: "https://www.studyinkorea.go.kr/en/plan/gksNoticeRead.do?bbsId=BBSMSTR_000000000461&nttId=4420"
      },
      {
        title: "Study in Korea – GKS Notice board",
        url: "https://www.studyinkorea.go.kr/ko/notice/scholarshipsList.do?boardSort=3"
      }
    ]
  },
  {
    slug: "hoc-bong-cua-truong-han-quoc",
    category: "du-hoc",
    title: "Học bổng do trường Hàn Quốc cấp: KAIST, POSTECH, Yonsei, Korea University giảm bao nhiêu?",
    description: "KAIST và POSTECH phủ 100% học phí cho sinh viên quốc tế, Yonsei UIC 100% tối đa 4 năm, Korea University từ 30% đến 100%. So sánh mức giảm và điều kiện.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Học bổng do trường Hàn Quốc cấp giảm được bao nhiêu?",
        paragraphs: [
          "Mức phổ biến là **30–100% học phí**, và trường top thường tự động xét khi bạn nộp hồ sơ. KAIST và POSTECH phủ **100% học phí** cho sinh viên quốc tế trúng tuyển; Yonsei UIC phủ 100% tối đa 4 năm; Korea University có các mức từ 30% đến 100%. Học phí trung bình 2026: **7,27 triệu KRW/năm**."
        ]
      },
      {
        heading: "KAIST và POSTECH: gần như miễn phí nếu vào được",
        paragraphs: [
          "Học bổng KAIST phủ **toàn bộ học phí 8 học kỳ**, cộng **350.000 KRW/tháng** sinh hoạt phí và bảo hiểm y tế. Không có đơn riêng: bạn chỉ cần tick ô KAIST Scholarship trong mục nguồn tài chính của hồ sơ tuyển sinh.",
          "Điều kiện duy trì là giữ GPA **trên 2,7/4,3** sau năm nhất. Đây là ngưỡng khá mềm so với mặt bằng trường kỹ thuật, nhưng trượt là mất phần hỗ trợ của học kỳ đó.",
          "POSTECH phủ 100% học phí tối đa 8 học kỳ cho **mọi** sinh viên quốc tế trúng tuyển, cộng **500.000 KRW/tháng** sinh hoạt phí và không yêu cầu GPA. Sinh viên có TOPIK 4 trở lên nhận thêm 300.000 KRW một lần, và hỗ trợ định cư ban đầu tối đa 2,5 triệu KRW."
        ]
      },
      {
        heading: "Yonsei và Korea University: giảm theo thành tích đầu vào và GPA từng kỳ",
        paragraphs: [
          "Sinh viên Yonsei UIC được xét học bổng tuyển sinh tự động, có thể phủ **100% học phí tối đa 4 năm**, với điều kiện duy trì GPA **3,0/4,3**. UIC cũng có các mức 100%, 50% và 1/3 học phí xét theo GPA học kỳ trước.",
          "Korea University có Anam Global Scholarship phủ 100% trong 8 học kỳ cho thí sinh đứng đầu mỗi nhóm xét tuyển. Các mức theo học kỳ gồm Excellence A 100%, Excellence B 65% và High Achievers 50%.",
          "Hai mức còn lại là Challenge A 30% cho sinh viên cải thiện điểm và Bright Futures 50% cho sinh viên khó khăn; hai mức này cần nộp đơn riêng. Mọi học bổng KU đều yêu cầu tối thiểu **12 tín chỉ** trong học kỳ được xét."
        ],
        table: {
          head: [
            "Trường",
            "Học bổng",
            "Mức giảm",
            "Điều kiện giữ"
          ],
          rows: [
            [
              "KAIST",
              "KAIST Scholarship",
              "100% học phí + 350.000 KRW/tháng",
              "GPA trên 2,7/4,3 sau năm nhất"
            ],
            [
              "POSTECH",
              "Basic / Jigok",
              "100% học phí + 500.000 KRW/tháng",
              "Theo tiêu chí duy trì của trường"
            ],
            [
              "Yonsei UIC",
              "Admissions Scholarship",
              "100% tối đa 4 năm",
              "GPA 3,0/4,3"
            ],
            [
              "Korea University",
              "Excellence A / B",
              "100% / 65%",
              "12 tín chỉ, xếp hạng GPA"
            ],
            [
              "Korea University",
              "High Achievers",
              "50%",
              "12 tín chỉ mỗi kỳ trong 2 kỳ"
            ]
          ]
        }
      },
      {
        heading: "Các trường khác có gì?",
        paragraphs: [
          "UNIST tặng 100% học phí cho **mọi** sinh viên quốc tế trong học kỳ đầu tiên. Từ học kỳ hai, mức hỗ trợ chuyển thành 100% hoặc 50% tùy kết quả học tập, với yêu cầu tối thiểu 12 tín chỉ.",
          "Ewha Womans University có chương trình EGPP: 100% học phí gồm phí nhập học, ký túc xá và sinh hoạt phí, tối đa 8 học kỳ. Học bổng này xét theo tiềm năng lãnh đạo qua hồ sơ chứ không công bố ngưỡng điểm.",
          "Các trường còn lại thường giảm 20–50% theo TOPIK hoặc GPA, nhưng phần lớn chỉ công bố sau khi bạn trúng tuyển. Hỏi phòng tuyển sinh quốc tế trước khi nộp để biết con số thật."
        ]
      },
      {
        heading: "Cách so sánh học bổng trường cho đúng",
        paragraphs: [
          "Đừng so phần trăm, hãy so **số tiền còn phải đóng**. Học phí Yonsei năm 2026 là **9,95 triệu KRW/năm**, so với 4,25 triệu ở trường quốc lập, nên giảm 50% ở Yonsei vẫn có thể đắt hơn giảm 30% ở trường công.",
          "Hỏi rõ ba thứ trước khi chọn: học bổng có tự động gia hạn không, có cộng dồn với học bổng khác không, và có bắt buộc giữ số tín chỉ tối thiểu không.",
          "Học bổng tuyển sinh thường chỉ chắc chắn cho học kỳ đầu. Từ học kỳ sau bạn chuyển sang diện xét GPA, nên đọc kỹ điều kiện gia hạn thay vì chỉ nhìn con số 100%."
        ]
      }
    ],
    faq: [
      {
        q: "Có phải nộp đơn học bổng riêng không?",
        a: "Phần lớn là không. KAIST, POSTECH và học bổng tuyển sinh của Yonsei UIC được xét tự động cùng hồ sơ nhập học. Riêng Challenge A và Bright Futures của Korea University cần nộp đơn trên cổng KUPID trong thời hạn công bố."
      },
      {
        q: "Học bổng 100% có đủ chi phí sinh hoạt không?",
        a: "Không hẳn. KAIST hỗ trợ 350.000 KRW/tháng và POSTECH 500.000 KRW/tháng, trong khi ký túc xá và ăn uống ở Daejeon hay Pohang thường vượt mức này. Bạn vẫn cần khoảng vài trăm nghìn KRW mỗi tháng từ nguồn khác."
      },
      {
        q: "Trường có yêu cầu TOPIK để cấp học bổng không?",
        a: "Không bắt buộc với KAIST và POSTECH. POSTECH chỉ thưởng thêm 300.000 KRW một lần nếu bạn có TOPIK 4 trở lên. Nhiều trường khác dùng TOPIK làm tiêu chí xét giảm học phí, nên có chứng chỉ vẫn có lợi."
      }
    ],
    sources: [
      {
        title: "KAIST – KAIST Scholarship for international undergraduates",
        url: "https://admission.kaist.ac.kr/intl-undergraduate/support/scholarships/kaist"
      },
      {
        title: "POSTECH – Types of scholarships and eligibility criteria",
        url: "https://www.postech.ac.kr/eng/admission-aid/scholarship_types.do"
      },
      {
        title: "Korea University GSC – Fall 2026 scholarships for international undergraduates",
        url: "https://gsc.korea.ac.kr/gsc/DegreeUndergraduate/Notice/Notice.do?mode=view&articleNo=812960"
      },
      {
        title: "Korea JoongAng Daily – Korean university tuition and scholarships in 2026",
        url: "https://www.koreajoongangdaily.com/korea/at-korean-universities-higher-tuition-doesnt-always-translate-to-higher-spending-on-students/12917383"
      }
    ]
  },
  {
    slug: "hoc-bong-quy-doanh-nghiep-han-quoc",
    category: "du-hoc",
    title: "Học bổng quỹ và doanh nghiệp Hàn Quốc: POSCO, Samsung, Hyundai có gì?",
    description: "POSCO Global Scholarship toàn phần thạc sĩ/tiến sĩ, Samsung Global Hope phủ 100% học phí và 800.000 KRW/tháng, Hyundai CMK dành cho 8 nước ASEAN có Việt Nam.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Học bổng quỹ và doanh nghiệp Hàn Quốc có những chương trình nào?",
        paragraphs: [
          "Ba chương trình đáng theo nhất là **POSCO Global Scholarship** (toàn phần thạc sĩ/tiến sĩ, 19 suất năm 2026), **Samsung Global Hope** (100% học phí và 800.000 KRW/tháng cho bậc đại học) và **Hyundai Motor Chung Mong-Koo** (8 nước ASEAN, có Việt Nam). Suất rất ít: có chương trình mỗi trường chỉ được đề cử tối đa 4 người."
        ]
      },
      {
        heading: "POSCO Global Scholarship: toàn phần cho sau đại học",
        paragraphs: [
          "Quỹ POSCO TJ Park cấp **toàn bộ học phí và sinh hoạt phí hằng tháng** cho sinh viên quốc tế học thạc sĩ hoặc tiến sĩ tại Hàn Quốc. Năm 2026 quỹ chọn **19 học viên** sau 3 tháng xét tuyển và mở rộng từ châu Á ra **27 quốc gia**.",
          "Chương trình chạy từ năm 2005, đã hỗ trợ **532 học viên** với tổng kinh phí khoảng **22,8 tỷ KRW**. Đây không phải cổng nộp mở quanh năm: thông báo thường xuất hiện trên trang của quỹ và bảng tin của từng trường.",
          "Người đang nhận GKS không được nộp song song. Nếu bạn đã có GKS thì nên tìm học bổng bổ trợ nhỏ hơn thay vì cố nộp POSCO."
        ]
      },
      {
        heading: "Samsung Global Hope: 100% học phí cộng sinh hoạt phí",
        paragraphs: [
          "Quỹ Samsung Dream Scholarship cấp cho sinh viên đại học **miễn 100% học phí và 800.000 KRW/tháng**; bậc sau đại học nhận **tối đa 4,8 triệu KRW/học kỳ**, tùy các học bổng khác đang hưởng.",
          "Điều kiện khá hẹp: quốc tịch thuộc danh sách ODA của OECD, có **TOPIK 2** trở lên, chưa từng học phổ thông ở Hàn, không phải người gốc Hàn và không nhận GKS.",
          "Mỗi trường chỉ được đề cử tối đa **4 ứng viên** cho khoảng 2 suất, nên đây gần như là một cuộc thi nội bộ. Tại Đại học Quốc gia Seoul, hạn nộp cho kỳ thu 2026 là **8/7/2026**."
        ]
      },
      {
        heading: "Hyundai Motor Chung Mong-Koo: cửa hẹp cho Đông Nam Á",
        paragraphs: [
          "Quỹ Chung Mong-Koo tài trợ bậc thạc sĩ và tiến sĩ cho **8 nước ASEAN**: Việt Nam, Indonesia, Malaysia, Philippines, Thái Lan, Lào, Myanmar và Campuchia.",
          "Ngành được ưu tiên gồm kinh doanh – kinh tế, công nghệ thuộc nhóm công nghiệp tương lai, tiếng Hàn – Hàn Quốc học và chính sách công. Đây là một trong số ít học bổng mà sinh viên Việt Nam có lợi thế vì quốc tịch nằm đúng danh sách."
        ]
      },
      {
        heading: "Vì sao học bổng doanh nghiệp khó và cách tăng cơ hội",
        paragraphs: [
          "Các quỹ doanh nghiệp không cấp theo kiểu ai đủ điểm thì được. Họ chọn theo quốc tịch, ngành học và khả năng tham gia vào mạng lưới của quỹ, nên một hồ sơ kể đúng câu chuyện quan trọng hơn bảng điểm cao."
        ],
        items: [
          "Theo dõi bảng tin của phòng quan hệ quốc tế: thông báo thường chỉ đăng ở đó, không có trên trang chủ quỹ.",
          "Có TOPIK 2 trở lên trước khi nộp; thiếu chứng chỉ này là không đủ điều kiện nộp Samsung Global Hope.",
          "Xin thư giới thiệu từ giáo sư hướng dẫn hoặc trưởng khoa, nêu rõ kế hoạch nghiên cứu và đóng góp sau tốt nghiệp.",
          "Chọn ngành khớp tiêu chí quỹ: STEM, chính sách công hoặc Hàn Quốc học.",
          "Đừng nộp trùng GKS: cả POSCO và Samsung đều loại ứng viên đang nhận GKS."
        ]
      }
    ],
    faq: [
      {
        q: "Sinh viên năm hai có nộp được Samsung Global Hope không?",
        a: "Được. Chương trình nhận cả sinh viên mới nhập học và sinh viên đang theo học ở bậc đại học, thạc sĩ, tiến sĩ hoặc liên thông. Điều kiện là bạn chưa học phổ thông tại Hàn và không thuộc diện bị loại trừ."
      },
      {
        q: "Người Việt có nộp được POSCO Global Scholarship không?",
        a: "Có. Năm 2026 quỹ mở rộng ra 27 quốc gia và học viên Việt Nam nằm trong nhóm được chọn. Điều kiện chính là đang hoặc sẽ học thạc sĩ, tiến sĩ tại một trường Hàn Quốc và không nhận GKS."
      },
      {
        q: "Có được nhận đồng thời GKS và học bổng doanh nghiệp?",
        a: "Không với hai chương trình trên. Cả POSCO Global Scholarship và Samsung Global Hope đều ghi rõ không áp dụng cho người đang nhận GKS. Nếu đã có GKS, hãy tìm các khoản hỗ trợ nhỏ của trường như trợ cấp nghiên cứu hoặc học bổng thành tích."
      }
    ],
    sources: [
      {
        title: "POSCO TJ Park Foundation – 2026 POSCO Global Scholarship in Korea",
        url: "https://www.postf.org/en/news/newsroom/5001047"
      },
      {
        title: "POSCO TJ Park Foundation – POSCO Global Scholarship program",
        url: "https://www.postf.org/en/asia"
      },
      {
        title: "Seoul National University – Samsung Global Hope Scholarship, Fall 2026",
        url: "https://naoe.snu.ac.kr/news/notice?md=v&bbsidx=21419"
      },
      {
        title: "Hyundai Motor Chung Mong-Koo Foundation – scholarship programs",
        url: "https://www.hyundai-cmkfoundation.org/en/com/plHr"
      }
    ]
  },
  {
    slug: "giu-hoc-bong-gpa-han-quoc",
    category: "du-hoc",
    title: "Giữ học bổng ở Hàn Quốc: GPA bao nhiêu thì mất, cách tính GPA ra sao?",
    description: "Ngưỡng giữ học bổng ở Hàn thường từ 2,7 đến 3,0 trên thang 4,3, kèm tối thiểu 12 tín chỉ. Xem cách tính GPA, bảng quy đổi và lý do bị cắt hẳn học bổng.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "GPA bao nhiêu thì mất học bổng ở Hàn Quốc?",
        paragraphs: [
          "Hàn Quốc không có thang GPA chung: GKS chấp nhận cả thang 4,0, 4,3, 4,5, 5,0 và thang 100. Ngưỡng giữ học bổng phổ biến là **2,7–3,0** trên thang 4,3, cộng tối thiểu **12 tín chỉ** mỗi học kỳ. Dưới ngưỡng của trường là mất suất, dù không bị đuổi học."
        ]
      },
      {
        heading: "GPA Hàn Quốc được tính thế nào?",
        paragraphs: [
          "Công thức là tổng của điểm môn nhân số tín chỉ, chia cho tổng tín chỉ. Ví dụ trên thang 4,5: môn 3 tín chỉ điểm A (4,0) được 12, môn 2 tín chỉ điểm B+ (3,5) được 7, tổng 19 chia 5 tín chỉ ra **3,8**.",
          "Môn F vẫn nằm trong mẫu số và kéo điểm rất mạnh, nên một môn rớt có thể xóa thành tích cả học kỳ. Học lại chỉ thay điểm khi trường cho phép ghi đè; nếu không, cả hai lần đều xuất hiện trên bảng điểm.",
          "Đừng lấy trung bình cộng các điểm môn. Môn 3 tín chỉ nặng gấp ba môn 1 tín chỉ, và cách tính sai này là lý do nhiều bạn tưởng mình vẫn đủ ngưỡng."
        ]
      },
      {
        heading: "Quy đổi giữa các thang điểm",
        paragraphs: [
          "Bảng quy đổi của GKS cho thấy mức **80/100** tương đương 2,64/4,0, 2,80/4,3 hoặc 2,91/4,5. Mức 85/100 tương đương khoảng 3,07/4,0 và 3,27/4,3.",
          "Trường nhận bản quy đổi do trường cũ xác nhận, không nhận bảng tự làm. Nếu bảng điểm của bạn chỉ ghi thang 10 hoặc thang 100, hãy xin giấy xác nhận hệ thống điểm ngay từ đầu."
        ],
        table: {
          head: [
            "Thang 100",
            "Thang 4,0",
            "Thang 4,3",
            "Thang 4,5",
            "Thang 5,0"
          ],
          rows: [
            [
              "80",
              "2,64–2,71",
              "2,80–2,89",
              "2,91–3,00",
              "3,23–3,33"
            ],
            [
              "85",
              "3,07–3,14",
              "3,27–3,36",
              "3,41–3,50",
              "3,79–3,89"
            ]
          ]
        }
      },
      {
        heading: "Ngưỡng giữ học bổng ở từng trường",
        paragraphs: [
          "Học bổng KAIST yêu cầu GPA **trên 2,7/4,3** sau năm nhất. Đây là ngưỡng thấp hơn nhiều so với đầu vào, nhưng vẫn đủ để loại những bạn bỏ học kỳ đầu.",
          "Học bổng tuyển sinh của Yonsei UIC yêu cầu giữ **3,0/4,3**. Rơi dưới mức này là mất phần học bổng tuyển sinh, dù bạn vẫn có thể xin các mức theo học kỳ.",
          "Korea University không công bố một ngưỡng chung cho mọi học bổng: Excellence A và B xét theo thứ hạng, nhưng mọi ứng viên phải có tối thiểu **12 tín chỉ**. POSTECH yêu cầu đáp ứng tiêu chí duy trì của trường, không đạt thì mất suất và có thể phải hoàn tiền."
        ]
      },
      {
        heading: "Khi nào học bổng bị cắt hẳn?",
        paragraphs: [
          "Với GKS, học bổng bị cắt khi học viên tích lũy đủ số cảnh báo học vụ hoặc tự rút khỏi chương trình. Đề án gọi đây là cancellation of scholarship và dùng nó làm điều kiện loại trừ cho các kỳ sau.",
          "Bỏ học trong 3 tháng đầu sau khi nhập học thì phải hoàn lại toàn bộ tiền đã nhận, gồm vé máy bay, sinh hoạt phí và học phí. Sau 3 tháng, trường có thể thu hồi một phần tùy trường hợp.",
          "Với học bổng trường, mức phạt tùy loại: học bổng xét theo học kỳ chỉ mất học kỳ đó, còn học bổng tuyển sinh nhiều năm do trường quyết định có gia hạn hay không."
        ]
      },
      {
        heading: "Cách giữ GPA khi học bằng tiếng Hàn",
        paragraphs: [
          "Học kỳ đầu nên lấy **12–15 tín chỉ**, đừng đăng ký 18 chỉ để cho kịp chương trình. Điểm thấp ở học kỳ đầu kéo GPA tích lũy và rất khó gỡ về sau."
        ],
        items: [
          "Ưu tiên môn 3 tín chỉ ở học kỳ đầu vì chúng kéo GPA mạnh hơn môn 1 tín chỉ.",
          "Giữ tối thiểu 12 tín chỉ mỗi học kỳ nếu học bổng của bạn xét theo học kỳ; ít hơn là mất suất dù điểm cao.",
          "Hỏi giáo sư cách tính điểm ngay tuần đầu: tỷ lệ giữa kỳ, cuối kỳ và bài tập khác nhau rất nhiều giữa các môn.",
          "Tính GPA của mình bằng đúng thang của trường, đừng quy đổi sang 4,0 rồi so với ngưỡng 4,3.",
          "Nếu đã trượt một môn, hỏi phòng học vụ xem trường có cho học lại thay điểm hay chỉ ghi thêm."
        ]
      }
    ],
    faq: [
      {
        q: "GPA thấp một học kỳ có mất học bổng vĩnh viễn không?",
        a: "Tùy loại học bổng. Học bổng xét theo từng học kỳ sẽ được xét lại ở kỳ sau, nên bạn có thể lấy lại nếu điểm tăng. Học bổng tuyển sinh nhiều năm thì trường quyết định cắt phần còn lại hay chỉ cảnh cáo."
      },
      {
        q: "Có bắt buộc đủ 12 tín chỉ mỗi học kỳ để giữ học bổng?",
        a: "Nhiều học bổng yêu cầu mức này, ví dụ toàn bộ học bổng Korea University cho sinh viên quốc tế. KAIST và POSTECH tập trung vào GPA hơn là số tín chỉ, nhưng bạn vẫn phải đủ tín chỉ để không bị cảnh báo học vụ."
      },
      {
        q: "Bảng quy đổi GPA của GKS dùng để làm gì?",
        a: "Chỉ dùng cho hồ sơ đầu vào, để hội đồng so sánh bảng điểm từ các hệ thống khác nhau. Khi đã nhập học, GPA của bạn tính theo thang của trường và ngưỡng giữ học bổng cũng theo quy định của trường."
      }
    ],
    sources: [
      {
        title: "Study in Korea – 2027 GKS-U guidelines, Appendix A: CGPA conversion table",
        url: "https://www.studyinkorea.go.kr/en/plan/gksNoticeRead.do?bbsId=BBSMSTR_000000000461&nttId=4522"
      },
      {
        title: "KAIST – KAIST Scholarship requirements",
        url: "https://admission.kaist.ac.kr/intl-undergraduate/support/scholarships/kaist"
      },
      {
        title: "Korea University GSC – Fall 2026 international undergraduate scholarships",
        url: "https://gsc.korea.ac.kr/gsc/DegreeUndergraduate/Notice/Notice.do?mode=view&articleNo=812960"
      },
      {
        title: "Korea JoongAng Daily – Yonsei UIC scholarship and GPA renewal rule",
        url: "https://www.koreajoongangdaily.com/korea/beyond-gks-more-scholarships-for-international-students-in-korea/12890502"
      }
    ]
  },
  {
    slug: "du-hoc-han-quoc-va-nhat-ban",
    category: "du-hoc",
    title: "Du học Hàn Quốc và Nhật Bản: nên chọn nước nào?",
    description: "So sánh du học Hàn Quốc và Nhật Bản 2026: học phí trường công và tư, chi phí sinh hoạt, kỳ thi tiếng, visa và cơ hội việc làm để bạn chọn đúng nước ngay từ đầu.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Du học Hàn Quốc hay Nhật Bản: nên chọn nước nào?",
        paragraphs: [
          "Không có câu trả lời chung, nhưng có cách chọn nhanh. Nếu ngân sách hạn chế và bạn muốn vào một trường tư ở thành phố lớn, Hàn Quốc dễ thở hơn. Nếu bạn nhắm ngành kỹ thuật, muốn ở lại làm việc lâu dài và chấp nhận chi phí cao hơn, Nhật Bản đáng cân nhắc."
        ]
      },
      {
        heading: "Học phí: Hàn Quốc rẻ hơn rõ rệt ở nhóm trường tư",
        paragraphs: [
          "Theo số liệu trên Study in Korea, học phí đại học Hàn Quốc năm 2026 trung bình **4,27 triệu won/năm** ở trường công lập và **7,63 triệu won/năm** ở trường tư. Mức trung bình toàn hệ thống là 6,82 triệu won.",
          "Ở Nhật, Đại học Quốc lập khoảng **820.000 yên cho năm đầu**, trường tư khoảng **1,3 triệu yên**; nhóm y dược cao hơn nhiều. Học viện tiếng Nhật dao động 610.000–1,9 triệu yên/năm.",
          "Quy đổi thô, trường tư Hàn rẻ hơn trường tư Nhật khoảng một phần ba. Ngược lại học phí trường quốc lập hai nước khá sát nhau, nên đừng chọn nước chỉ vì một con số."
        ],
        table: {
          head: [
            "Khoản chi",
            "Hàn Quốc",
            "Nhật Bản"
          ],
          rows: [
            [
              "Học phí đại học công lập/năm",
              "4,27 triệu won",
              "~820.000 yên (năm đầu)"
            ],
            [
              "Học phí đại học tư/năm",
              "7,63 triệu won",
              "~1,3 triệu yên (năm đầu)"
            ],
            [
              "Sinh hoạt phí/tháng",
              "750.000–1.000.000 won",
              "~105.000 yên"
            ],
            [
              "Làm thêm tối đa/tuần",
              "30 giờ (đại học)",
              "28 giờ"
            ],
            [
              "Kỳ thi tiếng chính",
              "TOPIK",
              "JLPT, EJU"
            ]
          ]
        }
      },
      {
        heading: "Chi phí sinh hoạt: chênh nhau ít hơn bạn tưởng",
        paragraphs: [
          "Study in Korea ước tính sinh hoạt phí **750.000–1.000.000 won/tháng**, trong đó nhà ở 500.000–700.000 won và ăn uống 200.000–300.000 won.",
          "Study in Japan đưa ra mức **105.000 yên/tháng** theo khảo sát JASSO 2023, chưa gồm học phí. Tiền thuê nhà trung bình cả nước là 41.000 yên, riêng Tokyo 57.000 yên.",
          "Hai mức này tương đương nhau, nhưng Tokyo đắt hơn Seoul ở nhà ở. Nếu học ngoài vùng thủ đô, cả hai nước đều rẻ đi đáng kể."
        ]
      },
      {
        heading: "Tiếng: TOPIK dễ thở hơn JLPT ở mốc đầu",
        paragraphs: [
          "TOPIK chỉ có hai bài thi (TOPIK I và TOPIK II). **TOPIK II đạt 120/300 điểm là cấp 3**, 150 điểm là cấp 4 — đây là mốc phổ biến để vào đại học Hàn.",
          "Nhật dùng JLPT với 5 cấp; N2 thường là yêu cầu tối thiểu để vào đại học hoặc xin việc. Du học đại học còn cần EJU — bài thi riêng cho du học sinh, không chỉ kiểm tra tiếng Nhật.",
          "Nói cách khác, Hàn chỉ cần một kỳ thi tiếng, Nhật cần hai. Đổi lại, JLPT có giá trị quốc tế rộng hơn TOPIK."
        ]
      },
      {
        heading: "Visa: D-2 của Hàn, COE của Nhật",
        paragraphs: [
          "Hàn Quốc: trường gửi giấy nhập học, bạn nộp visa D-2 tại đại sứ quán hoặc trung tâm tiếp nhận visa. Với bậc đại học ở vùng thủ đô, sổ tiết kiệm cần **20 triệu won, gửi trước ít nhất 3 tháng**; địa phương là 16 triệu won.",
          "Nhật Bản: trường xin **COE (Certificate of Eligibility)** trước, sau đó bạn mới nộp visa. Từ 1/7/2026, phí visa một lần nhập cảnh khoảng **15.000 yên**, gấp đôi mức cũ.",
          "Về thủ tục, Nhật có thêm một bước trung gian là COE, còn Hàn gom hồ sơ về một đầu mối. Cả hai đều yêu cầu chứng minh tài chính và lịch sử học tập rõ ràng."
        ]
      },
      {
        heading: "Việc làm thêm và cơ hội ở lại sau tốt nghiệp",
        paragraphs: [
          "Du học sinh D-2 ở Hàn được làm thêm **30 giờ/tuần** với bậc đại học và 35 giờ với bậc sau đại học, theo Study in Korea. Sau tốt nghiệp bạn có thể chuyển sang D-10 rồi E-7 nếu có việc đúng chuyên ngành.",
          "Ở Nhật, giới hạn là **28 giờ/tuần**. Khoảng 65% du học sinh tự túc đi làm thêm, thu nhập bình quân 81.000 yên/tháng — đủ phụ chi phí chứ không đủ sống.",
          "Xét đường dài, Hàn dễ chuyển sang visa lao động hơn nếu bạn có tiếng Hàn, vì D-10 cho phép ở lại tìm việc. Nhật đòi N2 và thường đi qua giới thiệu của trường hoặc công ty."
        ]
      }
    ],
    faq: [
      {
        q: "Học phí nước nào rẻ hơn?",
        a: "Trường tư Hàn Quốc rẻ hơn trường tư Nhật khoảng một phần ba (7,63 triệu won so với khoảng 1,3 triệu yên mỗi năm). Trường quốc lập hai nước gần tương đương, nên học phí chỉ là một phần của bài toán."
      },
      {
        q: "Có cần biết tiếng trước khi sang không?",
        a: "Có. Hàn cần TOPIK 3 cho phần lớn chương trình đại học tiếng Hàn, Nhật cần N2 kèm EJU. Nếu chưa đủ, bạn học dự bị tiếng trong nước hoặc học D-4 tại Hàn rồi chuyển D-2."
      },
      {
        q: "Nước nào dễ ở lại làm việc hơn?",
        a: "Hàn Quốc có lợi thế ở bước chuyển tiếp: D-2 sang D-10 để tìm việc, rồi E-7 khi có hợp đồng. Nhật yêu cầu N2 và tuyển dụng qua trường hoặc công ty giới thiệu, nên phụ thuộc nhiều vào mạng lưới của bạn."
      }
    ],
    sources: [
      {
        title: "Study in Korea — Học phí các bậc học",
        url: "https://www.studyinkorea.go.kr/ko/plan/abroadExpenses.do"
      },
      {
        title: "Study in Japan — Học phí",
        url: "https://www.studyinjapan.go.jp/en/planning/academic-fees"
      },
      {
        title: "Study in Korea — Chi phí sinh hoạt",
        url: "https://www.studyinkorea.go.kr/ko/life/livingExpense.do"
      },
      {
        title: "Study in Japan — Chi phí sinh hoạt",
        url: "https://www.studyinjapan.go.jp/en/life/cost-of-living"
      }
    ]
  },
  {
    slug: "chuan-bi-du-hoc-han-quoc-bao-lau",
    category: "du-hoc",
    title: "Chuẩn bị du học Hàn Quốc mất bao lâu? Lộ trình 6–12 tháng",
    description: "Chuẩn bị du học Hàn Quốc thường mất 6–12 tháng. Lộ trình theo từng mốc: chọn trường, thi TOPIK, chứng minh tài chính, xin visa D-2, đặt vé và nhập cảnh.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Chuẩn bị du học Hàn Quốc mất bao lâu?",
        paragraphs: [
          "Trung bình **6–12 tháng** tính từ lúc bắt đầu chọn trường đến ngày bay. Nếu bạn đã có TOPIK 3 và nhắm trường có lịch tuyển sớm, 6 tháng là đủ. Nếu phải học tiếng từ đầu hoặc chờ đợt tuyển tiếp theo, hãy tính 9–12 tháng."
        ]
      },
      {
        heading: "Mốc 1: 12–9 tháng trước — chọn trường và tính tiền",
        paragraphs: [
          "Bắt đầu bằng việc chọn 3–5 trường theo ngành, học phí và yêu cầu tiếng. Đây là lúc bạn cần biết mình sẽ chi bao nhiêu: học phí trường công trung bình **4,27 triệu won/năm**, trường tư **7,63 triệu won/năm**, cộng sinh hoạt 750.000–1.000.000 won/tháng.",
          "Đừng chọn theo bảng xếp hạng trước rồi mới xem học phí. Thứ tự đúng là ngành → điều kiện tiếng → khả năng chi trả → vị trí."
        ]
      },
      {
        heading: "Mốc 2: 9–6 tháng — tiếng và giấy tờ",
        paragraphs: [
          "Đăng ký thi TOPIK sớm vì mỗi năm chỉ có vài đợt và chỗ tại Việt Nam kín nhanh. Mốc cần đạt là **TOPIK 3 (120/300 điểm)** cho phần lớn chương trình đại học tiếng Hàn.",
          "Song song, đi công chứng bằng cấp, bảng điểm, giấy khai sinh và xin **apostille** hoặc hợp pháp hóa lãnh sự. Bản dịch phải công chứng; giấy tờ học lực thường chỉ được chấp nhận nếu xác nhận lãnh sự trong vòng 1 năm."
        ]
      },
      {
        heading: "Mốc 3: 6–3 tháng — nộp hồ sơ và chứng minh tài chính",
        paragraphs: [
          "Nộp hồ sơ theo đợt của trường, thường có hai mùa chính là kỳ tháng 3 và kỳ tháng 9. Hồ sơ gồm đơn, học bạ, thư giới thiệu, kế hoạch học tập và giấy tờ tài chính.",
          "Đây là mốc dễ trượt nhất: với bậc đại học ở vùng thủ đô, sổ tiết kiệm cần **20 triệu won và phải gửi trước ít nhất 3 tháng** (địa phương 16 triệu won). Nếu bạn mở sổ muộn, lịch sẽ trượt thêm một kỳ."
        ]
      },
      {
        heading: "Mốc 4: 3–1 tháng — visa, vé và nhà ở",
        paragraphs: [
          "Khi có giấy nhập học, nộp visa D-2 tại đại sứ quán hoặc trung tâm tiếp nhận visa. Hồ sơ gồm hộ chiếu, ảnh, giấy nhập học, giấy tờ tài chính và **phiếu xét nghiệm lao phổi** do bệnh viện được chỉ định cấp.",
          "Trong lúc chờ visa, đặt vé và đăng ký ký túc xá. Ký túc xá thường kín trước ngày nhập học vài tháng, nên nếu trượt bạn sẽ phải tìm phòng ngoài với tiền đặt cọc cao hơn."
        ]
      },
      {
        heading: "Mốc 5: tháng cuối và tuần đầu ở Hàn",
        paragraphs: [
          "Chuẩn bị hành lý, đổi một ít won, cài sẵn app bản đồ và mua bảo hiểm du lịch cho những ngày đầu. Giữ bản giấy của giấy nhập học và giấy tờ tài chính trong hành lý xách tay.",
          "Sau khi nhập cảnh, bạn phải đăng ký **thẻ cư trú ARC trong vòng 90 ngày**, mở tài khoản ngân hàng và đăng ký môn học. Đừng để việc này sát hạn — lịch hẹn cư trú tại Seoul thường kín."
        ],
        table: {
          head: [
            "Thời điểm",
            "Việc chính",
            "Mốc kiểm tra"
          ],
          rows: [
            [
              "12–9 tháng trước",
              "Chọn trường, tính ngân sách",
              "Danh sách 3–5 trường"
            ],
            [
              "9–6 tháng",
              "Thi TOPIK, công chứng, apostille",
              "TOPIK 3"
            ],
            [
              "6–3 tháng",
              "Nộp hồ sơ, mở sổ tiết kiệm",
              "20 triệu won / 3 tháng"
            ],
            [
              "3–1 tháng",
              "Visa D-2, vé, nhà ở",
              "Giấy nhập học + visa"
            ],
            [
              "Tháng cuối",
              "Bay, đăng ký ARC",
              "ARC trong 90 ngày"
            ]
          ]
        }
      }
    ],
    faq: [
      {
        q: "Có thể chuẩn bị trong 3 tháng không?",
        a: "Rất khó. Riêng sổ tiết kiệm đã cần gửi trước 3 tháng, chưa kể thời gian xét hồ sơ và visa. Chỉ những bạn đã có TOPIK, đã có sổ tiết kiệm đủ và nộp đúng đợt tuyển mới kịp trong 3–4 tháng."
      },
      {
        q: "Nên thi TOPIK trước hay nộp hồ sơ trước?",
        a: "Thi TOPIK trước. Điểm tiếng quyết định trường và ngành bạn được nhận, và nhiều trường chỉ nhận hồ sơ khi đã có chứng chỉ. Có điểm rồi mới chọn đợt nộp sẽ ít phải làm lại."
      },
      {
        q: "Trượt đợt tuyển thì sao?",
        a: "Chuyển sang kỳ kế tiếp, thường cách 6 tháng. Dùng thời gian đó để nâng TOPIK lên một cấp hoặc bổ sung học bổng, vì hồ sơ nộp lại thường được đánh giá cao hơn nếu có tiến bộ rõ rệt."
      }
    ],
    sources: [
      {
        title: "Đại sứ quán Hàn Quốc tại Việt Nam — Hồ sơ visa D-2, D-4",
        url: "https://overseas.mofa.go.kr/vn-vi/brd/m_2156/view.do?seq=681710"
      },
      {
        title: "Study in Korea — Học phí các bậc học",
        url: "https://www.studyinkorea.go.kr/ko/plan/abroadExpenses.do"
      },
      {
        title: "Study in Korea — Chi phí sinh hoạt",
        url: "https://www.studyinkorea.go.kr/ko/life/livingExpense.do"
      },
      {
        title: "Trường Đại học Yonsei — Học viện tiếng Hàn, lịch học kỳ",
        url: "https://www.yskli.com/course.php?mid=K01_01"
      }
    ]
  },
  {
    slug: "hanh-ly-sang-han-quoc",
    category: "du-hoc",
    title: "Hành lý sang Hàn Quốc: nên mang gì, đừng mang gì",
    description: "Hành lý đi Hàn cho du học sinh: nên mang gì, đừng mang gì và quy định hải quan Hàn Quốc 2026 — mức miễn thuế 800 USD, đồ cấm, giấy tờ và cách khai báo.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Hành lý sang Hàn Quốc: nên mang gì, đừng mang gì?",
        paragraphs: [
          "Nguyên tắc ngắn: mang **giấy tờ, thuốc và quần áo cho mùa đầu tiên**, phần còn lại mua tại Hàn. Đừng mang thực phẩm tươi, thịt, hạt giống hay đồ sữa — hải quan Hàn chặn ở cửa khẩu và bạn có thể bị phạt ngay ngày đầu nhập cảnh."
        ]
      },
      {
        heading: "Nên mang: giấy tờ, thuốc, đồ dùng khó mua",
        paragraphs: [
          "Giấy tờ là thứ không thể thay: hộ chiếu, giấy nhập học, giấy tờ tài chính, bằng cấp công chứng, ảnh thẻ và bản sao. Mang cả bản giấy và bản scan trong điện thoại, để hai túi khác nhau.",
          "Thuốc men nên mang đủ cho 1–2 tháng đầu, kèm đơn thuốc hoặc vỏ hộp. Thuốc có thành phần gây nghiện phải khai báo; nếu không chắc, hỏi trước khi bay thay vì mạo hiểm ở cửa hải quan.",
          "Về đồ dùng, ổ cắm Hàn là loại **hai chân tròn (type C/F)** trong khi Việt Nam dùng chân dẹt, nên một adapter đa năng là món đáng mang. Quần áo nên gọn theo mùa bạn đến, vì đồ đông ở Hàn rẻ và phù hợp thời tiết hơn."
        ],
        items: [
          "Hộ chiếu, giấy nhập học, giấy tờ tài chính (bản gốc + scan)",
          "Bằng cấp, bảng điểm đã công chứng và apostille",
          "Thuốc cá nhân kèm đơn, đủ dùng 1–2 tháng",
          "Adapter chuyển ổ cắm, sạc dự phòng, cáp sạc",
          "Một bộ áo dài hoặc trang phục truyền thống cho dịp lễ",
          "Máy tính xách tay và ổ cứng — đắt hơn ở Hàn"
        ]
      },
      {
        heading: "Đừng mang: thực phẩm tươi và đồ dễ bị chặn",
        paragraphs: [
          "Hàn Quốc kiểm dịch chặt với **thịt, sản phẩm động vật, trái cây tươi, hạt giống và sản phẩm từ sữa**. Mì gói, bánh kẹo đóng gói công nghiệp thường qua được, nhưng khô cá, khô mực, trứng muối thì không.",
          "Đừng mang quá nhiều mỹ phẩm, đồ gia dụng hay quần áo để bán lại. Ngoài chuyện thuế, số lượng lớn dễ bị coi là hàng kinh doanh và bị giữ lại.",
          "Bản sao tài liệu không cần thiết, sách nặng và đồ trang trí dễ vỡ cũng nên bỏ lại. Ký gửi quá cân tốn tiền hơn mua mới tại Hàn."
        ],
        items: [
          "Thịt, xúc xích, khô cá, khô mực, trứng muối",
          "Trái cây tươi, rau củ, hạt giống, cây cảnh",
          "Sữa, phô mai, bơ và sản phẩm từ sữa",
          "Thuốc không có nhãn hoặc không rõ thành phần",
          "Hàng số lượng lớn có dấu hiệu kinh doanh",
          "Bình gas, pin lithium rời để trong hành lý ký gửi"
        ]
      },
      {
        heading: "Quy định hải quan: mức miễn thuế 800 USD",
        paragraphs: [
          "Theo Tổng cục Hải quan Hàn Quốc, hành khách được miễn thuế với hàng hoá trị giá tới **800 USD**, bao gồm cả đồ mua ở cửa hàng miễn thuế trong sân bay. Rượu và nước hoa được tính theo hạn mức riêng, ngoài mức 800 USD.",
          "Mọi hành khách phải nộp **tờ khai hành lý cá nhân**. Nếu có hàng phải khai mà không khai, bạn đối diện mức phạt và có thể bị giữ hàng, nên hãy đi cồng \"có hàng cần khai\" thay vì cồng xanh.",
          "Hàng cấm nhập gồm ấn phẩm, hình ảnh, tài liệu phương hại trật tự hiến pháp hoặc an ninh, thiết bị dùng để do thám, và tiền giả. Ngoài ra, hàng thuộc diện kiểm dịch nông lâm thuỷ sản phải khai riêng."
        ]
      },
      {
        heading: "Đóng gói: hành lý xách tay và ngày đầu tiên",
        paragraphs: [
          "Hành lý xách tay nên có: giấy tờ, thuốc, một bộ quần áo, sạc và pin dự phòng. Chất lỏng phải là chai nhỏ đựng trong túi trong suốt theo quy định an ninh sân bay; pin lithium không được ký gửi.",
          "Ngày đầu ở Hàn, bạn chỉ cần mua 3 thứ: SIM, chăn và một nồi nhỏ. Daiso và các chợ sinh viên bán đủ, giá thấp hơn nhiều so với mang từ Việt Nam."
        ]
      }
    ],
    faq: [
      {
        q: "Được mang bao nhiêu tiền mặt sang Hàn?",
        a: "Về phía Hàn, bạn phải khai hải quan khi mang lượng ngoại tệ vượt ngưỡng quy định, nên giữ tiền mặt ở mức vừa đủ cho 1–2 tháng và chuyển khoản phần lớn. Đổi một ít won trước khi bay để trả xe bus và ăn uống ngày đầu."
      },
      {
        q: "Có được mang mì gói, cà phê, nước mắm không?",
        a: "Mì gói và cà phê đóng gói công nghiệp thường được chấp nhận. Nước mắm và các loại mắm có nguồn gốc động vật dễ bị chặn vì thuộc diện kiểm dịch, nên đừng đặt vào hành lý ký gửi với số lượng lớn."
      },
      {
        q: "Vali quá cân thì nên làm gì?",
        a: "Cân tại nhà trước khi ra sân bay và bỏ những món mua được ở Hàn: móc treo, nồi, chăn, dầu gội. Phí quá cân thường cao hơn giá mua mới, và bạn còn phải tự mang chúng qua sân bay."
      }
    ],
    sources: [
      {
        title: "Korea Customs Service — Hạn mức miễn thuế 800 USD",
        url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=8070&cntntsId=2744"
      },
      {
        title: "Korea Customs Service — Hàng cấm nhập khẩu",
        url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=8035&cntntsId=2723"
      },
      {
        title: "Korea Customs Service — Thủ tục cho hành khách",
        url: "https://www.customs.go.kr/english/cm/cntnts/cntntsView.do?mi=8027&cntntsId=2715"
      }
    ]
  },
  {
    slug: "tu-san-bay-incheon-vao-trung-tam-seoul",
    category: "du-hoc",
    title: "Từ sân bay Incheon vào trung tâm Seoul: AREX, bus hay taxi?",
    description: "Từ sân bay Incheon vào trung tâm Seoul 2026: giá tàu AREX 13.000 won, bus limousine 17.000 won, taxi và thời gian từng lựa chọn để bạn chọn đúng cho ngày đầu.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Từ sân bay Incheon vào Seoul bằng gì?",
        paragraphs: [
          "Ba lựa chọn chính: **tàu AREX** (13.000 won, 43 phút tới Seoul Station), **bus limousine** (17.000 won, 60–90 phút tuỳ điểm) và **taxi** (đắt nhất, tiện nhất khi nhiều hành lý). Ngày đầu đi học, AREX là lựa chọn cân bằng nhất giữa giá và độ chắc chắn."
        ]
      },
      {
        heading: "AREX: nhanh nhất nếu bạn ở gần Seoul Station",
        paragraphs: [
          "Tàu express chạy thẳng không dừng, **13.000 won** cho người lớn, khoảng 43 phút từ Nhà ga 1 và 51 phút từ Nhà ga 2. Tàu thường (all-stop) dừng cả 14 ga, giá khoảng **4.750 won từ T1 và 5.350 won từ T2**, mất 59–66 phút.",
          "Đánh đổi rõ ràng: trả thêm hơn 8.000 won để tiết kiệm khoảng 15–20 phút và có ghế ngồi cố định, khoang để vali. Tàu thường 5–10 phút một chuyến, tàu express 30–50 phút một chuyến.",
          "Nếu nơi ở của bạn là Hongdae, Gongdeok hay Gimpo, đừng đi express tới Seoul Station rồi quay lại — tàu thường dừng đúng ga và rẻ hơn."
        ],
        table: {
          head: [
            "Phương tiện",
            "Giá người lớn",
            "Thời gian",
            "Phù hợp khi"
          ],
          rows: [
            [
              "AREX Express",
              "13.000 won",
              "43 phút (T1), 51 phút (T2)",
              "Ở gần Seoul Station, có vali to"
            ],
            [
              "AREX All-stop",
              "4.750–5.350 won",
              "59–66 phút",
              "Ở Hongdae, Gongdeok, Gimpo"
            ],
            [
              "Bus limousine",
              "17.000 won",
              "60–90 phút",
              "Ở Myeongdong, Dongdaemun"
            ],
            [
              "Taxi",
              "Cước mở cửa 4.800 won",
              "Tuỳ giao thông",
              "Đi nhóm, nhiều hành lý, đến đêm"
            ]
          ]
        }
      },
      {
        heading: "Bus limousine: một chuyến, không đổi tàu",
        paragraphs: [
          "Theo thông tin trên trang sân bay Incheon, vé bus vào Seoul là **17.000 won** cho tuyến thẳng và **16.000 won** cho tuyến qua Gimpo; trẻ em 6–13 tuổi 12.000 won. Bảng giá này cập nhật tháng 8/2024.",
          "Điểm mạnh của bus là không phải kéo vali qua ga tàu điện ngầm. Tuyến 6001 phục vụ Myeongdong, Dongdaemun và Yongsan — đúng khu nhiều bạn thuê trọ.",
          "Điểm yếu là thời gian phụ thuộc giao thông. Giờ cao điểm buổi tối, 60 phút có thể thành 90 phút."
        ]
      },
      {
        heading: "Taxi: đắt, nhưng đáng khi đi nhóm hoặc đến đêm",
        paragraphs: [
          "Cước mở cửa taxi thường tại sân bay là **4.800 won** (2026). Phụ thu ban đêm 20% áp dụng từ 22:00–23:00 và 02:00–04:00, mức 40% từ 23:00–02:00 — đây là khung giờ nhiều chuyến bay hạ cánh.",
          "Với 2–3 người chia tiền, taxi có thể tương đương bus mà nhanh hơn nhiều. Đi một mình thì không nên, trừ khi tới nơi lúc nửa đêm và không còn tàu.",
          "Chỉ bắt taxi ở quầy/bến chính thức trong sảnh đến. Sân bay cảnh báo nạn xe dù chèo kéo và thu quá giá, và bạn khó đòi lại tiền khi đã lên xe."
        ]
      },
      {
        heading: "Vài mốc giờ cần nhớ cho ngày hạ cánh",
        paragraphs: [
          "Tàu express từ sân bay chạy khoảng 05:24–22:48 tại T1. Nếu hạ cánh sau 22:00, khả năng cao bạn phải dùng bus đêm hoặc taxi.",
          "Quầy làm thủ tục tại Seoul Station mở 05:20–19:00, chỉ dành cho khách đã mua vé express — hữu ích cho chuyến về, không phải chuyến đến.",
          "Mua thẻ T-money ngay tại sân bay và nạp sẵn 20.000–30.000 won. Thẻ dùng được cho tàu thường, bus và cửa hàng tiện lợi."
        ]
      }
    ],
    faq: [
      {
        q: "Đi AREX hay bus rẻ hơn?",
        a: "Tàu thường AREX rẻ nhất, khoảng 4.750–5.350 won. Bus limousine 17.000 won đắt hơn nhưng không phải đổi tàu và dừng gần khách sạn hơn, nên với người mới đến lần đầu thì chênh lệch đó đáng trả."
      },
      {
        q: "Bay đêm thì đi được gì?",
        a: "Tàu express dừng khoảng 22:48, nên sau giờ đó bạn còn bus đêm và taxi. Bus đêm rẻ hơn taxi nhiều nhưng chạy theo tuyến cố định, hãy kiểm tra tuyến có dừng gần chỗ ở không trước khi ra bến."
      },
      {
        q: "Có cần đặt vé AREX trước không?",
        a: "Không bắt buộc, nhưng tàu express có ghế cố định và chỉ 30–50 phút một chuyến, nên đặt trước vào mùa cao điểm sẽ tránh phải chờ chuyến sau. Tàu thường thì không cần đặt, quẹt thẻ là lên."
      }
    ],
    sources: [
      {
        title: "Incheon Airport — Giá vé bus limousine vào Seoul",
        url: "https://www.airport.kr/bbs/ap_en/937/138233/artclView.do?layout=unknown"
      },
      {
        title: "Incheon Airport — Cước và phụ thu taxi",
        url: "https://www.airport.kr/ap_en/1515/subview.do"
      },
      {
        title: "Incheon Airport — Ga sân bay Seoul Station",
        url: "https://www.airport.kr/ap_en/1420/subview.do"
      },
      {
        title: "Hướng dẫn AREX Express và All-stop (9/2026)",
        url: "https://lacha.co.kr/korea-guide/ko/arex-express-vs-all-stop-ticket"
      }
    ]
  },
  {
    slug: "hoc-tieng-han-bao-lau-du-hoc",
    category: "du-hoc",
    title: "Học tiếng Hàn bao lâu để đủ TOPIK 3, 4 đi du học?",
    description: "Học tiếng Hàn bao lâu để đủ TOPIK 3 hoặc 4 đi du học? Lộ trình thực tế theo số giờ học, các mốc 6–12 tháng và nên học ở Việt Nam hay sang Hàn Quốc học tiếng.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Học tiếng Hàn bao lâu để đủ TOPIK 3 đi du học?",
        paragraphs: [
          "Với người mới bắt đầu, **6–12 tháng** là khoảng thời gian thực tế để đạt TOPIK 3, tuỳ cường độ. Học 4 giờ/ngày theo giáo trình của trường đại học Hàn thường mất khoảng **7–8 tháng**; học 2 giờ/ngày buổi tối thì thường cần 12–18 tháng."
        ]
      },
      {
        heading: "TOPIK 3 và TOPIK 4 khác nhau ở đâu?",
        paragraphs: [
          "TOPIK II tính trên 300 điểm: **120 điểm là cấp 3**, **150 điểm là cấp 4**. Không có điểm tối thiểu từng phần, nên bạn có thể bù phần yếu bằng phần mạnh.",
          "Cấp 3 đủ để vào phần lớn chương trình đại học tiếng Hàn và xin làm thêm hợp lệ. Cấp 4 là mốc an toàn hơn: nhiều trường top, ngành y dược và học bổng yêu cầu cấp 4, và bạn sẽ theo kịp bài giảng dễ hơn."
        ]
      },
      {
        heading: "Lộ trình theo giờ học, không theo cảm giác",
        paragraphs: [
          "Một học kỳ tiếng Hàn tại trường đại học Hàn thường là **10 tuần, 200 giờ**, học 4 giờ/ngày. Như vậy mỗi cấp tương đương 200 giờ lớp, và từ số 0 tới hết cấp 3 là khoảng **600 giờ** — tức 3 học kỳ, khoảng 7,5 tháng nếu học liên tục.",
          "Ở Hàn, học phí một học kỳ như vậy tại Học viện tiếng Hàn Yonsei là **1.860.000 won** (2026), chưa gồm giáo trình. Cộng sinh hoạt 750.000–1.000.000 won/tháng, 3 học kỳ tiêu tốn khoảng 8–10 triệu won.",
          "Ở Việt Nam, chi phí thấp hơn nhiều nhưng bạn phải tự tạo môi trường nói. Trung tâm tốt ở Hà Nội hoặc TP.HCM có thể đưa bạn tới TOPIK 3 trong 9–12 tháng với 3–4 buổi/tuần."
        ],
        table: {
          head: [
            "Cường độ",
            "Giờ học/tuần",
            "Thời gian tới TOPIK 3",
            "Ghi chú"
          ],
          rows: [
            [
              "Toàn thời gian tại Hàn (D-4)",
              "20 giờ",
              "~7,5 tháng",
              "3 học kỳ, 600 giờ"
            ],
            [
              "Trung tâm tại Việt Nam",
              "6–8 giờ",
              "9–12 tháng",
              "Rẻ hơn, cần tự luyện nói"
            ],
            [
              "Tự học + gia sư",
              "4–6 giờ",
              "12–18 tháng",
              "Dễ trượt mốc nếu không thi thử"
            ],
            [
              "Đã có TOPIK 2",
              "10–15 giờ",
              "4–6 tháng",
              "Chỉ cần luyện đề và viết"
            ]
          ]
        }
      },
      {
        heading: "Học ở Việt Nam hay sang Hàn học D-4?",
        paragraphs: [
          "Học tại Việt Nam rẻ và an toàn, nhưng thiếu môi trường nghe – nói. Nhiều bạn đạt TOPIK 3 ở nhà nhưng tháng đầu ở Hàn vẫn không hiểu giảng viên nói gì.",
          "Học D-4 tại Hàn cho bạn 4 giờ/ngày tiếp xúc tiếng Hàn, được ở trong môi trường học thuật và làm quen trường trước khi chuyển D-2. Đổi lại, chi phí cao gấp nhiều lần và hồ sơ D-4 cần chứng minh tài chính **10 triệu won gửi 6 tháng** ở vùng thủ đô.",
          "Lựa chọn hợp lý với đa số: học tới TOPIK 2 hoặc 3 ở Việt Nam, rồi sang Hàn một học kỳ D-4 để làm quen trước khi vào đại học."
        ]
      },
      {
        heading: "Ba sai lầm làm chậm lộ trình",
        paragraphs: [
          "Thứ nhất, học ngữ pháp mà không nói. TOPIK II có phần viết và nghe, nhưng phản xạ nói mới là thứ quyết định bạn sống được ở Hàn.",
          "Thứ hai, không thi thử theo thời gian thực. Nhiều bạn làm đề rời rạc rồi vào phòng thi mới biết mình không kịp 70 phút cho phần đọc.",
          "Thứ ba, đăng ký thi muộn. Mỗi năm chỉ có vài đợt và chỗ kín nhanh, nên hãy đặt mục tiêu thi sớm hơn kế hoạch một đợt để có lần thứ hai nếu cần."
        ]
      }
    ],
    faq: [
      {
        q: "Không biết gì có học được TOPIK 3 trong 6 tháng không?",
        a: "Có, nhưng cần học toàn thời gian khoảng 20 giờ/tuần và có giáo trình bài bản. Với 4 giờ/ngày, 600 giờ lớp tương đương khoảng 7,5 tháng, nên 6 tháng là mốc khá căng và thường phải học thêm ngoài giờ."
      },
      {
        q: "TOPIK 3 có đủ để xin học bổng không?",
        a: "Đủ để được xét ở nhiều trường, nhưng học bổng cao thường yêu cầu TOPIK 4 trở lên. Nếu mục tiêu là giảm học phí, hãy đặt mốc cấp 4 thay vì dừng ở cấp 3."
      },
      {
        q: "Nên thi TOPIK ở Việt Nam hay ở Hàn?",
        a: "Thi ở đâu cũng được công nhận. Ở Việt Nam rẻ hơn và bạn chủ động được lịch; ở Hàn có nhiều đợt hơn và gần trường. Điều quan trọng là chứng chỉ còn hạn khi nộp hồ sơ."
      }
    ],
    sources: [
      {
        title: "Học viện tiếng Hàn Yonsei — chương trình và học phí 2026",
        url: "https://www.yskli.com/course.php?mid=K01_01"
      },
      {
        title: "TOPIK — trang chính thức kỳ thi năng lực tiếng Hàn",
        url: "https://www.topik.go.kr/"
      },
      {
        title: "TOPIK — thang điểm từng cấp",
        url: "https://topikiq.com/guide/topik-levels-scores"
      },
      {
        title: "Đại sứ quán Hàn Quốc tại Việt Nam — hồ sơ D-4",
        url: "https://overseas.mofa.go.kr/vn-vi/brd/m_2156/view.do?seq=681710"
      }
    ]
  },
  {
    slug: "kaist-postech-du-hoc-sinh",
    category: "du-hoc",
    title: "KAIST và POSTECH: du học sinh được gì, mất gì?",
    description: "KAIST và POSTECH miễn toàn bộ học phí cho sinh viên quốc tế trúng tuyển, kèm 350.000 KRW mỗi tháng. Điều kiện xét tuyển, học phí và đời sống năm 2026.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Du học sinh có dễ vào KAIST và POSTECH?",
        paragraphs: [
          "Không dễ, nhưng phần thưởng rất rõ. Cả hai trường **miễn toàn bộ học phí cho sinh viên quốc tế trúng tuyển**; học phí niêm yết 2026 của KAIST là 3.433.000 KRW mỗi học kỳ, cộng 350.000 KRW sinh hoạt phí mỗi tháng.",
          "Cái khó nằm ở hồ sơ chứ không ở tiền: học bạ, thư giới thiệu, bài luận và đôi khi cả phỏng vấn. Cả hai trường tuyển rất ít, nên bạn nên chuẩn bị trước hạn ít nhất 9 tháng."
        ]
      },
      {
        heading: "Điều kiện và mốc thời gian",
        paragraphs: [
          "KAIST công bố hai đợt cho kỳ nhập học 2027: đợt sớm nộp 22/09–22/10/2026, đợt thường 10/11/2026–14/01/2027, theo giờ Hàn Quốc. Kết quả đợt thường có ngày 25/03/2027.",
          "Hồ sơ nộp trực tuyến, gồm bảng điểm, thư giới thiệu và bài luận. **Phỏng vấn chỉ diễn ra nếu trường yêu cầu**, nên đừng chuẩn bị như một vòng bắt buộc.",
          "POSTECH tổ chức tuyển sinh riêng, không dùng chung hồ sơ với KAIST. Bạn phải nộp hai bộ hồ sơ độc lập nếu muốn thử cả hai."
        ]
      },
      {
        heading: "Học phí và học bổng: con số thật",
        paragraphs: [
          "Bảng chi phí của KAIST ghi học phí 3.433.000 KRW/học kỳ, tức 6.866.000 KRW/năm. Bảo hiểm y tế quốc gia 76.390 KRW/tháng, ký túc xá 166.000 KRW/tháng cho phòng 2 người, ăn 5.000 KRW/bữa.",
          "Học bổng KAIST phủ học phí 8 học kỳ và trả 350.000 KRW/tháng. Điều kiện duy trì là **GPA trên 2,7/4,3 sau năm nhất**, nên đây là thứ cần theo dõi ngay từ học kỳ đầu.",
          "POSTECH cũng phủ toàn bộ học phí cho sinh viên quốc tế trúng tuyển, gia hạn tối đa 8 học kỳ nếu đạt tiêu chí của trường. Trang học bổng không công bố mức sinh hoạt phí cố định, nên đừng tính trước khoản này."
        ],
        table: {
          head: [
            "Khoản chi tại KAIST (2026)",
            "Mức"
          ],
          rows: [
            [
              "Học phí mỗi học kỳ",
              "3.433.000 KRW"
            ],
            [
              "Bảo hiểm y tế",
              "76.390 KRW/tháng"
            ],
            [
              "Ký túc xá (2 người/phòng)",
              "166.000 KRW/tháng"
            ],
            [
              "Suất ăn căn tin",
              "5.000 KRW/bữa"
            ],
            [
              "Sinh hoạt phí học bổng",
              "350.000 KRW/tháng"
            ]
          ]
        }
      },
      {
        heading: "Đời sống ở Daejeon và Pohang",
        paragraphs: [
          "KAIST nằm ở Daejeon, POSTECH ở Pohang. Cả hai là thành phố vừa, **chi phí thuê nhà ngoài thấp hơn Seoul** nhưng cơ hội làm thêm cũng ít hơn.",
          "Năm nhất hầu như ai cũng ở ký túc xá vì rẻ và gần phòng lab. Sang năm hai, một phần sinh viên chuyển ra căn hộ gần campus.",
          "Mùa đông ở Pohang lạnh và nhiều gió biển; Daejeon khô hơn nhưng đi Seoul thuận tiện. Cả hai đều không ồn ào như thủ đô."
        ]
      },
      {
        heading: "Ai nên chọn trường nào?",
        paragraphs: [
          "KAIST có danh mục ngành rộng hơn, mạnh về AI và bán dẫn. POSTECH nhỏ hơn, tập trung vào kỹ thuật và khoa học cơ bản, phù hợp nếu bạn thích lab chuyên sâu.",
          "**Đừng chọn theo thứ hạng.** Hãy đọc danh sách giáo sư và đề tài, vì học bổng như nhau nhưng môi trường nghiên cứu thì rất khác."
        ],
        items: [
          "Muốn nhiều lựa chọn ngành và thành phố lớn hơn: KAIST",
          "Muốn campus nhỏ, mật độ nghiên cứu cao: POSTECH",
          "Cần chắc chắn có học bổng từ năm nhất: cả hai, nhưng đọc kỹ điều kiện gia hạn"
        ]
      }
    ],
    faq: [
      {
        q: "KAIST có bắt buộc TOPIK không?",
        a: "Trang tuyển sinh quốc tế của KAIST không đặt TOPIK làm điều kiện bắt buộc; hồ sơ học thuật và năng lực tiếng Anh là trọng tâm. Nếu bạn muốn học bằng tiếng Hàn, hãy hỏi trực tiếp văn phòng tuyển sinh trước khi nộp."
      },
      {
        q: "Học bổng có bị cắt giữa chừng không?",
        a: "Có thể. KAIST yêu cầu GPA trên 2,7/4,3 sau năm nhất; POSTECH có tiêu chí gia hạn riêng cho từng loại học bổng. Đọc kỹ điều kiện trước khi nhận."
      },
      {
        q: "Có được làm thêm khi học KAIST hoặc POSTECH?",
        a: "Sinh viên D-2 được làm thêm trong giới hạn giờ của luật xuất nhập cảnh, nhưng lịch lab ở hai trường này rất nặng. Đừng lập ngân sách dựa vào thu nhập làm thêm."
      }
    ],
    sources: [
      {
        title: "KAIST – Cost of Attendance",
        url: "https://admission.kaist.ac.kr/intl-undergraduate/support/coa"
      },
      {
        title: "KAIST – KAIST Scholarship",
        url: "https://admission.kaist.ac.kr/intl-undergraduate/support/scholarships/kaist"
      },
      {
        title: "KAIST – Application Timeline",
        url: "https://admission.kaist.ac.kr/intl-undergraduate/application/ApplicationGuide/ApplicationTimeline"
      },
      {
        title: "POSTECH – Scholarship",
        url: "https://www.postech.ac.kr/eng/admission-aid/scholarship_information.do"
      }
    ]
  },
  {
    slug: "sky-truong-han-quoc-du-hoc-sinh",
    category: "du-hoc",
    title: "SKY với du học sinh: ngưỡng nào, học phí bao nhiêu?",
    description: "SNU học phí 2026 chỉ 2,44 triệu KRW/học kỳ, Yonsei và Korea University 3,8–5,4 triệu. Ngưỡng TOPIK 3, học bổng và cơ hội thật sự của du học sinh Hàn Quốc.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "SKY có đắt như bạn nghĩ?",
        paragraphs: [
          "Không hẳn. SNU là trường công nên học phí 2026 chỉ 2.442.000 KRW/học kỳ với nhân văn và 2.998.000 KRW với kỹ thuật. Yonsei và Korea University là tư thục, học phí cao gần gấp đôi: khoảng 3,8–5,4 triệu KRW mỗi học kỳ.",
          "Đổi lại, SKY có mạng lưới cựu sinh viên và quan hệ doanh nghiệp mà trường tỉnh không có. **Học phí chỉ là một phần của bài toán**, phần khó hơn là hồ sơ."
        ]
      },
      {
        heading: "Ngưỡng đầu vào: TOPIK 3 là mức tối thiểu",
        paragraphs: [
          "SNU yêu cầu TOPIK 3 trở lên hoặc chứng chỉ tiếng Anh tương đương. Yonsei cũng yêu cầu TOPIK 3, riêng Y khoa, Nha khoa, Dược và Điều dưỡng là TOPIK 5.",
          "Korea University đặt mức tối thiểu là TOPIK 3. Nhưng **đạt ngưỡng không có nghĩa là trúng tuyển**: suất cho sinh viên quốc tế rất ít so với số hồ sơ.",
          "Điểm học bạ, bài luận và hoạt động ngoại khóa quyết định phần lớn kết quả. Đừng nộp chỉ vì đã có TOPIK 3."
        ]
      },
      {
        heading: "Học phí 2026: bảng so sánh",
        paragraphs: [
          "Số dưới đây là học phí niêm yết một học kỳ, lấy từ bảng học phí chính thức 2026 của từng trường. Học kỳ đầu cao hơn vì có phí nhập học.",
          "Lưu ý: **du học sinh có thể đóng biểu riêng cao hơn** biểu trong nước, và các trường tư thục tăng nhóm này mỗi năm. Hãy xin bảng học phí quốc tế trước khi lập ngân sách."
        ],
        table: {
          head: [
            "Trường",
            "Ngành",
            "Học kỳ 1",
            "Từ học kỳ 2"
          ],
          rows: [
            [
              "SNU",
              "Nhân văn",
              "2.442.000",
              "2.442.000"
            ],
            [
              "SNU",
              "Kỹ thuật",
              "2.998.000",
              "2.998.000"
            ],
            [
              "Yonsei",
              "Nhân văn",
              "4.004.000",
              "3.809.000"
            ],
            [
              "Yonsei",
              "Kỹ thuật",
              "5.216.000",
              "5.021.000"
            ],
            [
              "Korea University",
              "Nhân văn",
              "4.059.000",
              "3.846.000"
            ],
            [
              "Korea University",
              "Kỹ thuật",
              "5.442.000",
              "5.229.000"
            ]
          ]
        }
      },
      {
        heading: "Học bổng: cửa nào thật?",
        paragraphs: [
          "Cả ba trường đều có học bổng cho sinh viên quốc tế, xét theo TOPIK và điểm học tập. Mức phủ từ miễn một phần đến toàn phần, nên **đọc điều kiện gia hạn** thay vì chỉ nhìn năm đầu.",
          "Học bổng GKS của chính phủ là đường khác, phủ cả sinh hoạt phí nhưng cạnh tranh hơn nhiều. Nếu không có GKS, hãy chuẩn bị tự túc ít nhất năm đầu."
        ]
      },
      {
        heading: "Cơ hội nào khác biệt thật?",
        paragraphs: [
          "Giá trị lớn nhất của SKY là **khả năng tiếp cận giáo sư, lab và kỳ thực tập**. Ba trường có quan hệ với các tập đoàn lớn, thứ mà trường tỉnh khó theo.",
          "Nhưng nếu mục tiêu là ở lại làm kỹ thuật với chi phí thấp, một trường quốc lập tỉnh hợp lý hơn. **Đừng chọn SKY chỉ vì cái tên.**"
        ]
      }
    ],
    faq: [
      {
        q: "TOPIK 3 có đủ vào SKY?",
        a: "Đủ để nộp, không đủ để chắc chắn. Hãy xem điểm chuẩn các năm trước của đúng ngành bạn chọn, vì mỗi ngành lấy một mức khác nhau."
      },
      {
        q: "SNU rẻ hơn thì dễ hơn?",
        a: "Không. Học phí thấp vì SNU là trường công lập, còn tỷ lệ chọi thuộc nhóm cao nhất Hàn Quốc."
      },
      {
        q: "Nên học tiếng Hàn ở đâu trước khi vào SKY?",
        a: "Học tại 어학당 của chính trường bạn nhắm tới giúp bạn quen campus và quy trình nộp hồ sơ, nhưng học phí ở Seoul cao hơn trường tỉnh."
      }
    ],
    sources: [
      {
        title: "SNU – 2026학년도 제1학기 등록금 일람표",
        url: "https://new.snu.ac.kr/webdata/uploads/kor/file/2026/02/2026_tuition.pdf"
      },
      {
        title: "Yonsei – 2026학년도 학부 등록금 명세표",
        url: "https://www.yonsei.ac.kr/sites/sc/down/2026_fee1.pdf"
      },
      {
        title: "Korea University – 2026학년도 대학 등록금 일람표",
        url: "https://www.korea.ac.kr/sites/ko/files/2026_Registration_fee(univ).pdf"
      },
      {
        title: "SNU Admissions – FAQ",
        url: "https://en.snu.ac.kr/admission/overview/faq/admission"
      }
    ]
  },
  {
    slug: "dai-hoc-quoc-lap-tinh-han-quoc",
    category: "du-hoc",
    title: "Đại học quốc lập ở tỉnh: rẻ hơn bao nhiêu, đánh đổi gì?",
    description: "Học phí Kangwon 2026 chỉ 1,71–2,31 triệu KRW/học kỳ; Chungnam và Jeonbuk đóng băng 18 năm. Ưu nhược điểm thật khi chọn đại học quốc lập ở các tỉnh Hàn Quốc.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Có nên học đại học quốc lập ở tỉnh?",
        paragraphs: [
          "Nên, nếu ưu tiên của bạn là chi phí. Học phí 2026 của Kangwon là 1.712.000 KRW/học kỳ với ngành nhân văn và 2.218.000 KRW với ngành kỹ thuật, chỉ khoảng một nửa so với mức của trường tư thục ở Seoul.",
          "Đổi lại, bạn sẽ ít lớp tiếng Anh hơn, ít việc làm thêm hơn và mạng lưới tuyển dụng mỏng hơn. **Bằng cấp vẫn là bằng đại học 4 năm**, giá trị pháp lý không khác."
        ]
      },
      {
        heading: "Học phí 2026 tại vài trường",
        paragraphs: [
          "Kangwon giữ nguyên học phí năm thứ 17 liên tiếp. Mức mỗi học kỳ: nhân văn 1.712.000, tự nhiên 2.100.000, kỹ thuật 2.218.000, nghệ thuật 2.309.000 KRW.",
          "Chungnam và Jeonbuk cũng đóng băng học phí 2026, năm thứ 18 liên tiếp. Con số theo ngành phải xem bảng của từng trường; **trung bình nhóm quốc lập là 4.265.841 KRW/năm** theo số liệu Study in Korea công bố, truy cập tháng 12/2026.",
          "Đây là mức niêm yết cho sinh viên trong nước. Sinh viên quốc tế có thể bị áp biểu riêng, nên hỏi văn phòng quốc tế trước khi tính toán."
        ],
        table: {
          head: [
            "Nhóm ngành tại Kangwon (2026)",
            "Học phí/học kỳ"
          ],
          rows: [
            [
              "Nhân văn – xã hội",
              "1.712.000 KRW"
            ],
            [
              "Khoa học tự nhiên",
              "2.100.000 KRW"
            ],
            [
              "Kỹ thuật",
              "2.218.000 KRW"
            ],
            [
              "Nghệ thuật – thể thao",
              "2.309.000 KRW"
            ]
          ]
        }
      },
      {
        heading: "Chi phí sống ở tỉnh",
        paragraphs: [
          "Nhà ở là khoản chênh lớn nhất. Ký túc xá của trường rẻ hơn một phòng trọ ở Seoul, và bạn không phải đặt cọc hàng chục triệu won.",
          "Ăn uống và đi lại cũng thấp hơn. **Nhưng đừng tính vào việc làm thêm ngay từ học kỳ đầu**, vì ở tỉnh số việc cho du học sinh rất ít.",
          "Nếu không có học bổng, hãy chuẩn bị ngân sách cho 12 tháng đầu, gồm hai học kỳ học phí và sinh hoạt phí. Con số này thay đổi theo thành phố và theo việc bạn ở ký túc xá hay thuê ngoài."
        ]
      },
      {
        heading: "Ưu điểm",
        paragraphs: [
          "Điểm mạnh rõ nhất là chi phí và sự dễ chịu trong sinh hoạt. Campus rộng, ký túc xá dễ xin và giáo sư dễ gặp hơn ở trường lớn."
        ],
        items: [
          "Học phí thấp, tăng chậm",
          "Ký túc xá dễ xin, giá rẻ",
          "Lớp nhỏ, giáo sư dễ tiếp cận",
          "Cạnh tranh học bổng nội bộ thấp hơn"
        ]
      },
      {
        heading: "Nhược điểm",
        paragraphs: [
          "Điểm yếu nằm ở cơ hội. Ít lớp dạy bằng tiếng Anh, ít doanh nghiệp đến tuyển và khoảng cách địa lý làm bạn khó đi phỏng vấn ở Seoul."
        ],
        items: [
          "Ít chương trình dạy bằng tiếng Anh",
          "Việc làm thêm ít",
          "Mạng lưới tuyển dụng mỏng",
          "Đi lại xa nếu muốn về Seoul cuối tuần"
        ]
      },
      {
        heading: "Chọn tỉnh nào?",
        paragraphs: [
          "Kangwon có campus chính ở Chuncheon, gần Seoul nhất trong ba trường. Chungnam nằm ở Daejeon, Jeonbuk ở Jeonju.",
          "**Đừng chọn theo tên tỉnh.** Hãy so ngành, giáo sư và học phí của đúng khoa bạn muốn, vì chênh lệch giữa các trường ở từng ngành hẹp là rất lớn."
        ]
      }
    ],
    faq: [
      {
        q: "Học phí trường quốc lập tỉnh có tăng không?",
        a: "Ba trường trên đều đóng băng hoặc giảm học phí nhiều năm: Kangwon 17 năm, Chungnam và Jeonbuk 18 năm tính đến 2026. Không có gì bảo đảm điều này sẽ tiếp tục."
      },
      {
        q: "Có học bổng cho du học sinh không?",
        a: "Có. Mỗi trường có chương trình riêng, thường dựa trên TOPIK và điểm học tập, nên hãy hỏi văn phòng quốc tế trước khi nộp."
      },
      {
        q: "Học ở tỉnh có khó xin việc làm thêm?",
        a: "Khó hơn Seoul rõ rệt. Nếu bạn cần thu nhập, hãy chọn trường gần khu công nghiệp hoặc thành phố lớn như Daejeon."
      }
    ],
    sources: [
      {
        title: "Pressian – 강원대학교, 2026학년도 등록금 17년째 동결",
        url: "https://pressian.com/pages/articles/2026012112542472398"
      },
      {
        title: "Study in Korea – Study Expenses in Korea",
        url: "https://www.studyinkorea.go.kr/en/plan/abroadExpenses.do"
      },
      {
        title: "충청뉴스 – 충남대, 2026학년도 등록금 동결",
        url: "https://www.ccnnews.co.kr/news/articleView.html?idxno=399625"
      },
      {
        title: "전라일보 – 전북대, 2026학년도 학부 등록금 동결",
        url: "http://www.jeollailbo.com/news/articleView.html?idxno=789231"
      }
    ]
  },
  {
    slug: "cao-dang-2-nam-han-quoc",
    category: "du-hoc",
    title: "Cao đẳng 2 năm ở Hàn Quốc: bằng gì, học phí bao nhiêu?",
    description: "Cao đẳng nghề Hàn Quốc học 2–3 năm, học phí tư thục trung bình 6,1 triệu KRW/năm. Cách liên thông lên đại học 4 năm và ai nên chọn con đường cao đẳng này.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Cao đẳng 2 năm ở Hàn Quốc là gì?",
        paragraphs: [
          "Đó là 전문대학, cấp bằng 전문학사 sau 2 năm; một số ngành như điều dưỡng hay phục hồi chức năng học 3 năm. Học phí trung bình toàn quốc là 6.109.570 KRW/năm với trường tư và 1.884.132 KRW/năm với trường công.",
          "Đây là đường hợp lý nếu bạn muốn học nghề, đi làm sớm hoặc dùng làm bàn đạp lên đại học 4 năm. Nó cũng phổ biến với người đã đi làm và muốn học lại một nghề."
        ]
      },
      {
        heading: "Bạn nhận được bằng gì?",
        paragraphs: [
          "Tốt nghiệp bạn có bằng 전문학사, tức bằng cao đẳng. **Đây không phải bằng đại học**, dù nhiều người vẫn gọi gộp là cao đẳng.",
          "Sau đó có hai lối: chuyển tiếp lên năm 3 của trường đại học 4 năm, hoặc học 전공심화과정 2 năm tại chính trường cao đẳng để lấy bằng cử nhân. Cả hai lối đều cần thêm 2 năm học.",
          "전공심화과정 được quy định trong Luật Giáo dục đại học và **cấp bằng tương đương bằng 4 năm**, nhưng chỉ mở ở một số ngành và một số trường. Nếu ngành bạn muốn không có chương trình này, hãy tính đến việc chuyển tiếp."
        ]
      },
      {
        heading: "Học phí so với đại học 4 năm",
        paragraphs: [
          "Cao đẳng tư thục không rẻ hơn đại học tư thục là bao, nhưng cao đẳng công lập rẻ hơn rất nhiều. Dưới đây là mức trung bình mỗi năm theo số liệu Study in Korea công bố, truy cập tháng 12/2026.",
          "Con số này là trung bình toàn quốc, chưa gồm phí nhập học và bảo hiểm. **Ngành y tế và nghệ thuật thường cao hơn mức trung bình** đáng kể."
        ],
        table: {
          head: [
            "Loại trường",
            "Học phí trung bình/năm"
          ],
          rows: [
            [
              "Cao đẳng công lập",
              "1.884.132 KRW"
            ],
            [
              "Cao đẳng tư thục",
              "6.109.570 KRW"
            ],
            [
              "Đại học 4 năm công lập",
              "4.265.842 KRW"
            ],
            [
              "Đại học 4 năm tư thục",
              "7.625.336 KRW"
            ]
          ]
        }
      },
      {
        heading: "Liên thông lên đại học: chuẩn bị gì?",
        paragraphs: [
          "Mỗi trường đặt điều kiện riêng về số tín chỉ, GPA và TOPIK. **Không có chuẩn chung toàn quốc**, nên hỏi văn phòng đào tạo của trường đích ngay từ năm nhất.",
          "Chuyển tiếp thường vào năm 3, không phải năm 1, nên bạn tiết kiệm 2 năm. Nhưng ngành đích phải gần với ngành đã học, nếu không bạn sẽ phải học lại nhiều môn. Hãy hỏi trường đích về số tín chỉ được chuyển đổi trước khi nộp."
        ]
      },
      {
        heading: "Ngành nào đáng học?",
        paragraphs: [
          "Nhóm ngành y tế và kỹ thuật thực hành có nhu cầu tuyển dụng ổn định nhất. Nhóm làm bếp, làm bánh và thiết kế phù hợp nếu bạn đã có tay nghề."
        ],
        items: [
          "Điều dưỡng, phục hồi chức năng, vệ sinh răng miệng (3 năm)",
          "Đầu bếp, làm bánh, pha chế",
          "CNTT, thiết kế, sản xuất thông minh",
          "Giáo dục mầm non"
        ]
      },
      {
        heading: "Ai phù hợp với con đường này?",
        paragraphs: [
          "Phù hợp nếu ngân sách hạn chế, bạn thích thực hành hơn lý thuyết và muốn đi làm trong 2–3 năm. Bạn cũng nên xác định rõ ngành trước khi nộp, vì đổi ngành sau năm nhất rất mất thời gian.",
          "Không phù hợp nếu bạn nhắm nghiên cứu, học thạc sĩ ngay hoặc cần bằng đại học cho một số chứng chỉ hành nghề đặc thù. Với hai nhóm này, con đường đại học 4 năm vẫn phù hợp hơn."
        ]
      }
    ],
    faq: [
      {
        q: "Bằng cao đẳng có được công nhận ở Việt Nam?",
        a: "Bằng do trường Hàn Quốc cấp, bạn cần làm thủ tục công nhận văn bằng tại Việt Nam nếu muốn dùng để học tiếp hoặc thi tuyển. Kiểm tra danh sách trường được công nhận trước khi nộp."
      },
      {
        q: "Học cao đẳng có xin được visa D-2 không?",
        a: "Có, chương trình cao đẳng dùng visa D-2-1. Thời hạn theo chương trình học và bạn phải gia hạn tại Hàn Quốc."
      },
      {
        q: "Có thể vừa học vừa làm không?",
        a: "Có, nhưng giới hạn giờ phụ thuộc trình độ tiếng Hàn và loại chương trình. Đừng tính thu nhập làm thêm vào kế hoạch tài chính năm đầu."
      }
    ],
    sources: [
      {
        title: "Study in Korea – Study Expenses in Korea",
        url: "https://www.studyinkorea.go.kr/en/plan/abroadExpenses.do"
      },
      {
        title: "K-Study Times – Vietnamese students and Korean junior colleges",
        url: "https://kstudytimes.kr/news/universities/2026/09/vietnam-korea-associate-degree-college-transfer-guide?lang=en"
      },
      {
        title: "배화여자대학교 – 2026학년도 학사학위 전공심화과정 모집요강",
        url: "https://ipsi.baewha.ac.kr/uploads/uploads/CONTENTS/site/enter/2026/02/20260202151513_u4rcj8H413Xjudn87K.pdf"
      }
    ]
  },
  {
    slug: "truong-ngon-ngu-han-quoc-chon",
    category: "du-hoc",
    title: "Chọn trường ngôn ngữ Hàn Quốc: học phí và cách chọn",
    description: "Học phí 어학당 2026 khoảng 1,5–1,9 triệu KRW mỗi kỳ 10 tuần. So sánh Yonsei và SNU, lịch học và tiêu chí chọn trường ngôn ngữ phù hợp nhất với mục tiêu của bạn.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Chọn trường ngôn ngữ: đừng chỉ nhìn học phí",
        paragraphs: [
          "Học phí một kỳ 10 tuần hiện dao động 1,5–1,9 triệu KRW: Yonsei 1.860.000 KRW, SNU 1.800.000 KRW buổi sáng và 1.650.000 KRW buổi chiều. Chênh lệch không lớn, nên **chọn theo mục tiêu và vị trí** quan trọng hơn.",
          "Cùng số tiền đó, bạn có thể học lớp đông ở trung tâm Seoul hoặc lớp nhỏ hơn ở trường tỉnh. Điều quyết định là bạn cần gì sau khóa học."
        ]
      },
      {
        heading: "Học phí và lịch học 2026",
        paragraphs: [
          "Yonsei KLI thu 1.860.000 KRW/học kỳ và 120.000 KRW phí xét hồ sơ không hoàn lại. Mỗi kỳ 10 tuần, 200 giờ, 4 kỳ/năm, học 5 ngày/tuần.",
          "SNU LEI có ba mức: buổi sáng 1.800.000, buổi chiều 1.650.000 và lớp nghiên cứu 1.450.000 KRW/học kỳ. **Buổi chiều rẻ hơn 150.000 KRW** nhưng kết thúc lúc 17:50, khó nhận ca làm buổi chiều.",
          "Cả hai đều chia 6 cấp theo TOPIK. Yonsei ghi rõ lớp dưới 11 người có thể không mở."
        ],
        table: {
          head: [
            "Trường",
            "Học phí/học kỳ",
            "Ghi chú"
          ],
          rows: [
            [
              "Yonsei KLI",
              "1.860.000 KRW",
              "+120.000 KRW phí hồ sơ"
            ],
            [
              "SNU LEI (sáng)",
              "1.800.000 KRW",
              ""
            ],
            [
              "SNU LEI (chiều)",
              "1.650.000 KRW",
              ""
            ],
            [
              "SNU LEI (nghiên cứu)",
              "1.450.000 KRW",
              ""
            ]
          ]
        }
      },
      {
        heading: "Chọn theo mục tiêu",
        paragraphs: [
          "Nếu mục tiêu là vào đại học ở Seoul, học 어학당 của chính trường đó có lợi: bạn quen campus, giáo viên và quy trình nộp hồ sơ. Điều này quan trọng nếu bạn định nộp hồ sơ đại học ngay sau khóa học.",
          "Nếu mục tiêu là lấy TOPIK nhanh với chi phí thấp, trường tỉnh rẻ hơn đáng kể. **Trung tâm tư nhân còn rẻ hơn nhưng không bảo lãnh được visa D-4.**"
        ],
        items: [
          "Nhắm SKY: KLI Yonsei hoặc LEI SNU",
          "Ngân sách thấp: 어학당 trường quốc lập tỉnh",
          "Cần lớp nhỏ, lịch linh hoạt: trung tâm tư nhân (không có D-4)"
        ]
      },
      {
        heading: "Những điều ít người nói",
        paragraphs: [
          "Học phí có thể tăng giữa chừng. SNU LEI ghi rõ nếu tăng, sinh viên phải đóng thêm dù đã thanh toán, nên hãy tính dư 5–10%.",
          "Các kỳ mùa xuân và mùa thu thường kín chỗ sớm, nhất là ở trường top. **Đừng chờ đến hạn cuối**, vì hệ thống đóng tự động và không nhận bổ sung.",
          "Chuyển trường sau khi nhập học rất khó: SNU LEI ghi rõ không thể chuyển sang cơ sở khác sau khi hủy nhập học. Chọn sai là mất một kỳ."
        ]
      },
      {
        heading: "Quy trình đăng ký",
        paragraphs: [
          "Nộp online, tải ảnh thẻ, hộ chiếu và bằng tốt nghiệp THPT. Yonsei yêu cầu công chứng theo **quốc gia phát hành giấy tờ**, không phải theo quốc tịch của bạn.",
          "Sau khi trúng tuyển, trường gửi giấy nhập học để bạn xin visa D-4. Giữ biên lai học phí và giấy tờ tài chính, vì hồ sơ visa sẽ cần."
        ]
      }
    ],
    faq: [
      {
        q: "Học 어학당 bao lâu thì lên được TOPIK 3?",
        a: "Không có câu trả lời chung: mỗi cấp thường gắn với một kỳ 10 tuần, và tốc độ phụ thuộc điểm xuất phát của bạn."
      },
      {
        q: "Có được chuyển từ D-4 sang D-2 không?",
        a: "Được, nếu bạn trúng tuyển đại học hoặc cao đẳng. Bạn cần giấy nhập học và hồ sơ tài chính để đổi tư cách lưu trú tại Hàn Quốc."
      },
      {
        q: "Nên chọn buổi sáng hay buổi chiều?",
        a: "Buổi sáng đắt hơn 150.000 KRW mỗi kỳ ở SNU nhưng kết thúc lúc 13:00, còn nguyên buổi chiều để tự học hoặc đi làm."
      }
    ],
    sources: [
      {
        title: "Yonsei KLI – Regular Program (2026 tuition)",
        url: "https://www.yskli.com/course.php?mid=E01_01"
      },
      {
        title: "SNU Language Education Institute – Registration",
        url: "https://lei.snu.ac.kr/mobile/kr/klec/regular/admission.jsp"
      },
      {
        title: "Yonsei KLI – 정규과정",
        url: "http://www.yskli.com/course.php?mid=K01_01"
      }
    ]
  },
  {
    slug: "doi-visa-d4-sang-d2",
    category: "du-hoc",
    title: "Đổi visa D-4 sang D-2: điều kiện, hồ sơ và thời điểm nộp",
    description: "Đang học tiếng Hàn và đã có thư nhập học? Xem điều kiện, hồ sơ, lệ phí 135.000 won và thời điểm nộp khi đổi visa D-4 sang D-2 ngay tại Hàn Quốc đúng hạn.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Có đổi được D-4 sang D-2 ngay tại Hàn Quốc không?",
        paragraphs: [
          "Có. Nếu bạn đang ở visa D-4-1 và đã trúng tuyển một chương trình cấp bằng, bạn nộp đổi trạng thái cư trú tại cục xuất nhập cảnh nơi mình ở, không cần bay về Việt Nam xin lại visa. Điều kiện là D-4 còn hạn, có thư nhập học và chứng minh được tài chính cho năm học đầu."
        ]
      },
      {
        heading: "Điều kiện cần có trước khi nộp",
        paragraphs: [
          "Cục xuất nhập cảnh xét ba thứ: bạn có được nhận thật không, bạn có tiền học không, và bạn có học tiếng đàng hoàng không. **Thiếu một trong ba, hồ sơ sẽ bị treo hoặc trả về.**"
        ],
        items: [
          "Còn thời hạn D-4 tại ngày nộp, chưa bị ghi nhận vi phạm xuất nhập cảnh.",
          "Có thư nhập học (표준입학허가서) do trường cấp, thường chỉ có giá trị 3 tháng.",
          "Chứng minh tài chính: sổ tiết kiệm hoặc xác nhận số dư mang tên bạn, có nguồn gốc rõ ràng.",
          "Tỷ lệ đi học của khóa tiếng đạt mức trường và cục yêu cầu; dưới 80% thường bị hỏi giải trình.",
          "Không đi làm thêm khi chưa có giấy cho phép của cục."
        ]
      },
      {
        heading: "Hồ sơ nộp đổi trạng thái",
        paragraphs: [
          "Danh sách dưới đây theo hướng dẫn của Phòng Đào tạo Sau đại học Đại học Yonsei cho sinh viên D-4 chuyển D-2. Mỗi trường có thể thêm bớt, nên hỏi phòng quốc tế trước khi đi."
        ],
        table: {
          head: [
            "Giấy tờ",
            "Lưu ý"
          ],
          rows: [
            [
              "Đơn xin đổi trạng thái + ảnh 3,5 x 4,5 cm",
              "Ảnh chụp trong 6 tháng, nền trắng"
            ],
            [
              "Hộ chiếu và thẻ cư trú D-4",
              "Nộp lại thẻ cũ, nhận thẻ mới"
            ],
            [
              "Thư nhập học chuẩn",
              "Còn trong 3 tháng kể từ ngày cấp"
            ],
            [
              "Giấy xác nhận đang học và bảng điểm khóa tiếng",
              "Trường có thể miễn nếu đã nhập dữ liệu lên FIMS"
            ],
            [
              "Giấy chứng minh chỗ ở",
              "Hợp đồng nhà, giấy xác nhận ký túc xá hoặc giấy cung cấp chỗ ở"
            ],
            [
              "Lệ phí",
              "135.000 won, đã gồm phí làm thẻ cư trú mới"
            ]
          ]
        }
      },
      {
        heading: "Nộp khi nào để không bị hở visa",
        paragraphs: [
          "Nộp trước ngày D-4 hết hạn và trước ngày khai giảng. Kinh nghiệm thực tế là **nộp sớm 1–2 tháng**, vì lịch hẹn trên HiKorea kín vào tháng 1–2 và tháng 7–8."
        ],
        items: [
          "Thời gian xử lý tại Yonsei được ghi là 5–6 tuần, tính cả ngày lễ.",
          "Trong lúc chờ, không được xuất cảnh Hàn Quốc.",
          "Nếu D-4 hết hạn trước ngày nhập học quá xa, bạn có thể phải về nước xin D-2 tại đại sứ quán."
        ]
      },
      {
        heading: "Rủi ro hay gặp và cách tránh",
        paragraphs: [
          "Phần lớn hồ sơ bị trả không phải vì thiếu giấy mà vì thứ tự và thời điểm. **Đi học chuyên cần đến ngày cuối khóa tiếng** là cách rẻ nhất để không mất một học kỳ."
        ],
        items: [
          "Đi học dưới 80% hoặc có môn F mà không có giải trình: nguy cơ bị từ chối.",
          "Chuyển nhà mà không khai báo trong 14 ngày: bị phạt và làm chậm hồ sơ.",
          "Số dư tài khoản tăng đột ngột ngay trước ngày nộp: bị yêu cầu giải trình nguồn tiền.",
          "Đi làm không phép trên D-4: có thể bị cấm đổi sang D-2."
        ]
      }
    ],
    faq: [
      {
        q: "Đổi D-4 sang D-2 có phải về Việt Nam không?",
        a: "Không, nếu bạn còn hạn D-4 và đã có thư nhập học. Bạn nộp tại cục xuất nhập cảnh nơi cư trú. Chỉ khi visa hết hạn trước ngày nhập học quá lâu thì mới phải về nước xin lại."
      },
      {
        q: "Mất bao lâu để có kết quả?",
        a: "Theo hướng dẫn của Đại học Yonsei, thời gian xử lý là 5–6 tuần kể từ ngày nộp, đã tính ngày lễ. Mùa cao điểm có thể lâu hơn, nên nộp sớm 1–2 tháng."
      },
      {
        q: "Đang chờ kết quả có được ra nước ngoài không?",
        a: "Không nên. Cả Yonsei và cục xuất nhập cảnh đều lưu ý không xuất cảnh cho đến khi hoàn tất, vì bạn đang không có thẻ cư trú hợp lệ để nhập cảnh lại."
      }
    ],
    sources: [
      {
        title: "Yonsei University – Change of Visa Status for Foreign Students (D4→D2)",
        url: "https://ghe.yonsei.ac.kr/graduate/board/notice.do?mode=download&articleNo=124554&attachNo=105610"
      },
      {
        title: "KR Campus – D-4 to D-2 Visa Change in Korea (2026)",
        url: "https://krcampus.net/guide/d4-to-d2"
      },
      {
        title: "Đại sứ quán Hàn Quốc tại Việt Nam – Hướng dẫn sử dụng giấy chứng nhận cấp visa (2026)",
        url: "https://overseas.mofa.go.kr/vn-ko/brd/m_2198/view.do?seq=1343482"
      }
    ]
  },
  {
    slug: "gia-han-visa-d2-han-quoc",
    category: "du-hoc",
    title: "Gia hạn visa D-2: nộp khi nào, giấy tờ, phí và lý do bị từ chối",
    description: "Gia hạn visa D-2 mở từ 4 tháng trước ngày hết hạn, phí 50.000–60.000 won. Xem giấy tờ cần nộp, thời gian xử lý và 4 lỗi thường gặp khiến hồ sơ bị từ chối.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Được nộp gia hạn từ lúc nào?",
        paragraphs: [
          "Theo HiKorea, bạn được nộp gia hạn từ **4 tháng trước ngày hết hạn cho đến đúng ngày hết hạn**. Nộp muộn bị phạt; nộp sớm quá cũng không được nhận. Đặt lịch trên HiKorea trước, vì tháng 2 và tháng 8 luôn kín chỗ."
        ]
      },
      {
        heading: "Giấy tờ cần chuẩn bị",
        paragraphs: [
          "Danh sách dưới đây theo hướng dẫn của Trung tâm Quốc tế Đại học Inha, áp dụng cho sinh viên D-2 đại học và sau đại học. Trường khác có thể yêu cầu thêm."
        ],
        items: [
          "Đơn xin gia hạn (không cần dán ảnh, trừ khi làm lại thẻ cư trú).",
          "Hộ chiếu và thẻ cư trú.",
          "Giấy xác nhận đang học.",
          "Bảng điểm; nếu có từ hai môn F trở lên phải kèm bản giải trình.",
          "Giấy xác nhận đã đóng học phí hoặc giấy chứng nhận học bổng.",
          "Giấy chứng minh chỗ ở có địa chỉ, tên người thuê và thời hạn thuê."
        ]
      },
      {
        heading: "Phí và thời gian xử lý",
        paragraphs: [
          "Nộp trực tiếp tốn **60.000 won**, nộp online qua HiKorea tốn **50.000 won**. Đây là mức Đại học Inha ghi trên trang hướng dẫn hiện hành, sát với biểu phí của Bộ Tư pháp."
        ],
        table: {
          head: [
            "Hình thức",
            "Phí",
            "Thời gian"
          ],
          rows: [
            [
              "Trực tiếp tại cục",
              "60.000 won",
              "2–3 tuần"
            ],
            [
              "Online trên HiKorea",
              "50.000 won",
              "2–3 tuần"
            ],
            [
              "Làm lại thẻ cư trú",
              "+30.000 won",
              "Theo lịch hẹn"
            ]
          ]
        }
      },
      {
        heading: "Vì sao hồ sơ bị từ chối",
        paragraphs: [
          "Lý do phổ biến nhất không phải giấy tờ giả mà là **học lực và dòng tiền**. Cục đọc bảng điểm, tỷ lệ đi học và sao kê cùng lúc, nên một môn F hay một khoản tiền lạ đều đủ để hồ sơ bị giữ."
        ],
        items: [
          "Điểm trung bình dưới 2.0 hoặc quá nhiều môn F mà không giải thích.",
          "Số dư không đủ, hoặc tiền do người khác chuyển vào sát ngày nộp.",
          "Vượt thời gian học chuẩn mà không có xác nhận của giáo sư hướng dẫn.",
          "Nộp sau ngày hết hạn: bị phạt tối thiểu 100.000 won và có thể bị yêu cầu xuất cảnh."
        ]
      },
      {
        heading: "Cách chuẩn bị để không phải chạy lại",
        paragraphs: [
          "Một buổi sáng ở phòng quốc tế là đủ nếu bạn biết xin gì. **Xin giấy xác nhận đang học, bảng điểm và biên lai học phí cùng lúc**, rồi kiểm tra địa chỉ trên hợp đồng nhà khớp với địa chỉ đã khai báo."
        ],
        items: [
          "Kiểm tra ngày hết hạn trên thẻ cư trú, không chỉ trên visa trong hộ chiếu.",
          "Nộp online trước ngày hết hạn ít nhất 1 ngày, vì hệ thống đóng ngoài giờ hành chính.",
          "Giữ 10.000.000 won trong tài khoản nếu bạn học vượt thời gian chuẩn, và đừng rút trước khi có kết quả."
        ]
      }
    ],
    faq: [
      {
        q: "Có được nộp gia hạn online không?",
        a: "Có. HiKorea có mục gia hạn cho người nước ngoài đã đăng ký, phí 50.000 won, rẻ hơn 10.000 won so với nộp trực tiếp. Hệ thống chỉ nhận file ảnh hoặc PDF nhỏ, nên scan rõ trước."
      },
      {
        q: "Nộp muộn một ngày có sao không?",
        a: "Có. Nộp sau ngày hết hạn bị phạt tối thiểu 100.000 won theo Đại học Inha, và khoản phạt tăng theo số ngày. Nếu đã trễ, đi nộp ngay chứ đừng chờ."
      },
      {
        q: "Đang chờ gia hạn có được về Việt Nam không?",
        a: "Không nên. Inha ghi rõ không được rời Hàn Quốc trước khi xử lý xong, vì bạn chưa có thẻ cư trú mới và có thể bị chặn nhập cảnh khi quay lại."
      }
    ],
    sources: [
      {
        title: "HiKorea – 체류기간연장 (gia hạn thời gian cư trú)",
        url: "http://www.hikorea.go.kr/info/InfoDatail.pt?CAT_SEQ=181&PARENT_ID=140"
      },
      {
        title: "Inha University – D-2 Visa (Student Visa) Extension",
        url: "https://www.inha.ac.kr/bbs/eng/243/24967/artclView.do"
      },
      {
        title: "GoKorea – Hướng dẫn gia hạn visa D-2 online",
        url: "https://go-korea.com/huong-dan-gia-han-visa-d-2-online"
      }
    ]
  },
  {
    slug: "kham-suc-khoe-visa-du-hoc-han",
    category: "du-hoc",
    title: "Khám sức khoẻ và xét nghiệm lao phổi cho visa du học Hàn Quốc",
    description: "Visa D-2, D-4 bắt buộc phải có giấy xét nghiệm lao phổi do bệnh viện được chỉ định cấp, hiệu lực 3 tháng. Xem nơi khám, chi phí và giấy tờ liên quan cần biết.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Có bắt buộc khám sức khoẻ không?",
        paragraphs: [
          "Bắt buộc là **giấy xét nghiệm lao phổi**, không phải giấy khám sức khoẻ tổng quát. Đại sứ quán Hàn Quốc tại Việt Nam yêu cầu giấy này với visa dài hạn trên 90 ngày, phải do bệnh viện trong danh sách chỉ định cấp, và chỉ có hiệu lực 3 tháng."
        ]
      },
      {
        heading: "Hai loại giấy, đừng lẫn",
        paragraphs: [
          "Nhiều bạn mang giấy khám tổng quát đến nộp và bị trả hồ sơ. **Giấy khám tổng quát là yêu cầu của trường, còn giấy lao là yêu cầu của đại sứ quán.**"
        ],
        table: {
          head: [
            "Tiêu chí",
            "Xét nghiệm lao",
            "Khám sức khoẻ tổng quát"
          ],
          rows: [
            [
              "Dùng để",
              "Xin visa dài hạn",
              "Nộp trường, tùy trường"
            ],
            [
              "Nơi khám",
              "Chỉ bệnh viện được chỉ định",
              "Bệnh viện bất kỳ"
            ],
            [
              "Nội dung",
              "Chụp X-quang phổi, có thể thêm xét nghiệm đờm",
              "Khám theo mẫu của trường"
            ],
            [
              "Hiệu lực",
              "3 tháng",
              "Thường 3–6 tháng"
            ]
          ]
        }
      },
      {
        heading: "Khám ở đâu",
        paragraphs: [
          "Danh sách bệnh viện do Đại sứ quán và các tổng lãnh sự quán công bố, chia theo khu vực nộp hồ sơ. Danh sách được cập nhật, nên gọi xác nhận trước khi đi."
        ],
        items: [
          "Miền Bắc: Bệnh viện Phổi Trung ương, Hồng Ngọc Yên Ninh, Hanoi Family Medical Practice.",
          "Miền Trung: Bệnh viện Phụ sản – Nhi Đà Nẵng, Bệnh viện Family Đà Nẵng.",
          "Miền Nam: Trung tâm Y khoa Phước An, Bệnh viện Đại học Y Dược TP.HCM.",
          "Chi phí tham khảo 120.000–500.000 đồng, tùy bệnh viện và có xét nghiệm đờm hay không."
        ]
      },
      {
        heading: "Hiệu lực và thời gian trả kết quả",
        paragraphs: [
          "Giấy lao có hiệu lực **3 tháng kể từ ngày cấp**, tính đến ngày nộp visa, không phải ngày bay. Vì vậy đừng đi khám quá sớm."
        ],
        items: [
          "Kết quả thường có sau 3–5 ngày làm việc.",
          "Xin 2–3 bản, song ngữ Việt – Anh, để dự phòng nộp trường.",
          "Mang hộ chiếu và căn cước, một số bệnh viện đòi thêm ảnh thẻ.",
          "Nếu X-quang có bất thường, bệnh viện sẽ chỉ định xét nghiệm đờm và thời gian lâu hơn."
        ]
      },
      {
        heading: "Sang Hàn rồi có phải khám lại không?",
        paragraphs: [
          "Không bắt buộc với mọi người, nhưng khi đổi trạng thái cư trú hoặc gia hạn, cục có thể yêu cầu giấy lao mới. Từ 2020, Hàn Quốc áp dụng yêu cầu này với công dân 35 nước có gánh nặng lao cao, trong đó có Việt Nam."
        ]
      }
    ],
    faq: [
      {
        q: "Giấy xét nghiệm lao dùng được bao lâu?",
        a: "3 tháng kể từ ngày cấp, theo bảng hiệu lực giấy tờ của Đại sứ quán Hàn Quốc tại Việt Nam. Tính theo ngày nộp visa, nên khám trước khi nộp khoảng 2–4 tuần là hợp lý."
      },
      {
        q: "Có được khám ở bệnh viện gần nhà không?",
        a: "Không. Đại sứ quán chỉ nhận giấy của bệnh viện nằm trong danh sách chỉ định, đăng kèm trên trang của đại sứ quán. Bệnh viện ngoài danh sách thì giấy không có giá trị."
      },
      {
        q: "Bị lao đã điều trị khỏi thì có xin được visa không?",
        a: "Được, nếu giấy thể hiện tình trạng hiện tại không còn lao hoạt động. Hàn Quốc quản lý ca bệnh chứ không cấm tuyệt đối người từng mắc lao; ca kháng thuốc mới bị hạn chế cư trú."
      }
    ],
    sources: [
      {
        title: "Đại sứ quán Hàn Quốc tại Việt Nam – Giấy tờ và hiệu lực giấy tờ visa (2026)",
        url: "https://overseas.mofa.go.kr/vn-ko/brd/m_2198/view.do?seq=1343482"
      },
      {
        title: "Gate Future – Khám sức khoẻ du học Hàn Quốc 2026",
        url: "https://gf.edu.vn/kham-suc-khoe-du-hoc-han-quoc"
      },
      {
        title: "Soo House – The TB test that can delay a Korean student visa",
        url: "https://landing.soohouse.app/blog/tuberculosis-test-student-visa-korea"
      }
    ]
  },
  {
    slug: "ly-lich-tu-phap-du-hoc-han-quoc",
    category: "du-hoc",
    title: "Lý lịch tư pháp cho hồ sơ du học Hàn Quốc: có cần không, xin ở đâu",
    description: "Visa du học D-2, D-4 thường không cần phiếu lý lịch tư pháp. Xem khi nào bắt buộc, xin phiếu số 2 ở đâu, lệ phí 200.000 đồng và cách hợp pháp hoá ra sao.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Du học Hàn Quốc có cần lý lịch tư pháp không?",
        paragraphs: [
          "Thường **không**. Danh sách hồ sơ D-2 và D-4 của Đại sứ quán Hàn Quốc tại Việt Nam chỉ gồm thư nhập học và giấy phép kinh doanh của trường, không có phiếu lý lịch tư pháp. Giấy này bắt buộc với diện kết hôn F-6 và một số diện lao động."
        ]
      },
      {
        heading: "Diện nào thật sự cần",
        paragraphs: [
          "Đừng làm trước rồi mới phát hiện không dùng đến. **Phiếu chỉ có hiệu lực 3 tháng**, nên chỉ làm khi giấy tờ của bạn nằm trong danh sách dưới đây."
        ],
        table: {
          head: [
            "Diện visa",
            "Có cần phiếu không"
          ],
          rows: [
            [
              "Du học D-2, D-4",
              "Không có trong danh sách"
            ],
            [
              "Kết hôn F-6-1, nuôi con F-6-2",
              "Có, bản gốc"
            ],
            [
              "Lao động E-8, E-9, E-10, H-2",
              "Có"
            ],
            [
              "Du lịch, thăm thân C-3",
              "Không"
            ]
          ]
        }
      },
      {
        heading: "Xin phiếu lý lịch tư pháp số 2 ở đâu",
        paragraphs: [
          "Bạn nộp tại công an tỉnh, thành phố nơi cư trú, hoặc nộp online qua Cổng dịch vụ công quốc gia. **Phí 200.000 đồng một lần một người, thời hạn 10 ngày** kể từ khi nhận hồ sơ hợp lệ."
        ],
        items: [
          "Mang hộ chiếu, căn cước và giấy tờ chứng minh nơi cư trú.",
          "Không dùng bản điện tử: từ 2026, đại sứ quán và KVAC chỉ nhận bản gốc có dấu đỏ và chữ ký tay.",
          "Có án tích thì phải dịch công chứng sang tiếng Hàn hoặc tiếng Anh; không có án tích thì miễn dịch."
        ]
      },
      {
        heading: "Hợp pháp hoá hay chỉ cần apostille",
        paragraphs: [
          "Nếu nộp cho cơ quan Hàn Quốc, từ **11/09/2026** phiếu lý lịch tư pháp Việt Nam chỉ cần chứng nhận apostille của Bộ Ngoại giao Việt Nam, không phải hợp pháp hoá lãnh sự tại đại sứ quán Hàn Quốc nữa."
        ],
        items: [
          "Apostille làm tại Bộ Ngoại giao hoặc cơ quan được uỷ quyền.",
          "Giấy do Hàn Quốc cấp muốn dùng ở Việt Nam thì xin apostille qua cổng apostille.go.kr.",
          "Luôn hỏi nơi nhận trước, vì yêu cầu có thể khác giữa đại sứ quán, KVAC và trường."
        ]
      },
      {
        heading: "Nếu bạn từng sống ở Hàn Quốc",
        paragraphs: [
          "Trường hợp này bạn cần giấy của cảnh sát Hàn Quốc, tên là 범죄·수사경력 회보서, không phải phiếu Việt Nam. **Xin qua Đại sứ quán Hàn Quốc tại Hà Nội hoặc Tổng Lãnh sự quán tại TP.HCM, miễn phí, khoảng 14 ngày làm việc.**"
        ]
      }
    ],
    faq: [
      {
        q: "Xin visa du học có phải nộp lý lịch tư pháp không?",
        a: "Theo danh sách hồ sơ của Đại sứ quán Hàn Quốc tại Việt Nam, D-2 và D-4 không yêu cầu phiếu lý lịch tư pháp. Bạn chỉ cần thư nhập học và giấy phép kinh doanh của trường."
      },
      {
        q: "Phiếu lý lịch tư pháp có hiệu lực bao lâu?",
        a: "Đại sứ quán chỉ nhận phiếu cấp trong vòng 3 tháng tính đến ngày nộp. Vì vậy đừng xin quá sớm, và nhớ rằng bản điện tử không được chấp nhận."
      },
      {
        q: "Có án tích thì có xin được visa du học không?",
        a: "Không có quy định cấm tuyệt đối, nhưng hồ sơ sẽ bị xét kỹ hơn và đại sứ quán có thể yêu cầu giải trình. Nếu giấy có án tích, bạn phải dịch công chứng và nộp kèm bản gốc."
      }
    ],
    sources: [
      {
        title: "Tự Do – Lý lịch tư pháp Hàn Quốc: phiếu số 2 và giấy của cảnh sát Hàn",
        url: "https://visahanquoc.com.vn/cam-nang/ly-lich-tu-phap-han-quoc"
      },
      {
        title: "Đại sứ quán Hàn Quốc tại Việt Nam – Giấy tờ visa theo diện (2026)",
        url: "https://overseas.mofa.go.kr/vn-ko/brd/m_2198/view.do?seq=1343482"
      },
      {
        title: "AZVLAW – Lệ phí xin cấp lý lịch tư pháp 2026",
        url: "https://azvlaw.vn/le-phi-xin-cap-ly-lich-tu-phap"
      }
    ]
  },
  {
    slug: "bao-lanh-tham-than-han-quoc",
    category: "du-hoc",
    title: "Bảo lãnh bố mẹ sang thăm du học sinh Hàn Quốc: visa nào, giấy tờ gì",
    description: "Bố mẹ sang thăm du học sinh thường đi diện C-3-1, ở tối đa 90 ngày mỗi lần. Xem giấy tờ hai phía, lệ phí, thời gian xử lý và lưu ý khi mời bố mẹ sang thăm.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Bố mẹ sang thăm được bao lâu?",
        paragraphs: [
          "Diện phổ biến là **C-3-1 thăm thân ngắn hạn**: ở tối đa 90 ngày mỗi lần, visa một lần có hiệu lực 3 tháng. Bố mẹ của sinh viên thạc sĩ hoặc tiến sĩ có thể xét diện F-1-15, thời hạn do cục xuất nhập cảnh quyết định; vợ/chồng và con nhỏ đi theo diện F-3."
        ]
      },
      {
        heading: "Chọn đúng diện trước khi làm hồ sơ",
        paragraphs: [
          "Chọn sai diện là lý do phổ biến khiến hồ sơ bị trả. **C-3-1 dành cho chuyến thăm ngắn, không được làm việc**, nên đừng xin ở dài rồi trông vào việc gia hạn."
        ],
        table: {
          head: [
            "Diện",
            "Ai đi được",
            "Thời gian"
          ],
          rows: [
            [
              "C-3-1",
              "Bố mẹ, người thân sang thăm",
              "Tối đa 90 ngày mỗi lần"
            ],
            [
              "F-1-15",
              "Bố mẹ sinh viên thạc sĩ, tiến sĩ",
              "Dài hạn, theo quyết định của cục"
            ],
            [
              "F-3",
              "Vợ/chồng, con chưa thành niên",
              "Theo visa của người chính"
            ]
          ]
        }
      },
      {
        heading: "Giấy tờ phía bạn, người mời",
        paragraphs: [
          "Bạn là người mời, nên giấy tờ của bạn quyết định nửa hồ sơ. **Thư mời phải ghi rõ mục đích, thời gian và ai trả tiền**, và bạn nên cam kết bảo đảm việc về nước."
        ],
        items: [
          "Thư mời bản gốc, có chữ ký, ghi rõ quan hệ và thời gian lưu trú.",
          "Giấy xác nhận đang học và bảng điểm hoặc thẻ sinh viên.",
          "Bản sao hộ chiếu và thẻ cư trú của bạn.",
          "Giấy chứng minh chỗ ở: hợp đồng nhà hoặc giấy xác nhận ký túc xá.",
          "Sao kê tài khoản nếu bạn đứng ra bảo lãnh chi phí."
        ]
      },
      {
        heading: "Giấy tờ phía bố mẹ",
        paragraphs: [
          "Phía Việt Nam chuẩn bị theo checklist của KVAC nơi nộp. **Giấy tờ chứng minh quan hệ là phần hay bị hỏi nhất**, nên dùng giấy khai sinh bản sao có tem của Bộ Tư pháp."
        ],
        items: [
          "Hộ chiếu còn hạn ít nhất 6 tháng, căn cước bản gốc và bản photo.",
          "Đơn xin visa theo mẫu, ảnh 3,5 x 4,5 cm nền trắng chụp trong 6 tháng.",
          "Giấy khai sinh của bạn hoặc sổ hộ khẩu, kèm bản dịch công chứng nếu cần.",
          "Chứng minh tài chính: sao kê 6 tháng, giấy xác nhận công việc hoặc đăng ký kinh doanh.",
          "Giấy xác nhận cư trú CT07 nếu nộp khác nơi thường trú."
        ]
      },
      {
        heading: "Phí, thời gian và điều dễ mất visa",
        paragraphs: [
          "Lệ phí visa ngắn hạn là **30 USD một lần, 50 USD nhiều lần**, cộng phí tiếp nhận 390.000 đồng nếu nộp qua KVAC. Thời gian xét thường 10–17 ngày làm việc."
        ],
        items: [
          "Không có dịch vụ xét nhanh, nên đừng sát ngày mới nộp.",
          "Hộ chiếu bị giữ trong thời gian xét, đừng lên kế hoạch đi nước khác.",
          "Ở quá 90 ngày hoặc đi làm bằng C-3-1 sẽ ảnh hưởng lần xin visa sau."
        ]
      }
    ],
    faq: [
      {
        q: "Bố mẹ có thể sang ở với tôi cả năm không?",
        a: "Không với C-3-1, vì diện này chỉ cho ở tối đa 90 ngày mỗi lần. Nếu bạn học thạc sĩ hoặc tiến sĩ, xem diện F-1-15; còn lại nên tính các chuyến thăm ngắn lặp lại."
      },
      {
        q: "Có cần thư mời của trường không?",
        a: "Không bắt buộc. Thư mời của chính bạn, kèm giấy xác nhận đang học và thẻ cư trú, là đủ để chứng minh bạn đang học hợp pháp tại Hàn Quốc."
      },
      {
        q: "Bao lâu thì có visa?",
        a: "Khoảng 10–17 ngày làm việc tùy nơi nộp và diện hồ sơ, theo thời gian thẩm tra của đại sứ quán và tổng lãnh sự quán công bố năm 2026. Hồ sơ thiếu giấy sẽ bị gọi bổ sung và kéo dài."
      }
    ],
    sources: [
      {
        title: "Tự Do – Visa thăm thân C-3-1: giấy tờ, phí, thời hạn",
        url: "https://visahanquoc.com.vn/thi-thuc/tham-than"
      },
      {
        title: "Đại sứ quán Hàn Quốc tại Việt Nam – Biểu phí và hiệu lực giấy tờ (2026)",
        url: "https://overseas.mofa.go.kr/vn-ko/brd/m_2198/view.do?seq=1343482"
      },
      {
        title: "K-Biz Visa – F-1 visiting and joining family visa",
        url: "https://www.kbizvisa.com/visas/f-1"
      }
    ]
  },
  {
    slug: "xin-phep-lam-them-han-quoc",
    category: "du-hoc",
    title: "Xin phép làm thêm ở Hàn Quốc: hồ sơ, nộp ở đâu, mất bao lâu",
    description: "Bạn phải xin phép làm thêm (시간제취업허가) trước khi đi làm: hồ sơ gồm hợp đồng, giấy xác nhận của trường; nộp trên HiKorea, xử lý khoảng 10 ngày, lệ phí 0 won.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Phải xin phép trước, không được làm trước",
        paragraphs: [
          "Bạn phải được trường xác nhận và cơ quan xuất nhập cảnh cấp phép làm thêm **trước ngày làm việc đầu tiên**. Hồ sơ chính gồm hộ chiếu, thẻ cư trú, hợp đồng lao động và giấy xác nhận của trường. Nộp trên HiKorea hoặc tại văn phòng xuất nhập cảnh; lệ phí **0 won**, xử lý khoảng **10 ngày**."
        ]
      },
      {
        heading: "Hồ sơ cần chuẩn bị theo thứ tự",
        paragraphs: [
          "Thứ tự quan trọng hơn số lượng giấy tờ: bạn cần có việc làm trước, sau đó mới xin trường xác nhận. **Hợp đồng lao động phải ghi rõ địa điểm, công việc, thời hạn, mức lương và số giờ mỗi tuần**; thiếu một mục là hồ sơ có thể bị yêu cầu bổ sung.",
          "Với D-4-1, bạn chỉ được nộp sau **6 tháng** kể từ ngày nhập cảnh hoặc ngày đổi tư cách cư trú. Sinh viên D-2 thường cần điểm trung bình học kỳ trước từ **2.0** trở lên theo thang điểm của trường."
        ],
        items: [
          "Hộ chiếu và thẻ cư trú (외국인등록증) còn hiệu lực",
          "Đơn xin phép hoạt động ngoài tư cách cư trú (통합신청서)",
          "Giấy xác nhận làm thêm của du học sinh (외국인 유학생 시간제취업 확인서), có chữ ký của bộ phận phụ trách du học sinh",
          "Hợp đồng lao động theo mẫu chuẩn, có chữ ký hai bên",
          "Bảng điểm hoặc giấy xác nhận chuyên cần của học kỳ trước",
          "Chứng chỉ TOPIK, KIIP hoặc Sejong nếu dùng để được tăng giờ",
          "Bản sao giấy đăng ký kinh doanh của chủ tuyển dụng"
        ]
      },
      {
        heading: "Nộp ở đâu và thời gian xử lý",
        paragraphs: [
          "Thời gian **10 ngày** là mức thông thường, không phải cam kết; hồ sơ thiếu hoặc ngành nghề cần kiểm tra có thể kéo dài tới **2 tháng**. Trong lúc chờ, bạn **không được bắt đầu làm việc**, kể cả khi hợp đồng đã ghi ngày bắt đầu.",
          "Lệ phí xin phép làm thêm cho D-2 và D-4-1 được miễn theo hướng dẫn của HiKorea. Nếu nộp trực tiếp, bạn nên đặt lịch trước trên HiKorea để tránh phải quay lại lần hai."
        ],
        table: {
          head: [
            "Cách nộp",
            "Nơi nộp",
            "Thời gian xử lý"
          ],
          rows: [
            [
              "Trực tuyến",
              "HiKorea → 전자민원 → 체류자격 외 활동허가",
              "Khoảng 10 ngày"
            ],
            [
              "Trực tiếp",
              "Văn phòng xuất nhập cảnh quản lý nơi ở, đặt lịch trước",
              "Khoảng 10 ngày"
            ],
            [
              "Trường hợp cần điều tra",
              "Văn phòng xuất nhập cảnh",
              "Tối đa 2 tháng"
            ]
          ]
        }
      },
      {
        heading: "Giấy phép dùng được bao lâu, đổi chỗ làm thì sao",
        paragraphs: [
          "Giấy phép gắn với **một địa điểm, một công việc và một khoảng thời gian cụ thể**, tối đa 1 năm và tối đa 2 nơi làm. Đổi chủ hoặc chuyển sang chi nhánh khác là phải xin phép lại trước khi đi làm.",
          "Nhiều bạn tưởng giấy phép cũ vẫn còn giá trị nên sang quán mới làm luôn; đây là **lao động không phép** và có thể bị phạt tới **30 triệu won** hoặc bị trục xuất. Hãy giữ một bản giấy phép trong điện thoại để chủ tuyển kiểm tra."
        ]
      },
      {
        heading: "Những lỗi khiến hồ sơ bị chậm hoặc bị trả",
        paragraphs: [
          "Nếu hồ sơ bị trả, bạn thường chỉ cần bổ sung giấy tờ chứ không mất quyền nộp lại. Tuy nhiên **thời gian chờ vẫn tính vào kế hoạch của bạn**, nên hãy chuẩn bị trước khi ký hợp đồng."
        ],
        items: [
          "Giấy đăng ký kinh doanh ghi 제조업 hoặc 건설업: hai ngành này bị hạn chế, dù bạn chỉ làm pha chế",
          "Ghi ngày bắt đầu làm việc quá sát ngày nộp; nên đặt sau ít nhất 2 tuần",
          "Làm quá số giờ đã được duyệt, kể cả làm thêm giờ tự nguyện",
          "Không khai đủ nơi làm thứ hai; giờ làm được cộng dồn giữa các nơi",
          "Có giấy xác nhận của trường nhưng thiếu chữ ký của người phụ trách"
        ]
      }
    ],
    faq: [
      {
        q: "Tôi có thể làm thêm trong lúc chờ kết quả không?",
        a: "Không. Bạn chỉ được bắt đầu sau khi nhận kết quả chấp thuận; làm trước bị coi là lao động không phép."
      },
      {
        q: "Lệ phí xin phép làm thêm là bao nhiêu?",
        a: "Với D-2 và D-4-1, lệ phí được miễn (0 won) theo hướng dẫn của HiKorea."
      },
      {
        q: "Đổi quán làm thêm có phải xin lại không?",
        a: "Có. Khi đổi chủ hoặc địa điểm, bạn phải xin giấy phép mới trước ngày làm việc đầu tiên ở nơi mới."
      }
    ],
    sources: [
      {
        title: "HiKorea - 유학생(D-2) 및 어학연수생(D-4-1) 시간제취업 허가",
        url: "https://www.hikorea.go.kr/cvlappl/cvlapplInfoR.pt?CAT_SEQ=2189"
      },
      {
        title: "법제처 찾기 쉬운 생활법령 - 시간제 취업(아르바이트)",
        url: "https://www.easylaw.go.kr/CSP/csp1/lifeLawDetail/getCurrentPagePdf.do?csmfldSeq=2853&itrfldNo=3&itritmNo=6&itrrlNo=1&lang=ko"
      },
      {
        title: "Study in Korea - 외국인유학생 취업 가이드북 (PDF)",
        url: "https://www.studyinkorea.go.kr/public/res/guide/employment_ko.pdf"
      }
    ]
  },
  {
    slug: "gioi-han-gio-lam-theo-topik",
    category: "du-hoc",
    title: "Giới hạn giờ làm thêm theo TOPIK và bậc học năm 2026",
    description: "Học đại học năm 1-2 cần TOPIK 3, năm 3-4 và sau đại học cần TOPIK 4 để được làm 25-30 giờ/tuần; chưa đủ chuẩn chỉ được 10-15 giờ/tuần, tùy vào bậc học.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Mức giờ phụ thuộc vào TOPIK, không chỉ vào bậc học",
        paragraphs: [
          "Với visa D-2, học đại học năm 1-2 cần **TOPIK 3**, năm 3-4 và sau đại học cần **TOPIK 4**. Đủ chuẩn, bạn được **25 giờ/tuần** (thạc sĩ, tiến sĩ 30 giờ) vào ngày thường; chưa đủ chỉ được **10 giờ/tuần** (sau đại học 15 giờ). Cuối tuần và ngày lễ không giới hạn nếu bạn thuộc diện đủ chuẩn."
        ]
      },
      {
        heading: "Bảng giờ chi tiết theo bậc học",
        paragraphs: [
          "Bảng dưới đây áp dụng cho năm **2026**. Cột **ưu tiên** áp dụng cho trường được công nhận (인증대학), sinh viên đạt điểm A học kỳ trước hoặc có TOPIK 5 trở lên. Mức này không tự động cộng vào giấy phép: con số trên giấy phép mới là mức bạn phải tuân theo."
        ],
        table: {
          head: [
            "Bậc học",
            "Chuẩn tiếng Hàn",
            "Chưa đủ chuẩn",
            "Đủ chuẩn (ngày thường)",
            "Ưu tiên (ngày thường)"
          ],
          rows: [
            [
              "D-4-1 học tiếng",
              "TOPIK 2 / KIIP 2",
              "10 giờ/tuần",
              "20 giờ/tuần",
              "25 giờ/tuần"
            ],
            [
              "Cao đẳng (전문학사)",
              "TOPIK 3 / KIIP 3",
              "10 giờ/tuần",
              "25 giờ/tuần",
              "30 giờ/tuần"
            ],
            [
              "Đại học năm 1-2",
              "TOPIK 3 / KIIP 3",
              "10 giờ/tuần",
              "25 giờ/tuần",
              "30 giờ/tuần"
            ],
            [
              "Đại học năm 3-4",
              "TOPIK 4 / KIIP 4",
              "10 giờ/tuần",
              "25 giờ/tuần",
              "30 giờ/tuần"
            ],
            [
              "Thạc sĩ, tiến sĩ",
              "TOPIK 4 / KIIP 4",
              "15 giờ/tuần",
              "30 giờ/tuần",
              "35 giờ/tuần"
            ]
          ]
        }
      },
      {
        heading: "Vì sao nơi ghi 20 giờ, nơi ghi 25 giờ",
        paragraphs: [
          "Bạn sẽ gặp cả hai con số vì quy định đã đổi từ **tháng 7/2023**: mức cơ bản của cao đẳng và đại học tăng từ 20 lên **25 giờ/tuần**. Các bài viết và biểu mẫu cũ vẫn còn 20 giờ, nên hãy đối chiếu với hướng dẫn mới nhất của trường.",
          "Một số trường được công nhận ghi thẳng 30 giờ cho đại học và 35 giờ cho sau đại học vì đã cộng sẵn mức ưu tiên. Nếu trường bạn không thuộc diện đó, con số đúng là 25 và 30."
        ]
      },
      {
        heading: "Cuối tuần, ngày lễ và kỳ nghỉ",
        paragraphs: [
          "Với D-2 đủ chuẩn tiếng Hàn, giờ làm **thứ Bảy, Chủ nhật, ngày lễ và kỳ nghỉ không bị giới hạn** theo quy định xuất nhập cảnh. Điều này không có nghĩa là được làm bất kỳ việc gì: địa điểm, công việc và thời hạn vẫn phải nằm trong giấy phép.",
          "D-4-1 **không** được hưởng quy tắc cuối tuần không giới hạn. Bạn phải giữ tổng giờ trong tuần, gồm cả thứ Bảy và Chủ nhật, không vượt mức 20 hoặc 10 giờ đã được duyệt.",
          "Nếu làm hai nơi, giờ được **cộng dồn** để tính mức tuần, không tính riêng từng chỗ. Hãy khai cả hai nơi khi xin phép."
        ]
      },
      {
        heading: "Các trường hợp đặc biệt dễ tính sai",
        paragraphs: [
          "Khi rơi vào các trường hợp này, đừng tự suy ra từ bảng; hãy hỏi bộ phận du học sinh và gọi **1345** để xác nhận trước khi ký hợp đồng. Đừng giả định mức giờ cũ vẫn đúng nếu bạn vừa đổi bậc học hoặc chuyển trường."
        ],
        items: [
          "Thạc sĩ, tiến sĩ đã học xong khóa học nhưng đang làm luận án: tối đa 30 giờ/tuần, không được hưởng quy tắc cuối tuần và kỳ nghỉ không giới hạn",
          "Sinh viên chưa có TOPIK nhưng học chương trình tiếng Anh: có thể dùng TOEFL iBT 71, IELTS 5.5 hoặc CEFR B2 thay thế",
          "Người học tiếng Hàn D-4-1: chỉ xin được sau 6 tháng, tính từ ngày nhập cảnh",
          "Sinh viên bị kéo dài thời gian học vì thiếu tín chỉ: không thuộc diện được cấp phép làm thêm"
        ]
      },
      {
        heading: "Vượt giờ bị xử lý thế nào",
        paragraphs: [
          "Làm quá giờ trong giấy phép bị coi là hoạt động ngoài tư cách cư trú, kể cả khi bạn chỉ vượt vài giờ. Hình phạt có thể lên tới **3 năm tù hoặc 30 triệu won**, kèm nguy cơ bị hủy visa và ảnh hưởng lần xin D-10 sau này.",
          "Chủ tuyển dụng cũng bị xử lý nếu thuê người không có giấy phép hoặc thuê quá giờ. Vì vậy hãy chủ động đưa giấy phép cho chủ xem và ghi đúng số giờ trong bảng chấm công."
        ]
      }
    ],
    faq: [
      {
        q: "TOPIK 3 có làm được 25 giờ không?",
        a: "Được, nếu bạn học năm 1-2 đại học hoặc cao đẳng. Năm 3-4 cần TOPIK 4."
      },
      {
        q: "Kỳ nghỉ hè có được làm full-time không?",
        a: "Với D-2 đủ chuẩn tiếng Hàn, quy định xuất nhập cảnh không đặt giới hạn giờ trong kỳ nghỉ; bạn vẫn phải làm đúng nơi và đúng công việc đã được duyệt."
      },
      {
        q: "Làm hai quán mỗi nơi 15 giờ có sao không?",
        a: "Có, vì tổng 30 giờ/tuần vượt mức 25 giờ của bậc đại học. Giờ làm được cộng dồn giữa các nơi."
      }
    ],
    sources: [
      {
        title: "법제처 찾기 쉬운 생활법령 - 시간제 취업 허용 시간 (2026년 11월 기준)",
        url: "https://www.easylaw.go.kr/CSP/csp1/lifeLawDetail/getCurrentPagePdf.do?csmfldSeq=2853&itrfldNo=3&itritmNo=6&itrrlNo=1&lang=ko"
      },
      {
        title: "Study in Korea - 외국인유학생 취업 가이드북 (PDF)",
        url: "https://www.studyinkorea.go.kr/public/res/guide/employment_ko.pdf"
      },
      {
        title: "동덕여자대학교 - 유학생 시간제 취업 허가 안내",
        url: "https://intl2.dongduk.ac.kr/bbs/board6/332114"
      },
      {
        title: "HiKorea - 시간제취업 허가 민원안내",
        url: "https://www.hikorea.go.kr/cvlappl/cvlapplInfoR.pt?CAT_SEQ=2189"
      }
    ]
  },
  {
    slug: "tim-viec-lam-them-han-quoc",
    category: "du-hoc",
    title: "Tìm việc làm thêm ở Hàn Quốc: kênh thật và lương tối thiểu 2026",
    description: "Ba kênh tìm việc làm thêm thực tế là Albamon, Daangn Jobs và bảng tin của trường; lương tối thiểu năm 2026 là 10.320 won/giờ, tức 2.156.880 won/tháng.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Kênh nào có việc thật và lương bao nhiêu",
        paragraphs: [
          "Ba kênh thực tế nhất là **Albamon**, **Daangn Jobs** và bảng tin hoặc trung tâm hỗ trợ việc làm của trường. Lương tối thiểu áp dụng từ **1/1/2026** là **10.320 won/giờ**, tương đương **2.156.880 won/tháng** với 209 giờ. Dù tìm ở đâu, bạn vẫn phải xin phép làm thêm trước khi bắt đầu."
        ]
      },
      {
        heading: "Ba kênh nên thử trước",
        paragraphs: [
          "Đừng bỏ qua **việc trong trường**: thư viện, phòng lab, lễ tân ký túc xá thường trả đúng luật và linh hoạt với lịch học. Những việc này cũng ít khi yêu cầu tiếng Hàn ở mức cao."
        ],
        items: [
          "**Albamon (알바몬)**: nhiều việc quán ăn, cafe, cửa hàng; lọc theo khu vực và mức lương theo giờ",
          "**Daangn Jobs (당근알바)**: việc gần nhà, ca ngắn, tuyển gấp; phù hợp khi mới đến và chưa có kinh nghiệm",
          "**Bảng tin trường và văn phòng du học sinh**: việc trong trường, trợ giảng, dịch thuật, sự kiện; ít bị lừa hơn tin đăng tự do",
          "**Nhóm Facebook, KakaoTalk của người Việt**: nhanh nhưng nhiều tin trả tiền mặt, không hợp đồng"
        ]
      },
      {
        heading: "Lương tối thiểu 2026 và cách tính",
        paragraphs: [
          "Mức **10.320 won/giờ** áp dụng cho mọi ngành, không phân biệt quốc tịch hay loại hợp đồng. Nếu chủ trả thấp hơn, bạn có quyền từ chối và báo cho trung tâm lao động địa phương.",
          "Ngoài lương giờ, người làm đủ **15 giờ/tuần** tại nơi có từ 5 nhân viên có thể được hưởng **주휴수당** (phụ cấp ngày nghỉ tuần). Khoản này tính thêm, không thay thế lương giờ."
        ],
        table: {
          head: [
            "Năm",
            "Lương theo giờ",
            "Lương tháng (209 giờ)"
          ],
          rows: [
            [
              "2026",
              "10.320 won",
              "2.156.880 won"
            ],
            [
              "2027",
              "10.700 won",
              "2.236.300 won"
            ]
          ]
        }
      },
      {
        heading: "Đọc tin tuyển dụng để tránh bẫy",
        paragraphs: [
          "Một dấu hiệu đáng tin là chủ tuyển **hỏi lại giấy phép làm thêm** trước khi nhận. Người hiểu luật thường không muốn thuê lao động không giấy phép vì họ cũng bị phạt."
        ],
        items: [
          "Tin ghi 월급 cao bất thường nhưng không ghi giờ: hỏi ngay tổng giờ mỗi tuần",
          "Yêu cầu làm thử không lương: không đúng luật nếu bạn đã làm việc thực tế",
          "Trả tiền mặt, không hợp đồng: bạn mất quyền khiếu nại và dễ bị coi là làm không phép",
          "Việc giao hàng, xây dựng, sản xuất: phần lớn bị cấm với du học sinh",
          "Quán quá xa nơi ở: hồ sơ có thể bị từ chối vì lý do khoảng cách"
        ]
      },
      {
        heading: "Từ tin đăng đến ngày đầu đi làm",
        paragraphs: [
          "Thời gian từ lúc nộp đến lúc có kết quả thường khoảng **10 ngày**, nên hãy chọn ngày bắt đầu cách ngày nộp ít nhất hai tuần. Nhiều chủ tuyển chấp nhận chờ nếu bạn nói rõ từ đầu."
        ],
        items: [
          "Gọi hoặc nhắn tin, hỏi rõ giờ, lương, công việc và ngày bắt đầu",
          "Xin địa chỉ và tên chủ để kiểm tra khoảng cách, ngành đăng ký kinh doanh",
          "Ký hợp đồng lao động theo mẫu chuẩn, giữ một bản",
          "Đưa hợp đồng cho bộ phận du học sinh xác nhận",
          "Nộp hồ sơ trên HiKorea hoặc tại văn phòng xuất nhập cảnh",
          "Chỉ bắt đầu sau khi nhận kết quả chấp thuận"
        ]
      }
    ],
    faq: [
      {
        q: "Tôi chưa có TOPIK có tìm được việc không?",
        a: "Có, nhưng nên chọn việc ít giao tiếp như phụ bếp, xếp hàng, dọn dẹp; bạn vẫn chỉ được làm 10 giờ/tuần nếu chưa đủ chuẩn tiếng Hàn."
      },
      {
        q: "Lương 10.320 won là trước hay sau thuế?",
        a: "Là lương gộp trước thuế. Thuế và bảo hiểm, nếu có, được trừ theo hợp đồng và quy định."
      },
      {
        q: "Có được nhận lương tiền mặt không?",
        a: "Có thể, nhưng bạn nên yêu cầu hợp đồng và bảng lương để chứng minh giờ làm, tránh tranh chấp."
      }
    ],
    sources: [
      {
        title: "최저임금위원회 - 연도별 최저임금 결정현황",
        url: "https://www.minimumwage.go.kr/minWage/policy/decisionMain.do"
      },
      {
        title: "Albamon - 알바 구인구직",
        url: "https://www.albamon.com/"
      },
      {
        title: "당근알바 - 동네 단기 알바",
        url: "https://jobs.daangn.com/"
      },
      {
        title: "JOBPLOY - 2026년 외국인 유학생 시간제 취업 허가 가이드",
        url: "https://www.jobploy.kr/ko/content/2026-international-student-part-time-work-permit-guide"
      }
    ]
  },
  {
    slug: "thuc-tap-du-hoc-sinh-han-quoc",
    category: "du-hoc",
    title: "Thực tập khi du học Hàn Quốc có tính là làm thêm không?",
    description: "Thực tập thuộc học kỳ thực tập chuẩn hoặc bắt buộc theo luật thì không cần xin phép làm thêm; thực tập ngoài chương trình vẫn phải xin phép và bị tính vào giờ.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Khi nào thực tập không bị tính là làm thêm",
        paragraphs: [
          "Nếu thực tập là **현장실습 bắt buộc theo luật** hoặc thuộc **học kỳ thực tập chuẩn (표준현장실습학기제)** của Bộ Giáo dục, bạn **không cần xin phép làm thêm** và không bị tính vào hạn 25 giờ. Thực tập ngoài chương trình, có lương, vẫn phải xin phép như một việc làm thêm bình thường."
        ]
      },
      {
        heading: "Ba loại thực tập, ba cách xử lý",
        paragraphs: [
          "Ranh giới nằm ở **hợp đồng và tín chỉ**, không nằm ở tên gọi. Cùng một công ty, nếu trường ký hợp đồng thực tập và cấp tín chỉ thì là học phần; nếu bạn tự nộp đơn và nhận lương theo giờ thì là việc làm thêm."
        ],
        table: {
          head: [
            "Loại thực tập",
            "Ví dụ",
            "Cần xin phép?",
            "Tính vào giờ làm thêm?"
          ],
          rows: [
            [
              "Bắt buộc theo luật hoặc học kỳ thực tập chuẩn",
              "Thực tập tốt nghiệp có tín chỉ, trường ký hợp đồng với doanh nghiệp",
              "Không",
              "Không"
            ],
            [
              "Thực tập chuyên ngành trong kỳ nghỉ",
              "Thực tập tại công ty đúng ngành vào hè hoặc đông",
              "Có",
              "Có, theo giấy phép"
            ],
            [
              "Việc làm thêm ngoài chương trình",
              "Làm quán cafe, cửa hàng, văn phòng",
              "Có",
              "Có"
            ]
          ]
        }
      },
      {
        heading: "Học kỳ thực tập chuẩn là gì",
        paragraphs: [
          "Đây là chương trình thực tập **có tín chỉ, theo gói học kỳ**, được trường tổ chức theo quy định của Bộ Giáo dục. Sinh viên quốc tế tham gia được hưởng điều kiện như sinh viên Hàn Quốc, không phải xin giấy phép làm thêm riêng.",
          "Điều kiện quan trọng là **trường phải đứng tên**: có hợp đồng giữa trường và doanh nghiệp, có người phụ trách, có báo cáo và đánh giá. Nếu bạn tự tìm công ty rồi xin trường công nhận sau, hãy hỏi văn phòng du học sinh xem có được xếp vào diện này không."
        ]
      },
      {
        heading: "Thực tập có lương và chuyển sang việc chính thức",
        paragraphs: [
          "Thực tập có lương vẫn có thể không cần giấy phép làm thêm nếu nằm trong học kỳ thực tập chuẩn. Tuy nhiên, **mức trả và cách trả phải ghi trong hợp đồng thực tập**, không phải hợp đồng lao động theo giờ.",
          "Nếu công ty muốn giữ bạn làm chính thức sau tốt nghiệp, bạn không được tiếp tục làm bằng visa D-2. Cần chuyển sang **D-10** để tìm việc hoặc **E-7** nếu đã có hợp đồng, và chỉ bắt đầu làm khi visa mới được cấp.",
          "Thực tập trong kỳ nghỉ tại doanh nghiệp đúng chuyên ngành được phép từ **tháng 7/2023**, nhưng vẫn cần giấy phép làm thêm và phải nằm trong thời gian cư trú còn hiệu lực. Nếu công ty không ký hợp đồng thực tập với trường, hãy xin phép như việc làm thêm bình thường."
        ]
      },
      {
        heading: "Giấy tờ trường thường yêu cầu",
        paragraphs: [
          "Hãy giữ **bản scan hợp đồng và bảng chấm công** cho đến khi kết thúc chương trình. Khi xin D-10 hoặc E-7, kinh nghiệm thực tập đúng chuyên ngành là phần được hỏi nhiều nhất."
        ],
        items: [
          "Đơn đăng ký học phần thực tập, có xác nhận của khoa",
          "Hợp đồng thực tập giữa trường và doanh nghiệp, ghi rõ thời gian, công việc, người hướng dẫn",
          "Giấy xác nhận đăng ký kinh doanh của doanh nghiệp",
          "Bảo hiểm tai nạn hoặc bảo hiểm thực tập theo yêu cầu của trường",
          "Báo cáo tuần và báo cáo kết thúc thực tập"
        ]
      }
    ],
    faq: [
      {
        q: "Thực tập không lương có phải xin phép không?",
        a: "Nếu là học phần bắt buộc hoặc học kỳ thực tập chuẩn, không. Nếu bạn tự làm ngoài chương trình, vẫn cần giấy phép làm thêm dù không nhận lương."
      },
      {
        q: "Thực tập có được tính vào 25 giờ/tuần không?",
        a: "Thực tập thuộc học kỳ chuẩn thì không tính. Thực tập ngoài chương trình được tính như giờ làm thêm và phải nằm trong hạn cho phép."
      },
      {
        q: "Có được ở lại công ty thực tập làm việc luôn không?",
        a: "Không với visa D-2. Bạn phải đổi sang D-10 hoặc E-7 trước ngày làm việc chính thức đầu tiên."
      }
    ],
    sources: [
      {
        title: "법무부 - 유학생 비자제도 개선 보도자료 (현장실습 허가 면제)",
        url: "https://www.moj.go.kr/bbs/moj/182/455427/download.do"
      },
      {
        title: "Study in Korea - 외국인유학생 취업 가이드북 (PDF)",
        url: "https://www.studyinkorea.go.kr/public/res/guide/employment_ko.pdf"
      },
      {
        title: "HiKorea - 시간제취업 허가 민원안내",
        url: "https://www.hikorea.go.kr/cvlappl/cvlapplInfoR.pt?CAT_SEQ=2189"
      }
    ]
  },
  {
    slug: "viec-lam-sau-tot-nghiep-d10",
    category: "du-hoc",
    title: "Visa D-10 sau tốt nghiệp: điều kiện, thời hạn và đường sang E-7",
    description: "D-10 cho bạn ở lại tìm việc 1 năm mỗi lần, tối đa 3 năm; cần bằng đại học và công việc thuộc E-1 đến E-7, sau đó bạn phải đổi sang E-7 trước ngày đi làm.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "D-10 là gì và dùng được bao lâu",
        paragraphs: [
          "D-10 là visa **tìm việc sau tốt nghiệp**, cho phép bạn ở lại Hàn Quốc để dự tuyển vào các vị trí thuộc **E-1 đến E-7**. Từ **29/10/2025**, mỗi lần cấp được **1 năm** và tổng thời gian tối đa là **3 năm**, thay cho mức 6 tháng và 2 năm trước đây."
        ]
      },
      {
        heading: "Điều kiện xin D-10",
        paragraphs: [
          "Hồ sơ thường gồm hộ chiếu, thẻ cư trú, bằng tốt nghiệp, bảng điểm, kế hoạch tìm việc và giấy tờ chứng minh tài chính. **Nộp trước khi visa D-2 hết hạn**, tốt nhất là từ 1-2 tháng trước ngày tốt nghiệp dự kiến."
        ],
        items: [
          "Có bằng cao đẳng trở lên, bao gồm bằng do trường Hàn Quốc cấp",
          "Công việc muốn ứng tuyển thuộc nhóm E-1 đến E-7 và phù hợp với chuyên ngành",
          "Điểm tối thiểu 60/190, trong đó điểm cơ bản phải đạt 20, trừ các trường hợp được miễn",
          "Miễn chấm điểm: tốt nghiệp trường Hàn Quốc trong vòng 3 năm và có TOPIK 4 trở lên",
          "Chứng minh khả năng tài chính trong thời gian tìm việc"
        ]
      },
      {
        heading: "Thay đổi từ 29/10/2025",
        paragraphs: [
          "Thay đổi giúp bạn có thêm thời gian tìm việc mà không phải gia hạn quá nhiều lần. Tuy nhiên **không phải ai cũng được 3 năm**: thời hạn thực tế phụ thuộc vào điểm, loại bằng và lịch sử cư trú, nên hãy đọc kỹ kết quả cấp phép."
        ],
        table: {
          head: [
            "Nội dung",
            "Trước 29/10/2025",
            "Từ 29/10/2025"
          ],
          rows: [
            [
              "Thời hạn mỗi lần cấp",
              "6 tháng",
              "1 năm"
            ],
            [
              "Tổng thời gian tối đa",
              "2 năm",
              "3 năm"
            ],
            [
              "Thực tập tại một công ty",
              "Tối đa 6 tháng",
              "Tối đa 1 năm"
            ],
            [
              "Tổng thời gian thực tập",
              "Tối đa 1 năm",
              "Không giới hạn cộng dồn"
            ]
          ]
        }
      },
      {
        heading: "Được làm gì khi còn D-10",
        paragraphs: [
          "Nếu nhận được việc, bạn phải **đổi sang E-7 trước ngày làm việc đầu tiên**. Làm việc khi còn D-10 bị coi là làm việc không phép, dù công ty đã đồng ý nhận bạn."
        ],
        items: [
          "Dự tuyển, phỏng vấn, tham gia hội chợ việc làm",
          "Thực tập tại doanh nghiệp trong thời hạn được ghi trên visa",
          "Học thêm khóa kỹ năng hoặc ôn TOPIK",
          "**Không** được ký hợp đồng lao động chính thức và đi làm",
          "**Không** được tự mở cửa hàng hoặc kinh doanh kiếm lời"
        ]
      },
      {
        heading: "Chuyển sang E-7: điều kiện thực tế",
        paragraphs: [
          "E-7 là visa làm việc theo hợp đồng, yêu cầu **công việc đúng chuyên ngành** và **công ty bảo lãnh**. Với E-7-1, bạn cần bằng đại học phù hợp cộng ít nhất **1 năm kinh nghiệm**, hoặc bằng thạc sĩ trở lên; sinh viên tốt nghiệp trường Hàn Quốc có thể được miễn yêu cầu kinh nghiệm trong một số trường hợp.",
          "Mức lương cơ bản tối thiểu cho E-7-1 năm **2026** là **31.120.000 won/năm**. Con số này chỉ tính lương cơ bản và phụ cấp cố định, không gồm tiền ăn, đi lại hay thưởng.",
          "Hồ sơ cần hợp đồng lao động, bằng tốt nghiệp đã hợp pháp hóa, giấy đăng ký kinh doanh của công ty, báo cáo tài chính và tờ khai thuế. Thời gian xử lý thường vài tuần, nên hãy chuẩn bị trước khi D-10 hết hạn."
        ]
      },
      {
        heading: "Chuẩn bị từ khi còn đi học",
        paragraphs: [
          "Đừng chờ đến ngày tốt nghiệp mới làm hồ sơ. **Càng sớm có D-10, bạn càng có thời gian phỏng vấn**, và khoảng trống visa là lỗi khó sửa nhất khi xin việc."
        ],
        items: [
          "Thi TOPIK 4 trước năm cuối; đây là điều kiện miễn điểm phổ biến nhất",
          "Làm thực tập đúng chuyên ngành để có kinh nghiệm ghi trong CV",
          "Lưu bảng điểm, giấy xác nhận thực tập và thư giới thiệu của giáo sư",
          "Theo dõi hạn visa D-2 và nộp D-10 trước khi hết hạn ít nhất 1 tháng"
        ]
      }
    ],
    faq: [
      {
        q: "Tốt nghiệp cao đẳng có xin D-10 được không?",
        a: "Được. Bằng cao đẳng hoặc đại học do trường Hàn Quốc cấp đều đủ điều kiện học vấn."
      },
      {
        q: "D-10 có được làm thêm không?",
        a: "D-10 không phải visa làm việc, nên bạn không được ký hợp đồng chính thức. Việc làm thêm chỉ được phép khi cơ quan xuất nhập cảnh cấp phép riêng, hãy hỏi 1345 trước."
      },
      {
        q: "Có việc rồi mới xin E-7 được không?",
        a: "Bạn cần có hợp đồng lao động trước, sau đó công ty và bạn nộp hồ sơ đổi sang E-7. Không được đi làm trước khi E-7 được cấp."
      }
    ],
    sources: [
      {
        title: "KBS World - 외국인 유학생 구직(D-10) 비자 제도 개선, 체류 3년으로 확대",
        url: "https://world.kbs.co.kr/service/contents_view.htm?lang=k&menu_cate=lifestyle&id=&board_seq=463139"
      },
      {
        title: "Study in Korea - 외국인유학생 취업 가이드북 (PDF)",
        url: "https://www.studyinkorea.go.kr/public/res/guide/employment_ko.pdf"
      },
      {
        title: "법무부 - 2026년 특정활동(E-7) 체류자격 임금요건 기준 공고",
        url: "https://www.moj.go.kr/bbs/moj/184/601893/artclView.do"
      },
      {
        title: "Seoulstart - D-10 구직비자 가이드 (2025년 10월 개정 반영)",
        url: "https://seoulstart.com/ko/guides/d-10-visa-guide"
      }
    ]
  },
  {
    slug: "doi-visa-e7-sau-tot-nghiep",
    category: "du-hoc",
    title: "Đổi visa E-7 sau tốt nghiệp: điều kiện, ngành nghề, hồ sơ 2026",
    description: "Từ D-2 hay D-10 sang E-7 sau tốt nghiệp: cần hợp đồng đúng mã nghề, lương từ 31,12 triệu won/năm (2026), bằng cấp khớp và hồ sơ công ty đầy đủ và chuẩn.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Trả lời ngắn: đổi được, nhưng không tự động",
        paragraphs: [
          "Bạn có thể đổi từ D-2 hoặc D-10 sang E-7 ngay tại Hàn Quốc nếu có hợp đồng đúng mã nghề, bằng cấp phù hợp và lương tối thiểu **31,12 triệu won/năm** cho diện E-7-1 (2026). Visa không tự chuyển khi tốt nghiệp: phải nộp hồ sơ trước khi thẻ cư trú hết hạn."
        ]
      },
      {
        heading: "E-7 xét cả bạn lẫn công ty",
        paragraphs: [
          "E-7 là visa làm việc theo **mã nghề cụ thể**, không phải giấy phép làm mọi việc. Cơ quan xuất nhập cảnh xét hai phía: hồ sơ của bạn (bằng cấp, kinh nghiệm, hợp đồng) và năng lực của công ty (tình trạng kinh doanh, thuế, tỉ lệ nhân sự Hàn Quốc).",
          "Danh mục nghề chia thành nhóm quản lý, chuyên môn, nhân viên văn phòng, dịch vụ, nông lâm ngư và kỹ thuật sản xuất. **Chức danh trên hợp đồng không quan trọng bằng mô tả công việc** — chọn sai mã nghề là lý do bị trả hồ sơ phổ biến nhất."
        ],
        items: [
          "Nhóm chuyên môn E-7-1: kỹ sư, lập trình, thiết kế, marketing, phiên dịch, nghiên cứu.",
          "Nhóm bán chuyên E-7-2 và kỹ thuật E-7-3: đầu bếp chuyên môn, hàn, cơ khí, sửa chữa.",
          "Nhóm tay nghề E-7-4: lao động kỹ thuật chuyển từ E-9/E-10, xét theo điểm."
        ]
      },
      {
        heading: "Điều kiện bằng cấp: ba con đường",
        paragraphs: [
          "Về nguyên tắc bạn cần bằng đại học **cùng ngành** với công việc và thêm 1 năm kinh nghiệm, hoặc 5 năm kinh nghiệm nếu không có bằng. Tuy nhiên sinh viên tốt nghiệp đại học Hàn Quốc được hưởng ngoại lệ quan trọng.",
          "Cụ thể: tốt nghiệp đại học 4 năm tại Hàn được miễn yêu cầu 1 năm kinh nghiệm và **không bắt buộc ngành phải khớp**; tốt nghiệp cao đẳng phải làm đúng ngành đã học nhưng cũng được miễn kinh nghiệm. Đây là lý do nhiều bạn chuyển ngành vẫn xin được E-7."
        ],
        items: [
          "Bằng thạc sĩ trở lên đúng ngành: đủ điều kiện, không cần kinh nghiệm.",
          "Bằng đại học đúng ngành + 1 năm kinh nghiệm sau khi có bằng.",
          "5 năm kinh nghiệm đúng lĩnh vực, không cần bằng.",
          "Tốt nghiệp ĐH Hàn: miễn 1 năm kinh nghiệm, miễn yêu cầu khớp ngành."
        ]
      },
      {
        heading: "Mức lương tối thiểu theo loại E-7 năm 2026",
        paragraphs: [
          "Bộ Tư pháp công bố mức sàn lương theo từng diện (Công báo 2025-406). Hợp đồng thấp hơn mức này sẽ bị từ chối, kể cả khi công ty và bằng cấp đều hợp lệ."
        ],
        table: {
          head: [
            "Diện visa",
            "Mức lương tối thiểu/năm (2026)"
          ],
          rows: [
            [
              "E-7-1 Chuyên môn",
              "31,12 triệu won"
            ],
            [
              "E-7-2 Bán chuyên môn",
              "25,89 triệu won"
            ],
            [
              "E-7-3 Kỹ thuật phổ thông",
              "25,89 triệu won"
            ],
            [
              "E-7-4 Tay nghề",
              "26,00 triệu won"
            ]
          ]
        }
      },
      {
        heading: "Hồ sơ và thứ tự nộp",
        paragraphs: [
          "Bạn nộp tại văn phòng xuất nhập cảnh quản lý nơi ở, **trước ngày hết hạn thẻ cư trú**. Nếu đang ở D-10 và đã có hợp đồng, bạn đổi tư cách lưu trú trong nước, không cần bay về Việt Nam."
        ],
        items: [
          "Giấy tờ công ty: đăng ký kinh doanh, sổ đăng ký pháp nhân, chứng nhận thuế, danh sách nhân sự tham gia bảo hiểm.",
          "Giấy tờ cá nhân: hộ chiếu, thẻ cư trú, bằng và bảng điểm (có apostille/hợp pháp hóa nếu cần).",
          "Hồ sơ việc làm: hợp đồng lao động, mô tả công việc chi tiết, giải trình lý do cần tuyển người nước ngoài.",
          "Mẫu đơn đổi tư cách lưu trú và lệ phí theo quy định tại thời điểm nộp."
        ]
      },
      {
        heading: "Lỗi thường gặp khiến hồ sơ bị trả lại",
        paragraphs: [
          "Ba lỗi lặp lại nhiều nhất: **mã nghề không khớp mô tả công việc**, công ty có dưới 5 nhân viên Hàn Quốc và chủ yếu phục vụ thị trường nội địa, và mức lương trên hợp đồng không đạt sàn. Ngoài ra, nghề thuộc diện bảo hộ việc làm trong nước chỉ được dùng người nước ngoài tối đa **20%** tổng nhân sự Hàn Quốc, riêng ngành công nghiệp tiên tiến có thể lên 50% nếu được cơ quan chức năng giới thiệu.",
          "Một điểm mới cần theo dõi: Bộ Tư pháp đã công bố kế hoạch visa **E-7-M** dành cho sinh viên tốt nghiệp cao đẳng kỹ thuật trong nước, nhằm giữ chân lao động đã học và thích nghi tại Hàn. Chính sách có thể thay đổi theo năm, nên kiểm tra lại với trung tâm 1345 hoặc HiKorea trước khi nộp."
        ]
      }
    ],
    faq: [
      {
        q: "Tôi đang ở D-10, có được đi làm ngay khi ký hợp đồng không?",
        a: "Không. Bạn chỉ được làm việc sau khi được cấp E-7 hoặc có xác nhận đủ điều kiện. Làm việc trước khi đổi tư cách lưu trú là vi phạm Luật Xuất nhập cảnh và có thể ảnh hưởng lần gia hạn sau."
      },
      {
        q: "Tốt nghiệp ngành khác với công việc có xin E-7 được không?",
        a: "Được, nếu bạn tốt nghiệp đại học 4 năm tại Hàn Quốc: quy định miễn yêu cầu khớp ngành và miễn 1 năm kinh nghiệm, với điều kiện chứng minh được nhu cầu tuyển dụng. Cao đẳng vẫn phải làm đúng ngành."
      },
      {
        q: "Mức lương 31,12 triệu won là lương cứng hay gồm phụ cấp?",
        a: "Đây là mức lương năm tối thiểu ghi trong hợp đồng để xét visa. Khi chuẩn bị hồ sơ, bạn nên tách rõ lương cơ bản, phụ cấp và thưởng, vì cơ quan xét duyệt có thể chỉ tính các khoản cố định."
      }
    ],
    sources: [
      {
        title: "Bộ Tư pháp Hàn Quốc – Công báo 2025-406 về mức lương E-7 năm 2026",
        url: "https://www.immigration.go.kr/bbs/moj/184/488811/download.do"
      },
      {
        title: "Study in Korea (NIIED) – Hệ thống việc làm cho người nước ngoài",
        url: "https://www.studyinkorea.go.kr/en/work/aboutForeignerEmploymentSystem.do"
      },
      {
        title: "Korea.net – Hạn ngạch visa lao động kỹ năng năm 2025",
        url: "https://www.korea.net/NewsFocus/policies/view?articleId=264464"
      },
      {
        title: "Gaon – Chuyển từ D-10 sang E-7 (cập nhật 11/2026)",
        url: "https://gaonkoreavisa.com/blog/d10-to-e7-enquiry"
      }
    ]
  },
  {
    slug: "diem-f2-7-du-hoc-sinh",
    category: "du-hoc",
    title: "Điểm F-2-7 cho du học sinh: bảng điểm, mốc 80 và lộ trình",
    description: "F-2-7 cần 80/170 điểm và đúng nhóm ứng viên. Xem bảng điểm tuổi, học vấn, tiếng Hàn, thu nhập và lộ trình thực tế từ du học sinh D-2 sang visa cư trú dài hạn.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Trả lời ngắn: 80 điểm, nhưng điểm chưa đủ",
        paragraphs: [
          "F-2-7 yêu cầu **80/170 điểm** theo bảng điểm của Bộ Tư pháp. Nhưng điểm chỉ là một điều kiện: bạn phải thuộc một trong năm nhóm ứng viên, như nhóm chuyên môn có 3 năm cư trú (miễn nếu thu nhập năm trước từ 40 triệu won) hoặc nhóm nhân tài du học có bằng thạc sĩ tại Hàn."
        ]
      },
      {
        heading: "Bảng điểm F-2-7 đang áp dụng",
        paragraphs: [
          "Bốn mục chính cộng lại tối đa 130 điểm, cộng thêm tối đa 40 điểm ưu tiên và trừ tối đa 70 điểm nếu có vi phạm. Bảng dưới đây theo Công báo 2025-408 của Bộ Tư pháp, hiệu lực từ 24/10/2025.",
          "Lưu ý: **tuổi 25–29 được điểm cao nhất (25)**, không phải nhóm trẻ nhất. Sau 40 tuổi, điểm tuổi giảm mạnh nên thu nhập và học vấn phải gánh tổng điểm."
        ],
        table: {
          head: [
            "Mục",
            "Điểm tối đa",
            "Cách tính"
          ],
          rows: [
            [
              "Tuổi",
              "25",
              "Theo ngày sinh trên hộ chiếu tại ngày nộp"
            ],
            [
              "Học vấn",
              "25",
              "Thạc sĩ khoa học/kỹ thuật 20, thạc sĩ khác 17"
            ],
            [
              "Tiếng Hàn",
              "20",
              "TOPIK 5–6 hoặc KIIP 5 được 20 điểm"
            ],
            [
              "Thu nhập năm",
              "60",
              "Theo giấy xác nhận thu nhập của cơ quan thuế"
            ],
            [
              "Điểm ưu tiên",
              "+40",
              "KIIP 5, trường top, bằng tại Hàn, tình nguyện"
            ],
            [
              "Điểm trừ",
              "-70",
              "Vi phạm xuất nhập cảnh hoặc án phạt"
            ]
          ]
        }
      },
      {
        heading: "Thu nhập là mục nặng nhất",
        paragraphs: [
          "Thu nhập chiếm 60/130 điểm thường, tức gần một nửa tổng điểm nền. Điểm được tính trên **giấy xác nhận thu nhập chịu thuế** của năm gần nhất, không phải mức lương ghi trong hợp đồng, nên phụ cấp không chịu thuế sẽ không được tính."
        ],
        table: {
          head: [
            "Thu nhập năm",
            "Điểm"
          ],
          rows: [
            [
              "Từ 100 triệu won",
              "60"
            ],
            [
              "90–99 triệu won",
              "58"
            ],
            [
              "80–89 triệu won",
              "56"
            ],
            [
              "70–79 triệu won",
              "53"
            ],
            [
              "60–69 triệu won",
              "50"
            ],
            [
              "50–59 triệu won",
              "45"
            ],
            [
              "40–49 triệu won",
              "40"
            ],
            [
              "30–39 triệu won",
              "30"
            ],
            [
              "Từ lương tối thiểu đến dưới 30 triệu",
              "10"
            ]
          ]
        }
      },
      {
        heading: "Điểm cộng, điểm trừ và mốc thời hạn",
        paragraphs: [
          "Điểm cộng đáng chú ý nhất với du học sinh là **KIIP 5: 10 điểm**, cộng thêm 20 điểm tiếng Hàn ở mục chính, tức tổng cộng 30 điểm liên quan tiếng Hàn — nhiều hơn TOPIK 6 (tối đa 20). Bằng thạc sĩ tại Hàn được cộng 7 điểm, bằng đại học 5 điểm; trường trong top 500 QS hoặc top 200 THE được cộng cao hơn (thạc sĩ 20, đại học 15).",
          "Điểm trừ có thể xóa sạch lợi thế: vi phạm xuất nhập cảnh bị phạt từ 3 triệu won trở lên trừ 30 điểm, án phạt hình sự từ 3 triệu won trở lên trừ 40 điểm. Một số vi phạm là lý do loại trực tiếp, không phải trừ điểm."
        ]
      },
      {
        heading: "Lộ trình từ du học sinh",
        paragraphs: [
          "Con đường phổ biến là D-2 → D-10 → E-7 → F-2-7. Với người có bằng thạc sĩ tại Hàn, nhóm “nhân tài du học” cho phép nộp F-2-7 trong vòng **5 năm** kể từ ngày nhận bằng, miễn là đã có việc làm thuộc diện E-1 đến E-7.",
          "Ba ví dụ dưới đây cho thấy khoảng cách giữa đậu và trượt thường chỉ vài điểm."
        ],
        table: {
          head: [
            "Hồ sơ",
            "Tuổi",
            "Học vấn",
            "Tiếng Hàn",
            "Thu nhập",
            "Tổng"
          ],
          rows: [
            [
              "32 tuổi, cử nhân khác ngành, TOPIK 4, 45 triệu won",
              "23",
              "15",
              "15",
              "40",
              "93"
            ],
            [
              "29 tuổi, cử nhân kỹ thuật, KIIP 5, 38 triệu won",
              "25",
              "17",
              "20 (+10)",
              "30",
              "102"
            ],
            [
              "26 tuổi, thạc sĩ kỹ thuật tại Hàn, TOPIK 5, 32 triệu won",
              "25",
              "20 (+7)",
              "20",
              "30",
              "102"
            ]
          ]
        }
      },
      {
        heading: "Chi phí và thời hạn được cấp",
        paragraphs: [
          "Mức điểm quyết định thời hạn cư trú: 80–109 điểm được 1 năm, 110–119 điểm được 2 năm, 120–129 điểm được 3 năm, từ 130 điểm hoặc thu nhập từ 50 triệu won được 5 năm. Lệ phí đổi tư cách lưu trú là **100.000 won**, gia hạn 60.000 won, giảm 20% khi nộp trực tuyến.",
          "F-2-7 không gắn với một công ty: bạn đổi việc mà không phải xin lại visa, và thời gian giữ F-2-7 được tính vào điều kiện xin thường trú F-5 sau này."
        ]
      }
    ],
    faq: [
      {
        q: "Du học sinh vừa tốt nghiệp đại học có xin F-2-7 ngay được không?",
        a: "Thường không. Nhóm chuyên môn cần 3 năm cư trú hợp pháp, hoặc thu nhập năm trước từ 40 triệu won để miễn. Cách nhanh hơn là làm E-7, tích lũy một năm thu nhập rồi tính điểm, hoặc học thạc sĩ để vào nhóm nhân tài du học."
      },
      {
        q: "F-2-7 có bắt buộc phải có TOPIK không?",
        a: "Không bắt buộc, nhưng thiếu tiếng Hàn bạn mất tới 20 điểm ở mục chính. Nếu tổng điểm vẫn từ 80 nhờ thu nhập cao, bạn có thể nộp mà không có TOPIK."
      },
      {
        q: "Điểm F-2-7 có bị xét lại khi gia hạn không?",
        a: "Có. Khi gia hạn, cơ quan xuất nhập cảnh tính lại điểm và dùng mức điểm để quyết định thời hạn cấp, nên thu nhập giảm có thể làm thời hạn ngắn lại."
      }
    ],
    sources: [
      {
        title: "Seoul Start – Bảng điểm F-2-7 theo Công báo 2025-408",
        url: "https://seoulstart.com/guides/f-2-7-points-system-guide"
      },
      {
        title: "VISAS KOREA – Cách tính điểm và lệ phí F-2-7",
        url: "https://www.visaskorea.com/en-blog-f2-7-points-visa"
      },
      {
        title: "Immikorea – Năm nhóm ứng viên F-2-7",
        url: "https://immikorea.com/f-2-7"
      },
      {
        title: "Study in Korea – Thông tin việc làm cho du học sinh",
        url: "https://www.studyinkorea.go.kr/en/work/aboutForeignerEmploymentSystem.do"
      }
    ]
  },
  {
    slug: "luong-khoi-diem-han-quoc",
    category: "du-hoc",
    title: "Lương khởi điểm ở Hàn Quốc cho người mới tốt nghiệp",
    description: "Lương khởi điểm ở Hàn cho người mới tốt nghiệp theo ngành và quy mô: sàn E-7 31,12 triệu won/năm, doanh nghiệp vừa 30–36 triệu, tập đoàn lớn 45–60 triệu won.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Trả lời ngắn: sàn 31,12 triệu won, thực tế 30–60 triệu",
        paragraphs: [
          "Người nước ngoài mới tốt nghiệp làm diện E-7-1 phải có hợp đồng tối thiểu **31,12 triệu won/năm** (2026). Thực tế, doanh nghiệp vừa và nhỏ trả quanh 30–36 triệu, còn tập đoàn lớn và ngành bán dẫn, IT trả 45–60 triệu. Lương tối thiểu toàn thị trường là 10.320 won/giờ, tương đương 2.156.880 won/tháng."
        ]
      },
      {
        heading: "Theo quy mô doanh nghiệp",
        paragraphs: [
          "Khảo sát của Liên đoàn Doanh nghiệp Hàn Quốc (KEF), công bố tháng 1/2025 với dữ liệu lương năm 2023, cho thấy khoảng cách lớn giữa doanh nghiệp lớn và nhỏ. Đây là con số của **lao động Hàn Quốc mới tốt nghiệp**, dùng làm mốc so sánh cho người nước ngoài.",
          "Với người nước ngoài, mức sàn E-7 cao hơn lương khởi điểm của doanh nghiệp dưới 5 người, nên phần lớn việc làm hợp lệ nằm ở nhóm 30 triệu won trở lên."
        ],
        table: {
          head: [
            "Quy mô doanh nghiệp",
            "Lương khởi điểm bình quân/năm"
          ],
          rows: [
            [
              "Toàn bộ doanh nghiệp",
              "36,75 triệu won"
            ],
            [
              "Từ 300 nhân viên",
              "50,01 triệu won"
            ],
            [
              "Dưới 300 nhân viên",
              "32,38 triệu won"
            ],
            [
              "30–299 nhân viên",
              "35,95 triệu won"
            ],
            [
              "5–29 nhân viên",
              "30,70 triệu won"
            ],
            [
              "Dưới 5 nhân viên",
              "27,31 triệu won"
            ]
          ]
        }
      },
      {
        heading: "Theo ngành và loại hình công ty",
        paragraphs: [
          "Chênh lệch theo ngành chủ yếu đến từ việc ngành đó có tập đoàn lớn hay không. Bán dẫn và IT dẫn đầu; sản xuất ô tô, điện tử ở nhóm sau; dịch vụ, khách sạn, bán lẻ thường sát sàn lương tối thiểu.",
          "Bảng dưới đây là lương khởi điểm ước tính năm 2026 tại các công ty lớn, theo dữ liệu thị trường tuyển dụng. Đây là mức dành cho vị trí tuyển mới, chưa gồm thưởng hiệu suất."
        ],
        table: {
          head: [
            "Công ty/ngành",
            "Lương khởi điểm/năm"
          ],
          rows: [
            [
              "SK Hynix (bán dẫn)",
              "60–65 triệu won"
            ],
            [
              "Samsung Electronics DS (bán dẫn)",
              "55–62 triệu won"
            ],
            [
              "Naver, Kakao (IT)",
              "50–60 triệu won"
            ],
            [
              "Hyundai Motor (ô tô)",
              "48–55 triệu won"
            ],
            [
              "LG Electronics (điện tử)",
              "45–52 triệu won"
            ]
          ]
        }
      },
      {
        heading: "Vì sao cùng tấm bằng mà lương khác nhau",
        paragraphs: [
          "Bốn yếu tố quyết định: **quy mô công ty**, mã nghề E-7 (một số nghề có mức sàn riêng), ngành có được ưu đãi hay không, và tiếng Hàn. Cùng một vị trí marketing, người có TOPIK 5 thường được trả cao hơn người chỉ giao tiếp tiếng Anh ở doanh nghiệp nội địa.",
          "Một yếu tố ít được nói tới: chi phí tuyển dụng và thời gian xin visa khiến nhiều công ty nhỏ trả thấp nhưng bù bằng giờ làm linh hoạt hoặc hỗ trợ nhà ở. Hãy tính tổng gói thu nhập, không chỉ lương cơ bản."
        ]
      },
      {
        heading: "Cách đọc một offer lương Hàn Quốc",
        paragraphs: [
          "Lương công bố ở Hàn thường là lương **gross** trước thuế và bảo hiểm. Thực nhận thấp hơn, và mức chênh tăng theo thu nhập. Khi so sánh hai offer, bạn cần quy về cùng một cách tính.",
          "Ba câu hỏi nên hỏi nhà tuyển dụng: lương cơ bản là bao nhiêu, phụ cấp nào cố định, thưởng Tết và thưởng hiệu suất được tính thế nào. Với visa E-7, mức lương cơ bản còn quyết định việc gia hạn và điểm F-2-7 sau này (mốc miễn 3 năm là 40 triệu won)."
        ],
        items: [
          "Kiểm tra lương năm có đạt sàn E-7 cho đúng diện visa của bạn.",
          "Hỏi rõ phụ cấp ăn ở, đi lại có chịu thuế hay không.",
          "Xác nhận thưởng có nằm trong thu nhập dùng để xét visa hay không.",
          "So sánh thực nhận sau khi trừ bảo hiểm và thuế, không so gross."
        ]
      }
    ],
    faq: [
      {
        q: "Người nước ngoài mới tốt nghiệp có được trả thấp hơn mức sàn E-7 không?",
        a: "Không, nếu làm diện E-7-1. Hợp đồng dưới 31,12 triệu won/năm sẽ không được chấp thuận. Mức sàn thấp hơn áp dụng cho E-7-2, E-7-3 (25,89 triệu) và E-7-4 (26 triệu)."
      },
      {
        q: "Lương 30 triệu won/năm có đủ sống ở Seoul không?",
        a: "Đủ ở mức tiết kiệm: khoảng 2,5 triệu won/tháng trước thuế, sau khi trừ bảo hiểm và thuế còn thấp hơn. Nếu thuê nhà riêng, bạn nên tính thêm tiền đặt cọc và phí quản lý, vì hai khoản này thường không có trong quảng cáo lương."
      },
      {
        q: "Có bằng thạc sĩ thì lương khởi điểm có cao hơn không?",
        a: "Không có quy định nào buộc công ty trả cao hơn cho người có thạc sĩ. Lợi thế nằm ở vị trí chuyên môn sâu, khả năng vào diện E-7 và điểm F-2-7, chứ không phải bảng lương tự động."
      }
    ],
    sources: [
      {
        title: "Bộ Tư pháp – Công báo 2025-406 về mức lương E-7 năm 2026",
        url: "https://www.immigration.go.kr/bbs/moj/184/488811/download.do"
      },
      {
        title: "EBN News – Khảo sát lương khởi điểm đại học của KEF (1/2025)",
        url: "https://www.ebn.co.kr/news/articleView.html?idxno=1648356"
      },
      {
        title: "Ủy ban Lương tối thiểu Hàn Quốc – Bảng lương tối thiểu 2026",
        url: "https://www.minimumwage.go.kr/minWage/policy/decisionMain.do"
      },
      {
        title: "Seoul Window – Lương khởi điểm tại các tập đoàn lớn năm 2026",
        url: "https://www.seoulwindow.com/en/guides/how-much-koreans-earn-2026"
      }
    ]
  },
  {
    slug: "cong-ty-han-tuyen-nguoi-nuoc-ngoai",
    category: "du-hoc",
    title: "Doanh nghiệp Hàn tuyển người nước ngoài: kênh, tiếng Hàn, lưu ý",
    description: "Doanh nghiệp Hàn tuyển người nước ngoài qua kênh nào, cần chứng chỉ tiếng Hàn gì và lưu ý gì về mã nghề, hạn ngạch 20%? Kinh nghiệm thực tế dành cho bạn.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Trả lời ngắn: bốn kênh, một điều kiện pháp lý",
        paragraphs: [
          "Doanh nghiệp Hàn tuyển người nước ngoài chủ yếu qua **K-Work, cổng Work24, hội chợ việc làm của trường và giới thiệu nội bộ**. Chứng chỉ tiếng Hàn không bắt buộc theo luật, nhưng TOPIK 3–5 là điều kiện thực tế. Nghề thuộc diện bảo hộ việc làm trong nước chỉ được dùng tối đa 20% nhân sự Hàn Quốc."
        ]
      },
      {
        heading: "Doanh nghiệp nào đang thật sự cần",
        paragraphs: [
          "Khảo sát của Liên đoàn Doanh nghiệp Nhỏ và Vừa Hàn Quốc (KBIZ) tháng 9/2025 trên 503 doanh nghiệp có thuê lao động nước ngoài cho thấy **93,8% đang có nhân sự nước ngoài**, 98,2% dự định giữ hoặc tăng số lượng, và 55,5% dự định tuyển thêm trong ba năm tới.",
          "Nghĩa là cơ hội lớn nhất không nằm ở tập đoàn lớn, mà ở doanh nghiệp sản xuất, chế biến và dịch vụ quy mô vừa tại các tỉnh. Đổi lại, mức lương và mức độ ổn định thường thấp hơn."
        ]
      },
      {
        heading: "Bốn kênh tuyển thực tế",
        paragraphs: [
          "Bạn nên dùng song song ít nhất hai kênh: một kênh chính thức để hồ sơ có kiểm chứng, một kênh trực tiếp để tăng tốc độ phản hồi."
        ],
        table: {
          head: [
            "Kênh",
            "Phù hợp với",
            "Lưu ý"
          ],
          rows: [
            [
              "K-Work (Bộ Doanh nghiệp nhỏ và vừa)",
              "Sinh viên quốc tế tìm việc tại Hàn",
              "Cổng riêng cho du học sinh, nhiều tin SME"
            ],
            [
              "Work24 (고용24)",
              "Việc làm toàn thời gian, có kiểm tra visa",
              "Tin ghi rõ yêu cầu TOPIK và loại visa"
            ],
            [
              "Hội chợ việc làm du học sinh",
              "Sinh viên năm cuối, mới tốt nghiệp",
              "Tổ chức theo mùa tại Seoul, Busan và các tỉnh"
            ],
            [
              "Giới thiệu nội bộ, giáo sư, cựu sinh viên",
              "Mọi vị trí",
              "Tỉ lệ đậu cao nhất nhưng cần thời gian xây quan hệ"
            ]
          ]
        }
      },
      {
        heading: "Tiếng Hàn: bao nhiêu là đủ",
        paragraphs: [
          "Không có luật nào bắt buộc TOPIK để xin E-7. Nhưng nhà tuyển dụng cần bạn làm việc được với đồng nghiệp Hàn, nên **TOPIK 3 là mức tối thiểu để làm việc trong môi trường sản xuất**, TOPIK 4–5 cho văn phòng, bán hàng, chăm sóc khách hàng.",
          "Nếu mục tiêu là ở lại lâu dài, KIIP 5 đáng đầu tư hơn: vừa đủ giao tiếp công việc, vừa được 20 điểm tiếng Hàn và 10 điểm cộng khi xin F-2-7. Với công ty IT hoặc công ty có khách quốc tế, tiếng Anh tốt có thể bù một phần tiếng Hàn, nhưng hiếm khi bù hoàn toàn."
        ]
      },
      {
        heading: "Lưu ý pháp lý khi nhận việc",
        paragraphs: [
          "Ba điểm dễ mất tiền và mất visa: làm việc khi chưa có E-7, nhận việc ở công ty không đủ điều kiện bảo lãnh, và đổi việc mà không xin phép. Hợp đồng lao động phải khớp với mã nghề đã được duyệt; đổi nhiệm vụ sang việc khác có thể bị coi là làm sai mục đích lưu trú.",
          "Ngoài ra, công ty dưới 5 nhân viên Hàn Quốc và chủ yếu phục vụ thị trường nội địa bị hạn chế tuyển E-7. Công ty phải không có nợ thuế và không đang bị cấm mời lao động nước ngoài."
        ]
      },
      {
        heading: "Cách tăng cơ hội được gọi phỏng vấn",
        paragraphs: [
          "Hồ sơ của ứng viên nước ngoài thường bị loại ở vòng lọc tự động vì thiếu thông tin, không phải vì thiếu năng lực. Viết CV bằng tiếng Hàn, ghi rõ loại visa và ngày hết hạn, và mô tả kinh nghiệm bằng động từ giống mô tả công việc trong tin tuyển dụng."
        ],
        items: [
          "Ghi rõ visa hiện tại, quyền làm việc và thời hạn còn lại ngay đầu CV.",
          "Đưa ra 2–3 kết quả định lượng thay vì liệt kê nhiệm vụ.",
          "Nêu tên trường, chuyên ngành và TOPIK/KIIP — nhà tuyển dụng Hàn lọc theo các mốc này.",
          "Chuẩn bị một bản giải trình ngắn về mã nghề để gửi kèm khi vào vòng trong."
        ]
      }
    ],
    faq: [
      {
        q: "Không có TOPIK thì có xin được việc ở công ty Hàn không?",
        a: "Có, chủ yếu ở công ty IT, startup hoặc công ty có khách hàng quốc tế, nơi tiếng Anh là ngôn ngữ làm việc. Tuy nhiên phạm vi công việc hẹp hơn và mức lương thường thấp hơn so với ứng viên có TOPIK 4 trở lên."
      },
      {
        q: "Công ty nhỏ có được bảo lãnh visa E-7 không?",
        a: "Được, nhưng bị hạn chế nếu dưới 5 nhân viên Hàn Quốc và chủ yếu phục vụ thị trường nội địa. Ngoài ra công ty phải không nợ thuế và không bị cấm tuyển lao động nước ngoài."
      },
      {
        q: "Đang ở D-10, nhận việc rồi mới xin visa có được không?",
        a: "Không nên. Bạn phải được cấp E-7 trước khi bắt đầu làm việc. Làm trước khi đổi tư cách lưu trú có thể bị phạt và ảnh hưởng đến lần xin visa sau."
      }
    ],
    sources: [
      {
        title: "Korea.net – Khảo sát KBIZ: 94% doanh nghiệp vừa và nhỏ có lao động nước ngoài",
        url: "https://www.korea.net/NewsFocus/Society/view?articleId=279247"
      },
      {
        title: "Korea.net – 42,5% du học sinh chỉ muốn làm việc tại Hàn Quốc",
        url: "https://www.korea.net/NewsFocus/Society/view?articleId=264414"
      },
      {
        title: "Study in Korea – Điều kiện và thủ tục chuyển sang E-7",
        url: "https://www.studyinkorea.go.kr/en/work/aboutForeignerEmploymentSystem.do"
      },
      {
        title: "Work24 – Cổng thông tin việc làm của Bộ Lao động",
        url: "https://www.work24.go.kr/"
      }
    ]
  },
  {
    slug: "hoc-thac-si-o-han-quoc",
    category: "du-hoc",
    title: "Có nên học thạc sĩ ở Hàn Quốc sau đại học?",
    description: "Học thạc sĩ ở Hàn Quốc sau đại học: 2 năm, học phí 8–30 triệu won nếu tự túc, GKS trả toàn bộ học phí và 1 triệu won/tháng. Có đáng học không, hay đi làm?",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Trả lời ngắn: đáng nếu bạn muốn ở lại lâu dài",
        paragraphs: [
          "Thạc sĩ tại Hàn đáng học nếu bạn muốn **ở lại lâu dài**: vào nhóm “nhân tài du học” của F-2-7, điểm học vấn 20 thay vì 17, cộng 7 điểm vì bằng tại Hàn, miễn yêu cầu ngành khớp khi xin E-7. Nếu muốn đi làm ngay, hai năm là khoản đầu tư đắt so với D-10 rồi E-7."
        ]
      },
      {
        heading: "Chi phí thật của hai năm",
        paragraphs: [
          "Học phí cao học Hàn Quốc tính theo học kỳ, và chương trình thạc sĩ thường kéo dài 4 học kỳ. Bảng dưới đây là học phí **một học kỳ** của trường đại học tổng hợp năm 2025, theo dữ liệu công khai của các trường.",
          "Mức chênh giữa quốc lập và tư thục rất lớn: cùng ngành kỹ thuật, trường quốc lập có thể chỉ 3 triệu won/học kỳ trong khi trường tư thục top đầu lên tới hơn 7 triệu won."
        ],
        table: {
          head: [
            "Loại trường",
            "Học phí 1 học kỳ",
            "Tổng 4 học kỳ"
          ],
          rows: [
            [
              "Quốc lập, ngành xã hội",
              "2,0–2,7 triệu won",
              "8–11 triệu won"
            ],
            [
              "Quốc lập, ngành kỹ thuật",
              "2,6–3,5 triệu won",
              "10–14 triệu won"
            ],
            [
              "Tư thục, ngành xã hội",
              "4,0–5,6 triệu won",
              "16–22 triệu won"
            ],
            [
              "Tư thục, ngành kỹ thuật",
              "5,2–7,4 triệu won",
              "21–30 triệu won"
            ]
          ]
        }
      },
      {
        heading: "Thời gian và cấu trúc chương trình",
        paragraphs: [
          "Thạc sĩ tại Hàn thường **2 năm, 4 học kỳ**, gồm môn học và luận văn. Một số chương trình chuyên nghiệp hoặc liên kết doanh nghiệp rút ngắn còn 1,5 năm, nhưng không phổ biến.",
          "Nếu chưa có TOPIK 4, bạn sẽ cần thêm 6 tháng đến 1 năm học tiếng Hàn trước khi vào chương trình. Cộng lại, tổng thời gian từ lúc bắt đầu đến khi nhận bằng có thể là 2,5–3 năm — thời gian bạn không có thu nhập full-time."
        ]
      },
      {
        heading: "Học bổng GKS-G: gần như trọn gói",
        paragraphs: [
          "Global Korea Scholarship do NIIED quản lý là con đường thực tế nhất để học thạc sĩ mà không phải trả học phí. Theo hướng dẫn 2026, học bổng trả **toàn bộ học phí tới 5 triệu won/học kỳ**, sinh hoạt phí **1 triệu won/tháng**, vé máy bay khứ hồi, bảo hiểm 20.000 won/tháng và một năm học tiếng Hàn.",
          "Ngoài ra sinh viên cao học nhận thêm phụ cấp nghiên cứu 210.000 won/tháng (ngành xã hội) hoặc 240.000 won/tháng (khoa học), và khoản hỗ trợ in luận văn 500.000–800.000 won. Điều kiện cơ bản: dưới 40 tuổi, không có quốc tịch Hàn, GPA từ 2,64/4,0 hoặc 80% hoặc top 20% lớp."
        ]
      },
      {
        heading: "Giá trị thực tế: visa, điểm, lương",
        paragraphs: [
          "Giá trị rõ nhất là đường visa. Nhóm “nhân tài du học” cho phép người có bằng thạc sĩ tại Hàn xin F-2-7 trong vòng **5 năm** kể từ ngày nhận bằng, chỉ cần có việc làm thuộc diện E-1 đến E-7. Về điểm số, thạc sĩ kỹ thuật được 20 điểm học vấn (cử nhân 17), cộng 7 điểm vì bằng tại Hàn; nếu trường nằm trong top 500 QS hoặc top 200 THE, mức cộng là 20.",
          "Về lương, không có quy định nào buộc doanh nghiệp trả cao hơn cho người có thạc sĩ. Lợi thế nằm ở vị trí chuyên môn, phòng R&D và khả năng thăng tiến, không phải bảng lương tự động."
        ]
      },
      {
        heading: "Nên hay không nên",
        paragraphs: [
          "Nên học nếu: bạn có học bổng GKS hoặc trợ cấp phòng lab, muốn làm R&D, hoặc cần một con đường ổn định để ở lại Hàn mà không phụ thuộc vào một công ty bảo lãnh.",
          "Không nên nếu: bạn đã có việc E-7 tốt, chỉ muốn tăng lương ngay, hoặc phải vay tiền để trả học phí tư thục mà không có kế hoạch ở lại. Trong trường hợp đó, một năm đi làm đem lại thu nhập và điểm F-2-7 nhanh hơn."
        ]
      }
    ],
    faq: [
      {
        q: "Học thạc sĩ ở Hàn có bắt buộc phải biết tiếng Hàn không?",
        a: "Không, có nhiều chương trình giảng dạy hoàn toàn bằng tiếng Anh, đặc biệt ở ngành kỹ thuật và khoa học. Tuy nhiên tiếng Hàn vẫn cần cho sinh hoạt, thực tập và tìm việc sau khi tốt nghiệp."
      },
      {
        q: "Học thạc sĩ xong có được ở lại làm việc không?",
        a: "Có. Bạn có thể chuyển sang D-10 để tìm việc, hoặc xin E-7 khi có hợp đồng. Nếu có bằng thạc sĩ tại Hàn và tìm được việc thuộc diện E-1 đến E-7 trong vòng 5 năm, bạn thuộc nhóm nhân tài du học của F-2-7."
      },
      {
        q: "GKS có yêu cầu kinh nghiệm làm việc không?",
        a: "Không. Điều kiện chính là đã có bằng cử nhân, dưới 40 tuổi, GPA đạt mức tối thiểu và không có quốc tịch Hàn. Kinh nghiệm làm việc là điểm cộng khi xét hồ sơ, không phải điều kiện bắt buộc."
      }
    ],
    sources: [
      {
        title: "Study in Korea – Hướng dẫn nộp GKS-G 2026 (PDF)",
        url: "https://www.studyinkorea.go.kr/public/v3/download/gks_graduate_user_guide.pdf"
      },
      {
        title: "Seoul Start – Quyền lợi và điều kiện học bổng GKS 2026",
        url: "https://seoulstart.com/guides/gks-scholarship-guide"
      },
      {
        title: "Trung tâm Nghiên cứu Giáo dục Đại học – Học phí cao học 2025 theo học kỳ",
        url: "http://khei.re.kr/post/3232"
      },
      {
        title: "Etoday – Mặt bằng học phí đại học 2025–2026",
        url: "https://www.etoday.co.kr/news/view/2562262"
      }
    ]
  },
  {
    slug: "chi-phi-sinh-hoat-seoul-va-tinh",
    category: "du-hoc",
    title: "Chi phí sinh hoạt ở Seoul và tỉnh: chênh nhau bao nhiêu?",
    description: "Cùng một lối sống, Seoul tốn hơn Daejeon khoảng 250.000 won/tháng, gần như toàn bộ đến từ tiền nhà. Bảng giá thuê nhà, ăn uống và đi lại cập nhật tháng 12/2026.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Seoul đắt hơn tỉnh bao nhiêu?",
        paragraphs: [
          "Seoul đắt hơn tỉnh chủ yếu vì **tiền nhà**, không phải vì bữa ăn hay vé tàu. Theo Numbeo tháng 12/2026, căn một phòng ngủ ở trung tâm Seoul giá 1.281.250 won/tháng, ở Daejeon 500.000 won. Vé tàu điện chênh 50 won, bữa ăn chênh 1.500 won. Cùng lối sống, bạn chênh khoảng **250.000–300.000 won/tháng**."
        ]
      },
      {
        heading: "Bảng giá thuê và chi phí lẻ",
        paragraphs: [
          "Tổng chi phí năm đầu gồm cả học phí có trong bài [chi phí du học Hàn Quốc](/blog/chi-phi-du-hoc-han-quoc).",
          "Số dưới đây là giá trung bình người dùng báo về Numbeo, cập nhật tháng 12/2026. Đây là giá thuê nguyên căn hộ, cao hơn phòng trọ sinh viên, nhưng dùng để so sánh giữa hai nơi là hợp lý.",
          "Thực tế gần với sinh viên hơn: khảo sát của 다방 công bố tháng 8/2026 cho thấy phòng 33 m² quanh 10 trường đại học lớn ở Seoul có giá thuê trung bình **625.000 won**, phí quản lý **84.000 won**, cộng lại 709.000 won/tháng, tính theo mức đặt cọc 10 triệu won."
        ],
        table: {
          head: [
            "Khoản",
            "Seoul",
            "Daejeon"
          ],
          rows: [
            [
              "Căn 1 phòng ngủ, trung tâm (won/tháng)",
              "1.281.250",
              "500.000"
            ],
            [
              "Bữa ăn bình dân ở quán",
              "12.000",
              "10.500"
            ],
            [
              "Vé tàu điện một lượt",
              "1.550",
              "1.500"
            ],
            [
              "Điện, nước, rác cho 85 m²",
              "258.032",
              "240.000"
            ],
            [
              "Taxi, giá mở cửa",
              "4.800",
              "4.650"
            ]
          ]
        }
      },
      {
        heading: "Tiền đặt cọc mới là rào cản thật",
        paragraphs: [
          "Ở Hàn, thuê nhà không chỉ trả tiền tháng. Bạn phải đặt cọc trước, và khảo sát của 다방 tính giá thuê theo mức cọc **10 triệu won** cho phòng trọ sinh viên; căn hộ nguyên căn cao hơn nhiều. Khoản này được trả lại khi hết hợp đồng nhưng phải có sẵn ngay từ đầu.",
          "Với ngân sách ban đầu eo hẹp, ký túc xá của trường là cách tránh khoản cọc này. Đổi lại bạn bị giới hạn giờ giấc và thường phải ở ghép 2–4 người."
        ]
      },
      {
        heading: "Ăn uống và đi lại chênh không đáng kể",
        paragraphs: [
          "Bữa ăn bình dân ở Seoul 12.000 won, Daejeon 10.500 won, Busan 10.000 won. Nếu tự nấu, chênh lệch gần như bằng không vì giá nguyên liệu ở siêu thị toàn quốc tương đương nhau.",
          "Đi lại: vé tàu điện Seoul 1.550 won, Daejeon 1.500 won. Một tháng 44 lượt, bạn tốn 68.200 won ở Seoul và 66.000 won ở Daejeon. Chênh 2.200 won, không đáng để đổi chỗ ở."
        ]
      },
      {
        heading: "Ngân sách thực tế cho một tháng",
        paragraphs: [
          "Bảng dưới là ước tính của HaechiVN từ các mức giá đã dẫn: thuê phòng ngoài, sáng và tối tự nấu, trưa ăn căng tin trường, đi tàu điện 2 lượt/ngày trong 22 ngày.",
          "Mức thoải mái hơn — ăn ngoài 2 bữa/ngày, thuê phòng tốt hơn — rơi vào khoảng **1,6 triệu won** ở Seoul và **1,2 triệu won** ở Daejeon."
        ],
        table: {
          head: [
            "Khoản",
            "Seoul",
            "Daejeon"
          ],
          rows: [
            [
              "Nhà ở (thuê ngoài)",
              "709.000",
              "500.000"
            ],
            [
              "Ăn uống",
              "300.000",
              "270.000"
            ],
            [
              "Đi lại (44 lượt)",
              "68.200",
              "66.000"
            ],
            [
              "Điện, nước, mạng",
              "120.000",
              "110.000"
            ],
            [
              "Tổng",
              "1.197.200",
              "946.000"
            ]
          ]
        }
      },
      {
        heading: "Vậy nên học ở đâu?",
        paragraphs: [
          "Nếu học bổng và ngành học ngang nhau, học ở tỉnh tiết kiệm khoảng **3 triệu won/năm** tiền nhà. Số đó gần đủ một học kỳ học phí ở trường công lập.",
          "Đổi lại, Seoul có nhiều việc làm thêm hơn, nhiều buổi tuyển dụng hơn và cộng đồng người Việt dày hơn. Bạn nên tính cả thu nhập làm thêm, không chỉ chi phí.",
          "Một lộ trình nhiều bạn chọn: học năm nhất ở tỉnh cho quen, năm 3 chuyển lên Seoul nếu ngành có học phần trao đổi hoặc thực tập."
        ]
      }
    ],
    faq: [
      {
        q: "Sống ở Seoul một tháng cần bao nhiêu tiền?",
        a: "Khoảng 1,2 triệu won nếu tiết kiệm: phòng trọ 709.000 won, ăn 300.000 won, đi lại 68.200 won, điện nước mạng 120.000 won. Mức thoải mái hơn khoảng 1,6 triệu won."
      },
      {
        q: "Ở tỉnh có rẻ hơn thật không?",
        a: "Có, chênh chủ yếu ở tiền nhà: Daejeon 500.000 won cho căn một phòng ngủ so với 1.281.250 won ở trung tâm Seoul. Ăn uống và đi lại gần như bằng nhau."
      },
      {
        q: "Có nên ở ký túc xá?",
        a: "Nên, nếu bạn mới sang và chưa có 10 triệu won đặt cọc. Ký túc xá thường gồm điện nước, không cần cọc, nhưng giới hạn giờ giấc và thường phải ở ghép."
      }
    ],
    sources: [
      {
        title: "Numbeo – Cost of Living in Seoul (12/2026)",
        url: "https://www.numbeo.com/cost-of-living/in/Seoul"
      },
      {
        title: "Numbeo – Cost of Living in Daejeon (12/2026)",
        url: "https://www.numbeo.com/cost-of-living/in/Daejeon"
      },
      {
        title: "서울경제 – 서울 주요 대학가 원룸 평균 월세 62만원 (8/2026)",
        url: "https://www.sedaily.com/article/20078078"
      },
      {
        title: "Study in Korea (NIIED) – Living Costs and Expenses",
        url: "https://www.studyinkorea.go.kr/en_US/life/livingExpense.do"
      }
    ]
  },
  {
    slug: "an-uong-tiet-kiem-han-quoc",
    category: "du-hoc",
    title: "Ăn uống tiết kiệm ở Hàn Quốc: 200.000 won/tháng có đủ?",
    description: "Sinh viên quốc tế chi 200.000–300.000 won/tháng cho ăn uống nếu tự nấu. Giá thực phẩm, cơm căng tin, 도시락 편의점 và cách chia ngân sách ăn uống theo 3 mức rõ ràng.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Một tháng ăn uống hết bao nhiêu?",
        paragraphs: [
          "Theo Study in Korea (NIIED), sinh viên quốc tế chi **200.000–300.000 won/tháng** cho ăn uống, và một bữa ở căng tin trường giá 5.000–15.000 won. Con số này chỉ đúng nếu bạn tự nấu phần lớn các bữa: ăn ngoài 2 bữa/ngày ở mức 12.000 won đã tốn 720.000 won/tháng, gấp hơn hai lần."
        ]
      },
      {
        heading: "Giá nguyên liệu thực tế",
        paragraphs: [
          "Giá dưới đây là trung bình tại Seoul, Numbeo cập nhật 12/2026. Ở tỉnh, rau và thịt rẻ hơn một chút; đồ nhập khẩu thì tương đương.",
          "Một kg ức gà 15.195 won chia được 5–6 bữa. Một kg gạo 5.608 won nấu được khoảng 10 bát. Đây là hai món giữ chi phí mỗi bữa quanh 3.000 won."
        ],
        table: {
          head: [
            "Mặt hàng",
            "Giá (won)"
          ],
          rows: [
            [
              "Gạo trắng, 1 kg",
              "5.608"
            ],
            [
              "Trứng, 12 quả",
              "4.895"
            ],
            [
              "Ức gà, 1 kg",
              "15.195"
            ],
            [
              "Thịt bò, 1 kg",
              "45.467"
            ],
            [
              "Sữa, 1 lít",
              "2.858"
            ],
            [
              "Bánh mì trắng, 500 g",
              "4.170"
            ],
            [
              "Hành tây, 1 kg",
              "3.239"
            ],
            [
              "Khoai tây, 1 kg",
              "4.516"
            ],
            [
              "Chuối, 1 kg",
              "3.937"
            ],
            [
              "Cà chua, 1 kg",
              "6.714"
            ]
          ]
        }
      },
      {
        heading: "Bốn cách ăn, bốn mức giá",
        paragraphs: [
          "Bảng dưới quy ra tiền/tháng cho 30 ngày, dùng giá đã dẫn ở trên: bữa tự nấu 2.000–3.500 won, căng tin 5.000–15.000 won, 도시락 편의점 4.300 won, quán bình dân 12.000 won.",
          "Điểm đáng chú ý: ăn 편의점 ba bữa rẻ hơn ăn ngoài nhưng đắt hơn tự nấu, và thiếu rau. Còn căng tin trường tiện chứ không rẻ."
        ],
        table: {
          head: [
            "Cách ăn",
            "Tiền/ngày",
            "Tiền/tháng"
          ],
          rows: [
            [
              "Tự nấu cả 3 bữa",
              "6.000–10.500",
              "180.000–315.000"
            ],
            [
              "2 bữa tự nấu + 1 bữa căng tin",
              "9.000–22.000",
              "270.000–660.000"
            ],
            [
              "3 bữa ở 편의점",
              "7.600",
              "228.000"
            ],
            [
              "3 bữa ăn ngoài",
              "36.000",
              "1.080.000"
            ]
          ]
        }
      },
      {
        heading: "Bếp ký túc: nấu được gì?",
        paragraphs: [
          "Nhiều ký túc xá cấm bếp gas nhưng cho bếp điện, nồi cơm điện và lò vi sóng ở khu chung. Trước khi mua đồ, bạn hỏi ban quản lý danh sách thiết bị được phép — mang nồi từ Việt Nam sang mà bị cấm thì chỉ thêm hành lý.",
          "Bộ tối thiểu gồm nồi cơm điện nhỏ, một chảo, một nồi, thớt, dao và hộp đựng cơm, mua ở Daiso hoặc chợ đầu mối. Chỉ cần nấu 2 bữa/ngày là bạn đã tiết kiệm hơn tiền mua bộ đồ này trong vài tuần."
        ]
      },
      {
        heading: "Ngân sách theo ba mức",
        paragraphs: [
          "**Mức tiết kiệm — khoảng 250.000 won:** tự nấu gần hết, mua thịt và rau ở chợ, ăn trưa căng tin khi có món rẻ.",
          "**Mức vừa — khoảng 350.000 won:** tự nấu 2 bữa, ăn ngoài 2–3 lần/tuần, cà phê 1–2 lần.",
          "**Mức thoải mái — khoảng 500.000 won:** ăn ngoài 1 bữa/ngày, không cần tính giá từng món. Đây vẫn rẻ hơn mức 720.000 won nếu ăn ngoài cả ngày."
        ]
      },
      {
        heading: "Năm mẹo giảm tiền ăn",
        paragraphs: [
          "Những mẹo dưới đây không cần mua sắm gì thêm, chỉ cần đổi thói quen mua và nấu."
        ],
        items: [
          "**천원의 아침밥:** từ 2026, khoảng 200 trường tham gia bữa sáng 1.000 won cho sinh viên, phần còn lại do nhà nước và trường bù.",
          "**Giờ vàng của 편의점:** khuyến mãi 1+1, 2+1 thường áp cho sữa, mì và snack; hàng gần hạn giảm giá mạnh vào buổi tối.",
          "**Mua theo kg ở chợ:** thịt, rau, trứng rẻ hơn siêu thị, nhưng phải đi buổi sáng vì chợ đóng cửa đầu giờ chiều.",
          "**Nấu một lần, ăn hai bữa:** nấu cơm và thịt đủ cho 2–3 phần, để tủ lạnh, hôm sau hâm lại.",
          "**Đừng bỏ bữa để tiết kiệm:** tiền thuốc và thời gian nghỉ ốm tốn hơn số tiền tiết kiệm được."
        ]
      }
    ],
    faq: [
      {
        q: "200.000 won/tháng có đủ ăn không?",
        a: "Đủ nếu bạn tự nấu gần như toàn bộ và mua nguyên liệu ở chợ. Mức này tương đương khoảng 6.700 won/ngày, tức 2–3 bữa tự nấu."
      },
      {
        q: "Ăn ở căng tin trường có rẻ hơn tự nấu?",
        a: "Không hẳn. Căng tin 5.000–15.000 won/bữa, còn một bữa tự nấu khoảng 2.000–3.500 won. Căng tin tiện hơn, không rẻ hơn."
      },
      {
        q: "Có nên ăn 편의점 mỗi ngày?",
        a: "Chỉ khi bận. Ba bữa 편의점 khoảng 7.600 won/ngày, rẻ hơn ăn ngoài nhưng thiếu rau và thường nhiều muối."
      }
    ],
    sources: [
      {
        title: "Study in Korea (NIIED) – Living Costs and Expenses",
        url: "https://www.studyinkorea.go.kr/en_US/life/livingExpense.do"
      },
      {
        title: "Numbeo – Cost of Living in Seoul, mục Markets (12/2026)",
        url: "https://www.numbeo.com/cost-of-living/in/Seoul"
      },
      {
        title: "뉴데일리 – 편의점 도시락·참가격 외식 물가 (6/2026)",
        url: "https://biz.newdaily.co.kr/site/data/html/2026/06/22/2026062200053.html"
      },
      {
        title: "대한급식신문 – 천원의 아침밥, 200개 대학으로 확대 (4/2026)",
        url: "http://www.fsnews.co.kr/news/articleView.html?idxno=55752"
      }
    ]
  },
  {
    slug: "the-tmoney-giao-thong-han-quoc",
    category: "du-hoc",
    title: "Thẻ T-money và giá đi lại ở Hàn 2026: vé tàu, taxi, mẹo tiết kiệm",
    description: "Thẻ T-money giá 3.000 won, vé tàu điện 1.550 won từ 28/6/2025, taxi mở cửa 4.800 won. Bảng giá đầy đủ và mẹo tiết kiệm chi phí đi lại cho du học sinh.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Đi lại ở Hàn tốn bao nhiêu?",
        paragraphs: [
          "Một thẻ T-money trống giá khoảng **3.000 won**, vé tàu điện một lượt **1.550 won** (từ 28/6/2025), xe buýt 1.500 won. Đi 2 lượt/ngày trong 22 ngày, bạn tốn 68.200 won — khoảng 1,3 triệu đồng. Đây là giá vùng thủ đô, áp dụng cho Seoul, Gyeonggi, Incheon và các tuyến Korail."
        ]
      },
      {
        heading: "Bảng giá phương tiện",
        paragraphs: [
          "Giá dưới đây là giá niêm yết tại Seoul, cập nhật tháng 12/2026. Vé tháng lấy từ Numbeo; các mức còn lại theo thông báo của thành phố và nhà vận hành."
        ],
        table: {
          head: [
            "Loại",
            "Giá (won)"
          ],
          rows: [
            [
              "Thẻ T-money trống",
              "3.000"
            ],
            [
              "Tàu điện, trả bằng thẻ",
              "1.550"
            ],
            [
              "Tàu điện, vé giấy",
              "1.650"
            ],
            [
              "Xe buýt thường",
              "1.500"
            ],
            [
              "Xe buýt làng",
              "1.200"
            ],
            [
              "Vé tháng tham khảo",
              "63.500"
            ],
            [
              "Taxi, giá mở cửa (1,6 km đầu)",
              "4.800"
            ],
            [
              "Taxi, mỗi km tiếp theo",
              "800"
            ]
          ]
        }
      },
      {
        heading: "Mua, nạp và hoàn thẻ",
        paragraphs: [
          "Mua ở 편의점 (GS25, CU, 7-Eleven, Emart24) hoặc máy bán vé trong ga tàu. Nạp bằng tiền mặt tại quầy hoặc máy nạp, mỗi lần tối thiểu 1.000 won.",
          "Thẻ dùng được toàn quốc và không có hạn sử dụng. Trước khi về nước, bạn có thể hoàn số dư còn lại; giữ lại thẻ cũng không sao vì lần sau sang vẫn dùng tiếp."
        ]
      },
      {
        heading: "Ba lỗi làm bạn trả thêm tiền",
        paragraphs: [
          "Phần lớn khoản trả thêm không đến từ giá vé mà từ cách đi. Ba lỗi dưới đây gặp nhiều nhất với sinh viên mới sang."
        ],
        items: [
          "**Không quẹt thẻ khi xuống tàu:** hệ thống không biết bạn xuống ở đâu, nên lần sau thẻ bị tính như một lượt mới và bạn mất quyền chuyển tuyến.",
          "**Mua vé giấy:** đắt hơn 100 won mỗi lượt và không được giảm giá khi chuyển tuyến.",
          "**Đi quá 10 km:** giá cơ bản chỉ tính cho 10 km đầu, mỗi chặng thêm cộng 100 won."
        ]
      },
      {
        heading: "Taxi và ứng dụng gọi xe",
        paragraphs: [
          "Taxi Seoul mở cửa **4.800 won** cho 1,6 km đầu, mỗi km sau khoảng **800 won**, và có phụ phí ban đêm từ 22:00 đến 04:00. Đi một mình thì taxi đắt hơn tàu điện vài lần, nên chỉ dùng khi đi nhóm hoặc có việc gấp.",
          "Ứng dụng phổ biến là **Kakao T**, ngoài ra có UT và TABA. Kakao T gọi được cả taxi thường lẫn taxi thương hiệu; với taxi thương hiệu, giá được hiển thị trước khi bạn xác nhận."
        ]
      },
      {
        heading: "Cách giảm tiền đi lại",
        paragraphs: [
          "**K-패스:** hoàn 20% cho người từ 35 tuổi, 30% cho người 19–34 tuổi, 53,3% cho hộ thu nhập thấp, với điều kiện đi ít nhất 15 lượt/tháng. Tiền hoàn về vào tháng sau.",
          "**Đi bộ và xe đạp công cộng:** 따릉이 có trạm khắp Seoul; chặng dưới 2 km thường nhanh hơn đi tàu vì không phải xuống ga.",
          "**Tránh taxi sau 22:00:** phụ phí ban đêm cộng vào giá mở cửa, nên chuyến ngắn cũng đắt hơn rõ rệt so với ban ngày."
        ]
      }
    ],
    faq: [
      {
        q: "Thẻ T-money giá bao nhiêu?",
        a: "Khoảng 3.000 won cho thẻ trống, chưa gồm tiền nạp. Thẻ in hình nhân vật hoặc bản giới hạn đắt hơn."
      },
      {
        q: "Một tháng đi tàu điện hết bao nhiêu?",
        a: "Đi 2 lượt/ngày, 22 ngày/tháng là 68.200 won. Nếu mua vé tháng, mức tham khảo trên Numbeo là 63.500 won."
      },
      {
        q: "Taxi ở Seoul có đắt không?",
        a: "Mở cửa 4.800 won cho 1,6 km, sau đó khoảng 800 won/km, cộng phụ phí 22:00–04:00. Đi một mình thì đắt hơn tàu điện vài lần."
      }
    ],
    sources: [
      {
        title: "한겨레 – 수도권 지하철 기본요금 1.550원 (6/2025)",
        url: "https://www.hani.co.kr/arti/society/society_general/1205148.html"
      },
      {
        title: "T-money Blog – Hướng dẫn thẻ giao thông cho người nước ngoài",
        url: "https://blog.tmoney.co.kr/결제를-간편하게/티머니-카드/한국-도착-후-대중교통-이것만-알면-돼요-외국인-교/"
      },
      {
        title: "Numbeo – Cost of Living in Seoul, mục Transportation (12/2026)",
        url: "https://www.numbeo.com/cost-of-living/in/Seoul"
      },
      {
        title: "카드고릴라 – K-패스·기후동행패스 환급 정리 (2026)",
        url: "https://www.card-gorilla.com/contents/detail/4301"
      }
    ]
  },
  {
    slug: "gui-tien-ve-viet-nam-tu-han",
    category: "du-hoc",
    title: "Gửi tiền về Việt Nam từ Hàn: phí, tỉ giá và giới hạn pháp lý",
    description: "Gửi tiền từ Hàn về Việt Nam: KB Quick Send phí 5.000 won, tỉ giá tham khảo 1 won = 19,34 đồng, người nước ngoài không có chứng từ bị giới hạn 50.000 USD/năm.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Gửi tiền về Việt Nam bằng cách nào?",
        paragraphs: [
          "Có hai cách phổ biến: chuyển khoản qua ngân hàng Hàn, hoặc dùng dịch vụ chuyển tiền quốc tế. Với vài trăm nghìn won mỗi lần, **KB Quick Send** là lựa chọn rẻ nhất trong hệ thống ngân hàng: phí cố định **5.000 won**, tiền đến trong ngày hoặc hôm sau, hỗ trợ Việt Nam.",
          "Tỉ giá tham khảo ngày 8/12/2026 là **1 won = 19,34 đồng** theo Wise. Tỉ giá đổi liên tục, bạn nên xem lại ngay trước khi bấm gửi thay vì tin vào con số trong bài này."
        ]
      },
      {
        heading: "So sánh phí các kênh",
        paragraphs: [
          "Bảng dưới dùng biểu phí KB công bố tháng 1/2026. Chuyển khoản thường tính phí theo bậc số tiền cộng điện phí cố định, nên gửi một lần lớn rẻ hơn nhiều lần nhỏ.",
          "Dịch vụ chuyển tiền quốc tế không công bố một mức phí chung vì phụ thuộc số tiền và tỉ giá tại thời điểm gửi. Bạn phải so tổng số tiền người nhận thực lĩnh, không so mỗi phí."
        ],
        table: {
          head: [
            "Kênh",
            "Phí",
            "Thời gian"
          ],
          rows: [
            [
              "KB Quick Send",
              "5.000 won",
              "Trong ngày – 1 ngày làm việc"
            ],
            [
              "KB chuyển thường, dưới 500 USD",
              "5.000 + 8.000 = 13.000 won",
              "1–3 ngày"
            ],
            [
              "KB chuyển thường, trên 10.000 USD",
              "25.000 + 8.000 = 33.000 won",
              "1–3 ngày"
            ],
            [
              "Dịch vụ chuyển tiền quốc tế",
              "Theo bảng giá riêng + chênh tỉ giá",
              "Vài phút – 1 ngày"
            ]
          ]
        }
      },
      {
        heading: "Giới hạn pháp lý bạn phải biết",
        paragraphs: [
          "Với người nước ngoài cư trú tại Hàn, nếu không có chứng từ thu nhập, mức gửi tối đa là **50.000 USD/năm**. Hạn mức này tính gộp cả tiền gửi về nước, tiền nạp vào tài khoản ngoại tệ của bạn và tiền quẹt thẻ ở nước ngoài.",
          "Nếu có chứng từ — hợp đồng lao động, bảng lương, giấy xác nhận học bổng — bạn gửi được theo đúng số đã chứng minh, không bị chặn ở 50.000 USD. Người Hàn Quốc không cần chứng từ thì được 100.000 USD/năm.",
          "Tuyệt đối không chia nhỏ để lách hạn mức. Cơ quan quản lý coi đó là hành vi chia nhỏ giao dịch và xử lý hình sự; đã có trường hợp bị xử vì chia hàng nghìn lệnh nhỏ."
        ]
      },
      {
        heading: "Phí ẩn: tỉ giá mới là chỗ mất tiền",
        paragraphs: [
          "Ngân hàng thường không gọi chênh tỉ giá là phí, nhưng đó là khoản lớn nhất. Cùng 1.000.000 won, chênh 1% tỉ giá là 10.000 won — gấp đôi phí chuyển của KB Quick Send.",
          "Ngân hàng nhận ở Việt Nam cũng có thể trừ thêm phí. Bạn hỏi trước ngân hàng thụ hưởng xem có miễn phí nhận không, và chọn chi nhánh có dịch vụ kiều hối thay vì chuyển vào tài khoản thường."
        ]
      },
      {
        heading: "Chuyển tiền khi bạn còn đang học",
        paragraphs: [
          "Học bổng và tiền làm thêm là hai nguồn hợp pháp. Giữ lại hợp đồng lao động, phiếu lương và giấy xác nhận học bổng — ngân hàng có thể hỏi khi số tiền lớn.",
          "Nếu bố mẹ gửi tiền sang rồi bạn gửi lại, hãy nói rõ nguồn gốc khi giao dịch. Chuyển qua lại nhiều lần với cùng một người dễ khiến giao dịch bị kiểm tra lâu hơn."
        ]
      },
      {
        heading: "Checklist trước khi bấm gửi",
        paragraphs: [
          "Năm bước dưới đây mất vài phút nhưng thường tiết kiệm được cả trăm nghìn won mỗi năm."
        ],
        items: [
          "**So tỉ giá ngân hàng với tỉ giá giữa thị trường:** chênh quá 1,5% thì tìm kênh khác.",
          "**Gộp nhiều lần nhỏ thành một lần lớn:** phí cố định, gửi 3 lần tốn gấp ba.",
          "**Kiểm tra tên và số tài khoản người nhận:** sai một ký tự là mất thêm phí sửa hoặc mất tiền.",
          "**Lưu biên lai và mã giao dịch** cho đến khi người nhận báo đã có tiền.",
          "**Tránh gửi sát cuối tuần hoặc ngày lễ Hàn Quốc:** tiền có thể treo đến thứ Hai."
        ]
      }
    ],
    faq: [
      {
        q: "Gửi 1 triệu won về Việt Nam mất bao nhiêu?",
        a: "Với KB Quick Send, phí 5.000 won. Người nhận được khoảng 19,3 triệu đồng theo tỉ giá 1 won = 19,34 đồng, trừ phí ngân hàng Việt Nam nếu có."
      },
      {
        q: "Người nước ngoài được gửi tối đa bao nhiêu?",
        a: "50.000 USD/năm nếu không có chứng từ thu nhập; có chứng từ thì gửi theo đúng thu nhập đã chứng minh. Không được chia nhỏ để lách hạn mức."
      },
      {
        q: "Có nên dùng dịch vụ chuyển tiền thay ngân hàng?",
        a: "Nên so cả phí và tỉ giá. Với khoản nhỏ, phí cố định 5.000 won của KB Quick Send thường khó đánh bại; với khoản lớn, chênh tỉ giá quan trọng hơn phí."
      }
    ],
    sources: [
      {
        title: "KB의 생각 – 해외송금 수수료 (1/2026)",
        url: "https://kbthink.com/fx/overseas-remittance-fees.html"
      },
      {
        title: "KB의 생각 – 유학생, 영주권자, 비거주자 해외송금 한도",
        url: "https://kbthink.com/fx/overseas-remittance-limit.html"
      },
      {
        title: "Wise – Tỉ giá KRW/VND ngày 8/12/2026",
        url: "https://wise.com/us/currency-converter/krw-to-vnd-rate"
      }
    ]
  },
  {
    slug: "vay-hoac-tra-gop-hoc-phi-du-hoc-han",
    category: "du-hoc",
    title: "Vay và trả góp học phí du học Hàn: kênh nào thật, rủi ro gì?",
    description: "Du học sinh khó vay ngân hàng Hàn: phổ biến là trả góp học phí 2–4 đợt tại trường, vay tối đa 3 triệu won ở Gwangju Bank, hoặc vay BIDV lãi 7–13%/năm.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Có vay được học phí ở Hàn không?",
        paragraphs: [
          "Được, nhưng ít lựa chọn hơn bạn tưởng. Ngân hàng Hàn hầu như không cho du học sinh vay học phí vì bạn không có lịch sử tín dụng và thu nhập ổn định. Ba kênh thật sự tồn tại: **trả góp trong trường**, **khoản vay nhỏ cho du học sinh**, và **vay từ ngân hàng Việt Nam**.",
          "Trả góp trong trường là kênh phổ biến nhất và không tốn lãi. Hai kênh còn lại đều cần giấy tờ và có rủi ro riêng, nên đọc kỹ trước khi ký."
        ]
      },
      {
        heading: "Trả góp học phí tại trường",
        paragraphs: [
          "Nhiều trường chia học phí thành **2–4 đợt** trong học kỳ, đăng ký online trước khi hết hạn. Ví dụ Đại học Quốc gia Jeonbuk (JBNU) mở đăng ký vào tháng 2 cho học kỳ 1, cho chọn chia 2 hoặc 4 lần.",
          "Không phải trường nào cũng cho du học sinh trả góp. Một số trường ghi rõ trong thông báo là sinh viên quốc tế không được đăng ký, nên bạn phải đọc thông báo của chính trường mình chứ không nghe theo kinh nghiệm của trường khác.",
          "Rủi ro: trượt một đợt là mất quyền trả góp và phải đóng phần còn lại ngay; chậm quá hạn có thể bị xử lý thôi học vì chưa đăng ký."
        ]
      },
      {
        heading: "Vay tại ngân hàng Hàn",
        paragraphs: [
          "Sản phẩm dành riêng cho du học sinh rất ít. **Gwangju Bank TOGETHER 유학생신용대출** là khoản vay tín dụng đầu tiên thuộc loại này: hạn mức **1–3 triệu won**, thời hạn tối thiểu 3 tháng, dành cho du học sinh 12 quốc gia trong đó có Việt Nam.",
          "Số tiền này đủ trả một phần học phí hoặc vài tháng sinh hoạt, không đủ cho cả năm. Đổi lại hồ sơ đơn giản, nộp qua ứng dụng ngân hàng và không cần thế chấp."
        ],
        table: {
          head: [
            "Kênh",
            "Hạn mức",
            "Thời hạn / lãi suất",
            "Điều kiện chính"
          ],
          rows: [
            [
              "Trả góp tại trường",
              "Toàn bộ học phí kỳ đó",
              "2–4 đợt, không lãi",
              "Đăng ký đúng hạn; có trường không cho du học sinh"
            ],
            [
              "Gwangju Bank TOGETHER",
              "1–3 triệu won",
              "Tối thiểu 3 tháng",
              "Du học sinh 12 nước, đang theo học tại trường Hàn"
            ],
            [
              "Vay du học tại Việt Nam (BIDV)",
              "Tối đa 100% chi phí",
              "Tới 10 năm, 7–13%/năm",
              "Có tài sản đảm bảo"
            ]
          ]
        }
      },
      {
        heading: "Vay từ Việt Nam",
        paragraphs: [
          "Ngân hàng Việt Nam cho vay du học với hạn mức tối đa **100% tổng chi phí**, kỳ hạn tới **10 năm**, lãi suất tham khảo **7–13%/năm** theo công bố của BIDV năm 2026. Điều kiện bắt buộc là có tài sản đảm bảo như nhà đất hoặc sổ tiết kiệm.",
          "Khoản vay tính bằng đồng và bố mẹ trả bằng đồng. Nếu tỉ giá won giảm, số tiền bạn gửi về quy ra đồng ít đi, trong khi nợ vẫn tính bằng đồng — đó là rủi ro tỉ giá thường bị bỏ qua."
        ]
      },
      {
        heading: "Rủi ro cần biết trước khi ký",
        paragraphs: [
          "Không có khoản vay nào rẻ hơn học bổng. Trước khi vay, hãy thử xin miễn giảm của trường và các quỹ học bổng, vì đó là tiền không phải trả lại."
        ],
        items: [
          "**Mất quyền trả góp giữa kỳ:** một đợt chậm là toàn bộ phần còn lại đến hạn ngay.",
          "**Ảnh hưởng gia hạn visa:** gia hạn D-2 cần giấy xác nhận đã đóng học phí; trả góp chưa xong thì chưa có giấy.",
          "**Lãi suất thả nổi:** vay ở Việt Nam thường cố định năm đầu, sau đó theo lãi huy động cộng biên độ.",
          "**Vay nóng và dịch vụ làm hồ sơ:** lãi rất cao, giấy tờ giả là vi phạm pháp luật và có thể bị từ chối visa.",
          "**Không có lịch sử tín dụng:** vay nhỏ ở Hàn và trả đúng hạn giúp bạn xây hồ sơ cho các khoản sau."
        ]
      },
      {
        heading: "Nên chọn kênh nào?",
        paragraphs: [
          "Thứ tự thực tế: xin học bổng và miễn giảm của trường trước, rồi đăng ký trả góp, rồi mới vay. Mỗi bậc đều giảm số tiền phải trả lãi.",
          "Nếu buộc phải vay, vay ở Việt Nam có tài sản đảm bảo thường rẻ hơn vay tiêu dùng ở Hàn, nhưng chỉ nên vay phần học phí, không vay cho sinh hoạt.",
          "Trước khi ký, tính tổng số tiền phải trả cuối cùng chứ không chỉ lãi suất năm đầu. Một khoản 7%/năm trả góp đều trong 10 năm tốn thêm gần 40% khoản vay ban đầu."
        ]
      }
    ],
    faq: [
      {
        q: "Du học sinh có được vay học phí ở Hàn không?",
        a: "Có nhưng hạn chế. Khoản vay du học sinh phổ biến nhất là TOGETHER của Gwangju Bank, tối đa 3 triệu won. Phần lớn học phí vẫn phải trả bằng tiền của gia đình hoặc vay từ Việt Nam."
      },
      {
        q: "Trả góp học phí có mất lãi không?",
        a: "Không, trường không tính lãi. Nhưng bạn phải đăng ký đúng hạn và không được trượt đợt nào, nếu không phần còn lại đến hạn ngay."
      },
      {
        q: "Vay BIDV cần gì?",
        a: "Tài sản đảm bảo như nhà đất hoặc sổ tiết kiệm, hồ sơ nhập học và chứng minh chi phí. Hạn mức tối đa 100% chi phí, kỳ hạn tới 10 năm, lãi suất tham khảo 7–13%/năm."
      }
    ],
    sources: [
      {
        title: "BIDV – Vay tiền ngân hàng du học (2026)",
        url: "https://bidv.com.vn/bidv/bidv-blog/tin-dung/hinh-thuc-vay-tien-ngan-hang"
      },
      {
        title: "아시아경제 – 광주은행 TOGETHER유학생신용대출 (7/2025)",
        url: "https://www.asiae.co.kr/article/2025070211263618183"
      },
      {
        title: "전북대학교 – 2026학년도 1학기 등록금 분할납부 안내",
        url: "https://csai.jbnu.ac.kr/bbs/csai/4929/380476/artclView.do?layout=unknown"
      },
      {
        title: "서원대학교 – 2026학년도 2학기 등록금 분할납부 안내",
        url: "https://www.seowon.ac.kr/bbs/webtoon/990/93862/artclView.do?layout=unknown"
      }
    ]
  },
  {
    slug: "kham-benh-o-han-quoc-du-hoc-sinh",
    category: "du-hoc",
    title: "Đi khám bệnh ở Hàn Quốc: chọn 의원 hay bệnh viện, đặt lịch và chi phí",
    description: "Đi khám ở Hàn Quốc: bệnh nhẹ vào 의원 không cần hẹn, bệnh viện lớn cần giấy giới thiệu. Xem mức đồng chi trả 30–60% và các câu tiếng Hàn cần biết trước khi đi.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Đi khám bệnh ở Hàn Quốc: nên vào đâu trước?",
        paragraphs: [
          "Với bệnh thường như cảm, đau họng hay đau bụng, bạn nên đến **의원** (phòng khám tư) gần nhà. Những nơi này khám nhanh, thường không cần hẹn trước và bạn chỉ trả khoảng 30% viện phí. Bệnh viện lớn để dành cho ca nặng hoặc khi cần xét nghiệm chuyên sâu."
        ]
      },
      {
        heading: "의원, 병원 và bệnh viện lớn khác nhau thế nào?",
        paragraphs: [
          "**의원** là phòng khám một hoặc vài chuyên khoa, chủ yếu khám ngoại trú. **병원** có giường nội trú và nhiều khoa hơn, còn **종합병원** phải có ít nhất 100 giường và 7 chuyên khoa trở lên theo Luật Y tế, nên xử lý được ca phức tạp hơn.",
          "Trên cùng là **상급종합병원** (bệnh viện tuyến ba), nơi điều trị bệnh nặng. Muốn khám ở đây, bạn nên xin **진료의뢰서** (giấy giới thiệu) từ phòng khám hoặc bệnh viện tuyến dưới. Tự đến mà không có giấy giới thiệu, bạn vẫn được khám nhưng phải trả toàn bộ phí khám ban đầu và phần đồng chi trả cao hơn."
        ],
        table: {
          head: [
            "Loại cơ sở",
            "Phù hợp với",
            "Bạn trả (ngoại trú, có bảo hiểm, 2025)"
          ],
          rows: [
            [
              "의원 (phòng khám)",
              "Cảm, đau họng, đau bụng, tái khám",
              "30%"
            ],
            [
              "병원",
              "Bệnh cần nội trú hoặc nhiều chuyên khoa",
              "40%"
            ],
            [
              "종합병원",
              "Bệnh nặng, cần xét nghiệm và chuyên gia",
              "50%"
            ],
            [
              "상급종합병원",
              "Bệnh hiểm nghèo, ca phức tạp",
              "100% phí khám + 60% phần còn lại"
            ]
          ]
        }
      },
      {
        heading: "Đặt lịch và các bước đi khám",
        paragraphs: [
          "Phòng khám nhỏ thường nhận khách đến trực tiếp. Bạn lấy số ở quầy, điền **문진표** (phiếu thông tin bệnh) rồi chờ gọi tên. Nếu muốn chắc chắn, hãy gọi điện trước hoặc đặt qua Naver Map, KakaoTalk khi phòng khám có hỗ trợ.",
          "Khi vào phòng, bạn nói triệu chứng bằng tiếng Hàn đơn giản hoặc mở ứng dụng dịch. Bác sĩ khám, kê **처방전** (đơn thuốc), bạn ra quầy **수납** thanh toán rồi sang nhà thuốc bên cạnh lấy thuốc."
        ],
        items: [
          "Đau đầu — 머리가 아파요",
          "Sốt — 열이 있어요",
          "Ho — 기침이 나요",
          "Đau bụng — 배가 아파요",
          "Tôi dị ứng thuốc — 약 알레르기가 있어요",
          "Có nói tiếng Anh không? — 영어 할 수 있어요?"
        ]
      },
      {
        heading: "Chi phí khám: bạn trả bao nhiêu?",
        paragraphs: [
          "Theo biểu phí của bảo hiểm y tế quốc gia năm 2025, bạn trả **30%** viện phí ở 의원, **40%** ở 병원, **50%** ở 종합병원. Ở 상급종합병원, phí khám ban đầu do bạn trả 100%, phần điều trị còn lại trả 60%. Thuốc mua theo đơn ở nhà thuốc cũng có mức đồng chi trả 30%.",
          "Không phải mọi khoản đều được bảo hiểm trả. Các dịch vụ **비급여** như thẩm mỹ, kính, niềng răng, phòng bệnh cao cấp hay một số xét nghiệm tự chọn bạn phải trả đủ. Hãy hỏi trước “이거 보험 되나요?” (khoản này có bảo hiểm không) nếu bạn muốn biết chắc.",
          "Người không có bảo hiểm trả 100% hóa đơn, nên một ca nhẹ cũng có thể thành khoản lớn. Trong nhóm người nước ngoài gặp khó khăn kinh tế, **36,2%** nói đã bỏ khám vì viện phí theo khảo sát công bố năm 2026, vì vậy đừng để giấy tờ bảo hiểm bị gián đoạn."
        ]
      },
      {
        heading: "Không nói được tiếng Hàn thì làm sao?",
        paragraphs: [
          "Bệnh viện lớn thường có **국제진료센터** (trung tâm khám cho người nước ngoài) với nhân viên nói tiếng Anh. Bạn có thể gọi **1345** để hỏi thông tin bằng tiếng Việt trước khi đi, hoặc nhờ văn phòng quốc tế của trường giới thiệu phòng khám quen sinh viên.",
          "Trong trường, **trung tâm y tế** thường khám miễn phí hoặc rất rẻ cho sinh viên, có điều dưỡng và đôi khi có bác sĩ. Đây là lựa chọn đầu tiên cho cảm nhẹ, xin giấy nghỉ ốm hoặc tiêm phòng; nếu cần chuyên khoa, họ sẽ chỉ bạn nơi phù hợp.",
          "Mang theo **thẻ cư trú ARC** và thẻ bảo hiểm nếu có. Ở quầy tiếp nhận, câu cần thiết là “예약했어요” (tôi đã đặt lịch) hoặc “처음 왔어요” (lần đầu đến)."
        ]
      }
    ],
    faq: [
      {
        q: "Không có bảo hiểm y tế thì một lần khám tốn bao nhiêu?",
        a: "Bạn trả toàn bộ hóa đơn theo giá của cơ sở, nên con số thay đổi rất nhiều giữa phòng khám nhỏ và bệnh viện lớn. Cách an toàn là hỏi giá trước ở quầy, chọn 의원 cho bệnh nhẹ và hoàn tất đăng ký bảo hiểm càng sớm càng tốt. Đừng dựa vào con số nghe trên mạng vì mỗi bệnh viện báo giá khác nhau."
      },
      {
        q: "Đi khám có cần đặt lịch trước không?",
        a: "Phòng khám nhỏ thường nhận khách trực tiếp, nhưng đặt trước giúp bạn không phải chờ lâu. Bệnh viện và tuyến ba gần như luôn cần lịch hẹn, và một số khoa yêu cầu giấy giới thiệu. Gọi điện hoặc kiểm tra trên Naver Map trước khi đi là cách nhanh nhất."
      },
      {
        q: "Tôi có thể dùng bảo hiểm của trường thay bảo hiểm quốc gia không?",
        a: "Không. Bảo hiểm tai nạn của trường chỉ chi trả một phần và không thay thế bảo hiểm y tế quốc gia bắt buộc. Khi đi khám, bệnh viện tra theo số ARC và áp quyền lợi bảo hiểm quốc gia; bảo hiểm tư nhân nếu có thì bạn ứng tiền rồi làm hồ sơ hoàn sau."
      }
    ],
    sources: [
      {
        title: "국민건강보험 급여의 범위 및 비용부담 (NHIS)",
        url: "https://www.nhis.or.kr/static/html/wbma/c/wbmac0103.html"
      },
      {
        title: "우리 건강 지키는 의료이용 리플릿 2025 (NHIS)",
        url: "https://www.nhis.or.kr/renewal_popup/poster/20250319_poster_page_1.html"
      },
      {
        title: "GUIDEBOOK for International Students (NIIED, Study in Korea)",
        url: "https://cdn.studyinkorea.go.kr/public/res/guide/guideBook_en.pdf"
      },
      {
        title: "유학생 22% 경제난… 체류 외국인 가장 큰 고충은 ‘병원비’ (경향신문, 2026)",
        url: "https://www.khan.co.kr/article/202603101513001"
      }
    ]
  },
  {
    slug: "muc-dong-bao-hiem-y-te-nhis-sinh-vien",
    category: "du-hoc",
    title: "Mức đóng bảo hiểm y tế NHIS cho du học sinh: công thức, giảm trừ và cách đóng",
    description: "Du học sinh D-2, D-4 đóng 79.320 KRW/tháng năm 2026, bằng 50% mức bình quân 158.630 KRW. Xem công thức, điều kiện giảm trừ và cách đóng đúng hạn trong năm 2026.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Du học sinh đóng bảo hiểm y tế bao nhiêu một tháng?",
        paragraphs: [
          "Năm 2026, du học sinh D-2 và D-4 đóng **79.320 KRW/tháng**, bằng 50% mức bình quân 158.630 KRW của người nước ngoài. Khoản này đã gồm bảo hiểm y tế và chăm sóc dài hạn, được ghi nhận khi bạn hoàn tất đăng ký người nước ngoài và đóng trước ngày 25 hàng tháng."
        ]
      },
      {
        heading: "Công thức tính mức đóng",
        paragraphs: [
          "Người nước ngoài cư trú dài hạn được tính như người Hàn: **thu nhập tháng × 7,19%** cộng **điểm tài sản × 211,5 KRW** (mức năm 2026). Nếu kết quả thấp hơn mức bình quân, NHIS áp mức bình quân thay vì số tính được.",
          "Với du học sinh gần như không có thu nhập và tài sản ở Hàn, mức áp thực tế là bình quân. Năm 2026, bình quân của người nước ngoài là **158.630 KRW**, gồm 140.210 KRW bảo hiểm y tế và 18.420 KRW chăm sóc dài hạn. Sau giảm trừ 50%, còn **79.320 KRW**.",
          "Con số này tăng nhẹ so với 76.390 KRW của năm 2025. Mức đóng được công bố theo năm, nên hóa đơn tháng 1 có thể khác tháng 12 của năm trước; hãy kiểm tra trên giấy báo mới thay vì dùng số cũ."
        ],
        table: {
          head: [
            "Thành phần",
            "Mức năm 2026"
          ],
          rows: [
            [
              "Tỷ lệ đóng bảo hiểm y tế",
              "7,19%"
            ],
            [
              "Tỷ lệ chăm sóc dài hạn",
              "0,9448%"
            ],
            [
              "Giá một điểm tài sản",
              "211,5 KRW"
            ],
            [
              "Bình quân người nước ngoài",
              "158.630 KRW/tháng"
            ],
            [
              "Du học sinh D-2, D-4 sau giảm 50%",
              "79.320 KRW/tháng"
            ],
            [
              "Mức năm 2025",
              "76.390 KRW/tháng"
            ]
          ]
        }
      },
      {
        heading: "Ai được giảm 50%?",
        paragraphs: [
          "Diện **D-2** (du học), **D-4** (học tiếng), du học sinh là người Hàn ở nước ngoài và F-4 du học được giảm 50%. Diện D-6 (tôn giáo) và G-1-6 được giảm 30%.",
          "Điều kiện đi kèm là thu nhập tháng **300.000 KRW trở xuống** và cơ sở tính thuế tài sản **135 triệu KRW trở xuống**. NHIS áp dụng tự động theo mã cư trú, nhưng nếu hồ sơ chưa khớp, bạn vẫn có thể bị tính đủ.",
          "Nếu hóa đơn tháng đầu cao hơn 79.320 KRW, đừng đoán. Hãy đến chi nhánh NHIS hoặc gọi **033-811-2000** để kiểm tra trước khi đóng, vì một sai sót nhỏ có thể bị truy thu về sau."
        ]
      },
      {
        heading: "Đóng thế nào và trễ hạn thì sao?",
        paragraphs: [
          "Hóa đơn được gửi về địa chỉ bạn khai với NHIS. Bạn đóng **trước ngày 25** hàng tháng cho kỳ tháng sau bằng trích nợ tự động, tài khoản ảo, ngân hàng, thanh toán điện tử, thẻ tại chi nhánh hoặc cổng thu.",
          "Nên đăng ký **자동이체** (trích nợ tự động) và **환급사전계좌** (tài khoản nhận hoàn) để không quên và nhận lại tiền nếu có. Khi đổi nhà, cập nhật địa chỉ với NHIS và trường để hóa đơn không bị thất lạc.",
          "Trễ hạn không chỉ làm gián đoạn quyền lợi khám mà còn ảnh hưởng giấy tờ cư trú. NHIS ghi rõ nợ phí có thể khiến việc gia hạn visa bị hạn chế, và khoản đã đóng không được hoàn khi bạn về nước."
        ]
      },
      {
        heading: "Kiểm tra, khiếu nại và lúc về nước",
        paragraphs: [
          "Bạn có thể xem mức đóng và lịch sử thanh toán trên ứng dụng **The건강보험** hoặc website NHIS. Nếu thấy sai, gọi **1577-1000** (bấm số 7 để gặp tư vấn nước ngoài) hoặc **033-811-2000** cho tiếng Việt.",
          "Trước khi về nước hẳn, hãy thông báo cho NHIS và giữ lại biên lai, giấy xác nhận. Bảo hiểm không hoàn phí đã đóng, nhưng giấy tờ này cần cho việc chốt sổ và tránh bị truy thu sau này.",
          "Khi quay lại Hàn học tiếp, bạn sẽ được ghi nhận lại theo thẻ cư trú mới. Đừng để khoảng trống quá dài mà không kiểm tra, vì quyền lợi chỉ tính từ khi bạn được ghi nhận lại."
        ]
      }
    ],
    faq: [
      {
        q: "Mức 79.320 KRW đã bao gồm bảo hiểm chăm sóc dài hạn chưa?",
        a: "Có. Con số các trường thông báo là tổng mức đóng hàng tháng, gồm bảo hiểm y tế và bảo hiểm chăm sóc dài hạn. Nếu hóa đơn tách hai dòng, tổng cộng vẫn là số bạn phải trả, nên hãy cộng lại trước khi so sánh."
      },
      {
        q: "Đi làm thêm có làm mất mức giảm 50% không?",
        a: "Điều kiện giảm là thu nhập tháng 300.000 KRW trở xuống và tài sản chịu thuế 135 triệu KRW trở xuống. Nếu thu nhập của bạn vượt mức này và được ghi nhận, khoản giảm có thể bị điều chỉnh. Hỏi NHIS trước khi nhận việc có thu nhập cao hơn."
      },
      {
        q: "Không đóng bảo hiểm có bị chặn gia hạn visa không?",
        a: "Có thể. NHIS nêu rõ nợ phí dẫn đến hạn chế quyền lợi khám và hạn chế gia hạn visa. Trước khi nộp hồ sơ gia hạn, hãy kiểm tra và thanh toán hết nợ, vì cơ quan xuất nhập cảnh kiểm tra khoản này."
      }
    ],
    sources: [
      {
        title: "보험료 부과 및 납부 — 외국인·재외국민 건강보험 (NHIS)",
        url: "https://www.nhis.or.kr/nhis/policy/wbhada02500m01.do"
      },
      {
        title: "2026년도 보험료율 인상 안내 (NHIS)",
        url: "https://edi.nhis.or.kr/portal/images/popup/20251204_pop01longdesc.html"
      },
      {
        title: "Fall 2026 NHIS Guide for International Students (Korea University)",
        url: "https://gsc.korea.ac.kr/gsc/DegreeUndergraduate/Notice/Notice.do?articleNo=811976&mode=view"
      },
      {
        title: "재외국민 및 외국인 지역보험료 부과기준 (NHIS)",
        url: "https://www.nhis.or.kr/static/html/wbma/b/wbmab0103.html"
      }
    ]
  },
  {
    slug: "suc-khoe-tinh-than-du-hoc-sinh",
    category: "du-hoc",
    title: "Sức khoẻ tinh thần khi du học Hàn: tư vấn trong trường và đường dây nóng",
    description: "Căng thẳng, mất ngủ, cô đơn khi du học là chuyện thường gặp. Trường có tư vấn miễn phí; 109 và trung tâm dành cho người nước ngoài hỗ trợ khi bạn cần.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Khi tinh thần đi xuống, bạn nên tìm ai?",
        paragraphs: [
          "Khi tinh thần đi xuống, bạn không cần tự xoay xở một mình. Hầu hết trường có **trung tâm tư vấn tâm lý miễn phí**, thường phục vụ cả sinh viên quốc tế; bạn có thể đặt lịch qua website hoặc email. Nếu khủng hoảng, gọi **109** hoặc đến trung tâm dành cho người nước ngoài."
        ]
      },
      {
        heading: "Đâu là dấu hiệu cần tìm giúp?",
        paragraphs: [
          "Nhớ nhà, buồn và mệt trong vài tuần đầu là phản ứng thường gặp khi đổi môi trường. Điều đáng chú ý là khi những cảm giác này **kéo dài trên hai tuần** và bắt đầu ảnh hưởng đến việc học, giấc ngủ hoặc quan hệ với người khác.",
          "Các dấu hiệu nên tìm hỗ trợ: mất ngủ hoặc ngủ quá nhiều, ăn uống thay đổi rõ, mất hứng thú với việc từng thích, không thể tập trung, lo lắng kéo dài, hoặc thu mình khỏi bạn bè. Có ý nghĩ làm hại bản thân là dấu hiệu cần giúp **ngay lập tức**, không chờ đợi.",
          "Đây không phải là chuyện ý chí hay yếu đuối. Cũng như sốt hay đau dạ dày, sức khoẻ tinh thần có thể cần được khám và điều trị; càng nói ra sớm, bạn càng ít phải chịu đựng một mình."
        ]
      },
      {
        heading: "Tư vấn trong trường: miễn phí và bảo mật",
        paragraphs: [
          "Hầu hết đại học Hàn có **학생상담센터** (trung tâm tư vấn sinh viên) với chuyên viên tâm lý. Buổi đầu thường là nói chuyện để hiểu vấn đề, sau đó hai bên chọn mục tiêu và số buổi; thông tin được bảo mật và không ghi vào học bạ.",
          "Ví dụ, Trung tâm Đời sống và Văn hoá Campus của Đại học Quốc gia Seoul có dịch vụ tư vấn cho sinh viên quốc tế, điện thoại **02-880-9535~8**. Các trường khác cũng có đầu mối tương tự trong mục Student Support trên website trường.",
          "Nếu vấn đề vượt quá phạm vi tư vấn, trung tâm có thể giới thiệu bạn đến **정신건강의학과** (khoa tâm thần kinh) ở bệnh viện. Đi khám chuyên khoa không có nghĩa là bạn bị bệnh nặng; đó là bước chăm sóc tiếp theo khi cần."
        ]
      },
      {
        heading: "Đường dây nóng và trung tâm ngoài trường",
        paragraphs: [
          "**109** là số tư vấn khủng hoảng của Bộ Y tế và Phúc lợi, miễn phí và có thể kết nối với cơ quan cấp cứu khi cần. Nếu bạn đang ở tình trạng nguy hiểm, gọi **119** để được đưa đến bệnh viện.",
          "Tại Seoul, **Trung tâm Người nước ngoài Seoul** có chương trình tư vấn tâm lý 1:1 miễn phí, 5 buổi, bằng tiếng Hàn, tiếng Anh hoặc tiếng Trung. Chương trình năm 2026 nhận đăng ký từ tháng 2 đến tháng 10, đăng ký trực tiếp tại 40 Dosin-ro, Yeongdeungpo-gu; điện thoại **02-2229-4900**.",
          "Tổng đài **1345** cung cấp thông tin sinh hoạt bằng tiếng Việt, gồm cả địa chỉ cơ sở y tế và thủ tục. Bạn cũng có thể hỏi văn phòng quốc tế của trường về danh sách bác sĩ hoặc chuyên viên nói tiếng Anh gần campus."
        ]
      },
      {
        heading: "Nói thế nào để được giúp?",
        paragraphs: [
          "Bạn không cần kể hết mọi chuyện trong lần đầu. Hãy bắt đầu bằng ba điều: bạn đang cảm thấy gì, chuyện đó kéo dài bao lâu, và nó ảnh hưởng đến sinh hoạt nào. Viết ra giấy trước nếu bạn sợ quên hoặc ngại nói."
        ],
        items: [
          "Tôi ngủ không được — 요즘 잠을 못 자요",
          "Tôi rất lo lắng — 너무 불안해요",
          "Tôi muốn được tư vấn — 상담받고 싶어요",
          "Tôi cần gặp bác sĩ — 의사 선생님을 만나고 싶어요",
          "Bạn có thể nói tiếng Anh không? — 영어 할 수 있어요?"
        ]
      },
      {
        heading: "Chăm sóc bản thân mỗi ngày",
        paragraphs: [
          "Ngủ đúng giờ, ăn đủ bữa và vận động nhẹ mỗi ngày giúp tâm trạng ổn định hơn. Giữ liên lạc với gia đình và một người bạn tin cậy, kể cả khi bạn chỉ muốn im lặng; sự kết nối đều đặn quan trọng hơn những cuộc gọi dài.",
          "Tham gia câu lạc bộ hoặc nhóm sinh viên quốc tế để có người cùng trải nghiệm. Nếu bạn thấy mình đang tránh tất cả các hoạt động, đó là lúc nên đặt lịch tư vấn thay vì chờ “ổn hơn rồi tính”.",
          "Đừng tự mua thuốc ngủ hoặc dùng rượu để dễ ngủ. Những cách này che triệu chứng tạm thời và có thể làm vấn đề nặng hơn; hãy để bác sĩ hoặc dược sĩ tư vấn."
        ]
      }
    ],
    faq: [
      {
        q: "Tư vấn tâm lý trong trường có tốn tiền không?",
        a: "Phần lớn trường cung cấp miễn phí cho sinh viên đang theo học, thường giới hạn số buổi mỗi học kỳ. Bạn nên hỏi rõ số buổi, thời lượng và có phiên dịch hay không ngay khi đặt lịch. Dịch vụ ngoài trường và khám chuyên khoa có thể thu phí."
      },
      {
        q: "Gọi 109 có nói tiếng Việt được không?",
        a: "Nếu bạn chưa đủ tiếng Hàn để gọi 109, hãy nhờ bạn cùng phòng hoặc văn phòng quốc tế gọi cùng. Với tư vấn bằng tiếng Anh, Trung tâm Người nước ngoài Seoul là lựa chọn phù hợp hơn. Nếu đang nguy hiểm, gọi 119 trước."
      },
      {
        q: "Đi khám tâm lý có ảnh hưởng đến visa không?",
        a: "Không. Hồ sơ khám và tư vấn là thông tin y tế được bảo mật, không tự động gửi cho trường hay cơ quan xuất nhập cảnh. Việc đi khám không phải lý do để từ chối gia hạn visa; điều ảnh hưởng visa là nợ bảo hiểm hoặc vi phạm cư trú."
      }
    ],
    sources: [
      {
        title: "분산된 자살예방 상담전화, 1월 1일부터 ‘109’로 통합 운영 (보건복지부)",
        url: "https://www.mohw.go.kr/board.es?mid=a10503010100&bid=0027&act=view&list_no=1479607"
      },
      {
        title: "서울외국인주민센터 무료 심리상담 프로그램 안내 (2026)",
        url: "https://global.seoul.go.kr/hmpg/sinf/cnew/cnot/bordContDetail.do?bbs_no=12&pst_no=4B3705113F930144E063C0A8A0238A31"
      },
      {
        title: "Counseling Services for Bilingual/International Students (SNU CCLC)",
        url: "https://cls.snu.ac.kr/notice?mod=document&uid=73749"
      },
      {
        title: "국가정신건강정보포털 (보건복지부 국립정신건강센터)",
        url: "https://www.mentalhealth.go.kr"
      }
    ]
  },
  {
    slug: "cap-cuu-va-goi-119-han-quoc",
    category: "du-hoc",
    title: "Gọi cấp cứu 119 ở Hàn Quốc: cách gọi, xe cứu thương và chi phí",
    description: "Xe cứu thương 119 miễn phí trên toàn Hàn Quốc. Cách gọi, nói gì, khi nào gọi 119 thay vì tự đến viện và chi phí cấp cứu bạn cần biết trước khi thật sự cần.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Gọi 119 khi nào và có mất tiền không?",
        paragraphs: [
          "Gọi **119** khi tính mạng bị đe doạ hoặc bạn cần xe cứu thương. Xe của lực lượng cứu hoả **miễn phí trên toàn Hàn Quốc**, không tính theo quãng đường; viện phí sau đó mới là khoản bạn phải trả theo bảo hiểm. Khi gọi, nói rõ địa chỉ và tình trạng người bệnh."
        ]
      },
      {
        heading: "Khi nào nên gọi 119?",
        paragraphs: [
          "Gọi ngay khi có **đau ngực, khó thở, ngất, co giật, chảy máu nhiều, chấn thương nặng** hoặc tai nạn giao thông. Ngộ độc, bỏng nặng, đuối nước và các ca có nguy cơ tử vong cũng thuộc nhóm này.",
          "Không dùng 119 cho cảm nhẹ, tái khám định kỳ hay để “đi viện cho nhanh”. Xe cấp cứu được điều từ trạm gần nhất và có thể đang cần cho ca khác; một cuộc gọi không cần thiết có thể làm chậm người thật sự nguy kịch.",
          "Nếu bạn không chắc mình có cần cấp cứu hay không, hãy gọi. Tổng đài sẽ hỏi triệu chứng và quyết định có cử xe hay hướng dẫn bạn đến cơ sở phù hợp."
        ]
      },
      {
        heading: "Cách gọi và những gì cần nói",
        paragraphs: [
          "Bấm **119**, nói “구급차” (xe cứu thương) hoặc “응급환자” (bệnh nhân cấp cứu). Địa chỉ cần có tên đường, số nhà, tầng và một điểm dễ nhận ra; nếu ở trong trường, nói tên toà nhà và cổng gần nhất."
        ],
        items: [
          "Không thở được — 숨을 못 쉬어요",
          "Đau ngực — 가슴이 아파요",
          "Chảy máu nhiều — 피가 많이 나요",
          "Bất tỉnh — 의식이 없어요",
          "Tôi bị tai nạn — 사고가 났어요",
          "Xin hãy giúp tôi — 도와주세요"
        ]
      },
      {
        heading: "Xe 119 và xe cứu thương tư",
        paragraphs: [
          "Nghe hướng dẫn sơ cứu của tổng đài và **không cúp máy** cho đến khi được yêu cầu. Nếu có người xung quanh, đưa điện thoại cho họ khi họ nói tiếng Hàn tốt hơn; đồng thời cử người xuống đón xe.",
          "Bạn có thể gửi vị trí qua ứng dụng **119신고** nếu không biết địa chỉ chính xác. Ứng dụng cũng cho phép gọi mà không cần nói nhiều, phù hợp khi bạn đang hoảng hoặc không đủ tiếng Hàn."
        ],
        table: {
          head: [
            "Tiêu chí",
            "Xe 119",
            "Xe tư/bệnh viện"
          ],
          rows: [
            [
              "Chi phí",
              "Miễn phí",
              "Thu phí theo quãng đường và dịch vụ"
            ],
            [
              "Chọn bệnh viện",
              "Bệnh viện gần nhất có khả năng xử lý",
              "Có thể chọn theo yêu cầu"
            ],
            [
              "Khi nào dùng",
              "Cấp cứu, nguy hiểm tính mạng",
              "Chuyển viện có kế hoạch, dịch vụ riêng"
            ]
          ]
        }
      },
      {
        heading: "Chi phí sau khi vào viện",
        paragraphs: [
          "Xe miễn phí không có nghĩa là cả ca cấp cứu miễn phí. Có bảo hiểm, bạn trả **20%** viện phí nội trú và **30–60%** ngoại trú tuỳ tuyến; dịch vụ ngoài danh mục như phòng đơn, vật tư đặc biệt có thể phải trả đủ.",
          "Giữ **hóa đơn và giấy ra viện** để đối chiếu với bảo hiểm hoặc công ty bảo hiểm tư nhân. Nếu bệnh viện yêu cầu đặt cọc, hỏi rõ khoản nào được bảo hiểm trả và khoản nào không trước khi ký.",
          "Nếu bạn không có bảo hiểm, chi phí cấp cứu có thể rất cao. Đây là lý do nên duy trì bảo hiểm y tế quốc gia liên tục, kể cả trong học kỳ bạn không đi khám."
        ]
      },
      {
        heading: "Chuẩn bị trước để không mất thời gian",
        paragraphs: [
          "Lưu **119**, địa chỉ nhà bằng tiếng Hàn, tên thuốc đang dùng, dị ứng và người liên hệ khẩn cấp trong điện thoại. Một tờ giấy trong ví cũng hữu ích nếu điện thoại hết pin.",
          "Dạy bạn cùng phòng hoặc người thân cách gọi 119 và nói tên bạn. Khi sang Hàn, hãy kiểm tra bệnh viện gần nhất có khoa cấp cứu và lưu địa chỉ; đừng chờ đến lúc cần mới tìm.",
          "Một số khu vực như Chungnam, Chungbuk và Incheon có phiên dịch ba bên khi gọi 119, nhưng không phải toàn quốc. Đừng dựa hoàn toàn vào dịch vụ này; hãy chuẩn bị địa chỉ viết sẵn và nhờ người xung quanh."
        ]
      }
    ],
    faq: [
      {
        q: "Xe cứu thương 119 có thật sự miễn phí không?",
        a: "Có. Theo 119.go.kr, xe của lực lượng cứu hoả miễn phí trên toàn quốc, không tính khoảng cách hay số người. Xe tư và xe do bệnh viện vận hành thì thu phí, nên hãy phân biệt rõ khi gọi."
      },
      {
        q: "119 có đưa tôi đến bệnh viện tôi chọn không?",
        a: "Không theo yêu cầu cá nhân. Xe sẽ đến cơ sở gần nhất có khả năng xử lý tình trạng của bạn, vì mục tiêu là giành thời gian. Nếu bạn muốn đến bệnh viện cụ thể, hãy tự di chuyển hoặc dùng xe tư khi tình trạng cho phép."
      },
      {
        q: "Tôi không nói được tiếng Hàn thì gọi 119 thế nào?",
        a: "Nói “English” hoặc tên ngôn ngữ của bạn, và cố gắng nói địa chỉ chậm rãi. Nếu có người xung quanh nói tiếng Hàn, đưa máy cho họ; ứng dụng 119신고 giúp gửi vị trí nên tổng đài vẫn tìm được bạn. Ở một số khu vực, tổng đài có thể kết nối phiên dịch ba bên."
      }
    ],
    sources: [
      {
        title: "소방상식 — 구급환자를 이송하면 요금을 받나요? (119 안전신고센터)",
        url: "https://www.119.go.kr/Center119/sense01.do"
      },
      {
        title: "GUIDEBOOK for International Students — Medical System (NIIED)",
        url: "https://cdn.studyinkorea.go.kr/public/res/guide/guideBook_en.pdf"
      },
      {
        title: "국민건강보험 급여의 범위 및 비용부담 (NHIS)",
        url: "https://www.nhis.or.kr/static/html/wbma/c/wbmac0103.html"
      },
      {
        title: "위급한 외국인들 살린 119···통역사 ‘24시간 재능기부’ 덕 (경향신문)",
        url: "https://www.khan.co.kr/article/202111281037001"
      }
    ]
  },
  {
    slug: "nha-thuoc-mua-thuoc-han-quoc",
    category: "du-hoc",
    title: "Nhà thuốc và mua thuốc ở Hàn Quốc: đơn thuốc, thuốc cảm và dược sĩ",
    description: "Ở Hàn, thuốc kê đơn phải có 처방전 từ bác sĩ; thuốc cảm bán tại nhà thuốc, một số loại ở cửa hàng tiện lợi. Cách đọc đơn và hỏi dược sĩ cho thật đúng cách.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Mua thuốc ở Hàn Quốc: cần đơn hay không?",
        paragraphs: [
          "Ở Hàn, **약국** (nhà thuốc) bán thuốc không kê đơn và pha thuốc theo đơn. Muốn mua kháng sinh hoặc thuốc điều trị bệnh mạn tính, bạn phải có **đơn của bác sĩ**; thuốc cảm, giảm đau, tiêu hoá thường có sẵn và dược sĩ sẽ tư vấn trực tiếp."
        ]
      },
      {
        heading: "Ba nhóm thuốc bạn sẽ gặp",
        paragraphs: [
          "**전문의약품** là thuốc kê đơn, chỉ bán khi có 처방전: kháng sinh, thuốc huyết áp, thuốc ngủ, thuốc chống trầm cảm. **일반의약품** là thuốc không kê đơn, mua tại nhà thuốc với sự tư vấn của dược sĩ.",
          "**안전상비의약품** là danh mục hẹp được phép bán ở cửa hàng tiện lợi, gồm giảm đau hạ sốt, thuốc cảm, thuốc tiêu hoá và một số loại dán. Danh mục này do Cơ quan An toàn Thực phẩm và Dược phẩm Hàn Quốc (MFDS) quy định, không thay thế việc khám bệnh.",
          "Không dùng kháng sinh còn thừa từ lần trước, không mua thuốc qua mạng không rõ nguồn và không uống thuốc của người khác. Những thói quen này che triệu chứng và có thể gây kháng thuốc hoặc phản ứng nặng."
        ]
      },
      {
        heading: "Từ phòng khám đến nhà thuốc",
        paragraphs: [
          "Bác sĩ kê **처방전** ghi tên thuốc, hàm lượng, số lần dùng mỗi ngày và số ngày. Bạn mang đơn đến nhà thuốc, thường nằm ngay cạnh phòng khám; dược sĩ pha thuốc, dán nhãn và giải thích cách dùng.",
          "Với thuốc theo đơn, bạn trả **30%** giá thuốc (mức năm 2025); phần còn lại bảo hiểm thanh toán. Thuốc mua tự do bạn trả đủ, nên hãy hỏi giá trước nếu ngân sách eo hẹp."
        ],
        items: [
          "Đơn thuốc — 처방전",
          "Uống thế nào? — 이 약 어떻게 먹어요?",
          "Ngày mấy lần? — 하루 몇 번이에요?",
          "Sau khi ăn? — 식후에 먹어요?",
          "Có gây buồn ngủ không? — 졸려요?",
          "Tôi đang dùng thuốc này — 이 약을 먹고 있어요"
        ]
      },
      {
        heading: "Đọc đơn thuốc và hộp thuốc",
        paragraphs: [
          "Trên đơn, **1일 3회** là ba lần một ngày, **식후 30분** là 30 phút sau ăn, **7일분** là thuốc dùng trong 7 ngày. Nếu có chữ **아침/점심/저녁**, đó là sáng, trưa, tối; đừng đoán theo thói quen ở nhà.",
          "Trên hộp thuốc, **효능·효과** là công dụng, **용법·용량** là cách dùng và liều, **주의사항** là lưu ý, **유효기간** là hạn dùng. Ảnh chụp hoặc bản dịch có thể giúp, nhưng hãy nhờ dược sĩ xác nhận trước khi uống.",
          "Thuốc cảm thường chứa acetaminophen; uống thêm thuốc giảm đau cùng hoạt chất có thể vượt liều. Hãy cho dược sĩ xem tất cả thuốc bạn đang dùng, kể cả thực phẩm chức năng và thuốc mang từ Việt Nam."
        ]
      },
      {
        heading: "Khi nào quay lại bác sĩ?",
        paragraphs: [
          "Sốt kéo dài hơn ba ngày, đau tăng dù đã uống thuốc, khó thở, phát ban, vàng da hoặc tiêu chảy có máu là những dấu hiệu cần khám lại. Đừng tiếp tục tự mua thuốc khi triệu chứng không đỡ sau 3–5 ngày.",
          "Nếu bạn bị dị ứng như nổi mề đay, sưng môi hoặc khó thở sau khi uống thuốc, hãy ngừng thuốc và đến cơ sở y tế ngay. Mang theo vỏ thuốc hoặc đơn để bác sĩ biết bạn đã dùng gì.",
          "Khi đi khám lần sau, mang theo đơn cũ và danh sách thuốc đang dùng. Điều này giúp tránh kê trùng hoạt chất và giúp bác sĩ hiểu vì sao lần trước không hiệu quả."
        ]
      },
      {
        heading: "Tìm nhà thuốc và giờ mở cửa",
        paragraphs: [
          "Nhà thuốc có biển **약** màu xanh hoặc chữ 약국; tìm trên Naver Map với từ khoá “약국” và xem giờ mở cửa. Nhiều nơi đóng cửa trưa và nghỉ chủ nhật, nhưng một số nhà thuốc trong bệnh viện hoặc khu đông người mở muộn hơn.",
          "Cửa hàng tiện lợi chỉ bán danh mục **안전상비의약품**, thường là thuốc giảm đau, cảm, tiêu hoá và dán. Nếu triệu chứng không rõ hoặc bạn đang mang thai, đang dùng thuốc khác, hãy đến nhà thuốc thay vì tự chọn.",
          "Giữ hóa đơn mua thuốc nếu bạn cần gửi công ty bảo hiểm tư nhân. Với bảo hiểm quốc gia, nhà thuốc đã trừ phần được chi trả ngay tại quầy, nên bạn chỉ trả phần của mình."
        ]
      }
    ],
    faq: [
      {
        q: "Mua kháng sinh không có đơn được không?",
        a: "Không. Kháng sinh là thuốc kê đơn, nhà thuốc không được bán nếu bạn không có 처방전. Nếu bạn còn thuốc thừa, đừng tự dùng lại vì liều và loại vi khuẩn có thể khác; hãy đi khám để được kê đơn phù hợp."
      },
      {
        q: "Thuốc cảm mua ở đâu?",
        a: "Bạn có thể mua thuốc cảm không kê đơn tại 약국 và hỏi dược sĩ về triệu chứng. Một số loại nằm trong danh mục 안전상비의약품 được bán ở cửa hàng tiện lợi, nhưng chỉ dùng cho triệu chứng nhẹ và trong thời gian ngắn."
      },
      {
        q: "Thuốc theo đơn có được bảo hiểm trả không?",
        a: "Có, với thuốc nằm trong danh mục được chi trả, bạn trả khoảng 30% giá thuốc theo đơn. Thuốc ngoài danh mục hoặc thuốc mua tự do bạn trả đủ. Hỏi dược sĩ “보험 되나요?” nếu bạn muốn biết trước."
      }
    ],
    sources: [
      {
        title: "일반의약품 개요 (식품의약품안전처 의약품안전나라)",
        url: "https://nedrug.mfds.go.kr/cntnts/35"
      },
      {
        title: "안전상비의약품 목록 (식품의약품안전처)",
        url: "https://nedrug.mfds.go.kr/pbp/CCBCA01/getList"
      },
      {
        title: "국민건강보험 급여의 범위 및 비용부담 — 약국 본인부담 30% (NHIS)",
        url: "https://www.nhis.or.kr/static/html/wbma/c/wbmac0103.html"
      }
    ]
  },
  {
    slug: "dang-ky-mon-hoc-han-quoc",
    category: "du-hoc",
    title: "Đăng ký môn học ở đại học Hàn Quốc: cách chọn, giành chỗ và tín chỉ",
    description: "Đăng ký môn ở đại học Hàn gồm ba vòng: giỏ hàng, đăng ký theo năm học và tuần chỉnh sửa. Đây là giới hạn tín chỉ, khung giờ và mẹo giành chỗ bạn cần biết trước.",
    date: "2026-12-07",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Đăng ký môn ở Hàn có khó không?",
        paragraphs: [
          "Đăng ký môn (수강신청) ở đại học Hàn không phải một ngày mà là ba vòng: giỏ hàng, đăng ký chính thức theo năm học và tuần chỉnh sửa. Bạn không thắng bằng may mắn mà bằng việc biết trước giới hạn tín chỉ, khung giờ của năm mình và danh sách môn bắt buộc."
        ]
      },
      {
        heading: "Ba vòng, đừng bỏ vòng nào",
        paragraphs: [
          "Vòng đầu là **예비수강신청**, hiểu như giỏ hàng: bạn xếp môn vào trước, không tranh chỉ tiêu. Nếu số người xếp ít hơn sức chứa, trường xác nhận luôn; Đại học Quốc gia Jeonbuk (JBNU) nêu ví dụ lớp 60 chỗ có 45 người trong giỏ thì tất cả được xác nhận.",
          "Vòng hai là **본 수강신청**, chia khung giờ theo năm để server không sập. Kỳ 1 năm 2025 của Đại học Quốc gia Chungnam (CNU): năm 4 đăng ký ngày 5/2 lúc 9:30–11:30, năm 3 cùng ngày 15:00–17:00, năm 2 và năm 1 ngày 6/2, toàn trường 7–11/2.",
          "Vòng ba là **정정기간**, thường tuần đầu học kỳ; CNU mở 4–10/3/2025 để thêm hoặc hủy môn. Lớp không đủ người sẽ bị 폐강, nên đừng xếp lịch chỉ dựa vào một lớp duy nhất."
        ]
      },
      {
        heading: "Tín chỉ: con số phải biết trước khi bấm",
        paragraphs: [
          "JBNU quy định trần **18 tín chỉ** mỗi kỳ; học kỳ trước đạt 4.0 trở lên được cộng 3, thành 21. Mức tối thiểu là 6 tín chỉ, riêng từ học kỳ 8 là 1; đăng ký dưới mức này bị coi là không học và bị 제적.",
          "Sinh viên quốc tế có thể bị siết chặt hơn: JBNU giới hạn **12 tín chỉ** với người có TOPIK 3 trở xuống. Trường khác có thể áp mức khác, nên đọc 학칙 của mình thay vì nghe bạn bè.",
          "Một giới hạn ít người để ý: môn e-learning quay sẵn bị tính theo tỷ lệ. Đại học Hanyang giới hạn loại môn này ở **30% tín chỉ**, và từ học kỳ 2 năm 2025 sinh viên đại học chỉ được đăng ký 1 môn mỗi kỳ."
        ]
      },
      {
        heading: "Chọn môn: đọc trước khi bấm",
        paragraphs: [
          "Trong 수강편람, mỗi lớp có **강의계획서**: cách tính điểm, bài tập, tỷ lệ điểm danh, thi giữa kỳ và cuối kỳ. Đọc 5 phút ở đây tiết kiệm 15 tuần.",
          "Đừng xếp hai lớp trùng giờ: CNU ghi rõ lớp trùng thời khóa biểu sẽ bị hủy. Cũng đừng quên môn bắt buộc của khoa và môn điều kiện tốt nghiệp, vì chúng thường chỉ mở một lần mỗi năm.",
          "Nếu phải học lại, CNU chỉ cho 재수강 môn **C+ trở xuống**, và điểm cao nhất nhận được là **A0**. Tính toán này quan trọng hơn việc cố lấy thêm một môn tự chọn."
        ]
      },
      {
        heading: "Tuần đầu và những cái bẫy",
        paragraphs: [
          "Thời khóa biểu có thể đổi giảng viên, phòng học sau khi bạn đăng ký; CNU nhắc kiểm tra lại trước ngày học. Hãy chụp màn hình xác nhận đăng ký để có bằng chứng nếu hệ thống sai.",
          "Muốn hủy môn, làm trước mốc **1/4 thời gian học**; JBNU quy định sau mốc này không được hủy. Bỏ qua hạn này thường đồng nghĩa với một điểm F trong GPA.",
          "Nếu lớp đầy, vào đúng giờ mở đăng ký, thử lại trong 정정기간 và hỏi văn phòng khoa. Đừng tự ý học một lớp không có tên mình."
        ],
        table: {
          head: [
            "Vòng",
            "Thời gian (CNU, kỳ 1 2025)",
            "Việc cần làm"
          ],
          rows: [
            [
              "Giỏ hàng (예비수강신청)",
              "31/1–3/2",
              "Xếp môn, xem lớp nào được xác nhận"
            ],
            [
              "Đăng ký chính thức",
              "5–11/2, chia theo năm",
              "Bấm đúng khung giờ của năm mình"
            ],
            [
              "Chỉnh sửa",
              "4–10/3",
              "Thêm, hủy, đổi lớp bị 폐강"
            ]
          ]
        }
      }
    ],
    faq: [
      {
        q: "Đăng ký quá 18 tín chỉ được không?",
        a: "Được nếu trường cho phép và bạn đủ điều kiện. JBNU cộng 3 tín chỉ cho người có GPA kỳ trước từ 4.0; CNU cho tối đa 21 tín chỉ với người từ 3.75. Mức cụ thể nằm trong 학칙 từng trường."
      },
      {
        q: "Sinh viên quốc tế có bị giới hạn tín chỉ không?",
        a: "Có, tùy trường và tùy TOPIK. JBNU giới hạn 12 tín chỉ mỗi kỳ với sinh viên có TOPIK 3 trở xuống; người đạt TOPIK 4 thường học theo mức chung."
      },
      {
        q: "Trượt môn có phải học lại không?",
        a: "Không bắt buộc, nhưng điểm F nằm trong GPA. Nếu học lại, CNU chỉ nhận môn C+ trở xuống và điểm tối đa là A0, nên hãy cân nhắc học kỳ hè."
      }
    ],
    sources: [
      {
        title: "Đại học Quốc gia Jeonbuk – Quy định đăng ký môn và giới hạn tín chỉ",
        url: "https://www.jbnu.ac.kr/web/academic/class/sub01.do"
      },
      {
        title: "Đại học Quốc gia Chungnam – Kế hoạch đăng ký môn kỳ 1 năm 2025 (PDF)",
        url: "https://plus.cnu.ac.kr/Upl/_board/sub07_0702/sub07_0702_0_1737510425.pdf"
      },
      {
        title: "Đại học Quốc gia Jeonbuk – Khoa Sinh học, giới hạn tín chỉ sinh viên quốc tế",
        url: "https://bio.jbnu.ac.kr/bio/36392/subview.do"
      },
      {
        title: "Đại học Hanyang – Giới hạn môn e-learning của sinh viên quốc tế",
        url: "https://oia.hanyang.ac.kr/notice/1811512"
      }
    ]
  },
  {
    slug: "cach-tinh-diem-gpa-han-quoc",
    category: "du-hoc",
    title: "Cách tính GPA ở đại học Hàn Quốc: thang 4.5, xếp loại và học bổng",
    description: "GPA Hàn tính bằng bình quân gia quyền: điểm chữ nhân số tín chỉ rồi chia tổng tín chỉ. Đây là công thức, cách quy đổi thang 4.5 và ngưỡng học bổng thực tế.",
    date: "2026-12-07",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "GPA ở Hàn tính thế nào?",
        paragraphs: [
          "GPA Hàn là bình quân gia quyền, không phải trung bình cộng điểm chữ. Mỗi môn lấy hệ số (A+ = 4.5, A0 = 4.0, B+ = 3.5…) nhân với số tín chỉ, cộng tất cả rồi chia tổng tín chỉ. Thang 4.5 là phổ biến nhất, nhưng có trường dùng 4.3."
        ]
      },
      {
        heading: "Công thức và một ví dụ cụ thể",
        paragraphs: [
          "Đại học Myongji (MJU) ghi công thức: **tổng (số tín chỉ × hệ số điểm) chia cho tổng tín chỉ đăng ký**, làm tròn đến chữ số thập phân thứ hai; môn P/N không được tính.",
          "Giả sử bạn có A+ môn 3 tín chỉ, B+ môn 3 tín chỉ và A0 môn 2 tín chỉ. Tổng điểm là 13,5 + 10,5 + 8 = 32; chia cho 8 tín chỉ, GPA là **4,00**.",
          "Một môn 1 tín chỉ vì thế ít ảnh hưởng hơn môn 3 tín chỉ. Đây là lý do điểm trượt môn chuyên ngành nặng hơn điểm kém một môn tự chọn."
        ]
      },
      {
        heading: "4.5 và 4.3: đừng quy đổi bằng phép nhân",
        paragraphs: [
          "Thang 4.5 không có A−: A+ 4.5, A0 4.0, B+ 3.5, B0 3.0, C+ 2.5, C0 2.0, D+ 1.5, D0 1.0, F 0. Thang 4.3 có A− 3.7 và A+ chỉ 4.3.",
          "Đại học Yonsei dùng thang 4.3 và đặt ngưỡng cảnh cáo học vụ ở **1,75/4,3**. Nhìn con số 1,75 rồi so với thang 4.5 sẽ hiểu sai mức độ nghiêm trọng.",
          "Khi nộp học bổng hay chuyển trường, hãy xin bảng quy đổi của trường thay vì tự nhân chia, vì mỗi trường có bảng riêng."
        ]
      },
      {
        heading: "Học bổng được xét từ GPA như thế nào",
        paragraphs: [
          "Đại học Konkuk công bố tiêu chuẩn học bổng cho sinh viên quốc tế kỳ 2 năm 2026: tối thiểu **3,0 GPA** và **12 tín chỉ** trong kỳ trước.",
          "Nhưng mức thực tế cao hơn nhiều vì xét theo thứ hạng. Suất miễn **100% học phí** lấy từ 4,18 (phi kỹ thuật), 4,16 (kỹ thuật) và 4,50 (khối quốc tế); suất 60% từ 3,90/3,78/4,20; suất 30% từ 3,69/3,50/4,07.",
          "Ngưỡng thay đổi mỗi kỳ theo chất lượng sinh viên, nên con số trên là tham chiếu, không phải hợp đồng."
        ]
      },
      {
        heading: "Cách kéo GPA mà không học thêm môn",
        paragraphs: [
          "Ưu tiên học lại môn đã trượt: thay một điểm F bằng A0 kéo GPA mạnh hơn thêm một môn B+. Ở CNU, học lại chỉ áp dụng cho môn C+ trở xuống và bị chặn trần A0.",
          "Hiểu cách chấm của lớp: MJU chấm **tương đối**, A+ tối đa 20% và nhóm A+ đến A0 tối đa 40%, nên lớp đông thường cạnh tranh hơn lớp nhỏ.",
          "Đừng bỏ điểm danh: MJU quy định vắng quá 1/5 số buổi là F, và 3 lần muộn tính như 1 lần vắng."
        ],
        table: {
          head: [
            "Điểm chữ",
            "Hệ số thang 4.5",
            "Hệ số thang 4.3"
          ],
          rows: [
            [
              "A+",
              "4,5",
              "4,3"
            ],
            [
              "A0",
              "4,0",
              "4,0"
            ],
            [
              "A−",
              "—",
              "3,7"
            ],
            [
              "B+",
              "3,5",
              "3,3"
            ],
            [
              "B0",
              "3,0",
              "3,0"
            ],
            [
              "C+",
              "2,5",
              "2,3"
            ],
            [
              "C0",
              "2,0",
              "2,0"
            ],
            [
              "D+",
              "1,5",
              "1,3"
            ],
            [
              "D0",
              "1,0",
              "1,0"
            ],
            [
              "F",
              "0",
              "0"
            ]
          ]
        }
      }
    ],
    faq: [
      {
        q: "GPA 3,5/4,5 có cao không?",
        a: "Ở mức khá nhưng chưa đủ học bổng toàn phần. Trong kỳ 2 năm 2026, Konkuk lấy suất 100% học phí từ 4,16–4,50 tùy khối; mức 3,50 nằm ở nhóm 30% của khối kỹ thuật."
      },
      {
        q: "Điểm F có xóa khỏi GPA không?",
        a: "Không xóa khỏi lịch sử, nhưng có thể học lại để thay điểm. CNU giới hạn học lại ở môn C+ trở xuống và điểm mới tối đa là A0."
      },
      {
        q: "Môn P/F có tính vào GPA không?",
        a: "Không. MJU ghi rõ môn P/N bị loại khỏi công thức GPA, nên chúng không kéo điểm lên hay xuống."
      }
    ],
    sources: [
      {
        title: "Đại học Myongji – Cách tính điểm và xếp hạng GPA",
        url: "https://www.mju.ac.kr/mjukr/12045/subview.do"
      },
      {
        title: "Đại học Konkuk – Tiêu chuẩn học bổng sinh viên quốc tế kỳ 2 năm 2026",
        url: "https://www.konkuk.ac.kr/bbs/ciss/1486/1201615/artclView.do"
      },
      {
        title: "Đại học Yonsei – Cảnh cáo học vụ và xếp loại tốt nghiệp",
        url: "https://www.yonsei.ac.kr/sc/278/subview.do"
      },
      {
        title: "Đại học Quốc gia Chungnam – Quy định học lại và giới hạn tín chỉ (PDF)",
        url: "https://plus.cnu.ac.kr/Upl/_board/sub07_0702/sub07_0702_0_1737510425.pdf"
      }
    ]
  },
  {
    slug: "nghi-hoc-tam-thoi-han-quoc",
    category: "du-hoc",
    title: "Nghỉ học tạm thời (휴학) khi đang D-2: điều kiện, thời hạn và visa",
    description: "Đang D-2 mà xin nghỉ học tạm thời, bạn phải xuất cảnh trong 15 ngày vì visa mất hiệu lực. Đây là điều kiện, thời hạn nghỉ và cách quay lại Hàn học tiếp.",
    date: "2026-12-07",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Nghỉ học tạm thời khi đang D-2: chuyện gì xảy ra?",
        paragraphs: [
          "Khi đang D-2 mà xin **휴학**, trường duyệt xong thì visa mất hiệu lực và bạn phải xuất cảnh trong **15 ngày**. Đây không phải thủ tục nội bộ: ngày trường xử lý là ngày đồng hồ bắt đầu, và ở lại sau đó là quá hạn."
        ]
      },
      {
        heading: "Điều kiện và thời điểm xin",
        paragraphs: [
          "Đại học Konkuk quy định: nếu đã đóng học phí, bạn phải xin trước khi **thi giữa kỳ** bắt đầu; nếu chưa đóng, trước hạn 10/3 (kỳ 1) hoặc 10/9 (kỳ 2). Học phí đã đóng được bảo lưu, quay lại không phải trả lần hai.",
          "Thời hạn nghỉ là **1 năm**; sau 6 tháng đã có thể xin quay lại. Muốn nghỉ tiếp phải nộp đơn gia hạn, không tự động; hết hạn mà không làm gì sẽ bị 제적.",
          "Với sinh viên nhập học từ 2024, Konkuk giới hạn tổng thời gian nghỉ vì việc riêng ở **6 học kỳ** (4 học kỳ với người chuyển tiếp)."
        ]
      },
      {
        heading: "Visa: 15 ngày, không có ngoại lệ tự động",
        paragraphs: [
          "Konkuk ghi rõ: trong thời gian 휴학 bạn **không được cư trú tại Hàn**, và D-2 hết hiệu lực kể từ ngày khoa xử lý. Xuất cảnh trong 15 ngày là nghĩa vụ, không phải lời khuyên.",
          "Muốn học lại, bạn xin **표준입학허가서** mới từ trường rồi xin visa mới ở đại sứ quán; không gia hạn visa cũ tại chỗ. Vì vậy hãy xin giấy tờ trước khi bay, đừng để sát ngày nhập học.",
          "Nếu có lý do đặc biệt, hỏi 출입국 trước khi hết hạn; đừng tự ý ở lại vì nghĩ mình sẽ xin được gia hạn."
        ]
      },
      {
        heading: "Bệnh hoặc tai nạn: có thể được xét",
        paragraphs: [
          "Cẩm nang du học của Study in Korea nêu rõ: nghỉ vì lý do cá nhân hoặc thiếu tín chỉ **không được gia hạn D-2**, nhưng bệnh tật, tai nạn có thể được xem xét cho giữ tư cách.",
          "Đây là ngoại lệ có điều kiện, không phải quyền. Thường bạn cần giấy bệnh viện, giải trình bằng tiếng Hàn và nộp cho cả trường lẫn 출입국 trước khi hết hạn cư trú.",
          "Đừng tự nghỉ rồi mới đi xin; trình tự ngược lại thường bị từ chối."
        ]
      },
      {
        heading: "Checklist trước khi bay",
        paragraphs: [
          "Xác nhận trạng thái 휴학 trên cổng thông tin, in giấy xác nhận, trả phòng ký túc và thanh lý hợp đồng nhà, tạm dừng bảo hiểm và tài khoản ngân hàng.",
          "Đặt vé trong **15 ngày** ngay khi biết ngày trường xử lý, vì đồng hồ chạy từ ngày đó chứ không phải ngày bạn nhận email.",
          "Trước khi về, hỏi văn phòng quốc tế danh sách giấy tờ cho lần quay lại: bảng điểm, xác nhận nghỉ, giấy chuẩn nhập học và thời hạn nộp."
        ],
        table: {
          head: [
            "Bước",
            "Mốc thời gian",
            "Ghi chú"
          ],
          rows: [
            [
              "Trường duyệt 휴학",
              "Ngày 0",
              "D-2 bắt đầu mất hiệu lực"
            ],
            [
              "Xuất cảnh",
              "Trong 15 ngày",
              "Ở lại là quá hạn"
            ],
            [
              "Xin visa mới",
              "Trước ngày nhập học",
              "Cần 표준입학허가서 mới"
            ]
          ]
        }
      }
    ],
    faq: [
      {
        q: "Nghỉ học có được ở lại Hàn không?",
        a: "Không theo diện thông thường. Konkuk ghi rõ người đang 휴학 không được cư trú tại Hàn và phải xuất cảnh trong 15 ngày; D-2 hết hiệu lực từ ngày trường xử lý."
      },
      {
        q: "Nghỉ một học kỳ có mất visa không?",
        a: "Có. D-2 gắn với việc đang học; nghỉ là mất hiệu lực, kể cả chỉ một kỳ. Muốn quay lại bạn xin visa mới, không gia hạn visa cũ."
      },
      {
        q: "Bị bệnh thì có được ở lại không?",
        a: "Có thể được xem xét, nhưng không tự động. Cẩm nang Study in Korea nêu bệnh tật, tai nạn là ngoại lệ với việc gia hạn D-2; bạn phải có giấy tờ y tế và hỏi 출입국 trước."
      }
    ],
    sources: [
      {
        title: "Đại học Konkuk – Quy định nghỉ học tạm thời và visa D-2",
        url: "https://www.konkuk.ac.kr/ciss/18332/subview.do"
      },
      {
        title: "Study in Korea – Cẩm nang du học sinh 2021 (PDF)",
        url: "https://cdn.studyinkorea.go.kr/public/res/guide/guideBook_ko.pdf"
      },
      {
        title: "Hi Korea – Thông tin cư trú diện học tập (D-2)",
        url: "https://www.hikorea.go.kr/info/InfoDatail.pt?CAT_SEQ=525&PARENT_ID=1275"
      }
    ]
  },
  {
    slug: "canh-bao-hoc-vu-han-quoc",
    category: "du-hoc",
    title: "Bị cảnh cáo học vụ (학사경고) ở Hàn: có mất visa không và cách gỡ",
    description: "Bị cảnh cáo học vụ (학사경고) không làm mất visa ngay, nhưng 3 lần có thể bị 제적. Đây là ngưỡng từng trường, ảnh hưởng khi gia hạn D-2 và cách gỡ điểm thực tế.",
    date: "2026-12-07",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Bị cảnh cáo học vụ có mất visa không?",
        paragraphs: [
          "**Không ngay lập tức.** 학사경고 là cảnh báo của trường khi GPA học kỳ dưới ngưỡng, và bản thân nó không hủy D-2. Nhưng 3 lần cảnh cáo dẫn đến 제적, lúc đó tư cách lưu trú mới mất; mỗi lần cảnh cáo cũng làm hồ sơ gia hạn visa xấu đi."
        ]
      },
      {
        heading: "Ngưỡng cảnh cáo không giống nhau",
        paragraphs: [
          "Cẩm nang du học của Study in Korea ghi ngưỡng phổ biến là **1,5–2,0 trên thang 4,5**, tùy trường và tùy năm; 3 lần tích lũy thì bị 제적.",
          "Ví dụ Yonsei: cảnh cáo khi GPA học kỳ dưới **1,75/4,3**. Vì thang khác, đừng so trực tiếp với 1,75/4,5.",
          "Đây là ngưỡng tham chiếu, không phải chuẩn chung: mỗi trường có thể cộng thêm điều kiện riêng, nên hãy đọc đúng 학칙 của mình."
        ]
      },
      {
        heading: "Hậu quả ngay trong học kỳ sau",
        paragraphs: [
          "Yonsei yêu cầu sinh viên bị cảnh cáo phải được **cố vấn hoặc khoa tư vấn** và nộp giấy xác nhận thì mới được đăng ký môn kỳ tiếp theo.",
          "JBNU cắt **3 tín chỉ** trần đăng ký của người bị cảnh cáo ở kỳ sau; CNU cũng cắt 3 tín chỉ nếu sinh viên không hoàn thành chương trình do hiệu trưởng quy định.",
          "Học bổng cũng dễ mất: Konkuk yêu cầu tối thiểu 3,0 GPA và 12 tín chỉ mỗi kỳ, nên một kỳ sa sút là đủ mất suất."
        ]
      },
      {
        heading: "Visa: khi nào thực sự nguy hiểm",
        paragraphs: [
          "Gia hạn D-2 xét **học lực trung bình C (2,0)** trở lên. Cẩm nang nêu người có GPA dưới D (1,0) bị xét kỹ, và cảnh cáo học vụ được ghi là có thể gây bất lợi khi gia hạn.",
          "Nếu bị 제적 vì 3 lần cảnh cáo, bạn mất tư cách lưu trú và phải rời Hàn hoặc đổi diện; đây là lúc visa mất thật.",
          "Một lần cảnh cáo hiếm khi đủ để từ chối gia hạn, nhưng đừng để thành hai rồi ba."
        ]
      },
      {
        heading: "Cách gỡ điểm và thoát cảnh cáo",
        paragraphs: [
          "Xem điểm ngay khi công bố và xin phúc khảo trong thời hạn; lỗi nhập điểm xảy ra thật và sửa được.",
          "Học lại môn C+ trở xuống để thay điểm, nhưng nhớ trần **A0** ở CNU. Một môn 3 tín chỉ từ F lên A0 kéo GPA hơn một môn mới điểm B+.",
          "Kỳ sau giảm tải, dùng 계절학기 để trả nợ môn, và gặp cố vấn trước khi chọn lớp. Nếu hoàn cảnh là bệnh tật hay gia đình, xin hỗ trợ trước khi điểm sụp.",
          "Đừng giấu cảnh cáo với văn phòng quốc tế: họ là người xử lý gia hạn visa cho bạn."
        ],
        table: {
          head: [
            "Nguồn",
            "Ngưỡng cảnh cáo",
            "Hậu quả"
          ],
          rows: [
            [
              "Cẩm nang Study in Korea",
              "1,5–2,0 / 4,5",
              "3 lần → 제적, bất lợi khi gia hạn visa"
            ],
            [
              "Yonsei",
              "1,75 / 4,3",
              "3 lần → 제적, phải tư vấn trước khi đăng ký"
            ],
            [
              "JBNU",
              "Theo 학칙 của trường",
              "Giảm 3 tín chỉ trần đăng ký kỳ sau"
            ]
          ]
        }
      }
    ],
    faq: [
      {
        q: "Một lần bị cảnh cáo có mất visa không?",
        a: "Không. Cảnh cáo là biện pháp học vụ, không phải quyết định xuất nhập cảnh. Rủi ro nằm ở lần gia hạn D-2 tiếp theo và ở việc tích lũy đến 3 lần."
      },
      {
        q: "Ba lần cảnh cáo thì sao?",
        a: "Bị 제적 theo quy định phổ biến. Khi đó bạn mất tư cách lưu trú và phải xuất cảnh hoặc đổi diện."
      },
      {
        q: "Có xóa được cảnh cáo không?",
        a: "Không xóa khỏi hồ sơ, nhưng GPA học kỳ sau được tính riêng. Ở Yonsei, người bị 제적 vì điểm phải chờ 2 năm mới được xin học lại."
      }
    ],
    sources: [
      {
        title: "Đại học Yonsei – Quy định cảnh cáo học vụ và xếp loại",
        url: "https://www.yonsei.ac.kr/sc/278/subview.do"
      },
      {
        title: "Study in Korea – Cẩm nang du học sinh 2021 (PDF)",
        url: "https://cdn.studyinkorea.go.kr/public/res/guide/guideBook_ko.pdf"
      },
      {
        title: "Đại học Quốc gia Jeonbuk – Giới hạn tín chỉ với sinh viên bị cảnh cáo",
        url: "https://bio.jbnu.ac.kr/bio/36392/subview.do"
      },
      {
        title: "Đại học Konkuk – Tiêu chuẩn học bổng sinh viên quốc tế kỳ 2 năm 2026",
        url: "https://www.konkuk.ac.kr/bbs/ciss/1486/1201615/artclView.do"
      }
    ]
  },
  {
    slug: "luan-van-thac-si-han-quoc",
    category: "du-hoc",
    title: "Làm luận văn thạc sĩ ở Hàn Quốc: quy trình, tiếng Hàn, thời gian, bảo vệ",
    description: "Thạc sĩ Hàn thường 2 năm, 24 tín chỉ và bảo vệ trước hội đồng ít nhất 3 người. Đây là điều kiện, quy trình, yêu cầu TOPIK 4 và các mốc thời gian thực tế.",
    date: "2026-12-07",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Làm luận văn thạc sĩ ở Hàn: bức tranh tổng thể",
        paragraphs: [
          "Chương trình thạc sĩ Hàn thường **2 năm**, khoảng **24 tín chỉ**, cộng kỳ thi ngoại ngữ, thi tổng hợp và luận văn bảo vệ trước hội đồng **ít nhất 3 người**. Sinh viên quốc tế thường phải nộp **TOPIK 4** trước khi được đăng ký bảo vệ."
        ]
      },
      {
        heading: "Điều kiện được đăng ký bảo vệ",
        paragraphs: [
          "Đại học Ngoại ngữ Hankuk (HUFS) liệt kê: đăng ký từ **học kỳ 4**, đủ tín chỉ, đỗ 외국어시험 và 종합시험, hoàn thành 논문지도 I, và với sinh viên quốc tế là TOPIK 4 trở lên.",
          "Mốc thời gian: đăng ký vào đầu tháng 3 và tháng 9; bảo vệ trong tháng 4–6 hoặc 10–12; nộp kết quả tháng 6/12; nộp file luận văn tháng 7/1.",
          "Đây là lịch của một trường cụ thể, nhưng cấu trúc học kỳ tương tự ở phần lớn đại học Hàn."
        ]
      },
      {
        heading: "Quy trình từ ngày nhận giáo viên hướng dẫn",
        paragraphs: [
          "Bước đầu là chọn **지도교수** vào đầu kỳ 3 hoặc sớm hơn, rồi làm đề cương và bảo vệ đề cương (제안심사). Sau đó là các học phần 논문지도 I, II trong 1–2 kỳ.",
          "Khi đủ điều kiện, bạn nộp đơn 학위청구논문, trường lập hội đồng, bạn bảo vệ, sửa theo góp ý, chạy kiểm tra đạo văn và nộp bản cuối cho thư viện.",
          "HUFS còn yêu cầu **chứng nhận hoàn thành giáo dục nghiên cứu đạo đức** và bản xác nhận kiểm tra trùng lặp Turnitin; thiếu một giấy là hồ sơ bị trả."
        ]
      },
      {
        heading: "Tiếng Hàn: TOPIK 4 có đủ?",
        paragraphs: [
          "TOPIK 4 là ngưỡng phổ biến để được nộp luận văn, nhưng đó là ngưỡng hành chính, không phải năng lực viết học thuật. Đọc tài liệu và viết từng chương bằng tiếng Hàn là việc khác.",
          "Nhiều khoa vẫn yêu cầu luận văn viết bằng tiếng Hàn dù chương trình giảng bằng tiếng Anh. Hỏi khoa về ngôn ngữ nộp **trước khi** chọn đề tài, đừng phát hiện ở kỳ cuối.",
          "Cách thực tế: đọc 2–3 luận văn thạc sĩ cùng khoa, bắt chước cấu trúc và từ vựng; xin giáo viên hướng dẫn sửa từng chương thay vì viết một mạch."
        ]
      },
      {
        heading: "Thời gian, chi phí và cú trượt tốt nghiệp",
        paragraphs: [
          "Kế hoạch chuẩn là 4 học kỳ. Nếu chưa xong, HUFS cho **đăng ký nghiên cứu (연구등록)** để giữ tư cách thay vì đóng học phí cả kỳ.",
          "Đừng quên gia hạn D-2 trước khi hết hạn; giấy xác nhận đang làm luận văn là một trong các giấy tờ chứng minh đang học.",
          "Chi phí in, kiểm tra đạo văn và đi lại bảo vệ là nhỏ nhưng thật; hỏi khoa trước để không bị động."
        ],
        table: {
          head: [
            "Mốc",
            "Thời gian (HUFS)",
            "Việc cần làm"
          ],
          rows: [
            [
              "Chọn giáo viên hướng dẫn",
              "Đầu kỳ 3",
              "Thống nhất đề tài"
            ],
            [
              "Đăng ký bảo vệ",
              "Đầu tháng 3 / 9",
              "Đủ tín chỉ, thi, 논문지도 I, TOPIK 4"
            ],
            [
              "Bảo vệ",
              "Tháng 4–6 / 10–12",
              "Hội đồng chấm và góp ý"
            ],
            [
              "Nộp bản cuối",
              "Tháng 7 / 1",
              "File PDF, kiểm tra đạo văn, bản in"
            ]
          ]
        }
      }
    ],
    faq: [
      {
        q: "Có bắt buộc TOPIK 4 không?",
        a: "Với sinh viên quốc tế ở nhiều trường, có. HUFS yêu cầu TOPIK 4 trở lên khi đăng ký 학위청구논문; trường khác có thể nhận chứng chỉ tiếng Anh thay thế, nên hỏi khoa."
      },
      {
        q: "Có được viết luận văn bằng tiếng Anh không?",
        a: "Tùy khoa và tùy chương trình. Nhiều khoa kỹ thuật, khoa học cho viết tiếng Anh; khoa xã hội thường yêu cầu tiếng Hàn. Xác nhận với khoa trước khi chọn đề tài."
      },
      {
        q: "Chậm tốt nghiệp có mất visa không?",
        a: "Không nếu bạn còn đăng ký học phần hoặc nghiên cứu và gia hạn D-2 đúng hạn. Hết hạn cư trú mà chưa gia hạn mới là vấn đề."
      }
    ],
    sources: [
      {
        title: "Đại học Ngoại ngữ Hankuk – Quy trình và điều kiện nộp luận văn thạc sĩ",
        url: "https://dep.hufs.ac.kr/gra/6528/subview.do"
      },
      {
        title: "Study in Korea – Cẩm nang du học sinh 2021 (PDF)",
        url: "https://cdn.studyinkorea.go.kr/public/res/guide/guideBook_ko.pdf"
      },
      {
        title: "Hi Korea – Thông tin cư trú diện học tập (D-2)",
        url: "https://www.hikorea.go.kr/info/InfoDatail.pt?CAT_SEQ=525&PARENT_ID=1275"
      }
    ]
  },
  {
    slug: "van-hoa-hoc-duong-han-quoc",
    category: "du-hoc",
    title: "Văn hoá đại học Hàn Quốc: 선후배, 팀플, 회식 và cách nói với giáo sư",
    description: "Văn hoá đại học Hàn Quốc xoay quanh quan hệ 선후배, bài tập nhóm 팀플, bữa ăn tập thể 회식 và cách nói kính ngữ với giáo sư. Đây là những gì bạn sẽ gặp thực tế.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Văn hoá đại học Hàn Quốc gồm những gì?",
        paragraphs: [
          "Ba thứ chi phối mọi ngày học: **quan hệ trên dưới theo tuổi** (선후배), **bài tập nhóm** (팀플) và **sinh hoạt tập thể** (회식, MT). Giáo sư được xưng kính ngữ, lớp học cạnh tranh, nhiều môn chấm theo thang tương đối. Hiểu ba trục này là hiểu vì sao bạn cùng lớp hành xử như vậy."
        ]
      },
      {
        heading: "선후배: người học trước là người có quyền",
        paragraphs: [
          "Trong một lớp, **năm nhập học quyết định thứ bậc**, không phải tuổi. Người vào trường trước là 선배 (tiền bối), bạn là 후배 (hậu bối). Người Hàn dùng tuổi để chọn cách nói, và trong trường thì ghép thêm năm học: cùng tuổi nhưng vào trước vẫn là 선배님.",
          "Sunbae có nghĩa vụ thực tế: chỉ cách đăng ký môn, cho lại đề cũ, giới thiệu câu lạc bộ, đôi khi bao bữa đầu tiên. Hoobae đáp lại bằng cách chào trước, rót rượu bằng hai tay, nhắn tin lễ phép và không gọi thẳng tên. Đây là **trao đổi hai chiều**, không phải bắt nạt; nhưng nếu bạn chỉ nhận mà không đáp lễ, quan hệ nguội rất nhanh.",
          "Lần đầu gặp, gọi **“선배님”** là an toàn nhất. Đừng dùng “씨” cho người hơn tuổi và đừng gọi tên trống."
        ]
      },
      {
        heading: "팀플: làm nhóm là môn học, không phải việc phụ",
        paragraphs: [
          "팀플 (team project) chiếm tỷ trọng lớn trong nhiều môn, đặc biệt môn chuyên ngành và lớp tiếng Anh. Nhóm thường vài người, có trưởng nhóm, họp qua KakaoTalk và chia phần theo đầu việc. Điểm nhóm có thể bị **điều chỉnh theo đóng góp cá nhân** qua phiếu đánh giá nội bộ.",
          "Rào cản lớn nhất với du học sinh là ngôn ngữ và cách ra quyết định. Sinh viên Hàn thường bàn rất nhanh bằng tiếng Hàn rồi mới hỏi ý bạn, và câu “không sao đâu” đôi khi chỉ là phép lịch sự. Korea Herald từng ghi lại cảnh sinh viên quốc tế bị yêu cầu làm lại slide nhiều lần mà không được giải thích vì sao.",
          "Ba việc giữ bạn khỏi bị bỏ rơi: nhận **một phần việc rõ ràng** ngay buổi họp đầu, gửi cập nhật bằng văn bản vào nhóm chat, và nói thẳng khi không hiểu. Im lặng bị đọc là không đóng góp."
        ]
      },
      {
        heading: "회식 và MT: uống là chuyện của người uống",
        paragraphs: [
          "회식 là bữa ăn tập thể sau giờ học, thường có rượu. Với người Hàn, ăn cùng nhau là cách **hạ thứ bậc xuống** và nói chuyện thật hơn; Korea.net mô tả hoesik như nghi thức biến đồng nghiệp thành người nhà. Ở trường, biến thể của nó là OT và MT.",
          "MT (Membership Training) là chuyến đi **1-3 ngày** đầu năm học, thường vào tháng 4, để năm nhất làm quen khoá và câu lạc bộ. Bạn sẽ ngủ tập thể, chơi trò chơi, ăn tối cùng nhau. Không bắt buộc, nhưng đây là chỗ quan hệ lớp hình thành nhanh nhất.",
          "Bạn có quyền từ chối rượu. Câu an toàn: “저는 술을 못 마셔요” (mình không uống được rượu), rồi nâng ly nước. Nếu bị ép, đổi chỗ hoặc về sớm; không ai tử tế lại bắt bạn uống đến mức mất kiểm soát."
        ]
      },
      {
        heading: "Nói chuyện với giáo sư: ngắn, lễ phép, có mã sinh viên",
        paragraphs: [
          "Giáo sư luôn là **교수님**, xưng “저” và dùng đuôi **-습니다/-요**. Đừng mở đầu bằng “안녕하세요” rồi vào thẳng yêu cầu; nêu môn, mã sinh viên, vấn đề và điều bạn đã thử.",
          "Email nên có tiêu đề rõ: “[과목명] 질문 있습니다 – Hong Gildong 20261234”. Nội dung ngắn gọn, đính kèm file đúng tên. Nếu cần gặp, xin giờ trong office hours thay vì gõ cửa phòng. Giáo sư Hàn trả lời chậm hơn bạn nghĩ, nên hỏi trước deadline ít nhất một tuần.",
          "Trong lớp, ngắt lời giáo sư là lỗi nặng. Giơ tay, đợi đến lượt, và nếu muốn phản biện thì mở bằng “교수님, 제가 이해한 바로는…” thay vì “아니요”."
        ]
      },
      {
        heading: "Tuần đầu nên làm gì?",
        paragraphs: [
          "Bốn việc nhỏ dưới đây tiết kiệm cho bạn cả học kỳ. Đừng đợi đến khi có bài tập mới bắt đầu làm quen."
        ],
        items: [
          "Đi orientation khoa và ghi lại tên giáo sư, trợ giảng, lớp trưởng.",
          "Vào nhóm chat lớp và nhóm chat khoá; thông báo thi cử thường chỉ đăng ở đó.",
          "Kiểm tra lịch thi giữa kỳ ngay khi có syllabus, đừng đặt vé về Việt Nam quanh tuần thi.",
          "Chọn một câu lạc bộ nhỏ để có người quen trước khi kỳ thi tới."
        ]
      }
    ],
    faq: [
      {
        q: "Sinh viên Hàn có phân biệt đối xử với du học sinh không?",
        a: "Có trường hợp bị bỏ ngoài nhóm, nhưng phần lớn đến từ rào cản ngôn ngữ và cách làm việc nhóm, không phải ác ý. Cách xử lý thực tế là nhận việc rõ ràng, cập nhật bằng văn bản và nhờ giáo sư can thiệp nếu nhóm trưởng không phân việc."
      },
      {
        q: "Không uống rượu có bị tách khỏi lớp không?",
        a: "Không, nếu bạn vẫn đi và vẫn nói chuyện. Nói thẳng “저는 술을 못 마셔요” ngay từ đầu, nâng ly nước thay rượu, và ở lại đến khi bữa ăn kết thúc. Người Hàn khó chịu với người từ chối mà không giải thích hơn là người không uống."
      },
      {
        q: "Có bắt buộc tham gia MT không?",
        a: "Không bắt buộc. MT là hoạt động tự nguyện của khoa hoặc câu lạc bộ, có thu phí. Nếu bỏ, bạn mất một cơ hội quen khoá, nhưng không ảnh hưởng điểm hay tư cách sinh viên."
      }
    ],
    sources: [
      {
        title: "Korea.net: 4 int'l college students give their takes on life in Korea (2025)",
        url: "https://www.korea.net/NewsFocus/HonoraryReporters/view?articleId=266579"
      },
      {
        title: "Korea.net: It's hoesik time",
        url: "https://www.korea.net/NewsFocus/People/view?articleId=121988"
      },
      {
        title: "The Korea Herald: Foreign students face challenges away from home",
        url: "https://www.koreaherald.com/article/10359191"
      },
      {
        title: "Wikipedia: Membership Training in Korea",
        url: "https://en.wikipedia.org/wiki/Membership_Training_in_Korea"
      }
    ]
  },
  {
    slug: "phep-lich-su-o-han-quoc-du-hoc-sinh",
    category: "du-hoc",
    title: "Phép lịch sự ở Hàn Quốc: xưng hô, cúi chào và khi nào được dùng 반말",
    description: "Ở Hàn Quốc, mặc định dùng kính ngữ 존댓말, cúi chào người hơn tuổi, gọi bằng chức danh kèm 님 và chỉ chuyển sang 반말 khi được người lớn tuổi cho phép khi giao tiếp.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Phép lịch sự tối thiểu ở Hàn Quốc là gì?",
        paragraphs: [
          "Mặc định **존댓말** với mọi người chưa thân, **cúi đầu** khi chào người hơn tuổi hoặc giáo sư, gọi bằng **chức danh + 님**, và chỉ dùng **반말** khi đối phương nói “말 놓으세요”. Một chút lịch sự đúng chỗ tiết kiệm cho bạn rất nhiều hiểu lầm về sau."
        ]
      },
      {
        heading: "Xưng hô: đừng gọi tên trống",
        paragraphs: [
          "Tiếng Việt cho phép gọi tên, tiếng Hàn thì không. Với người hơn tuổi, dùng **선배님, 교수님, 사장님, 부장님**; với người lạ lớn tuổi hơn nhiều, “아저씨/아주머니” nghe thân mật nhưng có thể bị coi là suồng, an toàn hơn là “저기요” khi gọi phục vụ.",
          "“씨” thường chỉ dùng cho người ngang hàng hoặc thấp hơn, và thường không đứng một mình với tên. “너” gần như cấm với người hơn tuổi. Còn 형/누나/오빠/언니 chỉ dùng sau khi hai người đã thống nhất, nếu không sẽ bị coi là vượt tuyến.",
          "Một ngoại lệ dễ chịu: người Hàn thường gọi bạn là “학생” hoặc tên kèm 씨 khi chưa biết tuổi. Bạn có thể đáp lại bằng “선생님” với người lạ trung tuổi, nhưng trong trường đại học thì phải là 교수님."
        ]
      },
      {
        heading: "Cúi chào: cúi bao nhiêu là đủ",
        paragraphs: [
          "Chào giáo sư hay người lớn: cúi **thấp và chậm**, hai tay để trước bụng, mắt nhìn xuống. Chào bạn bè: gật đầu nhẹ là đủ, cúi sâu trông kỳ. Khi bước vào phòng họp, lớp học hay nhà người khác, chào một lần rồi mới đi tiếp.",
          "Trên điện thoại, “여보세요” là đủ; gặp trực tiếp mới cần cúi. Nếu đang ngồi mà người lớn tuổi bước vào, đứng dậy là phép lịch sự mặc định, trừ khi đang trong rạp hay trên xe.",
          "Đừng cúi gập người 90 độ với bạn cùng tuổi: người Hàn đọc đó là sự xa cách hoặc mỉa mai, không phải kính trọng. Cúi nhẹ, nhìn thẳng và mỉm cười là đủ."
        ]
      },
      {
        heading: "반말: chỉ khi được mời",
        paragraphs: [
          "Người Hàn chuyển sang 반말 theo **tuổi và quan hệ**, không theo cảm giác thân thiết của bạn. Câu mời chuẩn là “우리 말 놓을까요?” hoặc “편하게 말씀하세요”. Người lớn tuổi hơn phải là người đề nghị trước; bạn không tự hạ giọng.",
          "Cùng tuổi (동갑) cũng không tự động dùng 반말. Nếu chưa chắc, cứ 존댓말; người Hàn đánh giá cao người nước ngoài nói kính ngữ hơi quá còn hơn nói suồng.",
          "Đừng dùng 반말 với giáo sư, nhân viên trường, người bán hàng, tài xế hay bất kỳ ai hơn tuổi. Đây là lỗi người ta nhớ lâu nhất."
        ]
      },
      {
        heading: "Tuổi Hàn Quốc đã đổi từ 2023",
        paragraphs: [
          "Từ **28/6/2023**, Hàn Quốc dùng tuổi quốc tế trong giấy tờ và hợp đồng, nên “tuổi Hàn” hơn 1-2 tuổi chỉ còn trong đời sống thường ngày. Vẫn hỏi tuổi khi mới quen là bình thường, vì nó quyết định cách xưng hô.",
          "Khi được hỏi, trả lời thẳng: “저는 2004년생이에요” (mình sinh năm 2004). Đừng hỏi tuổi người hơn tuổi trước mặt đông người, và đừng đoán tuổi qua ngoại hình.",
          "Bảng dưới đây tổng hợp các cách gọi an toàn nhất cho những tình huống bạn gặp hằng ngày. Khi phân vân, cứ chọn cách lịch sự hơn."
        ],
        table: {
          head: [
            "Tình huống",
            "Nên gọi",
            "Ghi chú"
          ],
          rows: [
            [
              "Giáo sư",
              "교수님",
              "Luôn kính ngữ, kể cả khi giáo sư trẻ"
            ],
            [
              "Anh/chị khoá trên",
              "선배님",
              "Kể cả cùng tuổi"
            ],
            [
              "Bạn cùng lớp đã thân",
              "Tên + 씨 hoặc 반말",
              "Sau khi cả hai thống nhất"
            ],
            [
              "Người lạ gọi phục vụ",
              "저기요",
              "Đừng “아저씨” với người trẻ"
            ],
            [
              "Sếp, quản lý",
              "사장님, 부장님",
              "Chức danh + 님"
            ],
            [
              "Em khoá dưới",
              "후배, tên",
              "Gọi tên được, nhưng vẫn lịch sự"
            ]
          ]
        }
      }
    ],
    faq: [
      {
        q: "Gọi giáo sư đại học là “선생님” được không?",
        a: "Không sai về ngữ pháp nhưng thiếu chính xác. Ở đại học Hàn, giảng viên được gọi là 교수님; 선생님 dành cho giáo viên phổ thông hoặc người hướng dẫn trong trung tâm. Dùng 교수님 trong email, trong lớp và khi giới thiệu."
      },
      {
        q: "Nói sai kính ngữ có bị đánh giá xấu không?",
        a: "Đừng lo lỗi ngữ pháp; người Hàn nhớ cách bạn xưng hô hơn. Sai đuôi câu không sao, nhưng gọi tên trống hoặc dùng 반말 với người hơn tuổi mới là lỗi nặng. Khi không chắc, dùng 존댓말."
      },
      {
        q: "Bao lâu thì được dùng 반말 với bạn Hàn?",
        a: "Không có mốc thời gian. Người Hàn thường mất vài tháng mới đề nghị “말 놓자”, và họ đề nghị trước. Nếu bạn thân thiết mà họ vẫn dùng 존댓말, cứ giữ 존댓말; đừng tự chuyển trước."
      }
    ],
    sources: [
      {
        title: "Korea.net: 4 key points to remember when learning Korean",
        url: "https://www.korea.net/NewsFocus/HonoraryReporters/view?articleId=209368"
      },
      {
        title: "Korea.net: Koreans to get 1-2 years younger under revised age system (2023)",
        url: "https://www.korea.net/NewsFocus/policies/view?articleId=234677"
      },
      {
        title: "Practice Korean: When to use honorifics",
        url: "https://practice-korean.com/grammar/when-use-honorifics"
      }
    ]
  },
  {
    slug: "ket-ban-voi-nguoi-han-quoc",
    category: "du-hoc",
    title: "Kết bạn với người Hàn Quốc: bốn kênh hiệu quả và lỗi hay gặp",
    description: "Kết bạn với người Hàn khó vì rào cản ngôn ngữ và thói quen chơi theo nhóm. Câu lạc bộ, buddy, trao đổi ngôn ngữ và lớp học là bốn kênh hiệu quả và bền nhất.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Kết bạn với người Hàn có khó không?",
        paragraphs: [
          "Khó hơn bạn nghĩ, nhưng không phải vì người Hàn lạnh nhạt. Họ **lịch sự và giữ khoảng cách** với người mới, chơi theo nhóm đã hình thành từ lâu, và ngại nói tiếng Anh. Cái bạn cần là **gặp lại cùng một người nhiều lần** trong một hoạt động có lý do tồn tại."
        ]
      },
      {
        heading: "Vì sao khó: ba rào cản thật",
        paragraphs: [
          "Rào cản đầu tiên là ngôn ngữ. Khi bạn nói tiếng Hàn chậm, người Hàn có xu hướng chuyển sang tiếng Anh hoặc rút khỏi cuộc nói chuyện; nhiều du học sinh kể lại đúng trải nghiệm này với Korea Herald.",
          "Rào cản thứ hai là nhóm bạn đã kín. Người Hàn thường giữ nhóm bạn cũ từ trước đại học và chỉ mở rộng chậm. Trong bài tập nhóm, sinh viên quốc tế dễ bị giao phần trình bày rồi bị sửa đi sửa lại mà không được giải thích.",
          "Rào cản thứ ba là cách nói gián tiếp. Korea.net dẫn lời một sinh viên Nga: ở Hàn, nếu không thích điều gì, người ta không nói thẳng. Vì vậy “để mình xem đã” thường có nghĩa là không, và bạn cần đọc im lặng, không chỉ đọc câu trả lời."
        ]
      },
      {
        heading: "Bốn kênh hiệu quả nhất",
        paragraphs: [
          "Chọn kênh có **hoạt động lặp lại hằng tuần**, không phải kênh có nhiều người Hàn nhất. Bốn kênh dưới đây giữ bạn gặp cùng một nhóm đủ lâu để thành quen."
        ],
        items: [
          "**동아리 (câu lạc bộ)** — nhóm nhỏ, có sinh hoạt cố định, có tiền bối chỉ dẫn. Đây là kênh nhanh nhất nhưng cần cam kết vài tháng.",
          "**Buddy hoặc mentor program** — trường ghép bạn với sinh viên Hàn. SNU Buddy nổi tiếng với Buddy Matching; Yonsei có Mentors Club từ năm 2002.",
          "**Trao đổi ngôn ngữ** — một người Hàn muốn học tiếng Việt, bạn muốn học tiếng Hàn. Hiệu quả nếu có lịch cố định, không hiệu quả nếu chỉ nhắn tin.",
          "**Lớp học và CLB quốc tế** — lớp tiếng Hàn, lớp chuyên ngành có bài tập nhóm, hoặc hội sinh viên Việt Nam tại trường."
        ]
      },
      {
        heading: "Trao đổi ngôn ngữ: đừng biến đối phương thành gia sư miễn phí",
        paragraphs: [
          "Một buổi chuẩn nên chia **30-60 phút tiếng Hàn, 30-60 phút tiếng Việt**, có chủ đề chuẩn bị trước. Đừng để buổi nào cũng biến thành bạn hỏi ngữ pháp và họ trả lời.",
          "Sửa lỗi cho nhau nhưng đừng sửa từng câu; chọn 3-5 lỗi lặp lại rồi ghi ra giấy. Kết thúc bằng việc ăn uống hoặc đi bộ, vì quan hệ Hàn hình thành trong lúc ăn chứ không trong lớp.",
          "Nếu bạn chỉ muốn luyện miễn phí, hãy nói rõ ngay từ đầu. Người Hàn coi trọng sự cân bằng; một bên nhận mãi sẽ bị cắt liên lạc."
        ]
      },
      {
        heading: "Sáu lỗi thường gặp",
        paragraphs: [
          "Những lỗi này không phải vô lễ, nhưng đủ để bạn bị xếp vào nhóm “khó thân”. Phần lớn đến từ việc áp kinh nghiệm ở nhà lên người Hàn."
        ],
        items: [
          "Chỉ chơi với người Việt trong giờ nghỉ, rồi than không có bạn Hàn.",
          "Kỳ vọng tình bạn giống phim Hàn: thân ngay sau một lần gặp.",
          "Hỏi tuổi, lương, điểm số ngay lần đầu, trước khi đủ thân.",
          "Từ chối lời mời ba lần liên tiếp; người Hàn hiểu đó là bạn không muốn chơi.",
          "Nhắn tin mãi không trả lời, hoặc trả lời sau hai ngày mà không giải thích.",
          "Không nhận ra tín hiệu gián tiếp và tiếp tục thuyết phục khi họ đã nói “khó quá”."
        ]
      }
    ],
    faq: [
      {
        q: "Người Hàn có thích người nước ngoài nói tiếng Hàn không?",
        a: "Có, kể cả khi bạn nói sai. Điều họ khó chịu là người nước ngoài sống nhiều năm mà không thử nói tiếng Hàn. Một câu chào, một câu cảm ơn đúng ngữ cảnh đã tạo thiện cảm hơn là nói tiếng Anh trôi chảy."
      },
      {
        q: "Có nên rủ người Hàn đi ăn riêng không?",
        a: "Nên, nhưng rủ theo nhóm trước. Người Hàn thấy an toàn hơn khi đi 3-4 người, sau vài lần mới đi riêng. Chọn quán bạn biết giá và món, đừng để họ phải chọn hộ."
      },
      {
        q: "Mất bao lâu mới thành bạn thân với người Hàn?",
        a: "Thường vài tháng, tính bằng số lần gặp chứ không bằng số tin nhắn. Người Hàn gọi ai đó là “친한 친구” sau khi đã ăn uống, đi chơi và trải qua ít nhất một việc khó cùng nhau."
      }
    ],
    sources: [
      {
        title: "SNU Office of Global Affairs: Student Organizations",
        url: "https://oga.snu.ac.kr/isss/campus-life/student-organizations"
      },
      {
        title: "The Korea Herald: Foreign students face challenges away from home",
        url: "https://www.koreaherald.com/article/10359191"
      },
      {
        title: "Korea.net: 4 int'l college students give their takes on life in Korea (2025)",
        url: "https://www.korea.net/NewsFocus/HonoraryReporters/view?articleId=266579"
      },
      {
        title: "Yonsei Global Service Center: Student Clubs",
        url: "https://gosc.yonsei.ac.kr/gosc/programs/club.do"
      }
    ]
  },
  {
    slug: "cau-lac-bo-truong-han-quoc",
    category: "du-hoc",
    title: "Câu lạc bộ trong trường Hàn Quốc: loại nào, cách tham gia, lợi ích thật",
    description: "Câu lạc bộ đại học Hàn Quốc (동아리) tuyển thành viên đầu mỗi học kỳ tại club fair, gồm CLB chuyên ngành, thể thao, nghệ thuật và CLB riêng cho du học sinh.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "동아리 là gì và có bắt buộc không?",
        paragraphs: [
          "동아리 là câu lạc bộ sinh viên, **không bắt buộc** nhưng là trục chính của đời sống đại học Hàn. Trường tổ chức **club fair** đầu mỗi học kỳ để các CLB tuyển thành viên. Tham gia một CLB là cách nhanh nhất để có tiếng Hàn và một nhóm bạn cố định."
        ]
      },
      {
        heading: "Các loại câu lạc bộ",
        paragraphs: [
          "Mỗi trường có rất nhiều CLB, chia theo nhóm. Yonsei liệt kê sáu nhóm chính: biểu diễn, hoạt động xã hội, tôn giáo, nghệ thuật sáng tạo, thể thao, học thuật và văn hoá.",
          "Đừng chỉ nhìn tên CLB. Cùng là “học thuật” nhưng có CLB họp mỗi tuần và có CLB chỉ hoạt động một lần mỗi học kỳ; hỏi thẳng tần suất sinh hoạt trước khi đóng phí."
        ],
        table: {
          head: [
            "Nhóm CLB",
            "Ví dụ",
            "Phù hợp với"
          ],
          rows: [
            [
              "Chuyên ngành, học thuật",
              "CLB kinh tế, lập trình, luật",
              "Người muốn học thêm ngoài lớp"
            ],
            [
              "Thể thao",
              "Bóng đá, leo núi, judo, bơi",
              "Người muốn vận động và có bạn nhanh"
            ],
            [
              "Nghệ thuật, biểu diễn",
              "Ban nhạc, nhảy, hợp xướng, nhiếp ảnh",
              "Người có sở thích sẵn"
            ],
            [
              "Tôn giáo, tình nguyện",
              "CLB Phật giáo, Công giáo, tình nguyện",
              "Người muốn hoạt động cộng đồng"
            ],
            [
              "Quốc tế, du học sinh",
              "Mentors Club, Yonsei Global, SNU Buddy",
              "Du học sinh mới, tiếng Hàn còn yếu"
            ]
          ]
        }
      },
      {
        heading: "Cách tham gia: club fair, đơn, phỏng vấn",
        paragraphs: [
          "Cửa chính là **club fair** đầu học kỳ, thường ở sân trường hoặc hội trường sinh viên. Bạn đi từng bàn, để lại số điện thoại, rồi được mời đến buổi giới thiệu. Một số CLB lớn tuyển qua đơn online và phỏng vấn ngắn.",
          "CLB lớn thường yêu cầu **cam kết ít nhất hai học kỳ**; Yonsei ghi rõ điều này với các CLB chuyên ngành. Nếu bạn chỉ trao đổi một kỳ, chọn CLB dưới văn phòng quốc tế hoặc CLB du học sinh.",
          "Có phí hội viên, dùng cho ăn uống và hoạt động. Hỏi rõ trước khi nộp; đừng coi khoản này là bắt buộc ở mọi CLB."
        ]
      },
      {
        heading: "Lợi ích thật và cái giá phải trả",
        paragraphs: [
          "Lợi ích rõ nhất là **tiếng Hàn hội thoại**: bạn nghe cùng một nhóm nói mỗi tuần, học từ lóng và cách nói đùa mà lớp học không dạy. Thứ hai là mạng lưới: tiền bối trong CLB thường chỉ cách chọn môn, xin thực tập, tìm nhà.",
          "Cái giá là thời gian. Một CLB biểu diễn có thể chiếm 2-3 buổi tối mỗi tuần, đúng vào mùa thi. Chọn **một, tối đa hai CLB**, và nói rõ lịch của bạn ngay từ đầu.",
          "Đừng tham gia chỉ để ghi vào CV. Người phỏng vấn Hàn hỏi bạn đã làm gì trong CLB, không hỏi bạn thuộc bao nhiêu CLB."
        ]
      },
      {
        heading: "CLB dành riêng cho du học sinh",
        paragraphs: [
          "Hầu hết trường lớn đều có tổ chức riêng cho sinh viên quốc tế. SNU có SISA (thành lập tháng 3/2007), SNU Buddy chuyên ghép đôi sinh viên Hàn với sinh viên quốc tế, và ISO đại diện sinh viên các nước.",
          "Yonsei có Mentors Club (từ 2002) và Yonsei Global (từ 2003) dưới văn phòng quốc tế; ngoài ra có hội sinh viên Việt Nam VSAY. Đây là điểm vào dễ nhất nếu tiếng Hàn của bạn chưa đủ để thi tuyển vào CLB chuyên ngành.",
          "Điểm yếu của CLB du học sinh là bạn dễ ở trong “ốc đảo” tiếng Anh. Dùng nó làm bàn đạp trong một học kỳ, rồi chuyển sang một CLB Hàn."
        ]
      },
      {
        heading: "Mẹo để không bị rơi lại",
        paragraphs: [
          "CLB tan rã vì thành viên im lặng, không vì thiếu người giỏi. Năm việc dưới đây giữ bạn ở lại nhóm sau khi hết tuần đầu hào hứng."
        ],
        items: [
          "Đến đều trong 4 tuần đầu; đây là giai đoạn nhóm hình thành thói quen.",
          "Nhận một việc nhỏ như điểm danh, chụp ảnh, giữ nhóm chat.",
          "Học 20 từ vựng chuyên ngành của CLB trước buổi họp thứ hai.",
          "Đi ăn sau buổi sinh hoạt; đó là lúc quan hệ thật hình thành.",
          "Nếu bận, báo trước thay vì biến mất."
        ]
      }
    ],
    faq: [
      {
        q: "Không giỏi tiếng Hàn có vào được CLB không?",
        a: "Được, với CLB thể thao, tình nguyện và CLB du học sinh. CLB biểu diễn hoặc học thuật thường phỏng vấn bằng tiếng Hàn và cần bạn theo được buổi họp. Cách thực tế là vào CLB du học sinh một kỳ, học tiếng, rồi chuyển."
      },
      {
        q: "Tham gia CLB có mất phí không?",
        a: "Phần lớn có phí hội viên, cộng thêm tiền ăn uống trong các buổi sinh hoạt. Hỏi rõ mức phí và lịch sinh hoạt trước khi đóng tiền; CLB tốt luôn trả lời được hai câu này."
      },
      {
        q: "CLB có ảnh hưởng đến điểm số không?",
        a: "Không tính vào GPA. Nhưng CLB tiêu tốn thời gian đúng vào tuần thi, nên nếu học kỳ đầu bạn còn yếu tiếng Hàn, hãy chọn CLB nhẹ hoặc chờ đến học kỳ hai."
      }
    ],
    sources: [
      {
        title: "Yonsei Global Service Center: Student Clubs",
        url: "https://gosc.yonsei.ac.kr/gosc/programs/club.do"
      },
      {
        title: "SNU Office of Global Affairs: Student Organizations",
        url: "https://oga.snu.ac.kr/isss/campus-life/student-organizations"
      },
      {
        title: "Wikipedia: Student and university culture in South Korea",
        url: "https://en.wikipedia.org/wiki/Student_and_university_culture_in_South_Korea"
      }
    ]
  },
  {
    slug: "thi-giua-ky-o-han-quoc",
    category: "du-hoc",
    title: "Thi giữa kỳ ở Hàn Quốc: lịch, hình thức và cách ôn theo thang điểm",
    description: "Thi giữa kỳ thường vào tuần 7-8, cuối kỳ tuần 15-16. Hình thức gồm trắc nghiệm, tự luận, thuyết trình; điểm nhiều môn tính tương đối trên thang 4.5 hoặc 4.3.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Thi giữa kỳ và cuối kỳ ở Hàn diễn ra thế nào?",
        paragraphs: [
          "Thi giữa kỳ thường rơi vào **tuần 7-8** của học kỳ 16 tuần, thi cuối kỳ ở **tuần 15-16**. Hình thức tuỳ môn: trắc nghiệm, tự luận, thuyết trình hoặc bài tập lớn. Điểm nhiều môn tính theo **thang tương đối**, nên thứ hạng trong lớp quan trọng ngang điểm tuyệt đối."
        ]
      },
      {
        heading: "Lịch thi: nhìn vào tuần 8 và tuần 16",
        paragraphs: [
          "Học kỳ 2 năm 2026 của Đại học Hàn Quốc (KU) khai giảng 1/9, thi giữa kỳ **20-26/10**, thi cuối kỳ **14-18/12**, kết thúc học kỳ ngày 18/12 đúng tuần thứ 16. Đây là khung thời gian điển hình của đại học Hàn, không phải ngoại lệ.",
          "Lịch từng môn do giảng viên công bố trong syllabus, có môn thi sớm hơn hoặc thi tại lớp. Đừng đặt vé về Việt Nam quanh tuần 7-8 và tuần 15-16; vé rẻ mua sớm thường đúng vào mùa thi.",
          "Trước mỗi kỳ thi, thư viện và các quán học 24/7 chật kín. Sinh viên Hàn thường bắt đầu ôn tập trung **khoảng hai tuần trước ngày thi**, đúng như sinh viên quốc tế kể lại với Korea.net."
        ]
      },
      {
        heading: "Bốn hình thức thi phổ biến",
        paragraphs: [
          "Không phải môn nào cũng thi viết. Hỏi giảng viên từ tuần đầu để biết mình đang chuẩn bị cho cái gì."
        ],
        items: [
          "**객관식 (trắc nghiệm)** — môn đại cương, lớp đông; điểm chia đều, sai một câu mất một phần.",
          "**서술형 (tự luận)** — môn chuyên ngành; viết theo luận điểm, dẫn lý thuyết trong bài giảng, không học thuộc lòng.",
          "**발표/과제 (thuyết trình, bài tập lớn)** — thay cho hoặc cộng vào bài thi; chấm theo tiêu chí phát trước.",
          "**Open-book hoặc thi miệng** — ít gặp nhưng có ở lớp thảo luận và lớp ngoại ngữ; thi miệng thường vài phút mỗi người."
        ]
      },
      {
        heading: "Thang điểm 4.5, không phải 4.0",
        paragraphs: [
          "Đại học Hàn Quốc (KU) dùng thang **4.5** với A+ = 4.50, còn Yonsei dùng thang **4.3** với A+ = 4.3. Vì vậy cùng một điểm GPA, quy đổi sang hệ 4.0 sẽ khác nhau; đừng so sánh trực tiếp giữa hai trường.",
          "Phần lớn môn đại cương chấm **tương đối**: tại KU, A+ và A cộng lại tối đa 35% lớp, A đến B tối đa 70%, và ít nhất 30% lớp nhận C trở xuống. Nghĩa là điểm của bạn phụ thuộc vào điểm của người ngồi cạnh.",
          "Có môn chấm tuyệt đối, thường là lớp nhỏ hoặc lớp tiếng Anh. Syllabus ghi rõ môn nào tương đối, môn nào tuyệt đối; đây là thông tin quan trọng hơn tên môn.",
          "Cảnh báo học vụ: KU gửi cảnh báo khi GPA học kỳ dưới **1.75**, và ba học kỳ liên tiếp bị cảnh báo thì bị xoá khỏi danh sách sinh viên. Hướng dẫn du học của Study in Korea ghi ngưỡng phổ biến là 1.5-2.0 trên 4.5 tuỳ trường."
        ],
        table: {
          head: [
            "Hạng mục",
            "Đại học Hàn Quốc (KU)",
            "Yonsei"
          ],
          rows: [
            [
              "Thang điểm",
              "4.5",
              "4.3"
            ],
            [
              "Điểm A+",
              "4.50",
              "4.3"
            ],
            [
              "Tỷ lệ A+/A tối đa (môn đại cương)",
              "35%",
              "—"
            ],
            [
              "Ngưỡng cảnh báo học vụ",
              "GPA dưới 1.75",
              "—"
            ]
          ]
        }
      },
      {
        heading: "Cách ôn trong 10 ngày cuối",
        paragraphs: [
          "Bắt đầu từ **syllabus và bài giảng**, không phải từ sách. Giảng viên Hàn thường ra đề trong phạm vi đã nhấn mạnh trên lớp; ghi chú của bạn chính là đề cương ôn.",
          "Xin **족보** (đề thi cũ) từ tiền bối trong câu lạc bộ hoặc nhóm chat khoá. Đừng học thuộc đáp án; dùng đề cũ để biết dạng câu và phân bổ thời gian.",
          "Học nhóm 3-4 người, mỗi người dạy lại một chương. Cách này hiệu quả với môn tự luận vì buộc bạn nói ra lập luận. Và ngủ đủ; bài thi viết dài không tha cho người thức trắng."
        ]
      },
      {
        heading: "Sai lầm làm mất điểm oan",
        paragraphs: [
          "Những lỗi này phổ biến hơn bạn tưởng, và đều sửa được từ tuần đầu. Danh sách dưới là thứ nên kiểm tra trước mỗi kỳ thi."
        ],
        items: [
          "Không đọc syllabus nên không biết bài thi chiếm bao nhiêu phần trăm.",
          "Nghỉ quá số buổi cho phép; nhiều môn trừ điểm chuyên cần trước khi chấm bài.",
          "Nộp bài muộn vài phút vì hệ thống đóng đúng giờ.",
          "Chép nguyên văn tài liệu mà không ghi nguồn, bị tính là đạo văn.",
          "Không hỏi giảng viên phạm vi ôn tập, dù office hours mở cho cả lớp."
        ]
      }
    ],
    faq: [
      {
        q: "Thi giữa kỳ có bắt buộc không?",
        a: "Tuỳ môn. Phần lớn môn đại cương có thi giữa kỳ, nhưng có môn chỉ thi cuối kỳ hoặc thay bằng bài tập lớn. Syllabus là nguồn duy nhất đúng; đừng nghe theo khoá trước vì giảng viên có thể đổi cách chấm."
      },
      {
        q: "Điểm A+ ở đại học Hàn khó đến mức nào?",
        a: "Khó vì trần tương đối, không vì đề quá khó. Tại KU, A+ và A cộng lại tối đa 35% lớp môn đại cương, nên bạn phải nằm trong nhóm dẫn đầu. Lớp nhỏ hoặc môn chấm tuyệt đối dễ thở hơn."
      },
      {
        q: "Được mang tài liệu vào phòng thi không?",
        a: "Chỉ khi syllabus ghi open-book. Mặc định là không, kể cả một tờ ghi chú. Nếu không rõ, hỏi giảng viên trước một tuần; mang tài liệu vào phòng thi không được phép là lỗi nghiêm trọng nhất trong danh sách."
      }
    ],
    sources: [
      {
        title: "Korea University: 2026-2 undergraduate academic schedule",
        url: "https://info.korea.edu/en_info/guide/under_schedule.do"
      },
      {
        title: "Korea University: Grades overview (4.5 scale, relative evaluation)",
        url: "https://registrar.korea.edu/eduinfo_en/info/grade_overview.do"
      },
      {
        title: "Yonsei University: Grading System (4.3 scale)",
        url: "https://yonsei.ac.kr/en_sc/2274/subview.do"
      },
      {
        title: "Korea.net: 4 int'l college students give their takes on life in Korea (2025)",
        url: "https://www.korea.net/NewsFocus/HonoraryReporters/view?articleId=266579"
      }
    ]
  },
  {
    slug: "hoc-bong-hyundai-cmk",
    category: "hoc-bong",
    title: "Học bổng Hyundai Chung Mong-Koo: điều kiện, mức hỗ trợ, cách nộp",
    description: "Học bổng Hyundai Chung Mong-Koo (정몽구 글로벌) phủ 100% học phí, 1,2 triệu won/tháng cho thạc sĩ, tiến sĩ 8 nước ASEAN có Việt Nam. Xem điều kiện và cách nộp.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Học bổng Hyundai Chung Mong-Koo là gì?",
        paragraphs: [
          "Đây là học bổng thạc sĩ và tiến sĩ của **quỹ Hyundai Motor Chung Mong-Koo** (현대차 정몽구 재단) dành cho công dân **8 nước ASEAN**, trong đó có Việt Nam. Sinh viên phải trúng tuyển một trường đối tác ở Hàn rồi mới được trường giới thiệu lên quỹ.",
          "Khác với GKS do chính phủ cấp, học bổng này **không nộp trực tiếp cho nhà nước Hàn**: hồ sơ đi qua phòng quốc tế hoặc khoa của trường bạn nhập học, sau đó quỹ chọn và công bố theo từng học kỳ."
        ]
      },
      {
        heading: "Ai được nộp?",
        paragraphs: [
          "Điều kiện gốc của quỹ: công dân một trong tám nước Việt Nam, Indonesia, Malaysia, Philippines, Thái Lan, Lào, Myanmar, Campuchia; học thạc sĩ hoặc tiến sĩ tại trường đối tác; không đang nhận GKS.",
          "Thông báo tuyển kỳ 2/2026 của Đại học Quốc gia Seoul (SNU) mở rộng danh sách quốc tịch thêm một số nước châu Á và châu Phi, nhưng phần **ngành học bị thu hẹp**: kỳ này SNU chỉ nhận ứng viên ngành **tiếng Hàn và Hàn Quốc học**."
        ],
        items: [
          "Đã trúng tuyển hoặc đang là sinh viên năm nhất thạc sĩ/tiến sĩ tại trường đối tác.",
          "Quốc tịch thuộc danh sách chương trình, không có quốc tịch thứ hai bị loại.",
          "Không nhận đồng thời học bổng chính phủ GKS.",
          "Đáp ứng ngưỡng ngoại ngữ của trường: chương trình dạy tiếng Hàn thường cần TOPIK 4, chương trình tiếng Anh nhận IELTS/TOEFL."
        ]
      },
      {
        heading: "Được hỗ trợ bao nhiêu?",
        paragraphs: [
          "Mức hỗ trợ được ghi trong thông báo tuyển kỳ 2/2026 của SNU, áp dụng cho học viên mới. Đây là một trong những gói hậu đại học rộng nhất mà du học sinh Việt có thể tiếp cận.",
          "Khoản **1,2 triệu won/tháng** là tiền hỗ trợ học tập, chuyển theo tháng và bị xét lại mỗi học kỳ dựa trên điểm."
        ],
        table: {
          head: [
            "Khoản",
            "Mức (2026)"
          ],
          rows: [
            [
              "Học phí",
              "Miễn 100% trong thời gian học"
            ],
            [
              "Hỗ trợ học tập",
              "1.200.000 won/tháng"
            ],
            [
              "Trợ cấp định cư",
              "2.500.000 won, một lần khi bắt đầu"
            ],
            [
              "Trợ cấp tốt nghiệp",
              "1.000.000 won, một lần"
            ],
            [
              "Hội thảo quốc tế",
              "Hỗ trợ chi phí khi có bài trình bày"
            ],
            [
              "Thời gian tối đa",
              "Thạc sĩ 4 học kỳ, tiến sĩ 8, tích hợp 10"
            ]
          ]
        }
      },
      {
        heading: "Ngành nào được nhận?",
        paragraphs: [
          "Trang chính thức của quỹ liệt kê bốn nhóm: **kinh tế và kinh doanh, công nghệ – công nghiệp tương lai (STEM), tiếng Hàn – Hàn Quốc học, và chính sách công**.",
          "Từ năm học 2026, quỹ thay đổi cách tuyển: mỗi năm chỉ **một đợt vào mùa thu** thay vì hai đợt, và thu hẹp ngành. Báo Hàn đưa tin kinh doanh không còn là ngành được nhận, ngành tiếng Hàn – Hàn Quốc học chỉ còn ở SNU, Korea, Yonsei, Hanyang; ứng viên là công chức nước ngoài học chính sách công nộp qua KDI School."
        ]
      },
      {
        heading: "Nộp thế nào và khi nào?",
        paragraphs: [
          "Quy trình hai bước: bạn được trường nhận, rồi nộp hồ sơ học bổng cho khoa và nộp lại trên trang của quỹ. Trường lọc, xếp thứ tự và gửi danh sách giới thiệu; quỹ quyết định cuối cùng và **có quyền không chọn ai**.",
          "Ví dụ mốc thật của kỳ 2/2026: khoa Điện – Thông tin SNU nhận hồ sơ đến **11h ngày 6/7/2026**, chỉ tiêu 2 người. Mỗi trường có hạn riêng, thường trước khai giảng khoảng 6–8 tuần, nên hỏi phòng quốc tế ngay khi có thư nhập học."
        ],
        items: [
          "Đơn xin học bổng theo mẫu của quỹ.",
          "Bảng điểm và bằng cấp đã tốt nghiệp.",
          "Chứng chỉ tiếng Hàn hoặc tiếng Anh theo ngành.",
          "Kế hoạch học tập, thư giới thiệu theo yêu cầu của trường."
        ]
      },
      {
        heading: "Cạnh tranh thế nào và có track cho đại học không?",
        paragraphs: [
          "Suất rất ít: toàn chương trình chọn **13 học viên năm 2025**, mỗi khoa chỉ 1–2 suất. Vì vậy điểm đại học, kế hoạch nghiên cứu và sự phù hợp ngành là ba thứ quyết định, không phải chỉ tiếng Hàn giỏi.",
          "Ngoài bậc sau đại học còn có **track sinh viên đại học sang Hàn một năm** dành cho Indonesia và Việt Nam, do trường ở Việt Nam giới thiệu; đợt tháng 9/2026 chọn 31 sinh viên. Có thêm track đào tạo giáo viên tiếng Hàn, học 6 tháng ở Yonsei."
        ]
      }
    ],
    faq: [
      {
        q: "Có cần TOPIK không?",
        a: "Quỹ không đặt mức TOPIK riêng. Ngưỡng đến từ trường: chương trình dạy bằng tiếng Hàn thường cần **TOPIK 4**, chương trình tiếng Anh nhận IELTS hoặc TOEFL. Thiếu tiếng Hàn vẫn nộp được nếu ngành bạn chọn dạy bằng tiếng Anh."
      },
      {
        q: "Đang nhận GKS có nộp được không?",
        a: "Không. Quỹ ghi rõ không nhận người đang hưởng học bổng chính phủ GKS, và hồ sơ nộp trùng sẽ bị loại."
      },
      {
        q: "Tự nộp trên mạng được không?",
        a: "Không. Bạn phải được một trường đối tác giới thiệu. Quy trình là nộp cho khoa hoặc phòng quốc tế của trường, rồi nộp lại trên trang của quỹ theo hướng dẫn của trường."
      }
    ],
    sources: [
      {
        title: "Hyundai Motor Chung Mong-Koo Foundation – Global Scholarship (trang chính thức)",
        url: "https://www.hyundai-cmkfoundation.org/en/com/plHr"
      },
      {
        title: "Korea JoongAng Daily, Hyundai Motor Chung Mong-Koo Global Scholarship to reduce application cycles and eligible fields",
        url: "https://www.koreajoongangdaily.com/korea/hyundai-motor-chung-mong-koo-global-scholarship-to-reduce-number-of-application-cycles-eligible-fields/11985911"
      },
      {
        title: "SNU Electrical and Computer Engineering, 2026-2 Hyundai Motor Chung Mong-Koo Global Scholarship notice",
        url: "http://ece.snu.ac.kr/community/schoarships?md=v&bbsidx=57855"
      },
      {
        title: "Dear TOPIK, Hyundai Chung Mong-Koo Global Scholarship for ASEAN students",
        url: "https://www.deartopik.com/en/guide/scholarships-hyundai-chung-mong-koo-global.html"
      }
    ]
  },
  {
    slug: "hoc-bong-fglp-gyeongsang",
    category: "hoc-bong",
    title: "Học bổng FGLP Gyeongsang: điều kiện, 24 triệu won, cách nộp",
    description: "FGLP của Đại học Quốc gia Gyeongsang cấp 24 triệu won cho 2 năm thạc sĩ, nhận TOPIK 3 hoặc IELTS 5.5, xét kế hoạch nghiên cứu và GPA. Hạn thường tháng 3.",
    date: "2026-12-08",
    author: "Đội ngũ HaechiVN",
    sections: [
      {
        heading: "Học bổng FGLP là gì?",
        paragraphs: [
          "FGLP (Future Global Leaders Program) là học bổng **do Đại học Quốc gia Gyeongsang (경상국립대) tự tổ chức**, không phải học bổng chính phủ. Chương trình dành cho bậc **thạc sĩ hoặc thạc sĩ chuyển tiếp tiến sĩ**, trị giá **24.000.000 won cho hai năm** (khoảng 16.400 USD), nhập học tháng 9.",
          "Vì trường tự cấp, hồ sơ nộp thẳng cho phòng quan hệ quốc tế của trường bằng email, không qua đại sứ quán và không qua hệ thống GKS."
        ]
      },
      {
        heading: "Điều kiện dự tuyển",
        paragraphs: [
          "Ba nhóm điều kiện quyết định: quốc tịch, học lực và ngoại ngữ. Trường sơ tuyển theo đúng các mốc này trước khi chuyển hồ sơ cho khoa chấm điểm.",
          "Lưu ý quốc tịch: **cả ứng viên và bố mẹ đều không được có quốc tịch Hàn**. Có quốc tịch Hàn trong bộ hồ sơ là bị loại ở vòng đầu."
        ],
        items: [
          "Tốt nghiệp đại học, hoặc nộp bằng trước ngày 31/8 của năm nhập học.",
          "GPA đạt một trong các mốc: 2,64/4,0; 2,80/4,3; 2,91/4,5; 3,23/5,0 — hoặc top 20% lớp / trên 80% theo thang phần trăm.",
          "Ngoại ngữ cấp sau 1/9/2024: TOPIK 3, IELTS 5.5, TOEFL iBT 71 (PBT 530, CBT 197), CEFR B2 hoặc TEPS 600 (New TEPS 327).",
          "Sức khoẻ thể chất và tinh thần đủ để học tập tại Hàn."
        ]
      },
      {
        heading: "Học bổng gồm những gì?",
        paragraphs: [
          "Con số công bố là **24 triệu won cho hai năm**, chia cho 4 học kỳ tức khoảng 6 triệu won mỗi học kỳ. Thông báo của trường không tách riêng phần học phí và phần sinh hoạt phí, nên đừng mặc định đây là học bổng toàn phần.",
          "So với học bổng chính phủ, FGLP nhỏ hơn nhiều nhưng **dễ nộp hơn**: chỉ tiêu rộng (đợt 2025 ghi tối đa 100 suất), ít người biết, và trường xét hồ sơ thay vì thi tuyển toàn quốc."
        ],
        table: {
          head: [
            "Hạng mục",
            "Thông tin"
          ],
          rows: [
            [
              "Giá trị",
              "24.000.000 won cho 2 năm"
            ],
            [
              "Bậc học",
              "Thạc sĩ, hoặc thạc sĩ chuyển tiếp tiến sĩ"
            ],
            [
              "Thời gian nhập học",
              "Tháng 9, kỳ thu"
            ],
            [
              "Chỉ tiêu",
              "Đợt 2025 ghi tối đa 100 suất"
            ],
            [
              "Ngành",
              "24–29 ngành: khoa học tự nhiên, xã hội và nhân văn, thú y, kỹ thuật"
            ],
            [
              "Nơi học",
              "Jinju, tỉnh Gyeongnam"
            ]
          ]
        }
      },
      {
        heading: "Chấm điểm thế nào?",
        paragraphs: [
          "Khoa nhận hồ sơ chấm theo ba đầu điểm: **kế hoạch học tập và nghiên cứu 40%**, **năng lực ngoại ngữ 20%**, **điểm đại học 40%**. Không có bài thi viết.",
          "Vì 40% nằm ở kế hoạch nghiên cứu, một bản kế hoạch nêu rõ câu hỏi nghiên cứu, phương pháp và lý do chọn khoa đó có giá trị hơn việc cố nâng GPA vài phần mười."
        ]
      },
      {
        heading: "Hồ sơ và cách nộp",
        paragraphs: [
          "Hồ sơ gồm các mẫu của trường và giấy tờ học vấn, tất cả bằng tiếng Hàn hoặc tiếng Anh (bản khác phải dịch công chứng). Nộp **bản PDF qua email oiec@gnu.ac.kr**, không nộp bưu điện.",
          "Hạn nộp đợt 2026 là **27/3/2026**, đợt 2025 là 31/3/2025 — tức mỗi năm một đợt, chốt vào cuối tháng 3 cho kỳ nhập học tháng 9."
        ],
        items: [
          "Đơn đăng ký, bài tự giới thiệu và tuyên bố cá nhân.",
          "Kế hoạch học tập và nghiên cứu.",
          "Giấy đồng ý xử lý dữ liệu cá nhân và bảng câu hỏi của trường.",
          "Bằng tốt nghiệp hoặc giấy chứng nhận sắp tốt nghiệp, kèm bảng điểm đại học.",
          "Chứng chỉ ngoại ngữ còn hiệu lực theo mốc thời gian của trường.",
          "Giấy xác nhận quốc tịch của ứng viên và bố mẹ, giấy chứng nhận quan hệ gia đình."
        ]
      },
      {
        heading: "Ai nên nhắm học bổng này?",
        paragraphs: [
          "FGLP phù hợp với người **đã có bằng đại học, GPA khá, tiếng Hàn mới tới TOPIK 3 hoặc tiếng Anh IELTS 5.5**, muốn học thạc sĩ ở trường quốc lập ngoài Seoul với chi phí thấp. Jinju là thành phố nhỏ, tiền nhà và ăn uống rẻ hơn Seoul đáng kể.",
          "Điểm yếu: giá trị học bổng cố định, không tự động phủ hết chi phí, và trường không nằm trong nhóm đại học top đầu Hàn Quốc. Nếu mục tiêu là bằng thạc sĩ tiết kiệm chi phí và có môi trường tiếng Hàn, đây là cửa đáng thử; nếu cần danh tiếng trường, hãy nhắm GKS hoặc học bổng của trường top."
        ]
      }
    ],
    faq: [
      {
        q: "Không có TOPIK thì có nộp được FGLP không?",
        a: "Được, nếu ngành bạn chọn có English Track và bạn có **IELTS 5.5** hoặc **TOEFL iBT 71** cấp sau ngày 1/9/2024. Ngành dạy bằng tiếng Hàn thì vẫn cần TOPIK 3."
      },
      {
        q: "FGLP có phải học bổng toàn phần?",
        a: "Không. Đây là khoản **24 triệu won cho hai năm**, không tách rõ học phí và sinh hoạt phí trong thông báo. Bạn cần tính thêm phần chênh lệch và có thể xin thêm hỗ trợ của khoa hoặc phòng nghiên cứu."
      },
      {
        q: "Nộp ở đâu, có qua đại sứ quán không?",
        a: "Không qua đại sứ quán. Hồ sơ PDF gửi thẳng cho Phòng Quan hệ Quốc tế của trường qua **oiec@gnu.ac.kr**, theo hạn công bố từng năm (thường cuối tháng 3)."
      }
    ],
    sources: [
      {
        title: "Gyeongsang National University, Information on Future Global Leaders Program (FGLP)",
        url: "https://www.gnu.ac.kr/eng/na/ntt/selectNttInfo.do?nttSn=4451258&mi="
      },
      {
        title: "Học viện Nông nghiệp Việt Nam (20/3/2026), Thông báo học bổng FGLP tại ĐHQG Gyeongsang",
        url: "https://vnua.edu.vn/thong-bao/chuong-trinh-hoc-bong-future-global-leaders-program-fglp-dao-tao-sau-dai-hoc-tai-dhqg-gyeongsang-han-quoc-58376"
      },
      {
        title: "Universitas Jember (12/3/2026), Gyeongsang National University opens FGLP scholarship 2026",
        url: "https://international.unej.ac.id/2026/03/12/gyeongsang-national-university-opens-fglp-scholarship-for-international-students-2026"
      }
    ]
  }

];

/** Bỏ dấu **in đậm** (cho JSON-LD và chỗ cần chữ thuần). */
export const plainText = (text: string) => text.replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, "$1").replace(/\*\*(.+?)\*\*/g, "$1");

export const blogPostBySlug = (slug: string) => BLOG_POSTS.find((post) => post.slug === slug);

export const formatBlogDate = (date: string) => {
  const [y, m, d] = date.split("-");
  return `${d}/${m}/${y}`;
};
