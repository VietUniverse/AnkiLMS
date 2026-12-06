import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { BlogShell } from "../../../components/BlogShell";
import { BLOG_POSTS, blogPostBySlug, formatBlogDate, plainText, type BlogPost } from "../../../data/blogPosts";
import "../../topik/topik-apple.css";

const SITE = "https://haechivn.com";
const LOGO = `${SITE}/brand/haechivn-mark.png`;

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = blogPostBySlug((await params).slug);
  if (!post) return {};
  const path = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: path },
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

/** JSON-LD: BlogPosting + BreadcrumbList (+ FAQPage cho phần FAQ hiển thị trên trang). */
function structuredData(post: BlogPost) {
  const url = `${SITE}/blog/${post.slug}`;
  const graph: object[] = [
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: post.title,
      description: post.description,
      inLanguage: "vi",
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      author: { "@type": "Organization", name: post.author, url: SITE },
      publisher: { "@type": "Organization", name: "HaechiVN", url: SITE, logo: LOGO },
      image: LOGO,
      mainEntityOfPage: url,
      citation: post.sources?.map((s) => s.url),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Trang chủ", item: SITE },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];
  if (post.faq?.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: post.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plainText(f.a) } })),
    });
  }
  // Escape "<" để chuỗi trong bài không đóng được thẻ <script> (theo hướng dẫn JSON-LD của Next).
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

const H2 = { fontSize: 18, lineHeight: 1.35 } as const;

/** Đoạn văn trong bài dùng **chữ** để in đậm keyword; còn lại là chữ thường (React tự escape). */
function richText(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i} className="font-bold text-[var(--ta-fg)]">{part}</strong> : part));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = blogPostBySlug((await params).slug);
  if (!post) notFound();
  const updated = post.updated && post.updated !== post.date ? post.updated : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(post) }} />
      <BlogShell>
        <div className="topik-apple">
          <section className="ta-section">
            <article className="ta-container">
              {/* Một cột đọc căn giữa khối, mọi đoạn cùng bề rộng (~70 ký tự). */}
              <div className="mx-auto max-w-[42rem]">
                <Link href="/blog" className="ta-link ta-back"><ArrowLeft aria-hidden="true" /> Blog</Link>
                {/* Khung .topik-apple reset margin/cỡ chữ của h1/h2/p bằng CSS ngoài layer (thắng lớp Tailwind), nên khoảng cách đặt bằng flex gap ở div và cỡ chữ bằng style. */}
                <div className="mt-6 flex flex-col gap-2">
                  <p className="text-xs tabular-nums text-[var(--ta-meta)]">
                    {post.author} · <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
                    {updated && <> · Cập nhật <time dateTime={updated}>{formatBlogDate(updated)}</time></>}
                  </p>
                  <h1 className="font-extrabold tracking-tight text-[var(--ta-fg)]" style={{ fontSize: "clamp(1.375rem, 1.2rem + 0.8vw, 1.75rem)", lineHeight: 1.25 }}>{post.title}</h1>
                </div>
                <div className="mt-6 flex flex-col gap-8 text-[var(--ta-fg-2)]" style={{ fontSize: 16, lineHeight: 1.8 }}>
                  {post.sections.map((section, i) => (
                    <section key={i} className="flex flex-col gap-4">
                      {section.heading && <h2 className="font-extrabold text-[var(--ta-fg)]" style={H2}>{section.heading}</h2>}
                      {section.paragraphs.map((p, j) => <p key={j}>{richText(p)}</p>)}
                    </section>
                  ))}
                  {post.faq?.length ? (
                    <section className="flex flex-col gap-5">
                      <h2 className="font-extrabold text-[var(--ta-fg)]" style={H2}>Câu hỏi thường gặp</h2>
                      {post.faq.map((f) => (
                        <div key={f.q} className="flex flex-col gap-1">
                          <h3 className="font-bold text-[var(--ta-fg)]" style={{ fontSize: 16, lineHeight: 1.5 }}>{f.q}</h3>
                          <p>{richText(f.a)}</p>
                        </div>
                      ))}
                    </section>
                  ) : null}
                  {post.sources?.length ? (
                    <section className="flex flex-col gap-3">
                      <h2 className="font-extrabold text-[var(--ta-fg)]" style={H2}>Nguồn tham khảo</h2>
                      <ol className="flex flex-col gap-1.5 text-[var(--ta-muted)]" style={{ fontSize: 14, lineHeight: 1.6, listStyle: "decimal", paddingLeft: 20 }}>
                        {post.sources.map((s) => (
                          <li key={s.url}><a href={s.url} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-[var(--ta-accent)]">{s.title}</a></li>
                        ))}
                      </ol>
                    </section>
                  ) : null}
                </div>
                {/* Khách bấm sẽ được AppShell đưa sang trang đăng nhập; người đã đăng nhập vào thẳng màn học. */}
                <div className="mt-10">
                  <Link href="/flashcards" className="ta-btn ta-btn-primary">Bắt đầu học</Link>
                </div>
              </div>
            </article>
          </section>
        </div>
      </BlogShell>
    </>
  );
}
