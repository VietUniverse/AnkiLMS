"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AppShell } from "../../components/AppShell";
import { useApp } from "../../contexts/AppProvider";
import { ApiClient, AppNotification, NotificationSettings } from "../../lib/apiClient";
import { Award, Bell, BellRing, CheckCheck, LoaderCircle, Mail, RefreshCw, UserCheck, UserPlus, UserX, Users } from "lucide-react";
import { disableReminder, enableReminder, getReminderState, sendTestReminder, type ReminderState } from "../../lib/pushReminder";

function formatTime(value: string) {
  const date = new Date(value.endsWith("Z") || value.includes("+") ? value : `${value.replace(" ", "T")}Z`);
  if (Number.isNaN(date.getTime())) return "";
  const minutes = Math.floor((Date.now() - date.getTime()) / 60_000);
  if (minutes < 1) return "Vừa xong";
  if (minutes < 60) return `${minutes} phút trước`;
  if (minutes < 24 * 60) return `${Math.floor(minutes / 60)} giờ trước`;
  if (minutes < 7 * 24 * 60) return `${Math.floor(minutes / (24 * 60))} ngày trước`;
  return date.toLocaleDateString("vi-VN", { day: "numeric", month: "numeric", year: "numeric" });
}

const kindIcon = (kind: string) => kind === "class_join_request" ? UserPlus : kind === "achievement" ? Award : kind === "class_suggest" ? Users : Bell;

