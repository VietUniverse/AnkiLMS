"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Users,
  Plus,
  KeyRound,
  Trophy,
  House,
  CheckCircle2,
  Copy,
  ArrowRight,
  Layers,
  Clock,
  UserPlus,
  Trash2,
  ChevronLeft,
  XCircle,
  Loader2,
  Lock,
  X,
  Globe,
  EyeOff,
  Pencil,
  Search,
  ChevronRight,
  LogOut,
  ClipboardList,
  Settings,
  School,
} from "lucide-react";
import { ApiClient, UserProfile } from "../lib/apiClient";
import { useApp } from "../contexts/AppProvider";
import { AnkiDeck } from "../lib/ankiParser";
import { loadAdminThthCurriculum } from "../lib/privateLearningContent";

export interface ClassMember {
  id: string;
  name: string;
  email: string;
  role: "owner" | "admin" | "staff" | "student";
  globalRole?: "student" | "teacher" | "admin";
  status: "approved" | "pending";
  joinedAt: string;
  xp: number;
  streak: number;
  completedAssignments?: string[];
}

export interface StudentAssignmentProgress {
  studentId: string;
  studentName: string;
  reviewedCards: number;
  totalCards: number;
  correctCards: number;
  lastStudiedAt: string | null;
  completed: boolean;
}

export interface AssignmentPreviewCard {
  id: number;
  korean: string;
  meaning: string;
  pronunciation?: string;
  example?: string;
  mediaHtml?: string;
}

export interface ClassAssignment {
  id: string;
  title: string;
  deckName: string;
  dueDate: string;
  dueMode?: "date" | "duration" | "none";
  durationDays?: number;
  assignedBy: string;
  completed?: boolean;
  totalCards?: number;
  reviewedCards?: number;
  correctCards?: number;
  lastStudiedAt?: string | null;
  /** Lúc hoàn thành bài (UTC) — dùng để tính hạn từ lúc mở khoá điều kiện. */
  completedAt?: string | null;
  progress?: StudentAssignmentProgress[];
  deckCards?: AssignmentPreviewCard[];
  /** Danh sách học viên được giao; null/undefined nghĩa là cả lớp. */
  assignedUserIds?: string[] | null;
  /** Bài phải hoàn thành trước khi bài này mở (lưu trên máy chủ). */
  requiresId?: string | null;
  /** Mốc đếm hạn "trong N ngày": lúc nhận bài, hoặc lúc xong bài dueAnchorId. */
  dueAnchor?: "assigned" | "completed";
  dueAnchorId?: string | null;
}

export type ClassVisibility = "public" | "private" | "secret";

export const CLASS_VISIBILITY_OPTIONS: {
  value: ClassVisibility;
  label: string;
  description: string;
}[] = [
  { value: "public", label: "Công khai", description: "Hiện ở trang Tham gia lớp học, ai cũng vào học được ngay." },
  { value: "private", label: "Riêng tư", description: "Hiện ở trang Tham gia lớp học, cần chủ lớp duyệt yêu cầu." },
  { value: "secret", label: "Bí mật", description: "Ẩn khỏi trang Tham gia lớp học, chỉ vào được bằng mã lớp." },
];

const visibilityLabel = (visibility: ClassVisibility) =>
  CLASS_VISIBILITY_OPTIONS.find((option) => option.value === visibility)?.label || "Bí mật";

const dueCountdownLabel = (value?: string | null) => {
  if (!value) return "Không hạn";
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  if (!match) return "Không hạn";
  const due = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.round((due.getTime() - today.getTime()) / 86400000);
  if (days < 0) return `Quá hạn ${Math.abs(days)} ngày`;
  if (days === 0) return "Hết hạn hôm nay";
  return `Còn ${days} ngày`;
};


const dueModeLabel = (
  assignment: Pick<ClassAssignment, "dueDate" | "dueMode" | "durationDays">,
  managerView = false,
) => {
  if (assignment.dueMode === "duration" && assignment.durationDays) {
    return managerView
      ? `Trong ${assignment.durationDays} ngày`
      : dueCountdownLabel(assignment.dueDate);
  }
  return assignment.dueDate ? dueCountdownLabel(assignment.dueDate) : "Không hạn";
};

/** Nhãn hạn. Giáo viên: mô tả luật ("Trong 3 ngày sau khi xong “Mẫu 1”"); học viên: hạn máy chủ đã tính theo mốc. */
const dueFromUnlockLabel = (
  assignment: Pick<ClassAssignment, "dueDate" | "dueMode" | "durationDays" | "dueAnchor">,
  anchorAssignment: ClassAssignment | undefined,
  managerView = false,
) => {
  const days = assignment.durationDays || 0;
  if (assignment.dueMode !== "duration" || days <= 0) return dueModeLabel(assignment, managerView);
  if (managerView) {
    return assignment.dueAnchor === "completed" && anchorAssignment
      ? `Trong ${days} ngày sau khi xong “${anchorAssignment.title}”`
      : `Trong ${days} ngày`;
  }
  return assignment.dueDate ? dueCountdownLabel(assignment.dueDate) : "Chưa tính hạn";
};

type AssignmentDeckCard = {
  id: number;
  korean: string;
  meaning: string;
  example: string;
  mediaRefs: string[];
  /** Đường dẫn deck gốc ("A::B"), học viên dựng lại đúng cây bộ thẻ. */
  deckPath?: string;
};

type AssignmentDeckOption = {
  id: string;
  name: string;
  book: number;
  topic: string;
  difficulty: string;
  parentId?: string;
  mediaAssets: NonNullable<AnkiDeck["mediaAssets"]>;
  cards: AssignmentDeckCard[];
};

const ASSIGN_BOOK_ORDER = [101, 102, 103, 104, 1, 2, 3, 4, 5, 6, 0];

const ASSIGN_BOOK_LABELS: Record<number, string> = {
  101: "★ Tiếng Hàn Tổng Hợp · Quyển 1 (Admin)",
  102: "★ Tiếng Hàn Tổng Hợp · Quyển 2 (Admin)",
  103: "★ Tiếng Hàn Tổng Hợp · Quyển 3 (Admin)",
  104: "★ Tiếng Hàn Tổng Hợp · Quyển 4 (Admin)",
  1: "TOPIK 1 · Sơ cấp",
  2: "TOPIK 2 · Sơ cấp",
  3: "TOPIK 3 · Trung cấp",
  4: "TOPIK 4 · Trung cấp",
  5: "TOPIK 5 · Cao cấp",
  6: "TOPIK 6 · Cao cấp",
};

const assignmentDeckCardCount = (deck: AssignmentDeckOption) =>
  deck.cards.filter((card) => card.korean && card.meaning).length;

/** Trần số thẻ mỗi bài giao; backend kiểm cùng con số (functions/api/classes.ts). */
const MAX_ASSIGN_CARDS = 2000;

const isAssignableAssignmentDeck = (deck: AssignmentDeckOption) => {
  const count = assignmentDeckCardCount(deck);
  return count > 0 && count <= MAX_ASSIGN_CARDS;
};

const normalizeAssignmentSearch = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");

const assignmentDeckLabel = (deck: AssignmentDeckOption) => {
  if (!deck.book) return deck.name;
  const shortName = deck.name.split(" · ").slice(1, 3).join(" · ") || deck.name;
  return `${deck.topic} · ${shortName}`;
};

const assignmentDeckValue = (deck: AssignmentDeckOption) =>
  `${assignmentDeckLabel(deck)} · ${assignmentDeckCardCount(deck)} thẻ`;

const assignmentDeckCardFromAnki = (card: AnkiDeck["cards"][number]): AssignmentDeckCard => ({
  id: Number(card.id),
  korean: (card.koreanText || card.frontText || "").replace(/<[^>]*>/g, "").trim(),
  meaning: (card.vietnameseMeaning || card.backText || "").replace(/<[^>]*>/g, "").trim(),
  example: (card.exampleSentence || "").replace(/<[^>]*>/g, "").trim(),
  mediaRefs: card.mediaRefs || [],
  deckPath: card.deckName || undefined,
});

// An imported deck can hold cards from several Anki subdecks ("A::B"). Expose
// the parent deck plus one entry per subdeck so teachers can assign just a part.
const buildAnkiAssignmentDecks = (
  prefix: "anki" | "upload",
  decks: AnkiDeck[],
  topic: string,
): AssignmentDeckOption[] => decks.flatMap((deck) => {
  const parentId = `${prefix}:${deck.id}`;
  const base = {
    book: 0,
    topic,
    difficulty: "Thư viện của tôi",
    mediaAssets: deck.mediaAssets || [],
  };
  const sourceCards = deck.cards || [];
  const parent: AssignmentDeckOption = {
    ...base,
    id: parentId,
    name: deck.name,
    cards: sourceCards.map(assignmentDeckCardFromAnki),
  };
  const groups = new Map<string, AssignmentDeckCard[]>();
  for (const card of sourceCards) {
    const path = (card.deckName || deck.name).trim() || deck.name;
    const list = groups.get(path);
    if (list) list.push(assignmentDeckCardFromAnki(card));
    else groups.set(path, [assignmentDeckCardFromAnki(card)]);
  }
  if (groups.size <= 1) return [parent];
  const children = [...groups.entries()]
    .sort(([a], [b]) => a.localeCompare(b, "vi"))
    .map(([path, cards], index): AssignmentDeckOption => ({
      ...base,
      id: `${parentId}:sub:${index}`,
      name: path,
      parentId,
      cards,
    }));
  return [parent, ...children];
});

export interface Classroom {
  id: string;
  code: string;
  name: string;
  description: string;
  visibility: ClassVisibility;
  ownerId: string;
  ownerName: string;
  createdAt: string;
  members: ClassMember[];
  assignments: ClassAssignment[];
}

export interface DiscoverClass {
  id: string;
  code: string;
  name: string;
  description: string;
  visibility: ClassVisibility;
  ownerName: string;
  memberCount: number;
  myStatus: "approved" | "pending" | null;
  createdAt: string;
}

const DEMO_MEMBERS: ClassMember[] = [
  { id: "u-teacher", name: "Cô Hana", email: "hana@haechivn.com", role: "owner", status: "approved", joinedAt: "2026-10-01", xp: 4820, streak: 12, completedAssignments: [] },
  { id: "u-student", name: "Minh Anh", email: "minh@haechivn.com", role: "student", status: "approved", joinedAt: "2026-10-05", xp: 1960, streak: 7, completedAssignments: ["a1"] },
  { id: "u-s2", name: "Jiwoo Park", email: "jiwoo@haechivn.com", role: "student", status: "approved", joinedAt: "2026-10-06", xp: 3400, streak: 15, completedAssignments: ["a1"] },
  { id: "u-s3", name: "Bảo Trân", email: "baotran@haechivn.com", role: "student", status: "approved", joinedAt: "2026-10-07", xp: 1220, streak: 3, completedAssignments: [] },
  { id: "u-p1", name: "Lan Chi", email: "lanchi@haechivn.com", role: "student", status: "pending", joinedAt: "2026-11-18", xp: 0, streak: 0, completedAssignments: [] },
];

export const DEMO_CLASSES: Classroom[] = [
  {
    id: "c1",
    code: "HAECHI-T1",
    name: "TOPIK I · Nền tảng",
    description: "Lớp luyện từ vựng và mẫu câu nền tảng cho học viên mới, mỗi tuần một bộ thẻ Anki.",
    visibility: "private",
    ownerId: "u-teacher",
    ownerName: "Cô Hana",
    createdAt: "01/10/2026",
    members: DEMO_MEMBERS,
    assignments: [
      {
        id: "a1",
        title: "Tuần 1 · 200 từ vựng cơ bản",
        deckName: "Tiếng Hàn Tổng Hợp 1 · Bài 1",
        dueDate: "2026-11-25",
        assignedBy: "Cô Hana",
        totalCards: 200,
        progress: [
          { studentId: "u-student", studentName: "Minh Anh", reviewedCards: 200, totalCards: 200, correctCards: 176, lastStudiedAt: "2026-11-18", completed: true },
          { studentId: "u-s2", studentName: "Jiwoo Park", reviewedCards: 184, totalCards: 200, correctCards: 170, lastStudiedAt: "2026-11-18", completed: true },
          { studentId: "u-s3", studentName: "Bảo Trân", reviewedCards: 96, totalCards: 200, correctCards: 81, lastStudiedAt: "2026-11-17", completed: false },
        ],
        deckCards: [
          { id: 1, korean: "가족", meaning: "gia đình", pronunciation: "gajok" },
          { id: 2, korean: "학교", meaning: "trường học", pronunciation: "hakgyo" },
          { id: 3, korean: "친구", meaning: "bạn bè", pronunciation: "chingu" },
          { id: 4, korean: "시간", meaning: "thời gian", pronunciation: "sigan" },
          { id: 5, korean: "아침", meaning: "buổi sáng", pronunciation: "achim" },
          { id: 6, korean: "습관", meaning: "thói quen", pronunciation: "seupgwan" },
          { id: 7, korean: "이야기", meaning: "câu chuyện", pronunciation: "iyagi" },
          { id: 8, korean: "준비하다", meaning: "chuẩn bị", pronunciation: "junbihada" },
        ],
      },
      {
        id: "a2",
        title: "Tuần 2 · Ngữ pháp & mẫu câu",
        deckName: "TOPIK I · Bài 2",
        dueDate: "2026-12-02",
        assignedBy: "Cô Hana",
        totalCards: 140,
        assignedUserIds: ["u-student"],
        progress: [
          { studentId: "u-student", studentName: "Minh Anh", reviewedCards: 42, totalCards: 140, correctCards: 33, lastStudiedAt: "2026-11-19", completed: false },
          { studentId: "u-s2", studentName: "Jiwoo Park", reviewedCards: 120, totalCards: 140, correctCards: 104, lastStudiedAt: "2026-11-18", completed: false },
          { studentId: "u-s3", studentName: "Bảo Trân", reviewedCards: 12, totalCards: 140, correctCards: 9, lastStudiedAt: "2026-11-16", completed: false },
        ],
        deckCards: [
          { id: 1, korean: "만나다", meaning: "gặp gỡ", pronunciation: "mannada" },
          { id: 2, korean: "기다리다", meaning: "chờ đợi", pronunciation: "gidarida" },
          { id: 3, korean: "좋아하다", meaning: "thích", pronunciation: "joahada" },
          { id: 4, korean: "배우다", meaning: "học", pronunciation: "baeuda" },
          { id: 5, korean: "연습하다", meaning: "luyện tập", pronunciation: "yeonseuphada" },
          { id: 6, korean: "천천히", meaning: "chậm rãi", pronunciation: "cheoncheonhi" },
        ],
      },
    ],
  },
  {
    id: "c2",
    code: "HANA-TOI",
    name: "Giao tiếp hằng ngày",
    description: "Bộ thẻ hội thoại thực tế cho người đi làm, học 15 phút mỗi ngày trong mục Từ vựng.",
    visibility: "public",
    ownerId: "u-teacher",
    ownerName: "Cô Hana",
    createdAt: "12/10/2026",
    members: DEMO_MEMBERS,
    assignments: [
      { id: "a3", title: "Chào hỏi & giới thiệu bản thân", deckName: "Giao tiếp · Bài 1", dueDate: "2026-11-28", assignedBy: "Cô Hana", totalCards: 150, completed: true, reviewedCards: 150, correctCards: 138, lastStudiedAt: "2026-11-18", progress: [] },
      { id: "a4", title: "Mua sắm & gọi món", deckName: "Giao tiếp · Bài 2", dueDate: "2026-12-05", assignedBy: "Cô Hana", totalCards: 120, assignedUserIds: ["u-student", "u-s2"], completed: false, reviewedCards: 48, correctCards: 39, lastStudiedAt: "2026-11-19", progress: [] },
    ],
  },
];

interface ClassroomModuleProps {
  currentUser: UserProfile | null;
  /** Dùng dữ liệu mẫu thay vì gọi API — để xem trước giao diện khi chưa có backend. */
  demo?: boolean;
  /** Báo danh sách lớp hiện tại (để mục lớp mở biết người học đã vào lớp nào). */
  onClassesChange?: (classIds: string[]) => void;
  /** Mở sẵn lớp này khi hiện module (nút "Vào học" của lớp mở). */
  initialClassId?: string | null;
  /** Mở sẵn lớp theo mã lớp (dùng cho route /classes/<mã lớp>). */
  initialClassCode?: string | null;
  /** Báo mã lớp đang mở để trang cập nhật URL (/classes hoặc /classes/<mã>). */
  onSelectedClassChange?: (code: string | null) => void;
  /** Nút "Trở về" hiển thị cùng hàng với hai tab chính. */
  onBack?: () => void;
  /** Chế độ trang /classes/<mã>/assign: chỉ hiện form giao bài, không hiện panel và tab. */
  assignPage?: boolean;
  /** Mở sẵn form sửa bài tập này (dùng cho /classes/<mã>/assign/<id>). */
  assignEditId?: string | null;
}

