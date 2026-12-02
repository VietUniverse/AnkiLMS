"use client";

import React, { useRef } from "react";
import { ChevronDown, X } from "lucide-react";

export type AdminNavItem<P extends string> = { id: P; label: string; subtitle: string; icon: React.ReactNode };
export type AdminNavGroup<P extends string> = { groupTitle: string; items: AdminNavItem<P>[] };
/** alert = việc đang chờ admin (đỏ), còn lại chỉ là số đếm. */
export type AdminNavBadge = { text: string; alert?: boolean } | null;

type Props<P extends string> = {
  groups: AdminNavGroup<P>[];
  panel: P;
  onSelect: (id: P) => void;
  badgeOf: (id: P) => AdminNavBadge;
};

function NavList<P extends string>({ groups, panel, onSelect, badgeOf }: Props<P>) {
  return (
    <>
      {groups.map((group) => (
        <div key={group.groupTitle} className="py-1.5 first:pt-0 last:pb-0">
          <p className="px-3 pb-1 pt-1 text-xs font-semibold text-stone-500 dark:text-slate-400">{group.groupTitle}</p>
          <ul>
            {group.items.map((item) => {
              const active = item.id === panel;
              const badge = badgeOf(item.id);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-current={active ? "page" : undefined}
                    onClick={() => onSelect(item.id)}
                    className={`flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors lg:min-h-9 lg:py-1.5 ${
                      active
                        ? "bg-blue-50 font-semibold text-blue-700 dark:bg-blue-500/15 dark:text-sky-200"
                        : "text-stone-700 hover:bg-stone-100 dark:text-slate-200 dark:hover:bg-white/5"
                    }`}
                  >
                    <span className={`shrink-0 ${active ? "text-blue-600 dark:text-sky-300" : "text-stone-400 dark:text-slate-500"}`}>{item.icon}</span>
                    <span className="min-w-0 flex-1 truncate">{item.label}</span>
                    {badge && (
                      <span
                        className={`shrink-0 tabular-nums text-xs ${
                          badge.alert
                            ? "rounded-full bg-rose-500 px-1.5 py-px font-bold text-white"
                            : "text-stone-400 dark:text-slate-500"
                        }`}
                      >
                        {badge.text}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </>
  );
}

/** Máy tính: cột trái cố định, thấy hết mọi mục. */
export function AdminSidebar<P extends string>(props: Props<P>) {
  return (
    <aside className="sticky top-4 hidden max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl border border-stone-200 bg-white p-2 lg:block dark:border-[#1d2e54] dark:bg-[#111d38]">
      <nav aria-label="Mục quản trị">
        <NavList {...props} />
      </nav>
    </aside>
  );
}

/** Điện thoại: một nút ghi mục đang mở, bấm thì hiện danh sách đủ mục từ dưới lên. */
export function AdminMobileNav<P extends string>(props: Props<P>) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const current = props.groups.flatMap((group) => group.items).find((item) => item.id === props.panel);
  const close = () => dialogRef.current?.close();

  return (
    <div className="sticky top-0 z-30 -mx-1 bg-[var(--bg-primary)] px-1 py-2 lg:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className="flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-xl border border-stone-200 bg-white px-4 text-left dark:border-[#1d2e54] dark:bg-[#111d38]"
      >
        <span className="shrink-0 text-blue-600 dark:text-sky-300">{current?.icon}</span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold text-stone-900 dark:text-white">{current?.label}</span>
          <span className="block truncate text-xs text-stone-500 dark:text-slate-400">{current?.subtitle}</span>
        </span>
        <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-blue-600 dark:text-sky-300">
          Đổi mục <ChevronDown className="h-4 w-4" />
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Chọn mục quản trị"
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}
        className="m-0 mt-auto max-h-[85dvh] w-full max-w-none overflow-y-auto rounded-t-2xl bg-white p-0 text-stone-900 shadow-2xl backdrop:bg-stone-950/50 dark:bg-[#0f1a33] dark:text-white"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-stone-200 bg-inherit px-4 py-3 dark:border-[#1d2e54]">
          <h2 className="text-base font-bold">Chọn mục</h2>
          <button type="button" onClick={close} aria-label="Đóng" className="-mr-2 flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-stone-500 hover:bg-stone-100 dark:text-slate-400 dark:hover:bg-white/5">
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav aria-label="Mục quản trị" className="p-2 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <NavList {...props} onSelect={(id) => { props.onSelect(id); close(); }} />
        </nav>
      </dialog>
    </div>
  );
}
