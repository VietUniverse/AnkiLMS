import type { Metadata } from "next";
import { pageMeta } from "../../lib/seo";

export const metadata: Metadata = pageMeta("Luyện thi TOPIK I & II miễn phí", "Đề thi TOPIK thật, luyện nghe – đọc – viết, chấm điểm và giải thích đáp án từng câu. Ôn thi TOPIK hiệu quả trên HaechiVN.", "/topik");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
