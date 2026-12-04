"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import DOMPurify from "dompurify";
import { Volume2 } from "lucide-react";
import { blankWidth, isAnswerRight, normAnswer, sentenceAnswerKey, splitSentence, type SentenceData } from "../lib/sentenceCard";
import "./sentence-card.css";

type Props = {
  data: SentenceData;
  /** Thẻ Gõ: nhìn nghĩa, điền phần ngữ pháp. Không có là thẻ Đọc. */
  typing: boolean;
  flipped: boolean;
  /** Báo chuỗi so khớp mỗi khi gõ (xem sentenceAnswerKey). */
  onTyped: (key: string) => void;
  onSubmit: () => void;
  onPlay: () => void;
  hasAudio: boolean;
  /** Nền thẻ của màn học (độ trong suốt người dùng chọn), để thẻ câu đọc được trên ảnh nền. */
  cardStyle?: React.CSSProperties;
  /** Nút ChatGPT theo cài đặt học; hiện ở chân thẻ. */
  actions?: React.ReactNode;
};

const clean = (html: string) => DOMPurify.sanitize(html, { ADD_ATTR: ["class"] });

// Thẻ câu mẫu ngữ pháp: một tấm thẻ như thẻ từ vựng, câu căn giữa; mặt sau mở bản dịch và hai khối giải thích
// (desktop hai cột: phân tích | ngữ pháp trong sách, điện thoại xếp dọc).
export function SentenceStudyCard({ data, typing, flipped, onTyped, onSubmit, onPlay, hasAudio, cardStyle, actions }: Props) {
  const parts = useMemo(() => splitSentence(clean(data.html)), [data.html]);
  const answers = useMemo(() => parts.flatMap((p) => ("answer" in p ? [p.answer] : [])), [parts]);
  // Chỉ số ô điền của từng đoạn (-1 với đoạn chữ thường).
  const blankIndex = useMemo(
    () => parts.map((p, idx) => ("answer" in p ? parts.slice(0, idx).filter((q) => "answer" in q).length : -1)),
    [parts],
  );
  const [values, setValues] = useState<string[]>(() => answers.map(() => ""));
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const flipTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (flipTimer.current) clearTimeout(flipTimer.current); }, []);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (typing && !flipped) setTimeout(() => inputs.current[0]?.focus(), 80);
  }, [typing, flipped]);

  const change = (i: number, value: string) => {
    const next = values.map((v, j) => (j === i ? value : v));
    setValues(next);
    onTyped(sentenceAnswerKey(next));
    // Gõ đúng hết thì tự lật như thẻ Gõ từ vựng. Đợi một nhịp vì bộ gõ tiếng Hàn có thể tạm khớp
    // giữa chừng (아 trước khi thành 안); gõ tiếp trong nhịp đó thì huỷ.
    if (flipTimer.current) clearTimeout(flipTimer.current);
    if (answers.every((answer, j) => isAnswerRight(next[j] || "", answer))) {
      flipTimer.current = setTimeout(() => {
        flipTimer.current = null;
        (document.activeElement as HTMLElement | null)?.blur();
        onSubmit();
      }, 350);
    }
  };

  const onKeyDown = (i: number) => (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Phím gõ trong ô không được tới phím tắt của màn học (R phát âm, Space lật thẻ...).
    e.stopPropagation();
    if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
    e.preventDefault();
    if (i + 1 < answers.length && !isAnswerRight(values[i + 1] || "", answers[i + 1])) inputs.current[i + 1]?.focus();
    else { (e.target as HTMLInputElement).blur(); onSubmit(); }
  };

  // Cỡ chữ theo độ dài câu (mỗi mức vẫn co giãn theo bề rộng màn hình): câu ngắn chữ to, câu dài nhỏ lại để ít xuống dòng.
  const length = parts.reduce((n, p) => n + ("text" in p ? p.text.replace(/<[^>]*>/g, "") : p.answer).length, 0);
  // Hội thoại (가:/나: nhiều dòng) căn trái trong khối giữa thẻ cho dễ đọc.
  const size = length <= 12 ? "xl" : length <= 20 ? "lg" : length <= 30 ? "md" : "sm";

  const sentence = (
    <p className={`sc-sentence sc-size-${size} ${/<br\s*\/?>/i.test(data.html) ? "sc-dialogue" : ""}`} lang="ko">
      {parts.map((part, idx) => {
        if ("text" in part) return <span key={idx} dangerouslySetInnerHTML={{ __html: part.text }} />;
        const i = blankIndex[idx];
        if (typing && !flipped) {
          return (
            <input
              key={idx}
              ref={(el) => { inputs.current[i] = el; }}
              type="text"
              value={values[i] || ""}
              onChange={(e) => change(i, e.target.value)}
              onKeyDown={onKeyDown(i)}
              onFocus={() => setActive(i)}
              aria-label={`Ô điền ngữ pháp ${i + 1}`}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              className="sc-blank"
              // Ô giãn theo chữ đang gõ, không hẹp hơn đáp án để không lộ đáp án ngắn hay dài.
              style={{ width: blankWidth((values[i] || "").length > part.answer.length ? values[i] : part.answer) }}
            />
          );
        }
        if (typing && flipped) {
          const right = isAnswerRight(values[i] || "", part.answer);
          return (
            <span key={idx}>
              {!right && normAnswer(values[i] || "") && <del className="sc-wrong">{values[i].trim()}</del>}
              {!right && normAnswer(values[i] || "") && " "}
              <b className={right ? "sc-right" : "sc-missed"}>{part.answer}</b>
            </span>
          );
        }
        return <b key={idx}>{part.answer}</b>;
      })}
    </p>
  );

  const audioButton = hasAudio && (!typing || flipped) && (
    <button type="button" onClick={onPlay} className="sc-audio" aria-label="Nghe câu" title="Nghe câu (R)">
      <Volume2 className="h-5 w-5" />
    </button>
  );

  return (
    <div style={cardStyle} className={`sc-card study-card mx-auto mb-5 w-full select-text max-sm:mb-2 ${flipped ? "max-w-6xl" : "max-w-4xl"}`}>
      <div className="sc-head">
        <span className="sc-kind">{typing ? "Gõ" : "Đọc"}</span>
        <span className="sc-source">{data.source}</span>
      </div>

      <div className={`sc-stage ${flipped ? "" : "sc-stage-front"}`}>
        {typing && <p className="sc-prompt" dangerouslySetInnerHTML={{ __html: clean(data.translationHtml) }} />}
        {sentence}
        {!typing && flipped && <p className="sc-meaning" dangerouslySetInnerHTML={{ __html: clean(data.translationHtml) }} />}
        {audioButton}
        {typing && !flipped && (
          // Gợi ý như thẻ Gõ từ vựng: mỗi chữ của đáp án một gạch, gõ tới đâu hiện đúng (xanh) / sai (đỏ) tới đó.
          <div className="hint-display sc-hints justify-center" aria-hidden="true">
            {answers.map((answer, i) => {
              const target = answer.normalize("NFC");
              const typed = (values[i] || "").normalize("NFC").replace(/\s+/g, "");
              let t = 0;
              return (
                <span key={i} className="sc-hint-group">
                  {Array.from(target).map((ch, j) => {
                    if (/\s/.test(ch)) return <span key={j} className="inline-block w-3" />;
                    if (/[\p{P}~]/u.test(ch)) return <span key={j} className="ch text-stone-400">{ch}</span>;
                    const typedChar = typed[t];
                    const cursor = i === active && t === typed.length;
                    t += 1;
                    if (typedChar === undefined) return <span key={j} className={`ch blank ${cursor ? "active-cursor" : ""}`}>_</span>;
                    return <span key={j} className={`ch ${typedChar === ch ? "correct" : "incorrect"}`}>{typedChar}</span>;
                  })}
                </span>
              );
            })}
          </div>
        )}
      </div>

      {actions && (!typing || flipped) && <div className="sc-actions">{actions}</div>}

      {flipped && (
        <div className="sc-panels">
          <section className="sc-panel">
            <h3>Phân tích câu{data.grammar && <span className="sc-point">{data.grammar}</span>}</h3>
            <div className="sc-analysis-body" dangerouslySetInnerHTML={{ __html: clean(data.analysisHtml) }} />
          </section>
          {data.bookHtml && (
            <section className="sc-panel">
              <h3>Ngữ pháp trong sách</h3>
              <div className="sc-book" dangerouslySetInnerHTML={{ __html: clean(data.bookHtml) }} />
            </section>
          )}
        </div>
      )}
    </div>
  );
}
