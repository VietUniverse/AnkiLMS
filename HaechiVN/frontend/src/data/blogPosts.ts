// Bài blog công khai (khách xem được, không cần đăng nhập). Thêm bài mới: thêm một object vào đầu mảng.
// shortcut: bài viết nằm trong code, đăng bài phải deploy lại; khi viết bài thường xuyên thì chuyển sang D1/R2 + trang soạn bài.

export interface BlogSection {
  heading?: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  /** YYYY-MM-DD */
  date: string;
  sections: BlogSection[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "hoc-tu-vung-it-ma-deu",
    title: "Học từ vựng tiếng Hàn: ít mà đều",
    description: "Vì sao 5 từ mới mỗi ngày thường đi xa hơn 50 từ một lần, và cách đặt hạn mức trên HaechiVN.",
    date: "2026-12-06",
    sections: [
      {
        paragraphs: [
          "Nhiều người bắt đầu bằng cách học thật nhiều từ trong một buổi. Vài ngày sau, số thẻ cần ôn dồn lại, mỗi lần mở app là một núi việc, và việc học dừng lại.",
          "Cách bền hơn là học ít từ mới mỗi ngày và ôn ngắn nhiều lần. Ôn 5–10 thẻ một lượt thì nhẹ, xong nhanh, nên dễ mở app thêm lần nữa trong ngày.",
        ],
      },
      {
        heading: "Đặt hạn mức trên HaechiVN",
        paragraphs: [
          "Ở màn Học tập, bấm vào hộp hạn mức để chỉnh số từ mới và số thẻ ôn mỗi ngày. Dòng \"Mặc định mỗi ngày\" áp cho mọi ngày, còn \"Thêm riêng hôm nay\" chỉ cộng thêm cho hôm nay.",
          "Mới bắt đầu, 5 từ mới mỗi ngày là đủ. Khi việc ôn đã thành thói quen thì tăng dần.",
        ],
      },
    ],
  },
  {
    slug: "lap-lai-ngat-quang-la-gi",
    title: "Lặp lại ngắt quãng là gì?",
    description: "Ôn đúng lúc sắp quên giúp nhớ lâu hơn với ít lần ôn hơn. HaechiVN xếp lịch ôn cho bạn bằng thuật toán FSRS.",
    date: "2026-12-06",
    sections: [
      {
        paragraphs: [
          "Từ vừa học sẽ bị quên dần theo thời gian. Mỗi lần ôn lại đúng lúc sắp quên, trí nhớ về từ đó bền hơn và lần ôn kế tiếp có thể cách xa hơn: 1 ngày, rồi vài ngày, rồi vài tuần.",
          "Đó là lặp lại ngắt quãng. Thay vì ôn mọi từ mỗi ngày, bạn chỉ ôn những từ sắp quên.",
        ],
      },
      {
        heading: "HaechiVN làm gì cho bạn",
        paragraphs: [
          "Sau mỗi thẻ, bạn chấm mình nhớ thế nào. HaechiVN dùng thuật toán FSRS để tính ngày ôn tiếp theo cho từng thẻ, nên mỗi ngày chỉ cần mở app và ôn những thẻ đến hạn.",
          "Ở nhiều bộ thẻ, mỗi từ có hai thẻ: thẻ nhìn từ nhớ nghĩa và thẻ gõ lại từ. Hai thẻ được xếp lịch riêng, nên từ nào nhớ nghĩa nhưng chưa viết được sẽ quay lại sớm hơn.",
        ],
      },
    ],
  },
];

export const blogPostBySlug = (slug: string) => BLOG_POSTS.find((post) => post.slug === slug);

export const formatBlogDate = (date: string) => {
  const [y, m, d] = date.split("-");
  return `${d}/${m}/${y}`;
};
