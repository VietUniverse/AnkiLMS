import type { Metadata } from "next";

export const metadata: Metadata = { title: "Bắt đầu với HaechiVN", robots: { index: false, follow: false } };

export default function WelcomeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
