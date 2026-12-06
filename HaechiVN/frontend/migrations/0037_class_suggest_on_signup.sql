-- Lời mời vào lớp Tiếng Hàn Tổng Hợp 1 gửi một lần cho mỗi tài khoản mới tạo.
-- Đặt ở trigger để mọi đường đăng ký (Google OAuth, email/mật khẩu, sau này thêm cách khác) đều nhận,
-- không phải nhớ gọi ở từng endpoint. Lớp bị xoá thì không gửi lời mời trỏ vào link chết.
CREATE TRIGGER users_class_suggest AFTER INSERT ON users
WHEN EXISTS (SELECT 1 FROM classrooms WHERE code = '78D40A68')
BEGIN
  INSERT INTO notifications (id, user_id, kind, title, body, link)
  VALUES (
    'ntf_suggest_' || NEW.id,
    NEW.id,
    'class_suggest',
    'Lời mời vào lớp Tiếng Hàn Tổng Hợp 1',
    'Lớp mở cho người mới: bài giảng, bài tập và xếp hạng theo tuần. Bấm Tham gia, giáo viên duyệt yêu cầu là bạn vào học được.',
    '/classes/78D40A68'
  );
END;
