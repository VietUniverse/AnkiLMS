"use client";

import { useEffect } from "react";

// Màn mở app khi chạy như app cài trên máy (display-mode: standalone). Phần tử #launch-splash nằm sẵn trong HTML
// (layout.tsx) để hiện ngay từ khung hình đầu; ở đây chỉ chờ app sẵn sàng rồi cho mờ dần và gỡ đi.
const MIN_VISIBLE_MS = 900;

export default function LaunchSplash() {
  useEffect(() => {
    const el = document.getElementById("launch-splash");
    if (!el) return;
    try { sessionStorage.setItem("haechivn_launched", "1"); } catch { /* bỏ qua */ }
    const wait = Math.max(0, MIN_VISIBLE_MS - performance.now());
    const hide = window.setTimeout(() => el.classList.add("is-hiding"), wait);
    // Chỉ ẩn, không gỡ khỏi DOM: phần tử do React render trong layout.
    const remove = window.setTimeout(() => { el.style.display = "none"; }, wait + 600);
    return () => { window.clearTimeout(hide); window.clearTimeout(remove); };
  }, []);
  return null;
}
