-- Cờ VIP độc lập với quyền admin: chỉ đổi giao diện (viền/tên cầu vồng, chip VIP), không cấp quyền quản trị.
ALTER TABLE users ADD COLUMN is_vip INTEGER NOT NULL DEFAULT 0;
