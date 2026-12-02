-- Kênh thông báo: email + tuỳ chọn nhận của người dùng.
ALTER TABLE users ADD COLUMN email_notifications INTEGER NOT NULL DEFAULT 1;
ALTER TABLE users ADD COLUMN notification_token TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS idx_users_notification_token
  ON users(notification_token) WHERE notification_token IS NOT NULL;

UPDATE users SET email_notifications = 1 WHERE email_notifications IS NULL;
UPDATE users SET notification_token = lower(hex(randomblob(16))) WHERE notification_token IS NULL;

-- Chi tiết kênh đã gửi cho mỗi chiến dịch.
ALTER TABLE notification_broadcasts ADD COLUMN channels TEXT;
ALTER TABLE notification_broadcasts ADD COLUMN email_total INTEGER NOT NULL DEFAULT 0;
ALTER TABLE notification_broadcasts ADD COLUMN email_sent INTEGER NOT NULL DEFAULT 0;
ALTER TABLE notification_broadcasts ADD COLUMN email_failed INTEGER NOT NULL DEFAULT 0;
