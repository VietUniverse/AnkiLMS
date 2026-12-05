"use client";

import { useEffect, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { ApiClient } from "../lib/apiClient";

// Xoá tài khoản: chỉ bấm được khi gõ đúng email đăng ký. Máy chủ chờ 30 ngày mới xoá hẳn; đăng nhập lại thì huỷ.
export function DeleteAccountSection({ email, isAdmin }: { email: string; isAdmin: boolean }) {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  // Không có email thì không có gì để gõ xác nhận (máy chủ cũng từ chối), nên không cho bấm.
  const hasEmail = Boolean(email.trim());
  const matches = hasEmail && typed.trim().toLowerCase() === email.trim().toLowerCase();

  const close = () => {
    if (busy) return;
    setOpen(false);
    setTyped("");
    setError("");
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const confirm = async () => {
    if (!matches || busy) return;
    setBusy(true);
    setError("");
    try {
      await ApiClient.deleteAccount(typed.trim());
      window.location.href = "/"; // tải lại hẳn để xoá trạng thái người dùng trong bộ nhớ
    } catch (e) {
      setError(e instanceof Error ? e.message : "Không thể xoá tài khoản.");
      setBusy(false);
    }
  };

  return (
    <section className="flex flex-col gap-3 rounded-2xl bg-rose-50 p-4 dark:bg-rose-500/10 sm:flex-row sm:items-center sm:p-6">
      <div className="min-w-0 flex-1">
        <h2 className="text-sm font-black text-rose-700 dark:text-rose-300">Xoá tài khoản</h2>
        <p className="mt-1 text-[11px] font-semibold leading-5 text-rose-700/80 dark:text-rose-200/70">
          {isAdmin ? "Tài khoản quản trị không thể tự xoá." : !hasEmail ? "Tài khoản chưa có email nên không tự xoá được. Liên hệ quản trị để xoá." : "Tài khoản và toàn bộ tiến độ học bị xoá vĩnh viễn sau 30 ngày. Đăng nhập lại trước hạn để giữ tài khoản."}
        </p>
      </div>
      {!isAdmin && hasEmail && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="shrink-0 cursor-pointer rounded-xl bg-rose-600 px-4 py-2 text-xs font-black text-white transition-colors hover:bg-rose-700"
        >
          Xoá tài khoản
        </button>
      )}

      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4" onClick={close}>
          <form
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-account-title"
            className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-5 text-stone-900 dark:bg-stone-900 dark:text-stone-100"
            onClick={(event) => event.stopPropagation()}
            onSubmit={(event) => { event.preventDefault(); void confirm(); }}
          >
            <div className="space-y-1">
              <h2 id="delete-account-title" className="text-base font-black">Xoá tài khoản sau 30 ngày?</h2>
              <p className="text-xs leading-5 text-stone-500 dark:text-stone-400">
                Bạn sẽ được đăng xuất khỏi mọi thiết bị. Sau 30 ngày, tiến độ thẻ, điểm, lớp và bài tập bạn tạo bị xoá vĩnh viễn; đăng nhập lại trước hạn để huỷ. Gõ <b className="break-words text-stone-900 dark:text-white">{email}</b> để xác nhận.
              </p>
            </div>
            <input
              autoFocus
              type="email"
              autoComplete="off"
              value={typed}
              onChange={(event) => setTyped(event.target.value)}
              placeholder={email}
              aria-label="Email tài khoản"
              disabled={busy}
              className="w-full rounded-xl bg-stone-100 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-rose-500 dark:bg-stone-800"
            />
            {error && <p role="alert" className="text-xs font-bold text-rose-600">{error}</p>}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={close}
                disabled={busy}
                className="flex-1 cursor-pointer rounded-xl bg-stone-100 py-2 text-xs font-bold text-stone-700 transition hover:bg-stone-200 disabled:opacity-50 dark:bg-stone-800 dark:text-stone-200 dark:hover:bg-stone-700"
              >
                Huỷ
              </button>
              <button
                type="submit"
                disabled={!matches || busy}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-rose-600 py-2 text-xs font-bold text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {busy && <LoaderCircle className="h-4 w-4 animate-spin" />}
                Xoá tài khoản
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
