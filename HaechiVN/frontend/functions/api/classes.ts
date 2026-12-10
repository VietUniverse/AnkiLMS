import { Env, authenticateRequest, errorResponse, isSameOriginRequest, jsonResponse } from "./_utils";
import { dueAnchorOf, resolveAssignmentDueDate } from "./_dueDate";
import { syncAssignmentProgress } from "./_assignmentProgress";
import { classifyWords, wordStatuses, type WordStateRow } from "./_wordStatus";

type ClassRole = "owner" | "admin" | "staff" | "student";
type ClassVisibility = "public" | "private" | "secret";

const CLASS_VISIBILITIES: ClassVisibility[] = ["public", "private", "secret"];

// Khi chạy `next dev`, /api được chuyển tiếp nên host của Functions khác origin
// của trình duyệt. .dev.vars đặt SITE_URL về localhost để cho phép đúng origin đó.
function isAllowedOrigin(request: Request, env: Env) {
  if (isSameOriginRequest(request)) return true;
  try {
    const siteOrigin = env.SITE_URL ? new URL(env.SITE_URL).origin : "";
    return /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(siteOrigin) && request.headers.get("Origin") === siteOrigin;
  } catch {
    return false;
  }
}

async function getDiscoverClasses(env: Env, userId: string) {
  const rows = await env.DB.prepare(
    `SELECT c.id, c.code, c.name, c.description, c.visibility, c.created_at AS createdAt,
            owner.name AS ownerName,
            (SELECT COUNT(*) FROM classroom_members cm WHERE cm.class_id = c.id AND cm.status = 'approved') AS memberCount,
            mine.status AS myStatus
     FROM classrooms c
     JOIN users owner ON owner.id = c.owner_id
     LEFT JOIN classroom_members mine ON mine.class_id = c.id AND mine.user_id = ?
     WHERE c.visibility IN ('public', 'private')
     ORDER BY CASE c.visibility WHEN 'public' THEN 0 ELSE 1 END, memberCount DESC, c.created_at DESC
     LIMIT 100`,
  ).bind(userId).all<any>();
  return (rows.results || []).map((row: any) => ({
    id: row.id,
    code: row.code,
    name: row.name,
    description: row.description,
    visibility: row.visibility as ClassVisibility,
    createdAt: row.createdAt,
    ownerName: row.ownerName,
    memberCount: row.memberCount || 0,
    myStatus: (row.myStatus || null) as "approved" | "pending" | null,
  }));
}


// `null` = giao cho toàn bộ học viên (kể cả người vào lớp sau).
function parseAssignedUserIds(raw: unknown): string[] | null {
  if (raw === null || raw === undefined || raw === "") return null;
  if (Array.isArray(raw)) {
    const ids = raw.filter((id): id is string => typeof id === "string" && id.length > 0);
    return ids.length ? ids : null;
  }
  try {
    const parsed = JSON.parse(String(raw));
    if (!Array.isArray(parsed)) return null;
    const ids = parsed.filter((id): id is string => typeof id === "string" && id.length > 0);
    return ids.length ? ids : null;
  } catch {
    return null;
  }
}

// `undefined` = không thay đổi (dùng khi update), `null` = cả lớp.
function normalizeAssignedUserIds(value: unknown): string[] | null | undefined {
  if (value === undefined) return undefined;
  if (!Array.isArray(value)) return null;
  const ids = new Set<string>();
  for (const id of value) {
    if (typeof id === "string" && /^[A-Za-z0-9_-]{1,80}$/.test(id)) ids.add(id);
  }
  return ids.size ? Array.from(ids) : null;
}

async function getValidRecipientIds(env: Env, classId: string, ids: string[]) {
  if (!ids.length) return [];
  const placeholders = ids.map(() => "?").join(",");
  const rows = await env.DB.prepare(
    `SELECT cm.user_id AS id FROM classroom_members cm
     JOIN users u ON u.id = cm.user_id
     WHERE cm.class_id = ? AND cm.status = 'approved' AND cm.role = 'student'
       AND u.role = 'student' AND cm.user_id IN (${placeholders})`,
  ).bind(classId, ...ids).all<{ id: string }>();
  return (rows.results || []).map((row) => row.id);
}


async function getClasses(env: Env, userId: string) {
  const memberships = await env.DB.prepare(
    `SELECT c.id, c.code, c.name, c.description, c.visibility, c.owner_id AS ownerId, owner.name AS ownerName,
            c.created_at AS createdAt, mine.status AS myStatus, mine.role AS myRole,
            mine.joined_at AS myJoinedAt, me.role AS myGlobalRole
     FROM classroom_members mine
     JOIN classrooms c ON c.id = mine.class_id
     JOIN users owner ON owner.id = c.owner_id
     JOIN users me ON me.id = mine.user_id
     WHERE mine.user_id = ? ORDER BY c.created_at DESC LIMIT 100`,
  ).bind(userId).all<any>();

  const classes = [];
  for (const cls of memberships.results || []) {
    // Chờ duyệt: chỉ thấy tên lớp, chưa được xem thành viên (có email) hay bài tập.
    const pending = cls.myStatus !== "approved";
    const [membersResult, assignmentsResult] = pending ? [{ results: [] as any[] }, { results: [] as any[] }] : await Promise.all([
      env.DB.prepare(
        `SELECT u.id, u.name, u.email, u.role AS globalRole, cm.role, cm.status, cm.joined_at AS joinedAt,
                u.xp, u.streak, GROUP_CONCAT(CASE WHEN ap.completed_at IS NOT NULL THEN ap.assignment_id END) AS completed
         FROM classroom_members cm JOIN users u ON u.id = cm.user_id
         LEFT JOIN class_assignments ca ON ca.class_id = cm.class_id
         LEFT JOIN assignment_progress ap ON ap.assignment_id = ca.id AND ap.user_id = cm.user_id
         WHERE cm.class_id = ? GROUP BY u.id ORDER BY cm.joined_at ASC`,
      ).bind(cls.id).all<any>(),
      env.DB.prepare(
         `SELECT a.id, a.title, a.deck_name AS deckName, a.due_date AS dueDate,
                a.due_mode AS dueMode, a.duration_days AS durationDays, a.created_at AS createdAt,
                a.assigned_user_ids AS assignedUserIds, a.requires_assignment_id AS requiresId,
                a.due_anchor AS dueAnchor, a.due_anchor_assignment_id AS dueAnchorId,
                a.total_cards AS totalCards, creator.name AS assignedBy,
                p.completed_at AS completedAt, p.reviewed_cards AS reviewedCards,
                p.correct_cards AS correctCards, p.last_studied_at AS lastStudiedAt
         FROM class_assignments a JOIN users creator ON creator.id = a.created_by
         LEFT JOIN assignment_progress p ON p.assignment_id = a.id AND p.user_id = ?
         WHERE a.class_id = ? ORDER BY a.due_date ASC`,
      ).bind(userId, cls.id).all<any>(),
    ]);
    const managerProgress = !pending && ["owner", "admin", "staff"].includes(cls.myRole)
      ? await env.DB.prepare(
          `SELECT p.assignment_id AS assignmentId, u.id AS studentId, u.name AS studentName,
                  p.reviewed_cards AS reviewedCards, p.total_cards AS totalCards,
                  p.correct_cards AS correctCards, p.last_studied_at AS lastStudiedAt,
                  p.completed_at AS completedAt
           FROM assignment_progress p
           JOIN class_assignments a ON a.id = p.assignment_id
           JOIN classroom_members cm ON cm.class_id = a.class_id AND cm.user_id = p.user_id
           JOIN users u ON u.id = p.user_id
           WHERE a.class_id = ? AND cm.status = 'approved' AND cm.role = 'student' AND u.role = 'student'
           ORDER BY u.name COLLATE NOCASE`,
        ).bind(cls.id).all<any>()
      : { results: [] as any[] };
    const members = (membersResult.results || []).map((member: any) => ({
      id: member.id, name: member.name, email: member.email, role: member.role as ClassRole,
      globalRole: member.globalRole as "student" | "teacher" | "admin",
      status: member.status, joinedAt: member.joinedAt, xp: member.xp || 0, streak: member.streak || 0,
      completedAssignments: member.completed ? member.completed.split(",") : [],
    }));
    const isManager = ["owner", "admin", "staff"].includes(cls.myRole);
    // Giáo viên/quản trị không nhận bài tập của lớp, kể cả khi tài khoản đó tham gia với vai trò học viên.
    const canReceiveAssignments = cls.myGlobalRole === "student";
    // Nhưng tài khoản giáo viên/quản trị vẫn phải xem được bài tập để quản lý, không hiện trang trống.
    const canViewAllAssignments = isManager || cls.myGlobalRole === "admin" || cls.myGlobalRole === "teacher";
    const completedAtById = new Map((assignmentsResult.results || []).map((a: any) => [a.id, a.completedAt || null]));
    classes.push({
      id: cls.id, code: cls.code, name: cls.name, description: cls.description,
      visibility: (cls.visibility || "secret") as ClassVisibility,
      ownerId: cls.ownerId, ownerName: cls.ownerName, createdAt: cls.createdAt,
      members, assignments: (assignmentsResult.results || []).map((a: any) => ({
        id: a.id, title: a.title, deckName: a.deckName,
        dueDate: resolveAssignmentDueDate(a, cls.myJoinedAt, (id) => completedAtById.get(id)),
        dueMode: a.dueMode === "duration" ? "duration" : a.dueMode === "none" ? "none" : "date",
        durationDays: a.durationDays || 0,
        assignedUserIds: parseAssignedUserIds(a.assignedUserIds),
        requiresId: a.requiresId || null,
        dueAnchor: dueAnchorOf(a).anchor,
        dueAnchorId: dueAnchorOf(a).anchorId,
        totalCards: a.totalCards || 0, reviewedCards: a.reviewedCards || 0,
        correctCards: a.correctCards || 0, lastStudiedAt: a.lastStudiedAt,
        assignedBy: a.assignedBy, completed: Boolean(a.completedAt),
        completedAt: a.completedAt,
        progress: (managerProgress.results || []).filter((item: any) => item.assignmentId === a.id).map((item: any) => ({
          studentId: item.studentId, studentName: item.studentName,
          reviewedCards: item.reviewedCards || 0, totalCards: item.totalCards || a.totalCards || 0,
          correctCards: item.correctCards || 0, lastStudiedAt: item.lastStudiedAt,
          completed: Boolean(item.completedAt),
        })),
      })).filter((a: any) => canViewAllAssignments || (canReceiveAssignments && (!a.assignedUserIds || a.assignedUserIds.includes(userId)))),
    });
  }
  return classes;
}

