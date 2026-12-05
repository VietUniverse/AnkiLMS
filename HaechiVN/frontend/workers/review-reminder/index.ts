// Worker hẹn giờ riêng (Pages Functions không có cron): mỗi sáng 5h30 giờ Việt Nam
// gửi push nhắc ôn cho người đã bật thông báo, và xoá hẳn tài khoản đã chờ xoá quá 30 ngày. Dùng chung D1/R2 với web.
import { sendDailyReminders, type PushEnv } from "../../functions/api/_webpush";
import { purgeExpiredDeletions } from "../../functions/api/_deleteUser";

export default {
  async scheduled(_event: ScheduledEvent, env: PushEnv & { MEDIA: R2Bucket }, ctx: ExecutionContext) {
    ctx.waitUntil(sendDailyReminders(env).then((result) => console.log("review-reminder", result)));
    ctx.waitUntil(purgeExpiredDeletions(env).then((result) => console.log("account-purge", result)));
  },
};
