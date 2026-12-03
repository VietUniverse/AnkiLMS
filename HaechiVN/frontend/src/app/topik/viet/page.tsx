"use client";

import { AppShell } from "../../../components/AppShell";
import { TopikExamModule } from "../../../components/TopikExamModule";
import "../topik-apple.css";

/** Luyện viết TOPIK II câu 51–54, có bài mẫu. ?q=51 mở thẳng một câu. */
export default function TopikWritingPage() {
  return (
    <AppShell>
      <TopikExamModule view="writing" />
    </AppShell>
  );
}
