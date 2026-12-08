"use client";

import React from "react";

export interface TocItem {
  id: string;
  label: string;
}

/** Mục lục bài blog: cột phải, dính khi cuộn, đánh dấu mục đang đọc. Chỉ hiện trên màn rộng (cột đọc giữ nguyên ở giữa). */
export function BlogToc({ items, label = "Mục lục" }: { items: TocItem[]; label?: string }) {
  const [active, setActive] = React.useState(items[0]?.id ?? "");
  const navRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    // Mục đang đọc = tiêu đề cuối cùng đã lên tới 1/3 trên màn hình. Nghe scroll ở pha capture vì trong khung app
    // vùng cuộn là một div chứ không phải window (IntersectionObserver không báo đúng trong khung đó).
    // Bài chỉ có vài tiêu đề, đọc vị trí thẳng trong sự kiện scroll là đủ nhẹ (setActive trùng giá trị không vẽ lại).
    const update = () => {
      // Tìm tiêu đề trong đúng bài chứa mục lục này: trang có thể còn bản ẩn của cây cũ (khách → đã đăng nhập)
      // trùng id, nên không dùng document.getElementById.
      const article = navRef.current?.closest("article");
      if (!article) return;
      const line = window.innerHeight / 3;
      let current = items[0]?.id ?? "";
      for (const item of items) {
        const heading = article.querySelector<HTMLElement>(`[id="${item.id}"]`);
        if (heading && heading.getBoundingClientRect().top <= line) current = item.id;
      }
      // Cuộn hết bài mà tiêu đề cuối không lên tới 1/3 màn hình (phần cuối ngắn) thì vẫn đánh dấu mục cuối.
      if (items.length && article.getBoundingClientRect().bottom <= window.innerHeight + 2) current = items[items.length - 1].id;
      setActive(current);
    };
    document.addEventListener("scroll", update, { capture: true, passive: true });
    update();
    return () => document.removeEventListener("scroll", update, { capture: true });
  }, [items]);

  if (items.length < 2) return null;

  return (
    <nav ref={navRef} aria-label={label} className="sticky top-24 flex flex-col gap-2 text-[14px] leading-snug">
      <p className="font-bold text-[var(--ta-fg)]">{label}</p>
      <ul className="flex flex-col border-l border-[var(--ta-border)]">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              onClick={(event) => {
                // Cuộn tới tiêu đề trong đúng bài (tránh bản ẩn trùng id); giữ #id trên URL để chia sẻ link.
                const heading = navRef.current?.closest("article")?.querySelector<HTMLElement>(`[id="${item.id}"]`);
                if (!heading) return;
                event.preventDefault();
                heading.scrollIntoView({ behavior: "smooth", block: "start" });
                history.replaceState(null, "", `#${item.id}`);
              }}
              // Màu chữ đặt bằng style: reset `.topik-apple :where(a){color:inherit}` ngoài layer thắng lớp text-[…] của Tailwind.
              style={{ color: active === item.id ? "var(--ta-fg)" : "var(--ta-muted)" }}
              className={`-ml-px block border-l py-1.5 pl-3 transition-colors duration-150 hover:text-[var(--ta-fg)]! ${active === item.id ? "border-[var(--ta-fg)]" : "border-transparent"}`}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
