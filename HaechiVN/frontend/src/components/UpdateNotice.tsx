"use client";

import { useEffect, useState } from "react";

const CHECK_EVERY_MS = 5 * 60_000;

async function fetchVersion(): Promise<string | null> {
  try {
    const res = await fetch("/version.json", { cache: "no-store" });
    if (!res.ok) return null;
    const data = await res.json() as { version?: unknown };
    return typeof data.version === "string" ? data.version : null;
  } catch {
    return null;
  }
}

// Trang đang mở lâu (kể cả đang ở màn học) vẫn biết khi có bản deploy mới và nhắc tải lại.
export default function UpdateNotice() {
  const [outdated, setOutdated] = useState(false);
  useEffect(() => {
    let loaded: string | null = null;
    let stopped = false;
    const check = async () => {
      const current = await fetchVersion();
      if (stopped || !current) return;
      if (!loaded) loaded = current;
      else if (current !== loaded) setOutdated(true);
    };
    void check();
    const timer = setInterval(check, CHECK_EVERY_MS);
    const onVisible = () => { if (document.visibilityState === "visible") void check(); };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      stopped = true;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);
  if (!outdated) return null;
  return (
    <div role="alert" className="fixed inset-x-3 top-3 z-[1000] flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white sm:left-auto sm:right-4 sm:max-w-sm">
      <p className="flex-1 leading-snug">Web vừa có bản cập nhật. Tải lại trang để dùng bản mới và lưu tiến độ học đúng.</p>
      <button type="button" onClick={() => window.location.reload()} className="shrink-0 rounded-lg bg-blue-600 px-3 py-2 font-semibold text-white hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
        Tải lại
      </button>
    </div>
  );
}
