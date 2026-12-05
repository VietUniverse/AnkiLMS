-- Tự xoá tài khoản: đánh dấu thời điểm yêu cầu, sau 30 ngày cron (workers/review-reminder) mới xoá hẳn.
-- Đăng nhập lại trong 30 ngày thì huỷ (createSession đặt lại NULL).
ALTER TABLE users ADD COLUMN deletion_requested_at TEXT;

CREATE INDEX IF NOT EXISTS idx_users_deletion_requested_at
  ON users(deletion_requested_at) WHERE deletion_requested_at IS NOT NULL;