// Bài mốc phải cùng lớp và khác chính nó; sai thì bỏ.
async function assignmentInClass(env: Env, classId: string, assignmentId: string, candidate: unknown) {
  if (typeof candidate !== "string" || !candidate || candidate === assignmentId) return null;
  const row = await env.DB.prepare("SELECT id FROM class_assignments WHERE id = ? AND class_id = ?").bind(candidate, classId).first<{ id: string }>();
  return row ? row.id : null;
}

// Đi ngược chuỗi điều kiện để chặn vòng A→B→A (cả hai sẽ kẹt khoá vĩnh viễn).
async function requiresChainHas(env: Env, classId: string, startId: string, targetId: string) {
  let current: string | null = startId;
  const seen = new Set<string>();
  while (current && !seen.has(current)) {
    if (current === targetId) return true;
    seen.add(current);
    const row: { next: string | null } | null = await env.DB.prepare("SELECT requires_assignment_id AS next FROM class_assignments WHERE id = ? AND class_id = ?")
      .bind(current, classId).first<{ next: string | null }>();
    current = row?.next || null;
  }
  return false;
}

// Bài điều kiện phải cùng lớp, khác chính nó và không tạo vòng khoá.
async function validRequiresId(env: Env, classId: string, assignmentId: string, requiresId: unknown) {
  const id = await assignmentInClass(env, classId, assignmentId, requiresId);
  if (!id) return { id: null as string | null, cycle: false };
  if (await requiresChainHas(env, classId, id, assignmentId)) return { id: null as string | null, cycle: true };
  return { id, cycle: false };
}

// Mốc đếm hạn: "completed" cần bài mốc cùng lớp, khác chính nó; sai thì về "assigned".
async function validDueAnchor(env: Env, classId: string, assignmentId: string, anchor: unknown, anchorId: unknown) {
  if (anchor === "completed") {
    const id = await assignmentInClass(env, classId, assignmentId, anchorId);
    if (id) return { anchor: "completed", anchorId: id };
  }
  return { anchor: "assigned", anchorId: null as string | null };
}

async function getMembership(env: Env, classId: string, userId: string) {
  return env.DB.prepare("SELECT role, status, joined_at AS joinedAt FROM classroom_members WHERE class_id = ? AND user_id = ?")
    .bind(classId, userId).first<{ role: ClassRole; status: "approved" | "pending"; joinedAt?: string }>();
}

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const user = await authenticateRequest(request, env);
  if (!user) return errorResponse("Vui lòng đăng nhập để xem lớp học.", 401);
  try {
    const url = new URL(request.url);
    if (url.searchParams.get("discover") === "1") {
      return jsonResponse({ classes: await getDiscoverClasses(env, user.id) });
    }
    const mediaAssignmentId = url.searchParams.get("media");
    const assetId = url.searchParams.get("asset");
    if (mediaAssignmentId || assetId) {
      if (!mediaAssignmentId || !assetId || !/^asg_[a-f0-9]{32}$/i.test(mediaAssignmentId) || !/^[a-f0-9]{32}$/i.test(assetId)) return errorResponse("Tệp media không hợp lệ.", 400);
      const media = await env.DB.prepare(
        `SELECT m.content_type AS contentType FROM class_assignment_media m
         JOIN class_assignments a ON a.id = m.assignment_id
         JOIN classroom_members cm ON cm.class_id = a.class_id AND cm.user_id = ? AND cm.status = 'approved'
         WHERE m.assignment_id = ? AND m.asset_id = ?`,
      ).bind(user.id, mediaAssignmentId, assetId).first<{ contentType: string }>();
      if (!media) return errorResponse("Không tìm thấy tệp media hoặc bạn không thuộc lớp này.", 404);
      const object = await env.MEDIA.get(`class-assignments/${mediaAssignmentId}/${assetId}`);
      if (!object) return errorResponse("Tệp media chưa tải lên hoặc đã bị xóa.", 404);
      return new Response(object.body, { headers: {
        "Content-Type": media.contentType,
        "Content-Length": String(object.size),
        "Cache-Control": "private, max-age=3600",
        "X-Content-Type-Options": "nosniff",
        "Content-Security-Policy": "default-src 'none'; sandbox",
      } });
    }
    return jsonResponse({ classes: await getClasses(env, user.id) });
  } catch {
    return errorResponse("Không thể tải lớp học lúc này.", 500);
  }
};

