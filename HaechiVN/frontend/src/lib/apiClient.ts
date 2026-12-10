import { AnkiDeck } from "./ankiParser";
import type { SharedDeckRecord } from "../data/curatedDecks";
import { enqueueCardState, flushCardStates } from "./pendingCardStates";

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  bio?: string | null;
  profile_public?: number | boolean;
  streak: number;
  longest_streak?: number;
  xp: number;
  gems: number;
  level: number;
  active_badge?: string | null;
  active_frame?: string | null;
  active_background?: string | null;
  last_checkin_date?: string;
  role?: "student" | "teacher" | "admin";
  is_vip?: number | boolean;
  translation_language?: "vi" | "en" | "ja";
  last_lesson_id?: string | null;
  last_lesson_title?: string | null;
  created_at?: string;
}

export interface VocabularyLeaderboardEntry {
  id: string;
  name: string;
  avatar_url?: string | null;
  level: number;
  vocab_total: number;
  vocab_today: number;
}

export interface RegistrationResult {
  user?: UserProfile;
  verificationRequired: boolean;
  message?: string;
}

export interface StudyProfileSummary {
  summary: { session_count: number; cards_reviewed: number; correct_count: number; srs_cards_reviewed: number; srs_correct_count: number; duration_seconds: number; cards_learned?: number };
  days: Array<{ day: string; minutes: number; cards: number }>;
  sessions: Array<{ module: string; cards_reviewed: number; correct_count: number; duration_seconds: number | null; created_at: string }>;
  /** Thẻ SRS đã chấm / nhớ được theo ngày giờ VN (70 ngày gần nhất). */
  srsDays?: Array<{ day: string; reviewed: number; correct: number }>;
}

export interface DailyMissionsSummary {
  date: string;
  completedCount: number;
  gemsEarned: number;
  user: { gems: number };
  missions: Array<{
    id: "shadowing" | "vocabulary" | "dictation";
    title: string;
    description: string;
    href: string;
    completed: boolean;
    sessions: number;
    gemsAwarded: number;
    gemReward: number;
    learnersToday: number;
  }>;
}

const LOCAL_STORAGE_TOKEN_KEY = "haechivn_auth_token";
const LOCAL_STORAGE_USER_KEY = "haechivn_user_profile";
const LOCAL_STORAGE_DECKS_KEY = "haechivn_decks";
const DECK_DB_NAME = "haechivn-storage";
const DECK_STORE_NAME = "app-data";
let deckDbPromise: Promise<IDBDatabase> | null = null;
let deckSaveQueue: Promise<void> = Promise.resolve();
let cardStateFlush: Promise<boolean> = Promise.resolve(true);

