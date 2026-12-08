"use client";

import React from "react";
import Link from "next/link";

export interface BlogListItem {
  slug: string;
  title: string;
  category: string;
}

/** Danh sách bài blog lọc theo danh mục. Mặc định "Tất cả" nên HTML tĩnh vẫn có link mọi bài cho Google. */
export function BlogCategoryList({
  posts,
  categories,
  basePath = "/blog",
  allLabel = "Tất cả",
}: {
  posts: BlogListItem[];
  categories: { id: string; label: string }[];
  basePath?: string;
  allLabel?: string;
}) {
  const [current, setCurrent] = React.useState("all");
  const tabs = [{ id: "all", label: allLabel }, ...categories];
  const shown = current === "all" ? posts : posts.filter((post) => post.category === current);

  return (
    <div className="flex flex-col gap-6">
      <div role="group" aria-label="Danh mục" className="flex flex-wrap gap-x-6 gap-y-2 border-b border-[var(--ta-border)]">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={current === tab.id}
            onClick={() => setCurrent(tab.id)}
            // Kiểu chữ, đường gạch đặt bằng style: khung .topik-apple reset cỡ chữ, viền, padding của button bằng CSS ngoài layer.
            style={{
              fontSize: 16,
              paddingBottom: 10,
              marginBottom: -1,
              borderBottom: `2px solid ${current === tab.id ? "var(--ta-fg)" : "transparent"}`,
              color: current === tab.id ? "var(--ta-fg)" : "var(--ta-muted)",
            }}
            className="transition-colors duration-150 hover:!text-[var(--ta-fg)]"
          >
            {tab.label}
          </button>
        ))}
      </div>
      {/* Chỉ tiêu đề, ngăn nhau bằng một đường kẻ. */}
      <ul className="flex flex-col">
        {shown.map((post) => (
          <li key={post.slug} className="border-t border-[var(--ta-border)] first:border-t-0">
            <Link href={`${basePath}/${post.slug}`} className="block py-4 text-[19px] font-normal leading-snug text-[var(--ta-fg)] transition-colors duration-150 hover:text-[var(--ta-accent)]">
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
