import type { Metadata } from "next";
import { pageMeta } from "../../lib/seo";

export const metadata: Metadata = pageMeta("Khám phá bộ thẻ tiếng Hàn", "Khám phá bộ thẻ từ vựng tiếng Hàn theo cấp độ TOPIK, giáo trình và chủ đề, học bằng flashcard SRS miễn phí.", "/explore");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
