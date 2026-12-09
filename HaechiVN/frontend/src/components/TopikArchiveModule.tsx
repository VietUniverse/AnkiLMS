"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import DOMPurify from "dompurify";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, Headphones, ListChecks, Loader2, Pause, Play, Repeat, RotateCcw, XCircle } from "lucide-react";
import { ApiClient } from "../lib/apiClient";
import { findTopikQuestionType } from "../data/topikQuestionTypes";

type ArchiveOption = { html?: string; image?: string; alt?: string };
type ArchiveQuestion = {
  no: number;
  points?: number;
  answer: number;
  layout?: number;
  prompt?: { html?: string; image?: string; alt?: string };
  options?: ArchiveOption[];
  audio?: [number, number];
  replay?: [number, number];
  explanation?: string;
};
type ArchiveGroup = { from: number; to: number; instruction?: string; passage?: string; example?: { html?: string; options?: string[]; answer?: number } };
// round/year: phần lấy từ một kỳ khác (luyện theo dạng đề gộp câu của nhiều kỳ).
type ArchiveSection = { id: string; title: string; minutes?: number; audio?: string; groups?: ArchiveGroup[]; questions: ArchiveQuestion[]; round?: number; year?: number };
type ArchiveExam = { id: string; round: number; year: number; level: "TOPIK I" | "TOPIK II"; sections: ArchiveSection[]; title?: string };
type CatalogExam = { id: string; level: "TOPIK I" | "TOPIK II"; round: number; year: number; questions: number };
type Mode = "practice" | "mock";
/** Phần thi chọn trước khi bắt đầu thi thử. */
type ExamPart = "all" | "listening" | "reading";
const PART_LABEL: Record<ExamPart, string> = { all: "Nghe và Đọc", listening: "Chỉ Nghe", reading: "Chỉ Đọc" };
const hasQuestions = (section: ArchiveSection) => section.questions.length > 0;
const inPart = (section: ArchiveSection, part: ExamPart) => part === "all" || section.id === part;
/** Thời gian theo số phút ghi trong đề của các phần được thi (TOPIK II không thi Viết nên 60 + 70 = 130 phút). */
const partMinutes = (exam: ArchiveExam, part: ExamPart) =>
  exam.sections.filter((section) => hasQuestions(section) && inPart(section, part)).reduce((sum, section) => sum + (section.minutes || 0), 0);

// Giao diện sáng: globals.css đã đổi màu nền/chữ tối; ở đây chỉ làm đậm các màu chữ nhạt mà globals.css chưa đổi.
const ARCHIVE_CSS = `
  html[data-exam-running] [data-app-sidebar]{display:none!important}
  html[data-theme="light"] body:not(:has(.login-page-root)) .topik-archive [class*="text-sky-200"]{color:#0369a1!important}
  html[data-theme="light"] body:not(:has(.login-page-root)) .topik-archive [class*="text-rose-200"]{color:#be123c!important}
  html[data-theme="light"] body:not(:has(.login-page-root)) .topik-archive [class*="text-rose-300"]{color:#be123c!important}
  html[data-theme="light"] body:not(:has(.login-page-root)) .topik-archive [class*="text-emerald-200"]{color:#047857!important}
  html[data-theme="light"] body:not(:has(.login-page-root)) .topik-archive [class*="text-amber-200"]{color:#b45309!important}
  html[data-theme="light"] body:not(:has(.login-page-root)) .topik-archive [class*="text-indigo-300"]{color:#4338ca!important}

  /* Hỗ trợ cuộn mượt mà khi toàn màn hình / thi thử */
  .topik-archive:fullscreen,
  .topik-archive:-webkit-full-screen,
  .topik-archive:-moz-full-screen,
  .topik-archive:-ms-fullscreen {
    overflow-y: auto !important;
    overflow-x: hidden !important;
    max-height: 100vh !important;
    height: 100vh !important;
    width: 100vw !important;
    box-sizing: border-box !important;
    -webkit-overflow-scrolling: touch !important;
    scroll-behavior: smooth;
  }
  .topik-archive::-webkit-scrollbar {
    width: 8px;
  }
  .topik-archive::-webkit-scrollbar-track {
    background: rgba(15, 23, 42, 0.6);
  }
  .topik-archive::-webkit-scrollbar-thumb {
    background: rgba(100, 116, 139, 0.5);
    border-radius: 4px;
  }
  .topik-archive::-webkit-scrollbar-thumb:hover {
    background: rgba(148, 163, 184, 0.8);
  }
`;

function safeHtml(html?: string) {
  if (!html) return "";
  return DOMPurify.sanitize(html, { USE_PROFILES: { html: true } });
}

function imageUrl(round: number, path?: string) {
  if (!path) return "";
  const file = path.split("/").pop() || path;
  return `/topik-archive/data/images/${round}__images_${file}`;
}

const PLAYBACK_RATES = [0.75, 1, 1.25, 1.5];

/**
 * Màu thanh thời gian theo phần còn lại (0..1): xanh lá từ 75% trở lên, ngả dần sang cam ở 40%, đỏ hẳn ở 10%.
 * Nội suy liên tục nên mỗi giây màu chỉ nhích một chút (kèm transition 1s), không đổi đột ngột.
 */
function timeBarHue(fraction: number): number {
  const f = Math.min(1, Math.max(0, fraction));
  if (f >= 0.75) return 142;
  if (f >= 0.4) return 30 + ((f - 0.4) / 0.35) * (142 - 30);
  if (f >= 0.1) return ((f - 0.1) / 0.3) * 30;
  return 0;
}

/**
 * Thanh đếm ngược trên cùng màn thi: số giờ nằm trong thanh. Phần màu bám bên phải và co dần, nên phần đã hết
 * lộ ra từ trái sang phải.
 */
