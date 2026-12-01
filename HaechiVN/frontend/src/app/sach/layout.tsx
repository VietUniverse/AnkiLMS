import type { Metadata } from "next";
import { pageMeta } from "../../lib/seo";

export const metadata: Metadata = pageMeta("Sách và tài liệu học tiếng Hàn", "Thư viện sách học tiếng Hàn: giáo trình, sách từ vựng, đề thi TOPIK và tài liệu luyện thi.", "/sach");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
