-- Mốc đếm hạn "trong N ngày": 'assigned' = lúc học viên nhận bài (giao/vào lớp), 'completed' = lúc học viên xong bài due_anchor_assignment_id.
-- NULL (bài cũ): có điều kiện thì đếm từ lúc xong bài điều kiện, không thì từ lúc nhận bài.
ALTER TABLE class_assignments ADD COLUMN due_anchor TEXT;
ALTER TABLE class_assignments ADD COLUMN due_anchor_assignment_id TEXT;
