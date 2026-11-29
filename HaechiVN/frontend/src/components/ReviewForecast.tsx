"use client";

import React, { useEffect, useState } from "react";
import { Bell, BellOff, Loader2 } from "lucide-react";
import { ApiClient } from "../lib/apiClient";
import { disableReminder, enableReminder, getReminderState, type ReminderState } from "../lib/pushReminder";

const WEEKDAY = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];

const dayLabel = (iso: string, index: number) => {
  if (index === 0) return "Hôm nay";
  if (index === 1) return "Mai";
  return WEEKDAY[new Date(`${iso}T12:00:00Z`).getUTCDay()];
};

/** Số thẻ ôn đến hạn mỗi ngày trong 7 ngày tới, kèm nút bật nhắc ôn buổi sáng. */
export function ReviewForecast() {
  const [days, setDays] = useState<{ date: string; count: number }[] | null>(null);
  const [error, setError] = useState(false);
  const [reminder, setReminder] = useState<ReminderState>("unsupported");
  const [busy, setBusy] = useState(false);
  const [reminderError, setReminderError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    ApiClient.getReviewForecast()
      .then((data) => { if (active) setDays(data); })
      .catch(() => { if (active) setError(true); });
    getReminderState().then((state) => { if (active) setReminder(state); }).catch(() => undefined);
    return () => { active = false; };
  }, []);

  const toggleReminder = async () => {
    setBusy(true);
    setReminderError(null);
    try {
      setReminder(reminder === "on" ? await disableReminder() : await enableReminder());
    } catch (err) {
      setReminderError(err instanceof Error ? err.message : "Không đổi được cài đặt nhắc ôn.");
    } finally {
      setBusy(false);
    }
  };

  const max = Math.max(1, ...(days || []).map((d) => d.count));
  const total = (days || []).reduce((sum, d) => sum + d.count, 0);

  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-5 dark:border-stone-800 dark:bg-stone-900/70" aria-labelledby="review-forecast-title">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="review-forecast-title" className="text-sm font-black text-stone-900 dark:text-white">Ôn tập 7 ngày tới</h2>
        {days && <p className="text-xs font-semibold tabular-nums text-stone-500 dark:text-stone-400">{total.toLocaleString("vi-VN")} thẻ</p>}
      </div>

      {error ? (
        <p className="mt-4 text-xs font-semibold text-stone-500 dark:text-stone-400">Không tải được dự báo ôn tập.</p>
      ) : (
        <div className="mt-4 grid h-36 grid-cols-7 items-end gap-1.5 sm:gap-2.5" role={days ? "list" : undefined} aria-busy={!days}>
          {(days || Array.from({ length: 7 }, (_, i) => ({ date: String(i), count: 0 }))).map((d, i) => {
            const height = days ? Math.max(d.count ? 6 : 2, Math.round((d.count / max) * 100)) : 20 + ((i * 37) % 50);
            return (
              <div key={d.date} role={days ? "listitem" : undefined} className="flex h-full min-w-0 flex-col items-center justify-end gap-1.5" aria-label={days ? `${dayLabel(d.date, i)}: ${d.count} thẻ` : undefined}>
                <span className={`text-xs font-black tabular-nums ${days ? (i === 0 ? "text-sky-700 dark:text-sky-300" : d.count ? "text-stone-700 dark:text-stone-200" : "text-stone-300 dark:text-stone-600") : "text-transparent"}`}>
                  {days ? d.count : 0}
                </span>
                <span className="flex min-h-0 w-full flex-1 items-end justify-center" aria-hidden="true">
                  <span
                    className={`w-full max-w-10 rounded-md transition-[height] duration-500 ease-out ${
                      !days ? "animate-pulse bg-stone-100 dark:bg-stone-800" : i === 0 ? "bg-sky-600" : "bg-stone-200 dark:bg-stone-700"
                    }`}
                    style={{ height: `${height}%` }}
                  />
                </span>
                <span className={`truncate text-[11px] font-bold ${i === 0 ? "text-stone-900 dark:text-white" : "text-stone-500 dark:text-stone-400"}`}>
                  {days ? dayLabel(d.date, i) : " "}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {reminder !== "unsupported" && (
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-stone-100 pt-3 dark:border-stone-800">
          <span className="flex min-w-0 flex-1 items-center gap-2 text-xs font-semibold text-stone-600 dark:text-stone-300">
            {reminder === "on" ? <Bell className="h-4 w-4 shrink-0 text-sky-600" /> : <BellOff className="h-4 w-4 shrink-0 text-stone-400" />}
            {reminder === "on"
              ? "Đang nhắc ôn lúc 5h30 mỗi sáng"
              : reminder === "denied"
                ? "Thông báo đang bị chặn. Bật lại trong cài đặt trình duyệt."
                : reminder === "ios-install"
                  ? "Thêm HaechiVN vào màn hình chính để nhận nhắc ôn."
                  : "Nhắc tôi số thẻ cần ôn lúc 5h30 sáng"}
          </span>
          {(reminder === "on" || reminder === "off") && (
            <button
              type="button"
              onClick={toggleReminder}
              disabled={busy}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-black transition-colors disabled:cursor-wait disabled:opacity-60 ${
                reminder === "on"
                  ? "text-stone-600 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-800"
                  : "bg-sky-700 text-white hover:bg-sky-800"
              }`}
              style={reminder === "on" ? undefined : { color: "#fff" }}
            >
              {busy && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {reminder === "on" ? "Tắt" : "Bật nhắc"}
            </button>
          )}
          {reminderError && <p className="w-full text-xs font-semibold text-rose-600 dark:text-rose-400">{reminderError}</p>}
        </div>
      )}
    </section>
  );
}
