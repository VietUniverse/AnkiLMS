import { Env, authenticateRequest, errorResponse, isSameOriginRequest, jsonResponse } from "./_utils";
import { cleanAnswers, type SurveyRole } from "../../src/lib/onboardingSurvey";

/** GET /api/onboarding — người dùng đã làm (hoặc bỏ qua) khảo sát chưa. */
export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  try {
    const user = await authenticateRequest(request, env);
    if (!user) return errorResponse("Chưa đăng nhập.", 401);
    const row = await env.DB.prepare("SELECT role, answers, skipped FROM onboarding_profiles WHERE user_id = ?")
      .bind(user.id).first<{ role: SurveyRole; answers: string; skipped: number }>();
    return jsonResponse({ profile: row ? { role: row.role, answers: JSON.parse(row.answers || "{}"), skipped: !!row.skipped } : null });
  } catch {
    return errorResponse("Không tải được hồ sơ học tập.", 500);
  }
};

/** POST /api/onboarding — lưu khảo sát. body: { role, answers, skipped? } */
export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!isSameOriginRequest(request)) return errorResponse("Yêu cầu không hợp lệ.", 403);
  try {
    const user = await authenticateRequest(request, env);
    if (!user) return errorResponse("Chưa đăng nhập.", 401);
    const body = (await request.json().catch(() => null)) as { role?: unknown; answers?: unknown; skipped?: unknown } | null;
    const role: SurveyRole = body?.role === "teacher" ? "teacher" : "learner";
    const answers = JSON.stringify(cleanAnswers(role, body?.answers));
    await env.DB.prepare(
      `INSERT INTO onboarding_profiles (user_id, role, answers, skipped) VALUES (?, ?, ?, ?)
       ON CONFLICT(user_id) DO UPDATE SET role = excluded.role, answers = excluded.answers, skipped = excluded.skipped, updated_at = CURRENT_TIMESTAMP`,
    ).bind(user.id, role, answers, body?.skipped === true ? 1 : 0).run();
    return jsonResponse({ success: true });
  } catch {
    return errorResponse("Không lưu được khảo sát.", 500);
  }
};
