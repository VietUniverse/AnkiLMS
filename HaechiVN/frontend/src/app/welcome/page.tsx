"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useApp } from "../../contexts/AppProvider";
import { loadLimits, saveLimits } from "../../lib/dailyLimits";
import {
  GOALS, LEARNER_PROFILE, NEW_PER_DAY_BY_DAILY, TEACHER_PROFILE, onboardedKey,
  type SurveyAnswers, type SurveyQuestion, type SurveyRole,
} from "../../lib/onboardingSurvey";
import type { FeatureKey } from "../../lib/featureFlags";
import { SpacedRepetitionChart } from "../../components/SpacedRepetitionChart";
import { VocabGrowthSimulator } from "../../components/VocabGrowthSimulator";
import { growthPlan, targetFor } from "../../lib/vocabGrowthPlan";

type Screen = "role" | "goals" | "forget" | "spaced" | "profileA" | "profileB" | "progress" | "teacher" | "classes" | "plan";
const LEARNER_FLOW: Screen[] = ["role", "goals", "forget", "spaced", "profileA", "profileB", "progress", "plan"];
const TEACHER_FLOW: Screen[] = ["role", "teacher", "classes", "plan"];

// Màu theo vai trò (text-ink, border-line, bg-field...) tự đổi theo theme sáng/tối; tránh text-white vì theme sáng ghi đè.
const FOCUS = "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

// Số cột theo số đáp án ngắn, để hàng cuối không còn một ô lẻ.
const COLS: Record<number, string> = { 3: "grid-cols-3", 4: "grid-cols-2 sm:grid-cols-4", 5: "grid-cols-3 sm:grid-cols-5", 6: "grid-cols-3 sm:grid-cols-6", 7: "grid-cols-4" };

function Heading({ children, lead }: { children: React.ReactNode; lead?: React.ReactNode }) {
  return (
    <div className="max-w-[34rem]">
      <h1 className="text-balance text-[2rem] font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[2.75rem]">{children}</h1>
      {lead && <p className="mt-4 text-pretty text-base leading-relaxed text-ink-soft sm:text-lg">{lead}</p>}
    </div>
  );
}

/** Ô chọn: tròn khi chọn một, vuông khi chọn nhiều. */
function Mark({ on, multi }: { on: boolean; multi?: boolean }) {
  return (
    <span
      aria-hidden
      className={`grid size-5 shrink-0 place-items-center border transition-colors ${multi ? "rounded-[5px]" : "rounded-full"} ${on ? "border-ink bg-ink text-field" : "border-line"}`}
    >
      {on && <Check className="size-3.5" strokeWidth={3} />}
    </span>
  );
}

