"use client";

import { useState } from "react";
import { Check, Link2, MessageCircle } from "lucide-react";

// lucide-react không có icon Facebook/Zalo: vẽ tay cho đúng nhận diện.
const ZaloIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
    <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="#0068FF" />
    <text x="12" y="17" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff" fontFamily="sans-serif">Z</text>
  </svg>
);
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden fill="currentColor">
    <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5h1.65V3.6c-.29-.04-1.28-.12-2.43-.12-2.4 0-4.05 1.47-4.05 4.16V9.9H7.5V13h2.72v8h3.28z" />
  </svg>
);

/** Ba nút chia sẻ bài blog: sao chép link, Facebook, Messenger. */
const LABELS = {
  vi: { heading: "Chia sẻ bài viết", copy: "Sao chép link", copied: "Đã sao chép", promptText: "Sao chép link bài viết:" },
  en: { heading: "Share this post", copy: "Copy link", copied: "Copied", promptText: "Copy this link:" },
} as const;

export function BlogShare({ url, lang = "vi" }: { url: string; lang?: "vi" | "en" }) {
  const t = LABELS[lang];
  const [copied, setCopied] = useState(false);

  const copy = async (): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Không có quyền clipboard (http, hoặc trang chưa được focus): dùng cách cũ qua textarea ẩn.
      const el = document.createElement("textarea");
      el.value = url;
      el.setAttribute("readonly", "");
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(el);
      if (!ok) {
        window.prompt(t.promptText, url);
        return false;
      }
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    return true;
  };

  const openWindow = (href: string) => window.open(href, "_blank", "noopener,noreferrer,width=680,height=600");

  const shareMessenger = async () => {
    // Desktop không có link share Messenger dùng được nếu không có app_id của Facebook:
    // điện thoại mở app qua scheme, máy tính thì copy link rồi mở Messenger để dán.
    if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
      window.location.href = `fb-messenger://share/?link=${encodeURIComponent(url)}`;
      return;
    }
    await copy();
    openWindow("https://www.messenger.com/");
  };

  const btn =
    "inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--ta-border)] px-3.5 py-2 text-[13px] font-semibold text-[var(--ta-muted)] transition-colors hover:border-[var(--ta-accent)] hover:text-[var(--ta-accent)]";

  return (
    <div className="mt-6 flex flex-wrap items-center gap-2">
      <span className="text-[13px] font-semibold text-[var(--ta-muted)]">{t.heading}</span>
      <button type="button" onClick={() => void copy()} className={btn} aria-label={t.copy}>
        {copied ? <Check className="h-4 w-4" aria-hidden /> : <Link2 className="h-4 w-4" aria-hidden />}
        {copied ? t.copied : t.copy}
      </button>
      <button type="button" onClick={shareMessenger} className={btn} aria-label={lang === "en" ? "Share via Messenger" : "Chia sẻ qua Messenger"}>
        <MessageCircle className="h-4 w-4" aria-hidden />
        Messenger
      </button>
      <button
        type="button"
        onClick={() => openWindow(`https://zalo.me/share?u=${encodeURIComponent(url)}`)}
        className={btn}
        aria-label={lang === "en" ? "Share via Zalo" : "Chia sẻ qua Zalo"}
      >
        <ZaloIcon />
        Zalo
      </button>
      <button
        type="button"
        onClick={() => openWindow(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`)}
        className={btn}
        aria-label={lang === "en" ? "Share on Facebook" : "Chia sẻ lên Facebook"}
      >
        <FacebookIcon />
        Facebook
      </button>
    </div>
  );
}
