import type { Metadata } from "next";
import { BETA_FEATURE_KEYS, FEATURE_CATALOG } from "./featureFlags";

// Trang của tính năng beta: chưa xong nên không cho Google crawl, không vào sitemap.
// Tự cập nhật khi một key rời/thêm vào BETA_FEATURE_KEYS.
export const BETA_ROUTES: string[] = FEATURE_CATALOG
  .filter((feature) => feature.route && BETA_FEATURE_KEYS.includes(feature.key))
  .map((feature) => feature.route as string);

// Các page public đều "use client" nên không export metadata được; đặt metadata ở
// layout cùng thư mục để mỗi route có title/description/canonical riêng.
export const pageMeta = (title: string, description: string, path: string): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", locale: "vi_VN", siteName: "HaechiVN", title, description, url: path, images: [{ url: "/brand/haechivn-mark.png", alt: "HaechiVN" }] },
  twitter: { card: "summary", title, description },
});
