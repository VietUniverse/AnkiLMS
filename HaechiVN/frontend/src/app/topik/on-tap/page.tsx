"use client";

import { AppShell } from "../../../components/AppShell";
import { TopikExamModule } from "../../../components/TopikExamModule";
import "../topik-apple.css";

/** Ôn TOPIK: chọn cấp, kỹ năng (nghe, đọc, viết) rồi dạng đề. */
export default function TopikReviewPage() {
  return (
    <AppShell>
      <TopikExamModule view="review" />
    </AppShell>
  );
}
