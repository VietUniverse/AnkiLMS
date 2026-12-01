import type { Metadata } from "next";
import { pageMeta } from "../../lib/seo";

export const metadata: Metadata = pageMeta("Bài học tiếng Hàn theo giáo trình", "Học tiếng Hàn theo từng bài: từ vựng, ngữ pháp, mẫu câu và bài tập ngắn, bám giáo trình Tiếng Hàn Tổng Hợp. Học miễn phí.", "/lessons");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
