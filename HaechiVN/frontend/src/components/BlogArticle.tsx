import React from "react";
import Link from "next/link";
import { BlogShell } from "./BlogShell";
import { BlogToc, type TocItem } from "./BlogToc";
import { BlogShare } from "./BlogShare";
import { LocaleSync } from "./LocaleSync";
import { BlogReadTracker } from "./BlogReadTracker";
import { formatBlogDate, plainText, type BlogFaq, type BlogSection, type BlogSource } from "../data/blogPosts";
import "../app/topik/topik-apple.css";
import { blogFont } from "../app/blog/fonts";

export type BlogLang = "vi" | "en";

export interface BlogArticleView {
  slug: string;
  title: string;
  date: string;
  updated?: string;
  author: string;
  sections: BlogSection[];
  faq?: BlogFaq[];
  sources?: BlogSource[];
  files?: { label: string; href: string }[];
  cta?: { href: string; label: string };
  related?: { href: string; title: string }[];
}

// Chữ giao diện của trang bài viết; nội dung bài nằm trong data.
const UI = {
  vi: {
    updated: "Cập nhật",
    faq: "Câu hỏi thường gặp",
    sources: "Nguồn tham khảo",
    related: "Bài liên quan",
    cta: "Bắt đầu học",
    toc: "Mục lục",
    otherLang: "English",
    otherLangLabel: "Đọc bản tiếng Anh",
    lang: "vi",
  },
  en: {
    updated: "Updated",
    faq: "Frequently asked questions",
    sources: "Sources",
    related: "Related articles",
    cta: "Start learning",
    toc: "Contents",
    otherLang: "Tiếng Việt",
    otherLangLabel: "Read the Vietnamese version",
    lang: "en",
  },
} as const;

const SITE = "https://haechivn.com";
const LOGO = `${SITE}/brand/haechivn-mark.png`;

