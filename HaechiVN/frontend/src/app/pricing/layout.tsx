import type { Metadata } from "next";
import { pageMeta } from "../../lib/seo";

export const metadata: Metadata = pageMeta("Bảng giá HaechiVN", "So sánh gói miễn phí và VIP: bộ thẻ, bài giảng, luyện thi TOPIK và các tính năng học nâng cao.", "/pricing");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