function postCardState(body: unknown): Promise<Response> {
  return fetch("/api/card-states", {
    method: "POST", credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

function localAuthFallbackAllowed(): boolean {
  if (typeof window === "undefined") return false;
  return window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" || window.location.hostname === "[::1]";
}

function openDeckDatabase(): Promise<IDBDatabase> {
  if (typeof indexedDB === "undefined") return Promise.reject(new Error("IndexedDB is unavailable"));
  deckDbPromise ??= new Promise((resolve, reject) => {
    const request = indexedDB.open(DECK_DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(DECK_STORE_NAME);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Could not open local deck database"));
  });
  return deckDbPromise;
}

export type AppNotification = {
  id: string;
  kind: string;
  title: string;
  body: string | null;
  link: string | null;
  readAt: string | null;
  createdAt: string;
  resolved?: "approved" | "closed" | "claimed";
};

export type NotificationSettings = { emailNotifications: boolean; pushEnabled: boolean };

type NotificationPayload = { notifications: AppNotification[]; unread: number; settings?: NotificationSettings };

export class ApiClient {
  public static setSession(user: UserProfile) {
    if (typeof window === "undefined") return;
    // New sessions are stored in the server's HttpOnly cookie.
    localStorage.removeItem(LOCAL_STORAGE_TOKEN_KEY);
    localStorage.removeItem("haechivn_referral_code");
    localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(user));
  }

  public static getCurrentUser(): UserProfile | null {
    if (typeof window === "undefined") return null;
    const data = localStorage.getItem(LOCAL_STORAGE_USER_KEY);
    if (!data) return null;
    try {
      return JSON.parse(data);
    } catch (e) {
      return null;
    }
  }

  public static async fetchMe(): Promise<UserProfile | null> {
    const localUser = this.getCurrentUser();
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 5_000) : null;

    try {
      const res = await fetch("/api/auth/me", {
        credentials: "same-origin",
        signal: controller?.signal,
      });
      if (timer) clearTimeout(timer);
      if (res.status === 401) {
        localStorage.removeItem(LOCAL_STORAGE_USER_KEY);
        return null;
      }
      if (!res.ok) return localUser ? { ...localUser, role: "student" } : null;
      const data = await res.json();
      if (data.user) {
        localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(data.user));
        void this.flushPendingCardStates();
        return data.user;
      }
    } catch (e) {
      // Keep offline learning usable, but never trust a cached role for access control.
    } finally {
      if (timer) clearTimeout(timer);
    }
    return localUser ? { ...localUser, role: "student" } : null;
  }

  public static async login(email: string, password: string): Promise<UserProfile> {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (res.status === 404) {
        if (!localAuthFallbackAllowed()) throw new Error("Dịch vụ đăng nhập không khả dụng.");
        throw new TypeError("Local auth endpoint fetch unavailable");
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Đăng nhập thất bại");
      }
      this.setSession(data.user);
      return data.user;
    } catch (err: any) {
      if (err.message && !err.message.includes("fetch")) throw err;
      if (!localAuthFallbackAllowed()) throw new Error("Không thể kết nối dịch vụ đăng nhập. Vui lòng thử lại.");
      // Local-only fallback. Never create a client-side session on production.
      const localUser: UserProfile = {
        id: "local_" + Date.now(),
        email,
        name: email.split("@")[0],
        streak: 1,
        longest_streak: 1,
        xp: 150,
        gems: 2,
        level: 1,
        role: "student",
      };
      this.setSession(localUser);
      if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("haechivn:user-updated", { detail: localUser }));
      return localUser;
    }
  }

  /** Email này đã có tài khoản chưa, và có mật khẩu không (tài khoản Google thì không có). */
  public static async checkEmail(email: string): Promise<{ exists: boolean; hasPassword: boolean }> {
    const res = await fetch("/api/auth/check-email", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Không kiểm tra được email. Vui lòng thử lại.");
    return { exists: !!data.exists, hasPassword: !!data.hasPassword };
  }

  public static async register(email: string, name: string, password: string, translationLanguage: "vi" | "en" | "ja" = "vi", acceptPolicies = false): Promise<RegistrationResult> {
    const referralCode = typeof window !== "undefined" ? localStorage.getItem("haechivn_referral_code") || new URLSearchParams(window.location.search).get("ref") || undefined : undefined;
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name, password, referralCode, translationLanguage, acceptPolicies }),
      });
      if (res.status === 404) {
        if (!localAuthFallbackAllowed()) throw new Error("Dịch vụ đăng ký không khả dụng.");
        throw new TypeError("Local auth endpoint fetch unavailable");
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Đăng ký thất bại");
      }
      if (data.user) this.setSession(data.user);
      return { user: data.user, verificationRequired: data.verificationRequired === true, message: data.message };
    } catch (err: any) {
      if (err.message && !err.message.includes("fetch")) throw err;
      if (!localAuthFallbackAllowed()) throw new Error("Không thể kết nối dịch vụ đăng ký. Vui lòng thử lại.");
      const localUser: UserProfile = {
        id: "local_" + Date.now(),
        email,
        name: name || email.split("@")[0],
        streak: 1,
        longest_streak: 1,
        xp: 100,
        gems: 2,
        level: 1,
        role: "student",
        translation_language: translationLanguage,
      };
      this.setSession(localUser);
      if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("haechivn:user-updated", { detail: localUser }));
      return { user: localUser, verificationRequired: false };
    }
  }

  public static loginGuest(): UserProfile {
    const guestUser: UserProfile = {
      id: "guest_" + Math.random().toString(36).substring(2, 9),
      email: "guest@haechivn.local",
      name: "Học viên Haechi",
      streak: 1,
      longest_streak: 1,
      xp: 120,
      gems: 2,
      level: 1,
      role: "student",
    };
    this.setSession(guestUser);
    if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("haechivn:user-updated", { detail: guestUser }));
    return guestUser;
  }

  public static loginWithGoogle(translationLanguage: "vi" | "en" | "ja" = "vi") {
    window.location.href = `/api/auth/google?translationLanguage=${translationLanguage}`;
  }

  public static async logout(): Promise<void> {
    localStorage.removeItem(LOCAL_STORAGE_TOKEN_KEY);
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "same-origin",
      });
    } catch {
      // The local session is still cleared below if the service is unreachable.
    }
    localStorage.removeItem(LOCAL_STORAGE_TOKEN_KEY);
    localStorage.removeItem(LOCAL_STORAGE_USER_KEY);
  }

  public static async deleteAccount(email: string): Promise<void> {
    const res = await fetch("/api/profile", {
      method: "DELETE",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Không thể xoá tài khoản. Vui lòng thử lại.");
    localStorage.removeItem(LOCAL_STORAGE_TOKEN_KEY);
    localStorage.removeItem(LOCAL_STORAGE_USER_KEY);
  }

  public static async checkin(auto = false): Promise<{ alreadyCheckedIn: boolean; message: string; user?: UserProfile }> {
    const res = await fetch(`/api/checkin${auto ? "?auto=1" : ""}`, {
      method: "POST",
      credentials: "same-origin",
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Không thể điểm danh. Vui lòng thử lại.");
    if (data.user) {
      const updated = { ...this.getCurrentUser(), ...data.user } as UserProfile;
      localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(updated));
      if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("haechivn:user-updated", { detail: updated }));
    }
    return data;
  }

  public static async getLeaderboard(
    period: "day" | "week" | "month" | "all",
    sort: "xp" | "streak" | "vocab" | "sentences" | "cards" = "xp",
  ): Promise<{ users: UserProfile[]; vocabulary: VocabularyLeaderboardEntry[]; me: ((UserProfile & VocabularyLeaderboardEntry) & { rank: number }) | null }> {
    try {
      const res = await fetch(`/api/leaderboard?period=${period}&sort=${sort}`);
      if (res.ok) {
        const data = await res.json();
        // me: hạng của người xem khi nằm ngoài top 50 (null nếu trong top hoặc chưa có điểm).
        return { users: data.leaderboard || [], vocabulary: data.vocabulary || [], me: data.me || null };
      }
    } catch (e) {}
    // Trả mảng rỗng – không dùng dữ liệu giả
    return { users: [], vocabulary: [], me: null };
  }

  public static async getHeatmapData(): Promise<{ checkin_date: string; time_spent_minutes: number; xp_earned: number; checked_in: number }[]> {
    try {
      const res = await fetch("/api/heatmap", {
        credentials: "same-origin",
      });
      if (!res.ok) return [];
      const data = await res.json();
      return data.checkins || [];
    } catch {
      return [];
    }
  }

  public static async getCardStates(): Promise<Record<string, { interval: number; easeFactor: number; reps: number; lapses: number; state: "new" | "learning" | "review" | "relearning"; dueDate: string; dueAt?: string; stability: number; stabilityFast?: number; difficulty: number; learningSteps?: number; fsrsModel?: "fsrs-6" | "fsrs-7"; lastReview: string | null; updatedAt?: string }>> {
    const res = await fetch("/api/card-states", { credentials: "same-origin" });
    if (!res.ok) throw new Error("Không tải được tiến độ ôn tập.");
    const data = await res.json();
    return Object.fromEntries((data.cardStates || []).map((item: any) => [
      `${item.deck_id}_${Math.abs(item.card_id)}${item.card_id < 0 ? "_typing" : ""}`,
      { interval: item.interval, easeFactor: item.ease_factor, reps: item.reps, lapses: item.lapses, state: item.state, dueDate: item.due_date, dueAt: item.due_at || undefined, stability: item.stability || 0, stabilityFast: item.stability_fast ?? undefined, difficulty: item.difficulty || 5, learningSteps: item.learning_steps ?? 0, fsrsModel: item.fsrs_model === "fsrs-7" ? "fsrs-7" : undefined, lastReview: item.last_review || null, updatedAt: item.updated_at ? `${item.updated_at.replace(" ", "T")}Z` : undefined },
    ]));
  }

  public static async saveLastLesson(id: string, title: string): Promise<void> {
    const res = await fetch("/api/preferences", { method: "PATCH", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lastLesson: { id, title } }) });
    if (!res.ok) throw new Error("Không lưu được bài học gần nhất.");
    // Cập nhật user đang nhớ, để mở lại /flashcards không nạp lại giá trị cũ từ phiên.
    const user = this.getCurrentUser();
    if (user) {
      const updated = { ...user, last_lesson_id: id, last_lesson_title: title };
      this.setSession(updated);
      window.dispatchEvent(new CustomEvent("haechivn:user-updated", { detail: updated }));
    }
  }

  /** Biểu đồ vốn từ (không gồm thẻ câu) và vốn câu = số câu mẫu đã chín. */
  public static async getVocabGrowthData(): Promise<{ days: { day: string; young: number; mature: number }[]; sentences: number }> {
    const res = await fetch("/api/card-states?growth=1", { credentials: "same-origin" });
    if (!res.ok) throw new Error("Không tải được biểu đồ từ vựng.");
    const data = await res.json();
    return { days: data.days || [], sentences: Number(data.sentences) || 0 };
  }

  /** Số thẻ ôn đến hạn mỗi ngày trong 7 ngày tới (hôm nay gồm cả thẻ quá hạn). */
  public static async getReviewForecast(): Promise<{ date: string; count: number }[]> {
    const res = await fetch("/api/card-states?forecast=7", { credentials: "same-origin" });
    if (!res.ok) throw new Error("Không tải được dự báo ôn tập.");
    const data = await res.json();
    return Array.isArray(data.days) ? data.days : [];
  }

  public static async saveCardState(deckId: string, cardId: number, state: { interval: number; easeFactor: number; reps: number; lapses: number; state: string; dueDate: string; dueAt?: string; stability: number; stabilityFast?: number; difficulty: number; learningSteps?: number; fsrsModel?: "fsrs-6" | "fsrs-7"; lastReview: string | null; lastReviewLog?: any }): Promise<void> {
    const body = {
        deckId,
        cardId,
        interval: state.interval,
        easeFactor: state.easeFactor,
        reps: state.reps,
        lapses: state.lapses,
        state: state.state,
        dueDate: state.dueDate,
        dueAt: state.dueAt,
        stability: state.stability,
        stabilityFast: state.stabilityFast,
        difficulty: state.difficulty,
        learningSteps: state.learningSteps ?? 0,
        fsrsModel: state.fsrsModel,
        lastReview: state.lastReview,
        lastReviewLog: state.lastReviewLog,
      };
    const userId = this.getCurrentUser()?.id;
    // Gửi thẳng như trước 08/12; chỉ khi mạng/server/phiên lỗi mới giữ lượt trên máy để gửi lại sau.
    let status = 0;
    try { status = (await postCardState(body)).status; } catch { /* mất mạng: status 0 */ }
    if (status >= 200 && status < 300) {
      if (userId) void this.flushPendingCardStates();
      return;
    }
    const retryable = status === 0 || status === 401 || status === 408 || status === 429 || status >= 500;
    if (userId && retryable) {
      // replay: server bỏ lượt gửi lại nếu đã có bản mới hơn. localStorage đầy thì đành bỏ.
      try { enqueueCardState(localStorage, userId, { ...body, replay: true }); } catch { /* bộ nhớ đầy */ }
      throw new Error("Chưa lưu được tiến độ, sẽ tự lưu lại khi server chạy lại.");
    }
    throw new Error("Không lưu được tiến độ ôn tập.");
  }

  public static flushPendingCardStates(): Promise<boolean> {
    cardStateFlush = cardStateFlush.catch(() => false).then(() => {
      const userId = this.getCurrentUser()?.id;
      return userId ? flushCardStates(localStorage, userId, async (body) => (await postCardState(body)).status) : true;
    });
    return cardStateFlush;
  }

  public static async getFsrsSettings(userId?: string): Promise<{
    userId: string;
    weights: number[] | null;
    desiredRetention: number;
    maximumInterval: number;
    enableShortTerm: boolean;
    optimizedAt: string | null;
    logCountAtOptimize: number;
  }> {
    const query = userId ? `?userId=${encodeURIComponent(userId)}` : "";
    const res = await fetch(`/api/fsrs/settings${query}`, { credentials: "same-origin" });
    if (!res.ok) throw new Error("Không tải được cài đặt FSRS.");
    const data = await res.json();
    return data.settings;
  }

  public static async saveFsrsSettings(settings: { userId?: string; weights?: number[]; desiredRetention?: number; maximumInterval?: number; enableShortTerm?: boolean }): Promise<void> {
    const res = await fetch("/api/fsrs/settings", {
      method: "POST", credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    if (!res.ok) throw new Error("Không lưu được cài đặt FSRS.");
  }

  public static async getFsrsOptimizeStatus(userId?: string): Promise<{
    userId: string;
    totalLogs: number;
    minimumRequiredLogs: number;
    isEligible: boolean;
    hasOptimized: boolean;
    optimizedAt: string | null;
    logCountAtOptimize: number;
    weights: number[] | null;
    desiredRetention: number;
  }> {
    const query = userId ? `?userId=${encodeURIComponent(userId)}` : "";
    const res = await fetch(`/api/fsrs/optimize${query}`, { credentials: "same-origin" });
    if (!res.ok) throw new Error("Không tải được trạng thái tối ưu FSRS.");
    return await res.json();
  }

  public static async saveOptimizedFsrsWeights(payload: { userId?: string; weights: number[] }): Promise<{ success: boolean; message: string }> {
    const res = await fetch("/api/fsrs/optimize", {
      method: "POST", credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Không lưu được vector trọng số tối ưu.");
    return await res.json();
  }

  public static async getClasses(): Promise<any[]> {
    const res = await fetch("/api/classes", { credentials: "same-origin" });
    if (!res.ok) throw new Error("Không tải được lớp học.");
    const data = await res.json();
    return data.classes || [];
  }
  public static async getDiscoverClasses(): Promise<any[]> {
    const res = await fetch("/api/classes?discover=1", { credentials: "same-origin" });
    if (!res.ok) throw new Error("Không tải được danh sách lớp học.");
    const data = await res.json();
    return data.classes || [];
  }

  public static async joinClass(payload: Record<string, unknown>): Promise<{ classes: any[]; status: "approved" | "pending" }> {
    const res = await fetch("/api/classes", {
      method: "POST", credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, action: "join" }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Không thể tham gia lớp học.");
    return { classes: data.classes || [], status: data.status === "approved" ? "approved" : "pending" };
  }


  /** Nhận huy hiệu thành tích đã mở khoá (dùng cho nút trong Thông báo). */
  public static async claimAchievement(id: string): Promise<{ gemsAwarded: number; gems: number }> {
    const response = await fetch("/api/achievements", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(typeof data?.error === "string" ? data.error : "Không nhận được huy hiệu.");
    return { gemsAwarded: Number(data?.gemsAwarded) || 0, gems: Number(data?.user?.gems) || 0 };
  }

  public static async getNotifications(): Promise<NotificationPayload> {
    const res = await fetch("/api/notifications", { credentials: "same-origin", cache: "no-store" });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Không tải được thông báo.");
    return { notifications: data.notifications || [], unread: data.unread || 0, settings: data.settings };
  }

  public static async markNotificationsRead(payload: { id?: string; all?: boolean } = {}): Promise<NotificationPayload> {
    const res = await fetch("/api/notifications", {
      method: "POST", credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Không cập nhật được thông báo.");
    return { notifications: data.notifications || [], unread: data.unread || 0, settings: data.settings };
  }

  public static async updateNotificationSettings(payload: { emailNotifications: boolean }): Promise<NotificationSettings> {
    const res = await fetch("/api/notifications", {
      method: "PATCH", credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Không lưu được tuỳ chọn thông báo.");
    return data.settings;
  }

  public static async classAction(payload: Record<string, unknown>): Promise<any[]> {
    const res = await fetch("/api/classes", {
      method: "POST", credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Không thể cập nhật lớp học.");
    return data.classes || [];
  }

  public static async getClassAssignment(classId: string, assignmentId: string): Promise<{
    id: string; classId: string; title: string; deckName: string; dueDate: string; totalCards: number;
    assignedUserIds?: string[] | null;
    reviewedCards: number; correctCards: number; lastStudiedAt: string | null; completed: boolean;
    deckCards: { id: number; korean: string; meaning: string; example?: string; pronunciation?: string; mediaHtml?: string }[];
  }> {
    const res = await fetch("/api/classes", {
      method: "POST", credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "get_assignment", classId, assignmentId }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.assignment) throw new Error(data.error || "Không tải được bộ thẻ của bài tập.");
    return data.assignment;
  }

  public static async getClassLeaderboard(classId: string, period: "today" | "week" | "all"): Promise<{
    period: string;
    totalAssignments: number;
    students: { userId: string; name: string; newCards: number; reviewCards: number; completed: number; memory: number | null; answered: number }[];
  }> {
    const res = await fetch("/api/classes", {
      method: "POST", credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "leaderboard", classId, period }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !Array.isArray(data.students)) throw new Error(data.error || "Không tải được bảng xếp hạng.");
    return data;
  }

  /** Phân loại từ của một học viên theo id bài tập: đến hạn, đang học, đã thuộc, chưa học (chỉ giáo viên). */
  /** Duyệt yêu cầu tham gia lớp (dùng cho nút Duyệt trong thông báo). */
  public static async approveClassMember(classId: string, memberId: string): Promise<void> {
    await this.classRequest({ action: "approve", classId, memberId }, "Không duyệt được học viên.");
  }

  /** Từ chối yêu cầu tham gia lớp; chỉ xoá khi yêu cầu còn chờ duyệt. */
  public static async rejectClassMember(classId: string, memberId: string): Promise<void> {
    await this.classRequest({ action: "reject", classId, memberId }, "Không từ chối được yêu cầu.");
  }

  public static async getClassStudentProgress(classId: string, memberId: string): Promise<Record<string, { learning: number; due: number; known: number; unseen: number }>> {
    const data = await this.classRequest({ action: "student_progress", classId, memberId }, "Không tải được tiến độ học viên.");
    return data.assignments || {};
  }

  /** Lịch sử ôn 7 ngày và các từ hay quên của một học viên trong một bài (chỉ giáo viên). */
  public static async getClassStudentDetail(classId: string, memberId: string, assignmentId: string): Promise<{
    days: { day: string; total: number; again: number; hard: number; good: number; easy: number }[];
    forgotten: { id: number; korean: string; meaning: string; again: number }[];
  }> {
    const data = await this.classRequest({ action: "student_detail", classId, memberId, assignmentId }, "Không tải được lịch sử ôn.");
    return { days: data.days || [], forgotten: data.forgotten || [] };
  }

  private static async classRequest(body: Record<string, unknown>, fallbackError: string) {
    const res = await fetch("/api/classes", {
      method: "POST", credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || fallbackError);
    return data;
  }

  public static async getClassAssignmentToday(classId: string, assignmentId: string): Promise<{
    date: string;
    subdecks: { name: string; total: number }[];
    students: { userId: string; newCards: number; reviewCards: number; due: number; subdecks: Record<string, { newCards: number; reviewCards: number; due: number }> }[];
  }> {
    const res = await fetch("/api/classes", {
      method: "POST", credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "assignment_today", classId, assignmentId }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !Array.isArray(data.students)) throw new Error(data.error || "Không tải được tiến độ hôm nay.");
    return data;
  }

  public static async recordClassAssignmentReview(classId: string, assignmentId: string, cardId: number, correct: boolean): Promise<{ reviewedCards: number; totalCards: number; correctCards: number; lastStudiedAt: string | null; completed: boolean }> {
    const res = await fetch("/api/classes", {
      method: "POST", credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "review_card", classId, assignmentId, cardId, correct }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.progress) throw new Error(data.error || "Không lưu được tiến độ bài tập.");
    return data.progress;
  }

  public static async uploadClassAssignmentMedia(classId: string, assignmentId: string, assetId: string, blob: Blob, contentType: string): Promise<void> {
    const params = new URLSearchParams({ classId, assignmentId, assetId });
    const res = await fetch(`/api/classes?${params.toString()}`, {
      method: "PUT", credentials: "same-origin",
      headers: { "Content-Type": contentType },
      body: blob,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Không tải được media lên Cloudflare.");
  }

  public static async recordStudySession(moduleName: string, cardsReviewed: number, correctCount: number, xpEarned: number, durationSeconds: number) {
    try {
      const res = await fetch("/api/study-session", {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          module: moduleName,
          cardsReviewed,
          correctCount,
          xpEarned,
          durationSeconds,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.user) {
        const updated = { ...this.getCurrentUser(), ...data.user } as UserProfile;
        localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(updated));
        window.dispatchEvent(new CustomEvent("haechivn:user-updated", { detail: updated }));
        if (data.dailyMission) window.dispatchEvent(new CustomEvent("haechivn:daily-mission-updated", { detail: data.dailyMission }));
      }
    } catch {
      // Studying remains available offline; the server stays authoritative for XP.
    }
  }

  public static async getStudyProfileSummary(): Promise<StudyProfileSummary | null> {
    try {
      const res = await fetch("/api/study-session", { credentials: "same-origin", cache: "no-store" });
      if (!res.ok) return null;
      return await res.json() as StudyProfileSummary;
    } catch {
      return null;
    }
  }

  public static async getDailyMissions(): Promise<DailyMissionsSummary | null> {
    try {
      const res = await fetch("/api/daily-missions", {
        credentials: "same-origin",
        cache: "no-store",
      });
      if (!res.ok) return null;
      return await res.json() as DailyMissionsSummary;
    } catch {
      return null;
    }
  }

  public static async getPublicSharedDecks(): Promise<SharedDeckRecord[]> {
    try {
      const response = await fetch("/api/shared-decks", { credentials: "same-origin", cache: "no-store" });
      if (!response.ok) return [];
      const payload = await response.json() as { decks?: SharedDeckRecord[] };
      return payload.decks || [];
    } catch {
      return [];
    }
  }

  public static async getSharedDeck(sharedId: string): Promise<SharedDeckRecord | null> {
    try {
      const response = await fetch(`/api/shared-decks?id=${encodeURIComponent(sharedId)}`, { credentials: "same-origin", cache: "no-store" });
      if (!response.ok) return null;
      const payload = await response.json() as { deck?: SharedDeckRecord };
      return payload.deck || null;
    } catch {
      return null;
    }
  }

  public static async getMySharedDecks(): Promise<SharedDeckRecord[] | null> {
    try {
      const response = await fetch("/api/shared-decks?mine=1", { credentials: "same-origin", cache: "no-store" });
      // A failed request is not an empty library. In particular, treating a
      // 429 as [] makes the client try to re-upload every local deck at once.
      if (!response.ok) return null;
      const payload = await response.json() as { decks?: SharedDeckRecord[] };
      return Array.isArray(payload.decks) ? payload.decks : null;
    } catch {
      return null;
    }
  }

  public static async hideStudyDeck(deckId: string, title: string): Promise<void> {
    const params = new URLSearchParams({ deckId, title });
    const response = await fetch(`/api/shared-decks?${params}`, { method: "DELETE", credentials: "same-origin" });
    if (!response.ok) throw new Error("Không gỡ được bộ thẻ khỏi kho học. Vui lòng thử lại.");
  }

  public static async saveSharedDeck(deck: AnkiDeck): Promise<string> {
    const response = await fetch("/api/shared-decks", {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sharedId: deck.sharedId,
        deckId: deck.id,
        title: deck.name,
        description: deck.description || "",
        visibility: deck.visibility || "private",
        cards: deck.cards,
      }),
    });
    const payload = await response.json().catch(() => null) as { sharedId?: string; error?: string } | null;
    if (!response.ok) {
      const error = new Error(payload?.error || `Không lưu được bộ thẻ chia sẻ (HTTP ${response.status}).`) as Error & { status?: number; retryAfterMs?: number };
      error.status = response.status;
      const retryAfter = Number(response.headers.get("Retry-After"));
      if (Number.isFinite(retryAfter) && retryAfter > 0) error.retryAfterMs = retryAfter * 1000;
      throw error;
    }
    if (!payload?.sharedId) throw new Error("Máy chủ trả về phản hồi lưu bộ thẻ không hợp lệ.");
    return payload.sharedId;
  }

  public static saveDecks(decks: AnkiDeck[], userId?: string): Promise<void> {
    if (typeof window === "undefined") return Promise.resolve();
    // IndexedDB is not subject to localStorage's ~5 MB quota; deck cards stay local and are structured-cloned.
    const storedDecks = decks.map(({ mediaAssets: _mediaAssets, ...deck }) => deck);
    deckSaveQueue = deckSaveQueue.catch(() => undefined).then(async () => {
      const db = await openDeckDatabase();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(DECK_STORE_NAME, "readwrite");
        tx.objectStore(DECK_STORE_NAME).put(storedDecks, userId ? `decks:${userId}` : "decks");
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error || new Error("Could not save decks"));
        tx.onabort = () => reject(tx.error || new Error("Deck save was aborted"));
      });
      // Keep the legacy unscoped data intact when writing one account's copy.
      if (!userId) {
        try { localStorage.removeItem(LOCAL_STORAGE_DECKS_KEY); } catch { /* Storage may be disabled. */ }
      }
    });
    return deckSaveQueue;
  }

  public static async getSavedDecks(userId?: string): Promise<AnkiDeck[]> {
    if (typeof window === "undefined") return [];
    try {
      const db = await openDeckDatabase();
      const decks = await new Promise<AnkiDeck[] | undefined>((resolve, reject) => {
        const store = db.transaction(DECK_STORE_NAME, "readonly").objectStore(DECK_STORE_NAME);
        const request = store.get(userId ? `decks:${userId}` : "decks");
        request.onsuccess = () => {
          const saved = request.result as AnkiDeck[] | undefined;
          if (saved || !userId) {
            resolve(saved);
            return;
          }
          // First signed-in load adopts the legacy shared browser deck list into
          // this account's partition; the legacy copy remains for other accounts.
          const legacyRequest = store.get("decks");
          legacyRequest.onsuccess = () => resolve(legacyRequest.result as AnkiDeck[] | undefined);
          legacyRequest.onerror = () => reject(legacyRequest.error);
        };
        request.onerror = () => reject(request.error);
      });
      if (decks) {
        if (userId) void this.saveDecks(decks, userId);
        return decks;
      }
    } catch { /* Migrate legacy localStorage data when IndexedDB is unavailable or empty. */ }
    try {
      const legacy = localStorage.getItem(LOCAL_STORAGE_DECKS_KEY);
      if (!legacy) return [];
      const decks = JSON.parse(legacy) as AnkiDeck[];
      // Migrate legacy browser storage into the signed-in account's own deck store.
      void this.saveDecks(decks, userId);
      return decks;
    } catch {
      return [];
    }
  }
}
