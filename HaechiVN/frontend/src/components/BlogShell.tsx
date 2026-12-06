"use client";

import React from "react";
import Link from "next/link";
import { AppShell } from "./AppShell";
import { LandingNav } from "./LandingPage";
import { useApp } from "../contexts/AppProvider";
import { ApiClient } from "../lib/apiClient";
import "./BlogShell.css";

const noopSubscribe = () => () => {};

/**
 * Khung trang blog: khách đọc trong giao diện giống landing (navbar trên, không sidebar);
 * người đã đăng nhập đọc trong khung app có sidebar như mọi trang khác.
 */
export function BlogShell({ children }: { children: React.ReactNode }) {
  const { currentUser, isAuthReady } = useApp();
  // HTML tĩnh (server snapshot = true) vẽ khung khách: đó là thứ Google và trợ lý AI đọc, và khách từ tìm kiếm không thấy nháy.
  const guessGuest = React.useSyncExternalStore(noopSubscribe, () => !ApiClient.getCurrentUser(), () => true);
  const guest = !currentUser && (isAuthReady || guessGuest);

  if (!guest) return <AppShell>{children}</AppShell>;

  return (
    <div className="blog-guest flex min-h-dvh flex-col">
      <LandingNav />
      <main className="flex-1 pt-20 sm:pt-24">{children}</main>
      <footer className="blog-guest-footer px-4 py-8 text-xs sm:px-6">
        <div className="mx-auto flex max-w-[42rem] flex-wrap items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} HaechiVN</p>
          <nav aria-label="Liên kết cuối trang" className="flex gap-5">
            <Link href="/" className="hover:underline">Trang chủ</Link>
            <Link href="/terms" className="hover:underline">Điều khoản</Link>
            <Link href="/privacy" className="hover:underline">Quyền riêng tư</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
