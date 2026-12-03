"use client";

import { AppShell } from "../../../components/AppShell";
import { TopikExamModule } from "../../../components/TopikExamModule";
import "../topik-apple.css";

/** Đề gốc NIIED: PDF, audio và đáp án. */
export default function TopikPapersPage() {
  return (
    <AppShell>
      <TopikExamModule view="papers" />
    </AppShell>
  );
}
