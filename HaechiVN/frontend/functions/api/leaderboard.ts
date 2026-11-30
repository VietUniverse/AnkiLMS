import { Env, jsonResponse, errorResponse, authenticateRequest, refreshUserStreaks } from "./_utils";

type PeriodKey = "day" | "week" | "month";
type Range = { from: string; to: string };

interface VocabRow {
  id: string;
  name: string;
  avatar_url?: string | null;
  level?: number;
  vocab_total?: number;
  vocab_today?: number;
}

const PERIOD_LABEL: Record<PeriodKey, string> = {
  day: "hôm nay",
  week: "7 ngày qua",
  month: "30 ngày qua",
};

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function vnToday(): string {
  return new Date(Date.now() + 7 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

function shiftDays(iso: string, days: number): string {
  const date = new Date(`${iso}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

/**
 * Khoảng ngày người xem chọn. Ưu tiên from/to; không có thì suy ra từ period cũ
 * (day/week/month) để client bản cũ vẫn chạy.
 */
function resolveRange(params: URLSearchParams): Range {
  const from = params.get("from");
  const to = params.get("to");
  if (from && to && DATE_RE.test(from) && DATE_RE.test(to) && from <= to) return { from, to };

  const today = vnToday();
  const period = params.get("period");
  if (period === "week") return { from: shiftDays(today, -6), to: today };
  if (period === "month") return { from: shiftDays(today, -29), to: today };
  return { from: today, to: today };
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
  try {
    const { env, request } = context;
    if (!await authenticateRequest(request, env)) return errorResponse("Đăng nhập để xem bảng xếp hạng.", 401);

    const params = new URL(request.url).searchParams;
    const { from, to } = resolveRange(params);
    const sort = params.get("sort") === "streak" ? "streak" : "xp";
    const today = vnToday();
    const yesterday = shiftDays(today, -1);

    // Chuỗi chỉ còn sống khi có điểm danh hôm nay hoặc hôm qua. Người bỏ học
    // lâu ngày bị đưa về 0 và biến mất khỏi bảng streak thay vì giữ streak cũ.
    if (sort === "streak") {
      await env.DB.prepare(
        `UPDATE users SET streak = 0
         WHERE streak > 0 AND NOT EXISTS (
           SELECT 1 FROM checkins c WHERE c.user_id = users.id AND c.checkin_date >= ?
         )`,
      ).bind(yesterday).run();
    }

    // XP kiếm trong kỳ = điểm danh + các phiên học (đã ghi nhận phía server).
    // Streak không lấy từ khoảng ngày đã chọn: nó là chuỗi liên tiếp đang giữ.

    const topUsers = await env.DB.prepare(
      `SELECT * FROM (
         SELECT u.id, u.name, u.avatar_url, u.level, u.role AS role, u.is_vip AS is_vip,
                COALESCE((SELECT SUM(c.xp_earned) FROM checkins c WHERE c.user_id = u.id AND c.checkin_date BETWEEN ? AND ?), 0)
                + COALESCE((SELECT SUM(s.xp_earned) FROM study_sessions s WHERE s.user_id = u.id AND date(s.created_at, '+7 hours') BETWEEN ? AND ?), 0) AS xp,
                u.streak AS streak
         FROM users u
       )
       WHERE xp > 0
       ORDER BY xp DESC, name ASC
       LIMIT 20`,
    ).bind(from, to, from, to).all();

    // Xếp hạng Từ vựng: chỉ quét thẻ có last_review trong khoảng thời gian đã chọn để tiết kiệm row reads
    const vocabulary = await env.DB.prepare(
      `SELECT u.id, u.name, u.avatar_url, u.level, u.role AS role, u.is_vip AS is_vip,
              COUNT(*) AS vocab_total,
              SUM(CASE WHEN cs.last_review = date('now', '+7 hours') THEN 1 ELSE 0 END) AS vocab_today
       FROM card_states cs
       JOIN users u ON u.id = cs.user_id
       WHERE cs.last_review BETWEEN ? AND ? AND cs.reps > 0
       GROUP BY u.id
       ORDER BY vocab_total DESC, vocab_today DESC, u.name ASC
       LIMIT 20`,
    ).bind(from, to).all<VocabRow>();

    const rows = topUsers.results || [];
    const vocabRows = vocabulary.results || [];
    let boardRows: any[] = rows;

    if (sort === "streak") {
      const active = await env.DB.prepare(
        `SELECT u.id, u.name, u.avatar_url, u.level, u.role, u.is_vip
         FROM users u
         WHERE EXISTS (
           SELECT 1 FROM checkins c WHERE c.user_id = u.id AND c.checkin_date >= ?
         )
         ORDER BY u.streak DESC, u.name ASC
         LIMIT 100`,
      ).bind(yesterday).all();
      const activeRows = active.results || [];
      const current = await refreshUserStreaks(env, activeRows.map((row: any) => String(row.id)));
      boardRows = activeRows
        .map((row: any) => ({ ...row, streak: current.get(String(row.id)) ?? 0 }))
        .filter((row: any) => row.streak > 0)
        .sort((a: any, b: any) => b.streak - a.streak || String(a.name).localeCompare(String(b.name)))
        .slice(0, 20);
    }

    return jsonResponse({
      from,
      to,
      periodLabel: from === to && to === today ? PERIOD_LABEL.day : `${from} → ${to}`,
      leaderboard: boardRows.map(({ role, is_vip, ...row }: any) => ({
        ...row,
        vip: Number(is_vip) === 1 || role === "admin",
        streak: Number(row.streak) || 0,
      })),
      vocabulary: vocabRows.map((row) => ({
        id: String(row.id),
        name: row.name,
        avatar_url: row.avatar_url ?? null,
        level: row.level ?? 1,
        vip: Number((row as VocabRow & { is_vip?: number }).is_vip) === 1 || (row as VocabRow & { role?: string }).role === "admin",
        vocab_total: Number(row.vocab_total) || 0,
        vocab_today: Number(row.vocab_today) || 0,
      })),
    });
  } catch (e: any) {
    return errorResponse("Lỗi lấy bảng xếp hạng: " + e.message, 500);
  }
};

export const onRequestOptions: PagesFunction = async () => {
  return jsonResponse({}, 200);
};
