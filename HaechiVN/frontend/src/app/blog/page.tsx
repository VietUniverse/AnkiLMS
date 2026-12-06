import type { Metadata } from "next";
import Link from "next/link";
import { AppShell } from "../../components/AppShell";
import { BLOG_POSTS, formatBlogDate } from "../../data/blogPosts";
import { pageMeta } from "../../lib/seo";

export const metadata: Metadata = pageMeta("Blog học tiếng Hàn", "Mẹo học từ vựng tiếng Hàn, cách ôn bằng lặp lại ngắt quãng và tin mới từ HaechiVN.", "/blog");

export default function BlogPage() {
  return (
    <AppShell>
      <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:py-12">
        <h1 className="text-3xl font-black text-white">Blog</h1>
        <p className="mt-2 text-sm text-slate-400">Mẹo học từ vựng tiếng Hàn và tin mới từ HaechiVN.</p>
        <ul className="mt-8 divide-y divide-slate-800 border-y border-slate-800">
          {BLOG_POSTS.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="block py-5 transition-colors hover:bg-slate-900/60 sm:px-3">
                <time dateTime={post.date} className="text-xs text-slate-500">{formatBlogDate(post.date)}</time>
                <h2 className="mt-1 text-lg font-bold text-white">{post.title}</h2>
                <p className="mt-1 text-sm leading-6 text-slate-400">{post.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </AppShell>
  );
}
