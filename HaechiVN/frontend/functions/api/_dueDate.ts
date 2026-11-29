export function addDaysToDate(date: string, days: number) {
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return "";
  parsed.setUTCDate(parsed.getUTCDate() + days);
  return parsed.toISOString().slice(0, 10);
}

// Bài "trong N ngày" đếm từ mốc giáo viên chọn:
// - "assigned": lúc học viên nhận bài = lúc giao, hoặc ngày vào lớp nếu vào sau;
// - "completed": lúc học viên xong bài due_anchor_assignment_id (chưa xong thì chưa có hạn).
// Bài cũ chưa có mốc: có điều kiện thì đếm từ lúc xong bài điều kiện, không thì từ lúc nhận bài.
export type DueAnchorAssignment = {
  dueDate?: string | null; dueMode?: string | null; durationDays?: number | null; createdAt?: string | null;
  requiresId?: string | null; dueAnchor?: string | null; dueAnchorId?: string | null;
};
export function dueAnchorOf(assignment: DueAnchorAssignment) {
  const anchor = assignment.dueAnchor === "completed" || assignment.dueAnchor === "assigned"
    ? assignment.dueAnchor
    : assignment.requiresId ? "completed" : "assigned";
  const anchorId = anchor === "completed" ? assignment.dueAnchorId || assignment.requiresId || null : null;
  return anchor === "completed" && anchorId ? { anchor: "completed" as const, anchorId } : { anchor: "assigned" as const, anchorId: null };
}
export function resolveAssignmentDueDate(
  assignment: DueAnchorAssignment,
  joinedAt: string | null | undefined,
  completedAtOf: (assignmentId: string) => string | null | undefined,
) {
  if (assignment.dueMode !== "duration" || !Number.isFinite(Number(assignment.durationDays))) {
    return assignment.dueDate || "";
  }
  const durationDays = Number(assignment.durationDays);
  if (durationDays <= 0) return assignment.dueDate || "";
  const { anchor, anchorId } = dueAnchorOf(assignment);
  const dayOf = (value?: string | null) => String(value || "").slice(0, 10);
  if (anchor === "completed") {
    const done = dayOf(completedAtOf(anchorId!));
    return /^\d{4}-\d{2}-\d{2}$/.test(done) ? addDaysToDate(done, durationDays) : "";
  }
  const starts = [assignment.createdAt, joinedAt].map(dayOf).filter((value) => /^\d{4}-\d{2}-\d{2}$/.test(value)).sort();
  const start = starts[starts.length - 1];
  return start ? addDaysToDate(start, durationDays) : assignment.dueDate || "";
}
