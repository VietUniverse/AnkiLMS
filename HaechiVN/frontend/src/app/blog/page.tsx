import type { Metadata } from "next";
import Link from "next/link";
import { BlogShell } from "../../components/BlogShell";
import { BLOG_CATEGORIES, BLOG_POSTS } from "../../data/blogPosts";
import { BlogCategoryList } from "../../components/BlogCategoryList";
import { blogFont } from "./fonts";
import { pageMeta } from "../../lib/seo";
// Dùng chung khung với trang TOPIK (khối nền, tiêu đề nhỏ, ô nền phẳng) để các trang đồng nhất.
import "../topik/topik-apple.css";

export const metadata: Metadata = pageMeta("Blog học tiếng Hàn", "Mẹo học từ vựng tiếng Hàn, cách ôn bằng lặp lại ngắt quãng và tin mới từ HaechiVN.", "/blog");

// JSON-LD: trang Blog liệt kê các bài (BlogPosting) để Google/AI hiểu đây là chuyên mục bài viết.
const blogLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Blog HaechiVN",
  url: "https://haechivn.com/blog",
  inLanguage: "vi",
  publisher: { "@type": "Organization", name: "HaechiVN", url: "https://haechivn.com" },
  blogPost: BLOG_POSTS.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    url: `https://haechivn.com/blog/${post.slug}`,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
  })),
}).replace(/</g, "\\u003c");

export default function BlogPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: blogLd }} />
      <BlogShell>
        <div className={`topik-apple blog-serif ${blogFont.variable}`}>
          <section className="ta-section">
            <div className="ta-container">
              {/* margin của h1/ul bị reset của khung (ngoài layer) ghi đè, nên giãn bằng gap. */}
              {/* Tiêu đề trang chỉ cho trình đọc màn hình và Google; người xem thấy ngay danh mục. */}
              <h1 className="sr-only">Blog học tiếng Hàn</h1>
              <p className="mb-6 text-[15px] text-[var(--ta-muted)]">
                <Link href="/en/blog" hrefLang="en" className="text-[var(--ta-accent)] underline underline-offset-2">Read in English</Link>
              </p>
              <BlogCategoryList
                posts={BLOG_POSTS.map(({ slug, title, category }) => ({ slug, title, category }))}
                categories={BLOG_CATEGORIES.map(({ id, label }) => ({ id, label }))}
              />
            </div>
          </section>
        </div>
      </BlogShell>
    </>
  );
}