function TimeBar({ timeLeft, total }: { timeLeft: number; total: number }) {
  const fraction = total > 0 ? Math.min(1, Math.max(0, timeLeft / total)) : 0;
  const hue = timeBarHue(fraction);
  // Chữ đen nằm trên phần màu: xanh đậm 40%, sáng dần tới 48% ở cam, 54% ở đỏ để chữ đen vẫn đủ tương phản.
  const light = hue >= 30 ? 48 - 8 * Math.min(1, (hue - 30) / 112) : 48 + ((30 - hue) / 30) * 6;
  const fill = `hsl(${hue.toFixed(1)} 78% ${light.toFixed(1)}%)`;
  const ease = "width 1s linear, background-color 1s linear, color 1s linear";
  const label = <span className="flex h-full w-full items-center justify-center gap-1.5 font-mono text-sm font-black tabular-nums"><Clock3 className="h-3.5 w-3.5" aria-hidden="true" />{formatTime(timeLeft)}</span>;
  return <div role="timer" aria-label={`Còn ${formatTime(timeLeft)}`} className="relative h-7 w-full overflow-hidden" style={{ backgroundColor: `hsl(${hue.toFixed(1)} 78% ${light.toFixed(1)}% / 0.14)`, transition: ease }}>
    {/* Lớp chữ màu đậm nằm trên phần đã hết; lớp chữ trắng bị cắt theo phần màu còn lại. */}
    {/* Chữ trên phần đã hết: đậm cùng tông ở giao diện sáng, nhạt cùng tông ở giao diện tối. */}
    <div className="absolute inset-0 text-[hsl(var(--bar-hue)_78%_30%)] dark:text-[hsl(var(--bar-hue)_78%_72%)]" style={{ ["--bar-hue" as string]: hue.toFixed(1), transition: ease }}>{label}</div>
    <div className="absolute inset-y-0 right-0 overflow-hidden" style={{ width: `${fraction * 100}%`, backgroundColor: fill, transition: ease }}>
      <div className="absolute inset-y-0 right-0 text-slate-950" style={{ width: `${fraction > 0 ? 100 / fraction : 100}%`, transition: ease }}>{label}</div>
    </div>
  </div>;
}

function formatTime(seconds: number) {
  return `${Math.floor(seconds / 60).toString().padStart(2, "0")}:${Math.floor(seconds % 60).toString().padStart(2, "0")}`;
}

function sectionAudioUrl(exam: ArchiveExam, section: ArchiveSection) {
  if (!section.audio) return "";
  const file = section.audio.split("/").pop();
  return file ? `/topik-archive/data/audio/${section.round ?? exam.round}-${file}?v=20261109` : "";
}

