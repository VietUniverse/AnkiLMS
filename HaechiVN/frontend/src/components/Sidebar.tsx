"use client";

import { EggThemeToggle } from "./EggThemeToggle";
import { InstallAppButton } from "./InstallAppButton";
import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "../contexts/AppProvider";
import { FeatureKey, IS_BETA_FEATURES_ENABLED } from "../lib/featureFlags";
import { getStudyRank } from "../lib/studyRanks";
import {
  Bell,
  Home,
  BookOpen,
  Headphones,
  Repeat,
  Mic,
  GraduationCap,
  Brain,
  MessageSquare,
  Trophy,
  MessagesSquare,
  MessageSquareHeart,
  ShoppingBag,
  Gift,
  Crown,
  ChevronsLeft,
  ChevronsRight,
  Upload,
  Award,
  User,
  ShieldCheck,
  Gamepad2,
  ListMusic,
  Compass,
  FolderPlus,
  Layers,
  Search,
  X,
  Menu,
  Users,
  ClipboardCheck,
  BriefcaseBusiness,
  Target,
  Newspaper,
  CircleHelp,
} from "lucide-react";

interface SidebarProps {
  onOpenImporter: () => void;
  onOpenAuth: (isRegisterMode?: boolean) => void;
  currentUser: any;
  onLogout: () => void;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
  /** Ẩn thanh bên trên máy tính (dùng khi đang học thẻ). */
  hideDesktop?: boolean;
  /** Mở lại tour hướng dẫn chức năng. */
  onOpenTour?: () => void;
  /** Chỉ hiện nút "Xem hướng dẫn" với thành viên mới (chưa xem tour, chưa học đều). */
  showTourEntry?: boolean;
}

const mainNav = [
  { href: "/", label: "Trang chủ", icon: Home },
  { href: "/flashcards", label: "Học tập", icon: Brain, feature: "flashcards" },
  { href: "/classes", label: "Lớp học", icon: Users, feature: "classes" },
  { href: "/notifications", label: "Thông báo", icon: Bell },
  { href: "/explore", label: "Khám phá", icon: Layers, feature: "explore" },
  { href: "/topik", label: "TOPIK", icon: GraduationCap, feature: "topik" },
  { href: "/placement-test", label: "Kiểm tra vốn từ", icon: ClipboardCheck, feature: "placementTest" },
  { href: "/dictionary", label: "Từ điển", icon: Search, feature: "dictionary" },
  { href: "/blog", label: "Blog", icon: Newspaper },
] as const;

const communityNav = [
  { href: "/leaderboard", label: "Bảng xếp hạng", icon: Trophy, feature: "leaderboard" },
] as const;

