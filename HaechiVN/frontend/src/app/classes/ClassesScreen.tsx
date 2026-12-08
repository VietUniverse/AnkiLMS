"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { useCallback } from "react";
import { AppShell } from "../../components/AppShell";
import { ClassroomModule } from "../../components/ClassroomModule";
import { useApp } from "../../contexts/AppProvider";
/** Màn hình lớp học dùng chung cho /classes và /classes/<mã lớp>. */
export function ClassesScreen() {
  const { currentUser, isAuthReady } = useApp();
  const router = useRouter();
  const pathname = usePathname();
  // /classes/B79FB08A → "B79FB08A"; /classes → undefined
  const segments = (pathname || "").split("/").filter(Boolean);
  const initialCode = segments[0] === "classes" && segments[1] ? decodeURIComponent(segments[1]) : undefined;
  // /classes/<mã>/assign là trang giao bài; /classes/<mã>/assign/<id> là trang sửa bài.
  const assignPage = segments[2] === "assign";
  const assignEditId = assignPage && segments[3] ? decodeURIComponent(segments[3]) : null;

  // Trở về = lên cấp cha (không theo lịch sử trình duyệt): giao bài → lớp; danh sách lớp → Trang chủ.
  // Trong một lớp, nút Trở về của ClassroomModule tự về danh sách lớp.
  const goBack = () => {
    router.push(assignPage && initialCode ? `/classes/${encodeURIComponent(initialCode)}` : "/");
  };

  // Mỗi lớp có URL riêng: chọn lớp → /classes/<mã>, về danh sách → /classes.
  // history.pushState chứ không router.push: hai route render CÙNG một component nên
  // router.push remount cả cây, fetch lại 4 API và nháy skeleton chỉ để đổi URL.
  // Back/Forward do ClassroomModule tự nghe popstate.
  const handleSelectedClassChange = useCallback(
    (code: string | null) => {
      // Trang giao bài giữ nguyên URL /classes/<mã>/assign.
      if (assignPage) return;
      const target = code ? `/classes/${encodeURIComponent(code)}` : "/classes";
      if (window.location.pathname === target) return;
      window.history.pushState(null, "", target);
    },
    [assignPage],
  );

  return (
    <AppShell>
      {currentUser ? (
        <ClassroomModule
          currentUser={currentUser}
          onBack={goBack}
          initialClassCode={initialCode}
          onSelectedClassChange={handleSelectedClassChange}
          assignPage={assignPage}
          assignEditId={assignEditId}
        />
      ) : !isAuthReady ? (
        <div className="mx-auto max-w-5xl" aria-hidden />
      ) : (
        <>
          <div className="mx-auto max-w-5xl">
            <button
              type="button"
              onClick={goBack}
              className="classes-back-btn mb-3 inline-flex items-center gap-1.5 rounded-2xl border border-[#1e3466] bg-[#0f1b38] px-3.5 py-2 text-xs font-bold text-slate-200 transition-colors hover:border-sky-400/60 hover:text-white cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Trở về</span>
            </button>
          </div>
          <div className="card-duo mx-auto max-w-md p-6 text-center">
            <p className="text-sm font-bold text-white">Đăng nhập để xem và tham gia lớp học</p>
            <p className="mt-1 text-xs text-slate-400">Nếu bạn được mời qua link, hãy mở lại link đó sau khi đăng nhập.</p>
            <Link href="/login" className="btn-duo btn-duo-primary mt-4 inline-block px-5 py-3 text-xs">Đăng nhập</Link>
          </div>
        </>
      )}
    </AppShell>
  );
}
