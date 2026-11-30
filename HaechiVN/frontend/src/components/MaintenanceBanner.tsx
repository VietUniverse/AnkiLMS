"use client";

import { useEffect, useState } from "react";

// shortcut: mốc cứng cho đợt D1 hết lượt đọc 30/11, tự ẩn lúc 7h sáng 01/12 giờ VN (00:00 UTC); qua mốc thì xoá file này.
const UNTIL = Date.UTC(2026, 11, 1, 0, 0);

export default function MaintenanceBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const left = UNTIL - Date.now();
    if (left <= 0) return;
    setShow(true);
    const timer = setTimeout(() => setShow(false), left);
    return () => clearTimeout(timer);
  }, []);
  if (!show) return null;
  return (
    <div role="status" className="sticky top-0 z-[100] bg-amber-400 px-4 py-2 text-center text-sm font-medium text-slate-900">
      Hệ thống đang bảo trì tới 7h sáng mai (01/12). Lúc này chưa đăng nhập được và tiến độ học chưa được lưu, bạn quay lại sau 7h nhé.
    </div>
  );
}
