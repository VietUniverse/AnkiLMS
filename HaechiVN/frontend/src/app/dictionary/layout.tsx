import type { Metadata } from "next";
import { pageMeta } from "../../lib/seo";

export const metadata: Metadata = pageMeta("Từ điển Hàn – Việt online", "Tra từ điển Hàn – Việt: nghĩa, âm Hán, từ loại, ví dụ và cách dùng, kèm phát âm. Tra nhanh, miễn phí.", "/dictionary");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