export default function NotificationsPage() {
  const { currentUser, handleOpenAuth } = useApp();
  const [items, setItems] = useState<AppNotification[]>([]);
  const [unread, setUnread] = useState(0);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [settings, setSettings] = useState<NotificationSettings | null>(null);
  const [emailBusy, setEmailBusy] = useState(false);
  const [pushState, setPushState] = useState<ReminderState>("unsupported");
  const [pushBusy, setPushBusy] = useState(false);
  const [pushError, setPushError] = useState("");
  const [testBusy, setTestBusy] = useState(false);
  const [testMsg, setTestMsg] = useState("");
  // Thông báo email đang bọc VIP: chỉ tài khoản VIP (hoặc admin) thấy và bật được.
  const canUseEmail = Boolean(currentUser && (currentUser.is_vip || currentUser.role === "admin"));
  const [joinState, setJoinState] = useState<Record<string, "busy" | "sent" | "error">>({});
  const [approveState, setApproveState] = useState<Record<string, "busy" | "done" | "rejected" | "error">>({});
  const [badgeState, setBadgeState] = useState<Record<string, "busy" | "done" | "error">>({});
  const [badgeGems, setBadgeGems] = useState<Record<string, number>>({});

  // Thông báo huy hiệu: link dạng /achievements?claim=<badgeId>, nhận ngay tại đây.
  const claimBadge = async (item: AppNotification) => {
    let badgeId = "";
    try {
      badgeId = new URL(item.link || "", window.location.origin).searchParams.get("claim") || "";
    } catch { /* link hỏng */ }
    if (!badgeId) { setBadgeState((prev) => ({ ...prev, [item.id]: "error" })); return; }
    setBadgeState((prev) => ({ ...prev, [item.id]: "busy" }));
    try {
      const result = await ApiClient.claimAchievement(badgeId);
      setBadgeGems((prev) => ({ ...prev, [item.id]: result.gemsAwarded }));
      setBadgeState((prev) => ({ ...prev, [item.id]: "done" }));
      openItem(item);
    } catch {
      setBadgeState((prev) => ({ ...prev, [item.id]: "error" }));
    }
  };

  // Thông báo "học viên xin vào lớp": link mang sẵn classId + member nên duyệt được ngay tại đây.
  const approveFromNotification = async (item: AppNotification) => {
    let classId = "";
    let memberId = "";
    try {
      const url = new URL(item.link || "", window.location.origin);
      classId = url.searchParams.get("classId") || "";
      memberId = url.searchParams.get("member") || "";
    } catch { /* link hỏng thì rơi xuống báo lỗi */ }
    if (!classId || !memberId) {
      setApproveState((prev) => ({ ...prev, [item.id]: "error" }));
      return;
    }
    setApproveState((prev) => ({ ...prev, [item.id]: "busy" }));
    try {
      await ApiClient.approveClassMember(classId, memberId);
      setApproveState((prev) => ({ ...prev, [item.id]: "done" }));
      openItem(item);
    } catch {
      setApproveState((prev) => ({ ...prev, [item.id]: "error" }));
    }
  };

  const rejectFromNotification = async (item: AppNotification) => {
    let classId = "";
    let memberId = "";
    try {
      const url = new URL(item.link || "", window.location.origin);
      classId = url.searchParams.get("classId") || "";
      memberId = url.searchParams.get("member") || "";
    } catch { /* link hỏng thì rơi xuống báo lỗi */ }
    if (!classId || !memberId) {
      setApproveState((prev) => ({ ...prev, [item.id]: "error" }));
      return;
    }
    setApproveState((prev) => ({ ...prev, [item.id]: "busy" }));
    try {
      await ApiClient.rejectClassMember(classId, memberId);
      setApproveState((prev) => ({ ...prev, [item.id]: "rejected" }));
      openItem(item);
    } catch {
      setApproveState((prev) => ({ ...prev, [item.id]: "error" }));
    }
  };

  // Lời mời lớp gửi tự động lúc tạo tài khoản: bấm là gửi yêu cầu tham gia (lớp riêng tư → chờ giáo viên duyệt).
  const joinFromInvite = async (item: AppNotification) => {
    const code = item.link?.split("/").filter(Boolean).pop() || "";
    setJoinState((prev) => ({ ...prev, [item.id]: "busy" }));
    try {
      await ApiClient.joinClass({ code });
      setJoinState((prev) => ({ ...prev, [item.id]: "sent" }));
      openItem(item);
    } catch {
      setJoinState((prev) => ({ ...prev, [item.id]: "error" }));
    }
  };

  const load = useCallback(() => {
    setLoading(true);
    void ApiClient.getNotifications()
      .then((data) => {
        setItems(data.notifications);
        setUnread(data.unread);
        if (data.settings) setSettings(data.settings);
        window.dispatchEvent(new Event("haechivn:notifications-updated"));
      })
      .catch(() => undefined)
      .finally(() => setLoading(false));
    getReminderState().then(setPushState).catch(() => undefined);
  }, []);

  useEffect(() => {
    if (!currentUser) return;
    load();
  }, [currentUser, load]);

  const markAll = async () => {
    setBusy(true);
    try {
      const data = await ApiClient.markNotificationsRead({ all: true });
      setItems(data.notifications);
      setUnread(data.unread);
      window.dispatchEvent(new Event("haechivn:notifications-updated"));
    } catch {
      /* bỏ qua lỗi mạng, người dùng bấm lại được */
    } finally {
      setBusy(false);
    }
  };

  const openItem = (item: AppNotification) => {
    if (item.readAt) return;
    void ApiClient.markNotificationsRead({ id: item.id })
      .then((data) => {
        setItems(data.notifications);
        setUnread(data.unread);
        window.dispatchEvent(new Event("haechivn:notifications-updated"));
      })
      .catch(() => undefined);
  };

  const toggleEmail = async () => {
    if (!settings || emailBusy) return;
    setEmailBusy(true);
    try {
      const next = await ApiClient.updateNotificationSettings({ emailNotifications: !settings.emailNotifications });
      setSettings(next);
    } catch {
      /* bỏ qua lỗi mạng, người dùng bấm lại được */
    } finally {
      setEmailBusy(false);
    }
  };

  const togglePush = async () => {
    if (pushBusy) return;
    setPushBusy(true);
    setPushError("");
    setTestMsg("");
    try {
      setPushState(pushState === "on" ? await disableReminder() : await enableReminder());
      const data = await ApiClient.getNotifications();
      if (data.settings) setSettings(data.settings);
    } catch (error) {
      setPushError(error instanceof Error ? error.message : "Không đổi được cài đặt thông báo.");
    } finally {
      setPushBusy(false);
    }
  };

  const sendTest = async () => {
    if (testBusy) return;
    setTestBusy(true);
    setPushError("");
    setTestMsg("");
    try {
      await sendTestReminder();
      setTestMsg("Đã gửi thông báo thử — kiểm tra thanh thông báo trên điện thoại.");
    } catch (error) {
      setPushError(error instanceof Error ? error.message : "Không gửi được thông báo thử.");
    } finally {
      setTestBusy(false);
    }
  };

  const pushStatus = pushState === "on"
    ? "Đang bật trên trình duyệt này"
    : pushState === "denied"
      ? "Trình duyệt đang chặn thông báo. Mở cài đặt trình duyệt để bật lại."
      : pushState === "ios-install"
        ? "Thêm HaechiVN vào màn hình chính để nhận thông báo trên iPhone."
        : pushState === "unsupported"
          ? "Trình duyệt này không hỗ trợ thông báo đẩy."
          : "Chưa bật thông báo trên trình duyệt này";

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-3xl space-y-4 pb-24">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-baseline gap-2">
            <h1 className="text-xl font-black text-white">Thông báo</h1>
            {unread > 0 && <span className="text-xs font-bold text-sky-400">{unread} chưa đọc</span>}
          </div>
          {currentUser && (
            <div className="flex shrink-0 items-center gap-1">
              {unread > 0 && (
                <button
                  type="button"
                  onClick={markAll}
                  disabled={busy}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-xl px-3 text-xs font-black text-sky-400 transition-colors hover:bg-white/5 disabled:opacity-60"
                >
                  {busy ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <CheckCheck className="h-4 w-4" />}
                  Đọc tất cả
                </button>
              )}
              <button
                type="button"
                onClick={load}
                aria-label="Tải lại thông báo"
                title="Tải lại"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl text-slate-300 transition-colors hover:bg-white/5"
              >
                <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
              </button>
            </div>
          )}
        </div>

        {!currentUser ? (
          <div className="rounded-2xl border border-[#1e3466] bg-[#0f1b38] p-6 text-center">
            <p className="text-sm font-bold text-white">Đăng nhập để xem thông báo</p>
            <button
              type="button"
              onClick={() => handleOpenAuth(false)}
              className="mt-3 rounded-xl bg-sky-700 px-4 py-2 text-xs font-black text-white transition-colors hover:bg-sky-600"
            >
              Đăng nhập
            </button>
          </div>
        ) : loading ? (
          <p className="py-8 text-center text-xs font-bold text-slate-200">Đang tải thông báo…</p>
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-[#1e3466] bg-[#0f1b38] p-8 text-center">
            <Bell className="mx-auto h-6 w-6 text-slate-400" />
            <p className="mt-2 text-xs font-semibold text-slate-200">Chưa có thông báo nào.</p>
          </div>
        ) : (
          <div className="divide-y divide-white/10 overflow-hidden rounded-2xl border border-[#1e3466] bg-[#0f1b38]">
            {items.map((item) => {
              const Icon = kindIcon(item.kind);
              const content = (
                <div className="flex items-start gap-3 p-4">
                  <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${item.readAt ? "text-slate-400" : "text-sky-400"}`} />
                  <div className="min-w-0 flex-1">
                    <p className={`text-sm text-white ${item.readAt ? "font-bold" : "font-black"}`}>{item.title}</p>
                    {item.body && <p className="mt-0.5 text-[13px] font-medium leading-5 text-slate-200">{item.body}</p>}
                    <p className="mt-1 text-xs font-semibold text-slate-400">{formatTime(item.createdAt)}</p>
                  </div>
                  {!item.readAt && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sky-500" aria-label="Chưa đọc" />}
                </div>
              );
              const isBadge = item.kind === "achievement" && Boolean(item.link?.includes("claim="));
              const badgeBlock = isBadge ? (
                <div className="-mt-1 pb-4 pl-12 pr-4 sm:mt-0 sm:shrink-0 sm:py-4 sm:pl-0 sm:text-right">
                  {item.resolved === "claimed" && badgeState[item.id] !== "done" ? (
                    <p className="text-xs font-bold text-slate-400">Đã nhận huy hiệu này.</p>
                  ) : badgeState[item.id] === "done" ? (
                    <p className="text-xs font-black text-amber-300">Đã nhận huy hiệu{typeof badgeGems[item.id] === "number" ? ` +${badgeGems[item.id]} ngọc` : ""}.</p>
                  ) : (
                    <button
                      type="button"
                      onClick={() => void claimBadge(item)}
                      disabled={badgeState[item.id] === "busy"}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 min-h-10 px-3 text-xs font-black text-slate-900 transition-colors hover:bg-amber-400 disabled:opacity-60"
                    >
                      {badgeState[item.id] === "busy" ? <LoaderCircle className="h-3.5 w-3.5 animate-spin" /> : <Award className="h-3.5 w-3.5" />}
                      Nhận huy hiệu
                    </button>
                  )}
                  {badgeState[item.id] === "error" && (
                    <p className="mt-1 text-xs font-bold text-rose-300">Không nhận được, mở trang Thành tích để thử lại.</p>
                  )}
                </div>
              ) : null;
              const isJoinRequest = item.kind === "class_join_request";
              const canApprove = (() => {
                if (!isJoinRequest) return false;
                try {
                  const url = new URL(item.link || "", "https://haechivn.com");
                  return Boolean(url.searchParams.get("classId") && url.searchParams.get("member"));
                } catch { return false; }
              })();
              const joinRequest = isJoinRequest ? (
                <div className="-mt-1 pb-4 pl-12 pr-4 sm:mt-0 sm:shrink-0 sm:py-4 sm:pl-0 sm:text-right">
                  {approveState[item.id] === "rejected" ? (
                    <p className="text-xs font-bold text-slate-400">Đã từ chối yêu cầu.</p>
                  ) : approveState[item.id] === "done" || item.resolved === "approved" ? (
                    <p className="text-xs font-black text-emerald-300">Đã duyệt học viên vào lớp.</p>
                  ) : item.resolved === "closed" ? (
                    <p className="text-xs font-bold text-slate-400">Yêu cầu này đã được xử lý.</p>
                  ) : !canApprove ? (
                    <Link href={item.link || "#"} onClick={() => openItem(item)} className="inline-flex min-h-10 items-center rounded-xl border border-[#1e3466] px-3 text-xs font-black text-sky-400 transition-colors hover:bg-white/5">
                      Mở lớp để duyệt
                    </Link>
                  ) : (
                    <div className="flex gap-2 sm:justify-end">
                      <button
                        type="button"
                        onClick={() => void rejectFromNotification(item)}
                        disabled={approveState[item.id] === "busy"}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-rose-600 px-3 text-xs font-black text-white transition-colors hover:bg-rose-500 disabled:opacity-60"
                      >
                        <UserX className="h-3.5 w-3.5" />
                        Từ chối
                      </button>
                      <button
                        type="button"
                        onClick={() => void approveFromNotification(item)}
                        disabled={approveState[item.id] === "busy"}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-emerald-600 px-3 text-xs font-black text-white transition-colors hover:bg-emerald-500 disabled:opacity-60"
                      >
                        {approveState[item.id] === "busy" ? <LoaderCircle className="h-3.5 w-3.5 animate-spin" /> : <UserCheck className="h-3.5 w-3.5" />}
                        Duyệt
                      </button>
                    </div>
                  )}
                  {approveState[item.id] === "error" && (
                    <p className="mt-1 text-xs font-bold text-rose-300">Không xử lý được, mở lớp để duyệt thủ công.</p>
                  )}
                </div>
              ) : null;
              const isInvite = item.kind === "class_suggest";
              const invite = isInvite ? (
                <div className="-mt-1 pb-4 pl-12 pr-4 sm:mt-0 sm:shrink-0 sm:py-4 sm:pl-0 sm:text-right">
                  {joinState[item.id] === "sent" ? (
                    <p className="text-xs font-black text-emerald-300">Đã gửi yêu cầu, chờ giáo viên duyệt.</p>
                  ) : (
                    <button
                      type="button"
                      onClick={() => void joinFromInvite(item)}
                      disabled={joinState[item.id] === "busy"}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-sky-700 min-h-10 px-3 text-xs font-black text-white transition-colors hover:bg-sky-600 disabled:opacity-60"
                    >
                      {joinState[item.id] === "busy" && <LoaderCircle className="h-3.5 w-3.5 animate-spin" />}
                      Tham gia lớp
                    </button>
                  )}
                  {joinState[item.id] === "error" && (
                    <p className="mt-1 text-xs font-bold text-rose-300">Không gửi được yêu cầu, thử lại sau.</p>
                  )}
                </div>
              ) : null;
              return (isInvite || isJoinRequest || isBadge) ? (
                <div key={item.id} className={`flex flex-col sm:flex-row sm:items-center ${item.readAt ? "" : "bg-sky-500/10"}`}>
                  {(isJoinRequest || isBadge) && item.link ? (
                    <Link href={item.link} onClick={() => openItem(item)} className="block min-w-0 flex-1 hover:bg-white/5">
                      {content}
                    </Link>
                  ) : <div className="min-w-0 flex-1">{content}</div>}
                  {invite || joinRequest || badgeBlock}
                </div>
              ) : item.link ? (
                <Link key={item.id} href={item.link} onClick={() => openItem(item)} className={`block hover:bg-white/5 ${item.readAt ? "" : "bg-sky-500/10"}`}>
                  {content}
                </Link>
              ) : (
                <button key={item.id} type="button" onClick={() => openItem(item)} className={`block w-full cursor-pointer text-left ${item.readAt ? "" : "bg-sky-500/10"}`}>
                  {content}
                </button>
              );
            })}
          </div>
        )}

        {currentUser && (
          <section aria-labelledby="notify-settings" className="space-y-2 pt-2">
          <h2 id="notify-settings" className="px-1 text-xs font-black text-slate-400">Cài đặt nhận thông báo</h2>
          <div className="divide-y divide-white/10 rounded-2xl border border-[#1e3466] bg-[#0f1b38]">
            <div className="flex flex-wrap items-center gap-3 p-4">
              <BellRing className="h-5 w-5 shrink-0 text-sky-400" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-black text-white">Thông báo đẩy trên trình duyệt</p>
                <p className="mt-0.5 text-xs font-semibold text-slate-300">{pushStatus}</p>
                {testMsg && <p className="mt-0.5 text-xs font-bold text-emerald-300">{testMsg}</p>}
                {pushError && <p className="mt-0.5 text-xs font-bold text-rose-300">{pushError}</p>}
              </div>
              {pushState === "on" && (
                <button
                  type="button"
                  onClick={() => void sendTest()}
                  disabled={testBusy || pushBusy}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#1e3466] bg-[#0f1b38] min-h-10 px-3 text-xs font-black text-slate-200 transition-colors hover:bg-white/5 disabled:opacity-60"
                >
                  {testBusy && <LoaderCircle className="h-3.5 w-3.5 animate-spin" />}
                  Gửi thử
                </button>
              )}
              {(pushState === "on" || pushState === "off") && (
                <button
                  type="button"
                  onClick={() => void togglePush()}
                  disabled={pushBusy}
                  className={`inline-flex items-center gap-1.5 rounded-xl min-h-10 px-3 text-xs font-black transition-colors disabled:opacity-60 ${
                    pushState === "on"
                      ? "border border-[#1e3466] bg-[#0f1b38] text-slate-200 hover:bg-white/5"
                      : "bg-sky-700 text-white hover:bg-sky-600"
                  }`}
                >
                  {pushBusy && <LoaderCircle className="h-3.5 w-3.5 animate-spin" />}
                  {pushState === "on" ? "Tắt" : "Bật thông báo"}
                </button>
              )}
            </div>
            {canUseEmail && (
              <div className="flex flex-wrap items-center gap-3 p-4">
              <Mail className="h-5 w-5 shrink-0 text-sky-400" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-black text-white">Thông báo qua email</p>
                <p className="mt-0.5 text-xs font-semibold text-slate-300">
                  Nhận tin quan trọng, nhắc học và cập nhật lớp qua email đã xác minh.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings?.emailNotifications !== false}
                aria-label="Bật hoặc tắt thông báo email"
                onClick={() => void toggleEmail()}
                disabled={emailBusy || !settings}
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition disabled:opacity-60 ${
                  settings?.emailNotifications !== false
                    ? "border-emerald-500 bg-emerald-500/25"
                    : "border-slate-600 bg-slate-800"
                }`}
              >
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full bg-white transition ${
                    settings?.emailNotifications !== false ? "translate-x-6" : "translate-x-1"
                  }`}
                >
                  {emailBusy && <LoaderCircle className="h-3 w-3 animate-spin text-slate-700" />}
                </span>
              </button>
            </div>
            )}
          </div>
          </section>
        )}
      </div>
    </AppShell>
  );
}
