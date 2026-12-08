"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ApiClient } from "@/lib/apiClient";

// shortcut: mốc cứng cho đợt D1 hết lượt đọc 08/12, tự ẩn lúc 7h sáng 09/12 giờ VN (00:00 UTC); qua mốc thì xoá file này.
const UNTIL = Date.UTC(2026, 11, 9, 0, 0);

export default function MaintenanceBanner() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const left = UNTIL - Date.now();
    if (left <= 0) return;
    setShow(true);
    const timer = setTimeout(() => setShow(false), left);
    return () => clearTimeout(timer);
  }, []);
  // Khách ở "/" thấy landing có navbar nổi ở trên cùng: banner sẽ đè lên, nên bỏ.
  if (!show || (pathname === "/" && !ApiClient.getCurrentUser())) return null;
  return (
    <div role="status" className="bg-amber-400 px-4 py-2 text-center text-sm font-medium text-slate-900">
      Hệ thống đang bảo trì tới 7h sáng 09/12 giờ Việt Nam (9h giờ Hàn). Một số tính năng tạm lỗi, chưa đăng nhập mới được. Lượt ôn flashcard vẫn được giữ trên máy và tự lưu lên server sau giờ đó.
    </div>
  );
}
