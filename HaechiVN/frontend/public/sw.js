// Service worker tối thiểu để trình duyệt coi HaechiVN là ứng dụng cài được.
// Không chặn lượt mở trang: trình duyệt tự tải như bình thường, tránh lỗi 503
// do service worker cũ trả trang "mất mạng" khi fetch nội bộ thất bại (gặp ở Brave).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

// Nhắc ôn buổi sáng: push không có nội dung, hỏi máy chủ số thẻ đến hạn rồi mới hiện thông báo.
self.addEventListener("push", (event) => {
  event.waitUntil((async () => {
    let info = { title: "Ôn tập với HaechiVN", body: "Hôm nay có thẻ đang chờ bạn ôn.", url: "/flashcards?review=true", tag: "review-reminder" };
    // Mạng chậm thì sau 6 giây vẫn hiện nội dung mặc định: trình duyệt có thể huỷ push nếu chờ quá lâu.
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    try {
      const sub = await self.registration.pushManager.getSubscription();
      const res = await fetch(`/api/push?summary=1&endpoint=${encodeURIComponent(sub ? sub.endpoint : "")}`, { signal: controller.signal, cache: "no-store" });
      if (res.ok) info = { ...info, ...(await res.json()) };
    } catch { /* mất mạng hoặc quá giờ: dùng nội dung mặc định */ }
    clearTimeout(timer);
    await self.registration.showNotification(info.title, {
      body: info.body,
      icon: "/icons/icon-192.png",
      badge: "/icons/icon-192.png",
      tag: info.tag,
      // Cùng tag thì Android thay thông báo cũ trong im lặng (không rung, không kêu); renotify bắt báo lại.
      renotify: true,
      data: { url: info.url },
    });
  })());
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = new URL((event.notification.data && event.notification.data.url) || "/flashcards?review=true", self.location.origin).href;
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const open = windows.find((client) => new URL(client.url).origin === self.location.origin);
    if (open) {
      await open.focus();
      return open.navigate(url);
    }
    return self.clients.openWindow(url);
  })());
});
