import React from "react";

export type AdminStat = { label: string; value: React.ReactNode; onClick?: () => void };

/** Dải số liệu gọn: các ô chung một khung, ngăn bằng đường 1px. Số ô lẻ thì ô đầu chiếm trọn hàng trên điện thoại. */
export function StatStrip({ stats, className = "" }: { stats: AdminStat[]; className?: string }) {
  const cols = stats.length <= 3 ? "grid-cols-3" : `grid-cols-2 ${stats.length === 4 ? "sm:grid-cols-4" : "sm:grid-cols-3 xl:grid-cols-5"}`;
  const firstWide = stats.length > 3 && stats.length % 2 === 1 ? "first:col-span-2 sm:first:col-span-1" : "";
  return (
    <div className={`grid ${cols} gap-px overflow-hidden rounded-2xl border-[1.5px] border-stone-200 bg-stone-200 dark:border-[#1d2e54] dark:bg-[#1d2e54] ${className}`}>
      {stats.map((stat) => {
        const body = (
          <>
            <span className="block truncate text-xl font-black tabular-nums text-stone-900 sm:text-2xl dark:text-white">{stat.value}</span>
            <span className="block text-xs leading-snug text-stone-500 dark:text-slate-400">{stat.label}</span>
          </>
        );
        const cell = `min-w-0 bg-white px-3 py-3 text-left sm:px-4 dark:bg-[#111d38] ${firstWide}`;
        return stat.onClick ? (
          <button key={stat.label} type="button" onClick={stat.onClick} className={`${cell} cursor-pointer transition-colors hover:bg-stone-50 dark:hover:bg-[#15244a]`}>
            {body}
          </button>
        ) : (
          <div key={stat.label} className={cell}>
            {body}
          </div>
        );
      })}
    </div>
  );
}
