"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { TOPIK_QUESTION_BANK, TopikQuestion } from "../data/topikQuestionBank";
import { TOPIK_I_FILL_BLANK_EXAMS } from "../data/topikFillBlankExams";
import writingBankRaw from "../data/topikWritingBank.json";
import officialPapersRaw from "../data/topikOfficialPapers.json";
import { TOPIK_QUESTION_TYPES, type TopikQuestionType } from "../data/topikQuestionTypes";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  Eye,
  EyeOff,
  FileText,
  Headphones,
  Lock,
  ListChecks,
  Pencil,
  RotateCcw,
  Volume2,
  XCircle,
} from "lucide-react";
import { ApiClient } from "../lib/apiClient";

// Luyện viết chưa ổn định (chưa chấm bài, câu 53 thiếu biểu đồ): khoá nút và trang /topik/viet tới khi xong.
const WRITING_LOCKED = true;

type ExamSet = {
  id: string;
  title: string;
  subtitle: string;
  section: string;
  icon: React.ElementType;
  duration: number;
  questions: TopikQuestion[];
  instruction?: string;
};

type WritingItem = {
  id: number;
  questionNo: number;
  category: string;
  topic: string;
  promptText: string;
  modelAnswers: string[];
  views: number;
};

type OfficialPaper = {
  round: number;
  level: string;
  type: string;
  format: string;
  file: string;
  sizeMb: number;
};

const WRITING_BANK = writingBankRaw as WritingItem[];
const OFFICIAL_PAPERS = officialPapersRaw as OfficialPaper[];

const QUESTION_GROUPS: Omit<ExamSet, "questions">[] = [
  { id: "mini", title: "Bộ luyện tổng hợp", subtitle: "Đọc · nghe · từ vựng và ngữ pháp", section: "all", icon: BookOpen, duration: 15 },
  { id: "listening", title: "Luyện nghe", subtitle: "Nghe hội thoại, chọn đáp án", section: "listening", icon: Headphones, duration: 5 },
  { id: "reading", title: "Luyện đọc", subtitle: "Đọc hiểu và tìm thông tin", section: "reading", icon: BookOpen, duration: 10 },
  { id: "grammar", title: "Từ vựng & ngữ pháp", subtitle: "220+ câu trắc nghiệm ngữ pháp & từ vựng", section: "grammar", icon: ListChecks, duration: 15 },
];

const WRITING_LABELS: Record<number, string> = {
  51: "Điền câu vào văn bản thực dụng",
  52: "Điền câu vào đoạn văn",
  53: "Mô tả biểu đồ, số liệu",
  54: "Viết luận 600–700 chữ",
};

const OFFICIAL_EXAM_SESSIONS = [
  { round: 102, year: 2025 },
  { round: 96, year: 2024 },
  { round: 91, year: 2023 },
  { round: 83, year: 2022 },
  { round: 64, year: 2019 },
  { round: 60, year: 2018 },
  { round: 52, year: 2017 },
  { round: 47, year: 2016 },
  { round: 41, year: 2015 },
  { round: 37, year: 2014 },
  { round: 36, year: 2014 },
  { round: 35, year: 2014 },
];

type TopikExamModuleProps = {
  /** Mở thẳng một bộ luyện (dùng cho trang riêng /topik/grammar). */
  initialSetId?: string;
  /** Rời khỏi bài luyện thì điều hướng đi đâu (mặc định: ở lại trang). */
  onExit?: () => void;
  /** Trang nào của cụm TOPIK: hub 3 nút (/topik), ôn tập (/topik/on-tap), luyện viết (/topik/viet), đề gốc (/topik/de-goc). */
  view?: "hub" | "review" | "writing" | "papers";
};

type ReviewSkill = "listening" | "reading" | "writing";

