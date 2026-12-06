import { Newsreader } from "next/font/google";

// Font riêng cho blog: serif kiểu tạp chí, có bộ chữ tiếng Việt, cỡ quang học tự đổi theo cỡ chữ.
export const blogFont = Newsreader({ subsets: ["latin", "vietnamese"], variable: "--font-blog", display: "swap" });
