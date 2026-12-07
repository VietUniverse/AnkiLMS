"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useApp } from "../contexts/AppProvider";
import { tourSteps, type TourId, type TourLayout, type TourStep } from "../lib/onboardingSteps";

// Khớp breakpoint `lg` của Sidebar: từ 1024px có thanh bên, nhỏ hơn dùng thanh dưới + Menu.
const DESKTOP_QUERY = "(min-width: 1024px)";
const PAD = 6;
const GAP = 14;

const targetOf = (step: TourStep) => {
  if (!step.target) return null;
  // Cùng một key có thể nằm ở cả thanh bên lẫn thanh dưới; lấy phần tử đang hiện.
  return [...document.querySelectorAll<HTMLElement>(`[data-tour="${step.target}"]`)].find((el) => el.getClientRects().length) ?? null;
};

const CARD_W = 320;

/**
 * Tour hướng dẫn: tô sáng từng phần tử `data-tour` và giải thích ngắn.
 * Tour "app" đi qua điều hướng (desktop dọc thanh bên, điện thoại qua thanh dưới); tour theo trang đi qua nội dung trang.
 */
export function OnboardingTour({ tour, onClose }: { tour: TourId; onClose: () => void }) {
  const router = useRouter();
  const { isFeatureEnabled } = useApp();
  const [layout, setLayout] = React.useState<TourLayout>(() => (window.matchMedia(DESKTOP_QUERY).matches ? "desktop" : "mobile"));
  const [index, setIndex] = React.useState(0);
  const [rect, setRect] = React.useState<DOMRect | null>(null);
  const [cardHeight, setCardHeight] = React.useState(180);
  const cardRef = React.useRef<HTMLDivElement>(null);
  const nextRef = React.useRef<HTMLButtonElement>(null);
  // Nội dung trang (danh sách bộ thẻ) tải sau, nên đợi tới khi mọi đích đã có hoặc hết ~4 giây.
  const [domTick, setDomTick] = React.useState(0);
  const allSteps = React.useMemo(() => tourSteps(tour, layout, isFeatureEnabled), [tour, layout, isFeatureEnabled]);
  const ready = domTick >= 16 || allSteps.every((step) => !step.target || targetOf(step));

  React.useEffect(() => {
    if (ready) return;
    const timer = window.setTimeout(() => setDomTick((n) => n + 1), 250);
    return () => window.clearTimeout(timer);
  }, [ready, domTick]);

  // Bỏ bước có mục đích bị ẩn (chức năng tắt, thanh bên ẩn ở trang Lớp học, trang chưa có bộ nào).
  const steps = React.useMemo(
    () => (ready ? allSteps.filter((step) => !step.target || targetOf(step)) : []),
    // domTick: lọc lại theo DOM mới nhất khi vừa sẵn sàng.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ready, allSteps, domTick],
  );
  const step = steps[Math.min(index, steps.length - 1)];

  // Trang không có phần tử nào để giới thiệu (ví dụ kho trống) thì đóng luôn.
  React.useEffect(() => { if (ready && steps.length === 0) onClose(); }, [ready, steps.length, onClose]);
  const isLast = index >= steps.length - 1;

  React.useEffect(() => {
    const media = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => { setLayout(media.matches ? "desktop" : "mobile"); setIndex(0); };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  React.useLayoutEffect(() => {
    const el = step ? targetOf(step) : null;
    el?.scrollIntoView({ block: "nearest" });
    const measure = () => {
      setRect(el ? el.getBoundingClientRect() : null);
      if (cardRef.current) setCardHeight(cardRef.current.offsetHeight);
    };
    measure();
    window.addEventListener("resize", measure);
    document.addEventListener("scroll", measure, { capture: true, passive: true });
    return () => {
      window.removeEventListener("resize", measure);
      document.removeEventListener("scroll", measure, { capture: true });
    };
  }, [step]);

  React.useEffect(() => { nextRef.current?.focus(); }, [index]);

  const finish = React.useCallback((goStudy: boolean) => {
    onClose();
    if (goStudy) router.push("/flashcards");
  }, [onClose, router]);

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish(false);
      else if (event.key === "ArrowRight" && !isLast) setIndex((i) => i + 1);
      else if (event.key === "ArrowLeft") setIndex((i) => Math.max(0, i - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [finish, isLast]);

  if (!step) return null;

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), Math.max(min, max));
  const cardW = Math.min(CARD_W, vw - 24);
  let cardStyle: React.CSSProperties;
  if (!rect) {
    cardStyle = { left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: Math.min(360, vw - 24) };
  } else if (rect.width < vw * 0.4 && rect.right + PAD + GAP + cardW + 12 <= vw) {
    // Đích hẹp, bên phải còn chỗ (mục thanh bên, nút nhỏ): đặt cạnh phải, căn giữa theo chiều dọc.
    cardStyle = { left: rect.right + PAD + GAP, top: clamp(rect.top + rect.height / 2 - cardHeight / 2, 12, vh - cardHeight - 12), width: cardW };
  } else {
    // Đích rộng hoặc sát mép phải: đặt dưới nếu đủ chỗ, không thì đặt trên (thanh dưới điện thoại luôn rơi vào đây).
    const left = clamp(rect.left, 12, vw - cardW - 12);
    const below = rect.bottom + PAD + GAP;
    cardStyle = below + cardHeight + 12 <= vh
      ? { left, top: below, width: cardW }
      : { left, top: clamp(rect.top - PAD - GAP - cardHeight, 12, vh - cardHeight - 12), width: cardW };
  }
  // Chỉ tour chung mới kết thúc bằng "Bắt đầu học"; tour theo trang chỉ cần "Xong".
  const canStudy = tour === "app" && isFeatureEnabled("flashcards");

  return (
    <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-labelledby="tour-title" aria-describedby="tour-body">
      {rect ? (
        // Lỗ khoét: viền mỏng quanh mục, phần còn lại phủ tối bằng box-shadow trải rộng.
        <div
          aria-hidden
          className="pointer-events-none fixed rounded-xl ring-2 ring-blue-400 motion-safe:transition-all motion-safe:duration-300"
          style={{ left: rect.left - PAD, top: rect.top - PAD, width: rect.width + PAD * 2, height: rect.height + PAD * 2, boxShadow: "0 0 0 9999px rgba(2, 6, 23, 0.72)" }}
        />
      ) : (
        <div aria-hidden className="fixed inset-0 bg-[rgba(2,6,23,0.72)]" />
      )}
      <div ref={cardRef} className="fixed rounded-2xl border border-[#19284d] bg-[#090f1e] p-4 text-white" style={cardStyle}>
        <p className="text-[11px] font-bold tabular-nums text-slate-400">{index + 1}/{steps.length}</p>
        <h2 id="tour-title" className="mt-1 text-base font-black">{step.title}</h2>
        <p id="tour-body" className="mt-1.5 text-sm leading-relaxed text-slate-300">{step.body}</p>
        <div className="mt-4 flex items-center gap-2">
          <button type="button" onClick={() => finish(false)} className="mr-auto rounded-lg px-2 py-1.5 text-xs font-bold text-slate-400 hover:text-white cursor-pointer">
            Bỏ qua
          </button>
          {index > 0 && (
            <button type="button" onClick={() => setIndex(index - 1)} className="rounded-lg px-3 py-1.5 text-xs font-bold text-slate-300 hover:bg-white/5 cursor-pointer">
              Quay lại
            </button>
          )}
          <button
            ref={nextRef}
            type="button"
            onClick={() => (isLast ? finish(canStudy) : setIndex(index + 1))}
            className="rounded-lg bg-blue-500 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-400 cursor-pointer"
          >
            {isLast ? (canStudy ? "Bắt đầu học" : "Xong") : "Tiếp"}
          </button>
        </div>
      </div>
    </div>
  );
}
