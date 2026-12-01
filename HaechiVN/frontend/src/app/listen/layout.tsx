import type { Metadata } from "next";
import { pageMeta } from "../../lib/seo";

export const metadata: Metadata = pageMeta("Luyện nghe tiếng Hàn theo cấp độ", "Luyện nghe tiếng Hàn với audio và câu hỏi theo trình độ, kèm script để đối chiếu khi chưa nghe ra.", "/listen");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
