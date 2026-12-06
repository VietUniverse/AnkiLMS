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
}

export interface BlogFaq {
  q: string;
  a: string;
}

export interface BlogSource {
  title: string;
  url: string;
}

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
}

const SOURCES = {
  ebbinghaus: { title: "Ebbinghaus (1885), Über das Gedächtnis: đường cong quên lãng", url: "https://en.wikipedia.org/wiki/Forgetting_curve" },
  cepeda: { title: "Cepeda và cộng sự (2006), Distributed practice in verbal recall tasks, Psychological Bulletin", url: "https://doi.org/10.1037/0033-2909.132.3.354" },
  roediger: { title: "Roediger & Karpicke (2006), Test-enhanced learning, Psychological Science", url: "https://doi.org/10.1111/j.1467-9280.2006.01693.x" },
  fsrs: { title: "FSRS: thuật toán lặp lại ngắt quãng mã nguồn mở", url: "https://github.com/open-spaced-repetition/fsrs4anki" },
} satisfies Record<string, BlogSource>;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "moi-ngay-hoc-bao-nhieu-tu-vung-tieng-han",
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
