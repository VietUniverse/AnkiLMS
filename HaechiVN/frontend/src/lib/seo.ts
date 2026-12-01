import type { Metadata } from "next";

// Các page public đều "use client" nên không export metadata được; đặt metadata ở
// layout cùng thư mục để mỗi route có title/description/canonical riêng.
export const pageMeta = (title: string, description: string, path: string): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { type: "website", locale: "vi_VN", siteName: "HaechiVN", title, description, url: path },
  twitter: { card: "summary", title, description },
});
