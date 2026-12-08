import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogShell } from "../../../components/BlogShell";
import { BlogToc, type TocItem } from "../../../components/BlogToc";
import { BlogShare } from "../../../components/BlogShare";
import { BLOG_POSTS, blogPostBySlug, formatBlogDate, plainText, type BlogPost } from "../../../data/blogPosts";
import "../../topik/topik-apple.css";
import { blogFont } from "../fonts";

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

// scrollMarginTop: bấm mục lục thì tiêu đề không bị navbar cố định che.
const H2 = { fontSize: 25, lineHeight: 1.3, scrollMarginTop: 96 } as const;

/** id neo cho tiêu đề: bỏ dấu tiếng Việt, chỉ giữ chữ số và gạch nối. */
const headingId = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Đoạn văn trong bài dùng **chữ** để in đậm keyword; còn lại là chữ thường (React tự escape). */
function richText(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i} className="font-bold text-[var(--ta-fg)]">{part}</strong> : part));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = blogPostBySlug((await params).slug);
  if (!post) notFound();
  const updated = post.updated && post.updated !== post.date ? post.updated : null;
  const toc: TocItem[] = [
    ...post.sections.filter((section) => section.heading).map((section) => ({ id: headingId(section.heading!), label: section.heading! })),
    ...(post.faq?.length ? [{ id: "cau-hoi-thuong-gap", label: "Câu hỏi thường gặp" }] : []),
    ...(post.sources?.length ? [{ id: "nguon-tham-khao", label: "Nguồn tham khảo" }] : []),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(post) }} />
      <BlogShell>
        <div className={`topik-apple blog-serif ${blogFont.variable}`}>
          <section className="ta-section">
            <article className="ta-container blog-article">
              {/* Màn rộng: cột đọc (~70 ký tự) + mục lục bên phải, cả cụm căn giữa; màn hẹp chỉ còn cột đọc. */}
              <div className="blog-layout">
              <div className="min-w-0">
                {/* Khung .topik-apple reset margin/cỡ chữ của h1/h2/p bằng CSS ngoài layer (thắng lớp Tailwind), nên khoảng cách đặt bằng flex gap ở div và cỡ chữ bằng style. */}
                <div className="flex flex-col gap-2">
                  <h1 className="tracking-tight text-[var(--ta-fg)]" style={{ fontSize: "clamp(1.875rem, 1.5rem + 1.4vw, 2.625rem)", lineHeight: 1.2, fontWeight: 400 }}>{post.title}</h1>
                  <p className="flex flex-wrap gap-x-4 text-[15px] tabular-nums text-[var(--ta-meta)]">
                    <span>{post.author}</span>
                    <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
                    {updated && <span>Cập nhật <time dateTime={updated}>{formatBlogDate(updated)}</time></span>}
                  </p>
                </div>
                <div className="mt-6 flex flex-col gap-8 text-[var(--ta-fg-2)]" style={{ fontSize: 21, lineHeight: 1.7 }}>
                  {post.sections.map((section, i) => (
                    <section key={i} className="flex flex-col gap-4">
                      {section.heading && <h2 id={headingId(section.heading)} className="font-extrabold text-[var(--ta-fg)]" style={H2}>{section.heading}</h2>}
                      {section.paragraphs.map((p, j) => <p key={j}>{richText(p)}</p>)}
                      {section.table ? (
                        <div className="overflow-x-auto rounded-xl border border-[var(--ta-border)]">
                          <table className="w-full border-collapse text-left tabular-nums" style={{ fontSize: 18, lineHeight: 1.5 }}>
                            <thead className="bg-[var(--ta-surface)] text-[var(--ta-fg)]">
                              <tr>{section.table.head.map((h) => <th key={h} scope="col" className="px-4 py-2.5 font-bold">{h}</th>)}</tr>
                            </thead>
                            <tbody>
                              {section.table.rows.map((row, r) => (
                                <tr key={r} className="border-t border-[var(--ta-border)]">
                                  {row.map((cell, c) => <td key={c} className="px-4 py-2">{richText(cell)}</td>)}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : null}
                      {section.items?.length ? (
                        <ul className="flex flex-col gap-2" style={{ listStyle: "disc", paddingLeft: 22 }}>
                          {section.items.map((item, j) => <li key={j}>{richText(item)}</li>)}
                        </ul>
                      ) : null}
                    </section>
                  ))}
                  {post.faq?.length ? (
                    <section className="flex flex-col gap-5">
                      <h2 id="cau-hoi-thuong-gap" className="font-extrabold text-[var(--ta-fg)]" style={H2}>Câu hỏi thường gặp</h2>
                      {post.faq.map((f) => (
                        <div key={f.q} className="flex flex-col gap-1">
                          <h3 className="font-bold text-[var(--ta-fg)]" style={{ fontSize: 21, lineHeight: 1.45 }}>{f.q}</h3>
                          <p>{richText(f.a)}</p>
                        </div>
                      ))}
                    </section>
                  ) : null}
                  {post.sources?.length ? (
                    <section className="flex flex-col gap-3">
                      <h2 id="nguon-tham-khao" className="font-extrabold text-[var(--ta-fg)]" style={H2}>Nguồn tham khảo</h2>
                      <ol className="flex flex-col gap-1.5 text-[var(--ta-muted)]" style={{ fontSize: 17, lineHeight: 1.6, listStyle: "decimal", paddingLeft: 20 }}>
                        {post.sources.map((s) => (
                          <li key={s.url}><a href={s.url} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-[var(--ta-accent)]">{s.title}</a></li>
                        ))}
                      </ol>
                    </section>
                  ) : null}
                </div>
                {/* Khách bấm sẽ được AppShell đưa sang trang đăng nhập; người đã đăng nhập vào thẳng màn học. */}
                <div className="mt-10">
                  <Link href={post.cta?.href ?? "/flashcards"} className="ta-btn ta-btn-primary">{post.cta?.label ?? "Bắt đầu học"}</Link>
                </div>
                <BlogShare url={`${SITE}/blog/${post.slug}`} />
              </div>
              {/* div, không dùng aside: globals.css tô nền trắng + màu link cho mọi aside (luật của sidebar app). */}
              <div className="blog-toc">
                <BlogToc items={toc} />
              </div>
              </div>
            </article>
          </section>
        </div>
      </BlogShell>
    </>
  );
}
