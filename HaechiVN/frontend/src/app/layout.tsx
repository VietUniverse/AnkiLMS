import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_KR, Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { AppProvider } from "../contexts/AppProvider";
import MaintenanceBanner from "../components/MaintenanceBanner";
import UpdateNotice from "../components/UpdateNotice";
import LaunchSplash from "../components/LaunchSplash";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const notoKorean = Noto_Sans_KR({ subsets: ["latin"], weight: ["400", "500", "700", "900"], variable: "--font-noto-kr" });
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://haechivn.com"),
  title: { default: "HaechiVN | Học tiếng Hàn với Flashcard, Dictation và Shadowing", template: "%s | HaechiVN" },
  description: "Học tiếng Hàn tại HaechiVN với flashcard ôn tập SRS, từ điển Hàn–Việt, luyện nghe chép chính tả và shadowing theo video. Bắt đầu học miễn phí.",
  applicationName: "HaechiVN",
  openGraph: { type: "website", locale: "vi_VN", siteName: "HaechiVN", title: "HaechiVN | Học tiếng Hàn mỗi ngày", description: "Flashcard SRS, từ điển Hàn–Việt, dictation và shadowing trên một nền tảng học tiếng Hàn.", url: "https://haechivn.com", images: [{ url: "/brand/haechivn-mark.png", alt: "HaechiVN" }] },
  twitter: { card: "summary", title: "HaechiVN | Học tiếng Hàn mỗi ngày", description: "Flashcard SRS, từ điển Hàn–Việt, dictation và shadowing." },
  manifest: "/manifest.json",
  icons: {
    icon: "/brand/haechivn-mark.png?v=20261028",
    apple: "/icons/apple-touch-icon.png",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "HaechiVN",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f172a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" data-theme="light" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/png" href="/brand/haechivn-mark.png?v=20261028" />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
        {/* Ảnh thumbnail bài nghe (Shadowing, Chính tả) nằm trên img.youtube.com: mở sớm TLS. */}
        <link rel="preconnect" href="https://img.youtube.com" />
        <link rel="dns-prefetch" href="https://img.youtube.com" />
        {/* Inline trực tiếp trong HTML để được nonce từ middleware; next/script
            beforeInteractive sẽ được runtime chèn lại bằng thẻ script không nonce. */}
        <script
          id="theme-init"
          dangerouslySetInnerHTML={{
            __html: `try{var p=new URLSearchParams(window.location.search);var t=p.get('theme')||localStorage.getItem('haechivn_theme')||'light';document.documentElement.dataset.theme=t;if(t==='dark'){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}if(sessionStorage.getItem('haechivn_launched'))document.documentElement.classList.add('splash-seen');}catch(e){}`,
          }}
        />
        <script
          id="ld-json"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", name: "HaechiVN", url: "https://haechivn.com", inLanguage: "vi", description: "Nền tảng học tiếng Hàn với flashcard SRS, từ điển, dictation và shadowing." }) }}
        />
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-EMV6CCJTG1" strategy="afterInteractive" />
        {/* Thẻ <script> thường, KHÔNG dùng next/script: bản afterInteractive được chèn lúc
            chạy nên không có nonce, mà CSP có nonce thì 'unsafe-inline' bị bỏ qua → init bị
            chặn, GA4 không nhận hit nào. Script nằm trong HTML tĩnh mới được nonce. */}
        <script
          id="ga-init"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
if(/(^|\\.)haechivn\\.com$/.test(location.hostname)){gtag('js',new Date());gtag('config','G-EMV6CCJTG1');}`,
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${notoKorean.variable} ${geist.variable} ${geistMono.variable} bg-slate-900 text-slate-100 min-h-screen flex flex-col font-sans antialiased selection:bg-blue-500 selection:text-white`}
      >
        {/* Màn mở app (chỉ hiện khi chạy như app cài trên máy), xem LaunchSplash.tsx và globals.css. */}
        <div id="launch-splash" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/haechivn-splash.webp" alt="" width={120} height={120} decoding="async" fetchPriority="high" />
          <span>HaechiVN</span>
        </div>
        <LaunchSplash />
        <MaintenanceBanner />
        <UpdateNotice />
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
