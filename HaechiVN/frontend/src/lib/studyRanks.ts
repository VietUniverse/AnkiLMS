export const STUDY_RANKS = ["Sơ cấp 1", "Sơ cấp 2", "Trung cấp 1", "Trung cấp 2", "Cao cấp 1", "Cao cấp 2"] as const;

/** Course ranks require a placement test; XP only advances the numeric account level. */
export function getStudyRank(level: number | null | undefined): string {
  void level;
  return STUDY_RANKS[0];
}

export function getCourseRank(topikLevel: number): string {
  return STUDY_RANKS[Math.min(STUDY_RANKS.length - 1, Math.max(0, Math.floor(topikLevel) - 1))];
}

export function inferTopikLevel(...metadata: string[]): number | null {
  const source = metadata.join(" ").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase();
  const topik = source.match(/topik\s*[-_ ]?\s*([1-6])/i);
  if (topik) return Number(topik[1]);
  const rank = source.match(/(?:so cap|beginner|elementary)\s*([12])|(?:trung cap|intermediate)\s*([12])|(?:cao cap|advanced)\s*([12])/i);
  if (!rank) return null;
  if (rank[1]) return Number(rank[1]);
  if (rank[2]) return Number(rank[2]) + 2;
  return Number(rank[3]) + 4;
}
