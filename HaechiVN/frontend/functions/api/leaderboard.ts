import { Env, jsonResponse, errorResponse, authenticateRequest } from "./_utils";
import { SENTENCE_DECK_IDS, sentenceDeckPlaceholders } from "./_sentenceDecks";

type PeriodKey = "day" | "week" | "month" | "all";
type Range = { from: string; to: string };
type SortKey = "xp" | "streak" | "vocab" | "cards" | "sentences";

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
  week: "tuần này",
  month: "tháng này",
  all: "tất cả",
};

// Mốc đầu của "Tất cả", trước ngày ra mắt app.
const ALL_TIME_FROM = "2020-01-01";
// Kết quả giống nhau với mọi người, nên cache chung 5 phút là đủ.
const CACHE_TTL_SECONDS = 300;
// Vốn từ không theo khoảng ngày và phải quét mọi thẻ chín (~25k dòng), nên cache 1 giờ.
const VOCAB_CACHE_TTL_SECONDS = 3600;
// Số người hiện trên bảng. Truy vấn vẫn lấy đủ mọi người (GROUP BY/ORDER BY phải quét hết dù có LIMIT,
// nên không tốn thêm lượt đọc D1) để tìm hạng của người xem từ cùng một bản cache.
const TOP_SIZE = 50;

type Board = { from: string; to: string; period: PeriodKey; periodLabel: string; leaderboard: Record<string, unknown>[]; vocabulary: Record<string, unknown>[] };

// Cắt còn top 50 và kèm hạng của người xem nếu họ nằm ngoài top.
function forViewer(board: Board, viewerId: string) {
  const list = board.vocabulary.length ? board.vocabulary : board.leaderboard;
  const index = list.findIndex((row) => String(row.id) === viewerId);
  return {
    ...board,
    leaderboard: board.leaderboard.slice(0, TOP_SIZE),
    vocabulary: board.vocabulary.slice(0, TOP_SIZE),
    me: index >= TOP_SIZE ? { ...list[index], rank: index + 1 } : null,
  };
}

function toVocabEntry(row: VocabRow & { role?: string; is_vip?: number }) {
  return {
    id: String(row.id),
    name: row.name,
    avatar_url: row.avatar_url ?? null,
    level: row.level ?? 1,
    vip: Number(row.is_vip) === 1 || row.role === "admin",
    vocab_total: Number(row.vocab_total) || 0,
    vocab_today: Number(row.vocab_today) || 0,
  };
}