// LƯU Ý BACKEND: Các tính năng Beta đang thử nghiệm UX/UI, không đưa lên production
const betaNav = [
  { href: "/my-decks", label: "Bộ thẻ của tôi", icon: FolderPlus, feature: "myDecks", badge: "BETA" },
  { href: "/tools", label: "Giấy tờ", icon: BriefcaseBusiness, feature: "tools", badge: "BETA" },
  { href: "/dictation", label: "Luyện nghe chính tả", icon: Headphones, feature: "dictation", badge: "BETA" },
  { href: "/shadowing", label: "Shadowing", icon: Repeat, feature: "shadowing", badge: "BETA" },
  { href: "/feedback", label: "Góp ý & Đánh giá", icon: MessageSquareHeart, feature: "feedback", badge: "BETA" },
  { href: "/games", label: "Trò chơi từ vựng", icon: Gamepad2, feature: "games", badge: "BETA" },
  { href: "/hangul", label: "Bảng Hangeul", icon: BookOpen, badge: "BETA", feature: "hangul" },
  { href: "/topics", label: "Học theo chủ đề", icon: Compass, badge: "BETA", feature: "topics" },
  { href: "/lessons", label: "Lộ trình bài học", icon: BookOpen, badge: "BETA", feature: "lessons" },
  { href: "/ai-speaking", label: "Luyện nói tiếng Hàn", icon: Mic, badge: "BETA", feature: "aiSpeaking" },
  { href: "/listen", label: "Nghe thụ động", icon: ListMusic, badge: "BETA", feature: "listen" },
  { href: "/missions", label: "Nhiệm vụ hằng ngày", icon: Target, badge: "BETA", feature: "missions" },
  { href: "/achievements", label: "Huy hiệu & Mốc thưởng", icon: Award, badge: "BETA", feature: "achievements" },
  { href: "/community", label: "Cộng đồng Haechi", icon: MessageSquare, badge: "BETA", feature: "community" },
  { href: "/chat", label: "Phòng Trò chuyện", icon: MessagesSquare, badge: "BETA", feature: "chat" },
  { href: "/rewards", label: "Cửa hàng Đổi quà", icon: ShoppingBag, badge: "BETA", feature: "rewards" },
  { href: "/referrals", label: "Mời bạn bè", icon: Gift, badge: "BETA", feature: "referrals" },
  { href: "/pricing", label: "Nâng cấp PRO", icon: Crown, badge: "BETA", feature: "pricing" },
] as const;

