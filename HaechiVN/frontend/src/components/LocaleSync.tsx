"use client";

import { useEffect } from "react";
import { setLocale, type Locale } from "../lib/i18n";

/**
 * Đồng bộ ngôn ngữ giao diện với ngôn ngữ của trang.
 * Trang /en/blog là HTML tiếng Anh dựng sẵn, nhưng nav/footer đọc locale từ localStorage
 * (mặc định "vi") nên phải set lại, nếu không header hiện tiếng Việt trên trang tiếng Anh.
 * Đặt luôn lang của <html>: layout gốc cố định lang="vi", đổi sau hydrate là đủ cho trình đọc màn hình.
 */
export function LocaleSync({ locale }: { locale: Locale }) {
  useEffect(() => {
    setLocale(locale);
    document.documentElement.lang = locale;
  }, [locale]);
  return null;
}
