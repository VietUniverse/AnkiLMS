import type { Metadata } from "next";
import { pageMeta } from "../../lib/seo";

export const metadata: Metadata = pageMeta("Học bảng chữ cái Hangul", "Học 40 chữ Hangul, cách ghép phụ âm với nguyên âm và luyện đọc những từ đầu tiên.", "/hangul");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
