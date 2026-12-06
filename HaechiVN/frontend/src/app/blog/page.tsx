import type { Metadata } from "next";
import Link from "next/link";
import { AppShell } from "../../components/AppShell";
import { BLOG_POSTS, formatBlogDate } from "../../data/blogPosts";
import { pageMeta } from "../../lib/seo";

export const metadata: Metadata = pageMeta("Blog học tiếng Hàn", "Mẹo học từ vựng tiếng Hàn, cách ôn bằng lặp lại ngắt quãng và tin mới từ HaechiVN.", "/blog");

export default function BlogPage() {
  return (
    <AppShell>
      <div className="mx-auto w-full max-w-2xl px-4 py-10 sm:py-16">
        <h1 className="text-3xl font-black tracking-tight text-white">Blog</h1>
        {/* Phân bài bằng khoảng trắng, không viền/nền: hover chỉ đổi màu tiêu đề (lớp bg-slate-* bị theme sáng ép nền cố định). */}
        <ul className="mt-10 space-y-10">
          {BLOG_POSTS.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="group block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500">
                <time dateTime={post.date} className="text-xs font-medium tabular-nums text-slate-500">{formatBlogDate(post.date)}</time>
                <h2 className="mt-1.5 text-xl font-bold leading-snug text-white transition-colors group-hover:text-blue-400">{post.title}</h2>
                <p className="mt-2 max-w-[60ch] text-[15px] leading-7 text-slate-400">{post.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </AppShell>
  );
}
