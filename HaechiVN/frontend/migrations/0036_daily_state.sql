-- Hạn mức Mới/Ôn mỗi ngày + tiến độ hôm nay theo tài khoản (JSON), để đổi máy vẫn giữ. Trước đây chỉ ở localStorage.
ALTER TABLE users ADD COLUMN daily_state TEXT;
