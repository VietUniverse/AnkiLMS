import type { Metadata } from "next";
import { pageMeta } from "../../lib/seo";

export const metadata: Metadata = pageMeta("Từ vựng tiếng Hàn theo chủ đề", "Từ vựng TOPIK và từ vựng theo chủ đề có nghĩa tiếng Việt, âm Hán và từ loại, ôn tập bằng flashcard lặp lại ngắt quãng.", "/vocabulary");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
