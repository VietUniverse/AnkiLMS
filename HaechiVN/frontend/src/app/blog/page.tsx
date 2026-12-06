import type { Metadata } from "next";
import Link from "next/link";
import { AppShell } from "../../components/AppShell";
import { BLOG_POSTS, formatBlogDate } from "../../data/blogPosts";
import { pageMeta } from "../../lib/seo";
// Dùng chung khung với trang TOPIK (khối nền, tiêu đề nhỏ, ô nền phẳng) để các trang đồng nhất.
import "../topik/topik-apple.css";

export const metadata: Metadata = pageMeta("Blog học tiếng Hàn", "Mẹo học từ vựng tiếng Hàn, cách ôn bằng lặp lại ngắt quãng và tin mới từ HaechiVN.", "/blog");

export default function BlogPage() {
  return (
    <AppShell>
      <div className="topik-apple">
        <section className="ta-section">
          <div className="ta-container">
            {/* margin của h1/ul bị reset của khung (ngoài layer) ghi đè, nên giãn bằng gap. */}
            <div className="flex flex-col gap-4">
              <h1 className="ta-h2">Blog</h1>
              <ul className="grid gap-3 md:grid-cols-2">
                {BLOG_POSTS.map((post) => (
                  <li key={post.slug}>
                    <Link href={`/blog/${post.slug}`} className="flex h-full flex-col gap-1.5 rounded-2xl bg-[var(--ta-surface)] p-5 transition-colors duration-150 hover:bg-[var(--ta-border)]">
                      <time dateTime={post.date} className="text-xs tabular-nums text-[var(--ta-meta)]">{formatBlogDate(post.date)}</time>
                      <span className="text-[17px] font-extrabold leading-snug text-[var(--ta-fg)]">{post.title}</span>
                      <span className="text-[13px] leading-relaxed text-[var(--ta-muted)]">{post.description}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