/** JSON-LD BlogPosting + BreadcrumbList (+ FAQPage), theo ngôn ngữ của trang. */
export function articleStructuredData(view: BlogArticleView, lang: BlogLang) {
  const url = `${SITE}${lang === "en" ? "/en" : ""}/blog/${view.slug}`;
  const graph: object[] = [
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: view.title,
      inLanguage: lang,
      datePublished: view.date,
      dateModified: view.updated ?? view.date,
      author: { "@type": "Organization", name: view.author, url: SITE },
      publisher: { "@type": "Organization", name: "HaechiVN", url: SITE, logo: LOGO },
      image: LOGO,
      mainEntityOfPage: url,
      citation: view.sources?.map((s) => s.url),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: lang === "en" ? "Home" : "Trang chủ", item: SITE },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}${lang === "en" ? "/en" : ""}/blog` },
        { "@type": "ListItem", position: 3, name: view.title, item: url },
      ],
    },
  ];
  if (view.faq?.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: view.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plainText(f.a) } })),
    });
  }
  // Escape "<" để chuỗi trong bài không đóng được thẻ <script> (theo hướng dẫn JSON-LD của Next).
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

// scrollMarginTop: bấm mục lục thì tiêu đề không bị navbar cố định che.
const H2 = { fontSize: 25, lineHeight: 1.3, scrollMarginTop: 96 } as const;

/** id neo cho tiêu đề: bỏ dấu tiếng Việt, chỉ giữ chữ số và gạch nối. */
export const headingId = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Đoạn văn trong bài dùng **chữ** để in đậm keyword; còn lại là chữ thường (React tự escape). */
function boldText(text: string, keyBase: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={`${keyBase}-${i}`} className="font-bold text-[var(--ta-fg)]">{part}</strong> : part));
}

/** Thêm [chữ](/đường-dẫn) cho liên kết nội bộ; chỉ nhận đường dẫn bắt đầu bằng "/" để không chèn link ngoài vào bài. */
function richText(text: string) {
  const parts = text.split(/\[([^\]]+)\]\((\/[^)\s]*)\)/g);
  const out: React.ReactNode[] = [];
  for (let i = 0; i < parts.length; i += 3) {
    out.push(...boldText(parts[i], `t${i}`));
    if (i + 2 < parts.length) {
      out.push(<Link key={`l${i}`} href={parts[i + 2]} className="font-semibold text-sky-700 underline underline-offset-2 hover:text-sky-900 dark:text-sky-300 dark:hover:text-sky-200">{boldText(parts[i + 1], `l${i}`)}</Link>);
    }
  }
  return out;
}

/** Trang bài viết dùng chung cho bản tiếng Việt (/blog/<slug>) và tiếng Anh (/en/blog/<slug>). */
export function BlogArticle({ view, lang }: { view: BlogArticleView; lang: BlogLang }) {
  const t = UI[lang];
  const updated = view.updated && view.updated !== view.date ? view.updated : null;
  const toc: TocItem[] = [
    ...view.sections.filter((section) => section.heading).map((section) => ({ id: headingId(section.heading!), label: section.heading! })),
    ...(view.faq?.length ? [{ id: "cau-hoi-thuong-gap", label: t.faq }] : []),
    ...(view.sources?.length ? [{ id: "nguon-tham-khao", label: t.sources }] : []),
  ];
  const otherHref = lang === "en" ? `/blog/${view.slug}` : `/en/blog/${view.slug}`;

  return (
    <>
      <LocaleSync locale={lang} />
      <BlogReadTracker slug={view.slug} lang={lang} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: articleStructuredData(view, lang) }} />
      <BlogShell>
        <div className={`topik-apple blog-serif ${blogFont.variable}`} lang={t.lang}>
          <section className="ta-section">
            <article className="ta-container blog-article">
              {/* Màn rộng: cột đọc (~70 ký tự) + mục lục bên phải, cả cụm căn giữa; màn hẹp chỉ còn cột đọc. */}
              <div className="blog-layout">
              <div className="min-w-0">
                {/* Khung .topik-apple reset margin/cỡ chữ của h1/h2/p bằng CSS ngoài layer (thắng lớp Tailwind), nên khoảng cách đặt bằng flex gap ở div và cỡ chữ bằng style. */}
                <div className="flex flex-col gap-2">
                  <h1 className="tracking-tight text-[var(--ta-fg)]" style={{ fontSize: "clamp(1.875rem, 1.5rem + 1.4vw, 2.625rem)", lineHeight: 1.2, fontWeight: 400 }}>{view.title}</h1>
                  <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[15px] tabular-nums text-[var(--ta-meta)]">
                    <span>{view.author}</span>
                    <time dateTime={view.date}>{formatBlogDate(view.date)}</time>
                    {updated && <span>{t.updated} <time dateTime={updated}>{formatBlogDate(updated)}</time></span>}
                    <Link href={otherHref} hrefLang={lang === "en" ? "vi" : "en"} className="underline underline-offset-2" style={{ color: "var(--ta-accent)" }} aria-label={t.otherLangLabel}>
                      {t.otherLang}
                    </Link>
                  </p>
                </div>
                <div className="mt-6 flex flex-col gap-8 text-[var(--ta-fg-2)]" style={{ fontSize: 21, lineHeight: 1.7 }}>
                  {view.sections.map((section, i) => (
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
                  {view.faq?.length ? (
                    <section className="flex flex-col gap-5">
                      <h2 id="cau-hoi-thuong-gap" className="font-extrabold text-[var(--ta-fg)]" style={H2}>{t.faq}</h2>
                      {view.faq.map((f) => (
                        <div key={f.q} className="flex flex-col gap-1">
                          <h3 className="font-bold text-[var(--ta-fg)]" style={{ fontSize: 21, lineHeight: 1.45 }}>{f.q}</h3>
                          <p>{richText(f.a)}</p>
                        </div>
                      ))}
                    </section>
                  ) : null}
                  {view.files?.length ? (
                    <section className="flex flex-col gap-3">
                      <h2 id="tai-ve" className="font-extrabold text-[var(--ta-fg)]" style={H2}>{lang === "en" ? "Downloads" : "Tải về"}</h2>
                      <ul className="flex flex-col gap-2" style={{ fontSize: 17, lineHeight: 1.6 }}>
                        {view.files.map((f) => (
                          <li key={f.href}><a href={f.href} download className="font-bold underline underline-offset-2 hover:text-[var(--ta-accent)]">{f.label}</a></li>
                        ))}
                      </ul>
                    </section>
                  ) : null}
                  {view.sources?.length ? (
                    <section className="flex flex-col gap-3">
                      <h2 id="nguon-tham-khao" className="font-extrabold text-[var(--ta-fg)]" style={H2}>{t.sources}</h2>
                      <ol className="flex flex-col gap-1.5 text-[var(--ta-muted)]" style={{ fontSize: 17, lineHeight: 1.6, listStyle: "decimal", paddingLeft: 20 }}>
                        {view.sources.map((s) => (
                          <li key={s.url}><a href={s.url} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-[var(--ta-accent)]">{s.title}</a></li>
                        ))}
                      </ol>
                    </section>
                  ) : null}
                </div>
                {/* Khách bấm sẽ được AppShell đưa sang trang đăng nhập; người đã đăng nhập vào thẳng màn học. */}
                <div className="mt-10">
                  <Link href={view.cta?.href ?? "/flashcards"} className="ta-btn ta-btn-primary">{view.cta?.label ?? t.cta}</Link>
                </div>
                <BlogShare url={`${SITE}${lang === "en" ? "/en" : ""}/blog/${view.slug}`} lang={lang} />
                {view.related?.length ? (
                  <nav aria-labelledby="bai-lien-quan" className="mt-12 flex flex-col gap-3">
                    <h2 id="bai-lien-quan" className="font-extrabold text-[var(--ta-fg)]" style={H2}>{t.related}</h2>
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {view.related.map((r) => (
                        <li key={r.href}>
                          <Link href={r.href} className="block h-full rounded-xl border border-[var(--ta-border)] px-4 py-3 font-semibold leading-snug text-[var(--ta-fg)] transition-colors hover:border-[var(--ta-accent)] hover:text-[var(--ta-accent)]">
                            {r.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>
                ) : null}
              </div>
              {/* div, không dùng aside: globals.css tô nền trắng + màu link cho mọi aside (luật của sidebar app). */}
              <div className="blog-toc">
                <BlogToc items={toc} label={t.toc} />
              </div>
              </div>
            </article>
          </section>
        </div>
      </BlogShell>
    </>
  );
}
