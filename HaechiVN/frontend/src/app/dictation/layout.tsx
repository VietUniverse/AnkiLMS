import type { Metadata } from "next";
import { pageMeta } from "../../lib/seo";

export const metadata: Metadata = pageMeta("Luyện chép chính tả tiếng Hàn", "Nghe và chép lại câu tiếng Hàn, chấm từng ký tự để sửa lỗi chính tả và cách viết cách.", "/dictation");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
