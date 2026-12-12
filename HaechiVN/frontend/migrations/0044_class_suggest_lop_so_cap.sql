-- Lớp 78D40A68 đổi tên thành "Lớp Sơ cấp": lời mời tự động cho tài khoản mới và lời mời đã gửi dùng tên mới.
DROP TRIGGER IF EXISTS users_class_suggest;
CREATE TRIGGER users_class_suggest AFTER INSERT ON users
WHEN EXISTS (SELECT 1 FROM classrooms WHERE code = '78D40A68')
BEGIN
  INSERT INTO notifications (id, user_id, kind, title, body, link)
  VALUES (
    'ntf_suggest_' || NEW.id,
    NEW.id,
    'class_suggest',
    'Lời mời vào Lớp Sơ cấp',
    'Lớp mở cho người mới: học bộ Từ vựng Sơ cấp, làm bài tập và xếp hạng theo tuần. Bấm Tham gia, giáo viên duyệt yêu cầu là bạn vào học được.',
    '/classes/78D40A68'
  );
END;
-- Lời mời đã gửi trước đó đổi sang tên mới.
UPDATE notifications
SET title = 'Lời mời vào Lớp Sơ cấp',
    body = 'Lớp mở cho người mới: học bộ Từ vựng Sơ cấp, làm bài tập và xếp hạng theo tuần. Bấm Tham gia, giáo viên duyệt yêu cầu là bạn vào học được.'
WHERE kind = 'class_suggest' AND link = '/classes/78D40A68';
