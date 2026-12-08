import type { Metadata } from "next";
import { pageMeta } from "../../lib/seo";

export const metadata: Metadata = pageMeta("Đăng nhập", "Đăng nhập bằng Google hoặc email để học tiếng Hàn bằng flashcard SRS, dictation và shadowing trên HaechiVN.", "/login");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
