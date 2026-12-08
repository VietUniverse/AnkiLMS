import type { Metadata } from "next";

// Trang thẻ là dữ liệu học riêng của từng tài khoản: chặn Google index nhưng vẫn cho đi theo link.
export const metadata: Metadata = {
  title: "Thẻ của bạn",
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
