"use client";

import { useState } from "react";
import { AppShell } from "../../components/AppShell";
import { useApp } from "../../contexts/AppProvider";

// Trang chẩn đoán: người học bấm gửi bản chụp dữ liệu web trên máy (localStorage) để admin tìm lỗi lưu tiến độ.
function collectReport() {
  const entries: Record<string, { bytes: number; value: string }> = {};
  let total = 0;
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key || /token|secret|password/i.test(key)) continue;
    const value = localStorage.getItem(key) || "";
    total += (key.length + value.length) * 2;
    entries[key] = { bytes: (key.length + value.length) * 2, value };
  }
  // Thử ghi 100 KB để biết bộ nhớ còn chỗ không.
  let writeTest = "ok";
  try {
    localStorage.setItem("haechivn_debug_write_test", "x".repeat(50_000));
  } catch (error) {
    writeTest = error instanceof Error ? `${error.name}: ${error.message}` : String(error);
  } finally {
    try { localStorage.removeItem("haechivn_debug_write_test"); } catch { /* bỏ qua */ }
  }
  return { capturedAt: new Date().toISOString(), userAgent: navigator.userAgent, totalBytes: total, writeTest, entries };
}

export default function DiagnosePage() {
  const { currentUser, handleOpenAuth } = useApp();
  const [status, setStatus] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  const send = async () => {
    setStatus("busy");
    setMessage("");
    try {
      const report = collectReport();
      const res = await fetch("/api/debug-report", {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(report),
      });
      if (!res.ok) throw new Error(`Máy chủ trả lỗi ${res.status}`);
      setStatus("done");
      setMessage(`Đã gửi ${Math.round(report.totalBytes / 1024)} KB dữ liệu. Cảm ơn bạn!`);
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Không gửi được, thử lại sau.");
    }
  };

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-xl space-y-4 pb-24">
        <h1 className="text-xl font-black text-white">Gửi dữ liệu chẩn đoán</h1>
        <p className="text-sm font-medium leading-6 text-slate-200">
          Bấm nút dưới đây để gửi dữ liệu học đang lưu trên trình duyệt này cho đội HaechiVN tìm lỗi.
          Việc gửi không thay đổi tiến độ học của bạn.
        </p>
        {!currentUser ? (
          <button type="button" onClick={() => handleOpenAuth(false)} className="min-h-11 rounded-xl bg-sky-700 px-4 text-sm font-black text-white hover:bg-sky-600">
            Đăng nhập để gửi
          </button>
        ) : (
          <button
            type="button"
            onClick={() => void send()}
            disabled={status === "busy" || status === "done"}
            className="min-h-11 rounded-xl bg-sky-700 px-4 text-sm font-black text-white transition-colors hover:bg-sky-600 disabled:opacity-60"
          >
            {status === "busy" ? "Đang gửi…" : status === "done" ? "Đã gửi" : "Gửi dữ liệu chẩn đoán"}
          </button>
        )}
        {message && (
          <p role="status" className={`text-sm font-bold ${status === "error" ? "text-rose-400" : "text-emerald-400"}`}>{message}</p>
        )}
      </div>
    </AppShell>
  );
}
