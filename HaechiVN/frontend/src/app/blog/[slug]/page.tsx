import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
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
      <article className="mx-auto w-full max-w-2xl px-4 py-10 sm:py-16">
        <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-400 transition-colors hover:text-blue-400">
          <ArrowLeft className="h-4 w-4" aria-hidden />Blog
        </Link>
        <div className="mt-10">
          <time dateTime={post.date} className="text-xs font-medium tabular-nums text-slate-500">{formatBlogDate(post.date)}</time>
          <h1 className="mt-2 text-[clamp(1.875rem,1.5rem+1.5vw,2.5rem)] font-black leading-tight tracking-tight text-white">{post.title}</h1>
          <p className="mt-4 text-lg leading-8 text-slate-400">{post.description}</p>
        </div>
        <div className="mt-12 max-w-[65ch] space-y-10 text-base leading-8 text-slate-200">
          {post.sections.map((section, i) => (
            <section key={i} className="space-y-5">
              {section.heading && <h2 className="text-xl font-bold leading-snug text-white">{section.heading}</h2>}
              {section.paragraphs.map((p, j) => <p key={j}>{p}</p>)}
            </section>
          ))}
        </div>
        {/* Khách bấm sẽ được AppShell đưa sang trang đăng nhập; người đã đăng nhập vào thẳng màn học. */}
        <Link href="/flashcards" className="mt-14 inline-block rounded-full bg-blue-600 px-5 py-2.5 text-sm font-bold text-white transition-transform duration-100 hover:bg-blue-500 active:scale-[0.97]">
          Bắt đầu học
        </Link>
      </article>
    </AppShell>
  );
}
