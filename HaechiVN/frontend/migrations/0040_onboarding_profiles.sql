-- Khảo sát lúc mới vào (trang /welcome): vai trò, mục tiêu, trình độ, thời gian học, khó khăn.
-- Mỗi người một dòng; làm lại thì ghi đè. skipped = 1 khi người dùng bỏ qua khảo sát.
CREATE TABLE IF NOT EXISTS onboarding_profiles (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('learner', 'teacher')),
  answers TEXT NOT NULL DEFAULT '{}',
  skipped INTEGER NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