function vnToday(): string {
  return new Date(Date.now() + 7 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

function shiftDays(iso: string, days: number): string {
  const date = new Date(`${iso}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

/**
 * Chỉ 4 khoảng cố định để cache luôn trúng. Bỏ qua from/to của client cũ:
 * khoảng tuỳ ý vừa khó cache vừa dễ làm hết lượt đọc D1.
 */
function periodRange(period: PeriodKey): Range {
  const today = vnToday();
  if (period === "day") return { from: today, to: today };
  if (period === "all") return { from: ALL_TIME_FROM, to: today };
  if (period === "month") return { from: `${today.slice(0, 8)}01`, to: today };
  const weekday = (new Date(`${today}T00:00:00Z`).getUTCDay() + 6) % 7;
  return { from: shiftDays(today, -weekday), to: today };
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
  try {
    const { env, request } = context;
    const viewer = await authenticateRequest(request, env);
    if (!viewer) return errorResponse("Đăng nhập để xem bảng xếp hạng.", 401);
    const viewerId = String(viewer.id);

    const params = new URL(request.url).searchParams;
    const rawPeriod = params.get("period");
    const period: PeriodKey = rawPeriod === "day" || rawPeriod === "week" || rawPeriod === "month" || rawPeriod === "all"
      ? rawPeriod
      : "week";
    const rawSort = params.get("sort");
    const sort: SortKey = rawSort === "streak" || rawSort === "vocab" || rawSort === "cards" || rawSort === "sentences" ? rawSort : "xp";
    const standing = sort === "vocab" || sort === "sentences";
    const { from, to } = periodRange(period);
    const today = vnToday();
    const yesterday = shiftDays(today, -1);

    // Cache theo period + sort + ngày, không kèm cookie: tối đa 12 key.
    // Đăng nhập vẫn được kiểm tra trước khi đọc cache.
    const cacheUrl = new URL(request.url);
    cacheUrl.pathname = "/__leaderboard-cache";
    // Vốn từ không theo khoảng ngày: một key cho mọi period.
    // v=2: bản cache chứa cả danh sách, không chỉ 20 người.
    // v=3: vốn từ bỏ thẻ câu, thêm bảng vốn câu.
    // v=4: ẩn tài khoản đang chờ xoá.
    cacheUrl.search = `?period=${standing ? "all" : period}&sort=${sort}&day=${today}&v=4`;
    const cacheRequest = new Request(cacheUrl.toString());
    const edgeCache = (caches as unknown as { default?: Cache }).default;
    if (edgeCache) {
      const hit = await edgeCache.match(cacheRequest);
      if (hit) {
        const cached = await hit.json().catch(() => null) as Board | null;
        if (cached) return jsonResponse(forViewer(cached, viewerId), 200, { "x-lb-cache": "hit" });
      }
    }

    let leaderboard: any[] = [];
    let vocabulary: any[] = [];

    if (sort === "streak") {
      // Chỉ đọc người còn chuỗi sống; người đã đứt bị lọc bởi last_checkin_date.
      const active = await env.DB.prepare(
        `SELECT u.id, u.name, u.avatar_url, u.level, u.role, u.is_vip, u.streak
         FROM users u
         WHERE u.last_checkin_date >= ? AND u.deletion_requested_at IS NULL
         ORDER BY u.streak DESC, u.name ASC`,
      ).bind(yesterday).all();
      leaderboard = (active.results || []).map(({ role, is_vip, ...row }: any) => ({
        ...row,
        vip: Number(is_vip) === 1 || role === "admin",
        streak: Number(row.streak) || 0,
      }));
    } else if (sort === "vocab" || sort === "sentences") {
      // Vốn từ = số từ đã chín: thẻ Review (card_id dương, mỗi từ một thẻ) có khoảng ôn >= 21 ngày, như "mature" của Anki.
      // Từ non hay học xong bỏ quên (học lại thì khoảng ôn tụt) không tính. Cùng định nghĩa với đường "chín" ở biểu đồ vốn từ.
      const vocabularyRows = await env.DB.prepare(
        `SELECT u.id, u.name, u.avatar_url, u.level, u.role AS role, u.is_vip AS is_vip, m.vocab_total
         FROM (
           SELECT user_id, COUNT(*) AS vocab_total FROM card_states
           WHERE state != 'new' AND interval >= 21 AND CAST(card_id AS INTEGER) > 0
             AND deck_id ${sort === "sentences" ? "IN" : "NOT IN"} (${sentenceDeckPlaceholders()})
           GROUP BY user_id
         ) m
         JOIN users u ON u.id = m.user_id AND u.deletion_requested_at IS NULL
         ORDER BY m.vocab_total DESC, u.name ASC`,
      ).bind(...SENTENCE_DECK_IDS).all<VocabRow>();
      vocabulary = (vocabularyRows.results || []).map((row) => toVocabEntry(row));
    } else if (sort === "cards") {
      // Số thẻ (card, không phải từ): mỗi từ có thẻ Review và Typing tính riêng. Đếm thẻ có lần ôn gần nhất trong khoảng,
      // chỉ quét thẻ có last_review trong khoảng nhờ idx_card_states_last_review.
      const cardRows = await env.DB.prepare(
        `SELECT u.id, u.name, u.avatar_url, u.level, u.role AS role, u.is_vip AS is_vip,
                COUNT(*) AS vocab_total,
                SUM(CASE WHEN cs.last_review = date('now', '+7 hours') THEN 1 ELSE 0 END) AS vocab_today
         FROM card_states cs
         JOIN users u ON u.id = cs.user_id AND u.deletion_requested_at IS NULL
         WHERE cs.last_review BETWEEN ? AND ? AND cs.reps > 0
         GROUP BY u.id
         ORDER BY vocab_total DESC, vocab_today DESC, u.name ASC`,
      ).bind(from, to).all<VocabRow>();
      vocabulary = (cardRows.results || []).map((row) => toVocabEntry(row));
    } else {
      // XP = điểm danh + phiên học, gộp một lần theo khoảng ngày thay vì
      // subquery cho từng user.
      const topUsers = await env.DB.prepare(
        `SELECT u.id, u.name, u.avatar_url, u.level, u.role AS role, u.is_vip AS is_vip,
                u.streak AS streak,
                COALESCE(c.xp, 0) + COALESCE(s.xp, 0) AS xp
         FROM users u
         LEFT JOIN (
           SELECT user_id, SUM(xp_earned) AS xp FROM checkins
           WHERE checkin_date BETWEEN ? AND ? GROUP BY user_id
         ) c ON c.user_id = u.id
         LEFT JOIN (
           SELECT user_id, SUM(xp_earned) AS xp FROM study_sessions
           WHERE date(created_at, '+7 hours') BETWEEN ? AND ? GROUP BY user_id
         ) s ON s.user_id = u.id
         WHERE COALESCE(c.xp, 0) + COALESCE(s.xp, 0) > 0 AND u.deletion_requested_at IS NULL
         ORDER BY xp DESC, u.name ASC`,
      ).bind(from, to, from, to).all();
      leaderboard = (topUsers.results || []).map(({ role, is_vip, ...row }: any) => ({
        ...row,
        vip: Number(is_vip) === 1 || role === "admin",
        streak: Number(row.streak) || 0,
      }));
    }

    const payload: Board = {
      from,
      to,
      period,
      periodLabel: PERIOD_LABEL[period],
      leaderboard,
      vocabulary,
    };

    if (edgeCache) {
      const cachedResponse = new Response(JSON.stringify(payload), {
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": `public, max-age=${standing ? VOCAB_CACHE_TTL_SECONDS : CACHE_TTL_SECONDS}`,
        },
      });
      context.waitUntil(edgeCache.put(cacheRequest, cachedResponse));
    }

    return jsonResponse(forViewer(payload, viewerId), 200, { "x-lb-cache": "miss" });
  } catch (e: any) {
    return errorResponse("Lỗi lấy bảng xếp hạng: " + e.message, 500);
  }
};

export const onRequestOptions: PagesFunction = async () => {
  return jsonResponse({}, 200);
};
