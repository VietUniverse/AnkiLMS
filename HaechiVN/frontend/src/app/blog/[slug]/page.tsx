import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "../../../components/AppShell";
import { BLOG_POSTS, blogPostBySlug, formatBlogDate } from "../../../data/blogPosts";
import { pageMeta } from "../../../lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = blogPostBySlug((await params).slug);
  return post ? pageMeta(post.title, post.description, `/blog/${post.slug}`) : {};
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = blogPostBySlug((await params).slug);
  if (!post) notFound();

  return (
    <AppShell>
      <article className="mx-auto w-full max-w-2xl px-4 py-8 sm:py-12">
        <Link href="/blog" className="text-sm font-bold text-blue-400 hover:underline">← Blog</Link>
        <time dateTime={post.date} className="mt-8 block text-xs text-slate-500">{formatBlogDate(post.date)}</time>
        <h1 className="mt-2 text-3xl font-black leading-tight text-white">{post.title}</h1>
        <p className="mt-3 text-base leading-7 text-slate-400">{post.description}</p>
        <div className="mt-8 space-y-8 text-[15px] leading-7 text-slate-200">
          {post.sections.map((section, i) => (
            <section key={i} className="space-y-4">
              {section.heading && <h2 className="text-xl font-bold text-white">{section.heading}</h2>}
              {section.paragraphs.map((p, j) => <p key={j}>{p}</p>)}
            </section>
          ))}
        </div>
        <div className="mt-12 border-t border-slate-800 pt-6">
          <Link href="/login?mode=register" className="inline-block rounded-full bg-blue-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-blue-500">Học miễn phí trên HaechiVN</Link>
        </div>
      </article>
    </AppShell>
  );
}