export const Sidebar: React.FC<SidebarProps> = ({
  onOpenImporter,
  onOpenAuth,
  currentUser,
  isOpenMobile = false,
  onCloseMobile,
  hideDesktop = false,
  onOpenTour,
  showTourEntry = false,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [sidebarWidth, setSidebarWidth] = useState(256);
  const [resizing, setResizing] = useState(false);
  const pathname = usePathname();
  const { isFeatureEnabled, unreadNotifications } = useApp();
  // Tạo bộ thẻ đang beta, chỉ VIP/admin.
  const canBuildDecks = Boolean(currentUser && (currentUser.is_vip || currentUser.role === "admin"));

  React.useEffect(() => {
    try {
      const saved = Number(localStorage.getItem("haechivn_sidebar_width"));
      if (saved >= 200 && saved <= 360) setSidebarWidth(saved);
    } catch { /* bỏ qua */ }
  }, []);

  React.useEffect(() => {
    try { localStorage.setItem("haechivn_sidebar_width", String(sidebarWidth)); } catch { /* bỏ qua */ }
  }, [sidebarWidth]);

  const startResize = (event: React.PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    const startX = event.clientX;
    const startWidth = sidebarWidth;
    setResizing(true);
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
    const onMove = (e: PointerEvent) => {
      setSidebarWidth(Math.min(360, Math.max(200, startWidth + e.clientX - startX)));
    };
    const onUp = () => {
      setResizing(false);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const renderNavItem = (item: { href: string; label: string; icon: any; badge?: string; feature?: FeatureKey }, isMobile = false) => {
    const Icon = item.icon;
    const active = isActive(item.href);
    const unread = item.href === "/notifications" ? unreadNotifications : 0;
    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={isMobile ? onCloseMobile : undefined}
        aria-current={active ? "page" : undefined}
        data-tour={isMobile ? undefined : item.feature ?? (item.href === "/" ? "home" : item.href.slice(1))}
        className={`relative w-full flex items-center py-2.5 rounded-xl text-xs transition-colors border-0 ${
          collapsed && !isMobile ? "justify-center px-0" : "justify-between px-3"
        } ${
          active
            ? "bg-[#1b2740] text-white font-extrabold"
            : "text-slate-400 hover:text-white hover:bg-[#131d33] font-medium"
        }`}
        title={!isMobile && collapsed ? item.label : undefined}
      >
        <div className="flex items-center gap-2.5">
          <Icon className={`w-4 h-4 shrink-0 ${active ? "text-white" : "text-slate-400"}`} />
          {(!collapsed || isMobile) && <span className="tracking-normal truncate">{item.label}</span>}
        </div>
        {unread > 0 && (
          <span className={`${collapsed && !isMobile ? "absolute -right-1 -top-1" : "ml-2"} flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-black leading-none text-white`} aria-label={`${unread} thông báo chưa đọc`}>
            {unread > 99 ? "99+" : unread}
          </span>
        )}
        {(!collapsed || isMobile) && item.badge && (
          <span
            className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md border-0 ${
              item.badge === "BETA"
                ? "bg-purple-500/20 text-purple-300"
                : "bg-blue-500/20 text-blue-300"
            }`}
          >
            {item.badge}
          </span>
        )}
      </Link>
    );
  };

  const tourButton = (isMobile: boolean) => currentUser && onOpenTour && showTourEntry && (
    <button
      type="button"
      onClick={() => { if (isMobile) onCloseMobile?.(); onOpenTour(); }}
      className={`w-full flex items-center gap-2.5 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-[#111c38] transition-colors cursor-pointer ${collapsed && !isMobile ? "justify-center px-0" : "px-3"}`}
      title={!isMobile && collapsed ? "Xem hướng dẫn" : undefined}
      aria-label="Xem hướng dẫn"
    >
      <CircleHelp className="w-4 h-4 shrink-0" />
      {(!collapsed || isMobile) && <span>Xem hướng dẫn</span>}
    </button>
  );

  // Ô lưới trong bảng menu điện thoại: biểu tượng trên, chữ dưới, vùng bấm lớn.
  const renderNavTile = (item: { href: string; label: string; icon: any; badge?: string }) => {
    const Icon = item.icon;
    const active = isActive(item.href);
    const unread = item.href === "/notifications" ? unreadNotifications : 0;
    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={onCloseMobile}
        aria-current={active ? "page" : undefined}
        className={`relative flex min-h-[4.5rem] flex-col items-center justify-center gap-1.5 rounded-2xl px-1.5 py-2.5 text-center text-[11px] leading-tight transition-colors ${
          active ? "bg-[#1b2740] font-extrabold text-white" : "bg-slate-100 font-semibold text-slate-700 hover:bg-slate-200 dark:bg-[#0f1830] dark:text-slate-300 dark:hover:bg-[#131d33] dark:hover:text-white"
        }`}
      >
        <Icon className={`h-5 w-5 shrink-0 ${active ? "text-white" : "text-slate-400"}`} />
        <span className="line-clamp-2">{item.label}</span>
        {unread > 0 && <span className="absolute right-1 top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-black text-white" aria-label={`${unread} thông báo chưa đọc`}>{unread > 99 ? "99+" : unread}</span>}
        {item.badge && <span className="absolute right-1.5 top-1.5 rounded px-1 text-[8px] font-bold bg-purple-500/20 text-purple-300">{item.badge}</span>}
      </Link>
    );
  };

  return (
    <>
      {/* Menu điện thoại: bảng trượt lên từ dưới (gần nút Menu ở thanh dưới) thay vì ngăn trái */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-[60] lg:hidden flex flex-col justify-end animate-fadeIn" role="dialog" aria-modal="true" aria-label="Menu">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <div className="mobile-drawer mobile-sheet relative z-10 flex max-h-[88dvh] w-full flex-col rounded-t-3xl border-t border-[#19284d] bg-[#090f1e] text-white shadow-2xl">
            <div aria-hidden className="mx-auto mt-2 h-1.5 w-10 shrink-0 rounded-full bg-slate-600/60" />
            {/* Mobile Header with Close button */}
            <div className="flex h-14 items-center justify-between border-b border-[#111c38]/70 px-4 shrink-0">
              <Link
                href="/"
                onClick={onCloseMobile}
                className="flex items-center gap-2.5"
              >
                <div className="w-8 h-8 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-black text-lg text-white tracking-tight block leading-none">
                    Haechi<span className="text-blue-400">VN</span>
                  </span>
                </div>
              </Link>
              <div className="flex items-center gap-1.5 shrink-0">
                <EggThemeToggle compact />
                <button
                  onClick={onCloseMobile}
                  className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                  aria-label="Đóng menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Mobile Scrollable Links */}
            <div className="flex-1 overflow-y-auto p-3 space-y-4">
              <div>
                <nav aria-label="Học tập" className="grid grid-cols-3 gap-2 min-[420px]:grid-cols-4">
                  {/* Thông báo đã có nút chuông ở chân menu, không lặp ô. */}
                  {mainNav.filter((item) => item.href !== "/notifications" && isFeatureEnabled("feature" in item ? item.feature : undefined)).map((item) => renderNavTile(item))}
                  {communityNav.filter((item) => isFeatureEnabled(item.feature)).map((item) => renderNavTile(item))}
                  {currentUser?.role === "admin" && renderNavTile({ href: "/admin", label: "Quản trị hệ thống", icon: ShieldCheck })}
                </nav>
              </div>


              {IS_BETA_FEATURES_ENABLED && (
                <div className="pt-3 border-t border-[#132247]/60">
                  <div className="px-3 py-1 flex items-center justify-between">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-purple-400">
                      TÍNH NĂNG BETA
                    </span>
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300">
                      THỬ NGHIỆM
                    </span>
                  </div>
                  <div className="mt-2 grid grid-cols-3 gap-2 min-[420px]:grid-cols-4">
                    {betaNav.filter((item) => isFeatureEnabled(item.feature) && (item.href !== "/my-decks" || canBuildDecks)).map((item) => renderNavTile({ ...item, badge: undefined }))}
                  </div>
                  <div className="space-y-0.5 mt-2">
                    {isFeatureEnabled("ankiImport") && (
                      <button
                        onClick={() => {
                          onCloseMobile?.();
                          onOpenImporter();
                        }}
                        className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs transition-colors border-0 text-slate-400 hover:text-white hover:bg-[#111c38] font-medium cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5">
                          <Upload className="w-4 h-4 text-purple-400 shrink-0" />
                          <span className="tracking-normal truncate">Nhập thẻ Anki (.apkg)</span>
                        </div>
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md border-0 bg-purple-500/20 text-purple-300">
                          BETA
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Footer User info */}
            <div className="p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] space-y-2 border-t border-[#111c38]/70 bg-[#070d1a] shrink-0">
              {tourButton(true)}
              <InstallAppButton onDone={onCloseMobile} />
              {currentUser ? (
                <div className="flex items-center justify-between p-2 rounded-xl bg-[#0b1329]">
                  <Link
                    href="/profile"
                    onClick={onCloseMobile}
                    className="flex items-center gap-2.5 min-w-0"
                  >
                    {currentUser.avatar_url ? (
                      <img src={currentUser.avatar_url} alt="" width={32} height={32} decoding="async" className="w-8 h-8 rounded-lg object-cover shrink-0" />
                    ) : currentUser.role === "admin" ? (
                      <img src="/brand/haechivn-mark.webp" alt="HaechiVN admin" width={32} height={32} className="w-8 h-8 rounded-lg object-contain shrink-0" />
                    ) : (
                      <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-xs text-white shrink-0">
                        {currentUser.name?.[0]?.toUpperCase() || "?"}
                      </div>
                    )}
                    <div className="min-w-0">
                      <span className="font-bold text-xs text-white block truncate">{currentUser.name}</span>
                      <span className="text-[10px] text-amber-400 font-semibold block">
                        {getStudyRank(currentUser.level)}, Lv.{Math.floor((currentUser.xp || 0) / 300) + 1}
                      </span>
                    </div>
                  </Link>
                  <Link
                    href="/notifications"
                    onClick={onCloseMobile}
                    aria-label={unreadNotifications > 0 ? `Thông báo, ${unreadNotifications} chưa đọc` : "Thông báo"}
                    className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-300 hover:bg-[#111c38] transition"
                  >
                    <Bell className="w-5 h-5" />
                    {unreadNotifications > 0 && (
                      <span aria-hidden className="absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-black text-white">
                        {unreadNotifications > 99 ? "99+" : unreadNotifications}
                      </span>
                    )}
                  </Link>
                </div>
              ) : (
                <button
                  onClick={() => {
                    onCloseMobile?.();
                    onOpenAuth(false);
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider transition cursor-pointer shadow-md"
                >
                  ĐĂNG NHẬP
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Desktop Aside Sidebar (data-app-sidebar: trang thi thử TOPIK ẩn nó khi đang thi) */}
      <aside
        data-app-sidebar
        className={`${hideDesktop ? "hidden" : "hidden lg:flex"} relative flex-col border-r border-[#111c38]/70 bg-[#090f1e] text-white h-screen sticky top-0 justify-between z-30 select-none ${
          resizing ? "" : "transition duration-300"
        } ${collapsed ? "w-16" : ""}`}
        style={collapsed ? undefined : { width: `${sidebarWidth}px` }}
      >
        {!collapsed && (
          <div
            onPointerDown={startResize}
            role="separator"
            aria-orientation="vertical"
            aria-label="Kéo để chỉnh độ rộng thanh bên"
            title="Kéo để chỉnh độ rộng"
            className="absolute right-0 top-0 z-40 h-full w-1.5 cursor-col-resize bg-transparent hover:bg-blue-500/40 transition-colors"
          />
        )}
      {/* HaechiVN Brand Header */}
      <div
        className={`flex h-16 items-center border-b border-[#111c38]/70 shrink-0 ${
          collapsed ? "flex-col justify-center gap-0.5 px-2" : "justify-between px-4"
        }`}
      >
        <Link
          href="/"
          title="HaechiVN"
          className="flex items-center gap-2.5 min-w-0 p-1 -m-1 cursor-pointer"
        >
          <div className="w-8 h-8 flex items-center justify-center shrink-0">
            <img src="/brand/haechivn-mark.webp" alt="HaechiVN" width={28} height={28} className="w-7 h-7 object-contain" />
          </div>
          {!collapsed && (
            <div>
              <span className="font-black text-lg text-white tracking-tight block leading-none">
                Haechi<span className="text-blue-400">VN</span>
              </span>
            </div>
          )}
        </Link>

        {!collapsed && <EggThemeToggle compact />}
      </div>

      {/* Navigation Scrollable Area */}
      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        <div>
          <nav aria-label="Học tập" className="space-y-0.5">
            {mainNav.filter((item) => !(item.href === "/notifications" && currentUser && !collapsed) && isFeatureEnabled("feature" in item ? item.feature : undefined)).map((item) => renderNavItem(item))}
            {communityNav.filter((item) => isFeatureEnabled(item.feature)).map((item) => renderNavItem(item))}
            {currentUser?.role === "admin" && renderNavItem({ href: "/admin", label: "Quản trị hệ thống", icon: ShieldCheck })}
          </nav>
        </div>


        {/* Section 3: TÍNH NĂNG BETA (Xuống dưới cùng) */}
        {IS_BETA_FEATURES_ENABLED && (
          <div className="pt-3 border-t border-[#132247]/60">
            {!collapsed && (
              <div className="px-3 py-1 flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-purple-400">
                  TÍNH NĂNG BETA
                </span>
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300">
                  THỬ NGHIỆM
                </span>
              </div>
            )}
            <div className="space-y-0.5 mt-1">
              {betaNav.filter((item) => isFeatureEnabled(item.feature) && (item.href !== "/my-decks" || canBuildDecks)).map((item) => renderNavItem(item))}

              {/* Tính năng Kéo thẻ Anki (.apkg) đưa vào mục Beta */}
              {isFeatureEnabled("ankiImport") && <button
                onClick={onOpenImporter}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs transition-colors border-0 text-slate-400 hover:text-white hover:bg-[#111c38] font-medium cursor-pointer"
                title={collapsed ? "Nhập thẻ Anki (.apkg)" : undefined}
              >
                <div className="flex items-center gap-2.5">
                  <Upload className="w-4 h-4 text-purple-400 shrink-0" />
                  {!collapsed && <span className="tracking-normal truncate">Nhập thẻ Anki (.apkg)</span>}
                </div>
                {!collapsed && (
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md border-0 bg-purple-500/20 text-purple-300">
                    BETA
                  </span>
                )}
              </button>}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Action Area: Login / User Profile */}
      <div className="p-3 space-y-2 border-t border-[#111c38]/70 bg-[#070d1a] shrink-0">
        {tourButton(false)}
        {!collapsed && <InstallAppButton />}

        {currentUser ? (
          <div className={`flex items-center rounded-xl bg-[#0b1329] border-0 ${collapsed ? "justify-center py-2" : "justify-between p-2"}`}>
            <Link
              href={isFeatureEnabled("profile") ? "/profile" : "/"}
              className="flex items-center gap-2 min-w-0 hover:opacity-85 transition-opacity"
            >
              {currentUser.avatar_url ? (
                <img src={currentUser.avatar_url} alt={currentUser.name} width={32} height={32} decoding="async" className="w-8 h-8 rounded-lg object-cover shrink-0" />
              ) : currentUser.role === "admin" ? (
                <img src="/brand/haechivn-mark.webp" alt="HaechiVN admin" width={32} height={32} className="w-8 h-8 rounded-lg object-contain shrink-0" />
              ) : (
                <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-xs text-white shrink-0">
                  {currentUser.name?.[0]?.toUpperCase() || "?"}
                </div>
              )}
              {!collapsed && (
                <div className="min-w-0">
                  <span className="font-bold text-xs text-white block truncate">{currentUser.name}</span>
                  <span className="text-[10px] text-amber-400 font-semibold block">
                        {getStudyRank(currentUser.level)}, Lv.{Math.floor((currentUser.xp || 0) / 300) + 1}
                  </span>
                </div>
              )}
            </Link>
            {!collapsed && (
              <Link
                href="/notifications"
                aria-label={unreadNotifications > 0 ? `Thông báo, ${unreadNotifications} chưa đọc` : "Thông báo"}
                title="Thông báo"
                className={`relative ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors hover:bg-[#132247] ${pathname === "/notifications" ? "text-white" : "text-slate-300"}`}
              >
                <Bell className="w-[18px] h-[18px]" />
                {unreadNotifications > 0 && (
                  <span aria-hidden className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-600 px-1 text-[9px] font-black text-white">
                    {unreadNotifications > 99 ? "99+" : unreadNotifications}
                  </span>
                )}
              </Link>
            )}
            {!collapsed && (
              <button
                onClick={() => setCollapsed(true)}
                className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-[#132247] rounded-lg transition-colors shrink-0 cursor-pointer border-0"
                title="Thu gọn"
                aria-label="Thu gọn thanh bên"
              >
                <ChevronsLeft className="w-4 h-4" />
              </button>
            )}
          </div>
        ) : (
          <button
            onClick={() => onOpenAuth(false)}
            className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider transition cursor-pointer border-0 shadow-md shadow-blue-900/30"
          >
            {collapsed ? <User className="w-4 h-4 mx-auto" /> : "ĐĂNG NHẬP"}
          </button>
        )}
        {collapsed && (
          <button
            onClick={() => setCollapsed(false)}
            title="Mở rộng"
            aria-label="Mở rộng thanh bên"
            className="w-full flex items-center justify-center p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-[#132247] transition-colors cursor-pointer border-0"
          >
            <ChevronsRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </aside>
    </>
  );
};
