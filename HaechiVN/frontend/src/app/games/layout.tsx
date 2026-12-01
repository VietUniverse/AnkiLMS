import type { Metadata } from "next";
import { pageMeta } from "../../lib/seo";

export const metadata: Metadata = pageMeta("Game học từ vựng tiếng Hàn", "Học từ vựng qua game: trắc nghiệm, ghép cặp và bắn từ, dùng đúng bộ thẻ bạn đang học.", "/games");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
