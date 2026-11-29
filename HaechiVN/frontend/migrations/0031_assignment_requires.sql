-- Bài tập chỉ mở khi học viên đã hoàn thành bài này (cùng lớp). NULL = mở ngay.
ALTER TABLE class_assignments ADD COLUMN requires_assignment_id TEXT;