export const ClassroomModule: React.FC<ClassroomModuleProps> = ({ currentUser, demo = false, onClassesChange, initialClassId = null, initialClassCode = null, onSelectedClassChange, onBack, assignPage = false, assignEditId = null }) => {
  const { handleOpenAuth, userDecks } = useApp();
  const isAdmin = currentUser?.role === "admin";
  // Tạo lớp chỉ dành cho VIP (API cũng chặn); người khác thấy nút có khoá, bấm thì hiện hộp giải thích.
  const canCreateClass = Boolean(currentUser?.is_vip) || isAdmin;

  const [classes, setClasses] = useState<Classroom[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedClassId, setSelectedClassId] = useState<string | null>(initialClassId);
  useEffect(() => { onClassesChange?.(classes.map((item) => item.id)); }, [classes, onClassesChange]);

  // Tab điều hướng giữa danh sách lớp và form tham gia bằng mã
  const [mainTab, setMainTab] = useState<"mine" | "join">("mine");
  // Thanh nav chuyển thành rail dọc khi cuộn xuống ở màn hình ngang rộng
  const [navRail, setNavRail] = useState(false);
  const [wideLandscape, setWideLandscape] = useState(false);
  const navShellRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const shell = navShellRef.current;
    if (!shell) return;
    const media = window.matchMedia("(orientation: landscape) and (min-width: 900px)");
    let scrollEl: HTMLElement | null = shell.parentElement;
    while (scrollEl && scrollEl !== document.body) {
      const style = window.getComputedStyle(scrollEl);
      if (/(auto|scroll)/.test(style.overflowY)) break;
      scrollEl = scrollEl.parentElement;
    }
    const target: HTMLElement | Window = scrollEl ?? window;
    const update = () => {
      const top = scrollEl ? scrollEl.scrollTop : window.scrollY;
      setWideLandscape(media.matches);
      setNavRail(media.matches && top > 80);
    };
    const raf = window.requestAnimationFrame(update);
    target.addEventListener("scroll", update, { passive: true });
    media.addEventListener("change", update);
    return () => {
      window.cancelAnimationFrame(raf);
      target.removeEventListener("scroll", update);
      media.removeEventListener("change", update);
    };
  }, [selectedClassId]);
  // Mở lớp / quay về danh sách luôn bắt đầu từ đầu trang
  useEffect(() => {
    const shell = navShellRef.current;
    if (!shell) return;
    let scrollEl: HTMLElement | null = shell.parentElement;
    while (scrollEl && scrollEl !== document.body) {
      const style = window.getComputedStyle(scrollEl);
      if (/(auto|scroll)/.test(style.overflowY)) break;
      scrollEl = scrollEl.parentElement;
    }
    if (scrollEl) scrollEl.scrollTop = 0;
    else window.scrollTo(0, 0);
  }, [selectedClassId]);
  // Danh sách lớp công khai / riêng tư để khám phá ở tab Tham gia
  const [discoverClasses, setDiscoverClasses] = useState<DiscoverClass[]>([]);
  const [discoverLoading, setDiscoverLoading] = useState(true);
  // Join Class Form State
  const [joinCodeInput, setJoinCodeInput] = useState("");
  // Link mời /classes?join=MÃ điền sẵn ô mã lớp cho người được mời.
  useEffect(() => {
    const invited = new URLSearchParams(window.location.search).get("join");
    if (invited) {
      setJoinCodeInput(invited.trim().toUpperCase());
      setMainTab("join");
    }
  }, []);
  const [msg, setMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Create Class Modal
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showVipLock, setShowVipLock] = useState(false);
  const [creating, setCreating] = useState(false);
  const [newClassName, setNewClassName] = useState("");
  const [newClassDesc, setNewClassDesc] = useState("");
  const [newClassVisibility, setNewClassVisibility] = useState<ClassVisibility>("private");

  // Assign Deck Modal
  const [showAssignModal, setShowAssignModal] = useState(assignPage);
  const [inviteTarget, setInviteTarget] = useState("");
  const [visibilityConfirm, setVisibilityConfirm] = useState<ClassVisibility | null>(null);
  // Ô đổi tên lớp trong Cài đặt: gắn với id lớp để đổi lớp thì bản nháp cũ không hiện sang lớp khác.
  const [renameState, setRenameDraft] = useState<{ classId: string; text: string } | null>(null);
  const renameDraft = renameState && renameState.classId === selectedClassId ? renameState.text : null;
  const [renaming, setRenaming] = useState(false);
  const [deleteAssignmentTarget, setDeleteAssignmentTarget] = useState<ClassAssignment | null>(null);
  const [deletingAssignment, setDeletingAssignment] = useState(false);
  const [inviteBusy, setInviteBusy] = useState(false);
  const [assignTitle, setAssignTitle] = useState("");
  const [assignRecipients, setAssignRecipients] = useState<string[] | null>(null);
  const [assignDeckId, setAssignDeckId] = useState("");
  const [assignDeckQuery, setAssignDeckQuery] = useState("");
  const [assignDeckOpen, setAssignDeckOpen] = useState(false);
  const [assignDeckActive, setAssignDeckActive] = useState(-1);
  // Nhóm quyển đang thu gọn; mặc định thu hết để 263 bộ thẻ không đổ ra một lượt.
  const [assignDeckCollapsed, setAssignDeckCollapsed] = useState<Set<number>>(() => new Set(ASSIGN_BOOK_ORDER));
  const deckPickerRef = useRef<HTMLDivElement>(null);
  const deckOptionRefs = useRef(new Map<string, HTMLButtonElement>());
  const [assignDueDate, setAssignDueDate] = useState("");
  const [assignDueMode, setAssignDueMode] = useState<"date" | "duration" | "none">("duration");
  const [assignDurationDays, setAssignDurationDays] = useState("7");
  const [assignRequiresId, setAssignRequiresId] = useState("");
  // Mốc đếm hạn dùng chung cho form giao và form sửa, như assignRequiresId.
  const [assignDueAnchor, setAssignDueAnchor] = useState<"assigned" | "completed">("assigned");
  const [assignDueAnchorId, setAssignDueAnchorId] = useState("");
  const [editAssignmentId, setEditAssignmentId] = useState<string | null>(null);
  const [editAssignmentTitle, setEditAssignmentTitle] = useState("");
  const [editAssignmentDueDate, setEditAssignmentDueDate] = useState("");
  const [editAssignmentDueMode, setEditAssignmentDueMode] = useState<"date" | "duration" | "none">("date");
  const [editAssignmentDurationDays, setEditAssignmentDurationDays] = useState("7");
  const [savingAssignmentEdit, setSavingAssignmentEdit] = useState(false);
  const [editAssignmentDeckName, setEditAssignmentDeckName] = useState("");
  const [editAssignmentCards, setEditAssignmentCards] = useState<AssignmentPreviewCard[] | null>(null);
  const [editAssignmentCardsLoading, setEditAssignmentCardsLoading] = useState(false);
  const [editAssignmentCardsError, setEditAssignmentCardsError] = useState<string | null>(null);
  const [editAssignmentRecipients, setEditAssignmentRecipients] = useState<string[] | null>(null);
  const editAssignmentCardsRequest = useRef(0);

  // Detail View Active Tab
  const [activeTab, setActiveTab] = useState<"assignments" | "leaderboard" | "members" | "settings">("assignments");

  // Per-assignment student progress modal
  const [progressAssignmentId, setProgressAssignmentId] = useState<string | null>(null);
  // Hộp tiến độ một học viên qua mọi bài tập (chỉ giáo viên).
  const [studentProgressId, setStudentProgressId] = useState<string | null>(null);
  const [studentStats, setStudentStats] = useState<Awaited<ReturnType<typeof ApiClient.getClassStudentProgress>> | null>(null);
  const [studentStatsError, setStudentStatsError] = useState<string | null>(null);
  const [studentAsgId, setStudentAsgId] = useState<string | null>(null);
  const [studentDetail, setStudentDetail] = useState<Awaited<ReturnType<typeof ApiClient.getClassStudentDetail>> | null>(null);
  const [studentDetailError, setStudentDetailError] = useState<string | null>(null);
  const [progressToday, setProgressToday] = useState<Awaited<ReturnType<typeof ApiClient.getClassAssignmentToday>> | null>(null);
  const [progressTodayError, setProgressTodayError] = useState<string | null>(null);
  const [progressSubdeck, setProgressSubdeck] = useState<string>("");
  const [lbPeriod, setLbPeriod] = useState<"today" | "week" | "all">("week");
  const [lbMetric, setLbMetric] = useState<"newCards" | "reviewCards" | "memory" | "completed">("newCards");
  const [lbData, setLbData] = useState<Awaited<ReturnType<typeof ApiClient.getClassLeaderboard>> | null>(null);
  const [lbError, setLbError] = useState<string | null>(null);
  // /classes/<mã>/assign/<id>: bài đã mở form sửa (tránh mở lại khi dữ liệu lớp tải lại).
  const openedAssignEditRef = useRef<string | null>(null);

  // Confirm remove member dialog
  const [removeMemberTarget, setRemoveMemberTarget] = useState<{
    id: string;
    name: string;
    pending: boolean;
  } | null>(null);

  // Confirm role change dialog
  const [roleChangeTarget, setRoleChangeTarget] = useState<{
    id: string;
    name: string;
    currentRole: "admin" | "staff" | "student";
    nextRole: "admin" | "staff" | "student";
  } | null>(null);

  // Confirm delete class dialog
  const [showDeleteClassModal, setShowDeleteClassModal] = useState(false);
  const [deletingClass, setDeletingClass] = useState(false);
  const [showLeaveClassModal, setShowLeaveClassModal] = useState(false);
  const [leavingClass, setLeavingClass] = useState(false);

  // Copy feedback
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Giáo trình độc quyền Tiếng Hàn Tổng Hợp (Quyển 1-4): người có quyền quản lý lớp (admin/giáo
  // viên hoặc thành viên được cấp quyền) giao thẳng bộ thẻ cho học viên. Server trả [] nếu không
  // có quyền nên không cần đoán vai trò ở client.
  const [ththCurriculumDecks, setThthCurriculumDecks] = useState<any[]>([]);
  useEffect(() => {
    if (!currentUser || (!assignPage && !showAssignModal)) return;
    let active = true;
    void loadAdminThthCurriculum().then((decks) => {
      if (active) setThthCurriculumDecks(decks || []);
    });
    return () => { active = false; };
  }, [currentUser, assignPage, showAssignModal]);

  const ththAssignmentDecks = React.useMemo<AssignmentDeckOption[]>(() => {
    if (!ththCurriculumDecks.length) return [];
    const byLesson = new Map<string, { id: string; name: string; book: number; topic: string; difficulty: string; cards: AssignmentDeckCard[] }>();
    const subdecks: AssignmentDeckOption[] = [];

    for (const deck of ththCurriculumDecks) {
      const parts = String(deck?.name || "").split("::");
      const bookNumber = Number(
        deck?.book ||
        (parts[1] && parts[1].toLowerCase().includes("quyển") ? parts[1].match(/\d+/)?.[0] : null) ||
        (parts[0] ? parts[0].match(/\d+/)?.[0] : null) ||
        1,
      );
      if (bookNumber < 1 || bookNumber > 4) continue;

      const lessonName = (parts[2] || parts[1] || deck?.topic || "Bài học").trim();
      const subName = (parts[3] || parts[2] || deck?.topic || deck?.name || "").trim();

      const cards: AssignmentDeckCard[] = (deck?.cards || []).map((card: any, index: number) => ({
        id: Number(card?.id) || bookNumber * 100000 + index,
        korean: String(card?.word || card?.korean || "").trim(),
        meaning: String(card?.meaning || card?.vietnamese || "").trim(),
        word: card?.word || card?.korean,
        pos: card?.pos || "",
        transliteration: card?.transliteration || "",
        explain: card?.explain || "",
        image: card?.image || "",
        example: String(card?.example || card?.exKorean || "").replace(/<[^>]*>/g, "").trim(),
        example_translated: card?.example_translated || card?.exViet || "",
        collocation: card?.collocation || "",
        synonym: card?.synonym || "",
        antonym: card?.antonym || "",
        audio_word: card?.audio_word || "",
        audio_meaning: card?.audio_meaning || "",
        audio_example: card?.audio_example || "",
        mediaRefs: [],
        deckPath: `Tiếng Hàn Tổng Hợp ${bookNumber}::${lessonName}${subName && subName !== lessonName ? `::${subName}` : ""}`,
      })).filter((card: AssignmentDeckCard) => card.korean && card.meaning);

      if (!cards.length) continue;

      // Gom theo bài (Trọn bài)
      const lessonKey = `thth-lesson:${bookNumber}:${lessonName}`;
      if (!byLesson.has(lessonKey)) {
        byLesson.set(lessonKey, {
          id: lessonKey,
          name: `Tiếng Hàn Tổng Hợp ${bookNumber} · ${lessonName} (Trọn bài)`,
          book: 100 + bookNumber,
          topic: lessonName,
          difficulty: `Quyển ${bookNumber}`,
          cards: [],
        });
      }
      const lessonEntry = byLesson.get(lessonKey)!;
      for (const card of cards) {
        if (!lessonEntry.cards.some((c) => c.korean === card.korean)) {
          lessonEntry.cards.push({ ...card, id: lessonEntry.cards.length + 1 });
        }
      }

      // Từng chủ đề con
      subdecks.push({
        id: `thth-sub:${deck.id || deck.name}`,
        name: `Tiếng Hàn Tổng Hợp ${bookNumber} · ${lessonName} · ${subName}`,
        book: 100 + bookNumber,
        topic: subName || lessonName,
        difficulty: lessonName,
        mediaAssets: [],
        cards,
      });
    }

    const trons = Array.from(byLesson.values()).map((item): AssignmentDeckOption => ({
      ...item,
      mediaAssets: [],
    }));

    return [...trons, ...subdecks];
  }, [ththCurriculumDecks]);

  const assignmentDecks = [
    ...buildAnkiAssignmentDecks("anki", userDecks, "Thư viện của tôi"),
    ...ththAssignmentDecks,
  ].filter((deck) => deck.cards.length > 0);
  const assignmentDeckGroups = ASSIGN_BOOK_ORDER.map((book) => {
    const decks = assignmentDecks.filter((deck) => deck.book === book);
    if (!decks.length) return null;
    return {
      book,
      label: book === 0 ? "Bộ thẻ cá nhân" : ASSIGN_BOOK_LABELS[book] || `Quyển ${book}`,
      decks,
    };
  }).filter((group): group is { book: number; label: string; decks: AssignmentDeckOption[] } => Boolean(group));
  const assignDeckTerm = normalizeAssignmentSearch(assignDeckQuery).trim();
  const assignmentDeckGroupsFiltered = assignmentDeckGroups.map((group) => ({
    ...group,
    decks: group.decks.filter((deck) => !assignDeckTerm || normalizeAssignmentSearch(`${group.label} ${deck.topic} ${deck.name} ${deck.difficulty}`).includes(assignDeckTerm)),
  })).filter((group) => group.decks.length > 0);
  const assignmentDeckFlat = assignmentDeckGroupsFiltered.flatMap((group) =>
    !assignDeckTerm && assignDeckCollapsed.has(group.book) ? [] : group.decks,
  );
  const defaultAssignmentDeck =
    assignmentDecks.find((deck) => deck.book >= 1 && deck.book <= 6 && isAssignableAssignmentDeck(deck)) ||
    assignmentDecks.find(isAssignableAssignmentDeck) ||
    null;
  const selectedAssignmentDeck = assignmentDecks.find((deck) => deck.id === assignDeckId) || defaultAssignmentDeck;
  const assignDeckInputValue = assignDeckOpen
    ? assignDeckQuery
    : selectedAssignmentDeck
      ? assignmentDeckValue(selectedAssignmentDeck)
      : "";

  // Classes are shared server-side so teachers and learners see the same state.
  useEffect(() => {
    let active = true;
    if (demo) {
      setClasses(DEMO_CLASSES);
      setDiscoverClasses([]);
      setLoading(false);
      setDiscoverLoading(false);
      return () => { active = false; };
    }
    if (!currentUser) {
      setClasses([]);
      setDiscoverClasses([]);
      setLoading(false);
      setDiscoverLoading(false);
      return () => { active = false; };
    }
    setLoading(true);
    setDiscoverLoading(true);
    ApiClient.getClasses().then((result) => {
      if (active) setClasses(result);
    }).catch((error) => {
      if (active) setMsg({ type: "error", text: error.message || "Không tải được lớp học." });
    }).finally(() => {
      if (active) setLoading(false);
    });
    ApiClient.getDiscoverClasses().then((result) => {
      if (active) setDiscoverClasses(result as DiscoverClass[]);
    }).catch(() => {
      if (active) setDiscoverClasses([]);
    }).finally(() => {
      if (active) setDiscoverLoading(false);
    });
    return () => { active = false; };
  }, [currentUser?.id, demo]);

  const runClassAction = async (payload: Record<string, unknown>) => {
    try {
      setClasses(await ApiClient.classAction(payload));
      return true;
    } catch (error) {
      setMsg({ type: "error", text: error instanceof Error ? error.message : "Không thể lưu thay đổi." });
      return false;
    }
  };

  // 1. Submit Join Request by Code
  const handleJoinRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);

    if (!currentUser) {
      handleOpenAuth(false);
      return;
    }

    const trimmedCode = joinCodeInput.trim().toUpperCase();
    if (!trimmedCode) {
      setMsg({ type: "error", text: "Vui lòng nhập mã lớp học!" });
      return;
    }

    try {
      const result = await ApiClient.joinClass({ code: trimmedCode });
      setClasses(result.classes);
      setJoinCodeInput("");
      setMsg({
        type: "success",
        text: result.status === "approved"
          ? "Bạn đã tham gia lớp học công khai này."
          : "Đã gửi yêu cầu tham gia lớp. Chủ lớp sẽ duyệt yêu cầu của bạn.",
      });
    } catch (error) {
      setMsg({ type: "error", text: error instanceof Error ? error.message : "Không thể tham gia lớp học." });
    }
  };

  // 1b. Join a discovered public/private class without typing its code
  const handleJoinDiscoveredClass = async (cls: DiscoverClass) => {
    setMsg(null);
    try {
      const result = await ApiClient.joinClass({ classId: cls.id });
      setClasses(result.classes);
      setDiscoverClasses((prev) => prev.map((item) => item.id === cls.id
        ? { ...item, myStatus: result.status, memberCount: result.status === "approved" ? item.memberCount + 1 : item.memberCount }
        : item));
      setMsg({
        type: "success",
        text: result.status === "approved"
          ? `Bạn đã tham gia lớp “${cls.name}”.`
          : `Đã gửi yêu cầu tham gia lớp “${cls.name}”. Chủ lớp sẽ duyệt yêu cầu của bạn.`,
      });
    } catch (error) {
      setMsg({ type: "error", text: error instanceof Error ? error.message : "Không thể tham gia lớp học." });
    }
  };

  // 1c. Change who can see this class (owner only)
  const handleVisibilityChange = async (visibility: ClassVisibility) => {
    if (!selectedClassId) return;
    try {
      setClasses(await ApiClient.classAction({ action: "set_visibility", classId: selectedClassId, visibility }));
      ApiClient.getDiscoverClasses().then((result) => setDiscoverClasses(result as DiscoverClass[])).catch(() => {});
    } catch (error) {
      setMsg({ type: "error", text: error instanceof Error ? error.message : "Không thể đổi chế độ hiển thị lớp." });
    }
  };

  // 1c'. Đổi tên lớp (giáo viên phụ trách lớp hoặc admin web)
  const handleRenameClass = async () => {
    const name = renameDraft?.trim() || "";
    if (!selectedClassId || name.length < 2 || name.length > 80) return;
    setRenaming(true);
    try {
      setClasses(await ApiClient.classAction({ action: "rename", classId: selectedClassId, name }));
      setRenameDraft(null);
      setMsg({ type: "success", text: "Đã đổi tên lớp." });
    } catch (error) {
      setMsg({ type: "error", text: error instanceof Error ? error.message : "Không thể đổi tên lớp." });
    } finally {
      setRenaming(false);
    }
  };

  // 1d. Delete this class (owner or site admin only)
  const handleDeleteAssignment = async () => {
    if (!deleteAssignmentTarget || !selectedClassId) return;
    setDeletingAssignment(true);
    try {
      setClasses(await ApiClient.classAction({ action: "delete_assignment", classId: selectedClassId, assignmentId: deleteAssignmentTarget.id }));
      setMsg({ type: "success", text: `Đã xoá bài tập "${deleteAssignmentTarget.title}".` });
      setDeleteAssignmentTarget(null);
    } catch (error) {
      setMsg({ type: "error", text: error instanceof Error ? error.message : "Không xoá được bài tập." });
    } finally {
      setDeletingAssignment(false);
    }
  };

  const handleDeleteClass = async () => {
    if (!selectedClassId) return;
    const className = selectedClass?.name || "";
    setDeletingClass(true);
    setMsg(null);
    try {
      setClasses(await ApiClient.classAction({ action: "delete", classId: selectedClassId }));
      setShowDeleteClassModal(false);
      setSelectedClassId(null);
      setMsg({ type: "success", text: className ? `Đã xóa lớp “${className}”.` : "Đã xóa lớp học." });
    } catch (error) {
      setMsg({ type: "error", text: error instanceof Error ? error.message : "Không thể xóa lớp." });
    } finally {
      setDeletingClass(false);
    }
  };

  const handleLeaveClass = async () => {
    if (!selectedClassId) return;
    const className = selectedClass?.name || "";
    setLeavingClass(true);
    setMsg(null);
    try {
      setClasses(await ApiClient.classAction({ action: "leave", classId: selectedClassId }));
      setShowLeaveClassModal(false);
      setSelectedClassId(null);
      setMsg({ type: "success", text: className ? `Đã rời lớp “${className}”.` : "Đã rời lớp học." });
    } catch (error) {
      setMsg({ type: "error", text: error instanceof Error ? error.message : "Không thể rời lớp." });
    } finally {
      setLeavingClass(false);
    }
  };

  // 2. Create Private Class
  const openCreateClass = () => {
    if (!currentUser) handleOpenAuth(false);
    else if (!canCreateClass) setShowVipLock(true);
    else setShowCreateModal(true);
  };

  const handleCreateClass = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);

    if (!currentUser) {
      handleOpenAuth(false);
      return;
    }

    if (!newClassName.trim()) return;

    setCreating(true);
    const created = await runClassAction({ action: "create", name: newClassName, description: newClassDesc, visibility: newClassVisibility });
    setCreating(false);
    if (!created) return;
    setShowCreateModal(false);
    setNewClassName("");
    setNewClassDesc("");
    setNewClassVisibility("private");
    ApiClient.getDiscoverClasses().then((result) => setDiscoverClasses(result as DiscoverClass[])).catch(() => {});
    setMsg({
      type: "success",
      text: "Tạo lớp học thành công. Mã mời nằm trong trang lớp để bạn sao chép và gửi cho học viên.",
    });
  };

  // 3. Approve Member
  /** Mời thành viên bằng email hoặc tên hiển thị; người được mời nhận thông báo. */
  const handleInviteMember = async () => {
    const target = inviteTarget.trim();
    if (!selectedClassId || target.length < 2) {
      setMsg({ type: "error", text: "Nhập email hoặc tên hiển thị của thành viên." });
      return;
    }
    setInviteBusy(true);
    try {
      setClasses(await ApiClient.classAction({ action: "invite", classId: selectedClassId, target }));
      setMsg({ type: "success", text: `Đã gửi lời mời tới ${target}.` });
      setInviteTarget("");
    } catch (error) {
      setMsg({ type: "error", text: error instanceof Error ? error.message : "Không gửi được lời mời." });
    } finally {
      setInviteBusy(false);
    }
  };

  const handleApproveMember = (classId: string, memberId: string) => {
    void runClassAction({ action: "approve", classId, memberId });
  };

  // 4. Reject / Kick Member
  const handleRemoveMember = (classId: string, memberId: string) => {
    void runClassAction({ action: "remove", classId, memberId });
  };

  const handleConfirmRemoveMember = () => {
    if (!removeMemberTarget || !selectedClassId) return;
    handleRemoveMember(selectedClassId, removeMemberTarget.id);
    setRemoveMemberTarget(null);
  };

  // 5. Change Role (Student <-> Admin)
  const handleChangeRole = (classId: string, memberId: string, newRole: "admin" | "staff" | "student") => {
    void runClassAction({ action: "role", classId, memberId, role: newRole });
  };

  const handleConfirmRoleChange = () => {
    if (!roleChangeTarget || !selectedClassId) return;
    handleChangeRole(selectedClassId, roleChangeTarget.id, roleChangeTarget.nextRole);
    setRoleChangeTarget(null);
  };

  const closeAssignDeckPicker = () => {
    setAssignDeckOpen(false);
    setAssignDeckQuery("");
    setAssignDeckActive(-1);
  };

  // Giữ query hiện tại (?demo=1) khi đổi route.
  const currentSearch = () => (typeof window === "undefined" ? "" : window.location.search);

  // Mở form giao/sửa bài: chỉ đổi URL bằng history.pushState (Next đồng bộ usePathname),
  // không router.push vì route khác sẽ remount cả trang, tải lại /api/classes rồi mới hiện form.
  const pushClassUrl = (suffix: string) => {
    if (!selectedClass?.code) return;
    const target = `/classes/${encodeURIComponent(selectedClass.code)}${suffix}${currentSearch()}`;
    if (window.location.pathname + window.location.search !== target) window.history.pushState(null, "", target);
    window.scrollTo({ top: 0 });
  };

  const goToEditAssignmentPage = (assignmentId: string) => {
    const target = selectedClass?.assignments.find((asg) => asg.id === assignmentId);
    if (!target) return;
    openedAssignEditRef.current = assignmentId;
    openEditAssignment(target);
    pushClassUrl(`/assign/${encodeURIComponent(assignmentId)}`);
  };

  const goToAssignPage = () => {
    openAssignModal();
    pushClassUrl("/assign");
  };

  const duePayloadAnchor = () =>
    assignDueAnchor === "completed" && assignDueAnchorId
      ? { dueAnchor: "completed", dueAnchorId: assignDueAnchorId }
      : { dueAnchor: "assigned", dueAnchorId: null };

  // Đổi điều kiện mở: mốc hạn đang "đi theo" điều kiện cũ thì đi theo điều kiện mới.
  const changeAssignRequires = (value: string) => {
    const following = (assignDueAnchor === "assigned" && !assignRequiresId) || (assignDueAnchor === "completed" && assignDueAnchorId === assignRequiresId);
    setAssignRequiresId(value);
    if (!following) return;
    setAssignDueAnchor(value ? "completed" : "assigned");
    setAssignDueAnchorId(value);
  };

  const openAssignModal = () => {
    setEditAssignmentId(null);
    setAssignDeckQuery("");
    setAssignDeckActive(-1);
    setAssignDeckOpen(false);
    setAssignTitle("");
    setAssignRecipients(null);
    setShowAssignModal(true);
  };

  const selectAssignmentDeck = (deck: AssignmentDeckOption) => {
    if (!isAssignableAssignmentDeck(deck)) return;
    setAssignDeckId(deck.id);
    // Tên bài trống hoặc vẫn là tên tự điền lần trước thì đổi theo bộ mới chọn.
    setAssignTitle((title) => (!title.trim() || title === (selectedAssignmentDeck ? assignmentDeckLabel(selectedAssignmentDeck) : "") ? assignmentDeckLabel(deck) : title));
    closeAssignDeckPicker();
  };

  const moveAssignmentDeckActive = (step: number) => {
    if (!assignmentDeckFlat.length) return;
    let next = assignDeckActive;
    if (next < 0) next = step > 0 ? 0 : assignmentDeckFlat.length - 1;
    else next = (next + step + assignmentDeckFlat.length) % assignmentDeckFlat.length;
    let guard = 0;
    while (!isAssignableAssignmentDeck(assignmentDeckFlat[next]) && guard < assignmentDeckFlat.length) {
      next = (next + step + assignmentDeckFlat.length) % assignmentDeckFlat.length;
      guard += 1;
    }
    if (!isAssignableAssignmentDeck(assignmentDeckFlat[next])) return;
    setAssignDeckActive(next);
    requestAnimationFrame(() => {
      deckOptionRefs.current.get(assignmentDeckFlat[next].id)?.scrollIntoView({ block: "nearest" });
    });
  };

  const handleAssignDeckKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!assignDeckOpen) {
        setAssignDeckOpen(true);
        setAssignDeckQuery("");
      }
      moveAssignmentDeckActive(event.key === "ArrowDown" ? 1 : -1);
    } else if (event.key === "Enter" && assignDeckOpen) {
      event.preventDefault();
      const candidate = assignmentDeckFlat[assignDeckActive] || assignmentDeckFlat.find(isAssignableAssignmentDeck);
      if (candidate) selectAssignmentDeck(candidate);
    } else if (event.key === "Escape" && assignDeckOpen) {
      event.preventDefault();
      closeAssignDeckPicker();
      event.currentTarget.blur();
    }
  };

  const handleAssignDeckBlur = () => {
    window.setTimeout(() => {
      if (!deckPickerRef.current?.contains(document.activeElement)) closeAssignDeckPicker();
    }, 120);
  };

  // 6. Assign New Deck / Assignment
  const handleAssignDeck = async (e: React.FormEvent) => {
    e.preventDefault();
    // Bỏ trống tên bài thì dùng tên bộ thẻ.
    const title = assignTitle.trim() || (selectedAssignmentDeck ? assignmentDeckLabel(selectedAssignmentDeck) : "");
    if (!selectedClassId || title.length < 3) return;

    const dueDate = assignDueDate || (() => {
      const due = new Date();
      due.setDate(due.getDate() + 7);
      return `${due.getFullYear()}-${String(due.getMonth() + 1).padStart(2, "0")}-${String(due.getDate()).padStart(2, "0")}`;
    })();
    const durationDays = Number(assignDurationDays);
    if (assignDueMode === "duration" && (!Number.isInteger(durationDays) || durationDays < 1 || durationDays > 365)) {
      setMsg({ type: "error", text: "Số ngày hoàn thành phải từ 1 đến 365." });
      return;
    }
    const duePayload = assignDueMode === "none"
      ? { dueMode: "none" as const, durationDays: 0, dueDate: "" }
      : assignDueMode === "duration"
        ? { dueMode: "duration" as const, durationDays, dueDate: "" }
        : { dueMode: "date" as const, durationDays: 0, dueDate };
    const assignmentId = `asg_${crypto.randomUUID().replace(/-/g, "")}`;

    if (assignRecipients !== null && assignRecipients.length === 0) {
      setMsg({ type: "error", text: "Chọn ít nhất một học viên hoặc giao cho cả lớp." });
      return;
    }

    if (!selectedAssignmentDeck || !isAssignableAssignmentDeck(selectedAssignmentDeck)) {
      setMsg({ type: "error", text: "Bộ thẻ này không có thẻ hợp lệ để giao." });
      return;
    }
    const cards = selectedAssignmentDeck.cards.filter((card) => card.korean && card.meaning).slice(0, MAX_ASSIGN_CARDS);
    const referencedFilenames = new Set(cards.flatMap((card) => card.mediaRefs || []));
    const sourceAssets = [...new Map((selectedAssignmentDeck.mediaAssets || [])
      .filter((asset) => referencedFilenames.has(asset.filename))
      .map((asset) => [asset.filename, asset])).values()];
    if (referencedFilenames.size && sourceAssets.length !== referencedFilenames.size) {
      setMsg({ type: "error", text: "Bộ thẻ có ảnh/âm thanh cục bộ không còn khả dụng. Hãy nhập lại bộ thẻ rồi thử lại." });
      return;
    }
    const assetIds = new Map(sourceAssets.map((asset) => [asset.filename, crypto.randomUUID().replace(/-/g, "")]));
    const mediaAssets = sourceAssets.map((asset) => ({
      id: assetIds.get(asset.filename)!, filename: asset.filename, contentType: asset.contentType, size: asset.blob.size,
    }));
    if (mediaAssets.reduce((sum, asset) => sum + asset.size, 0) > 60_000_000) {
      setMsg({ type: "error", text: "Tổng dung lượng ảnh và âm thanh tối đa 60 MB cho mỗi bài tập." });
      return;
    }
    const deckCards = cards.map((card) => ({
      ...card,
      mediaAssetIds: (card.mediaRefs || []).map((filename) => assetIds.get(filename)).filter((id): id is string => !!id),
    }));
    const saved = await runClassAction({ action: "assignment", classId: selectedClassId, assignmentId, title, deckName: selectedAssignmentDeck.name, ...duePayload, deckCards, mediaAssets, assignedUserIds: assignRecipients, requiresId: assignRequiresId || null, ...duePayloadAnchor() });
    if (!saved) return;
    try {
      for (let index = 0; index < sourceAssets.length; index += 8) {
        await Promise.all(sourceAssets.slice(index, index + 8).map((asset) => ApiClient.uploadClassAssignmentMedia(selectedClassId, assignmentId, assetIds.get(asset.filename)!, asset.blob, asset.contentType)));
      }
    } catch (error) {
      const wasRemoved = await ApiClient.classAction({ action: "delete_assignment", classId: selectedClassId, assignmentId }).then(() => true).catch(() => false);
      setClasses(await ApiClient.getClasses().catch(() => classes));
      setMsg({ type: "error", text: error instanceof Error ? `${error.message} ${wasRemoved ? "Bài giao lỗi đã được gỡ bỏ." : "Không xác nhận được việc gỡ bài; hãy kiểm tra lại danh sách bài tập."}` : "Không tải được media lên Cloudflare." });
      return;
    }
    if (sourceAssets.length) setClasses(await ApiClient.getClasses().catch(() => classes));
    setAssignRequiresId("");
    setAssignDueAnchor("assigned");
    setAssignDueAnchorId("");
    setShowAssignModal(false);
    setAssignTitle("");
    setAssignRecipients(null);
    setAssignDueMode("duration");
    setAssignDurationDays("7");
    // Ở chế độ trang: giao xong quay về trang lớp để thấy bài vừa giao.
    if (assignPage) pushClassUrl("");
  };

  const openEditAssignment = (assignment: ClassAssignment) => {
    setShowAssignModal(false);
    setEditAssignmentId(assignment.id);
    setEditAssignmentTitle(assignment.title);
    setEditAssignmentDueDate(assignment.dueDate || "");
    setEditAssignmentDueMode(assignment.dueMode === "none" ? "none" : assignment.dueMode === "duration" ? "duration" : "date");
    setEditAssignmentDurationDays(String(assignment.durationDays || 7));
    setEditAssignmentDeckName(assignment.deckName || "");
    setEditAssignmentRecipients(assignment.assignedUserIds?.length ? assignment.assignedUserIds : null);
    setAssignRequiresId(assignment.requiresId || "");
    setAssignDueAnchor(assignment.dueAnchor === "completed" && assignment.dueAnchorId ? "completed" : "assigned");
    setAssignDueAnchorId(assignment.dueAnchor === "completed" ? assignment.dueAnchorId || "" : "");
    setEditAssignmentCards(null);
    setEditAssignmentCardsError(null);
    const requestId = ++editAssignmentCardsRequest.current;
    if (assignment.deckCards?.length) {
      setEditAssignmentCards(assignment.deckCards);
      setEditAssignmentCardsLoading(false);
      return;
    }
    if (!selectedClassId) {
      setEditAssignmentCardsLoading(false);
      return;
    }
    setEditAssignmentCardsLoading(true);
    void ApiClient.getClassAssignment(selectedClassId, assignment.id)
      .then((detail) => {
        if (requestId !== editAssignmentCardsRequest.current) return;
        setEditAssignmentDeckName(detail.deckName || assignment.deckName || "");
        setEditAssignmentCards(detail.deckCards || []);
      })
      .catch((error) => {
        if (requestId !== editAssignmentCardsRequest.current) return;
        setEditAssignmentCardsError(
          error instanceof Error ? error.message : "Không tải được bộ thẻ của bài tập."
        );
      })
      .finally(() => {
        if (requestId !== editAssignmentCardsRequest.current) return;
        setEditAssignmentCardsLoading(false);
      });
  };

  const handleUpdateAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClassId || !editAssignmentId) return;
    const title = editAssignmentTitle.trim();
    if (title.length < 3 || title.length > 120) {
      setMsg({ type: "error", text: "Tên bài tập phải từ 3 đến 120 ký tự." });
      return;
    }
    const durationDays = Number(editAssignmentDurationDays);
    if (editAssignmentDueMode === "duration" && (!Number.isInteger(durationDays) || durationDays < 1 || durationDays > 365)) {
      setMsg({ type: "error", text: "Số ngày hoàn thành phải từ 1 đến 365." });
      return;
    }
    if (editAssignmentRecipients !== null && editAssignmentRecipients.length === 0) {
      setMsg({ type: "error", text: "Chọn ít nhất một học viên hoặc giao cho cả lớp." });
      return;
    }
    setSavingAssignmentEdit(true);
    const saved = await runClassAction({
      action: "update_assignment",
      classId: selectedClassId,
      assignmentId: editAssignmentId,
      title,
      dueDate: editAssignmentDueMode === "date" ? editAssignmentDueDate : "",
      dueMode: editAssignmentDueMode,
      durationDays: editAssignmentDueMode === "duration" ? durationDays : 0,
      assignedUserIds: editAssignmentRecipients,
      requiresId: assignRequiresId || null,
      ...duePayloadAnchor(),
    });
    setSavingAssignmentEdit(false);
    if (!saved) return;
    setAssignRequiresId("");
    setAssignDueAnchor("assigned");
    setAssignDueAnchorId("");
    setEditAssignmentId(null);
    if (assignPage) pushClassUrl("");
  };

  const toggleAssignmentRecipient = (studentId: string) => {
    setEditAssignmentRecipients((previous) => {
      const current = previous ?? [];
      return current.includes(studentId)
        ? current.filter((id) => id !== studentId)
        : [...current, studentId];
    });
  };

  const toggleAssignRecipient = (studentId: string) => {
    setAssignRecipients((previous) => {
      const current = previous ?? [];
      return current.includes(studentId)
        ? current.filter((id) => id !== studentId)
        : [...current, studentId];
    });
  };

  const closeAssignmentForm = () => {
    setShowAssignModal(false);
    setEditAssignmentId(null);
    setAssignRequiresId("");
    setAssignDueAnchor("assigned");
    setAssignDueAnchorId("");
    // Ở chế độ trang, đóng form = quay lại trang lớp.
    if (assignPage) pushClassUrl("");
  };

  // Một khung duy nhất cho 2 chế độ: tạo mới dùng state assign*, sửa dùng state editAssignment*.
  const assignmentFormIsCreate = showAssignModal;
  const assignmentForm = assignmentFormIsCreate
    ? {
        title: assignTitle, setTitle: setAssignTitle,
        dueMode: assignDueMode, setDueMode: setAssignDueMode,
        dueDate: assignDueDate, setDueDate: setAssignDueDate,
        durationDays: assignDurationDays, setDurationDays: setAssignDurationDays,
        recipients: assignRecipients, setRecipients: setAssignRecipients,
        toggleRecipient: toggleAssignRecipient,
      }
    : {
        title: editAssignmentTitle, setTitle: setEditAssignmentTitle,
        dueMode: editAssignmentDueMode, setDueMode: setEditAssignmentDueMode,
        dueDate: editAssignmentDueDate, setDueDate: setEditAssignmentDueDate,
        durationDays: editAssignmentDurationDays, setDurationDays: setEditAssignmentDurationDays,
        recipients: editAssignmentRecipients, setRecipients: setEditAssignmentRecipients,
        toggleRecipient: toggleAssignmentRecipient,
      };

  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const myClasses = currentUser
    ? classes.filter((c) =>
        c.members.some(
          (m) =>
            (m.id === currentUser.id || m.email === currentUser.email) &&
            m.status === "approved"
        )
      )
    : [];

  const pendingClasses = currentUser
    ? classes.filter((c) =>
        c.members.some(
          (m) =>
            (m.id === currentUser.id || m.email === currentUser.email) &&
            m.status === "pending"
        )
      )
    : [];

  const selectedClass = classes.find((c) => c.id === selectedClassId);

  // Tab Xếp hạng: tải số liệu theo khoảng thời gian (bản demo dùng số liệu có sẵn trong lớp mẫu).
  useEffect(() => {
    if (activeTab !== "leaderboard" || !selectedClassId || demo) return;
    let cancelled = false;
    ApiClient.getClassLeaderboard(selectedClassId, lbPeriod)
      .then((data) => { if (!cancelled) { setLbData(data); setLbError(null); } })
      .catch((error) => { if (!cancelled) setLbError(error instanceof Error ? error.message : "Không tải được bảng xếp hạng."); });
    return () => { cancelled = true; };
  }, [activeTab, selectedClassId, lbPeriod, demo]);

  // Bảng Tiến độ: tải số thẻ Mới/Ôn hôm nay của từng học viên (chỉ giáo viên, không có ở bản demo).
  useEffect(() => {
    if (!progressAssignmentId || !selectedClassId || demo) return;
    let cancelled = false;
    ApiClient.getClassAssignmentToday(selectedClassId, progressAssignmentId)
      .then((data) => { if (!cancelled) setProgressToday(data); })
      .catch((error) => { if (!cancelled) setProgressTodayError(error instanceof Error ? error.message : "Không tải được số liệu hôm nay."); });
    return () => {
      cancelled = true;
      setProgressToday(null);
      setProgressTodayError(null);
      setProgressSubdeck("");
    };
  }, [progressAssignmentId, selectedClassId, demo]);

  useEffect(() => {
    if (!studentProgressId || !selectedClassId || demo) return;
    let cancelled = false;
    ApiClient.getClassStudentProgress(selectedClassId, studentProgressId)
      .then((data) => { if (!cancelled) setStudentStats(data); })
      .catch((error) => { if (!cancelled) setStudentStatsError(error instanceof Error ? error.message : "Không tải được tiến độ học viên."); });
    return () => {
      cancelled = true;
      setStudentStats(null);
      setStudentStatsError(null);
      setStudentAsgId(null);
    };
  }, [studentProgressId, selectedClassId, demo]);

  // Mở một bài trong hộp học viên: tải lịch sử ôn 7 ngày và từ hay quên.
  useEffect(() => {
    if (!studentProgressId || !studentAsgId || !selectedClassId || demo) return;
    let cancelled = false;
    ApiClient.getClassStudentDetail(selectedClassId, studentProgressId, studentAsgId)
      .then((data) => { if (!cancelled) setStudentDetail(data); })
      .catch((error) => { if (!cancelled) setStudentDetailError(error instanceof Error ? error.message : "Không tải được lịch sử ôn."); });
    return () => {
      cancelled = true;
      setStudentDetail(null);
      setStudentDetailError(null);
    };
  }, [studentProgressId, studentAsgId, selectedClassId, demo]);

  // Deep link /classes/<mã lớp>: mở đúng lớp sau khi danh sách tải xong (một lần).
  const appliedInitialCodeRef = useRef(false);
  useEffect(() => {
    if (appliedInitialCodeRef.current || !initialClassCode || classes.length === 0) return;
    appliedInitialCodeRef.current = true;
    const wanted = initialClassCode.trim().toLowerCase();
    const match = classes.find((cls) => cls.code.toLowerCase() === wanted || cls.id.toLowerCase() === wanted);
    if (match) setSelectedClassId(match.id);
  }, [classes, initialClassCode]);

  // Back/Forward đổi URL mà không remount → đọc mã lớp từ pathname rồi chọn lại.
  const classesRef = useRef(classes);
  classesRef.current = classes;
  useEffect(() => {
    const onPop = () => {
      const segs = window.location.pathname.split("/").filter(Boolean);
      const code = segs[0] === "classes" && segs[1] ? decodeURIComponent(segs[1]).toLowerCase() : "";
      if (!code) return setSelectedClassId(null);
      const match = classesRef.current.find(
        (cls) => cls.code.toLowerCase() === code || cls.id.toLowerCase() === code
      );
      if (match) setSelectedClassId(match.id);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Đồng bộ URL theo lớp đang mở: chỉ báo khi người dùng thật sự đổi lớp
  // (bỏ qua render đầu, nếu không sẽ đẩy /classes/<mã> về /classes).
  // /classes/<mã>/assign/<id>: mở form sửa đúng bài tập một lần khi dữ liệu lớp đã có.
  // URL rời /assign (Trở về, Back) thì đóng form; vào /assign (Forward) thì mở form giao bài.
  useEffect(() => {
    if (!assignPage) {
      openedAssignEditRef.current = null;
      // eslint-disable-next-line react-hooks/set-state-in-effect -- đồng bộ form theo URL do trình duyệt đổi
      setShowAssignModal(false);
      setEditAssignmentId(null);
    } else if (!assignEditId) {
      setEditAssignmentId(null);
      setShowAssignModal(true);
    }
  }, [assignPage, assignEditId]);
  useEffect(() => {
    if (!assignEditId || !selectedClass) return;
    if (openedAssignEditRef.current === assignEditId) return;
    const target = selectedClass.assignments.find((asg) => asg.id === assignEditId);
    if (!target) return;
    openedAssignEditRef.current = assignEditId;
    openEditAssignment(target);
  }, [assignEditId, selectedClass]);

  const prevSelectedIdRef = useRef<string | null>(selectedClassId);
  useEffect(() => {
    if (selectedClassId === prevSelectedIdRef.current) return;
    prevSelectedIdRef.current = selectedClassId;
    onSelectedClassChange?.(selectedClass?.code ?? null);
  }, [selectedClassId, selectedClass, onSelectedClassChange]);
  const assignableStudents = (selectedClass?.members || []).filter(
    (member) =>
      member.role === "student" &&
      member.status === "approved" &&
      (member.globalRole ?? "student") === "student"
  );
  const myMemberRecord = selectedClass?.members.find(
    (m) => m.id === currentUser?.id || m.email === currentUser?.email
  );
  const canManageClass = myMemberRecord?.role === "owner" || myMemberRecord?.role === "admin" || myMemberRecord?.role === "staff";
  const isClassOwner = myMemberRecord?.role === "owner";
  const isObserverAccount = !canManageClass && (myMemberRecord?.globalRole === "admin" || myMemberRecord?.globalRole === "teacher");
  const canDeleteClass = isClassOwner || isAdmin;

  // =========================================================================
  // VIEW MODE: CLASSROOM DETAIL SCREEN
  // =========================================================================
  if (selectedClass) {
    const pendingMembers = selectedClass.members.filter((m) => m.status === "pending");
    const approvedMembers = selectedClass.members
      .filter((m) => m.status === "approved")
      .sort((a, b) => b.xp - a.xp);

    const myCompletedCount = myMemberRecord?.completedAssignments?.length || 0;
    const totalAssignments = selectedClass.assignments.length;
    const myProgressPercent = totalAssignments > 0 ? Math.round((myCompletedCount / totalAssignments) * 100) : 0;

    const studentMembers = approvedMembers.filter((m) => m.role === "student");
    const nextAssignment =
      selectedClass.assignments.find((asg) => !asg.completed) || selectedClass.assignments[0];
    const studyHref = nextAssignment
      ? `/flashcards?assignment=${encodeURIComponent(nextAssignment.id)}&classId=${encodeURIComponent(selectedClass.id)}`
      : "/flashcards";
    const shortDate = (value?: string | null) =>
      value
        ? new Date(value).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" })
        : "—";
    const memberRoleName = (role: string) =>
      role === "admin" ? "Quản trị viên" : role === "staff" ? "Giáo vụ" : "Học sinh";
    const percentOf = (done: number, total: number) => (total > 0 ? Math.round((done / total) * 100) : 0);
    const memoryOf = (correct: number, reviewed: number) =>
      reviewed > 0 ? Math.round((correct / reviewed) * 100) : 0;

    const initialsOf = (name?: string | null) =>
      (name || "?")
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .slice(-2)
        .map((part) => part.charAt(0))
        .join("")
        .toUpperCase();
    const viewerInitials = initialsOf(currentUser?.name);
    const heroAvatars = approvedMembers.slice(0, 4);
    const rankedStudents = [...studentMembers].sort((a, b) => {
      const aDone = a.completedAssignments?.length ?? 0;
      const bDone = b.completedAssignments?.length ?? 0;
      if (bDone !== aDone) return bDone - aDone;
      return (b.xp ?? 0) - (a.xp ?? 0);
    });
    const openAssignments = selectedClass.assignments.filter((asg) => !asg.completed).length;
    const totalCardCount = selectedClass.assignments.reduce((sum, asg) => sum + (asg.totalCards || 0), 0);
    const joinLink = `${typeof window !== "undefined" ? window.location.origin : ""}/classes?join=${encodeURIComponent(selectedClass.code)}`;

    const progressAssignment = progressAssignmentId
      ? selectedClass.assignments.find((asg) => asg.id === progressAssignmentId)
      : null;
    const progressRows = progressAssignment
      ? studentMembers
          .map((member) => {
            const point = (progressAssignment.progress || []).find((p) => p.studentId === member.id);
            const total = point?.totalCards || progressAssignment.totalCards || 0;
            const reviewed = point?.reviewedCards || 0;
            const correctCards = point?.correctCards || 0;
            return {
              id: member.id,
              name: member.name,
              reviewed,
              total,
              correctCards,
              memory: reviewed > 0 ? memoryOf(correctCards, reviewed) : null,
              lastStudiedAt: point?.lastStudiedAt || null,
              completed: Boolean(point?.completed),
              percent: percentOf(reviewed, total),
            };
          })
          .sort((a, b) => b.percent - a.percent || a.name.localeCompare(b.name, "vi"))
      : [];
    const progressDone = progressRows.filter((row) => row.completed).length;
    const progressAvg = progressRows.length
      ? Math.round(progressRows.reduce((sum, row) => sum + row.percent, 0) / progressRows.length)
      : 0;
    const progressMemorySamples = progressRows
      .map((row) => row.memory)
      .filter((value): value is number => value !== null);
    const progressMemory = progressMemorySamples.length
      ? Math.round(
          progressMemorySamples.reduce((sum, value) => sum + value, 0) / progressMemorySamples.length
        )
      : 0;
    const memberMemoryByStudent = new Map<string, number | null>();
    for (const member of studentMembers) {
      let reviewed = 0;
      let correct = 0;
      for (const asg of selectedClass.assignments) {
        const point = (asg.progress || []).find((p) => p.studentId === member.id);
        reviewed += point?.reviewedCards || 0;
        correct += point?.correctCards || 0;
      }
      memberMemoryByStudent.set(member.id, reviewed > 0 ? memoryOf(correct, reviewed) : null);
    }

    return (
      <div className="classroom-module cm-page rd cd">
        {!assignPage && (
        <>
        <div className="mx-auto mb-4 w-full max-w-3xl space-y-3">
          <div className="flex w-full items-center gap-1.5 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-1.5 dark:border-[#1e3466] dark:bg-[#0f1b38]">
            <div className="flex flex-1 justify-start">
            <button
              type="button"
              onClick={() => setSelectedClassId(null)}
              aria-label="Về danh sách lớp"
              className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Trở về</span>
            </button>
            </div>
            <div
              className={`grid shrink-0 gap-1.5 ${canManageClass ? "grid-cols-4" : "grid-cols-3"}`}
              role="tablist"
              aria-label="Nội dung lớp học"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "assignments"}
                onClick={() => setActiveTab("assignments")}
                className={`flex cursor-pointer items-center justify-center gap-1 rounded-xl px-3 py-2 text-xs font-black transition ${activeTab === "assignments" ? "bg-sky-600 text-white" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"}`}
                aria-label="Bài tập"
              >
                <ClipboardList className="h-4 w-4 sm:hidden" aria-hidden />
                <span className="hidden sm:inline">Bài tập</span>
                <span className="text-[10px] font-bold opacity-70">{selectedClass.assignments.length}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "leaderboard"}
                onClick={() => setActiveTab("leaderboard")}
                className={`flex cursor-pointer items-center justify-center gap-1 rounded-xl px-3 py-2 text-xs font-black transition ${activeTab === "leaderboard" ? "bg-sky-600 text-white" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"}`}
                aria-label="Xếp hạng"
              >
                <Trophy className="h-4 w-4 sm:hidden" aria-hidden />
                <span className="hidden sm:inline">Xếp hạng</span>
                <span className="text-[10px] font-bold opacity-70">{rankedStudents.length}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "members"}
                onClick={() => setActiveTab("members")}
                className={`flex cursor-pointer items-center justify-center gap-1 rounded-xl px-3 py-2 text-xs font-black transition ${activeTab === "members" ? "bg-sky-600 text-white" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"}`}
                aria-label="Thành viên"
              >
                <Users className="h-4 w-4 sm:hidden" aria-hidden />
                <span className="hidden sm:inline">Thành viên</span>
                {/* Có yêu cầu chờ duyệt thì đổi số thành badge đỏ để giáo viên thấy ngay. */}
                {pendingMembers.length > 0 ? (
                  <span className="badge-on-solid flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-black leading-none text-white">
                    {pendingMembers.length}
                  </span>
                ) : (
                  <span className="text-[10px] font-bold opacity-70">{approvedMembers.length}</span>
                )}
              </button>
              {canManageClass && (
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "settings"}
                onClick={() => setActiveTab("settings")}
                className={`flex cursor-pointer items-center justify-center gap-1 rounded-xl px-3 py-2 text-xs font-black transition ${activeTab === "settings" ? "bg-sky-600 text-white" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"}`}
                aria-label="Cài đặt"
              >
                <Settings className="h-4 w-4 sm:hidden" aria-hidden />
                <span className="hidden sm:inline">Cài đặt</span>
              </button>
              )}
            </div>
            <div className="flex flex-1 justify-end">
              <Link
                href="/"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
                title="Về trang chủ"
              >
                <House className="h-4 w-4" />
                <span className="hidden sm:inline">Trang chủ</span>
              </Link>
            </div>
          </div>

        {msg?.type === "error" && (
          <p className="rd-msg rd-msg--error">
            <XCircle className="h-4 w-4" />
            {msg.text}
          </p>
        )}
        {msg?.type === "success" && (
          <p className="rd-msg rd-msg--ok">
            <CheckCircle2 className="h-4 w-4" />
            {msg.text}
          </p>
        )}

        <section
          className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 dark:border-[#1e3466] dark:bg-[#0f1b38]"
          aria-labelledby="cd-class-title"
        >
          <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
            <div className="min-w-0 flex-1 basis-72">
              <h1 className="text-xl font-black leading-tight text-white" id="cd-class-title">
                {selectedClass.name}
              </h1>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                {isClassOwner ? (
                  <select
                    value={selectedClass.visibility}
                    onChange={(e) => setVisibilityConfirm(e.target.value as ClassVisibility)}
                    title="Quyền truy cập của lớp"
                    aria-label="Quyền truy cập của lớp"
                    className="-ml-1 cursor-pointer rounded-md bg-transparent px-1 py-0.5 font-bold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5"
                  >
                    {CLASS_VISIBILITY_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <span>{visibilityLabel(selectedClass.visibility)}</span>
                )}
                <button
                  type="button"
                  onClick={() => copyToClipboard(selectedClass.code)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-md px-1 py-0.5 font-mono font-bold tracking-wide text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5"
                  title="Sao chép mã lớp"
                  aria-label={`Sao chép mã lớp ${selectedClass.code}`}
                >
                  {selectedClass.code}
                  {copiedCode === selectedClass.code ? <CheckCircle2 className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                </button>
                <span className="inline-flex items-center gap-1">
                  <Users className="h-3.5 w-3.5" aria-hidden />
                  {studentMembers.length} học viên
                </span>
                {!canManageClass && <span>GV {selectedClass.ownerName}</span>}
              </div>
              {selectedClass.description && (
                <p className="mt-2 max-w-xl text-xs leading-relaxed text-slate-600 dark:text-slate-300">{selectedClass.description}</p>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {canManageClass ? (
                <>
                  <button
                    type="button"
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-black text-slate-700 transition-colors hover:bg-slate-50 dark:border-[#1e3466] dark:bg-[#0f1b38] dark:text-slate-200"
                    onClick={() => setActiveTab("members")}
                  >
                    <UserPlus className="h-4 w-4" />
                    Mời
                  </button>
                  <button
                    type="button"
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-sky-700 px-4 py-2 text-xs font-black text-white transition-colors hover:bg-sky-600"
                    onClick={goToAssignPage}
                  >
                    <Plus className="h-4 w-4" />
                    Giao bài tập
                  </button>
                </>
              ) : (
                <>
                  {myMemberRecord && !isClassOwner && (
                    <button
                      type="button"
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-black text-rose-700 transition-colors hover:bg-rose-50 dark:border-rose-500/30 dark:bg-transparent dark:text-rose-300"
                      onClick={() => setShowLeaveClassModal(true)}
                    >
                      <LogOut className="h-4 w-4" />
                      Rời lớp
                    </button>
                  )}
                  <a
                    className="inline-flex items-center gap-1.5 rounded-xl bg-sky-700 px-4 py-2 text-xs font-black text-white transition-colors hover:bg-sky-600"
                    href={studyHref}
                  >
                    {nextAssignment?.completed ? "Ôn lại bài học" : "Vào học"}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </>
              )}
            </div>
          </div>

          {!canManageClass && totalAssignments > 0 && (
            <div className="mt-4">
              <div className="flex justify-between text-xs font-bold text-slate-600 dark:text-slate-300">
                <span>Đã xong {myCompletedCount}/{totalAssignments} bài</span>
                <span className="tabular-nums">{myProgressPercent}%</span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10" aria-hidden="true">
                <span className="block h-full rounded-full bg-sky-600" style={{ width: `${myProgressPercent}%` }} />
              </div>
            </div>
          )}

          {canManageClass && pendingMembers.length > 0 && (
            <button
              type="button"
              onClick={() => setActiveTab("members")}
              className="mt-4 flex w-full cursor-pointer items-center gap-2.5 rounded-xl bg-amber-50 px-3 py-2 text-left transition hover:bg-amber-100 dark:bg-amber-500/10 dark:hover:bg-amber-500/20"
            >
              <span className="badge-on-solid flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[11px] font-black leading-none text-white">
                {pendingMembers.length}
              </span>
              <span className="flex-1 text-xs font-bold text-amber-900 dark:text-amber-200">người xin vào lớp</span>
              <span className="inline-flex items-center text-xs font-black text-amber-900 dark:text-amber-200">
                Duyệt <ChevronRight className="h-3.5 w-3.5" />
              </span>
            </button>
          )}
        </section>
        </div>

        <div className="cd-room mx-auto w-full max-w-3xl">
          <div className="cd-main">
            {activeTab === "assignments" && (
              <section
                className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-[#1e3466] dark:bg-[#0f1b38]"
                aria-label="Bài tập của lớp"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-sm font-black text-white">Bài tập</h2>
                  {selectedClass.assignments.length > 0 && (
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {selectedClass.assignments.length} bài · {totalCardCount} thẻ
                    </p>
                  )}
                </div>

                {isObserverAccount && (
                  <p className="mt-3 rounded-xl border border-amber-300/40 bg-amber-50 px-3 py-2 text-[11px] font-semibold leading-5 text-amber-900 dark:border-amber-400/30 dark:bg-amber-500/10 dark:text-amber-200">
                    Tài khoản giáo viên/quản trị chỉ xem bài tập của lớp; tiến độ học không được tính cho tài khoản này.
                  </p>
                )}

                {selectedClass.assignments.length === 0 ? (
                  <div className="mt-4 rounded-xl border border-dashed border-slate-200 px-4 py-8 text-center dark:border-white/15">
                    <Layers className="mx-auto h-6 w-6 text-slate-400" />
                    <h3 className="mt-2 text-sm font-black text-white">Chưa có bài tập nào được giao</h3>
                    <p className="mx-auto mt-1 max-w-md text-xs font-semibold leading-5 text-slate-700">
                      {canManageClass
                        ? "Giao một bộ thẻ Anki hoặc bài học có sẵn để học viên bắt đầu ôn luyện trong mục Từ vựng."
                        : "Khi giáo viên giao bộ thẻ, bạn sẽ học và theo dõi tiến độ ngay trong mục Từ vựng."}
                    </p>
                    {canManageClass && (
                      <button
                        type="button"
                        className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-sky-700 px-4 py-2 text-xs font-black text-white transition-colors hover:bg-sky-600"
                        onClick={goToAssignPage}
                      >
                        <Plus className="h-4 w-4" />
                        Giao bộ thẻ đầu tiên
                      </button>
                    )}
                  </div>
                ) : (
                  <div className={canManageClass ? "-mx-5 mt-3 divide-y divide-slate-200 border-t border-slate-200 dark:divide-white/10 dark:border-white/10" : "mt-4 grid gap-3"}>
                    {selectedClass.assignments.map((asg) => {
                      const myPct = percentOf(asg.reviewedCards || 0, asg.totalCards || 0);
                      const rows = (asg.progress || [])
                        .map((point) => ({ ...point, percent: percentOf(point.reviewedCards, point.totalCards) }))
                        .sort((a, b) => b.percent - a.percent);
                      const doneCount = rows.filter((point) => point.completed).length;
                      const avg = rows.length
                        ? Math.round(rows.reduce((sum, point) => sum + point.percent, 0) / rows.length)
                        : 0;
                      const isDone = canManageClass
                        ? rows.length > 0 && rows.every((point) => point.completed)
                        : asg.completed;
                      const requiredId = asg.requiresId || undefined;
                      const requiredAssignment = requiredId
                        ? selectedClass.assignments.find((item) => item.id === requiredId)
                        : undefined;
                      // Học viên chỉ bị khoá khi bài điều kiện của chính họ chưa xong.
                      const locked = !canManageClass && !!requiredAssignment && !requiredAssignment.completed;
                      const anchorAssignment = asg.dueAnchorId ? selectedClass.assignments.find((item) => item.id === asg.dueAnchorId) : undefined;
                      const dueText = dueFromUnlockLabel(asg, anchorAssignment, canManageClass);

                      if (canManageClass) {
                        const overdue = /quá hạn/i.test(dueText) && !isDone;
                        return (
                          <div key={asg.id} className="px-5 py-3.5">
                            <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
                              <div className="min-w-0 flex-1 basis-56">
                                <div className="flex items-center gap-2">
                                  <span
                                    className={`h-2 w-2 shrink-0 rounded-full ${isDone ? "bg-emerald-500" : overdue ? "bg-rose-500" : "bg-sky-500"}`}
                                    aria-hidden="true"
                                  />
                                  <h3 className="truncate text-sm font-black text-white">{asg.title}</h3>
                                  {isDone && <span className="sr-only">(đã hoàn thành)</span>}
                                </div>
                                <p className="mt-0.5 pl-4 text-xs font-semibold text-slate-500 sm:truncate dark:text-slate-400">
                                  {asg.deckName.split("::").join(" · ")} · {asg.totalCards ?? 0} thẻ ·{" "}
                                  <span className={overdue ? "font-bold text-rose-600 dark:text-rose-400" : ""}>{isDone ? "Cả lớp đã xong" : dueText}</span>
                                </p>
                                {requiredAssignment && (
                                  <p className="mt-0.5 flex items-center gap-1 truncate pl-4 text-xs font-semibold text-amber-700 dark:text-amber-300">
                                    <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                                    Mở sau “{requiredAssignment.title}”
                                  </p>
                                )}
                              </div>

                              <button
                                type="button"
                                onClick={() => setProgressAssignmentId(asg.id)}
                                title="Xem tiến độ từng học viên"
                                className="group min-w-0 flex-1 basis-40 cursor-pointer rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-slate-50 sm:w-44 sm:flex-none sm:basis-auto dark:hover:bg-white/5"
                              >
                                <span className="flex items-baseline justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                                  <span>
                                    <strong className="font-black text-white">{doneCount}</strong>/{rows.length} xong
                                  </span>
                                  <span className="inline-flex items-center gap-0.5 font-bold tabular-nums text-slate-700 group-hover:text-sky-700 dark:text-slate-200">
                                    {avg}%
                                    <ChevronRight className="h-3.5 w-3.5" aria-hidden />
                                  </span>
                                </span>
                                <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10" aria-hidden="true">
                                  <span className={`block h-full rounded-full ${isDone ? "bg-emerald-500" : "bg-sky-600"}`} style={{ width: `${avg}%` }} />
                                </span>
                              </button>

                              <div className="ml-auto flex items-center gap-0.5">
                                <button
                                  type="button"
                                  onClick={() => goToEditAssignmentPage(asg.id)}
                                  title="Sửa bài tập"
                                  aria-label={`Sửa bài tập ${asg.title}`}
                                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-white/5 dark:hover:text-white"
                                >
                                  <Pencil className="h-4 w-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setDeleteAssignmentTarget(asg)}
                                  title="Xoá bài tập"
                                  aria-label={`Xoá bài tập ${asg.title}`}
                                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-white/5"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </div>

                            {rows.length === 0 && (
                              <p className="mt-1.5 pl-4 text-xs font-semibold text-slate-500 dark:text-slate-400">Chưa có học viên mở bài này.</p>
                            )}
                          </div>
                        );
                      }

                      return (
                        <article key={asg.id} className="rounded-xl border border-slate-200 p-4 dark:border-white/10">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className={`rounded-full px-2.5 py-1 text-[10px] font-black ${
                                isDone ? "bg-emerald-100 text-emerald-800" : locked ? "bg-amber-100 text-amber-900" : "bg-sky-100 text-sky-800"
                              }`}
                            >
                              {isDone ? "Hoàn thành" : locked ? "Chưa mở" : "Đang mở"}
                            </span>
                            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-black text-slate-700 dark:bg-white/10 dark:text-slate-200">
                              {asg.totalCards ?? 0} thẻ
                            </span>
                            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-black text-slate-700 dark:bg-white/10 dark:text-slate-200">
                              {dueText}
                            </span>
                            {requiredAssignment && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-black text-amber-900 dark:bg-amber-500/20 dark:text-amber-200">
                                <Lock className="h-3 w-3" aria-hidden="true" />
                                Sau: {requiredAssignment.title}
                              </span>
                            )}
                          </div>

                          <h3 className="mt-2 text-sm font-black text-white">{asg.title}</h3>
                          <p className="mt-0.5 text-xs font-semibold text-slate-700">{asg.deckName}</p>

                            <>
                              <div
                                className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10"
                                aria-hidden="true"
                              >
                                <span className="block h-full rounded-full bg-sky-600" style={{ width: `${myPct}%` }} />
                              </div>
                              <div className="mt-1.5 flex flex-wrap justify-between gap-2 text-[11px] font-bold text-slate-700">
                                <span>
                                  <strong className="text-white">{asg.reviewedCards || 0}</strong>/{asg.totalCards || 0} thẻ
                                </span>
                                <span>{myPct}%</span>
                              </div>
                              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 dark:border-white/10">
                                <span
                                  className={`inline-flex items-center gap-1.5 text-[11px] font-bold ${
                                    isDone ? "text-emerald-700" : "text-slate-700"
                                  }`}
                                >
                                  {isDone ? (
                                    <>
                                      <CheckCircle2 className="h-3.5 w-3.5" />
                                      Đã hoàn thành
                                    </>
                                  ) : (
                                    <>Đúng {asg.correctCards || 0} thẻ</>
                                  )}
                                </span>
                                {locked ? (
                                  <span
                                    title={`Hoàn thành "${requiredAssignment?.title}" trước khi mở bài này`}
                                    className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5 text-[11px] font-black text-amber-900 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-200"
                                  >
                                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                                    Chưa mở khoá
                                  </span>
                                ) : (
                                  <a
                                    className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-[11px] font-black text-slate-700 transition-colors hover:bg-slate-50 dark:border-[#1e3466] dark:bg-[#0f1b38] dark:text-slate-200"
                                    href={`/flashcards?assignment=${encodeURIComponent(asg.id)}&classId=${encodeURIComponent(
                                      selectedClass.id
                                    )}`}
                                  >
                                    {isDone ? "Ôn lại" : "Vào học"}
                                  </a>
                                )}
                              </div>
                            </>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>
            )}

            {activeTab === "leaderboard" && (() => {
              type Row = { userId: string; name: string; newCards: number | null; reviewCards: number | null; completed: number; memory: number | null };
              const rows: Row[] = demo || !lbData
                ? rankedStudents.map((m) => ({ userId: m.id, name: m.name, newCards: null, reviewCards: null, completed: m.completedAssignments?.length || 0, memory: memberMemoryByStudent.get(m.id) ?? null }))
                : lbData.students;
              const valueOf = (r: Row) => (lbMetric === "memory" ? r.memory : r[lbMetric]) ?? -1;
              const sorted = [...rows].sort((x, y) => valueOf(y) - valueOf(x) || (y.newCards ?? 0) + (y.reviewCards ?? 0) - ((x.newCards ?? 0) + (x.reviewCards ?? 0)) || x.name.localeCompare(y.name, "vi"));
              const leader = Math.max(1, ...sorted.map(valueOf));
              const metrics = [
                { key: "newCards", label: "Mới", tone: "text-srs-new-strong dark:text-srs-new-soft", bar: "bg-srs-new" },
                { key: "reviewCards", label: "Ôn", tone: "text-rose-600 dark:text-rose-400", bar: "bg-rose-500" },
                { key: "memory", label: "Trí nhớ", tone: "text-emerald-600 dark:text-emerald-400", bar: "bg-emerald-500" },
                { key: "completed", label: "Hoàn thành", tone: "text-amber-700 dark:text-amber-300", bar: "bg-amber-500" },
              ] as const;
              const active = metrics.find((m) => m.key === lbMetric)!;
              const show = (r: Row, key: (typeof metrics)[number]["key"]) => {
                const v = key === "memory" ? r.memory : r[key];
                if (v === null) return "—";
                return key === "memory" ? `${v}%` : key === "completed" ? `${v}/${lbData?.totalAssignments ?? totalAssignments}` : String(v);
              };
              const medal = ["bg-amber-400 text-amber-950", "bg-slate-300 text-slate-800", "bg-orange-300 text-orange-950"];
              const segBtn = (on: boolean) => `shrink-0 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${on ? "bg-white text-slate-900 shadow-[0_1px_3px_rgba(15,23,42,0.12)] dark:bg-[#132247] dark:text-white" : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"}`;
              return (
              <section
                className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-[#1e3466] dark:bg-[#0f1b38]"
                aria-label="Bảng xếp hạng"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-sm font-black text-slate-900 dark:text-white">Xếp hạng</h2>
                  {!demo && (
                    <div className="flex rounded-xl bg-slate-100 p-1 dark:bg-white/5" role="tablist" aria-label="Khoảng thời gian">
                      {([["today", "Hôm nay"], ["week", "7 ngày"], ["all", "Tất cả"]] as const).map(([key, label]) => (
                        <button key={key} type="button" role="tab" aria-selected={lbPeriod === key} onClick={() => setLbPeriod(key)} className={segBtn(lbPeriod === key)}>
                          {label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="-mx-4 mt-3 flex gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0" role="tablist" aria-label="Xếp theo">
                  {metrics.map((m) => (
                    <button
                      key={m.key}
                      type="button"
                      role="tab"
                      aria-selected={lbMetric === m.key}
                      onClick={() => setLbMetric(m.key)}
                      className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-black transition-colors ${
                        lbMetric === m.key ? "border-sky-700 bg-sky-700 text-white" : "border-slate-200 text-slate-600 hover:border-slate-300 dark:border-white/10 dark:text-slate-300"
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                {lbError && <p className="mt-3 text-xs font-semibold text-rose-600">{lbError}</p>}

                {sorted.length === 0 ? (
                  <div className="mt-4 rounded-xl border border-dashed border-slate-200 px-4 py-8 text-center dark:border-white/15">
                    <Trophy className="mx-auto h-6 w-6 text-slate-400" />
                    <p className="mt-2 text-xs font-semibold text-slate-500">Chưa có học viên nào.</p>
                  </div>
                ) : (
                  <>
                    <div className="mt-4 hidden grid-cols-[2rem_minmax(0,1fr)_3.5rem_3.5rem_4rem_5rem] items-center gap-x-3 border-b border-slate-200 pb-2 text-[11px] font-bold text-slate-500 sm:grid dark:border-white/10 dark:text-slate-400">
                      <span>#</span>
                      <span>Học viên</span>
                      {metrics.map((m) => (
                        <span key={m.key} className={`text-right ${lbMetric === m.key ? m.tone : ""}`}>{m.label}</span>
                      ))}
                    </div>
                    <ol className="divide-y divide-slate-100 dark:divide-white/5">
                      {sorted.map((r, index) => {
                        const isYou = r.userId === currentUser?.id;
                        const v = valueOf(r);
                        return (
                          <li
                            key={r.userId}
                            className={`grid grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-x-3 py-3 sm:grid-cols-[2rem_minmax(0,1fr)_3.5rem_3.5rem_4rem_5rem] ${isYou ? "-mx-2 rounded-xl bg-sky-50 px-2 dark:bg-sky-500/10" : ""}`}
                          >
                            <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-black tabular-nums ${index < 3 && v > 0 ? medal[index] : "text-slate-500"}`}>
                              {index + 1}
                            </span>
                            <div className="min-w-0">
                              <p className="flex items-center gap-1.5 truncate text-sm font-bold text-slate-900 dark:text-white">
                                <span className="truncate">{r.name}</span>
                                {isYou && <span className="shrink-0 rounded-full bg-sky-100 px-1.5 py-0.5 text-[10px] font-black text-sky-800">Bạn</span>}
                              </p>
                              <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10" aria-hidden="true">
                                <span className={`block h-full rounded-full ${active.bar}`} style={{ width: `${v > 0 ? Math.max(4, (v / leader) * 100) : 0}%` }} />
                              </span>
                              <p className="mt-1 text-[11px] font-semibold text-slate-500 sm:hidden dark:text-slate-400">
                                {metrics.filter((m) => m.key !== lbMetric).map((m) => `${m.label} ${show(r, m.key)}`).join(" · ")}
                              </p>
                            </div>
                            <span className={`text-right text-base font-black tabular-nums sm:hidden ${active.tone}`}>{show(r, lbMetric)}</span>
                            {metrics.map((m) => (
                              <span
                                key={m.key}
                                className={`hidden text-right text-sm tabular-nums sm:block ${lbMetric === m.key ? `font-black ${m.tone}` : "font-semibold text-slate-600 dark:text-slate-300"}`}
                              >
                                {show(r, m.key)}
                              </span>
                            ))}
                          </li>
                        );
                      })}
                    </ol>
                  </>
                )}
              </section>
              );
            })()}

            {activeTab === "members" && (() => {
              const staffMembers = approvedMembers.filter((m) => m.role !== "student");
              const canEditMember = (member: ClassMember) =>
                member.role !== "owner" && (isClassOwner || (canManageClass && myMemberRecord?.role !== "staff"));
              const iconBtn = "flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-white/5";
              const roleSelect = (member: ClassMember) => (
                <select
                  value={member.role}
                  onChange={(e) =>
                    setRoleChangeTarget({
                      id: member.id,
                      name: member.name,
                      currentRole: member.role as "admin" | "staff" | "student",
                      nextRole: e.target.value as "admin" | "staff" | "student",
                    })
                  }
                  aria-label={`Vai trò của ${member.name}`}
                  className="cursor-pointer rounded-md bg-transparent px-1 py-1 text-xs font-bold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
                >
                  <option value="student">Học sinh</option>
                  <option value="staff">Giáo vụ</option>
                  <option value="admin">Quản trị viên</option>
                </select>
              );
              const removeBtn = (member: ClassMember) => (
                <button
                  type="button"
                  onClick={() => setRemoveMemberTarget({ id: member.id, name: member.name, pending: false })}
                  title="Xoá khỏi lớp"
                  aria-label={`Xoá ${member.name} khỏi lớp`}
                  className={iconBtn}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              );
              const avatar = (name: string) => (
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[11px] font-black text-slate-700 dark:bg-white/10 dark:text-slate-200">
                  {initialsOf(name)}
                </span>
              );
              const nameLink = (member: ClassMember) => (
                <span className="flex min-w-0 items-center gap-1.5">
                  <Link href={`/member?id=${encodeURIComponent(member.id)}`} className="truncate text-sm font-black text-slate-900 hover:underline dark:text-slate-100">
                    {member.name}
                  </Link>
                  {member.id === currentUser?.id && (
                    <span className="shrink-0 rounded-full bg-sky-100 px-1.5 py-0.5 text-[10px] font-black text-sky-800">Bạn</span>
                  )}
                </span>
              );
              return (
              <section
                className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-[#1e3466] dark:bg-[#0f1b38]"
                aria-label="Thành viên lớp"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-sm font-black text-white">Thành viên</h2>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{studentMembers.length} học viên</p>
                </div>

                {canManageClass && (
                  <div className="mt-3">
                    <form
                      className="flex items-center gap-2"
                      onSubmit={(event) => {
                        event.preventDefault();
                        void handleInviteMember();
                      }}
                    >
                      <input
                        type="text"
                        value={inviteTarget}
                        onChange={(event) => setInviteTarget(event.target.value)}
                        placeholder="Mời bằng email hoặc tên hiển thị"
                        aria-label="Email hoặc tên hiển thị của thành viên"
                        className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-900 outline-none placeholder:text-slate-400 focus:border-sky-600 focus:ring-2 focus:ring-sky-600/15 dark:border-white/10 dark:bg-[#132247] dark:text-white"
                      />
                      <button
                        type="submit"
                        disabled={inviteBusy || !inviteTarget.trim()}
                        className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-sky-700 px-3.5 py-2 text-xs font-black text-white transition-colors hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {inviteBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4" />}
                        Mời
                      </button>
                    </form>
                    <p className="mt-2 flex flex-wrap items-center gap-x-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      hoặc gửi
                      <button
                        type="button"
                        onClick={() => copyToClipboard(joinLink)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-md px-1 py-0.5 font-bold text-sky-700 hover:bg-sky-50 dark:text-sky-300 dark:hover:bg-white/5"
                      >
                        {copiedCode?.includes("?join=") ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                        <span aria-live="polite">{copiedCode?.includes("?join=") ? "đã chép link" : "link mời"}</span>
                      </button>
                      hoặc mã
                      <button
                        type="button"
                        onClick={() => copyToClipboard(selectedClass.code)}
                        title="Sao chép mã lớp"
                        className="inline-flex cursor-pointer items-center gap-1 rounded-md px-1 py-0.5 font-mono font-bold tracking-wide text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5"
                      >
                        {selectedClass.code}
                        {copiedCode === selectedClass.code ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                      </button>
                    </p>
                  </div>
                )}

                {canManageClass && pendingMembers.length > 0 && (
                  <div className="mt-5">
                    <h3 className="flex items-center gap-2 text-xs font-black text-amber-800 dark:text-amber-300">
                      Chờ duyệt
                      <span className="badge-on-solid rounded-full bg-red-600 px-1.5 py-0.5 text-[10px] leading-none text-white">{pendingMembers.length}</span>
                    </h3>
                    <div className="mt-2 divide-y divide-amber-200/70 rounded-xl bg-amber-50 dark:divide-amber-500/20 dark:bg-amber-500/10">
                      {pendingMembers.map((member) => (
                        <div key={member.id} className="flex flex-wrap items-center gap-3 px-3 py-2.5">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[11px] font-black text-slate-700 dark:bg-white/10 dark:text-slate-200">
                            {initialsOf(member.name)}
                          </span>
                          <div className="min-w-0 flex-1 basis-40">
                            <strong className="block truncate text-sm font-black text-white">{member.name}</strong>
                            <span className="block truncate text-xs font-semibold text-slate-500 dark:text-slate-400">
                              {member.email} · {shortDate(member.joinedAt)}
                            </span>
                          </div>
                          <div className="ml-auto flex items-center gap-1.5">
                            <button
                              type="button"
                              className="cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold text-slate-600 transition-colors hover:bg-white dark:text-slate-300 dark:hover:bg-white/10"
                              onClick={() => setRemoveMemberTarget({ id: member.id, name: member.name, pending: true })}
                            >
                              Từ chối
                            </button>
                            <button
                              type="button"
                              className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-sky-700 px-3 py-1.5 text-xs font-black text-white transition-colors hover:bg-sky-600"
                              onClick={() => handleApproveMember(selectedClass.id, member.id)}
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Duyệt
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {staffMembers.length > 0 && (
                  <div className="mt-5">
                    <h3 className="text-xs font-black text-slate-500 dark:text-slate-400">Giáo viên</h3>
                    <div className="mt-1 divide-y divide-slate-200 dark:divide-white/10">
                      {staffMembers.map((member) => (
                        <div key={member.id} className="flex items-center gap-3 py-2">
                          {avatar(member.name)}
                          <div className="min-w-0 flex-1">{nameLink(member)}</div>
                          {isClassOwner && member.role !== "owner" ? (
                            roleSelect(member)
                          ) : (
                            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                              {member.role === "owner" ? "Chủ lớp" : memberRoleName(member.role)}
                            </span>
                          )}
                          {canEditMember(member) ? removeBtn(member) : <span className="w-8" aria-hidden />}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-5">
                  <div className="grid grid-cols-[1fr_auto] items-center gap-3 text-xs font-black text-slate-500 sm:grid-cols-[1fr_9rem_4rem_8.5rem] dark:text-slate-400">
                    <h3>Học viên</h3>
                    <span className="hidden sm:block">Bài đã xong</span>
                    {(canManageClass || myMemberRecord?.role === "student") && (
                      <span className="hidden text-right sm:block" title="Tỷ lệ trả lời đúng trên các thẻ đã ôn trong bài tập của lớp">Ghi nhớ</span>
                    )}
                    <span className="hidden w-8 sm:block" aria-hidden />
                  </div>
                  {studentMembers.length === 0 ? (
                    <p className="mt-2 rounded-xl border border-dashed border-slate-200 px-4 py-6 text-center text-xs font-semibold text-slate-500 dark:border-white/15 dark:text-slate-400">
                      Chưa có học viên. Gửi link mời hoặc mã lớp để học viên tham gia.
                    </p>
                  ) : (
                    <div className="mt-1 divide-y divide-slate-200 dark:divide-white/10">
                      {studentMembers.map((member) => {
                        const memberDone = member.completedAssignments?.length || 0;
                        const memberPercent = percentOf(memberDone, totalAssignments);
                        const isYou = member.id === currentUser?.id;
                        const memberMemory = memberMemoryByStudent.get(member.id) ?? null;
                        const showMemory = canManageClass || isYou;
                        return (
                          <div key={member.id} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1.5 py-2.5 sm:grid-cols-[1fr_9rem_4rem_8.5rem]">
                            <div className="flex min-w-0 items-center gap-3">
                              {avatar(member.name)}
                              <div className="min-w-0">
                                {nameLink(member)}
                                <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400">Vào {shortDate(member.joinedAt)}</span>
                              </div>
                            </div>
                            {(() => {
                              const bar = (
                                <>
                                  <span className="w-9 shrink-0 text-left text-xs font-bold tabular-nums text-slate-700 dark:text-slate-200">{memberDone}/{totalAssignments}</span>
                                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10" aria-hidden="true">
                                    <span className="block h-full rounded-full bg-sky-600" style={{ width: `${memberPercent}%` }} />
                                  </span>
                                </>
                              );
                              const cell = "col-start-1 row-start-2 flex items-center gap-2 pl-11 sm:col-start-auto sm:row-start-auto sm:pl-0";
                              return canManageClass ? (
                                <button
                                  type="button"
                                  onClick={() => setStudentProgressId(member.id)}
                                  title="Xem tiến độ từng bài"
                                  aria-label={`Tiến độ từng bài của ${member.name}`}
                                  className={`${cell} -my-1 cursor-pointer rounded-lg py-1 transition-colors hover:bg-slate-100 sm:-mx-1.5 sm:px-1.5 dark:hover:bg-white/5`}
                                >
                                  {bar}
                                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                                </button>
                              ) : (
                                <div className={cell}>{bar}</div>
                              );
                            })()}
                            <span
                              className={`hidden text-right text-xs font-black tabular-nums sm:block ${
                                memberMemory === null ? "text-slate-400" : memberMemory >= 85 ? "text-emerald-600 dark:text-emerald-400" : memberMemory < 60 ? "text-rose-600 dark:text-rose-400" : "text-slate-700 dark:text-slate-200"
                              }`}
                            >
                              {showMemory ? (memberMemory === null ? "—" : `${memberMemory}%`) : ""}
                            </span>
                            <div className="col-start-2 row-start-1 flex items-center justify-end gap-0.5 sm:col-start-auto sm:row-start-auto">
                              {showMemory && memberMemory !== null && (
                                <span className={`mr-1 text-xs font-black tabular-nums sm:hidden ${memberMemory >= 85 ? "text-emerald-600" : memberMemory < 60 ? "text-rose-600" : "text-slate-700"}`}>
                                  {memberMemory}%
                                </span>
                              )}
                              {isClassOwner && <span className="hidden sm:inline">{roleSelect(member)}</span>}
                              {canEditMember(member) ? removeBtn(member) : <span className="hidden w-8 sm:block" aria-hidden />}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </section>
              );
            })()}

            {canManageClass && activeTab === "settings" && (
              <section
                className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-[#1e3466] dark:bg-[#0f1b38]"
                aria-label="Cài đặt lớp"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-sm font-black text-white">Cài đặt lớp</h2>
                  <p className="text-[11px] font-bold text-slate-700">Chỉ giáo viên</p>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-bold text-slate-700" htmlFor="cd-name">Tên lớp</label>
                    {myMemberRecord?.role === "owner" || isAdmin ? (
                      <form
                        className="flex items-center gap-2"
                        onSubmit={(e) => { e.preventDefault(); void handleRenameClass(); }}
                      >
                        <input
                          id="cd-name"
                          value={renameDraft ?? selectedClass.name}
                          onChange={(e) => setRenameDraft({ classId: selectedClass.id, text: e.target.value })}
                          onKeyDown={(e) => { if (e.key === "Escape") setRenameDraft(null); }}
                          maxLength={80}
                          className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-800 outline-none focus:border-sky-600 dark:border-white/10 dark:bg-[#132247] dark:text-slate-200"
                        />
                        {renameDraft !== null && renameDraft.trim() !== selectedClass.name && (
                          <button
                            type="submit"
                            disabled={renaming || renameDraft.trim().length < 2}
                            className="shrink-0 cursor-pointer rounded-xl bg-sky-600 px-3 py-2 text-[11px] font-black text-white transition-colors hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {renaming ? "Đang lưu…" : "Lưu"}
                          </button>
                        )}
                      </form>
                    ) : (
                      <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                        {selectedClass.name}
                      </div>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-bold text-slate-700" htmlFor="cd-visibility">
                      Quyền truy cập
                    </label>
                    <select
                      id="cd-visibility"
                      value={selectedClass.visibility}
                      onChange={(e) => setVisibilityConfirm(e.target.value as ClassVisibility)}
                      className="w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-800 outline-none focus:border-sky-600 dark:border-white/10 dark:bg-[#132247] dark:text-slate-200"
                    >
                      {CLASS_VISIBILITY_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {selectedClass.description && (
                    <div className="space-y-1.5 sm:col-span-2">
                      <span className="block text-[11px] font-bold text-slate-700">Mô tả</span>
                      <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold leading-5 text-slate-800 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                        {selectedClass.description}
                      </div>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <span className="block text-[11px] font-bold text-slate-700">Mã lớp</span>
                    <div className="flex items-center gap-2">
                      <code className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-black text-slate-800 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                        {selectedClass.code}
                      </code>
                      <button
                        type="button"
                        className="cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-[11px] font-black text-slate-700 transition-colors hover:bg-slate-50 dark:border-[#1e3466] dark:bg-[#0f1b38] dark:text-slate-200"
                        onClick={() => copyToClipboard(selectedClass.code)}
                      >
                        {copiedCode === selectedClass.code ? "Đã chép" : "Sao chép"}
                      </button>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <span className="block text-[11px] font-bold text-slate-700">Thành viên</span>
                    <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 dark:border-white/10 dark:bg-white/5 dark:text-slate-200">
                      {approvedMembers.length} thành viên đã duyệt
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-[11px] font-semibold text-slate-700">
                  Quyền truy cập áp dụng ngay cho toàn bộ thành viên. Chỉ giáo viên phụ trách lớp đổi được tên lớp.
                </p>

                {canDeleteClass && (
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-rose-50 p-4 dark:bg-rose-500/10">
                    <div>
                      <p className="text-[11px] font-semibold leading-5 text-rose-700 dark:text-rose-200/80">
                        Toàn bộ thành viên, bài tập và tiến độ của lớp sẽ bị xóa vĩnh viễn. Hành động này không thể hoàn tác.
                      </p>
                    </div>
                    <button
                      type="button"
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-rose-700 px-4 py-2 text-xs font-black text-white transition-colors hover:bg-rose-600"
                      onClick={() => setShowDeleteClassModal(true)}
                    >
                      <Trash2 className="h-4 w-4" />
                      Xóa lớp
                    </button>
                  </div>
                )}
              </section>
            )}
          </div>
        </div>
        </>
        )}

        {studentProgressId && (() => {
          const student = studentMembers.find((m) => m.id === studentProgressId);
          if (!student) return null;
          const close = () => setStudentProgressId(null);
          const rows = selectedClass.assignments
            .filter((asg) => !asg.assignedUserIds || asg.assignedUserIds.includes(student.id))
            .map((asg) => {
              const point = (asg.progress || []).find((p) => p.studentId === student.id);
              // Máy chủ đếm theo đúng từ của bài nên 4 nhóm cộng lại bằng số từ; chưa tải xong thì coi như chưa học.
              const stat = studentStats?.[asg.id] || { learning: 0, due: 0, known: 0, unseen: point?.totalCards || asg.totalCards || 0 };
              const total = stat.learning + stat.due + stat.known + stat.unseen;
              return { id: asg.id, title: asg.title, total, ...stat, completed: Boolean(point?.completed) };
            });
          const sum = rows.reduce((acc, r) => ({ unseen: acc.unseen + r.unseen, due: acc.due + r.due }), { unseen: 0, due: 0 });
          // Bốn nhóm từ: màu phẳng, một nhóm một màu, dùng chung cho thanh và chú thích.
          const groups = [
            { key: "known", label: "Đã thuộc", bar: "bg-emerald-500", text: "text-emerald-700 dark:text-emerald-400" },
            { key: "learning", label: "Đang học", bar: "bg-sky-500", text: "text-sky-700 dark:text-sky-400" },
            { key: "due", label: "Đến hạn", bar: "bg-amber-500", text: "text-amber-700 dark:text-amber-400" },
            { key: "unseen", label: "Chưa học", bar: "bg-slate-200 dark:bg-white/10", text: "text-slate-500 dark:text-slate-400" },
          ] as const;
          const days = (() => {
            const list: string[] = [];
            const today = new Date(Date.now() + 7 * 3_600_000);
            for (let i = 6; i >= 0; i--) {
              const d = new Date(today);
              d.setUTCDate(d.getUTCDate() - i);
              list.push(d.toISOString().slice(0, 10));
            }
            return list;
          })();
          const maxDay = Math.max(1, ...(studentDetail?.days || []).map((d) => d.total));
          return (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-label={`Tiến độ của ${student.name}`}
            onClick={(event) => { if (event.target === event.currentTarget) close(); }}
            onKeyDown={(event) => { if (event.key === "Escape") close(); }}
          >
            <div className="flex max-h-[92dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-2xl bg-white sm:rounded-2xl dark:bg-[#0f1b38]">
              <div className="flex items-start justify-between gap-3 px-5 pb-3 pt-5">
                <div className="min-w-0">
                  <h3 className="truncate text-lg font-black text-slate-900 dark:text-white">{student.name}</h3>
                  <p className="mt-0.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {rows.filter((r) => r.completed).length}/{rows.length} bài xong
                    {studentStats ? <> · còn {sum.unseen} chưa học · <span className="text-amber-700 dark:text-amber-400">{sum.due} đến hạn</span></>
                      : studentStatsError ? <span className="text-rose-600"> · {studentStatsError}</span>
                        : demo ? " · không có ở bản mẫu" : " · đang tải…"}
                  </p>
                </div>
                <button
                  type="button"
                  autoFocus
                  onClick={close}
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-white/5 dark:hover:text-white"
                  aria-label="Đóng"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-5">
                {rows.length === 0 ? (
                  <p className="py-8 text-center text-xs font-semibold text-slate-500 dark:text-slate-400">Chưa có bài tập nào giao cho học viên này.</p>
                ) : (
                  <div className="divide-y divide-slate-100 dark:divide-white/5">
                    {rows.map((row) => {
                      const open = studentAsgId === row.id;
                      return (
                        <div key={row.id}>
                          <button
                            type="button"
                            onClick={() => setStudentAsgId(open ? null : row.id)}
                            aria-expanded={open}
                            className="block w-full cursor-pointer py-3 text-left"
                          >
                            <span className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
                              {row.completed && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" aria-label="Đã xong" />}
                              <span className="min-w-0 flex-1 truncate">{row.title}</span>
                              <span className="shrink-0 text-[11px] font-bold tabular-nums text-slate-500 dark:text-slate-400">{row.total} từ</span>
                              <ChevronRight className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${open ? "rotate-90" : ""}`} aria-hidden="true" />
                            </span>
                            <span className="mt-2 flex h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10" aria-hidden="true">
                              {groups.filter((g) => g.key !== "unseen").map((g) => (
                                <span key={g.key} className={g.bar} style={{ width: `${row.total ? (row[g.key] / row.total) * 100 : 0}%` }} />
                              ))}
                            </span>
                            <span className="mt-1.5 flex flex-wrap gap-x-3 gap-y-0.5 text-[11px] font-bold tabular-nums">
                              {groups.map((g) => (
                                <span key={g.key} className={row[g.key] ? g.text : "text-slate-300 dark:text-slate-600"}>{g.label} {studentStats ? row[g.key] : "—"}</span>
                              ))}
                            </span>
                          </button>
                          {open && (
                            <div className="mb-3 space-y-4 rounded-xl bg-slate-50 p-3 dark:bg-white/5">
                              {studentDetailError ? (
                                <p className="text-xs font-bold text-rose-600">{studentDetailError}</p>
                              ) : !studentDetail ? (
                                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{demo ? "Không có ở bản mẫu" : "Đang tải…"}</p>
                              ) : (
                                <>
                                  <div>
                                    <h4 className="text-xs font-black text-slate-900 dark:text-white">Ôn 7 ngày qua</h4>
                                    <div className="mt-2 grid grid-cols-7 gap-1.5 text-center">
                                      {days.map((day) => {
                                        const d = studentDetail.days.find((x) => x.day === day);
                                        const right = d ? d.total - d.again : 0;
                                        return (
                                          <div key={day} title={d ? `Quên ${d.again} · Khó ${d.hard} · Được ${d.good} · Dễ ${d.easy}` : "Không ôn"}>
                                            <div className="flex h-12 items-end justify-center">
                                              <span
                                                className={`w-full max-w-6 rounded-t ${d ? "bg-sky-600" : "bg-slate-200 dark:bg-white/10"}`}
                                                style={{ height: d ? `${Math.max(8, (d.total / maxDay) * 100)}%` : "3px" }}
                                              />
                                            </div>
                                            <p className="mt-1 text-[11px] font-black tabular-nums text-slate-900 dark:text-white">{d ? d.total : 0}</p>
                                            <p className="text-[10px] font-bold tabular-nums text-slate-500 dark:text-slate-400">{d ? `${Math.round((right / d.total) * 100)}%` : "–"}</p>
                                            <p className="text-[10px] font-semibold text-slate-400">{Number(day.slice(8))}/{Number(day.slice(5, 7))}</p>
                                          </div>
                                        );
                                      })}
                                    </div>
                                    <p className="mt-1 text-[10px] font-semibold text-slate-400">Số lần ôn mỗi ngày và tỉ lệ không bấm Quên.</p>
                                  </div>
                                  <div>
                                    <h4 className="text-xs font-black text-slate-900 dark:text-white">Hay quên</h4>
                                    {studentDetail.forgotten.length === 0 ? (
                                      <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">Chưa quên từ nào.</p>
                                    ) : (
                                      <ul className="mt-1.5 flex flex-wrap gap-1.5">
                                        {studentDetail.forgotten.map((w) => (
                                          <li key={w.id} className="rounded-lg bg-white px-2 py-1 text-xs dark:bg-white/10">
                                            <span className="font-noto font-bold text-slate-900 dark:text-white">{w.korean}</span>
                                            <span className="text-slate-500 dark:text-slate-400"> {w.meaning}</span>
                                            <span className="ml-1 font-black tabular-nums text-rose-600 dark:text-rose-400">×{w.again}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    )}
                                  </div>
                                </>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
          );
        })()}

        {progressAssignment && (() => {
          const todayOf = (userId: string) => {
            const row = progressToday?.students.find((st) => st.userId === userId);
            if (!row) return null;
            return progressSubdeck ? row.subdecks[progressSubdeck] || { newCards: 0, reviewCards: 0, due: 0 } : row;
          };
          const todayTotals = progressRows.reduce(
            (sum, r) => {
              const t = todayOf(r.id);
              return { newCards: sum.newCards + (t?.newCards || 0), reviewCards: sum.reviewCards + (t?.reviewCards || 0) };
            },
            { newCards: 0, reviewCards: 0 }
          );
          const studiedToday = progressRows.filter((r) => { const t = todayOf(r.id); return t && t.newCards + t.reviewCards > 0; }).length;
          const subdecks = progressToday?.subdecks || [];
          const cols = "grid grid-cols-[minmax(0,1fr)_2.25rem_2.25rem_3rem_3rem] items-center gap-x-2.5 sm:grid-cols-[minmax(0,1fr)_10rem_3rem_3rem_3.5rem_3.5rem] sm:gap-x-3";
          const num = (v: number | undefined) => (progressToday ? (v ? v : <span className="text-slate-300 dark:text-slate-600">0</span>) : "—");
          return (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-label={`Tiến độ ${progressAssignment.title}`}
            onClick={(event) => {
              if (event.target === event.currentTarget) setProgressAssignmentId(null);
            }}
            onKeyDown={(event) => { if (event.key === "Escape") setProgressAssignmentId(null); }}
          >
            <div className="flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-[0_20px_60px_-20px_rgba(15,23,42,0.45)] sm:rounded-2xl dark:bg-[#0f1b38]">
              <div className="flex items-start justify-between gap-3 px-5 pb-3 pt-5">
                <div className="min-w-0">
                  <h3 className="truncate text-lg font-black text-slate-900 dark:text-white">{progressAssignment.title}</h3>
                  <p className="mt-0.5 truncate text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {progressAssignment.deckName.split("::").join(" · ")} · {progressAssignment.totalCards ?? 0} thẻ · {dueModeLabel(progressAssignment, true)}
                  </p>
                </div>
                <button
                  type="button"
                  autoFocus
                  onClick={() => setProgressAssignmentId(null)}
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-white/5 dark:hover:text-white"
                  aria-label="Đóng"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <dl className="grid grid-cols-3 gap-px border-y border-slate-200 bg-slate-200 dark:border-white/10 dark:bg-white/10">
                {[
                  { label: "Hoàn thành", value: `${progressDone}/${progressRows.length}` },
                  { label: "Tiến độ TB", value: `${progressAvg}%` },
                  { label: "Ghi nhớ TB", value: progressMemorySamples.length ? `${progressMemory}%` : "—" },
                ].map((item) => (
                  <div key={item.label} className="bg-white px-5 py-3 dark:bg-[#0f1b38]">
                    <dt className="text-[11px] font-bold text-slate-500 dark:text-slate-400">{item.label}</dt>
                    <dd className="mt-0.5 text-lg font-black tabular-nums text-slate-900 dark:text-white">{item.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="px-5 pt-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-sm font-black text-slate-900 dark:text-white">Hôm nay</h4>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {progressToday
                      ? <>{studiedToday}/{progressRows.length} học viên đã học · <span className="font-bold text-srs-new-strong dark:text-srs-new-soft">{todayTotals.newCards} mới</span> · <span className="font-bold text-rose-600 dark:text-rose-400">{todayTotals.reviewCards} ôn</span></>
                      : progressTodayError
                        ? <span className="text-rose-600">{progressTodayError}</span>
                        : demo ? "Không có ở bản mẫu" : "Đang tải…"}
                  </p>
                </div>
                {subdecks.length > 1 && (
                  <div className="-mx-5 mt-2.5 flex gap-1.5 overflow-x-auto px-5 pb-1" role="tablist" aria-label="Lọc theo subdeck">
                    {[{ name: "", total: progressAssignment.totalCards ?? 0 }, ...subdecks].map((sub) => (
                      <button
                        key={sub.name || "__all"}
                        type="button"
                        role="tab"
                        aria-selected={progressSubdeck === sub.name}
                        onClick={() => setProgressSubdeck(sub.name)}
                        className={`shrink-0 cursor-pointer rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                          progressSubdeck === sub.name
                            ? "bg-sky-700 text-white"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"
                        }`}
                      >
                        {sub.name || "Cả bài"} <span className="opacity-60">{sub.total}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-5 pt-3">
                {progressRows.length === 0 ? (
                  <p className="py-8 text-center text-xs font-semibold text-slate-500 dark:text-slate-400">Chưa có học viên nào trong lớp.</p>
                ) : (
                  <>
                    <div className={`${cols} border-b border-slate-200 pb-2 text-[11px] font-bold text-slate-500 dark:border-white/10 dark:text-slate-400`}>
                      <span>Học viên</span>
                      <span className="hidden sm:block" title="Số từ đã học trên tổng số từ của bài">Đã học</span>
                      <span className="text-right text-srs-new-strong dark:text-srs-new-soft" title="Thẻ mới học lần đầu hôm nay">Mới</span>
                      <span className="text-right text-rose-600 dark:text-rose-400" title="Thẻ ôn lại hôm nay">Ôn</span>
                      <span className="text-right text-amber-700 dark:text-amber-400" title="Số từ đã đến hạn mà học viên chưa ôn (thẻ Đọc và Gõ của một từ tính là 1)">Đến hạn</span>
                      <span className="text-right" title="Tỷ lệ thẻ trả lời đúng trên số thẻ đã học">Ghi nhớ</span>
                    </div>
                    <div className="divide-y divide-slate-100 dark:divide-white/5">
                      {progressRows.map((row) => {
                        const t = todayOf(row.id);
                        return (
                          <div key={row.id} className={`${cols} py-2.5`}>
                            <div className="min-w-0">
                              <p className="flex items-center gap-1.5 truncate text-sm font-bold text-slate-900 dark:text-white">
                                {row.completed && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" aria-label="Đã xong" />}
                                <span className="truncate">{row.name}</span>
                              </p>
                              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                                {row.lastStudiedAt ? `Học gần nhất ${shortDate(row.lastStudiedAt)}` : "Chưa học"}
                                <span className="sm:hidden"> · {row.reviewed}/{row.total}</span>
                                {row.total > row.reviewed && <> · còn <span className="text-srs-new-strong dark:text-srs-new-soft">{row.total - row.reviewed} mới</span></>}
                              </p>
                            </div>
                            <div className="hidden items-center gap-2 sm:flex">
                              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10" aria-hidden="true">
                                <span className={`block h-full rounded-full ${row.completed ? "bg-emerald-500" : "bg-sky-600"}`} style={{ width: `${row.percent}%` }} />
                              </span>
                              <span className="w-14 text-right text-[11px] font-bold tabular-nums text-slate-600 dark:text-slate-300">{row.reviewed}/{row.total}</span>
                            </div>
                            <span className="text-right text-sm font-black tabular-nums text-srs-new-strong dark:text-srs-new-soft">{num(t?.newCards)}</span>
                            <span className="text-right text-sm font-black tabular-nums text-rose-600 dark:text-rose-400">{num(t?.reviewCards)}</span>
                            <span className="text-right text-sm font-black tabular-nums text-amber-700 dark:text-amber-400">{num(t?.due)}</span>
                            <span
                              className={`text-right text-sm font-black tabular-nums ${
                                row.memory === null ? "text-slate-400" : row.memory >= 85 ? "text-emerald-600 dark:text-emerald-400" : row.memory < 60 ? "text-rose-600 dark:text-rose-400" : "text-slate-700 dark:text-slate-200"
                              }`}
                              title={row.memory === null ? "Chưa có dữ liệu" : `${row.correctCards}/${row.reviewed} thẻ trả lời đúng`}
                            >
                              {row.memory === null ? "—" : `${row.memory}%`}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
          );
        })()}

        {(editAssignmentId || showAssignModal) && (
          <div
            className={
              assignPage
                ? "mx-auto w-full max-w-3xl pb-24"
                : "cd-modal fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
            }
            onClick={(event) => {
              if (event.target === event.currentTarget) closeAssignmentForm();
            }}
          >
            {assignPage && (
              <div className="mb-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={closeAssignmentForm}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-50 dark:border-[#1e3466] dark:bg-[#0f1b38] dark:text-slate-200"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Trở về lớp
                </button>
                <h2 className="text-base font-black text-white">
                  {assignmentFormIsCreate ? "Giao bài tập" : "Sửa bài tập"}
                </h2>
              </div>
            )}
            <div
              className={
                assignPage
                  ? "space-y-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-[#1e3466] dark:bg-[#0f1b38]"
                  : "cd-modal-card card-duo p-6 bg-[#0f1b38] border-[#1e3466] max-w-xl w-full space-y-4 shadow-2xl max-h-[92vh] overflow-y-auto"
              }
            >
              <div className={assignPage ? "hidden" : "flex items-center justify-between gap-2"}>
                <h3 className="flex items-center gap-2 text-sm font-black text-white">
                  <Pencil className="h-4 w-4 text-slate-500" />
                  <span>{assignmentFormIsCreate ? "Giao bài tập & bộ thẻ" : "Sửa bài tập"}</span>
                </h3>
                <button
                  type="button"
                  onClick={() => closeAssignmentForm()}
                  className="cursor-pointer rounded-lg p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-white/5"
                  aria-label="Đóng"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={assignmentFormIsCreate ? handleAssignDeck : handleUpdateAssignment} className="space-y-6">
                <section className="space-y-3" aria-labelledby="asg-sec-content">
                <h3 id="asg-sec-content" className="text-sm font-black text-slate-900 dark:text-white">Nội dung</h3>
                {assignmentFormIsCreate && (
                <div>
                  <label htmlFor="assignDeckSearch" className="mb-1 block text-xs font-bold text-slate-700">Bộ thẻ</label>
                  <div className="cd-deck-picker" ref={deckPickerRef}>
                    <div className="cd-deck-field">
                      <Search className="h-4 w-4" aria-hidden="true" />
                      <input
                        id="assignDeckSearch"
                        type="text"
                        role="combobox"
                        aria-expanded={assignDeckOpen}
                        aria-controls="assignDeckList"
                        aria-autocomplete="list"
                        autoComplete="off"
                        spellCheck={false}
                        placeholder="Gõ tên bài, chủ đề hoặc quyển…"
                        value={assignDeckInputValue}
                        onFocus={() => {
                          setAssignDeckOpen(true);
                          setAssignDeckQuery("");
                          setAssignDeckActive(-1);
                          // Mở sẵn nhóm đang chọn, các quyển khác thu gọn.
                          setAssignDeckCollapsed(new Set(ASSIGN_BOOK_ORDER.filter((book) => book !== selectedAssignmentDeck?.book)));
                        }}
                        onChange={(event) => {
                          setAssignDeckOpen(true);
                          setAssignDeckQuery(event.target.value);
                          setAssignDeckActive(-1);
                        }}
                        onKeyDown={handleAssignDeckKeyDown}
                        onBlur={handleAssignDeckBlur}
                      />
                      <span className="cd-deck-count">
                        {assignDeckTerm
                          ? `${assignmentDeckFlat.length} kết quả`
                          : `${assignmentDeckGroupsFiltered.reduce((total, group) => total + group.decks.length, 0)} bộ thẻ`}
                      </span>
                    </div>
                    {assignDeckOpen && (
                      <div className="cd-deck-panel" id="assignDeckList" role="listbox" aria-label="Danh sách bộ thẻ">
                        {assignmentDecks.length === 0 ? (
                          <p className="cd-deck-empty">
                            Thư viện của bạn chưa có bộ thẻ nào.{" "}
                            <Link href="/explore" className="font-bold text-sky-700 hover:underline dark:text-sky-300">
                              Thêm bộ thẻ
                            </Link>{" "}
                            rồi quay lại giao bài.
                          </p>
                        ) : assignDeckTerm && assignmentDeckFlat.length === 0 ? (
                          <p className="cd-deck-empty">Không tìm thấy bộ thẻ phù hợp.</p>
                        ) : (
                          assignmentDeckGroupsFiltered.map((group) => {
                            const collapsed = !assignDeckTerm && assignDeckCollapsed.has(group.book);
                            return (
                            <div key={group.book} className="cd-deck-group" role="group" aria-label={group.label}>
                              <button
                                type="button"
                                className="cd-deck-group-label flex w-full cursor-pointer items-center gap-1.5 text-left"
                                aria-expanded={!collapsed}
                                onMouseDown={(event) => event.preventDefault()}
                                onClick={() => setAssignDeckCollapsed((prev) => {
                                  const next = new Set(prev);
                                  if (next.has(group.book)) next.delete(group.book); else next.add(group.book);
                                  return next;
                                })}
                              >
                                <ChevronRight className={`h-3 w-3 shrink-0 transition-transform ${collapsed ? "" : "rotate-90"}`} />
                                <span className="flex-1">{group.label}</span>
                                <span className="cd-deck-option-count">{group.decks.length} bộ</span>
                              </button>
                              {!collapsed && group.decks.map((deck) => {
                                const index = assignmentDeckFlat.indexOf(deck);
                                const count = assignmentDeckCardCount(deck);
                                const disabled = !isAssignableAssignmentDeck(deck);
                                return (
                                  <button
                                    key={deck.id}
                                    ref={(node) => {
                                      if (node) deckOptionRefs.current.set(deck.id, node);
                                      else deckOptionRefs.current.delete(deck.id);
                                    }}
                                    type="button"
                                    role="option"
                                    aria-selected={selectedAssignmentDeck?.id === deck.id}
                                    disabled={disabled}
                                    className={`cd-deck-option ${index === assignDeckActive ? "is-active" : ""}`}
                                    onMouseDown={(event) => event.preventDefault()}
                                    onClick={() => selectAssignmentDeck(deck)}
                                  >
                                    <span className="cd-deck-option-copy">
                                      <strong>{(deck.parentId || (!deck.book && deck.name.includes("::"))) ? "↳ " : ""}{assignmentDeckLabel(deck)}</strong>
                                      <small>{deck.book ? deck.difficulty : "Bộ thẻ cá nhân"}</small>
                                    </span>
                                    <span className="cd-deck-option-count">{count} thẻ</span>
                                  </button>
                                );
                              })}
                            </div>
                            );
                          })
                        )}
                      </div>
                    )}
                  </div>
                </div>
                )}

                <div>
                  <label htmlFor="assignTitle" className="mb-1 block text-xs font-bold text-slate-700">Tên bài</label>
                  <input
                    id="assignTitle"
                    type="text"
                    required={!assignmentFormIsCreate}
                    minLength={assignmentFormIsCreate ? undefined : 3}
                    maxLength={120}
                    placeholder={assignmentFormIsCreate && selectedAssignmentDeck ? assignmentDeckLabel(selectedAssignmentDeck) : undefined}
                    value={assignmentForm.title}
                    onChange={(e) => assignmentForm.setTitle(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-900 outline-none focus:border-sky-600 dark:border-white/10 dark:bg-[#132247] dark:text-white"
                  />
                </div>

                {!assignmentFormIsCreate && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-white/10 dark:bg-white/5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-black text-white">Bộ thẻ đã giao</p>
                      <p className="mt-0.5 truncate text-[11px] text-slate-400">
                        {editAssignmentDeckName || "Chưa có tên bộ thẻ"}
                        {editAssignmentCards ? ` · ${editAssignmentCards.length} thẻ` : ""}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-sky-500/15 px-2 py-1 text-[10px] font-bold text-sky-200">
                      Chỉ xem
                    </span>
                  </div>

                  {editAssignmentCardsLoading && (
                    <p className="mt-3 flex items-center gap-2 text-[11px] text-slate-400">
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Đang tải bộ thẻ…
                    </p>
                  )}
                  {!editAssignmentCardsLoading && editAssignmentCardsError && (
                    <p className="mt-3 text-[11px] text-amber-300">{editAssignmentCardsError}</p>
                  )}
                  {!editAssignmentCardsLoading && editAssignmentCards && editAssignmentCards.length === 0 && (
                    <p className="mt-3 text-[11px] text-slate-400">Bài tập này chưa có thẻ.</p>
                  )}
                  {!editAssignmentCardsLoading && editAssignmentCards && editAssignmentCards.length > 0 && (
                    <div className="mt-3 max-h-60 divide-y divide-[#1e3a70] overflow-y-auto rounded-xl border border-[#1e3a70] bg-[#0f1b38]">
                      {editAssignmentCards.map((card, index) => (
                        <div key={`${card.id}-${index}`} className="flex items-start gap-3 px-3 py-2.5">
                          <span className="w-6 shrink-0 pt-0.5 font-mono text-[10px] text-slate-500">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-white">{card.korean}</p>
                            <p className="mt-0.5 text-[11px] text-slate-400">
                              {card.pronunciation ? `${card.pronunciation} · ` : ""}
                              {card.meaning}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                )}

                </section>

                <section className="space-y-3 border-t border-slate-200 pt-5 dark:border-white/10" aria-labelledby="asg-sec-who">
                  <h3 id="asg-sec-who" className="text-sm font-black text-slate-900 dark:text-white">Người nhận</h3>
                  <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-white/5" role="radiogroup" aria-label="Giao cho">
                    {([[true, `Cả lớp · ${assignableStudents.length}`], [false, "Chọn học viên"]] as const).map(([whole, label]) => {
                      const on = (assignmentForm.recipients === null) === whole;
                      return (
                        <button
                          key={String(whole)}
                          type="button"
                          role="radio"
                          aria-checked={on}
                          onClick={() => assignmentForm.setRecipients(whole ? null : assignmentForm.recipients ?? [])}
                          className={`cursor-pointer rounded-lg px-2 py-2 text-xs font-bold transition-colors ${on ? "bg-white text-slate-900 shadow-[0_1px_3px_rgba(15,23,42,0.12)] dark:bg-[#132247] dark:text-white" : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"}`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                  {assignmentForm.recipients === null ? (
                    <p className="text-[11px] font-semibold text-slate-500">Học viên vào lớp sau cũng nhận bài này.</p>
                  ) : assignableStudents.length === 0 ? (
                    <p className="text-[11px] font-semibold text-slate-500">Lớp chưa có học viên nào được duyệt.</p>
                  ) : (
                    <div className="max-h-64 divide-y divide-slate-100 overflow-y-auto rounded-xl border border-slate-200 dark:divide-white/5 dark:border-white/10">
                      {assignableStudents.map((student) => {
                        const checked = assignmentForm.recipients?.includes(student.id) ?? false;
                        return (
                          <label key={student.id} className={`flex cursor-pointer items-center gap-3 px-3 py-2.5 transition-colors ${checked ? "bg-sky-50 dark:bg-sky-500/10" : "hover:bg-slate-50 dark:hover:bg-white/5"}`}>
                            <input type="checkbox" checked={checked} onChange={() => assignmentForm.toggleRecipient(student.id)} className="h-4 w-4 shrink-0 accent-sky-600" />
                            <span className="min-w-0">
                              <span className="block truncate text-xs font-bold text-slate-900 dark:text-white">{student.name}</span>
                              <span className="block truncate text-[11px] text-slate-500">{student.email}</span>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  )}
                </section>

                {(() => {
                  const others = (selectedClass?.assignments || []).filter((asg) => assignmentFormIsCreate || asg.id !== editAssignmentId);
                  const titleOf = (id: string) => others.find((asg) => asg.id === id)?.title || "";
                  const days = Number(assignmentForm.durationDays) || 7;
                  const anchorValue = assignDueAnchor === "completed" && assignDueAnchorId ? assignDueAnchorId : "";
                  const openText = assignRequiresId ? `Khi xong “${titleOf(assignRequiresId)}”` : "Ngay khi giao";
                  const dueText = assignmentForm.dueMode === "none"
                    ? "Không hạn"
                    : assignmentForm.dueMode === "date"
                      ? (assignmentForm.dueDate ? assignmentForm.dueDate.split("-").reverse().join("/") : "7 ngày sau hôm nay")
                      : anchorValue
                        ? `${days} ngày sau khi xong “${titleOf(anchorValue)}”`
                        : `${days} ngày sau khi nhận bài`;
                  const steps = [
                    { label: "Giao", text: assignmentFormIsCreate ? "Hôm nay" : "Đã giao" },
                    { label: "Mở", text: openText },
                    { label: "Hạn", text: dueText },
                  ];
                  return (
                <section className="space-y-4 border-t border-slate-200 pt-5 dark:border-white/10" aria-labelledby="asg-sec-time">
                  <h3 id="asg-sec-time" className="text-sm font-black text-slate-900 dark:text-white">Lịch</h3>

                  {others.length > 0 && (
                    <div>
                      <label htmlFor="assignRequires" className="mb-1 block text-xs font-bold text-slate-700">Mở khi</label>
                      <select
                        id="assignRequires"
                        value={assignRequiresId}
                        onChange={(e) => changeAssignRequires(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-900 outline-none focus:border-sky-600 dark:border-white/10 dark:bg-[#132247] dark:text-white"
                      >
                        <option value="">Ngay khi giao</option>
                        {others.map((asg) => (
                          <option key={asg.id} value={asg.id}>Học viên xong “{asg.title}”</option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div>
                    <p className="mb-1 block text-xs font-bold text-slate-700">Hạn hoàn thành</p>
                    <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-white/5" role="radiogroup" aria-label="Hạn hoàn thành">
                      {([["none", "Không hạn"], ["duration", "Số ngày"], ["date", "Đến ngày"]] as const).map(([mode, label]) => {
                        const on = assignmentForm.dueMode === mode;
                        return (
                          <button key={mode} type="button" role="radio" aria-checked={on} onClick={() => assignmentForm.setDueMode(mode)} className={`cursor-pointer rounded-lg px-2 py-2 text-xs font-bold transition-colors ${on ? "bg-white text-slate-900 shadow-[0_1px_3px_rgba(15,23,42,0.12)] dark:bg-[#132247] dark:text-white" : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"}`}>
                            {label}
                          </button>
                        );
                      })}
                    </div>

                    {assignmentForm.dueMode === "duration" && (
                      <div className="mt-3 space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <input
                            type="number"
                            min={1}
                            max={365}
                            inputMode="numeric"
                            aria-label="Số ngày để hoàn thành"
                            value={assignmentForm.durationDays}
                            onChange={(e) => assignmentForm.setDurationDays(e.target.value)}
                            className="w-16 rounded-xl border border-slate-200 bg-white px-2 py-2 text-center text-sm font-black tabular-nums text-slate-900 outline-none focus:border-sky-600 dark:border-white/10 dark:bg-[#132247] dark:text-white"
                          />
                          <span className="text-xs font-bold text-slate-700">ngày, tính từ</span>
                          <select
                            aria-label="Mốc bắt đầu đếm hạn"
                            value={anchorValue}
                            onChange={(e) => {
                              setAssignDueAnchor(e.target.value ? "completed" : "assigned");
                              setAssignDueAnchorId(e.target.value);
                            }}
                            className="min-w-0 flex-1 basis-48 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-900 outline-none focus:border-sky-600 dark:border-white/10 dark:bg-[#132247] dark:text-white"
                          >
                            <option value="">lúc học viên nhận bài</option>
                            {others.length > 0 && (
                              <optgroup label="lúc học viên xong bài">
                                {others.map((asg) => (
                                  <option key={asg.id} value={asg.id}>xong “{asg.title}”</option>
                                ))}
                              </optgroup>
                            )}
                          </select>
                        </div>
                        <div className="flex gap-1" aria-label="Chọn nhanh số ngày">
                          {[1, 3, 7, 14, 30].map((n) => (
                            <button
                              key={n}
                              type="button"
                              onClick={() => assignmentForm.setDurationDays(String(n))}
                              className={`cursor-pointer rounded-lg px-2.5 py-1 text-xs font-bold tabular-nums transition-colors ${String(n) === assignmentForm.durationDays ? "bg-sky-700 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-white/5 dark:text-slate-300"}`}
                            >
                              {n}
                            </button>
                          ))}
                        </div>
                        <p className="text-[11px] font-semibold text-slate-500">
                          {anchorValue
                            ? "Học viên chưa xong bài đó thì bài này chưa tính hạn."
                            : "Nhận bài = lúc giao; ai vào lớp sau thì tính từ ngày vào lớp."}
                        </p>
                        {assignRequiresId && !anchorValue && (
                          <p className="rounded-lg bg-amber-50 px-2.5 py-2 text-[11px] font-semibold text-amber-900 dark:bg-amber-500/10 dark:text-amber-200">
                            Bài chỉ mở khi xong “{titleOf(assignRequiresId)}” nhưng hạn đếm từ lúc nhận bài, học viên làm chậm bài trước sẽ còn ít ngày.
                          </p>
                        )}
                      </div>
                    )}

                    {assignmentForm.dueMode === "date" && (
                      <div className="mt-3">
                        <input
                          type="date"
                          aria-label="Ngày hết hạn"
                          value={assignmentForm.dueDate}
                          onChange={(e) => assignmentForm.setDueDate(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-bold text-slate-900 outline-none focus:border-sky-600 dark:border-white/10 dark:bg-[#132247] dark:text-white"
                        />
                        <p className="mt-1.5 text-[11px] font-semibold text-slate-500">
                          {assignmentForm.dueDate ? "Cùng một hạn cho mọi học viên." : "Để trống thì hạn là 7 ngày sau hôm nay."}
                        </p>
                      </div>
                    )}
                  </div>

                  <ol className="grid grid-cols-3 gap-2 rounded-xl bg-slate-50 px-3 py-3 dark:bg-white/5" aria-label="Dòng thời gian của bài">
                    {steps.map((step, index) => (
                      <li key={step.label} className="relative min-w-0">
                        <span className="flex items-center gap-1.5">
                          <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${index === 2 ? (assignmentForm.dueMode === "none" ? "bg-slate-300" : "bg-rose-500") : index === 1 ? "bg-sky-600" : "bg-slate-400"}`} aria-hidden="true" />
                          <span className="text-[11px] font-black uppercase tracking-wide text-slate-500">{step.label}</span>
                          {index < 2 && <span className="h-px flex-1 bg-slate-300 dark:bg-white/15" aria-hidden="true" />}
                        </span>
                        <span className="mt-1 block text-xs font-bold leading-snug text-slate-900 dark:text-white">{step.text}</span>
                      </li>
                    ))}
                  </ol>
                </section>
                  );
                })()}

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3 dark:border-white/10">
                  <p className="text-[11px] font-semibold text-slate-700">
                    {assignmentFormIsCreate && (!selectedAssignmentDeck || !isAssignableAssignmentDeck(selectedAssignmentDeck))
                      ? "Chọn một bộ thẻ để giao."
                      : (assignmentForm.title.trim().length < 3 && !(assignmentFormIsCreate && !assignmentForm.title.trim()))
                        ? "Tên bài cần ít nhất 3 ký tự."
                        : assignmentForm.recipients !== null && assignmentForm.recipients.length === 0
                          ? "Chọn ít nhất một học viên hoặc giao cho cả lớp."
                          : canManageClass && approvedMembers.filter((m) => m.role === "student").length === 0
                            ? "Lớp chưa có học viên, bài sẽ dành cho học viên vào lớp sau."
                            : ""}
                  </p>
                  <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => closeAssignmentForm()}
                    className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-black text-slate-700 transition-colors hover:bg-slate-50 dark:border-[#1e3466] dark:bg-[#0f1b38] dark:text-slate-200"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    disabled={
                      savingAssignmentEdit ||
                      (assignmentFormIsCreate && (!selectedAssignmentDeck || !isAssignableAssignmentDeck(selectedAssignmentDeck))) ||
                      (assignmentForm.title.trim().length < 3 && !(assignmentFormIsCreate && !assignmentForm.title.trim())) ||
                      (assignmentForm.recipients !== null && assignmentForm.recipients.length === 0) ||
                      (assignmentForm.dueMode === "duration" &&
                        (!Number.isInteger(Number(assignmentForm.durationDays)) ||
                          Number(assignmentForm.durationDays) < 1 ||
                          Number(assignmentForm.durationDays) > 365))
                    }
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-sky-700 px-4 py-2 text-xs font-black text-white transition-colors hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {savingAssignmentEdit ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Đang lưu
                      </>
                    ) : (
                      assignmentFormIsCreate ? "Giao bài" : "Lưu thay đổi"
                    )}
                  </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        )}

        {removeMemberTarget && (
          <div
            className="cd-modal fixed inset-0 z-50 flex items-center justify-center p-4"
            role="presentation"
            onClick={(event) => {
              if (event.target === event.currentTarget) setRemoveMemberTarget(null);
            }}
          >
            <div className="cd-confirm-card" role="alertdialog" aria-modal="true" aria-labelledby="cd-confirm-title">
              <span className="cd-confirm-icon">
                <Trash2 className="h-5 w-5" />
              </span>
              <h3 id="cd-confirm-title">
                {removeMemberTarget.pending ? "Từ chối yêu cầu?" : "Xóa thành viên?"}
              </h3>
              <p>
                {removeMemberTarget.pending
                  ? `Bạn có chắc muốn từ chối yêu cầu tham gia lớp của ${removeMemberTarget.name}?`
                  : `Bạn có chắc muốn xóa ${removeMemberTarget.name} khỏi lớp? Hành động này không thể hoàn tác.`}
              </p>
              <div className="cd-confirm-actions">
                <button
                  type="button"
                  className="rd-btn cd-btn-ghost"
                  onClick={() => setRemoveMemberTarget(null)}
                >
                  Hủy
                </button>
                <button type="button" className="rd-btn cd-btn-danger" onClick={handleConfirmRemoveMember}>
                  {removeMemberTarget.pending ? "Từ chối" : "Xóa thành viên"}
                </button>
              </div>
            </div>
          </div>
        )}

        {showDeleteClassModal && (
          <div
            className="cd-modal fixed inset-0 z-50 flex items-center justify-center p-4"
            role="presentation"
            onClick={(event) => {
              if (event.target === event.currentTarget && !deletingClass) setShowDeleteClassModal(false);
            }}
          >
            <div className="cd-confirm-card" role="alertdialog" aria-modal="true" aria-labelledby="cd-delete-class-title">
              <span className="cd-confirm-icon">
                <Trash2 className="h-5 w-5" />
              </span>
              <h3 id="cd-delete-class-title">Xóa lớp học?</h3>
              <p>
                Bạn có chắc muốn xóa lớp <strong>{selectedClass?.name}</strong>? Toàn bộ thành viên, bài tập và
                tiến độ sẽ bị xóa vĩnh viễn và không thể khôi phục.
              </p>
              <div className="cd-confirm-actions">
                <button
                  type="button"
                  className="rd-btn cd-btn-ghost"
                  onClick={() => setShowDeleteClassModal(false)}
                  disabled={deletingClass}
                >
                  Hủy
                </button>
                <button
                  type="button"
                  className="rd-btn cd-btn-danger"
                  onClick={handleDeleteClass}
                  disabled={deletingClass}
                >
                  {deletingClass ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Đang xóa
                    </>
                  ) : (
                    "Xóa lớp"
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {showLeaveClassModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
            role="presentation"
            onClick={(event) => {
              if (event.target === event.currentTarget && !leavingClass) setShowLeaveClassModal(false);
            }}
          >
            <div className="cd-confirm-card" role="alertdialog" aria-modal="true" aria-labelledby="cd-leave-class-title">
              <span className="cd-confirm-icon">
                <LogOut className="h-5 w-5" />
              </span>
              <h3 id="cd-leave-class-title">Rời lớp học?</h3>
              <p>
                Rời lớp <strong>{selectedClass?.name}</strong> thì bạn sẽ không xem và học được bài tập của lớp nữa.
                Muốn quay lại thì phải tham gia lại lớp.
              </p>
              <div className="cd-confirm-actions">
                <button type="button" className="rd-btn cd-btn-ghost" onClick={() => setShowLeaveClassModal(false)} disabled={leavingClass}>
                  Hủy
                </button>
                <button type="button" className="rd-btn cd-btn-danger" onClick={handleLeaveClass} disabled={leavingClass}>
                  {leavingClass ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Đang rời
                    </>
                  ) : (
                    "Rời lớp"
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {deleteAssignmentTarget && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
            role="presentation"
            onClick={(event) => {
              if (event.target === event.currentTarget && !deletingAssignment) setDeleteAssignmentTarget(null);
            }}
          >
            <div
              className="w-full max-w-sm space-y-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-[#1e3466] dark:bg-[#0f1b38]"
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="cd-delete-assignment-title"
            >
              <h3 id="cd-delete-assignment-title" className="text-sm font-black text-white">
                Xoá bài tập?
              </h3>
              <p className="text-xs font-semibold leading-5 text-slate-700">
                <strong className="text-white">{deleteAssignmentTarget.title}</strong> sẽ bị xoá cùng toàn bộ tiến độ học
                viên trong bài, không hoàn tác được.
              </p>
              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  disabled={deletingAssignment}
                  onClick={() => setDeleteAssignmentTarget(null)}
                  className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-black text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-60 dark:border-[#1e3466] dark:bg-[#0f1b38] dark:text-slate-200"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  disabled={deletingAssignment}
                  onClick={() => void handleDeleteAssignment()}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-rose-700 px-4 py-2 text-xs font-black text-white transition-colors hover:bg-rose-600 disabled:opacity-60"
                >
                  {deletingAssignment ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Trash2 className="h-3.5 w-3.5" />}
                  Xoá bài tập
                </button>
              </div>
            </div>
          </div>
        )}

        {visibilityConfirm && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4"
            role="presentation"
            onClick={(event) => {
              if (event.target === event.currentTarget) setVisibilityConfirm(null);
            }}
          >
            <div
              className="w-full max-w-sm space-y-3 rounded-2xl border border-slate-200 bg-white p-5 dark:border-[#1e3466] dark:bg-[#0f1b38]"
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="cd-visibility-title"
            >
              <h3 id="cd-visibility-title" className="text-sm font-black text-white">
                Đổi quyền truy cập lớp?
              </h3>
              <p className="text-xs font-semibold leading-5 text-slate-700">
                Chuyển lớp sang{" "}
                <strong className="text-white">
                  {CLASS_VISIBILITY_OPTIONS.find((option) => option.value === visibilityConfirm)?.label || visibilityConfirm}
                </strong>
                . {" "}
                {visibilityConfirm === "public"
                  ? "Học viên vào lớp ngay, không cần bạn duyệt."
                  : visibilityConfirm === "private"
                    ? "Học viên phải chờ bạn duyệt mới vào được."
                    : "Lớp không hiện trong danh sách khám phá, chỉ vào được bằng mã hoặc link mời."}
              </p>
              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setVisibilityConfirm(null)}
                  className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-black text-slate-700 transition-colors hover:bg-slate-50 dark:border-[#1e3466] dark:bg-[#0f1b38] dark:text-slate-200"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const next = visibilityConfirm;
                    setVisibilityConfirm(null);
                    if (next) void handleVisibilityChange(next);
                  }}
                  className="cursor-pointer rounded-xl bg-sky-700 px-4 py-2 text-xs font-black text-white transition-colors hover:bg-sky-600"
                >
                  Đổi quyền
                </button>
              </div>
            </div>
          </div>
        )}

        {roleChangeTarget && (
          <div
            className="cd-modal fixed inset-0 z-50 flex items-center justify-center p-4"
            role="presentation"
            onClick={(event) => {
              if (event.target === event.currentTarget) setRoleChangeTarget(null);
            }}
          >
            <div className="cd-confirm-card" role="alertdialog" aria-modal="true" aria-labelledby="cd-role-title">
              <span className="cd-confirm-icon cd-confirm-icon--info">
                <Users className="h-5 w-5" />
              </span>
              <h3 id="cd-role-title">Đổi vai trò thành viên?</h3>
              <p>
                Bạn có chắc muốn đổi vai trò của <strong>{roleChangeTarget.name}</strong> từ{" "}
                <strong>{memberRoleName(roleChangeTarget.currentRole)}</strong> sang{" "}
                <strong>{memberRoleName(roleChangeTarget.nextRole)}</strong>? Quyền truy cập của thành viên sẽ
                thay đổi ngay.
              </p>
              <div className="cd-confirm-actions">
                <button
                  type="button"
                  className="rd-btn cd-btn-ghost"
                  onClick={() => setRoleChangeTarget(null)}
                >
                  Hủy
                </button>
                <button type="button" className="rd-btn rd-btn-primary" onClick={handleConfirmRoleChange}>
                  Đổi vai trò
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    );
  }

  const statTitle = mainTab === "mine" ? "Lớp học của tôi" : "Khám phá lớp học";

  return (
    <div className="classroom-module cm-page rd">
      <div className="mx-auto mb-4 w-full space-y-3">
        <div className="flex w-full items-center gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 dark:border-[#1e3466] dark:bg-[#0f1b38]">
          <div className="flex flex-1 justify-start">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              aria-label="Trở về"
              className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Trở về</span>
            </button>
          )}
          </div>
          <div
            className="grid shrink-0 grid-cols-2 gap-1.5"
            role="tablist"
            aria-label="Chế độ xem lớp học"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mainTab === "mine"}
              onClick={() => setMainTab("mine")}
              className={`flex cursor-pointer items-center justify-center rounded-xl px-4 py-2 text-xs font-black transition-colors ${
                mainTab === "mine"
                  ? "bg-sky-700 text-white"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
              }`}
              aria-label="Lớp học"
            >
              <School className="h-4 w-4 sm:hidden" aria-hidden />
              <span className="hidden sm:inline">Lớp học</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mainTab === "join"}
              onClick={() => setMainTab("join")}
              className={`flex cursor-pointer items-center justify-center rounded-xl px-4 py-2 text-xs font-black transition-colors ${
                mainTab === "join"
                  ? "bg-sky-700 text-white"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
              }`}
              aria-label="Tham gia lớp học"
            >
              <UserPlus className="h-4 w-4 sm:hidden" aria-hidden />
              <span className="hidden sm:inline">Tham gia lớp học</span>
            </button>
          </div>
          <div className="flex flex-1 justify-end">
            <Link
              href="/"
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
              title="Về trang chủ"
            >
              <House className="h-4 w-4" />
              <span className="hidden sm:inline">Trang chủ</span>
            </Link>
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 px-1 pt-1">
          <h1 className="text-xl font-black text-white">{statTitle}</h1>
          {mainTab === "mine" && myClasses.length > 0 && (
            <button
              type="button"
              onClick={openCreateClass}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-sky-700 px-3.5 py-2 text-xs font-black text-white transition-colors hover:bg-sky-600${canCreateClass ? "" : " vip-outline"}`}
            >
              {canCreateClass ? <Plus className="h-4 w-4" /> : <Lock className="h-4 w-4" aria-hidden="true" />}
              Tạo lớp
              {!canCreateClass && <span className="vip-chip rounded-md px-1.5 py-0.5 text-[10px] font-black leading-none">VIP</span>}
            </button>
          )}
        </div>
      </div>

      {mainTab === "mine" && (
        <div className="space-y-4">
          {msg && (
            <p
              className={`flex items-center gap-2 rounded-xl p-3 text-xs font-bold ${
                msg.type === "error"
                  ? "border border-rose-200 bg-rose-100 text-rose-800"
                  : "border border-emerald-200 bg-emerald-100 text-emerald-800"
              }`}
            >
              {msg.type === "error" ? (
                <XCircle className="h-4 w-4 shrink-0" />
              ) : (
                <CheckCircle2 className="h-4 w-4 shrink-0" />
              )}
              <span>{msg.text}</span>
            </p>
          )}

          {loading ? (
            <div className="card-duo flex items-center justify-center gap-2 p-6 text-sm text-slate-700">
              <Loader2 className="h-4 w-4 animate-spin" />
              Đang tải lớp học…
            </div>
          ) : myClasses.length === 0 ? (
            <div className="card-duo space-y-3 p-8 text-center">
              <p className="text-sm font-black text-white">Chưa có lớp học nào</p>
              <p className="text-xs text-slate-700">
                Nhập mã lớp từ giáo viên, hoặc tạo lớp mới nếu bạn là người phụ trách.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setMainTab("join")}
                  className="cursor-pointer rounded-2xl bg-sky-700 px-5 py-2.5 text-xs font-black text-white transition-colors hover:bg-sky-800"
                >
                  Tham gia bằng mã
                </button>
                <button
                  type="button"
                  onClick={openCreateClass}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-2xl border border-[#1e3a70] bg-[#132247] px-5 py-2.5 text-xs font-black text-slate-200 transition-colors hover:border-sky-500/40${canCreateClass ? "" : " vip-outline"}`}
                >
                  {!canCreateClass && <Lock className="h-3.5 w-3.5" aria-hidden="true" />}
                  Tạo lớp học
                  {!canCreateClass && <span className="vip-chip rounded-md px-1.5 py-0.5 text-[10px] font-black leading-none">VIP</span>}
                </button>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:divide-white/10 dark:border-[#1e3466] dark:bg-[#0f1b38]">
              {myClasses.map((cls) => {
                const record = cls.members.find(
                  (m) => m.id === currentUser?.id || m.email === currentUser?.email
                );
                const teacher =
                  record?.role === "owner" || record?.role === "admin" || record?.role === "staff";
                const studentCount = cls.members.filter((m) => m.status === "approved" && m.role === "student").length;
                const pendingCount = teacher ? cls.members.filter((m) => m.status === "pending").length : 0;
                const openAsg = cls.assignments.find((asg) =>
                  teacher ? (asg.progress || []).some((p) => !p.completed) : !asg.completed
                );
                const asg = openAsg || cls.assignments[0];
                const progressRows = asg?.progress || [];
                const avgPercent = progressRows.length
                  ? Math.round(
                      progressRows.reduce(
                        (sum, p) => sum + (p.totalCards > 0 ? (p.reviewedCards / p.totalCards) * 100 : 0),
                        0
                      ) / progressRows.length
                    )
                  : 0;
                const percent = asg
                  ? teacher
                    ? avgPercent
                    : asg.totalCards
                      ? Math.round(((asg.reviewedCards || 0) / asg.totalCards) * 100)
                      : 0
                  : 0;
                const due = asg ? dueModeLabel(asg, teacher) : "";
                const overdue = /quá hạn/i.test(due);

                return (
                  <div
                    key={cls.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedClassId(cls.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedClassId(cls.id);
                      }
                    }}
                    aria-label={`${teacher ? "Quản lý" : "Vào"} lớp ${cls.name}`}
                    className="flex cursor-pointer flex-wrap items-center gap-x-6 gap-y-3 px-5 py-4 transition-colors hover:bg-slate-50 focus-visible:bg-slate-50 dark:hover:bg-white/5"
                  >
                    <div className="min-w-0 flex-1 basis-60">
                      <div className="flex items-center gap-2">
                        <h3 className="truncate text-[15px] font-black leading-snug text-white">{cls.name}</h3>
                        {pendingCount > 0 && (
                          <span className="badge-on-solid shrink-0 rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-black text-white">
                            {pendingCount} chờ duyệt
                          </span>
                        )}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                        {!teacher && <span className="font-bold text-emerald-700 dark:text-emerald-400">Học viên</span>}
                        <span className="inline-flex items-center gap-1">
                          <Users className="h-3.5 w-3.5" aria-hidden />
                          {studentCount} học viên
                        </span>
                        <span>{visibilityLabel(cls.visibility)}</span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            copyToClipboard(cls.code);
                          }}
                          title="Sao chép mã lớp"
                          aria-label={`Sao chép mã lớp ${cls.code}`}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-md px-1 py-0.5 font-mono font-bold tracking-wide text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-sky-700 dark:text-slate-300 dark:hover:bg-white/10"
                        >
                          {cls.code}
                          {copiedCode === cls.code ? <CheckCircle2 className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                        </button>
                      </div>
                    </div>

                    <div className="w-full min-w-0 sm:w-64">
                      {asg ? (
                        <>
                          <div className="flex items-baseline justify-between gap-3 text-xs font-semibold">
                            <span className="truncate text-slate-700 dark:text-slate-200">{asg.title}</span>
                            <span className="shrink-0 font-bold tabular-nums text-slate-700 dark:text-slate-200">{percent}%</span>
                          </div>
                          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10" aria-hidden="true">
                            <span className="block h-full rounded-full bg-sky-600" style={{ width: `${percent}%` }} />
                          </div>
                          {due && (
                            <p className={`mt-1 text-[11px] font-semibold ${overdue ? "text-rose-600 dark:text-rose-400" : "text-slate-500 dark:text-slate-400"}`}>{due}</p>
                          )}
                        </>
                      ) : (
                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Chưa giao bài tập</p>
                      )}
                    </div>

                    <ChevronRight className="hidden h-5 w-5 shrink-0 text-slate-400 sm:block" aria-hidden />
                  </div>
                );
              })}
            </div>
          )}

          {pendingClasses.length > 0 && (
            <div className="space-y-2 border-t border-[#1e3466] pt-3">
              <h3 className="flex items-center gap-2 text-xs font-black text-white">
                <Clock className="h-4 w-4 text-amber-600" />
                Đang chờ duyệt ({pendingClasses.length})
              </h3>
              {pendingClasses.map((cls) => (
                <div
                  key={cls.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-[#1e3466] bg-[#132247]/50 px-3 py-2"
                >
                  <span className="text-xs font-bold text-white">{cls.name}</span>
                  <span className="rounded-full border border-amber-200 bg-amber-100 px-2.5 py-1 text-[10px] font-black text-amber-800">
                    Chờ chủ lớp duyệt
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {mainTab === "join" && (
        <div className="space-y-4">
          <div className="card-duo space-y-4 border-[#1e3466] bg-[#0f1b38] p-6">
            <form
              onSubmit={handleJoinRequest}
              className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center"
            >
              <div className="relative flex-1">
                <KeyRound className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  placeholder="Nhập mã kích hoạt lớp"
                  value={joinCodeInput}
                  onChange={(e) => setJoinCodeInput(e.target.value)}
                  aria-label="Mã lớp"
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full rounded-2xl border border-[#1e3a70] bg-[#132247] py-3 pl-11 pr-4 font-mono text-sm font-bold uppercase text-white transition-colors placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-sky-600 px-6 py-3 text-xs font-black text-white transition-colors hover:bg-sky-500"
              >
                <UserPlus className="h-4 w-4" />
                <span>Gửi</span>
              </button>
              <button
                type="button"
                onClick={openCreateClass}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-2xl border border-[#1e3a70] bg-[#132247] px-5 py-3 text-xs font-black text-slate-200 transition-colors hover:border-sky-500/40${canCreateClass ? "" : " vip-outline"}`}
              >
                {!canCreateClass && <Lock className="h-3.5 w-3.5" aria-hidden="true" />}
                Tạo lớp học
                {!canCreateClass && <span className="vip-chip rounded-md px-1.5 py-0.5 text-[10px] font-black leading-none">VIP</span>}
              </button>
            </form>
            {msg && (
              <div
                className={`flex items-center gap-2 rounded-xl p-3 text-xs font-bold ${
                  msg.type === "error"
                    ? "border border-rose-200 bg-rose-100 text-rose-800"
                    : "border border-emerald-200 bg-emerald-100 text-emerald-800"
                }`}
              >
                {msg.type === "error" ? (
                  <XCircle className="h-4 w-4 shrink-0" />
                ) : (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                )}
                <span>{msg.text}</span>
              </div>
            )}
          </div>

          <>
            {discoverLoading ? (
              <p className="py-6 text-center text-sm text-slate-700">Đang tải danh sách lớp…</p>
            ) : discoverClasses.length === 0 ? (
              <p className="text-xs font-bold text-slate-700">
                Chưa có lớp công khai nào. Nhập mã lớp ở trên để tham gia lớp của giáo viên.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {discoverClasses.map((cls) => {
                  const isPublic = cls.visibility === "public";
                  return (
                    <article
                      key={cls.id}
                      className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-[#1e3466] dark:bg-[#0f1b38]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-black ${
                            isPublic ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300" : "bg-sky-100 text-sky-800 dark:bg-sky-500/15 dark:text-sky-300"
                          }`}
                        >
                          {isPublic ? <Globe className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
                          <span>{isPublic ? "Công khai" : "Riêng tư"}</span>
                        </span>
                        <span className="flex items-center gap-1 text-[11px] font-bold text-slate-700 dark:text-slate-300">
                          <Users className="h-3.5 w-3.5" /> {cls.memberCount} thành viên
                        </span>
                      </div>
                      <div>
                        <h3 className="text-sm font-black text-slate-900 dark:text-white">{cls.name}</h3>
                        <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                          {cls.description || "Lớp học chưa có mô tả."}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
                          <UserPlus className="h-4 w-4" /> {cls.ownerName}
                        </span>
                        {cls.myStatus === "approved" ? (
                          <button
                            type="button"
                            onClick={() => setSelectedClassId(cls.id)}
                            className="flex cursor-pointer items-center gap-1.5 rounded-xl bg-sky-600 px-3.5 py-2 text-[11px] font-black text-white transition-colors hover:bg-sky-500"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>Vào lớp</span>
                          </button>
                        ) : cls.myStatus === "pending" ? (
                          <span className="rounded-xl border border-amber-200 bg-amber-100 px-3 py-2 text-[11px] font-black text-amber-800">
                            Đang chờ duyệt
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleJoinDiscoveredClass(cls)}
                            className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3.5 py-2 text-[11px] font-black text-sky-700 transition-colors hover:border-sky-400 dark:border-[#1e3a70] dark:bg-[#132247] dark:text-slate-200 dark:hover:border-sky-500/40"
                          >
                            {isPublic ? <UserPlus className="h-3.5 w-3.5" /> : <KeyRound className="h-3.5 w-3.5" />}
                            {isPublic ? "Tham gia" : "Xin tham gia"}
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        </div>
      )}

      {showVipLock && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-4"
          onClick={(event) => { if (event.target === event.currentTarget) setShowVipLock(false); }}
          onKeyDown={(event) => { if (event.key === "Escape") setShowVipLock(false); }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="vip-lock-title"
            className="vip-ring w-full max-w-sm rounded-t-2xl border-2 p-6 text-center sm:rounded-2xl dark:[--vip-surface:#0f1b38]"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 dark:bg-white/5">
              <Lock className="h-6 w-6 text-slate-700 dark:text-slate-200" aria-hidden="true" />
            </div>
            <h3 id="vip-lock-title" className="mt-3 text-lg font-black text-slate-900 dark:text-white">
              Tạo lớp là tính năng <span className="vip-name">VIP</span>
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Tài khoản VIP mới tạo được lớp và giao bài cho học viên. Bạn vẫn tham gia lớp bằng mã mời như bình thường.
            </p>
            <button
              type="button"
              autoFocus
              onClick={() => setShowVipLock(false)}
              className="mt-5 w-full cursor-pointer rounded-xl bg-sky-700 py-2.5 text-sm font-black text-white transition-colors hover:bg-sky-800"
            >
              Đã hiểu
            </button>
          </div>
        </div>
      )}

      {showCreateModal && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-4"
          onClick={(event) => { if (event.target === event.currentTarget) setShowCreateModal(false); }}
          onKeyDown={(event) => { if (event.key === "Escape") setShowCreateModal(false); }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-class-title"
            className="w-full max-w-md rounded-t-2xl bg-white p-5 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.45)] sm:rounded-2xl dark:bg-[#0f1b38]"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 id="create-class-title" className="text-lg font-black text-slate-900 dark:text-white">Tạo lớp</h3>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-white/5 dark:hover:text-white"
                aria-label="Đóng"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {msg?.type === "error" && <p className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700 dark:bg-rose-500/10 dark:text-rose-300">{msg.text}</p>}

            <form onSubmit={handleCreateClass} className="mt-4 space-y-4">
              <div>
                <label htmlFor="newClassName" className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">Tên lớp</label>
                <input
                  id="newClassName"
                  type="text"
                  required
                  autoFocus
                  minLength={2}
                  maxLength={80}
                  placeholder="Ví dụ: Tiếng Hàn Sơ cấp 1 · Tối T3-T5"
                  value={newClassName}
                  onChange={(e) => setNewClassName(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900 outline-none placeholder:text-slate-400 focus:border-sky-600 focus:ring-2 focus:ring-sky-600/15 dark:border-white/10 dark:bg-[#132247] dark:text-white"
                />
              </div>

              <fieldset>
                <legend className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">Ai được vào lớp</legend>
                <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1 dark:bg-white/5">
                  {CLASS_VISIBILITY_OPTIONS.map((option) => {
                    const selected = newClassVisibility === option.value;
                    const Icon = option.value === "public" ? Globe : option.value === "private" ? Lock : EyeOff;
                    return (
                      <button
                        type="button"
                        key={option.value}
                        aria-pressed={selected}
                        onClick={() => setNewClassVisibility(option.value)}
                        className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-bold transition-colors ${
                          selected
                            ? "bg-white text-slate-900 shadow-[0_1px_3px_rgba(15,23,42,0.12)] dark:bg-[#132247] dark:text-white"
                            : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden />
                        {option.label}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {CLASS_VISIBILITY_OPTIONS.find((option) => option.value === newClassVisibility)?.description}
                </p>
              </fieldset>

              <div>
                <label htmlFor="newClassDesc" className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Mô tả <span className="font-semibold text-slate-400">(không bắt buộc)</span>
                </label>
                <textarea
                  id="newClassDesc"
                  rows={2}
                  maxLength={500}
                  placeholder="Mục tiêu, lịch học…"
                  value={newClassDesc}
                  onChange={(e) => setNewClassDesc(e.target.value)}
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900 outline-none placeholder:text-slate-400 focus:border-sky-600 focus:ring-2 focus:ring-sky-600/15 dark:border-white/10 dark:bg-[#132247] dark:text-white"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="cursor-pointer rounded-xl px-4 py-2 text-xs font-bold text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
                >
                  Huỷ
                </button>
                <button
                  type="submit"
                  disabled={creating || newClassName.trim().length < 2}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-sky-700 px-4 py-2 text-xs font-black text-white transition-colors hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {creating && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  {creating ? "Đang tạo…" : "Tạo lớp"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