function ExamRunner({ exam, mode, onExit }: { exam: ArchiveExam; mode: Mode; onExit: () => void }) {
  const [part, setPart] = useState<ExamPart>("all");
  const sections = exam.sections.filter((section) => hasQuestions(section) && inPart(section, part));
  // Chỉ cho chọn phần khi đề có cả Nghe lẫn Đọc (bộ đề luyện theo dạng không có).
  const canChoosePart = mode === "mock" && (["listening", "reading"] as const).every((id) => exam.sections.some((item) => item.id === id && hasQuestions(item)));
  const examSeconds = (partMinutes(exam, part) || (exam.level === "TOPIK I" ? 100 : 130)) * 60;
  const allQuestions = useMemo(() => sections.flatMap((section, si) => section.questions.map((question) => ({ ...question, key: `${si}:${question.no}` }))), [sections]);
  const totalPoints = useMemo(() => allQuestions.reduce((sum, question) => sum + (question.points || 2), 0), [allQuestions]);
  const [sectionIndex, setSectionIndex] = useState(0);
  const [index, setIndex] = useState(0);
  // Khoá theo phần + số câu: TOPIK II đánh số Nghe 1–50 và Đọc cũng 1–50.
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [timeLeft, setTimeLeft] = useState(mode === "mock" ? examSeconds : 0);
  const [score, setScore] = useState<{ correct: number; points: number; total: number } | null>(null);
  const [started, setStarted] = useState(mode !== "mock");
  const [audioTime, setAudioTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [audioWindow, setAudioWindow] = useState<[number, number | null]>([0, null]);
  const [fullscreenError, setFullscreenError] = useState("");
  const audioRef = useRef<HTMLAudioElement>(null);
  const fullscreenRootRef = useRef<HTMLElement>(null);
  const stopAtRef = useRef<number | null>(null);
  const windowStartRef = useRef(0);
  const loopRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loop, setLoop] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const submittedRef = useRef(false);
  const startedRef = useRef(started);
  const submitRef = useRef<() => void>(() => undefined);
  const playRequestRef = useRef(0);
  const answersRef = useRef(answers);

  const section = sections[sectionIndex];
  // Thi thử như thi thật: làm Nghe trước, hết giờ Nghe tự sang Đọc; đã sang Đọc thì không quay lại Nghe.
  const readingIndex = sections.findIndex((item) => item.id === "reading");
  const listeningSeconds = (sections.find((item) => item.id === "listening")?.minutes || 0) * 60;
  const sequential = mode === "mock" && readingIndex > 0 && listeningSeconds > 0;
  const firstOpenSection = sequential && sectionIndex >= readingIndex ? readingIndex : 0;
  const question = section?.questions[index];
  // Bỏ nhãn điểm "(3점)" ở đầu đề: điểm đã hiện ở dòng số câu.
  const promptHtml = question?.prompt?.html?.replace(/^\s*\(\d+점\)\s*(<br\s*\/?>\s*)*/, "").trim();
  const group = section?.groups?.find((item) => question && question.no >= item.from && question.no <= item.to);
  const questionKey = question ? `${sectionIndex}:${question.no}` : "";
  const selected = question ? answers[questionKey] : undefined;
  const isChecked = question ? !!checked[questionKey] : false;
  const round = section?.round ?? exam.round;
  const audioUrl = section ? sectionAudioUrl(exam, section) : "";

  const pauseAudio = useCallback(() => {
    stopAtRef.current = null;
    audioRef.current?.pause();
  }, []);

  useEffect(() => () => pauseAudio(), [pauseAudio]);

  // Đang thi thử: ẩn thanh bên trên máy tính để tập trung; nộp bài hoặc thoát thì hiện lại.
  useEffect(() => {
    if (mode !== "mock" || !started || submitted) return;
    document.documentElement.dataset.examRunning = "1";
    return () => { delete document.documentElement.dataset.examRunning; };
  }, [mode, started, submitted]);

  const submit = useCallback(() => {
    if (submittedRef.current) return;
    if (mode === "mock" && !startedRef.current) return;
    submittedRef.current = true;
    const correct = allQuestions.filter((item) => answersRef.current[item.key] === item.answer).length;
    const points = allQuestions.reduce((sum, item) => sum + (answersRef.current[item.key] === item.answer ? (item.points || 2) : 0), 0);
    setScore({ correct, points, total: totalPoints });
    setSubmitted(true);
    pauseAudio();
    if (document.fullscreenElement && fullscreenRootRef.current?.contains(document.fullscreenElement)) {
      void document.exitFullscreen().catch(() => undefined);
    }
    const seconds = mode === "mock" ? examSeconds - timeLeft : allQuestions.length * 30;
    void ApiClient.recordStudySession("topik_archive", allQuestions.length, correct, Math.max(1, Math.round(points / 10)), Math.max(10, seconds));
  }, [allQuestions, examSeconds, mode, pauseAudio, timeLeft, totalPoints]);

  useEffect(() => {
    startedRef.current = started;
    answersRef.current = answers;
    submitRef.current = submit;
  }, [answers, started, submit]);

  useEffect(() => {
    if (mode !== "mock" || !started || submitted) return;
    if (timeLeft <= 0) {
      submitRef.current();
      return;
    }
    const timer = window.setTimeout(() => setTimeLeft((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [mode, started, submitted, timeLeft]);

  useEffect(() => {
    if (!sequential || !started || submitted || sectionIndex >= readingIndex) return;
    if (examSeconds - timeLeft >= listeningSeconds) { pauseAudio(); setSectionIndex(readingIndex); setIndex(0); }
  }, [sequential, started, submitted, sectionIndex, readingIndex, examSeconds, timeLeft, listeningSeconds, pauseAudio]);

  useEffect(() => {
    if (mode !== "mock" || !started || submitted) return;
    const submitWhenLeavingExam = () => {
      if (!submittedRef.current && startedRef.current) submitRef.current();
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") submitWhenLeavingExam();
    };
    const onFullscreenChange = () => {
      if (document.visibilityState === "visible" && !document.fullscreenElement) submitWhenLeavingExam();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      document.removeEventListener("fullscreenchange", onFullscreenChange);
    };
  }, [mode, started, submitted]);

  const play = (start?: number, end?: number) => {
    if (!audioRef.current || !audioUrl) return;
    const requestId = ++playRequestRef.current;
    const audio = audioRef.current;
    if (audio.src !== new URL(audioUrl, window.location.href).href) {
      audio.src = audioUrl;
      audio.load();
    }
    const segmentStart = start ?? 0;
    const segmentEnd = end ?? null;
    stopAtRef.current = end ?? null;
    windowStartRef.current = segmentStart;
    setAudioWindow([segmentStart, segmentEnd]);
    const startPlayback = () => {
      if (requestId !== playRequestRef.current || !audioRef.current) return;
      audio.currentTime = segmentStart;
      audio.playbackRate = mode === "practice" ? playbackRate : 1;
      setAudioTime(segmentStart);
      void audio.play().catch(() => undefined);
    };
    if (audio.readyState >= HTMLMediaElement.HAVE_METADATA) startPlayback();
    else audio.addEventListener("loadedmetadata", startPlayback, { once: true });
  };

  const startMock = async () => {
    const root = fullscreenRootRef.current;
    if (!root?.requestFullscreen) {
      setFullscreenError("Trình duyệt này không hỗ trợ chế độ toàn màn hình. Hãy mở bằng trình duyệt khác để thi thử.");
      return;
    }
    const fullscreenRequest = root.requestFullscreen();
    const listeningIndex = sections.findIndex((item) => item.id === "listening" && item.audio);
    if (listeningIndex >= 0) {
      const listening = sections[listeningIndex];
      const url = sectionAudioUrl(exam, listening);
      const audio = audioRef.current;
      setSectionIndex(listeningIndex);
      setIndex(0);
      setAudioWindow([0, null]);
      if (audio && url) {
        audio.src = url;
        audio.load();
        stopAtRef.current = null;
        void audio.play().catch(() => undefined);
      }
    }
    try {
      await fullscreenRequest;
    } catch {
      pauseAudio();
      setFullscreenError("Chưa thể mở toàn màn hình. Hãy cho phép trang dùng chế độ toàn màn hình rồi thử lại.");
      return;
    }
    setFullscreenError("");
    setStarted(true);
  };

  useEffect(() => {
    if (mode !== "practice" || submitted || section?.id !== "listening" || !question) return;
    const segment = question.audio || question.replay;
    if (segment) play(segment[0], segment[1]);
    else if (section.audio) play();
    // Each question intentionally starts its own official audio interval.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, submitted, sectionIndex, index, audioUrl]);

  const choose = useCallback((optionIndex: number) => {
    if (!question || submitted) return;
    setAnswers((current) => ({ ...current, [questionKey]: optionIndex + 1 }));
    if (mode === "practice") setChecked((current) => ({ ...current, [questionKey]: true }));
  }, [mode, question, questionKey, submitted]);

  const goTo = useCallback((nextSection: number, nextIndex: number) => {
    if (mode === "practice") pauseAudio();
    setSectionIndex(Math.max(0, Math.min(sections.length - 1, nextSection)));
    setIndex(Math.max(0, Math.min(sections[nextSection]?.questions.length - 1 || 0, nextIndex)));
    setShowMap(false);
  }, [mode, pauseAudio, sections]);

  const nextQuestion = useCallback(() => {
    if (!section) return;
    if (index < section.questions.length - 1) goTo(sectionIndex, index + 1);
    else if (sectionIndex < sections.length - 1) goTo(sectionIndex + 1, 0);
    else if (mode === "practice" && !submitted) submit();
  }, [goTo, index, mode, section, sectionIndex, sections.length, submit, submitted]);

  const previousQuestion = useCallback(() => {
    if (!section) return;
    if (index > 0) goTo(sectionIndex, index - 1);
    else if (sectionIndex > firstOpenSection) goTo(sectionIndex - 1, sections[sectionIndex - 1].questions.length - 1);
  }, [goTo, firstOpenSection, index, section, sectionIndex, sections]);

  // Cuộn mượt về đầu câu hỏi mỗi khi chuyển câu
  useEffect(() => {
    if (fullscreenRootRef.current) {
      fullscreenRootRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [sectionIndex, index]);

  // Hỗ trợ phím tắt khi làm bài: Phím mũi tên Trái/Phải để chuyển câu, phím 1-4 để chọn đáp án
  useEffect(() => {
    if (submitted) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea") return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        nextQuestion();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        previousQuestion();
      } else if (["1", "2", "3", "4"].includes(e.key)) {
        const optionIdx = parseInt(e.key, 10) - 1;
        if (question?.options && optionIdx < question.options.length) {
          e.preventDefault();
          choose(optionIdx);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [choose, nextQuestion, previousQuestion, question, submitted]);

  const togglePracticeAudio = () => {
    const audio = audioRef.current;
    if (!audio || !question) return;
    if (!audio.paused) { audio.pause(); return; }
    // Đang dừng giữa đoạn thì phát tiếp, đã hết đoạn thì phát lại từ đầu câu.
    if (stopAtRef.current != null && audio.currentTime < stopAtRef.current - 0.2) void audio.play().catch(() => undefined);
    else play(question.audio?.[0] ?? question.replay?.[0], question.audio?.[1] ?? question.replay?.[1]);
  };

  const changePlaybackRate = (rate: number) => {
    setPlaybackRate(rate);
    if (audioRef.current) audioRef.current.playbackRate = rate;
  };

  const seekPracticeAudio = (value: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const next = Math.max(audioWindow[0], Math.min(audioWindow[1] ?? audio.duration ?? value, value));
    audio.currentTime = next;
    setAudioTime(next);
  };

  const exitFullscreen = () => {
    if (document.fullscreenElement && fullscreenRootRef.current?.contains(document.fullscreenElement)) {
      void document.exitFullscreen().catch(() => undefined);
    }
  };

  if (!section || !question) return <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center text-sm text-slate-300">Không tải được câu hỏi.</div>;

  if (mode === "mock" && !started) return <main ref={fullscreenRootRef} className="topik-archive mx-auto flex max-w-3xl flex-col justify-center space-y-5 px-1 py-6 sm:p-8 min-h-[calc(100dvh-6rem-env(safe-area-inset-bottom))] lg:min-h-[calc(100dvh-2rem)]">
    <style>{ARCHIVE_CSS}</style>
    <audio ref={audioRef} preload="auto" className="hidden" />
    <div className="rounded-3xl bg-slate-900 p-4 sm:p-9">
      <p className="text-xs font-black uppercase tracking-wider text-amber-300">Thi thử {exam.level}, kỳ {exam.round}</p>
      <h1 className="mt-3 text-2xl font-black text-white sm:text-3xl">Sẵn sàng bắt đầu bài thi?</h1>
      {canChoosePart && <div role="radiogroup" aria-label="Phần thi" className="mt-5 grid grid-cols-3 gap-2">
        {(["all", "listening", "reading"] as const).map((item) => {
          const count = exam.sections.filter((x) => hasQuestions(x) && inPart(x, item)).reduce((sum, x) => sum + x.questions.length, 0);
          return <button key={item} type="button" role="radio" aria-checked={part === item}
            onClick={() => { setPart(item); setSectionIndex(0); setIndex(0); setTimeLeft(partMinutes(exam, item) * 60); }}
            className={`min-h-16 min-w-0 rounded-xl border px-1.5 py-2.5 text-center transition ${part === item ? "border-amber-500 bg-amber-500/10" : "border-slate-700 hover:bg-slate-800"}`}>
            <span className={`block text-sm font-black ${part === item ? "text-amber-300" : "text-white"}`}>{PART_LABEL[item]}</span>
            <span className="mt-0.5 block text-xs leading-5 text-slate-400">{count} câu<br />{partMinutes(exam, item)} phút</span>
          </button>;
        })}
      </div>}
      <p className="mt-4 text-sm leading-6 text-slate-300">Bài thi kéo dài {examSeconds / 60} phút. Khi bắt đầu, đề sẽ mở toàn màn hình{sections.some((item) => item.id === "listening") ? " và phần nghe tự phát liên tục một lần. Thanh nghe chỉ hiển thị tiến độ; không thể tua hoặc tạm dừng" : ""}.</p>
      {/* Điện thoại: hai nút xếp dọc cùng bề rộng; màn rộng: nằm cùng hàng. */}
      <div className="mt-6 grid gap-3 sm:flex">
        <button onClick={startMock} className="min-h-12 rounded-xl bg-amber-500 px-5 py-3 text-sm font-black text-slate-950 hover:bg-amber-400">Bắt đầu thi</button>
        <button onClick={onExit} className="min-h-12 rounded-xl border border-slate-700 px-5 py-3 text-sm font-bold text-slate-300 hover:bg-slate-800">Quay lại kho đề</button>
      </div>
      {fullscreenError && <p role="alert" className="mt-4 text-sm font-bold text-rose-300">{fullscreenError}</p>}
    </div>
  </main>;

  return <main ref={fullscreenRootRef} className={`topik-archive ${mode === "mock" ? "h-[100dvh] max-h-[100dvh] min-h-[100dvh] w-full flex flex-col overflow-y-auto overflow-x-hidden bg-slate-950" : "mx-auto max-w-4xl space-y-4 pb-24 animate-fadeIn"}`}>
    <style>{ARCHIVE_CSS}</style>
    <audio ref={audioRef} onLoadedMetadata={(event) => setAudioDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)} onDurationChange={(event) => setAudioDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)} onTimeUpdate={(event) => { const current = event.currentTarget.currentTime; setAudioTime(current); if (stopAtRef.current != null && current >= stopAtRef.current) { if (loopRef.current) event.currentTarget.currentTime = windowStartRef.current; else { event.currentTarget.pause(); stopAtRef.current = null; } } }} onEnded={(event) => { if (mode === "practice" && loopRef.current) { event.currentTarget.currentTime = windowStartRef.current; void event.currentTarget.play().catch(() => undefined); } }} onPlay={() => setIsPlaying(true)} onPause={(event) => { setIsPlaying(false); const audio = event.currentTarget; if (mode === "mock" && startedRef.current && !submittedRef.current && audio.currentTime < audio.duration) void audio.play().catch(() => undefined); }} preload="auto" className="hidden" />
    
    {/* Thi thử: thanh thời gian phủ ngang mép trên, thanh Trước/Tiếp phủ ngang mép dưới, không đệm thừa. */}
    {/* Thi thử không điều khiển được audio, nên không cần thanh kéo: chỉ một vạch tiến trình mảnh dưới thanh thời gian. */}
    {mode === "mock" && <div className="sticky top-0 z-40 shrink-0"><TimeBar timeLeft={timeLeft} total={examSeconds} />
      {section?.id === "listening" && section.audio && <div className="h-1 bg-sky-500/15" aria-hidden="true"><div className="h-full bg-sky-500 transition-[width] duration-500 ease-linear" style={{ width: `${audioDuration > 0 ? Math.min(100, (audioTime / audioDuration) * 100) : 0}%` }} /></div>}
    </div>}
    <div className={mode === "mock" ? "mx-auto flex w-full max-w-5xl flex-1 flex-col gap-2 sm:px-6 sm:pt-3" : "space-y-4"}>
      <header className={mode === "mock" ? "hidden" : "flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-900 p-4"}>
        {mode === "mock" ? <button onClick={() => { if (window.confirm("Bỏ thi và thoát khỏi bài thi này? Tiến độ hiện tại sẽ không được lưu.")) { exitFullscreen(); onExit(); } }} className="inline-flex items-center gap-2 rounded-lg border border-rose-400/30 bg-rose-400/10 px-3 py-2 text-xs font-bold text-rose-200 hover:bg-rose-400/20"><ArrowLeft className="h-4 w-4" /> Bỏ thi</button> : <button onClick={() => { pauseAudio(); onExit(); }} className="inline-flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-white"><ArrowLeft className="h-4 w-4" /> {exam.title ? "TOPIK" : "Kho đề"}</button>}
        {mode !== "mock" && <div className="order-first w-full text-center sm:order-none sm:w-auto"><p className="text-xs font-black text-white">{exam.title ?? `${exam.level}, kỳ ${exam.round} (${exam.year})`}</p></div>}
        <div className="flex items-center gap-2">
          <button onClick={() => setShowMap((value) => !value)} className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-[11px] font-bold text-slate-300"><ListChecks className="h-4 w-4" />{Object.keys(answers).length}/{allQuestions.length}</button>
        </div>
      </header>

      {mode !== "mock" && sections.length > 1 && sections.length <= 2 && <div className="flex flex-wrap gap-2">
        {sections.map((item, itemIndex) => <button key={itemIndex} onClick={() => goTo(itemIndex, 0)} className={`rounded-xl border px-4 py-2 text-xs font-black transition ${itemIndex === sectionIndex ? "border-sky-400/60 bg-sky-400/10 text-sky-700 dark:text-sky-200" : "border-slate-800 bg-slate-900/60 text-slate-400 hover:text-white"}`}>{item.id === "listening" ? <Headphones className="mr-1.5 inline h-3.5 w-3.5" /> : null}{item.round ? `Kỳ ${item.round}` : item.id === "listening" ? "Nghe" : "Đọc"} ({item.questions.length} câu)</button>)}
      </div>}

      {showMap && <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
        <div className="mb-3 flex items-center justify-between"><p className="text-xs font-black text-white">Bản đồ câu hỏi</p><span className="text-[10px] text-slate-500">Đã chọn {Object.keys(answers).length}/{allQuestions.length}</span></div>
        {sections.map((item, itemIndex) => itemIndex < firstOpenSection ? null : <div key={itemIndex} className="mb-3 last:mb-0"><p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">{item.round ? `Kỳ ${item.round} · ${item.year}` : item.id === "listening" ? "Nghe" : "Đọc"}</p><div className="grid grid-cols-8 gap-1.5 sm:grid-cols-10">{item.questions.map((q, qIndex) => <button key={q.no} onClick={() => goTo(itemIndex, qIndex)} className={`h-8 rounded-md border text-[10px] font-bold ${itemIndex === sectionIndex && qIndex === index ? "border-sky-400 bg-sky-400/15 text-sky-200" : answers[`${itemIndex}:${q.no}`] ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200" : "border-slate-700 text-slate-500"}`}>{q.no}</button>)}</div></div>)}
      </div>}

      <section className={mode === "mock" ? "flex flex-1 flex-col bg-slate-900 p-4 sm:rounded-t-2xl sm:p-6" : "rounded-2xl bg-slate-900 p-4 sm:p-6"}>
        {/* Một dòng: số câu đậm, điểm nhạt ngay sau. */}
        <p className="flex items-center gap-1 text-xs leading-5"><span className="font-black text-sky-300">{section.round ? `Câu ${question.no}, kỳ ${section.round} (${section.year})` : `Câu ${question.no}/${exam.level === "TOPIK I" ? 70 : 100}`}</span> <span className="text-slate-500">({question.points || 2} điểm)</span>
          {mode === "mock" && section.id === "listening" && section.audio && <span className="ml-auto inline-flex items-center gap-1 font-mono text-[11px] tabular-nums text-sky-300" aria-label="Bài nghe"><Headphones className="h-3.5 w-3.5" aria-hidden="true" />{formatTime(audioTime)}<span className="text-slate-500">/{formatTime(audioDuration)}</span></span>}</p>

        {mode === "practice" && section.id === "listening" && section.audio && <div className="mt-3 rounded-xl bg-slate-950/60 p-3" aria-label="Bài nghe">
          <div className="flex items-center gap-3">
            <button onClick={togglePracticeAudio} aria-label={isPlaying ? "Tạm dừng" : "Phát"} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-500 text-white hover:bg-sky-600">{isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}</button>
            <input aria-label="Tiến trình audio" type="range" min={audioWindow[0]} max={Math.max(audioWindow[1] ?? audioDuration, 0.1)} step="0.1" value={Math.min(audioTime, Math.max(audioWindow[1] ?? audioDuration, 0.1))} disabled={!audioDuration} onChange={(event) => seekPracticeAudio(Number(event.target.value))} className="h-1.5 min-w-0 flex-1 cursor-pointer accent-sky-500" />
            <span className="shrink-0 font-mono text-[11px] text-slate-400">{formatTime(Math.max(0, audioTime - audioWindow[0]))} / {formatTime(Math.max(0, (audioWindow[1] ?? audioDuration) - audioWindow[0]))}</span>
          </div>
          {mode === "practice" ? <div className="mt-2 flex flex-wrap items-center gap-1.5">
            {PLAYBACK_RATES.map((rate) => <button key={rate} onClick={() => changePlaybackRate(rate)} aria-pressed={playbackRate === rate} className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${playbackRate === rate ? "bg-sky-500 text-white" : "bg-slate-800 text-slate-300 hover:text-white"}`}>{rate}×</button>)}
            <button onClick={() => { loopRef.current = !loop; setLoop(!loop); }} aria-pressed={loop} className={`ml-auto inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-bold ${loop ? "bg-sky-500 text-white" : "bg-slate-800 text-slate-300 hover:text-white"}`}><Repeat className="h-3.5 w-3.5" /> Lặp lại</button>
          </div> : null}
        </div>}
        {group?.instruction && <div className="mt-4 rounded-xl bg-slate-950/60 px-4 py-3"><p className="whitespace-pre-line text-xs leading-6 text-slate-300" dangerouslySetInnerHTML={{ __html: safeHtml(group.instruction) }} /></div>}
        {group?.example && <div className="mt-3 rounded-xl bg-slate-950/60 px-4 py-3 font-noto text-xs leading-6 text-slate-300">
          <p className="font-bold text-slate-400">&lt;보기&gt;</p>
          {group.example.html && <div className="[&_br+br]:hidden" dangerouslySetInnerHTML={{ __html: safeHtml(group.example.html) }} />}
          {group.example.options && <p className="mt-1">{group.example.options.map((option, optionIndex) => <span key={optionIndex} className={`mr-4 inline-block ${optionIndex + 1 === group.example?.answer ? "font-bold text-slate-100" : ""}`}>{"①②③④"[optionIndex]} {option}</span>)}</p>}
        </div>}
        {group?.passage && <div className="mt-4 whitespace-pre-line rounded-xl bg-slate-950/60 p-4 font-noto text-sm leading-7 text-slate-100" dangerouslySetInnerHTML={{ __html: safeHtml(group.passage) }} />}

        {promptHtml && <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/60 p-4 font-noto text-sm leading-7 text-slate-100 [&_.exam-box]:rounded-lg [&_.exam-box]:border [&_.exam-box]:border-slate-700 [&_.exam-box]:p-3 [&_b]:font-black" dangerouslySetInnerHTML={{ __html: safeHtml(promptHtml) }} />}
        {question.prompt?.image && <figure className="mt-4 overflow-hidden rounded-xl border border-slate-800 bg-white p-2 text-center"><img src={imageUrl(round, question.prompt.image)} alt={question.prompt.alt || `Câu ${question.no}`} className="mx-auto max-h-[300px] sm:max-h-[340px] md:max-h-[360px] w-auto max-w-full object-contain" loading="lazy" /></figure>}

        <div className={`mt-4 grid gap-2 pb-2 ${question.layout === 4 ? "sm:grid-cols-2" : question.layout === 2 ? "sm:grid-cols-2" : ""}`}>
          {(question.options || []).map((option, optionIndex) => {
            const active = selected === optionIndex + 1;
            const correct = question.answer === optionIndex + 1;
            const reveal = submitted || (mode === "practice" && isChecked);
            const style = reveal && correct ? "border-emerald-500/60 bg-emerald-500/10" : reveal && active && !correct ? "border-rose-500/60 bg-rose-500/10" : active ? "border-sky-400/60 bg-sky-400/10" : "border-slate-800 bg-slate-950/50 hover:border-slate-600";
            return <button key={optionIndex} onClick={() => choose(optionIndex)} disabled={submitted} className={`flex min-h-12 items-start gap-3 rounded-xl border p-3 text-left transition ${style}`}>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-xs font-black text-white">{optionIndex + 1}</span>
              <span className="min-w-0 flex-1">
                {option.html && <span className="block whitespace-pre-line font-noto text-sm leading-6 text-slate-100" dangerouslySetInnerHTML={{ __html: safeHtml(option.html) }} />}
                {option.image && <img src={imageUrl(round, option.image)} alt={option.alt || `Lựa chọn ${optionIndex + 1}`} className="mt-2 max-h-48 w-full rounded-lg bg-white object-contain" loading="lazy" />}
              </span>
              {reveal && correct && <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-300" />}
              {reveal && active && !correct && <XCircle className="mt-1 h-4 w-4 shrink-0 text-rose-300" />}
            </button>;
          })}
        </div>

        {(submitted || (mode === "practice" && isChecked)) && <div className="mt-4 rounded-xl border border-indigo-400/20 bg-indigo-400/[0.05] p-4">
          <p className="text-[10px] font-black uppercase tracking-wider text-indigo-300">Đáp án {question.answer} · Giải thích</p>
          <div className="mt-1 whitespace-pre-line text-sm leading-6 text-slate-200">{question.explanation || `Đáp án đúng là ${question.answer}.`}</div>
        </div>}

        {mode === "mock" && <div className="flex-1" />}
        {/* Thanh chuyển câu và nộp bài dính chân (sticky bottom) giúp luôn nhìn thấy và thao tác ngay cả khi ảnh hoặc bài đọc rất dài */}
        <div className={`sticky bottom-0 z-20 -mx-4 -mb-4 sm:-mx-6 sm:-mb-6 mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-slate-900/95 backdrop-blur-md p-3.5 sm:p-4 ${mode === "mock" ? "" : "rounded-b-2xl"}`}>
          {mode === "mock" ? <>
            {/* Thi thử: Trước bên trái, Nộp bài giữa, Tiếp bên phải; ô trống giữ chỗ để Nộp bài luôn ở giữa. */}
            <div className="grid w-full grid-cols-3 items-center gap-2">
              <button onClick={previousQuestion} disabled={sectionIndex === firstOpenSection && index === 0} className="justify-self-start rounded-lg border border-slate-700 px-3.5 py-2 text-xs font-bold text-slate-300 hover:bg-slate-800 disabled:opacity-40 transition">← Trước</button>
              <button onClick={() => { const left = allQuestions.length - Object.keys(answers).length; if (window.confirm(left > 0 ? `Còn ${left} câu chưa chọn đáp án. Nộp bài?` : "Nộp bài?")) submit(); }} disabled={submitted} className="justify-self-center rounded-lg border border-emerald-600 px-5 py-2 text-xs font-black !text-emerald-700 transition hover:bg-emerald-50 active:scale-95 disabled:opacity-40 dark:border-emerald-400/60 dark:!text-emerald-300 dark:hover:bg-emerald-400/10">Nộp bài</button>
              {!submitted && (sectionIndex < sections.length - 1 || index < section.questions.length - 1) ? <button onClick={nextQuestion} className="inline-flex items-center gap-1.5 justify-self-end rounded-lg bg-sky-700 px-4 py-2 text-xs font-black !text-white transition hover:bg-sky-800 active:scale-95 dark:bg-sky-600 dark:hover:bg-sky-500">Tiếp <ArrowRight className="h-3.5 w-3.5" /></button> : <span />}
            </div>
          </> : <>
          <button onClick={previousQuestion} disabled={sectionIndex === 0 && index === 0} className="rounded-lg border border-slate-700 px-3.5 py-2 text-xs font-bold text-slate-300 hover:bg-slate-800 disabled:opacity-40 transition">← Trước</button>
          <div className="flex flex-wrap items-center gap-2">
            {mode === "practice" && !isChecked && <button onClick={() => setChecked((current) => ({ ...current, [questionKey]: true }))} disabled={!selected} className="rounded-lg border border-amber-400/30 px-4 py-2 text-xs font-black text-amber-200 hover:bg-amber-400/10 disabled:opacity-40">Kiểm tra</button>}
            {!submitted && (sectionIndex < sections.length - 1 || index < section.questions.length - 1) && <button onClick={nextQuestion} className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 px-4 py-2 text-xs font-black text-white transition active:scale-95">Tiếp <ArrowRight className="h-3.5 w-3.5" /></button>}
            {!submitted && sectionIndex === sections.length - 1 && index === section.questions.length - 1 && <button onClick={submit} className="rounded-lg bg-emerald-500 hover:bg-emerald-400 px-5 py-2 text-xs font-black text-white transition active:scale-95">Nộp bài</button>}
          </div>
          </>}
        </div>
      </section>

      {submitted && score && <section className="rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.05] p-5 text-center">
        <p className="text-xs font-bold text-slate-300">Kết quả · {exam.title ?? `Kỳ ${exam.round} · ${exam.level}`}</p>
        <p className="mt-1 text-4xl font-black text-emerald-300">{score.points}<span className="text-lg text-emerald-200/70">/{score.total} điểm</span></p>
        <p className="mt-1 text-xs text-slate-400">{score.correct}/{allQuestions.length} câu đúng · {Math.round(score.correct / allQuestions.length * 100)}% chính xác</p>
        <p className="mt-2 text-[10px] text-slate-500">Điểm luyện tập nội bộ, không phải kết quả do NIIED cấp.</p>
        <div className="mt-4 flex flex-wrap justify-center gap-2"><button onClick={() => { setAnswers({}); setChecked({}); setSubmitted(false); setScore(null); submittedRef.current = false; setSectionIndex(0); setIndex(0); setTimeLeft(mode === "mock" ? examSeconds : 0); if (mode === "mock") { exitFullscreen(); setStarted(false); } }} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-4 py-2 text-xs font-bold text-slate-200"><RotateCcw className="h-3.5 w-3.5" /> Làm lại</button>{mode === "practice" && <button onClick={() => { pauseAudio(); onExit(); }} className="rounded-lg bg-slate-800 px-4 py-2 text-xs font-bold text-slate-200">{exam.title ? "Chọn dạng khác" : "Chọn đề khác"}</button>}</div>
      </section>}
    </div>
  </main>;
}

export function TopikArchiveModule() {
  const router = useRouter();
  const [catalog, setCatalog] = useState<CatalogExam[] | null>(null);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<"TOPIK I" | "TOPIK II">("TOPIK I");
  const [active, setActive] = useState<{ id: string; mode: Mode } | null>(null);
  const [exam, setExam] = useState<ArchiveExam | null>(null);
  // ?type=<id>: ôn một dạng đề, gộp đúng các câu đó ở mọi kỳ trong kho.
  const [questionTypeId, setQuestionTypeId] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const typeId = params.get("type") || "";
    if (findTopikQuestionType(typeId)) {
      const timer = window.setTimeout(() => setQuestionTypeId(typeId), 0);
      return () => window.clearTimeout(timer);
    }
    const id = params.get("id") || "";
    const mode = params.get("mode");
    if (!id || (mode !== "practice" && mode !== "mock")) return;
    const timer = window.setTimeout(() => setActive({ id, mode }), 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    void fetch("/topik-archive/data/index.json", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : Promise.reject(new Error("Không tải được danh mục đề.")))
      .then((data) => setCatalog(Array.isArray(data?.exams) ? data.exams : []))
      .catch((reason) => setError(reason instanceof Error ? reason.message : "Không tải được danh mục đề."));
  }, []);

  useEffect(() => {
    if (!active) return;
    void fetch(`/topik-archive/data/${active.id}.json`, { cache: "no-store" })
      .then((response) => response.ok ? response.json() : Promise.reject(new Error("Không tải được đề.")))
      .then((data) => setExam(data))
      .catch((reason) => setError(reason instanceof Error ? reason.message : "Không tải được đề."));
  }, [active]);

  useEffect(() => {
    const type = findTopikQuestionType(questionTypeId);
    if (!type || !catalog) return;
    const level = type.level === "topik1" ? "TOPIK I" : "TOPIK II";
    const rounds = catalog.filter((item) => item.level === level).sort((a, b) => b.round - a.round);
    void Promise.all(rounds.map((item) => fetch(`/topik-archive/data/${item.id}.json`).then((response) => response.ok ? response.json() as Promise<ArchiveExam> : null).catch(() => null)))
      .then((loaded) => {
        const sections: ArchiveSection[] = [];
        for (const source of loaded) {
          const part = source?.sections.find((item) => item.id === type.skill);
          if (!source || !part) continue;
          const questions = part.questions.filter((question) => question.no >= type.from && question.no <= type.to);
          if (!questions.length) continue;
          sections.push({ ...part, title: `Kỳ ${source.round} · ${source.year}`, round: source.round, year: source.year, questions, groups: (part.groups || []).filter((group) => group.to >= type.from && group.from <= type.to) });
        }
        if (!sections.length) { setError("Không tải được câu hỏi của dạng đề này."); return; }
        setExam({ id: `type:${type.id}`, round: 0, year: 0, level, sections, title: `${level} · ${type.skill === "listening" ? "Nghe" : "Đọc"} câu ${type.from}–${type.to} · ${type.title}` });
      });
  }, [catalog, questionTypeId]);

  const exams = useMemo(() => (catalog || []).filter((item) => item.level === tab), [catalog, tab]);

  if (questionTypeId) {
    if (error) return <main className="mx-auto max-w-3xl p-6"><div className="rounded-2xl border border-rose-400/30 bg-rose-400/[0.06] p-6 text-center text-sm text-rose-200">{error}</div><a href="/topik/on-tap" className="mt-4 inline-block rounded-lg border border-slate-700 px-4 py-2 text-xs font-bold text-slate-300">← Ôn TOPIK</a></main>;
    if (!exam || exam.id !== `type:${questionTypeId}`) return <main className="mx-auto flex min-h-[50vh] max-w-3xl items-center justify-center p-6"><Loader2 className="h-6 w-6 animate-spin text-sky-400" /><span className="ml-2 text-sm text-slate-300">Đang gom câu hỏi từ các kỳ thi...</span></main>;
    return <ExamRunner exam={exam} mode="practice" onExit={() => { const type = findTopikQuestionType(questionTypeId); router.push(type ? `/topik/on-tap?level=${type.level === "topik2" ? 2 : 1}&skill=${type.skill}` : "/topik"); }} />;
  }

  if (active) {
    if (error) return <main className="mx-auto max-w-3xl p-6"><div className="rounded-2xl border border-rose-400/30 bg-rose-400/[0.06] p-6 text-center text-sm text-rose-200">{error}</div><button onClick={() => { setError(""); setActive(null); }} className="mt-4 rounded-lg border border-slate-700 px-4 py-2 text-xs font-bold text-slate-300">← Về kho đề</button></main>;
    if (!exam || exam.id !== active.id) return <main className="mx-auto flex min-h-[50vh] max-w-3xl items-center justify-center p-6"><Loader2 className="h-6 w-6 animate-spin text-sky-400" /><span className="ml-2 text-sm text-slate-300">Đang tải đề...</span></main>;
    return <ExamRunner exam={exam} mode={active.mode} onExit={() => setActive(null)} />;
  }

  return <div className="topik-apple"><section className="ta-section"><div className="ta-container">
    <a className="ta-link ta-back" href="/topik"><ArrowLeft aria-hidden="true" /> TOPIK</a>
    <div className="ta-section-head">
      <h1 className="ta-h2">Thi thử</h1>
      <div className="ta-tabs" role="tablist" aria-label="Cấp TOPIK">
        {(["TOPIK I", "TOPIK II"] as const).map((level) => <button key={level} type="button" role="tab" aria-selected={tab === level} className="ta-tab" onClick={() => setTab(level)}>{level}</button>)}
      </div>
    </div>
    {error && <p role="alert" className="ta-set-meta">{error}</p>}
    {!catalog && !error && <p className="ta-set-meta"><Loader2 className="mr-2 inline h-4 w-4 animate-spin" />Đang tải kho đề...</p>}
    <div className="ta-set-grid">
      {exams.map((item) => <button key={item.id} type="button" className="ta-set-card" style={{ gridTemplateColumns: "minmax(0, 1fr) 22px" }} onClick={() => setActive({ id: item.id, mode: "mock" })}>
        <span>
          <span className="ta-set-title">Kỳ {item.round} <span className="ta-set-year">({item.year})</span></span>
          <span className="ta-set-sub">{item.questions} câu, {item.level === "TOPIK I" ? 100 : 130} phút</span>
        </span>
        <span className="ta-set-go" aria-hidden="true"><ArrowRight /></span>
      </button>)}
    </div>
    <p className="ta-set-meta" style={{ marginTop: 16 }}>Đề, ảnh và audio © NIIED/TOPIK.</p>
  </div></section></div>;
}
