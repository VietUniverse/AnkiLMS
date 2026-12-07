// Câu hỏi khảo sát ở trang /welcome. Dùng chung cho giao diện và API (API kiểm đáp án theo đúng danh sách này).

export type SurveyRole = "learner" | "teacher";

export interface SurveyQuestion {
  key: string;
  title: string;
  multi: boolean;
  options: { value: string; label: string }[];
}

export const GOALS: SurveyQuestion = {
  key: "goals", title: "Bạn học tiếng Hàn để làm gì?", multi: true,
  options: [
    { value: "communication", label: "Giao tiếp trong cuộc sống" },
    { value: "topik", label: "Thi chứng chỉ TOPIK" },
    { value: "vocabulary", label: "Mở rộng vốn từ" },
    { value: "university", label: "Du học, học đại học ở Hàn" },
    { value: "work", label: "Công việc, sự nghiệp" },
    { value: "zero", label: "Bắt đầu từ con số 0" },
  ],
};

export const LEARNER_PROFILE: SurveyQuestion[] = [
  { key: "level", title: "Trình độ hiện tại", multi: false, options: [
    { value: "new", label: "Mới bắt đầu" }, { value: "beginner", label: "Sơ cấp" }, { value: "intermediate", label: "Trung cấp" },
    { value: "advanced", label: "Cao cấp" }, { value: "unsure", label: "Chưa chắc" },
  ] },
  { key: "daily", title: "Mỗi ngày bạn dành được bao lâu?", multi: false, options: [
    { value: "5-10", label: "5–10 phút" }, { value: "15-20", label: "15–20 phút" }, { value: "30-60", label: "30–60 phút" }, { value: "60+", label: "Trên 60 phút" },
  ] },
  { key: "struggles", title: "Khó khăn lớn nhất của bạn", multi: true, options: [
    { value: "forget", label: "Học từ mới nhưng nhanh quên" }, { value: "habit", label: "Khó duy trì thói quen" },
    { value: "next", label: "Không biết học gì tiếp" }, { value: "grammar", label: "Khó hiểu ngữ pháp" },
    { value: "listening", label: "Nghe không hiểu" }, { value: "speaking", label: "Chưa tự tin giao tiếp" },
    { value: "materials", label: "Thiếu tài liệu, phương pháp" }, { value: "topik", label: "Khó đạt mục tiêu TOPIK" },
  ] },
  { key: "topik", title: "Bạn đã có TOPIK chưa?", multi: false, options: [
    { value: "none", label: "Chưa có" },
    ...[1, 2, 3, 4, 5, 6].map((n) => ({ value: String(n), label: `TOPIK ${n}` })),
  ] },
];

export const TEACHER_PROFILE: SurveyQuestion[] = [
  { key: "students", title: "Bạn đang dạy khoảng bao nhiêu học viên?", multi: false, options: [
    { value: "1-10", label: "1–10" }, { value: "11-30", label: "11–30" }, { value: "31-100", label: "31–100" }, { value: "100+", label: "Trên 100" },
  ] },
  { key: "format", title: "Bạn dạy theo hình thức nào?", multi: false, options: [
    { value: "offline", label: "Trực tiếp" }, { value: "online", label: "Trực tuyến" }, { value: "both", label: "Cả hai" },
  ] },
  { key: "needs", title: "Bạn cần HaechiVN hỗ trợ gì?", multi: true, options: [
    { value: "assign", label: "Giao bài từ vựng" }, { value: "track", label: "Theo dõi ai học đều" },
    { value: "materials", label: "Bộ thẻ có sẵn theo giáo trình" }, { value: "motivate", label: "Tạo động lực cho lớp" },
  ] },
];

export type SurveyAnswers = Record<string, string | string[]>;

/** Giữ lại đúng đáp án hợp lệ theo vai trò; bỏ mọi khoá hay giá trị lạ (dùng ở API, không tin dữ liệu gửi lên). */
export function cleanAnswers(role: SurveyRole, raw: unknown): SurveyAnswers {
  const input = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const questions = role === "teacher" ? TEACHER_PROFILE : [GOALS, ...LEARNER_PROFILE];
  const out: SurveyAnswers = {};
  for (const q of questions) {
    const allowed = new Set(q.options.map((o) => o.value));
    const value = input[q.key];
    if (q.multi && Array.isArray(value)) {
      const picked = [...new Set(value.filter((v): v is string => typeof v === "string" && allowed.has(v)))];
      if (picked.length) out[q.key] = picked;
    } else if (!q.multi && typeof value === "string" && allowed.has(value)) {
      out[q.key] = value;
    }
  }
  return out;
}

/** Số từ mới mỗi ngày gợi ý theo thời gian học (khoảng 2 phút cho một từ mới kèm phần ôn). */
export const NEW_PER_DAY_BY_DAILY: Record<string, number> = { "5-10": 5, "15-20": 8, "30-60": 15, "60+": 25 };

/** Đã làm hoặc bỏ qua khảo sát /welcome (bộ nhớ đệm trên máy; nguồn thật là bảng onboarding_profiles). */
export const onboardedKey = (userId: string) => `haechivn_onboarded:${userId}`;
