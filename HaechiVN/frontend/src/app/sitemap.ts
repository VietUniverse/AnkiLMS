import type { MetadataRoute } from "next";
import { CURATED_DECKS } from "../data/curatedDecks";
import { BLOG_POSTS } from "../data/blogPosts";
import { BLOG_POSTS_EN } from "../data/blogPostsEn";
import { BETA_ROUTES } from "../lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = "https://haechivn.com";
  // Chỉ liệt kê trang khách mở được; trang bắt đăng nhập (kể cả /topik/archive) và bộ thẻ khoá học (dữ liệu riêng) không cho máy tìm kiếm.
  const pages = ["", "/classes", "/placement-test", "/dictionary", "/explore", "/lessons", "/topik", "/listen", "/shadowing", "/dictation", "/hangul", "/games", "/pricing", "/sach", "/blog"]
    .filter((route) => !BETA_ROUTES.includes(route));
  const deckIds = CURATED_DECKS.map((deck) => deck.id);
  // Bài có bản dịch tiếng Anh thì khai alternates để Google biết hai bản là một nội dung, hai ngôn ngữ.
  const blog: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${origin}/blog/${post.slug}`,
    lastModified: post.updated ?? post.date,
    changeFrequency: "monthly",
    priority: 0.7,
    ...(BLOG_POSTS_EN[post.slug]
      ? { alternates: { languages: { vi: `${origin}/blog/${post.slug}`, en: `${origin}/en/blog/${post.slug}` } } }
      : {}),
  }));
  const blogEn: MetadataRoute.Sitemap = BLOG_POSTS.filter((post) => BLOG_POSTS_EN[post.slug]).flatMap((post) => [
    {
      url: `${origin}/en/blog/${post.slug}`,
      lastModified: post.updated ?? post.date,
      changeFrequency: "monthly" as const,
      priority: 0.6,
      alternates: { languages: { vi: `${origin}/blog/${post.slug}`, en: `${origin}/en/blog/${post.slug}` } },
    },
  ]);
  const rest: MetadataRoute.Sitemap = [...pages, ...deckIds.map((id) => `/explore/${id}`)].map((route) => ({
    url: `${origin}${route}`,
    changeFrequency: route ? "monthly" : "weekly",
    priority: route ? (route.startsWith("/explore/") ? 0.5 : 0.8) : 1,
  }));
  const enList: MetadataRoute.Sitemap = BLOG_POSTS.some((post) => BLOG_POSTS_EN[post.slug])
    ? [{ url: `${origin}/en/blog`, changeFrequency: "weekly", priority: 0.7, alternates: { languages: { vi: `${origin}/blog`, en: `${origin}/en/blog` } } }]
    : [];
  return [...rest, ...blog, ...blogEn, ...enList];
}
