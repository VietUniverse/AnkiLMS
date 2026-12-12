-- Mỗi người thêm một bộ thẻ Explore vào Kho thẻ được ghi một dòng; cột Tải trên /explore đếm số người đã thêm.
CREATE TABLE IF NOT EXISTS explore_deck_adds (
  deck_id TEXT NOT NULL,
  user_id TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (deck_id, user_id)
);
