"use client";

import { useEffect, useRef } from "react";

/**
 * Bắn một event GA4 khi người đọc thực sự đọc bài, thay vì chỉ mở trang.
 * GA4 đã tự đếm pageview, nhưng pageview không phân biệt được người đọc với người
 * bấm link rồi thoát ngay. Event chỉ gửi một lần: khi cuộn quá nửa bài hoặc ở lại 25 giây.
 */
export function BlogReadTracker({ slug, lang }: { slug: string; lang: "vi" | "en" }) {
  const sent = useRef(false);

  useEffect(() => {
    const fire = (percent: number) => {
      if (sent.current) return;
      const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
      if (typeof gtag !== "function") return;
      sent.current = true;
      gtag("event", "blog_read", { slug, lang, percent_read: percent });
    };

    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      if (total > 0 && window.scrollY / total >= 0.5) fire(50);
    };
    const timer = window.setTimeout(() => fire(0), 25000);

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, [slug, lang]);

  return null;
}
