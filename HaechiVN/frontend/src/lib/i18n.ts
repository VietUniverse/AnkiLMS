"use client";

import { useSyncExternalStore } from "react";

// Ngôn ngữ giao diện (khác translationPreference.ts: cái đó chọn ngôn ngữ cho nghĩa từ vựng).
// Site export tĩnh nên không có middleware/route /en: HTML dựng sẵn bằng tiếng Việt, chọn EN thì đổi phía client.
export type Locale = "vi" | "en";
export const LOCALES: Locale[] = ["vi", "en"];
const STORAGE_KEY = "haechivn-locale";
const CHANGE_EVENT = "haechivn:locale-change";

function read(): Locale {
  return window.localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "vi";
}

function subscribe(cb: () => void) {
  window.addEventListener(CHANGE_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(CHANGE_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function setLocale(next: Locale) {
  window.localStorage.setItem(STORAGE_KEY, next);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Ngôn ngữ đang chọn; lúc dựng tĩnh/hydrate luôn là "vi" để khớp HTML. */
export function useLocale(): Locale {
  return useSyncExternalStore(subscribe, read, () => "vi");
}
