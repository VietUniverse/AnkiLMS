// Worker hẹn giờ riêng (Pages Functions không có cron): mỗi sáng 5h30 giờ Việt Nam
// gửi push nhắc ôn cho người đã bật thông báo. Dùng chung D1 với web.
import { sendDailyReminders, type PushEnv } from "../../functions/api/_webpush";

export default {
  async scheduled(_event: ScheduledEvent, env: PushEnv, ctx: ExecutionContext) {
    ctx.waitUntil(sendDailyReminders(env).then((result) => console.log("review-reminder", result)));
  },
};
