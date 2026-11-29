// Service worker tối thiểu để trình duyệt coi HaechiVN là ứng dụng cài được.
// Không lưu bộ nhớ đệm: mọi yêu cầu đều đi thẳng ra mạng nên không bao giờ hiện bản cũ.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
// Chỉ can thiệp khi máy đang offline. Trước đây mọi lượt mở trang đều qua fetch(event.request),
// và lượt mở từ trang khác (link Google, Facebook…) bị Chrome trả lỗi mạng dù server vẫn 200,
// nên người dùng thấy "Không có kết nối mạng". Lúc có mạng thì để trình duyệt tự tải như bình thường.
const offlinePage = () => new Response(
  '<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>HaechiVN</title>'
  + '<body style="font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;color:#1c1917;background:#f8fafc">'
  + '<div style="text-align:center;padding:24px"><p style="font-weight:700;font-size:18px;margin:0 0 6px">Không có kết nối mạng</p>'
  + '<p style="margin:0 0 16px;color:#57534e">Kiểm tra mạng rồi tải lại trang.</p>'
  + '<button onclick="location.reload()" style="font:inherit;font-weight:700;padding:10px 18px;border-radius:12px;border:0;background:#0369a1;color:#fff;cursor:pointer">Tải lại</button></div></body></html>',
  { status: 503, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } },
);
self.addEventListener("fetch", (event) => {
  if (event.request.mode !== "navigate" || new URL(event.request.url).origin !== self.location.origin) return;
  if (self.navigator.onLine !== false) return;
  event.respondWith(fetch(event.request).catch(() => offlinePage()));
});

// Nhắc ôn buổi sáng: push không có nội dung, hỏi máy chủ số thẻ đến hạn rồi mới hiện thông báo.
self.addEventListener("push", (event) => {
  event.waitUntil((async () => {
    let info = { title: "Ôn tập với HaechiVN", body: "Hôm nay có thẻ đang chờ bạn ôn.", url: "/flashcards?review=true" };
    try {
      const sub = await self.registration.pushManager.getSubscription();
      const res = await fetch(`/api/push?summary=1&endpoint=${encodeURIComponent(sub ? sub.endpoint : "")}`);
      if (res.ok) info = { ...info, ...(await res.json()) };
    } catch { /* mất mạng: dùng nội dung mặc định */ }
    await self.registration.showNotification(info.title, {
      body: info.body,
      icon: "/icons/icon-192.png",
      badge: "/icons/icon-192.png",
      tag: "review-reminder",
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