export const TopikExamModule: React.FC<TopikExamModuleProps> = ({ initialSetId, onExit, view = "hub" }) => {
  // Trang Ôn TOPIK: cấp và kỹ năng nằm trên URL (?level=2&skill=reading) để nút Back quay lại đúng bước.
  const [level, setLevel] = useState<"I" | "II">("I");
  const [skill, setSkill] = useState<ReviewSkill | null>(null);
  const [activeSet, setActiveSet] = useState<ExamSet | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [finalScore, setFinalScore] = useState<number | null>(null);
  const [showQuestionMap, setShowQuestionMap] = useState(false);
  const submittedRef = useRef(false);
  const selectedAnswersRef = useRef(selectedAnswers);
  selectedAnswersRef.current = selectedAnswers;

  // State cho phần Luyện Viết (Câu 51~54)
  const [writingFilter, setWritingFilter] = useState<number | "all">("all");
  const [selectedWritingPrompt, setSelectedWritingPrompt] = useState<WritingItem | null>(null);
  const [writingDraft, setWritingDraft] = useState<string>("");
  const [writingDraftA, setWritingDraftA] = useState<string>("");
  const [writingDraftB, setWritingDraftB] = useState<string>("");
  const [showModelAnswer, setShowModelAnswer] = useState<boolean>(false);

  // State cho phần Tài liệu gốc

  // Đọc cấp/kỹ năng (trang Ôn TOPIK) hoặc câu viết (?q=51) từ URL; nghe popstate để nút Back của trình duyệt chạy đúng.
  useEffect(() => {
    const readUrl = () => {
      const params = new URLSearchParams(window.location.search);
      setLevel(params.get("level") === "2" ? "II" : "I");
      const nextSkill = params.get("skill");
      setSkill(nextSkill === "listening" || nextSkill === "reading" || (nextSkill === "writing" && !WRITING_LOCKED) ? nextSkill : null);
      const q = Number(params.get("q"));
      if ([51, 52, 53, 54].includes(q)) setWritingFilter(q);
    };
    const timer = window.setTimeout(readUrl, 0);
    window.addEventListener("popstate", readUrl);
    return () => { window.clearTimeout(timer); window.removeEventListener("popstate", readUrl); };
  }, []);

  const openReview = (nextLevel: "I" | "II", nextSkill: ReviewSkill | null, replace = false) => {
    setLevel(nextLevel);
    setSkill(nextSkill);
    const url = `/topik/on-tap?level=${nextLevel === "II" ? 2 : 1}${nextSkill ? `&skill=${nextSkill}` : ""}`;
    if (replace) window.history.replaceState(null, "", url);
    else window.history.pushState(null, "", url);
  };

  const sets = useMemo<ExamSet[]>(() => QUESTION_GROUPS.map((set) => ({
    ...set,
    questions: set.section === "all" ? TOPIK_QUESTION_BANK : TOPIK_QUESTION_BANK.filter((question) => question.section === set.section),
  })).filter((set) => set.questions.length > 0), []);

  const fillBlankSets = useMemo<ExamSet[]>(() => TOPIK_I_FILL_BLANK_EXAMS.map((set) => ({
    ...set,
    section: "grammar",
    icon: ListChecks,
  })), []);

  const handleSubmit = useCallback(() => {
    if (submittedRef.current || !activeSet) return;
    submittedRef.current = true;
    setIsSubmitted(true);
    const correct = activeSet.questions.reduce((sum, question) => sum + (selectedAnswersRef.current[question.id] === question.correctAnswer ? 1 : 0), 0);
    setFinalScore(correct);
    const accuracy = activeSet.questions.length ? Math.round(correct / activeSet.questions.length * 100) : 0;
    ApiClient.recordStudySession("topik", activeSet.questions.length, correct, Math.round(accuracy / 2), Math.max(0, activeSet.duration * 60 - timeLeft));
  }, [activeSet, timeLeft]);

  useEffect(() => {
    if (!activeSet || isSubmitted) return;
    if (timeLeft <= 0) { handleSubmit(); return; }
    const timer = window.setTimeout(() => setTimeLeft((prev) => Math.max(0, prev - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [activeSet, handleSubmit, isSubmitted, timeLeft]);

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentIndex]);

  const startSet = (set: ExamSet) => {
    submittedRef.current = false;
    setActiveSet(set);
    setCurrentIndex(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setFinalScore(null);
    setTimeLeft(set.duration * 60);
    setShowQuestionMap(false);
  };

  const initialSetStartedRef = useRef(false);
  useEffect(() => {
    if (initialSetStartedRef.current || !initialSetId) return;
    const set = sets.find((item) => item.id === initialSetId);
    if (!set) return;
    initialSetStartedRef.current = true;
    startSet(set);
  }, [initialSetId, sets]);

  const returnToCatalog = () => {
    window.speechSynthesis?.cancel();
    setActiveSet(null);
    setIsSubmitted(false);
    onExit?.();
  };

  const formatTime = (seconds: number) => `${Math.floor(seconds / 60).toString().padStart(2, "0")}:${(seconds % 60).toString().padStart(2, "0")}`;
  const currentQ = activeSet?.questions[currentIndex];

  useEffect(() => {
    if (!activeSet || isSubmitted) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea") return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        setCurrentIndex((index) => Math.min(activeSet.questions.length - 1, index + 1));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setCurrentIndex((index) => Math.max(0, index - 1));
      } else if (["1", "2", "3", "4"].includes(e.key) && currentQ) {
        e.preventDefault();
        const optionIndex = Number(e.key) - 1;
        setSelectedAnswers((answers) => ({ ...answers, [currentQ.id]: optionIndex }));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeSet, currentIndex, currentQ, isSubmitted]);

  const playListeningPassage = () => {
    if (!currentQ?.passage || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(currentQ.passage);
    utterance.lang = "ko-KR";
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  };

  const filteredWritingPrompts = useMemo(() => {
    if (writingFilter === "all") return WRITING_BANK;
    return WRITING_BANK.filter((w) => w.questionNo === writingFilter);
  }, [writingFilter]);

  const groupedPapers = useMemo(() => {
    const map = new Map<number, OfficialPaper[]>();
    for (const p of OFFICIAL_PAPERS) {
      const list = map.get(p.round) || [];
      list.push(p);
      map.set(p.round, list);
    }
    return Array.from(map.entries()).sort((a, b) => b[0] - a[0]);
  }, []);

  if (!activeSet) {
    const grammarCount = TOPIK_QUESTION_BANK.filter((question) => question.section === "grammar").length;
    const levelKey = level === "I" ? "topik1" : "topik2";
    const writingCount = (questionNo: number) => WRITING_BANK.filter((item) => item.questionNo === questionNo).length;
    const roundCount = OFFICIAL_EXAM_SESSIONS.length;
    const skills: { id: ReviewSkill; label: string; sub: string; icon: React.ElementType; locked?: boolean }[] = [
      { id: "listening", label: "Nghe", sub: `Câu 1–${level === "I" ? 30 : 50}`, icon: Headphones },
      { id: "reading", label: "Đọc", sub: level === "I" ? "Câu 31–70 · từ vựng, ngữ pháp" : "Câu 1–50", icon: BookOpen },
      ...(level === "II" ? [{ id: "writing" as const, label: "Viết", sub: WRITING_LOCKED ? "Đang hoàn thiện" : "Câu 51–54", icon: WRITING_LOCKED ? Lock : Pencil, locked: WRITING_LOCKED }] : []),
    ];
    const typeCard = (type: TopikQuestionType) => (
      <a key={type.id} className="ta-set-card" href={`/topik/archive?type=${type.id}`}>
        <span className="ta-set-icon ta-set-no">{type.from === type.to ? type.from : `${type.from}–${type.to}`}</span>
        <span>
          <span className="ta-set-title">{type.title}</span>
          <span className="ta-set-meta">{(type.to - type.from + 1) * roundCount} câu từ {roundCount} kỳ thi</span>
        </span>
        <span className="ta-set-go" aria-hidden="true"><ArrowRight /></span>
      </a>
    );
    const backLink = (href: string, label: string) => (
      <a className="ta-link ta-back" href={href}><ArrowLeft aria-hidden="true" /> {label}</a>
    );

    return (
      <div className="topik-apple">
        {view === "hub" && (
          <section className="ta-section">
            <div className="ta-container">
              <h1 className="ta-h2">TOPIK</h1>
              <div className="ta-hub-grid">
                <a className="ta-hub-card" href="/topik/archive">
                  <Clock3 aria-hidden="true" />
                  <span className="ta-hub-title">Thi thử</span>
                  <span className="ta-hub-sub">Đề thật, tính giờ như thi thật</span>
                </a>
                <a className="ta-hub-card" href="/topik/on-tap">
                  <ListChecks aria-hidden="true" />
                  <span className="ta-hub-title">Ôn TOPIK</span>
                  <span className="ta-hub-sub">Nghe, đọc, viết theo từng dạng đề</span>
                </a>
                <a className="ta-hub-card" href="/topik/de-goc">
                  <FileText aria-hidden="true" />
                  <span className="ta-hub-title">Đề gốc</span>
                  <span className="ta-hub-sub">File PDF, audio và đáp án</span>
                </a>
              </div>
            </div>
          </section>
        )}

        {view === "review" && (
          <section className="ta-section">
            <div className="ta-container">
              {skill
                ? <button type="button" className="ta-link ta-back" onClick={() => openReview(level, null)}><ArrowLeft aria-hidden="true" /> Ôn TOPIK {level}</button>
                : backLink("/topik", "TOPIK")}
              <div className="ta-section-head">
                <h1 className="ta-h2">{skill ? `${skills.find((item) => item.id === skill)?.label ?? ""} · TOPIK ${level}` : "Ôn TOPIK"}</h1>
                {!skill && (
                  <div className="ta-tabs" role="tablist" aria-label="Cấp TOPIK">
                    <button type="button" role="tab" aria-selected={level === "I"} className="ta-tab" onClick={() => openReview("I", null, true)}>TOPIK I</button>
                    <button type="button" role="tab" aria-selected={level === "II"} className="ta-tab" onClick={() => openReview("II", null, true)}>TOPIK II</button>
                  </div>
                )}
              </div>

              {!skill && (
                <div className="ta-hub-grid">
                  {skills.map(({ id, label, sub, icon: Icon, locked }) => (
                    <button key={id} type="button" className="ta-hub-card" disabled={locked} onClick={() => openReview(level, id)}>
                      <Icon aria-hidden="true" />
                      <span className="ta-hub-title">{label}</span>
                      <span className="ta-hub-sub">{sub}</span>
                    </button>
                  ))}
                </div>
              )}

              {(skill === "listening" || skill === "reading") && (
                <div className="ta-set-grid">
                  {TOPIK_QUESTION_TYPES.filter((type) => type.level === levelKey && type.skill === skill).map(typeCard)}
                  {skill === "reading" && level === "I" && (
                    <a className="ta-set-card" href="/topik/grammar">
                      <span className="ta-set-icon ta-set-no"><ListChecks aria-hidden="true" /></span>
                      <span>
                        <span className="ta-set-title">Từ vựng &amp; ngữ pháp</span>
                        <span className="ta-set-meta">{grammarCount} câu trắc nghiệm kiểu đề TOPIK I</span>
                      </span>
                      <span className="ta-set-go" aria-hidden="true"><ArrowRight /></span>
                    </a>
                  )}
                </div>
              )}

              {skill === "writing" && (
                <div className="ta-set-grid">
                  {[51, 52, 53, 54].map((questionNo) => (
                    <a key={questionNo} className="ta-set-card" href={`/topik/viet?q=${questionNo}`}>
                      <span className="ta-set-icon ta-set-no">{questionNo}</span>
                      <span>
                        <span className="ta-set-title">{WRITING_LABELS[questionNo]}</span>
                        <span className="ta-set-meta">{writingCount(questionNo)} đề có bài mẫu</span>
                      </span>
                      <span className="ta-set-go" aria-hidden="true"><ArrowRight /></span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {(view === "writing" || view === "papers") && (
          <div className="ta-container" style={{ paddingTop: 20 }}>
            {view === "papers" ? backLink("/topik", "TOPIK") : !selectedWritingPrompt && backLink(WRITING_LOCKED ? "/topik/on-tap?level=2" : "/topik/on-tap?level=2&skill=writing", WRITING_LOCKED ? "Ôn TOPIK II" : "Viết · TOPIK II")}
          </div>
        )}

        {view === "writing" && WRITING_LOCKED && (
          <section className="ta-section">
            <div className="ta-container">
              <h1 className="ta-h2">Viết</h1>
              <p className="ta-set-meta">Đang hoàn thiện, sẽ mở lại sớm.</p>
            </div>
          </section>
        )}

        {view === "writing" && !WRITING_LOCKED && (
          <section className="ta-section">
            <div className="ta-container">
              {selectedWritingPrompt ? (
                <div className="ta-stack">
                  <div>
                    <button
                      type="button"
                      className="ta-link ta-back"
                      onClick={() => {
                        setSelectedWritingPrompt(null);
                        setWritingDraft("");
                        setWritingDraftA("");
                        setWritingDraftB("");
                        setShowModelAnswer(false);
                      }}
                    >
                      <ArrowLeft aria-hidden="true" /> Câu {selectedWritingPrompt.questionNo}
                    </button>
                    <h1 className="ta-h2">{selectedWritingPrompt.topic}</h1>
                  </div>

                  <div className="ta-prompt" aria-label="Đề bài">{selectedWritingPrompt.promptText}</div>

                  {selectedWritingPrompt.questionNo <= 52 ? (
                    <div className="ta-grid-2">
                      <label className="ta-field">
                        <span className="ta-label">Đáp án cho (ㄱ)</span>
                        <input
                          className="ta-input"
                          type="text"
                          value={writingDraftA}
                          onChange={(event) => setWritingDraftA(event.target.value)}
                          placeholder="Gõ đáp án tiếng Hàn cho (ㄱ)…"
                        />
                      </label>
                      <label className="ta-field">
                        <span className="ta-label">Đáp án cho (ㄴ)</span>
                        <input
                          className="ta-input"
                          type="text"
                          value={writingDraftB}
                          onChange={(event) => setWritingDraftB(event.target.value)}
                          placeholder="Gõ đáp án tiếng Hàn cho (ㄴ)…"
                        />
                      </label>
                    </div>
                  ) : (
                    <div className="ta-stack" style={{ gap: 8 }}>
                      <div className="ta-field" style={{ gridTemplateColumns: "1fr auto", alignItems: "center" }}>
                        <span className="ta-label">Bài làm của bạn (tiếng Hàn)</span>
                        <span className="ta-meta">
                          {writingDraft.length} ký tự
                          {selectedWritingPrompt.questionNo === 53 ? " · chuẩn 200–300" : " · chuẩn 600–700"}
                        </span>
                      </div>
                      <textarea
                        className="ta-textarea"
                        value={writingDraft}
                        onChange={(event) => setWritingDraft(event.target.value)}
                        placeholder="Nhập bài viết của bạn bằng tiếng Hàn…"
                        rows={8}
                      />
                    </div>
                  )}

                  <div className="ta-chip-row">
                    <button
                      type="button"
                      className="ta-btn ta-btn-primary ta-btn-sm"
                      onClick={() => setShowModelAnswer((value) => !value)}
                    >
                      {showModelAnswer ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
                      {showModelAnswer ? "Ẩn bài giải mẫu" : "Xem bài giải mẫu"}
                    </button>
                  </div>

                  {showModelAnswer && (
                    <div className="ta-stack">
                      {selectedWritingPrompt.modelAnswers.map((answer, index) => (
                        <div className="ta-prompt" key={index} style={{ borderLeft: "3px solid var(--ta-success)" }}>
                          {answer}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <div className="ta-section-head">
                    <h1 className="ta-h2">{writingFilter === "all" ? "Viết · câu 51–54" : `Câu ${writingFilter} · ${WRITING_LABELS[writingFilter]}`}</h1>
                  </div>

                  <div className="ta-grid-2">
                    {filteredWritingPrompts.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className="ta-set-card"
                        style={{ gridTemplateColumns: "minmax(0, 1fr) 22px" }}
                        onClick={() => {
                          setSelectedWritingPrompt(item);
                          setWritingDraft("");
                          setWritingDraftA("");
                          setWritingDraftB("");
                          setShowModelAnswer(false);
                        }}
                      >
                        <span>
                          <span className="ta-set-title">{writingFilter === "all" ? `Câu ${item.questionNo} · ` : ""}{item.topic}</span>
                          <span className="ta-set-meta" style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{item.promptText}</span>
                        </span>
                        <span className="ta-set-go" aria-hidden="true"><ArrowRight /></span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </section>
        )}

        {view === "papers" && (
          <section className="ta-section">
            <div className="ta-container">
              <div className="ta-section-head">
                <h1 className="ta-h2">Đề gốc</h1>
              </div>

              <div className="ta-index">
                {groupedPapers.map(([round, papers]) => (
                  <div className="ta-row" key={round}>
                    <span className="ta-row-no">{round}</span>
                    <div>
                      <p className="ta-row-title">Kỳ {round}</p>
                      <p className="ta-row-sub">
                        {papers.filter((paper) => paper.format === "MP3").length} audio · {papers.filter((paper) => paper.format === "PDF").length} PDF
                      </p>
                    </div>
                    <div className="ta-row-actions">
                      <a className="ta-btn ta-btn-quiet ta-btn-sm" href={`/topik/archive?id=${round}-topik1&mode=practice`}>TOPIK I</a>
                      <a className="ta-btn ta-btn-quiet ta-btn-sm" href={`/topik/archive?id=${round}-topik2&mode=practice`}>TOPIK II</a>
                    </div>
                  </div>
                ))}
                {groupedPapers.length === 0 && (
                  <div className="ta-empty">
                    <FileText aria-hidden="true" />
                    <span>Không có tài liệu cho kỳ này.</span>
                  </div>
                )}
              </div>

              <p className="ta-set-meta" style={{ marginTop: 16 }}>Đề, ảnh và audio © NIIED/TOPIK.</p>
            </div>
          </section>
        )}
      </div>
    );
  }

  // Giao diện khi đang làm bài luyện trắc nghiệm
  const currentCorrect = currentQ ? selectedAnswers[currentQ.id] === currentQ.correctAnswer : false;

  return <main className="mx-auto max-w-3xl space-y-4 pb-24 animate-fadeIn select-none">
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3 dark:border-[#1e3466] dark:bg-[#0d1730]">
      <button onClick={returnToCatalog} className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-sky-700 dark:text-slate-300 dark:hover:text-white cursor-pointer">
        <ArrowLeft className="h-4 w-4" /> Chọn bộ khác
      </button>
      <div className="text-center">
        <p className="text-xs font-black text-slate-900 dark:text-white">{activeSet.title}</p>
        <p className="text-[10px] text-slate-500">HaechiVN · Luyện thi chuẩn TOPIK</p>
      </div>
      <span className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 font-mono text-xs font-bold ${
        timeLeft < 120
          ? "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-200"
          : "border-slate-200 bg-slate-50 text-slate-900 dark:border-[#1e3466] dark:bg-white/5 dark:text-slate-100"
      }`}>
        <Clock3 className="h-3.5 w-3.5" />
        {formatTime(timeLeft)}
      </span>
    </div>

    <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 dark:border-[#1e3466] dark:bg-[#0d1730]">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold text-sky-700 dark:text-sky-300">
            Câu {currentIndex + 1} / {activeSet.questions.length}
          </p>
          <div className="mt-2 h-1.5 w-40 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
            <div
              className="h-full w-full origin-left rounded-full bg-sky-600 transition-transform"
              style={{ transform: `scaleX(${(currentIndex + 1) / activeSet.questions.length})` }}
            />
          </div>
        </div>
        <button
          onClick={() => setShowQuestionMap((value) => !value)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px] font-bold text-slate-700 hover:bg-slate-50 dark:border-[#1e3466] dark:text-slate-300 dark:hover:bg-white/5 cursor-pointer"
        >
          <ListChecks className="h-4 w-4" />
          {Object.keys(selectedAnswers).length}/{activeSet.questions.length}
        </button>
      </div>

      {showQuestionMap && (
        <div className="mt-3 grid grid-cols-8 gap-2">
          {activeSet.questions.map((question, index) => (
            <button
              key={question.id}
              onClick={() => {
                setCurrentIndex(index);
                setShowQuestionMap(false);
              }}
              className={`h-9 rounded-lg border text-xs font-bold cursor-pointer ${
                index === currentIndex
                  ? "border-sky-700 bg-sky-700 text-white"
                  : selectedAnswers[question.id] !== undefined
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-200"
                  : "border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-[#1e3466] dark:text-slate-400 dark:hover:bg-white/5"
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      )}

      {currentQ && (
        <div className="mt-4 border-t border-slate-200 pt-4 dark:border-white/10">
          {activeSet.instruction && (
            <div className="mb-3 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 dark:border-emerald-500/30 dark:bg-emerald-500/[0.06]">
              <p className="text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300">Hướng dẫn làm bài</p>
              <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">{activeSet.instruction}</p>
            </div>
          )}

          {currentQ.passage && currentQ.section !== "listening" && (
            <div className="mb-3 whitespace-pre-line rounded-xl border border-slate-200 bg-slate-50 p-3.5 font-noto text-sm leading-7 text-slate-800 dark:border-[#1e3466] dark:bg-white/5 dark:text-slate-200">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">Đoạn văn đọc hiểu</p>
              {currentQ.passage}
            </div>
          )}

          {currentQ.section === "listening" && currentQ.passage && (
            <div className="mb-3 flex items-center justify-between gap-3 rounded-xl border border-sky-200 bg-sky-50 p-3.5 dark:border-sky-500/30 dark:bg-sky-500/[0.06]">
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">Nghe hội thoại</p>
                <p className="mt-1 text-[10px] text-slate-500">Giọng đọc tiếng Hàn chuẩn</p>
              </div>
              <button
                onClick={playListeningPassage}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-700 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-sky-800 cursor-pointer"
              >
                <Volume2 className="h-4 w-4" /> Phát
              </button>
            </div>
          )}

          <h2 className="font-noto text-base font-black leading-7 text-slate-900 dark:text-white">{currentQ.question}</h2>

          <div className="mt-4 space-y-2">
            {currentQ.options.map((option, optionIndex) => {
              const selected = selectedAnswers[currentQ.id] === optionIndex;
              const correct = currentQ.correctAnswer === optionIndex;
              const color = isSubmitted
                ? correct
                  ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-500/50 dark:bg-emerald-500/10 dark:text-emerald-100"
                  : selected
                  ? "border-rose-300 bg-rose-50 text-rose-800 dark:border-rose-500/50 dark:bg-rose-500/10 dark:text-rose-100"
                  : "border-slate-200 bg-white text-slate-500 dark:border-[#1e3466] dark:bg-transparent dark:text-slate-400"
                : selected
                ? "border-sky-700 bg-sky-700 text-white"
                : "border-slate-200 bg-white text-slate-800 hover:border-slate-300 dark:border-[#1e3466] dark:bg-transparent dark:text-slate-200 dark:hover:border-slate-600";

              return (
                <button
                  key={optionIndex}
                  disabled={isSubmitted}
                  onClick={() => setSelectedAnswers((answers) => ({ ...answers, [currentQ.id]: optionIndex }))}
                  className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left text-sm transition-colors cursor-pointer ${color}`}
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-xs font-black text-slate-700 dark:bg-white/10 dark:text-slate-200">
                    {optionIndex + 1}
                  </span>
                  <span className="flex-1 font-noto">{option}</span>
                  {isSubmitted && correct && <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-300" />}
                  {isSubmitted && selected && !correct && <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-300" />}
                </button>
              );
            })}
          </div>

          {isSubmitted && (
            <div className="mt-3 rounded-xl border border-indigo-200 bg-indigo-50 p-3.5 dark:border-indigo-500/30 dark:bg-indigo-500/[0.06]">
              <p className="text-[10px] font-black uppercase tracking-wider text-indigo-700 dark:text-indigo-300">Giải thích chi tiết</p>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">{currentQ.explanation}</p>
            </div>
          )}

          <div className="sticky bottom-0 z-20 mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white p-3 -mx-4 -mb-4 sm:-mx-6 sm:-mb-6 rounded-b-2xl dark:border-white/10 dark:bg-[#0d1730]">
            <button
              onClick={() => setCurrentIndex((index) => Math.max(0, index - 1))}
              disabled={currentIndex === 0}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 transition-colors dark:border-[#1e3466] dark:text-slate-300 dark:hover:bg-white/5 cursor-pointer"
            >
              ← Trước
            </button>
            <div className="flex items-center gap-2">
              {!isSubmitted && (
                <button
                  onClick={handleSubmit}
                  className="rounded-lg border border-amber-300 px-3 py-1.5 text-xs font-black text-amber-800 hover:bg-amber-50 dark:border-amber-500/40 dark:text-amber-200 dark:hover:bg-amber-500/10 cursor-pointer"
                >
                  Nộp bộ luyện
                </button>
              )}
              <button
                onClick={() =>
                  currentIndex === activeSet.questions.length - 1
                    ? isSubmitted
                      ? returnToCatalog()
                      : handleSubmit()
                    : setCurrentIndex((index) => Math.min(activeSet.questions.length - 1, index + 1))
                }
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-700 hover:bg-sky-800 px-3 py-1.5 text-xs font-black text-white transition-colors active:scale-95 cursor-pointer"
              >
                {currentIndex === activeSet.questions.length - 1 ? (isSubmitted ? "Xong" : "Nộp bài") : "Tiếp"}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>

    {isSubmitted && finalScore !== null && (
      <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-center dark:border-emerald-500/30 dark:bg-emerald-500/[0.06]">
        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Kết quả · {activeSet.title}</p>
        <p className="mt-1 text-2xl font-black text-emerald-700 dark:text-emerald-300">
          {finalScore} / {activeSet.questions.length}
        </p>
        <p className="text-xs text-slate-500">
          {Math.round((finalScore / activeSet.questions.length) * 100)}% chính xác · Đây là điểm bài luyện tập kiến thức.
        </p>
        <button
          onClick={() => startSet(activeSet)}
          className="mt-3 inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-white/60 dark:border-[#1e3466] dark:text-slate-200 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Làm lại
        </button>
      </section>
    )}

    <p className="text-center text-[10px] text-slate-500">
      Bài luyện nội bộ do HaechiVN biên soạn · Đề thi chính thức mở từ cổng kho 24 đề TOPIK.
    </p>
  </main>;
};
