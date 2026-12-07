"use client";

import { FormEvent, useState } from "react";
import { AppShell } from "../../components/AppShell";
import { useApp } from "../../contexts/AppProvider";

const CATEGORIES = [
  { value: "idea", label: "Ý tưởng" },
  { value: "bug", label: "Báo lỗi" },
  { value: "content", label: "Nội dung học" },
  { value: "other", label: "Khác" },
] as const;

export default function FeedbackPage() {
  const { currentUser, handleOpenAuth } = useApp();
  const [category, setCategory] = useState("idea");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!currentUser) { handleOpenAuth(false); return; }
    setSending(true);
    setError("");
    setSuccess("");
    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category, message }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Không gửi được phản hồi.");
      setMessage("");
      setSuccess(data.message || "Đã gửi phản hồi. Cảm ơn bạn!");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Không gửi được phản hồi.");
    } finally {
      setSending(false);
    }
  }

  const tooShort = message.trim().length < 10;

  return (
    <AppShell>
      <div className="mx-auto max-w-xl px-1 py-6 sm:py-10 animate-fadeIn">
        <h1 className="text-2xl font-black text-white">Góp ý</h1>
        <p className="mt-1.5 text-sm text-slate-400">Báo lỗi hoặc đề xuất điều bạn muốn HaechiVN làm tốt hơn. Chỉ đội ngũ quản trị đọc được.</p>

        <form onSubmit={submit} className="mt-8 flex flex-col gap-6">
          <fieldset>
            <legend className="text-xs font-bold text-slate-300">Loại</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {CATEGORIES.map((item) => {
                const active = category === item.value;
                return (
                  <label
                    key={item.value}
                    className={`cursor-pointer rounded-lg border px-3 py-1.5 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-blue-400 ${
                      active ? "border-blue-500 bg-blue-500/10 font-bold text-blue-400" : "border-[#19284d] text-slate-400 hover:text-white"
                    }`}
                  >
                    <input type="radio" name="category" value={item.value} checked={active} onChange={() => setCategory(item.value)} className="sr-only" />
                    {item.label}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <label className="block text-xs font-bold text-slate-300">
            Nội dung
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              minLength={10}
              maxLength={3000}
              rows={7}
              required
              placeholder="Bạn gặp gì, ở trang nào, mong muốn ra sao…"
              className="mt-2 block w-full resize-y rounded-xl border border-[#19284d] bg-transparent px-4 py-3 text-sm font-normal leading-6 text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
            />
            <span className="mt-1 block text-right font-normal tabular-nums text-slate-500">{message.length.toLocaleString("vi-VN")}/3.000</span>
          </label>

          {error && <p role="alert" className="text-sm text-rose-400">{error}</p>}
          {success && <p role="status" className="text-sm text-emerald-400">{success}</p>}

          <div>
            {currentUser ? (
              <button disabled={sending || tooShort} className="rounded-xl bg-blue-500 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-40">
                {sending ? "Đang gửi…" : "Gửi góp ý"}
              </button>
            ) : (
              <button type="button" onClick={() => handleOpenAuth(false)} className="rounded-xl bg-blue-500 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-blue-400">
                Đăng nhập để gửi
              </button>
            )}
          </div>
        </form>
      </div>
    </AppShell>
  );
}