/** Câu hỏi chọn một hoặc nhiều đáp án. Đáp án ngắn xếp thành lưới ô, đáp án dài thành danh sách kẻ dòng. */
function Question({ q, value, onChange, hideTitle }: { q: SurveyQuestion; value: string | string[] | undefined; onChange: (v: string | string[]) => void; hideTitle?: boolean }) {
  const picked = (v: string) => (q.multi ? Array.isArray(value) && value.includes(v) : value === v);
  const toggle = (v: string) => {
    if (!q.multi) return onChange(v);
    const list = Array.isArray(value) ? value : [];
    onChange(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  };
  const compact = q.options.every((o) => o.label.length <= 12);
  return (
    <fieldset>
      <legend className={hideTitle ? "sr-only" : "text-base font-semibold text-ink"}>
        {q.title}
        {q.multi && <span className="ml-2 font-normal text-ink-mute">chọn nhiều</span>}
      </legend>
      {hideTitle && q.multi && <p className="text-sm text-ink-mute">Chọn bao nhiêu cũng được.</p>}
      {compact ? (
        <div className={`mt-4 grid gap-2 ${COLS[q.options.length] ?? "grid-cols-2 sm:grid-cols-4"}`}>
          {q.options.map((o) => {
            const on = picked(o.value);
            return (
              <button
                key={o.value}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(o.value)}
                className={`${FOCUS} min-h-12 cursor-pointer whitespace-nowrap rounded-lg border px-2 text-sm transition-colors ${
                  on ? "border-ink bg-ink font-semibold text-field" : "border-line text-ink-soft hover:border-ink-mute hover:text-ink"
                }`}
              >
                {o.label}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="mt-4 grid border-t border-line sm:grid-cols-2 sm:gap-x-8">
          {q.options.map((o) => {
            const on = picked(o.value);
            return (
              <button
                key={o.value}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(o.value)}
                className={`${FOCUS} flex min-h-14 cursor-pointer items-center justify-between gap-4 border-b border-line py-3 text-left text-[0.95rem] transition-colors ${
                  on ? "font-semibold text-ink" : "text-ink-soft hover:text-ink"
                }`}
              >
                {o.label}
                <Mark on={on} multi={q.multi} />
              </button>
            );
          })}
        </div>
      )}
    </fieldset>
  );
}

/** Đường quên: không ôn thì trí nhớ tụt dần. */
function ForgettingCurve() {
  const W = 520, H = 210, days = 30;
  const x = (d: number) => 6 + (d / days) * (W - 12);
  const y = (r: number) => 14 + (1 - r) * (H - 44);
  const decay = (from: number, to: number, s: number) =>
    Array.from({ length: 32 }, (_, i) => { const d = from + ((to - from) * i) / 31; return `${x(d).toFixed(1)},${y(Math.exp(-(d - from) / s)).toFixed(1)}`; });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Biểu đồ: không ôn thì quên dần, ôn đúng lúc thì nhớ lâu hơn">
      {[1, 0.5].map((r) => <line key={r} x1={6} x2={W - 6} y1={y(r)} y2={y(r)} className="stroke-line" strokeWidth={1} strokeDasharray="2 4" />)}
      <line x1={6} y1={y(0)} x2={W - 6} y2={y(0)} className="stroke-line" strokeWidth={1} />
      <text x={W - 6} y={y(1) - 4} textAnchor="end" className="fill-ink-mute text-[11px]">nhớ 100%</text>
      {[0, 7, 15, 30].map((d) => <text key={d} x={x(d)} y={H - 10} textAnchor={d === 0 ? "start" : d === days ? "end" : "middle"} className="fill-ink-mute text-[11px] tabular-nums">{d === 0 ? "hôm nay" : `ngày ${d}`}</text>)}
      <polyline points={decay(0, days, 2.5).join(" ")} fill="none" className="stroke-ink" strokeWidth={2.5} />
    </svg>
  );
}

export default function WelcomePage() {
  const router = useRouter();
  const { currentUser, isAuthReady, isFeatureEnabled } = useApp();
  const [role, setRole] = React.useState<SurveyRole | null>(null);
  const [answers, setAnswers] = React.useState<SurveyAnswers>({});
  const [index, setIndex] = React.useState(0);
  const [saving, setSaving] = React.useState(false);
  const [pickedTarget, setPickedTarget] = React.useState<number>();

  React.useEffect(() => {
    if (isAuthReady && !currentUser) router.replace("/login");
  }, [isAuthReady, currentUser, router]);

  const flow = role === "teacher" ? TEACHER_FLOW : LEARNER_FLOW;
  const screen = flow[index];
  // Slide biểu đồ dùng hết chiều ngang trên desktop; các slide hỏi đáp giữ cột hẹp cho dễ đọc.
  const wide = screen === "spaced";
  const set = (key: string) => (v: string | string[]) => setAnswers((a) => ({ ...a, [key]: v }));
  const has = (key: string, v: string) => { const a = answers[key]; return Array.isArray(a) ? a.includes(v) : a === v; };
  const on = (feature: FeatureKey) => isFeatureEnabled(feature);

  // Bộ đầu tiên gợi ý theo trình độ; chỉ trỏ tới trang đang có trên bản deploy.
  const plan = React.useMemo(() => {
    if (role === "teacher") return { title: "Mở trang Lớp học", body: "Xem lớp bạn đã có, giao bài từ vựng và theo dõi ai học đều.", href: "/classes" };
    const level = answers.level;
    if ((level === "new" || level === "beginner" || has("goals", "zero")) && on("explore"))
      return { title: "Bắt đầu với Seoul Plus 1A", body: "Bộ đi từ bảng chữ Hangul tới 8 bài đầu của giáo trình Seoul Plus.", href: "/explore/seoul-1a" };
    if (on("placementTest"))
      return { title: "Làm bài kiểm tra vốn từ", body: "Biết bạn đang ở đâu và nhận gợi ý bộ thẻ vừa sức.", href: "/placement-test" };
    return { title: "Chọn bộ thẻ đầu tiên", body: "Xem các bộ có sẵn và thêm một bộ vào kho.", href: "/explore" };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role, answers, isFeatureEnabled]);

  // Số từ mỗi ngày: theo mục tiêu vốn từ nếu người dùng tự nhập, không thì theo thời gian mỗi ngày.
  const newPerDay = pickedTarget ? growthPlan(pickedTarget).perDay : (typeof answers.daily === "string" ? NEW_PER_DAY_BY_DAILY[answers.daily] : undefined);
  const tips = [
    has("struggles", "forget") && "Mỗi ngày bấm Ôn tập trước rồi mới học từ mới: thẻ sắp quên luôn được đưa lên đầu.",
    has("struggles", "habit") && "Bật thông báo để HaechiVN nhắc khi có thẻ đến hạn, giữ chuỗi ngày học.",
    has("struggles", "next") && "Bộ gợi ý ở trên đã chọn sẵn chỗ bắt đầu cho bạn.",
    (has("goals", "topik") || has("struggles", "topik")) && on("topik") && "Khi đã có vốn từ, vào mục TOPIK để luyện đề.",
  ].filter(Boolean).slice(0, 2) as string[];

  async function finish(skipped: boolean, href: string) {
    if (!currentUser) return;
    setSaving(true);
    try {
      await fetch("/api/onboarding", {
        method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: role ?? "learner", answers, skipped }),
      });
    } catch { /* lưu khảo sát hỏng không được chặn người dùng vào học */ }
    if (!skipped && newPerDay) saveLimits({ ...loadLimits(), newPerDay });
    try { localStorage.setItem(onboardedKey(currentUser.id), "1"); } catch { /* bỏ qua */ }
    router.replace(href);
  }

  if (!currentUser) return <div className="min-h-[100dvh] bg-field" />;

  const canNext =
    (screen === "role" && !!role) ||
    (screen === "goals" && Array.isArray(answers.goals) && answers.goals.length > 0) ||
    (screen === "profileA" && !!answers.level && !!answers.daily) ||
    !["role", "goals", "profileA"].includes(screen);
  const isLast = index === flow.length - 1;

  return (
    <div className="flex min-h-[100dvh] flex-col bg-field text-ink selection:bg-ink selection:text-field">
      {/* Thanh trên: tên, số bước, bỏ qua; dưới là tiến trình chia đoạn theo số màn. */}
      <div className={`mx-auto w-full px-6 pt-6 ${wide ? "max-w-6xl" : "max-w-2xl"}`}>
        <div className="flex items-center justify-between text-sm">
          <span className="font-bold tracking-[-0.01em] text-ink">HaechiVN</span>
          <div className="flex items-center gap-5">
            <span className="tabular-nums text-ink-mute">{index + 1}/{flow.length}</span>
            <button type="button" onClick={() => void finish(true, "/")} disabled={saving} className={`${FOCUS} cursor-pointer rounded text-ink-soft underline-offset-4 hover:text-ink hover:underline`}>
              Bỏ qua
            </button>
          </div>
        </div>
        <div className="mt-4 flex gap-1" role="progressbar" aria-valuemin={1} aria-valuemax={flow.length} aria-valuenow={index + 1} aria-label="Tiến trình">
          {flow.map((s, i) => (
            <span key={s} className={`h-[3px] flex-1 rounded-full motion-safe:transition-colors motion-safe:duration-300 ${i <= index ? "bg-ink" : "bg-line"}`} />
          ))}
        </div>
      </div>

      <main key={screen} className={`mx-auto w-full flex-1 px-6 pb-16 pt-12 motion-safe:animate-fadeIn sm:pt-20 ${wide ? "max-w-6xl" : "max-w-2xl"}`}>
        {screen === "role" && (
          <>
            <Heading lead="Vài câu hỏi ngắn để gợi ý cách bắt đầu hợp với bạn. Mất khoảng một phút.">Chào mừng đến HaechiVN</Heading>
            <fieldset className="mt-12">
              <legend className="text-base font-semibold text-ink">Bạn dùng HaechiVN với vai trò nào?</legend>
              <div className="mt-4 border-t border-line">
                {([
                  ["learner", "Tôi là người học", "Học từ vựng, giáo trình và luyện TOPIK."],
                  ["teacher", "Tôi là giáo viên", "Giao bài cho lớp và theo dõi tiến độ học viên."],
                ] as const).map(([value, title, body]) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={role === value}
                    onClick={() => { setRole(value); setAnswers({}); }}
                    className={`${FOCUS} flex w-full cursor-pointer items-center justify-between gap-6 border-b border-line py-5 text-left transition-colors`}
                  >
                    <span>
                      <span className={`block text-lg ${role === value ? "font-bold text-ink" : "font-semibold text-ink-soft"}`}>{title}</span>
                      <span className="mt-1 block text-sm text-ink-mute">{body}</span>
                    </span>
                    <Mark on={role === value} />
                  </button>
                ))}
              </div>
            </fieldset>
          </>
        )}

        {screen === "goals" && (
          <>
            <Heading lead="Câu trả lời giúp gợi ý bộ thẻ và lộ trình cho bạn.">{GOALS.title}</Heading>
            <div className="mt-12"><Question q={GOALS} value={answers.goals} onChange={set("goals")} hideTitle /></div>
          </>
        )}

        {screen === "forget" && (
          <>
            <Heading lead="Từ mới học hôm nay mờ đi rất nhanh trong vài ngày đầu nếu không gặp lại, rồi gần như biến mất sau vài tuần. Đó là đường cong quên lãng.">
              Vì sao học rồi lại quên?
            </Heading>
            <figure className="mt-12"><ForgettingCurve /></figure>
            <p className="mt-10 max-w-[34rem] text-base leading-relaxed text-ink-soft">
              Đọc đi đọc lại hay chép đi chép lại cả danh sách mỗi ngày thì nhớ được, nhưng tốn thời gian và khó duy trì khi số từ tăng lên.
            </p>
          </>
        )}

        {screen === "spaced" && (
          <>
            <Heading lead="Mỗi lần tự nhớ lại thành công, từ được giữ lâu hơn, nên lần ôn sau cách xa hơn. Đó là lặp lại cách quãng.">
              Ôn đúng lúc sắp quên
            </Heading>

            <div className="lg:grid lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] lg:items-start lg:gap-14">
              <figure className="mt-12 lg:mt-14"><SpacedRepetitionChart /></figure>

              <div className="mt-16 lg:mt-14">
                {/* Số liệu: mô phỏng 2.000 lần một từ bằng FSRS của HaechiVN (src/lib/fsrs45.ts), mỗi lần ôn nhớ được với xác suất 90%
                    (đúng mục tiêu trí nhớ): trung bình 9,7 lần ôn trong năm đầu. Nhớ được 80% thì khoảng 21 lần.
                    100 từ, giả sử ôn hết danh sách mỗi ngày: chép ~20 giây/từ ≈ 200 giờ; đọc ~5 giây/từ ≈ 50 giờ; lật thẻ ~6 giây × 10 lần ≈ 2 giờ. */}
                <section>
                  <h2 className="text-xl font-bold tracking-[-0.02em] text-ink">Giữ 100 từ trong một năm</h2>
                  <div className="mt-6 flex flex-col gap-5">
                    {([
                      ["Chép lại cả danh sách mỗi ngày", "200 giờ", 100, false],
                      ["Đọc lại cả danh sách mỗi ngày", "50 giờ", 25, false],
                      ["Ôn cách quãng", "2 giờ", 1, true],
                    ] as const).map(([label, value, width, ours]) => (
                      <div key={label}>
                        <div className={`flex items-baseline justify-between gap-4 ${ours ? "text-ink" : "text-ink-soft"}`}>
                          <span className={ours ? "font-semibold" : ""}>{label}</span>
                          <span className={`tabular-nums ${ours ? "text-2xl font-bold tracking-[-0.02em] text-accent" : "text-lg"}`}>≈ {value}</span>
                        </div>
                        <div className={`mt-2 h-1.5 rounded-full ${ours ? "bg-accent" : "bg-ink-faint/60"}`} style={{ width: `${width}%`, minWidth: 6 }} />
                      </div>
                    ))}
                  </div>
                  <p className="mt-6 text-base leading-relaxed text-ink-soft">
                    Ôn mỗi ngày là 365 lần cho mỗi từ. Ôn cách quãng chỉ cần <strong className="font-semibold text-ink">trung bình khoảng 10 lần trong năm đầu</strong>, tính cả những lần quên phải ôn lại.
                  </p>
                </section>

                <ol className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6">
                  {["Xem mặt trước của thẻ", "Tự nhớ nghĩa trước khi lật", "Chấm Quên hoặc Thuộc", "HaechiVN xếp ngày ôn tiếp theo"].map((step, i) => (
                    <li key={step} className="border-t border-ink pt-3 text-sm leading-snug">
                      <span className="block font-bold tabular-nums text-ink">{i + 1}</span>
                      <span className="mt-1 block text-ink-soft">{step}</span>
                    </li>
                  ))}
                </ol>

                <p className="mt-8 text-sm leading-relaxed text-ink-mute">
                  Lịch ôn do thuật toán FSRS tính: từ nhớ chắc thì hẹn xa dần, từ hay quên thì gặp lại sớm. Số liệu trên là mô phỏng bằng chính thuật toán của HaechiVN khi bạn nhớ được khoảng 9 trên 10 lần ôn, với chép khoảng 20 giây, đọc 5 giây, lật thẻ 6 giây mỗi từ. Hay quên hơn thì số lần ôn nhiều hơn, khoảng 20 lần khi nhớ được 8 trên 10.
                </p>
              </div>
            </div>
          </>
        )}

        {screen === "profileA" && (
          <>
            <Heading>Bạn đang ở đâu?</Heading>
            <div className="mt-12 flex flex-col gap-12">
              {LEARNER_PROFILE.slice(0, 2).map((q) => <Question key={q.key} q={q} value={answers[q.key]} onChange={set(q.key)} />)}
            </div>
          </>
        )}

        {screen === "profileB" && (
          <>
            <Heading lead="Không bắt buộc, nhưng giúp HaechiVN biết cần làm tốt hơn ở đâu.">Điều gì làm bạn khó học?</Heading>
            <div className="mt-12 flex flex-col gap-12">
              {LEARNER_PROFILE.slice(2).map((q) => <Question key={q.key} q={q} value={answers[q.key]} onChange={set(q.key)} />)}
            </div>
          </>
        )}

        {screen === "progress" && (
          <>
            <Heading lead="Trang chủ ghi lại việc học của bạn mỗi ngày.">Thấy rõ mình tiến bộ</Heading>
            <div className="mt-12">
              <VocabGrowthSimulator
                initialTarget={pickedTarget ?? (typeof answers.daily === "string" ? targetFor(NEW_PER_DAY_BY_DAILY[answers.daily]) : 500)}
                onTargetChange={setPickedTarget}
              />
            </div>
            <p className="mt-6 max-w-[40rem] text-sm leading-relaxed text-ink-mute">
              Vốn từ là số từ bạn đã nhớ chắc: khoảng ôn từ 21 ngày trở lên, giống ô Vốn từ ở Trang chủ. Số liệu là mô phỏng bằng thuật toán FSRS của HaechiVN khi bạn nhớ được khoảng 9 trên 10 lần ôn và học đều mỗi ngày.
            </p>
            <section className="mt-16">
              <h2 className="text-xl font-bold tracking-[-0.02em] text-ink">Đi kèm khi học</h2>
              <ul className="mt-4 border-t border-line text-base text-ink-soft">
                {[
                  on("flashcards") && on("dictionary") && "Tra từ điển ngay trong lúc học, không phải rời thẻ.",
                  on("topik") && "Luyện đề TOPIK I và II.",
                  on("placementTest") && "Kiểm tra vốn từ để biết trình độ.",
                  on("classes") && "Vào lớp của giáo viên bằng mã lớp.",
                  on("leaderboard") && "Bảng xếp hạng để có thêm động lực.",
                ].filter(Boolean).map((t) => <li key={t as string} className="border-b border-line py-3.5">{t}</li>)}
              </ul>
            </section>
          </>
        )}

        {screen === "teacher" && (
          <>
            <Heading>Lớp học của bạn</Heading>
            <div className="mt-12 flex flex-col gap-12">
              {TEACHER_PROFILE.map((q) => <Question key={q.key} q={q} value={answers[q.key]} onChange={set(q.key)} />)}
            </div>
          </>
        )}

        {screen === "classes" && (
          <>
            <Heading>Quản lý lớp trên HaechiVN</Heading>
            <ol className="mt-12 border-t border-line">
              {[
                ["Tạo lớp", "Học viên vào lớp bằng mã hoặc link mời. Tạo lớp cần tài khoản VIP."],
                ["Giao bài từ vựng", "Chọn bộ thẻ cho cả lớp, học viên học ngay trong mục Học tập."],
                ["Theo dõi tiến độ", "Xem từng học viên đã học bao nhiêu, ai học đều, ai đang bỏ dở."],
                ["Nhắc lớp", "Học viên nhận thông báo mỗi khi có bài mới được giao."],
              ].map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[2rem_1fr] border-b border-line py-5">
                  <span className="font-bold tabular-nums text-ink-mute">{i + 1}</span>
                  <span><span className="block text-lg font-semibold text-ink">{t}</span><span className="mt-1 block text-ink-soft">{d}</span></span>
                </li>
              ))}
            </ol>
          </>
        )}

        {screen === "plan" && (
          <>
            <Heading>Cách bắt đầu cho bạn</Heading>
            <a
              href={plan.href}
              onClick={(event) => { event.preventDefault(); void finish(false, plan.href); }}
              className={`${FOCUS} group mt-12 flex items-center justify-between gap-6 border-y border-ink py-6`}
            >
              <span>
                <span className="block text-2xl font-bold tracking-[-0.02em] text-ink">{plan.title}</span>
                <span className="mt-2 block text-base text-ink-soft">{plan.body}</span>
              </span>
              <ArrowRight aria-hidden className="size-6 shrink-0 text-ink motion-safe:transition-transform group-hover:translate-x-1" />
            </a>
            {role !== "teacher" && newPerDay && (
              <p className="mt-8 text-base text-ink-soft">
                Mục tiêu mỗi ngày: <strong className="font-semibold text-ink">{newPerDay} từ mới</strong> cộng phần ôn đến hạn. Đổi được bất cứ lúc nào ở trang Học tập.
              </p>
            )}
            {tips.length > 0 && (
              <ul className="mt-6 flex flex-col gap-3 text-base text-ink-soft">
                {tips.map((t) => <li key={t} className="flex gap-3"><Check aria-hidden className="mt-1 size-4 shrink-0 text-accent" />{t}</li>)}
              </ul>
            )}
          </>
        )}
      </main>

      <div className="sticky bottom-0 border-t border-line bg-field">
        <div className={`mx-auto flex w-full items-center gap-3 px-6 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] ${wide ? "max-w-6xl" : "max-w-2xl"}`}>
          {index > 0 && (
            <button type="button" onClick={() => setIndex(index - 1)} className={`${FOCUS} flex h-11 cursor-pointer items-center gap-2 rounded-full px-3 text-sm font-semibold text-ink-soft hover:text-ink`}>
              <ArrowLeft aria-hidden className="size-4" />Quay lại
            </button>
          )}
          <button
            type="button"
            disabled={!canNext || saving}
            onClick={() => (isLast ? void finish(false, plan.href) : setIndex(index + 1))}
            className={`${FOCUS} ml-auto flex h-11 cursor-pointer items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-field transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-30`}
          >
            {saving ? "Đang lưu…" : isLast ? "Bắt đầu" : "Tiếp"}
            {!saving && <ArrowRight aria-hidden className="size-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
