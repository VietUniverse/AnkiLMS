"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Bell, LoaderCircle } from "lucide-react";
import { useApp } from "../contexts/AppProvider";
import { enableReminder, getReminderState, type ReminderState } from "../lib/pushReminder";

const DISMISS_KEY = "haechivn_notification_prompt_at";
const DISMISS_MS = 7 * 24 * 60 * 60 * 1000;

/**
 * Hỏi quyền thông báo theo kiểu mạng xã hội: chỉ hiện sau khi đăng nhập,
 * và chỉ gọi hộp thoại của trình duyệt khi người dùng bấm "Bật thông báo".
 */
export function NotificationPermissionPrompt() {
  const { currentUser, isAuthReady, activeStudySession } = useApp();
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [state, setState] = useState<ReminderState>("unsupported");

  useEffect(() => {
    if (!isAuthReady || !currentUser || activeStudySession) return;
    if (pathname === "/notifications" || pathname.startsWith("/login")) return;
    const dismissedAt = Number(window.localStorage.getItem(DISMISS_KEY) || 0);
    if (dismissedAt && Date.now() - dismissedAt < DISMISS_MS) return;
    const mobile = /android|iphone|ipad|ipod/i.test(navigator.userAgent);
    let active = true;
    const timer = window.setTimeout(() => {
      getReminderState()
        .then((next) => {
          if (!active) return;
          setState(next);
          if (next === "off" || next === "ios-install" || (next === "unsupported" && mobile)) setVisible(true);
        })
        .catch(() => undefined);
    }, 4500);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [currentUser, isAuthReady, pathname, activeStudySession]);

  const dismiss = () => {
    window.localStorage.setItem(DISMISS_KEY, String(Date.now()));
    setVisible(false);
  };

  const enable = async () => {
    setBusy(true);
    setError("");
    try {
      const next = await enableReminder();
      setState(next);
      if (next === "on") {
        window.localStorage.setItem(DISMISS_KEY, String(Date.now()));
        setVisible(false);
        window.dispatchEvent(new Event("haechivn:notifications-updated"));
      } else if (next === "denied") {
        setError("Trình duyệt đã chặn thông báo. Bạn có thể bật lại trong cài đặt trình duyệt.");
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Không bật được thông báo.");
    } finally {
      setBusy(false);
    }
  };

  if (!visible || !currentUser || !isAuthReady || activeStudySession) return null;
  if (pathname === "/notifications" || pathname.startsWith("/login")) return null;

  const needsInstall = state === "ios-install";
  const unsupportedMobile = state === "unsupported";

  return (
    <div className="fixed inset-x-3 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-[90] mx-auto max-w-md sm:bottom-6">
      <div className="rounded-2xl border border-[#1e3466] bg-[#0f1b38] p-4 shadow-2xl animate-fadeIn">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-500/15 text-sky-400">
            <Bell className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-black text-white">
              {needsInstall
                ? "Bật thông báo trên iPhone"
                : unsupportedMobile
                  ? "Trình duyệt chưa hỗ trợ thông báo"
                  : "Bật thông báo từ HaechiVN?"}
            </p>
            <p className="mt-1 text-[11px] font-semibold leading-5 text-slate-300">
              {needsInstall
                ? "Nhấn nút Chia sẻ của Safari, chọn “Thêm vào Màn hình chính”, rồi mở HaechiVN từ biểu tượng để bật thông báo."
                : unsupportedMobile
                  ? "Mở HaechiVN bằng Chrome (Android) hoặc Safari (iPhone) để nhận thông báo ngay trên điện thoại."
                  : "Nhận nhắc học, thông báo lớp và tin quan trọng ngay trên điện thoại. Bạn có thể tắt bất cứ lúc nào."}
            </p>
            {error && <p className="mt-1 text-[11px] font-bold text-rose-300">{error}</p>}
          </div>
        </div>
        <div className="mt-3 flex items-center justify-end gap-2">
          {!needsInstall && !unsupportedMobile && (
            <button
              type="button"
              onClick={dismiss}
              className="rounded-xl px-3 py-2 text-[11px] font-black text-slate-300 transition-colors hover:bg-white/5"
            >
              Để sau
            </button>
          )}
          {needsInstall || unsupportedMobile ? (
            <button
              type="button"
              onClick={dismiss}
              className="rounded-xl bg-sky-700 px-4 py-2 text-[11px] font-black text-white transition-colors hover:bg-sky-600"
            >
              Đã hiểu
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void enable()}
              disabled={busy}
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-700 px-4 py-2 text-[11px] font-black text-white transition-colors hover:bg-sky-600 disabled:opacity-60"
            >
              {busy && <LoaderCircle className="h-3.5 w-3.5 animate-spin" />}
              Bật thông báo
            </button>
          )}
        </div>
        <p aria-live="polite" className="sr-only">{state === "off" ? "Chưa bật thông báo" : ""}</p>
      </div>
    </div>
  );
}
