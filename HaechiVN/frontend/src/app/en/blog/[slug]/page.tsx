import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticle } from "../../../../components/BlogArticle";
import { blogPostBySlug, relatedPostSlugs } from "../../../../data/blogPosts";
import { BLOG_POSTS_EN } from "../../../../data/blogPostsEn";

// Bản tiếng Anh của bài blog: cùng slug với bản Việt, khác tiền tố /en.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(BLOG_POSTS_EN).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const en = BLOG_POSTS_EN[slug];
  if (!en) return {};
  const path = `/en/blog/${slug}`;
  const vi = blogPostBySlug(slug);
  return {
    title: en.title,
    description: en.description,
    alternates: { canonical: path, languages: { vi: `/blog/${slug}`, en: path, "x-default": `/blog/${slug}` } },
    authors: [{ name: vi?.author ?? "HaechiVN" }],
    openGraph: {
      type: "article",
      locale: "en_US",
      siteName: "HaechiVN",
      title: en.title,
      description: en.description,
      url: path,
      publishedTime: vi?.date,
      modifiedTime: vi?.updated ?? vi?.date,
      authors: [vi?.author ?? "HaechiVN"],
      images: [{ url: "/brand/haechivn-mark.png", alt: "HaechiVN" }],
    },
    twitter: { card: "summary", title: en.title, description: en.description },
  };
}

export default async function BlogPostEnPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const en = BLOG_POSTS_EN[slug];
  const vi = blogPostBySlug(slug);
  if (!en || !vi) notFound();
  return (
    <BlogArticle
      lang="en"
      view={{
        slug,
        title: en.title,
        date: vi.date,
        updated: vi.updated,
        author: vi.author === "Đội ngũ HaechiVN" ? "HaechiVN team" : vi.author,
        sections: en.sections,
        faq: en.faq,
        sources: vi.sources,
        // File tải kèm dùng chung với bản Việt (nhãn xem ở mục Tải về).
        files: vi.files,
        // Giữ đích của nút CTA, chỉ đổi nhãn sang tiếng Anh.
        cta: vi.cta ? { href: vi.cta.href, label: "Start learning" } : undefined,
        related: relatedPostSlugs(slug, 4, (s) => Boolean(BLOG_POSTS_EN[s])).map((s) => ({ href: `/en/blog/${s}`, title: BLOG_POSTS_EN[s].title })),
      }}
    />
  );
}
