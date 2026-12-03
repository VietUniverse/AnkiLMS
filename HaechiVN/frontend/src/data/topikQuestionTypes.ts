// Dạng đề TOPIK theo số câu. Cả 12 kỳ trong kho đề (35–102) cùng một cấu trúc nhóm câu, nên mỗi dạng
// lấy đúng các câu đó ở mọi kỳ. Mở bằng /topik/archive?type=<id>.
export type TopikLevelKey = "topik1" | "topik2";
export type TopikSkill = "listening" | "reading";
export type TopikQuestionType = { id: string; level: TopikLevelKey; skill: TopikSkill; from: number; to: number; title: string };

const t = (level: TopikLevelKey, skill: TopikSkill, from: number, to: number, title: string): TopikQuestionType => ({
  id: `${level}-${skill}-${from}-${to}`, level, skill, from, to, title,
});

export const TOPIK_QUESTION_TYPES: TopikQuestionType[] = [
  t("topik1", "listening", 1, 4, "Chọn câu trả lời phù hợp"),
  t("topik1", "listening", 5, 6, "Chọn câu nói tiếp theo"),
  t("topik1", "listening", 7, 10, "Nơi đang diễn ra hội thoại"),
  t("topik1", "listening", 11, 14, "Hội thoại đang nói về gì"),
  t("topik1", "listening", 15, 16, "Chọn tranh đúng"),
  t("topik1", "listening", 17, 21, "Nội dung giống bài nghe"),
  t("topik1", "listening", 22, 24, "Ý chính của người nói"),
  t("topik1", "listening", 25, 30, "Nghe đoạn dài, trả lời 2 câu"),

  t("topik1", "reading", 31, 33, "Câu văn nói về chủ đề gì"),
  t("topik1", "reading", 34, 39, "Điền từ vào chỗ trống"),
  t("topik1", "reading", 40, 42, "Chọn ý không đúng (thông báo, biển)"),
  t("topik1", "reading", 43, 45, "Nội dung giống đoạn văn"),
  t("topik1", "reading", 46, 48, "Ý chính của đoạn văn"),
  t("topik1", "reading", 49, 56, "Đọc đoạn văn, trả lời 2 câu"),
  t("topik1", "reading", 57, 58, "Sắp xếp câu theo thứ tự"),
  t("topik1", "reading", 59, 70, "Đọc đoạn dài, trả lời câu hỏi"),

  t("topik2", "listening", 1, 3, "Chọn tranh hoặc biểu đồ"),
  t("topik2", "listening", 4, 8, "Chọn câu nói tiếp theo"),
  t("topik2", "listening", 9, 12, "Hành động tiếp theo"),
  t("topik2", "listening", 13, 16, "Nội dung giống bài nghe"),
  t("topik2", "listening", 17, 20, "Ý chính của người nói"),
  t("topik2", "listening", 21, 34, "Hội thoại, trả lời 2 câu"),
  t("topik2", "listening", 35, 50, "Bài giảng, phỏng vấn, tin tức"),

  t("topik2", "reading", 1, 2, "Điền ngữ pháp vào chỗ trống"),
  t("topik2", "reading", 3, 4, "Cụm từ gần nghĩa nhất"),
  t("topik2", "reading", 5, 8, "Quảng cáo, biển báo nói về gì"),
  t("topik2", "reading", 9, 12, "Nội dung giống văn bản, biểu đồ"),
  t("topik2", "reading", 13, 15, "Sắp xếp câu theo thứ tự"),
  t("topik2", "reading", 16, 18, "Điền vào chỗ trống"),
  t("topik2", "reading", 19, 24, "Đọc đoạn văn, trả lời 2 câu"),
  t("topik2", "reading", 25, 27, "Giải thích tiêu đề báo"),
  t("topik2", "reading", 28, 31, "Điền vào chỗ trống (đoạn dài)"),
  t("topik2", "reading", 32, 34, "Nội dung giống đoạn văn"),
  t("topik2", "reading", 35, 38, "Chủ đề của đoạn văn"),
  t("topik2", "reading", 39, 41, "Vị trí của câu cho sẵn"),
  t("topik2", "reading", 42, 50, "Đọc văn bản dài, trả lời câu hỏi"),
];

export const findTopikQuestionType = (id: string) => TOPIK_QUESTION_TYPES.find((type) => type.id === id);
