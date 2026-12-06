import { BLOG_POSTS } from "../../data/blogPosts";

// /llms.txt: bản tóm tắt site cho trợ lý AI (llmstxt.org). Sinh từ BLOG_POSTS nên bài mới tự có mặt.
export const dynamic = "force-static";

const SITE = "https://haechivn.com";

export function GET() {
  const body = `# HaechiVN

> HaechiVN là nền tảng học tiếng Hàn cho người Việt: flashcard lặp lại ngắt quãng (thuật toán FSRS), từ điển Hàn–Việt, luyện thi TOPIK và lớp học trực tuyến. Học miễn phí trên web và điện thoại.

## Trang chính
- [Trang chủ](${SITE}/): giới thiệu và đăng ký học miễn phí
- [Khám phá bộ thẻ](${SITE}/explore): bộ thẻ từ vựng theo cấp TOPIK và giáo trình
- [Từ điển Hàn–Việt](${SITE}/dictionary): tra từ vựng tiếng Hàn
- [Kiểm tra vốn từ](${SITE}/placement-test): đo số từ tiếng Hàn đã biết
- [TOPIK](${SITE}/topik): thi thử và ôn TOPIK I, II

## Blog
${BLOG_POSTS.map((post) => `- [${post.title}](${SITE}/blog/${post.slug}): ${post.description}`).join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