export const onRequestPut: PagesFunction<Env> = async ({ request, env }) => {
  if (!isAllowedOrigin(request, env)) return errorResponse("Yêu cầu không hợp lệ.", 403);
  const user = await authenticateRequest(request, env);
  if (!user) return errorResponse("Vui lòng đăng nhập để tải media lên.", 401);
  const url = new URL(request.url);
  const classId = url.searchParams.get("classId") || "";
  const assignmentId = url.searchParams.get("assignmentId") || "";
  const assetId = url.searchParams.get("assetId") || "";
  if (!classId || !/^asg_[a-f0-9]{32}$/i.test(assignmentId) || !/^[a-f0-9]{32}$/i.test(assetId)) return errorResponse("Thông tin bài tập hoặc media không hợp lệ.");
  try {
    const [membership, asset] = await Promise.all([
      getMembership(env, classId, user.id),
      env.DB.prepare("SELECT m.size_bytes AS size, m.content_type AS contentType FROM class_assignment_media m JOIN class_assignments a ON a.id = m.assignment_id WHERE m.assignment_id = ? AND m.asset_id = ? AND a.class_id = ?")
        .bind(assignmentId, assetId, classId).first<{ size: number; contentType: string }>(),
    ]);
    if (!membership || membership.status !== "approved" || !["owner", "admin", "staff"].includes(membership.role)) return errorResponse("Chỉ nhân sự được phân quyền trong lớp mới được tải media lên.", 403);
    if (!asset) return errorResponse("Media không nằm trong bài tập này.", 404);
    if (asset.size > 25_000_000) return errorResponse("Dung lượng file vượt giới hạn.", 413);
    if ((request.headers.get("Content-Type") || "").split(";")[0].trim() !== asset.contentType) return errorResponse("Loại file media không khớp.", 415);
    const data = await request.arrayBuffer();
    if (data.byteLength !== asset.size) return errorResponse("Dung lượng file không khớp.", 400);
    await env.MEDIA.put(`class-assignments/${assignmentId}/${assetId}`, data, {
      httpMetadata: { contentType: asset.contentType, cacheControl: "private, max-age=3600" },
    });
    return jsonResponse({ success: true });
  } catch {
    return errorResponse("Không tải được file media lên Cloudflare R2.", 500);
  }
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!isAllowedOrigin(request, env)) return errorResponse("Yêu cầu không hợp lệ.", 403);
  const user = await authenticateRequest(request, env);
  if (!user) return errorResponse("Vui lòng đăng nhập để thao tác với lớp học.", 401);

  let actionName = "";
  try {
    const body = await request.json() as {
      action?: string; name?: string; description?: string; code?: string; classId?: string; level?: string;
      visibility?: string;
      target?: string;
      memberId?: string; role?: string; title?: string; deckName?: string; dueDate?: string;
      dueMode?: string; durationDays?: number; assignedUserIds?: string[] | null;
      assignmentId?: string; xpEarned?: number; cardId?: number; correct?: boolean; requiresId?: string | null; period?: string;
      dueAnchor?: string; dueAnchorId?: string | null;
      deckCards?: { id: number; korean: string; meaning: string; example?: string; pronunciation?: string; deckPath?: string; mediaAssetIds?: string[] }[];
      mediaAssets?: { id: string; filename: string; contentType: string; size: number }[];
    };
    actionName = body.action || "";

    if (body.action === "create") {
      if (!user.is_vip && user.role !== "admin") return errorResponse("Tạo lớp chỉ dành cho tài khoản VIP.", 403);
      const name = typeof body.name === "string" ? body.name.trim() : "";
      const description = typeof body.description === "string" ? body.description.trim() : "";
      const visibility: ClassVisibility = CLASS_VISIBILITIES.includes(body.visibility as ClassVisibility)
        ? (body.visibility as ClassVisibility)
        : "private";
      if (name.length < 2 || name.length > 80 || description.length > 500) return errorResponse("Tên lớp hoặc mô tả không hợp lệ.");
      const id = `cls_${crypto.randomUUID()}`;
      const code = crypto.randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase();
      await env.DB.batch([
        env.DB.prepare("INSERT INTO classrooms (id, code, name, description, owner_id, visibility) VALUES (?, ?, ?, ?, ?, ?)").bind(id, code, name, description, user.id, visibility),
        env.DB.prepare("INSERT INTO classroom_members (class_id, user_id, role, status) VALUES (?, ?, 'owner', 'approved')").bind(id, user.id),
      ]);
      return jsonResponse({ success: true, classes: await getClasses(env, user.id) }, 201);
    }

    if (body.action === "join") {
      const code = typeof body.code === "string" ? body.code.trim().toUpperCase() : "";
      const requestedClassId = typeof body.classId === "string" ? body.classId.trim() : "";
      let classroom: { id: string; code: string; name: string; visibility: ClassVisibility } | null = null;
      if (code) {
        if (!/^[A-F0-9]{8}$/.test(code)) return errorResponse("Mã lớp không hợp lệ.");
        classroom = await env.DB.prepare("SELECT id, code, name, visibility FROM classrooms WHERE code = ?").bind(code).first<{ id: string; code: string; name: string; visibility: ClassVisibility }>();
        if (!classroom) return errorResponse("Không tìm thấy lớp học với mã này.", 404);
      } else if (requestedClassId) {
        classroom = await env.DB.prepare("SELECT id, code, name, visibility FROM classrooms WHERE id = ? AND visibility IN ('public', 'private')")
          .bind(requestedClassId).first<{ id: string; code: string; name: string; visibility: ClassVisibility }>();
        if (!classroom) return errorResponse("Không tìm thấy lớp học công khai hoặc riêng tư này.", 404);
      } else {
        return errorResponse("Vui lòng nhập mã lớp hoặc chọn lớp để tham gia.");
      }
      const existing = await getMembership(env, classroom.id, user.id);
      if (existing) return errorResponse(existing.status === "approved" ? "Bạn đã tham gia lớp này." : "Yêu cầu tham gia đang chờ duyệt.", 409);
      const nextStatus = classroom.visibility === "public" ? "approved" : "pending";
      const writes = [env.DB.prepare("INSERT INTO classroom_members (class_id, user_id, role, status) VALUES (?, ?, 'student', ?)")
        .bind(classroom.id, user.id, nextStatus)];
      if (nextStatus === "pending") {
        const managers = await env.DB.prepare(
          "SELECT user_id FROM classroom_members WHERE class_id = ? AND status = 'approved' AND role IN ('owner', 'admin', 'staff')",
        ).bind(classroom.id).all<{ user_id: string }>();
        for (const manager of managers.results || []) {
          writes.push(env.DB.prepare(
            "INSERT INTO notifications (id, user_id, kind, title, body, link) VALUES (?, ?, 'class_join_request', ?, ?, ?)",
          ).bind(
            `ntf_${crypto.randomUUID()}`,
            manager.user_id,
            `Yêu cầu vào lớp ${classroom.name}`,
            `${user.name || "Học viên"} muốn tham gia lớp ${classroom.name}. Bấm Duyệt để nhận vào lớp.`,
            `/classes/${classroom.code}?classId=${encodeURIComponent(classroom.id)}&member=${encodeURIComponent(user.id)}`,
          ));
        }
      }
      await env.DB.batch(writes);
      return jsonResponse({ success: true, status: nextStatus, classes: await getClasses(env, user.id) });
    }

    if (body.action === "invite") {
      const targetClassId = typeof body.classId === "string" ? body.classId.trim() : "";
      const target = typeof body.target === "string" ? body.target.trim() : "";
      if (!targetClassId || target.length < 2) return errorResponse("Nhập email hoặc tên hiển thị của thành viên.");
      const me = await getMembership(env, targetClassId, user.id);
      if (!me || (me.role !== "owner" && me.role !== "admin" && me.role !== "staff")) {
        return errorResponse("Chỉ giáo viên của lớp mới mời được thành viên.", 403);
      }
      const classroom = await env.DB.prepare("SELECT code, name, visibility FROM classrooms WHERE id = ?")
        .bind(targetClassId)
        .first<{ code: string; name: string; visibility: ClassVisibility }>();
      if (!classroom) return errorResponse("Không tìm thấy lớp học.", 404);
      const invitee = await env.DB.prepare(
        "SELECT id, name FROM users WHERE email = ? COLLATE NOCASE OR name = ? COLLATE NOCASE LIMIT 1",
      )
        .bind(target, target)
        .first<{ id: string; name: string }>();
      if (!invitee) return errorResponse("Không tìm thấy người dùng với email hoặc tên này.", 404);
      if (invitee.id === user.id) return errorResponse("Bạn đã ở trong lớp này.");
      const existing = await getMembership(env, targetClassId, invitee.id);
      if (existing) {
        return errorResponse(existing.status === "approved" ? "Người này đã ở trong lớp." : "Người này đang chờ duyệt.", 409);
      }
      const nextStatus = classroom.visibility === "public" ? "approved" : "pending";
      await env.DB.batch([
        env.DB.prepare("INSERT INTO classroom_members (class_id, user_id, role, status) VALUES (?, ?, 'student', ?)")
          .bind(targetClassId, invitee.id, nextStatus),
        env.DB.prepare(
          "INSERT INTO notifications (id, user_id, kind, title, body, link) VALUES (?, ?, 'class_invite', ?, ?, ?)",
        ).bind(
          `ntf_${crypto.randomUUID()}`,
          invitee.id,
          `Lời mời vào lớp ${classroom.name}`,
          `${user.name || "Giáo viên"} mời bạn tham gia lớp ${classroom.name}.`,
          `/classes/${classroom.code}`,
        ),
      ]);
      return jsonResponse({ success: true, status: nextStatus, classes: await getClasses(env, user.id) });
    }

    if (body.action === "set_visibility") {
      const targetClassId = typeof body.classId === "string" ? body.classId.trim() : "";
      const visibility = body.visibility as ClassVisibility;
      if (!targetClassId || !CLASS_VISIBILITIES.includes(visibility)) return errorResponse("Chế độ hiển thị lớp không hợp lệ.");
      const owner = await env.DB.prepare("SELECT owner_id AS ownerId FROM classrooms WHERE id = ?")
        .bind(targetClassId).first<{ ownerId: string }>();
      if (!owner) return errorResponse("Không tìm thấy lớp học.", 404);
      if (owner.ownerId !== user.id && user.role !== "admin") return errorResponse("Chỉ chủ lớp mới được đổi chế độ hiển thị.", 403);
      await env.DB.prepare("UPDATE classrooms SET visibility = ? WHERE id = ?").bind(visibility, targetClassId).run();
      return jsonResponse({ success: true, classes: await getClasses(env, user.id) });
    }

    if (body.action === "rename") {
      const targetClassId = typeof body.classId === "string" ? body.classId.trim() : "";
      const name = typeof body.name === "string" ? body.name.trim() : "";
      if (!targetClassId || name.length < 2 || name.length > 80) return errorResponse("Tên lớp phải dài 2–80 ký tự.");
      const owner = await env.DB.prepare("SELECT owner_id AS ownerId FROM classrooms WHERE id = ?")
        .bind(targetClassId).first<{ ownerId: string }>();
      if (!owner) return errorResponse("Không tìm thấy lớp học.", 404);
      if (owner.ownerId !== user.id && user.role !== "admin") return errorResponse("Chỉ giáo viên phụ trách lớp mới được đổi tên lớp.", 403);
      await env.DB.prepare("UPDATE classrooms SET name = ? WHERE id = ?").bind(name, targetClassId).run();
      return jsonResponse({ success: true, classes: await getClasses(env, user.id) });
    }

    let classId = typeof body.classId === "string" ? body.classId.trim() : "";
    if (!classId && typeof body.assignmentId === "string" && body.assignmentId.trim()) {
      const foundAsg = await env.DB.prepare("SELECT class_id FROM class_assignments WHERE id = ?")
        .bind(body.assignmentId.trim())
        .first<{ class_id: string }>();
      if (foundAsg?.class_id) classId = foundAsg.class_id;
    }
    if (!classId || classId.length > 100) return errorResponse("Lớp học không hợp lệ.");
    const classroom = await env.DB.prepare("SELECT owner_id FROM classrooms WHERE id = ?").bind(classId).first<{ owner_id: string }>();
    if (!classroom) return errorResponse("Không tìm thấy lớp học.", 404);
    const membership = await getMembership(env, classId, user.id);
    const isSiteAdmin = user.role === "admin";
    // Rời lớp (mọi chế độ hiển thị, cả khi đang chờ duyệt): xoá tư cách thành viên nên mất quyền xem/học bài tập của lớp.
    // Tiến độ bài tập được giữ lại để nếu vào lại lớp thì học tiếp.
    if (body.action === "leave") {
      if (!membership) return errorResponse("Bạn không ở trong lớp này.", 404);
      if (membership.role === "owner") return errorResponse("Chủ lớp không thể rời lớp. Hãy xóa lớp nếu không dùng nữa.", 403);
      await env.DB.prepare("DELETE FROM classroom_members WHERE class_id = ? AND user_id = ?").bind(classId, user.id).run();
      return jsonResponse({ success: true, classes: await getClasses(env, user.id) });
    }
    if ((!membership || membership.status !== "approved") && !isSiteAdmin) return errorResponse("Bạn không có quyền thao tác với lớp này.", 403);
    const isManager = isSiteAdmin || membership?.role === "owner" || membership?.role === "admin" || membership?.role === "staff";

    if (body.action === "get_assignment") {
      if (!body.assignmentId) return errorResponse("Bài tập không hợp lệ.");
      const row = await env.DB.prepare(
         `SELECT a.id, a.title, a.deck_name AS deckName, a.due_date AS dueDate,
                a.due_mode AS dueMode, a.duration_days AS durationDays, a.created_at AS createdAt,
                a.assigned_user_ids AS assignedUserIds,
                a.total_cards AS totalCards, a.deck_json AS deckJson, a.requires_assignment_id AS requiresId,
                a.due_anchor AS dueAnchor, a.due_anchor_assignment_id AS dueAnchorId,
                p.reviewed_cards AS reviewedCards, p.correct_cards AS correctCards,
                p.last_studied_at AS lastStudiedAt, p.completed_at AS completedAt
         FROM class_assignments a LEFT JOIN assignment_progress p ON p.assignment_id = a.id AND p.user_id = ?
         WHERE a.id = ? AND a.class_id = ?`,
      ).bind(user.id, body.assignmentId, classId).first<any>();
      if (!row) return errorResponse("Không tìm thấy bài tập.", 404);
      const assignedUserIds = parseAssignedUserIds(row.assignedUserIds);
      if (!isManager && user.role !== "student") {
        return errorResponse("Bài tập này không được giao cho bạn.", 403);
      }
      if (!isManager && assignedUserIds && !assignedUserIds.includes(user.id)) {
        return errorResponse("Bài tập này không được giao cho bạn.", 403);
      }
      // Bài điều kiện đã bị xoá thì coi như không còn điều kiện, tránh bài kẹt khoá vĩnh viễn.
      const requires = row.requiresId
        ? await env.DB.prepare(
            `SELECT a.id, p.completed_at AS at FROM class_assignments a
             LEFT JOIN assignment_progress p ON p.assignment_id = a.id AND p.user_id = ?
             WHERE a.id = ? AND a.class_id = ?`,
          ).bind(user.id, row.requiresId, classId).first<{ id: string; at: string | null }>()
        : null;
      if (!isManager && requires && !requires.at) return errorResponse("Bài này chưa mở khoá. Hãy hoàn thành bài trước.", 423);
      let deckCards = [];
      try { deckCards = JSON.parse(row.deckJson || "[]"); } catch { deckCards = []; }
      const assetRows = await env.DB.prepare("SELECT asset_id AS id, content_type AS contentType FROM class_assignment_media WHERE assignment_id = ?")
        .bind(body.assignmentId).all<{ id: string; contentType: string }>();
      const assets = new Map((assetRows.results || []).map((asset) => [asset.id, asset]));
      deckCards = deckCards.map((card: any) => ({
        ...card,
        mediaHtml: (Array.isArray(card.mediaAssetIds) ? card.mediaAssetIds : []).flatMap((assetId: string) => {
          const asset = assets.get(assetId);
          if (!asset) return [];
          const src = `/api/classes?media=${encodeURIComponent(body.assignmentId!)}&asset=${encodeURIComponent(assetId)}`;
          if (asset.contentType.startsWith("image/")) return [`<img src="${src}" alt="" loading="lazy" class="max-h-72 rounded-xl object-contain" />`];
          if (asset.contentType.startsWith("audio/")) return [`<audio controls preload="none" src="${src}" class="my-2 max-w-full"></audio>`];
          return [];
        }).join(""),
      }));
      return jsonResponse({ assignment: {
        id: row.id, classId, title: row.title, deckName: row.deckName,
        dueDate: await (async () => {
          const anchorId = dueAnchorOf(row).anchorId;
          if (!anchorId || anchorId === row.requiresId) return resolveAssignmentDueDate(row, membership?.joinedAt, () => requires?.at);
          const done = await env.DB.prepare("SELECT completed_at AS at FROM assignment_progress WHERE assignment_id = ? AND user_id = ?")
            .bind(anchorId, user.id).first<{ at: string | null }>();
          return resolveAssignmentDueDate(row, membership?.joinedAt, () => done?.at);
        })(),
        dueMode: row.dueMode === "duration" ? "duration" : "date",
        durationDays: row.durationDays || 0,
        assignedUserIds,
        totalCards: row.totalCards || deckCards.length, reviewedCards: row.reviewedCards || 0, correctCards: row.correctCards || 0, lastStudiedAt: row.lastStudiedAt, completed: Boolean(row.completedAt), deckCards,
      } });
    }

    if (body.action === "leaderboard") {
      // Xếp hạng học viên theo thẻ Mới, Ôn, Trí nhớ, bài Hoàn thành trong khoảng thời gian (giờ Việt Nam).
      const period = body.period === "today" || body.period === "week" ? body.period : "all";
      const vnToday = new Date(Date.now() + 7 * 3_600_000).toISOString().slice(0, 10);
      const startDay = period === "today" ? vnToday : period === "week" ? new Date(Date.parse(`${vnToday}T00:00:00Z`) - 6 * 86_400_000).toISOString().slice(0, 10) : "1970-01-01";
      const since = new Date(`${startDay}T00:00:00+07:00`).toISOString();
      const students = await env.DB.prepare(
        "SELECT u.id, u.name FROM classroom_members cm JOIN users u ON u.id = cm.user_id WHERE cm.class_id = ? AND cm.status = 'approved' AND cm.role = 'student' AND u.role = 'student'",
      ).bind(classId).all<{ id: string; name: string }>();
      const decks = await env.DB.prepare("SELECT id, COALESCE(NULLIF(deck_name, ''), title) AS deckName FROM class_assignments WHERE class_id = ?")
        .bind(classId).all<{ id: string; deckName: string }>();
      const ids = (students.results || []).map((r) => r.id);
      const deckNames = [...new Set((decks.results || []).map((d) => d.deckName))];
      const stats = new Map<string, { newCards: number; reviewCards: number; correct: number; answered: number; completed: number }>();
      for (const id of ids) stats.set(id, { newCards: 0, reviewCards: 0, correct: 0, answered: 0, completed: 0 });
      if (ids.length && deckNames.length) {
        // shortcut: lọc theo tên bộ thẻ của bài trong lớp; bộ trùng tên học ngoài lớp cũng được tính.
        const logs = await env.DB.prepare(
          `SELECT user_id AS userId,
                  COUNT(DISTINCT CASE WHEN state = 0 THEN deck_id || ':' || card_id END) AS newCards,
                  COUNT(DISTINCT CASE WHEN state != 0 THEN deck_id || ':' || card_id END) AS reviewCards,
                  SUM(CASE WHEN state IN (2, 3) AND rating > 1 THEN 1 ELSE 0 END) AS correct,
                  SUM(CASE WHEN state IN (2, 3) THEN 1 ELSE 0 END) AS answered
           FROM review_logs
           WHERE user_id IN (${ids.map(() => "?").join(",")}) AND deck_id IN (${deckNames.map(() => "?").join(",")})
             AND datetime(review_time) >= datetime(?)
           GROUP BY user_id`,
        ).bind(...ids, ...deckNames, since).all<{ userId: string; newCards: number; reviewCards: number; correct: number; answered: number }>();
        for (const row of logs.results || []) {
          const entry = stats.get(row.userId);
          if (!entry) continue;
          entry.newCards = Number(row.newCards) || 0;
          entry.reviewCards = Number(row.reviewCards) || 0;
          entry.correct = Number(row.correct) || 0;
          entry.answered = Number(row.answered) || 0;
        }
      }
      if (ids.length) {
        const done = await env.DB.prepare(
          `SELECT p.user_id AS userId, COUNT(*) AS n FROM assignment_progress p JOIN class_assignments a ON a.id = p.assignment_id
           WHERE a.class_id = ? AND p.completed_at IS NOT NULL AND datetime(p.completed_at) >= datetime(?) GROUP BY p.user_id`,
        ).bind(classId, since).all<{ userId: string; n: number }>();
        for (const row of done.results || []) {
          const entry = stats.get(row.userId);
          if (entry) entry.completed = Number(row.n) || 0;
        }
      }
      return jsonResponse({
        period,
        totalAssignments: (decks.results || []).length,
        students: (students.results || []).map((st) => {
          const e = stats.get(st.id)!;
          return { userId: st.id, name: st.name, newCards: e.newCards, reviewCards: e.reviewCards, completed: e.completed, memory: e.answered ? Math.round((e.correct / e.answered) * 100) : null, answered: e.answered };
        }),
      });
    }

    if (body.action === "assignment_today") {
      // Số thẻ Mới/Ôn hôm nay (giờ Việt Nam) của từng học viên trong bài, chia theo subdeck.
      if (!isManager || !body.assignmentId) return errorResponse("Chỉ giáo viên mới xem được tiến độ hôm nay.", 403);
      const asg = await env.DB.prepare("SELECT deck_name AS deckName, title, deck_json AS deckJson FROM class_assignments WHERE id = ? AND class_id = ?")
        .bind(body.assignmentId, classId).first<{ deckName: string | null; title: string; deckJson: string | null }>();
      if (!asg) return errorResponse("Không tìm thấy bài tập.", 404);
      let cards: { id: number; deckPath?: string }[] = [];
      try { cards = JSON.parse(asg.deckJson || "[]"); } catch { cards = []; }
      const paths = cards.map((c) => (c.deckPath || "").split("::").map((x) => x.trim()).filter(Boolean));
      const withPath = paths.filter((x) => x.length);
      let common = withPath.length ? Math.min(...withPath.map((x) => x.length)) : 0;
      while (common > 0 && !withPath.every((x) => x.slice(0, common).join("::") === withPath[0].slice(0, common).join("::"))) common -= 1;
      // Subdeck = tầng đầu tiên dưới phần đường dẫn chung của cả bộ.
      const subOf = new Map<number, string>();
      const subTotals = new Map<string, number>();
      cards.forEach((c, i) => {
        const sub = paths[i][common] || "";
        subOf.set(Number(c.id), sub);
        subTotals.set(sub, (subTotals.get(sub) || 0) + 1);
      });
      const students = await env.DB.prepare("SELECT cm.user_id AS id FROM classroom_members cm JOIN users u ON u.id = cm.user_id WHERE cm.class_id = ? AND cm.status = 'approved' AND cm.role = 'student' AND u.role = 'student'")
        .bind(classId).all<{ id: string }>();
      const ids = (students.results || []).map((r) => r.id);
      const vnToday = new Date(Date.now() + 7 * 3_600_000).toISOString().slice(0, 10);
      const dayStart = new Date(`${vnToday}T00:00:00+07:00`).toISOString();
      const rows = ids.length
        ? await env.DB.prepare(
            `SELECT user_id AS userId, card_id AS cardId, MIN(state) AS firstState FROM review_logs
             WHERE deck_id = ? AND user_id IN (${ids.map(() => "?").join(",")}) AND datetime(review_time) >= datetime(?)
             GROUP BY user_id, card_id`,
          ).bind(asg.deckName || asg.title, ...ids, dayStart).all<{ userId: string; cardId: number; firstState: number }>()
        : { results: [] as { userId: string; cardId: number; firstState: number }[] };
      // Từ đã đến hạn mà chưa ôn, đếm theo từ (Review + Gõ là một từ) như hộp tiến độ học viên.
      const stateRows = ids.length
        ? await env.DB.prepare(
            `SELECT user_id AS userId, card_id AS cardId, state, reps, due_date AS dueDate, due_at AS dueAt FROM card_states
             WHERE deck_id = ? AND user_id IN (${ids.map(() => "?").join(",")}) AND state != 'new' AND reps > 0`,
          ).bind(asg.deckName || asg.title, ...ids).all<WordStateRow & { userId: string }>()
        : { results: [] as (WordStateRow & { userId: string })[] };
      type Bucket = { newCards: number; reviewCards: number; due: number };
      const byUser = new Map<string, Bucket & { subdecks: Record<string, Bucket> }>();
      const entryOf = (userId: string, sub: string) => {
        const entry = byUser.get(userId) || { newCards: 0, reviewCards: 0, due: 0, subdecks: {} };
        byUser.set(userId, entry);
        return { entry, bucket: entry.subdecks[sub] || (entry.subdecks[sub] = { newCards: 0, reviewCards: 0, due: 0 }) };
      };
      for (const row of rows.results || []) {
        // Thẻ Typing lưu id âm; cùng từ với thẻ Review.
        const sub = subOf.get(Math.abs(Number(row.cardId)));
        if (sub === undefined) continue;
        const { entry, bucket } = entryOf(row.userId, sub);
        if (Number(row.firstState) === 0) { entry.newCards += 1; bucket.newCards += 1; }
        else { entry.reviewCards += 1; bucket.reviewCards += 1; }
      }
      const rowsByUser = new Map<string, WordStateRow[]>();
      for (const row of stateRows.results || []) rowsByUser.set(row.userId, [...(rowsByUser.get(row.userId) || []), row]);
      const wordIds = new Set(subOf.keys());
      const now = new Date();
      for (const [userId, userRows] of rowsByUser) {
        for (const [wordId, status] of wordStatuses(userRows, wordIds, now, vnToday)) {
          if (status !== "due") continue;
          const { entry, bucket } = entryOf(userId, subOf.get(wordId) || "");
          entry.due += 1;
          bucket.due += 1;
        }
      }
      return jsonResponse({
        date: vnToday,
        subdecks: [...subTotals.entries()].filter(([name]) => name).map(([name, total]) => ({ name, total })),
        students: ids.map((id) => ({ userId: id, ...(byUser.get(id) || { newCards: 0, reviewCards: 0, due: 0, subdecks: {} }) })),
      });
    }

    if (body.action === "student_progress" || body.action === "student_detail") {
      // Tiến độ một học viên trong các bài tập của lớp (chỉ giáo viên).
      if (!isManager || !body.memberId) return errorResponse("Chỉ giáo viên mới xem được tiến độ học viên.", 403);
      // Chỉ học viên (không phải giáo vụ hay chủ lớp), như danh sách học viên ở assignment_today.
      const member = await env.DB.prepare(
        "SELECT 1 AS ok FROM classroom_members cm JOIN users u ON u.id = cm.user_id WHERE cm.class_id = ? AND cm.user_id = ? AND cm.status = 'approved' AND cm.role = 'student' AND u.role = 'student'",
      ).bind(classId, body.memberId).first();
      if (!member) return errorResponse("Học viên không thuộc lớp này.", 404);
      const vnToday = new Date(Date.now() + 7 * 3_600_000).toISOString().slice(0, 10);

      if (body.action === "student_progress") {
        // Phân loại theo từ của đúng bài đó (id trong deck_json): đến hạn > đang học > đã thuộc; còn lại là chưa học.
        // Lọc theo id thẻ để hai bài trùng tên bộ, hay bộ cùng tên học viên tự học, không cộng lẫn vào nhau.
        const decks = await env.DB.prepare(
          "SELECT id, COALESCE(NULLIF(deck_name, ''), title) AS deckId, deck_json AS deckJson, total_cards AS totalCards FROM class_assignments WHERE class_id = ?",
        ).bind(classId).all<{ id: string; deckId: string; deckJson: string | null; totalCards: number | null }>();
        const deckIds = [...new Set((decks.results || []).map((d) => d.deckId))];
        const states = deckIds.length
          ? await env.DB.prepare(
              `SELECT deck_id AS deckId, card_id AS cardId, state, reps, due_date AS dueDate, due_at AS dueAt FROM card_states
               WHERE user_id = ? AND deck_id IN (${deckIds.map(() => "?").join(",")}) AND state != 'new' AND reps > 0`,
            ).bind(body.memberId, ...deckIds).all<WordStateRow & { deckId: string }>()
          : { results: [] as (WordStateRow & { deckId: string })[] };
        const rowsByDeck = new Map<string, WordStateRow[]>();
        for (const row of states.results || []) rowsByDeck.set(row.deckId, [...(rowsByDeck.get(row.deckId) || []), row]);
        const now = new Date();
        return jsonResponse({
          assignments: Object.fromEntries((decks.results || []).map((d) => {
            const rows = rowsByDeck.get(d.deckId) || [];
            let cards: { id?: number | string }[] = [];
            try { cards = JSON.parse(d.deckJson || "[]"); } catch { cards = []; }
            const wordIds = new Set(cards.map((c) => Number(c.id)).filter((id) => Number.isFinite(id) && id > 0));
            if (wordIds.size) return [d.id, classifyWords(rows, wordIds, now, vnToday)];
            // Bài cũ không có deck_json: đếm mọi thẻ của bộ, "chưa học" theo tổng số từ của bài.
            const counts = classifyWords(rows, new Set(rows.map((r) => Math.abs(Number(r.cardId)))), now, vnToday);
            return [d.id, { ...counts, unseen: Math.max(0, (Number(d.totalCards) || 0) - counts.due - counts.learning - counts.known) }];
          })),
        });
      }

      // student_detail: lịch sử ôn 7 ngày và các từ hay quên trong một bài.
      if (!body.assignmentId) return errorResponse("Bài tập không hợp lệ.");
      const asg = await env.DB.prepare("SELECT COALESCE(NULLIF(deck_name, ''), title) AS deckId, deck_json AS deckJson FROM class_assignments WHERE id = ? AND class_id = ?")
        .bind(body.assignmentId, classId).first<{ deckId: string; deckJson: string | null }>();
      if (!asg) return errorResponse("Không tìm thấy bài tập.", 404);
      const since = new Date(`${vnToday}T00:00:00+07:00`);
      since.setUTCDate(since.getUTCDate() - 6);
      let cards: { id: number; korean?: string; meaning?: string }[] = [];
      try { cards = JSON.parse(asg.deckJson || "[]"); } catch { cards = []; }
      const wordOf = new Map(cards.map((c) => [Number(c.id), c]));
      // Chỉ tính lượt ôn của thẻ thuộc bài (bộ cùng tên học viên tự học không lẫn vào); bài cũ không có deck_json thì tính cả bộ.
      const inAssignment = (cardId: number) => !wordOf.size || wordOf.has(Math.abs(Number(cardId)));
      const dayRows = await env.DB.prepare(
        `SELECT date(review_time, '+7 hours') AS day, ABS(card_id) AS cardId, COUNT(*) AS total,
                SUM(CASE WHEN rating = 1 THEN 1 ELSE 0 END) AS again, SUM(CASE WHEN rating = 2 THEN 1 ELSE 0 END) AS hard,
                SUM(CASE WHEN rating = 3 THEN 1 ELSE 0 END) AS good, SUM(CASE WHEN rating = 4 THEN 1 ELSE 0 END) AS easy
         FROM review_logs WHERE user_id = ? AND deck_id = ? AND datetime(review_time) >= datetime(?)
         GROUP BY day, ABS(card_id)`,
      ).bind(body.memberId, asg.deckId, since.toISOString()).all<{ day: string; cardId: number; total: number; again: number; hard: number; good: number; easy: number }>();
      const byDay = new Map<string, { day: string; total: number; again: number; hard: number; good: number; easy: number }>();
      for (const r of dayRows.results || []) {
        if (!inAssignment(r.cardId)) continue;
        const d = byDay.get(r.day) || { day: r.day, total: 0, again: 0, hard: 0, good: 0, easy: 0 };
        d.total += Number(r.total) || 0; d.again += Number(r.again) || 0; d.hard += Number(r.hard) || 0;
        d.good += Number(r.good) || 0; d.easy += Number(r.easy) || 0;
        byDay.set(r.day, d);
      }
      const lapses = await env.DB.prepare(
        `SELECT ABS(card_id) AS cardId, COUNT(*) AS again FROM review_logs
         WHERE user_id = ? AND deck_id = ? AND rating = 1 GROUP BY ABS(card_id) ORDER BY again DESC`,
      ).bind(body.memberId, asg.deckId).all<{ cardId: number; again: number }>();
      return jsonResponse({
        days: [...byDay.values()].sort((x, y) => x.day.localeCompare(y.day)),
        forgotten: (lapses.results || [])
          .map((r) => ({ word: wordOf.get(Number(r.cardId)), again: Number(r.again) || 0 }))
          // Lọc thẻ đã bị gỡ khỏi bài trước, rồi mới lấy 8 (một bộ chỉ vài trăm từ nên lấy hết vẫn nhẹ).
          .filter((r) => r.word)
          .slice(0, 8)
          .map((r) => ({ id: Number(r.word?.id), korean: String(r.word?.korean || "").replace(/<[^>]*>/g, ""), meaning: String(r.word?.meaning || "").replace(/<[^>]*>/g, ""), again: r.again })),
      });
    }

    if (body.action === "update_assignment") {
      if (!isManager || !body.assignmentId) return errorResponse("Bạn không có quyền sửa bài tập này.", 403);
      const assignmentId = String(body.assignmentId);
      if (!/^asg_[a-f0-9]{32}$/i.test(assignmentId)) return errorResponse("Bài tập không hợp lệ.");
      const title = typeof body.title === "string" ? body.title.trim() : "";
      const dueMode = body.dueMode === "none" ? "none" : body.dueMode === "duration" ? "duration" : "date";
      const dueDate = typeof body.dueDate === "string" ? body.dueDate.trim() : "";
      const durationDays = dueMode === "duration" ? Number(body.durationDays) : 0;
      if (title.length < 3 || title.length > 120) return errorResponse("Tên bài tập phải từ 3 đến 120 ký tự.");
      if (dueMode === "duration") {
        if (!Number.isInteger(durationDays) || durationDays < 1 || durationDays > 365) return errorResponse("Số ngày hoàn thành phải từ 1 đến 365.");
      } else if (dueMode === "date" && !/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) {
        return errorResponse("Hạn nộp không hợp lệ.");
      }
      let assignedUserIdsJson: string | null = null;
      const hasRecipientUpdate = body.assignedUserIds !== undefined;
      if (hasRecipientUpdate) {
        const normalized = normalizeAssignedUserIds(body.assignedUserIds);
        if (normalized) {
          const validIds = await getValidRecipientIds(env, classId, normalized);
          if (validIds.length !== normalized.length) {
            return errorResponse("Chỉ có thể giao bài cho học viên đã được duyệt trong lớp.");
          }
          assignedUserIdsJson = JSON.stringify(validIds);
        }
      }
      const nextRequires = body.requiresId !== undefined
        ? await validRequiresId(env, classId, assignmentId, body.requiresId)
        : null;
      if (nextRequires?.cycle) return errorResponse("Không thể chọn bài này làm điều kiện vì sẽ tạo vòng khoá. Hãy chọn bài khác.");
      const updated = hasRecipientUpdate
        ? await env.DB.prepare("UPDATE class_assignments SET title = ?, due_date = ?, due_mode = ?, duration_days = ?, assigned_user_ids = ? WHERE id = ? AND class_id = ?")
            .bind(title, dueMode === "date" ? dueDate : "", dueMode, durationDays, assignedUserIdsJson, assignmentId, classId).run()
        : await env.DB.prepare("UPDATE class_assignments SET title = ?, due_date = ?, due_mode = ?, duration_days = ? WHERE id = ? AND class_id = ?")
            .bind(title, dueMode === "date" ? dueDate : "", dueMode, durationDays, assignmentId, classId).run();
      if (nextRequires && updated.meta.changes) {
        await env.DB.prepare("UPDATE class_assignments SET requires_assignment_id = ? WHERE id = ? AND class_id = ?")
          .bind(nextRequires.id, assignmentId, classId).run();
      }
      if (body.dueAnchor !== undefined && updated.meta.changes) {
        const anchor = await validDueAnchor(env, classId, assignmentId, body.dueAnchor, body.dueAnchorId);
        await env.DB.prepare("UPDATE class_assignments SET due_anchor = ?, due_anchor_assignment_id = ? WHERE id = ? AND class_id = ?")
          .bind(anchor.anchor, anchor.anchorId, assignmentId, classId).run();
      }
      if (!updated.meta.changes) return errorResponse("Không tìm thấy bài tập.", 404);
      return jsonResponse({ success: true, classes: await getClasses(env, user.id) });
    }

    if (body.action === "delete_assignment") {
      if (!isManager || !body.assignmentId) return errorResponse("Bạn không có quyền xóa bài tập này.", 403);
      const assets = await env.DB.prepare("SELECT asset_id AS id FROM class_assignment_media WHERE assignment_id = ? AND EXISTS (SELECT 1 FROM class_assignments WHERE id = ? AND class_id = ?)")
        .bind(body.assignmentId, body.assignmentId, classId).all<{ id: string }>();
      await Promise.all((assets.results || []).map((asset) => env.MEDIA.delete(`class-assignments/${body.assignmentId}/${asset.id}`)));
      // Bài khác đang lấy bài này làm điều kiện/mốc hạn thì gỡ ra, nếu không chúng sẽ kẹt khoá vĩnh viễn.
      await env.DB.batch([
        env.DB.prepare(
          `UPDATE class_assignments
           SET requires_assignment_id = CASE WHEN requires_assignment_id = ? THEN NULL ELSE requires_assignment_id END,
               due_anchor = CASE WHEN due_anchor_assignment_id = ? THEN NULL ELSE due_anchor END,
               due_anchor_assignment_id = CASE WHEN due_anchor_assignment_id = ? THEN NULL ELSE due_anchor_assignment_id END
           WHERE class_id = ? AND (requires_assignment_id = ? OR due_anchor_assignment_id = ?)`,
        ).bind(body.assignmentId, body.assignmentId, body.assignmentId, classId, body.assignmentId, body.assignmentId),
        env.DB.prepare("DELETE FROM class_assignments WHERE id = ? AND class_id = ?").bind(body.assignmentId, classId),
      ]);
      return jsonResponse({ success: true, classes: await getClasses(env, user.id) });
    }

    if (body.action === "delete") {
      if (classroom.owner_id !== user.id && !isSiteAdmin) return errorResponse("Chỉ chủ lớp mới được xóa lớp.", 403);
      const mediaRows = await env.DB.prepare("SELECT m.assignment_id AS assignmentId, m.asset_id AS assetId FROM class_assignment_media m JOIN class_assignments a ON a.id = m.assignment_id WHERE a.class_id = ?")
        .bind(classId).all<{ assignmentId: string; assetId: string }>();
      await Promise.all((mediaRows.results || []).map((item) => env.MEDIA.delete(`class-assignments/${item.assignmentId}/${item.assetId}`)));
      await env.DB.prepare("DELETE FROM classrooms WHERE id = ?").bind(classId).run();
    } else if (body.action === "approve" || body.action === "reject" || body.action === "remove" || body.action === "role") {
      if (!isManager || !body.memberId || body.memberId === classroom.owner_id) return errorResponse("Bạn không có quyền quản lý thành viên này.", 403);
      const target = await getMembership(env, classId, body.memberId);
      if (!target) return errorResponse("Không tìm thấy thành viên.", 404);
      if (body.action === "approve") {
        // Đặt lại ngày tham gia khi duyệt để bài tập tính hạn theo ngày từ
        // thời điểm học viên thực sự được nhận vào lớp.
        await env.DB.prepare("UPDATE classroom_members SET status = 'approved', joined_at = CURRENT_TIMESTAMP WHERE class_id = ? AND user_id = ? AND status = 'pending'").bind(classId, body.memberId).run();
      } else if (body.action === "reject") {
        // Từ chối chỉ xoá yêu cầu còn chờ: nếu người khác đã duyệt rồi thì không đụng tới học viên đó.
        await env.DB.prepare("DELETE FROM classroom_members WHERE class_id = ? AND user_id = ? AND status = 'pending'").bind(classId, body.memberId).run();
      } else if (body.action === "remove") {
        if (membership?.role === "staff" && !isSiteAdmin) return errorResponse("Giáo vụ không có quyền xóa thành viên khỏi lớp.", 403);
        await env.DB.prepare("DELETE FROM classroom_members WHERE class_id = ? AND user_id = ?").bind(classId, body.memberId).run();
      } else {
        if ((classroom.owner_id !== user.id && !isSiteAdmin) || !["admin", "staff", "student"].includes(body.role || "")) return errorResponse("Chỉ giáo viên chủ lớp mới được phân quyền nhân sự.", 403);
        await env.DB.prepare("UPDATE classroom_members SET role = ? WHERE class_id = ? AND user_id = ? AND status = 'approved'").bind(body.role, classId, body.memberId).run();
      }
    } else if (body.action === "assignment") {
      if (!isManager) return errorResponse("Chỉ quản trị lớp mới được giao bài.", 403);
      const title = typeof body.title === "string" ? body.title.trim() : "";
      const deckName = typeof body.deckName === "string" ? body.deckName.trim() : "";
      const dueMode = body.dueMode === "none" ? "none" : body.dueMode === "duration" ? "duration" : "date";
      const dueDate = typeof body.dueDate === "string" ? body.dueDate.trim() : "";
      const durationDays = dueMode === "duration" ? Number(body.durationDays) : 0;
      const deckCards = Array.isArray(body.deckCards) ? body.deckCards : [];
      const mediaAssets = Array.isArray(body.mediaAssets) ? body.mediaAssets : [];
      if (title.length < 3 || title.length > 120 || !deckName || deckName.length > 160) return errorResponse("Thông tin bài tập chưa hợp lệ.");
      if (dueMode === "duration") {
        if (!Number.isInteger(durationDays) || durationDays < 1 || durationDays > 365) return errorResponse("Số ngày hoàn thành phải từ 1 đến 365.");
      } else if (dueMode === "date" && !/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) {
        return errorResponse("Thông tin bài tập chưa hợp lệ.");
      }
      if (deckCards.length < 1 || deckCards.length > 2000) return errorResponse("Bộ thẻ phải có từ 1 đến 2000 thẻ để giao qua lớp.");
      if (mediaAssets.length > 2000) return errorResponse("Bộ thẻ có quá nhiều file media.");
      const assetIds = new Set<string>();
      let totalMediaBytes = 0;
      for (const asset of mediaAssets) {
        if (!/^[a-f0-9]{32}$/i.test(asset.id) || assetIds.has(asset.id) || typeof asset.filename !== "string" || asset.filename.length > 250 || !/^(image|audio)\/[a-z0-9.+-]+$/i.test(asset.contentType) || !Number.isSafeInteger(asset.size) || asset.size < 1 || asset.size > 25_000_000) return errorResponse("File media có định dạng hoặc dung lượng không hợp lệ.");
        assetIds.add(asset.id);
        totalMediaBytes += asset.size;
      }
      if (totalMediaBytes > 60_000_000) return errorResponse("Tổng dung lượng hình ảnh và âm thanh tối đa 60 MB cho mỗi bài.");
      const seenCards = new Set<number>();
      for (const card of deckCards) {
        if (!Number.isSafeInteger(card.id) || card.id < 0 || seenCards.has(card.id)) return errorResponse("Bộ thẻ có mã thẻ không hợp lệ hoặc bị trùng.");
        seenCards.add(card.id);
        if (typeof card.korean !== "string" || !card.korean.trim() || card.korean.length > 2000 || typeof card.meaning !== "string" || !card.meaning.trim() || card.meaning.length > 4000 || (card.example !== undefined && (typeof card.example !== "string" || card.example.length > 4000)) || (card.pronunciation !== undefined && (typeof card.pronunciation !== "string" || card.pronunciation.length > 300)) || (card.deckPath !== undefined && (typeof card.deckPath !== "string" || card.deckPath.length > 300)) || (card.mediaAssetIds !== undefined && (!Array.isArray(card.mediaAssetIds) || card.mediaAssetIds.some((id: string) => typeof id !== "string" || !assetIds.has(id))))) return errorResponse("Nội dung trong bộ thẻ vượt giới hạn cho phép.");
      }
      const deckJson = JSON.stringify(deckCards);
      if (new TextEncoder().encode(deckJson).length > 1_000_000) return errorResponse("Nội dung bộ thẻ quá lớn để chia sẻ.");
      const assignmentId = typeof body.assignmentId === "string" && /^asg_[a-f0-9]{32}$/i.test(body.assignmentId) ? body.assignmentId : `asg_${crypto.randomUUID().replace(/-/g, "")}`;
      let assignedUserIdsJson: string | null = null;
      const normalizedRecipients = normalizeAssignedUserIds(body.assignedUserIds);
      if (normalizedRecipients) {
        const validIds = await getValidRecipientIds(env, classId, normalizedRecipients);
        if (validIds.length !== normalizedRecipients.length) {
          return errorResponse("Chỉ có thể giao bài cho học viên đã được duyệt trong lớp.");
        }
        assignedUserIdsJson = JSON.stringify(validIds);
      }
      const nextRequires = await validRequiresId(env, classId, assignmentId, body.requiresId);
      if (nextRequires.cycle) return errorResponse("Không thể chọn bài này làm điều kiện vì sẽ tạo vòng khoá. Hãy chọn bài khác.");
      const anchor = await validDueAnchor(env, classId, assignmentId, body.dueAnchor, body.dueAnchorId);
      await env.DB.prepare("INSERT INTO class_assignments (id, class_id, title, deck_name, due_date, due_mode, duration_days, created_by, deck_json, total_cards, assigned_user_ids, requires_assignment_id, due_anchor, due_anchor_assignment_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
        .bind(assignmentId, classId, title, deckName, dueMode === "duration" ? "" : dueDate, dueMode, durationDays, user.id, deckJson, deckCards.length, assignedUserIdsJson, nextRequires.id, anchor.anchor, anchor.anchorId).run();
      try {
        for (let index = 0; index < mediaAssets.length; index += 100) {
          const chunk = mediaAssets.slice(index, index + 100);
          await env.DB.batch(chunk.map((asset) => env.DB.prepare("INSERT INTO class_assignment_media (assignment_id, asset_id, filename, content_type, size_bytes) VALUES (?, ?, ?, ?, ?)")
            .bind(assignmentId, asset.id, asset.filename, asset.contentType, asset.size)));
        }
      } catch (error) {
        await env.DB.prepare("DELETE FROM class_assignments WHERE id = ? AND class_id = ?").bind(assignmentId, classId).run();
        throw error;
      }
      // Thông báo cho học viên nhận bài (bảng notifications có sẵn, không cần migration).
      try {
        const classroom = await env.DB.prepare("SELECT code, name FROM classrooms WHERE id = ?")
          .bind(classId).first<{ code: string; name: string }>();
        const recipients = assignedUserIdsJson
          ? (JSON.parse(assignedUserIdsJson) as string[])
          : ((await env.DB.prepare("SELECT cm.user_id AS id FROM classroom_members cm JOIN users u ON u.id = cm.user_id WHERE cm.class_id = ? AND cm.status = 'approved' AND cm.role = 'student' AND u.role = 'student'")
              .bind(classId).all<{ id: string }>()).results || []).map((row) => row.id);
        const targets = [...new Set(recipients)].filter((id) => id !== user.id).slice(0, 500);
        if (classroom && targets.length) {
          const dueText = dueMode === "duration" ? ` · ${durationDays} ngày để hoàn thành` : dueDate ? ` · hạn ${dueDate}` : "";
          await env.DB.batch(targets.map((id) => env.DB.prepare(
            "INSERT INTO notifications (id, user_id, kind, title, body, link) VALUES (?, ?, 'class_assignment', ?, ?, ?)",
          ).bind(
            `ntf_${crypto.randomUUID()}`,
            id,
            `Bài tập mới: ${title}`,
            `${user.name || "Giáo viên"} giao trong lớp ${classroom.name} · ${deckCards.length} thẻ${dueText}`,
            `/classes/${classroom.code}`,
          )));
        }
      } catch {
        // Gửi thông báo lỗi không được chặn việc giao bài.
      }
    } else if (body.action === "review_card") {
      if (!body.assignmentId || !Number.isSafeInteger(body.cardId) || typeof body.correct !== "boolean") return errorResponse("Tiến độ ôn thẻ không hợp lệ.");
      if (!isManager && user.role !== "student") return errorResponse("Bài tập này không được giao cho bạn.", 403);
      const assignment = await env.DB.prepare("SELECT id, total_cards AS totalCards, deck_json AS deckJson, assigned_user_ids AS assignedUserIds FROM class_assignments WHERE id = ? AND class_id = ?").bind(body.assignmentId, classId).first<{ id: string; totalCards: number; deckJson: string; assignedUserIds: string | null }>();
      if (!assignment) return errorResponse("Không tìm thấy bài tập.", 404);
      const reviewRecipients = parseAssignedUserIds(assignment.assignedUserIds);
      if (!isManager && reviewRecipients && !reviewRecipients.includes(user.id)) {
        return errorResponse("Bài tập này không được giao cho bạn.", 403);
      }
      let deckCards: { id: number }[];
      try { deckCards = JSON.parse(assignment.deckJson || "[]"); } catch { return errorResponse("Không thể đọc bộ thẻ của bài tập.", 500); }
      if (!deckCards.some((card) => card.id === body.cardId)) return errorResponse("Thẻ này không thuộc bài tập được giao.", 403);
      await env.DB.prepare(
        `INSERT INTO class_assignment_card_progress (assignment_id, user_id, card_id, correct, reviewed_at)
         VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP)
         ON CONFLICT(assignment_id, user_id, card_id) DO UPDATE SET
           correct = MAX(class_assignment_card_progress.correct, excluded.correct), reviewed_at = CURRENT_TIMESTAMP`,
      ).bind(body.assignmentId, user.id, body.cardId, body.correct ? 1 : 0).run();
      const progress = await syncAssignmentProgress(env, body.assignmentId, user.id, assignment.totalCards || deckCards.length);
      return jsonResponse({ success: true, progress });
    } else {
      return errorResponse("Thao tác không được hỗ trợ.");
    }

    return jsonResponse({ success: true, classes: await getClasses(env, user.id) });
  } catch (error) {
    console.error("Class action failed", { action: actionName, error: error instanceof Error ? error.message : "unknown" });
    return errorResponse("Không thể lưu thay đổi lớp học lúc này.", 500);
  }
};
