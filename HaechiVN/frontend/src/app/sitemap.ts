import type { MetadataRoute } from "next";
import { CURATED_DECKS } from "../data/curatedDecks";
import { BLOG_POSTS } from "../data/blogPosts";
import { BETA_ROUTES } from "../lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = "https://haechivn.com";
  // Chỉ liệt kê trang khách mở được; trang bắt đăng nhập (kể cả /topik/archive) và bộ thẻ khoá học (dữ liệu riêng) không cho máy tìm kiếm.
  const pages = ["", "/classes", "/placement-test", "/dictionary", "/explore", "/lessons", "/topik", "/vocabulary", "/listen", "/shadowing", "/dictation", "/hangul", "/games", "/pricing", "/sach", "/blog"]
    .filter((route) => !BETA_ROUTES.includes(route));
  const deckIds = CURATED_DECKS.map((deck) => deck.id);
  const blog: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${origin}/blog/${post.slug}`,
    lastModified: post.updated ?? post.date,
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  const rest: MetadataRoute.Sitemap = [...pages, ...deckIds.map((id) => `/explore/${id}`)].map((route) => ({
    url: `${origin}${route}`,
    changeFrequency: route ? "monthly" : "weekly",
    priority: route ? (route.startsWith("/explore/") ? 0.5 : 0.8) : 1,
  }));
  return [...rest, ...blog];
}
