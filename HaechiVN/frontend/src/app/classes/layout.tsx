import type { Metadata } from "next";
import { pageMeta } from "../../lib/seo";

export const metadata: Metadata = pageMeta("Lớp học tiếng Hàn", "Vào lớp bằng mã lớp, xem bài giảng và bài tập được giao, hỏi đáp với giáo viên và bạn học trong lớp.", "/classes");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
