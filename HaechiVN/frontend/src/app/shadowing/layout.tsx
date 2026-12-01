import type { Metadata } from "next";
import { pageMeta } from "../../lib/seo";

export const metadata: Metadata = pageMeta("Luyện shadowing tiếng Hàn theo video", "Luyện nói theo video: nghe từng câu rồi nhắc lại, có phụ đề Hàn – Việt và tốc độ điều chỉnh được.", "/shadowing");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
