import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticle } from "../../../components/BlogArticle";
import { BLOG_POSTS, blogPostBySlug, relatedPostSlugs } from "../../../data/blogPosts";
import { blogPostEnBySlug } from "../../../data/blogPostsEn";

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = blogPostBySlug((await params).slug);
  if (!post) return {};
  const path = `/blog/${post.slug}`;
  const en = blogPostEnBySlug(post.slug);
  return {
    title: post.title,
    description: post.description,
    // Có bản tiếng Anh thì khai hreflang hai chiều; chưa có thì chỉ canonical.
    alternates: en
      ? { canonical: path, languages: { vi: path, en: `/en/blog/${post.slug}`, "x-default": path } }
      : { canonical: path },
    authors: [{ name: post.author }],
    openGraph: {
      type: "article",
      locale: "vi_VN",
      siteName: "HaechiVN",
      title: post.title,
      description: post.description,
      url: path,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [post.author],
      images: [{ url: "/brand/haechivn-mark.png", alt: "HaechiVN" }],
    },
    twitter: { card: "summary", title: post.title, description: post.description },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = blogPostBySlug((await params).slug);
  if (!post) notFound();
  return (
    <BlogArticle
      lang="vi"
      view={{
        slug: post.slug,
        title: post.title,
        date: post.date,
        updated: post.updated,
        author: post.author,
        sections: post.sections,
        faq: post.faq,
        sources: post.sources,
        files: post.files,
        cta: post.cta,
        related: relatedPostSlugs(post.slug).map((slug) => ({ href: `/blog/${slug}`, title: blogPostBySlug(slug)!.title })),
      }}
    />
  );
}
