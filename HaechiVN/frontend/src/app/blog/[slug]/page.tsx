import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AppShell } from "../../../components/AppShell";
import { BLOG_POSTS, blogPostBySlug, formatBlogDate } from "../../../data/blogPosts";
import { pageMeta } from "../../../lib/seo";
import "../../topik/topik-apple.css";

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
      <div className="topik-apple">
        <section className="ta-section">
          <article className="ta-container">
            {/* Một cột đọc căn giữa khối, mọi đoạn cùng bề rộng (~70 ký tự). */}
            <div className="mx-auto max-w-[42rem]">
              <Link href="/blog" className="ta-link ta-back"><ArrowLeft aria-hidden="true" /> Blog</Link>
              {/* Khung .topik-apple reset margin/cỡ chữ của h1/h2/p bằng CSS ngoài layer (thắng lớp Tailwind), nên khoảng cách đặt bằng flex gap ở div và cỡ chữ bằng style. */}
              <div className="mt-6 flex flex-col gap-2">
                <time dateTime={post.date} className="text-xs tabular-nums text-[var(--ta-meta)]">{formatBlogDate(post.date)}</time>
                <h1 className="font-extrabold tracking-tight text-[var(--ta-fg)]" style={{ fontSize: "clamp(1.375rem, 1.2rem + 0.8vw, 1.75rem)", lineHeight: 1.25 }}>{post.title}</h1>
                <p className="text-[var(--ta-muted)]" style={{ fontSize: 17, lineHeight: 1.65 }}>{post.description}</p>
              </div>
              <div className="mt-8 flex flex-col gap-8 text-[var(--ta-fg-2)]" style={{ fontSize: 16, lineHeight: 1.8 }}>
                {post.sections.map((section, i) => (
                  <section key={i} className="flex flex-col gap-4">
                    {section.heading && <h2 className="font-extrabold text-[var(--ta-fg)]" style={{ fontSize: 18, lineHeight: 1.35 }}>{section.heading}</h2>}
                    {section.paragraphs.map((p, j) => <p key={j}>{p}</p>)}
                  </section>
                ))}
              </div>
              {/* Khách bấm sẽ được AppShell đưa sang trang đăng nhập; người đã đăng nhập vào thẳng màn học. */}
              <div className="mt-10">
                <Link href="/flashcards" className="ta-btn ta-btn-primary">Bắt đầu học</Link>
              </div>
            </div>
          </article>
        </section>
      </div>
    </AppShell>
  );
}
