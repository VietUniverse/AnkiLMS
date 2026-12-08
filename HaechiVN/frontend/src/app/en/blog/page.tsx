import type { Metadata } from "next";
import Link from "next/link";
import { BlogShell } from "../../../components/BlogShell";
import { BLOG_CATEGORIES, BLOG_POSTS } from "../../../data/blogPosts";
import { BLOG_POSTS_EN } from "../../../data/blogPostsEn";
import { BlogCategoryList } from "../../../components/BlogCategoryList";
import { blogFont } from "../../blog/fonts";
import "../../topik/topik-apple.css";

const SITE = "https://haechivn.com";

// Nhãn danh mục bằng tiếng Anh; id giữ nguyên để khớp dữ liệu.
const CATEGORY_EN: Record<string, string> = {
  "ky-thi": "TOPIK exams",
  "hoc-bong": "Scholarships",
  "tin-tuc": "News",
  "meo-hoc": "Study tips",
  "du-hoc": "Study in Korea",
  "doi-song": "Work and life",
};

export const metadata: Metadata = {
  title: "Korean learning blog",
  description: "TOPIK exam dates, GKS scholarships and study methods for learners of Korean — in English.",
  alternates: { canonical: "/en/blog", languages: { vi: "/blog", en: "/en/blog", "x-default": "/blog" } },
  openGraph: { type: "website", locale: "en_US", siteName: "HaechiVN", title: "Korean learning blog", description: "TOPIK exam dates, GKS scholarships and study methods for learners of Korean.", url: "/en/blog" },
};

const posts = BLOG_POSTS.filter((post) => BLOG_POSTS_EN[post.slug]);

const blogLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "HaechiVN blog (English)",
  url: `${SITE}/en/blog`,
  inLanguage: "en",
  publisher: { "@type": "Organization", name: "HaechiVN", url: SITE },
  blogPost: posts.map((post) => ({
    "@type": "BlogPosting",
    headline: BLOG_POSTS_EN[post.slug].title,
    url: `${SITE}/en/blog/${post.slug}`,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
  })),
}).replace(/</g, "\\u003c");

export default function BlogEnPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: blogLd }} />
      <BlogShell>
        <div className={`topik-apple blog-serif ${blogFont.variable}`} lang="en">
          <section className="ta-section">
            <div className="ta-container">
              <h1 className="sr-only">Korean learning blog</h1>
              <p className="mb-6 text-[15px] text-[var(--ta-muted)]">
                English versions of our guides. <Link href="/blog" hrefLang="vi" className="text-[var(--ta-accent)] underline underline-offset-2">Đọc bằng tiếng Việt</Link>
              </p>
              <BlogCategoryList
                basePath="/en/blog"
                allLabel="All"
                posts={posts.map(({ slug, category }) => ({ slug, title: BLOG_POSTS_EN[slug].title, category }))}
                categories={BLOG_CATEGORIES.map(({ id }) => ({ id, label: CATEGORY_EN[id] ?? id }))}
              />
            </div>
          </section>
        </div>
      </BlogShell>
    </>
  );
}
