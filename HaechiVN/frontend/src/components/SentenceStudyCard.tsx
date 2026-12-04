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
};

const clean = (html: string) => DOMPurify.sanitize(html, { ADD_ATTR: ["class"] });

// Thẻ câu mẫu ngữ pháp: desktop chia hai cột ở mặt sau (phân tích | ngữ pháp trong sách), điện thoại xếp dọc.
export function SentenceStudyCard({ data, typing, flipped, onTyped, onSubmit, onPlay, hasAudio }: Props) {
  const parts = useMemo(() => splitSentence(clean(data.html)), [data.html]);
  const answers = useMemo(() => parts.flatMap((p) => ("answer" in p ? [p.answer] : [])), [parts]);
  // Chỉ số ô điền của từng đoạn (-1 với đoạn chữ thường).
  const blankIndex = useMemo(
    () => parts.map((p, idx) => ("answer" in p ? parts.slice(0, idx).filter((q) => "answer" in q).length : -1)),
    [parts],
  );
  const [values, setValues] = useState<string[]>(() => answers.map(() => ""));
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (typing && !flipped) setTimeout(() => inputs.current[0]?.focus(), 80);
  }, [typing, flipped]);

  const change = (i: number, value: string) => {
    const next = values.map((v, j) => (j === i ? value : v));
    setValues(next);
    onTyped(sentenceAnswerKey(next));
  };

  const onKeyDown = (i: number) => (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Phím gõ trong ô không được tới phím tắt của màn học (R phát âm, Space lật thẻ...).
    e.stopPropagation();
    if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
    e.preventDefault();
    if (i + 1 < answers.length && !isAnswerRight(values[i + 1] || "", answers[i + 1])) inputs.current[i + 1]?.focus();
    else { (e.target as HTMLInputElement).blur(); onSubmit(); }
  };

  const sentence = (
    <p className={`sc-sentence ${typing ? "sc-sentence-typing" : ""}`} lang="ko">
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
              aria-label={`Ô điền ngữ pháp ${i + 1}`}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              className="sc-blank"
              style={{ width: blankWidth(part.answer) }}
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
    <div className="sc-card mx-auto mb-5 w-full max-w-5xl select-text max-sm:mb-2">
      <div className="sc-head">
        <span className="sc-kind">{typing ? "Gõ" : "Đọc"}</span>
        <span className="sc-source">{data.source}</span>
      </div>

      {typing && <p className="sc-prompt" dangerouslySetInnerHTML={{ __html: clean(data.translationHtml) }} />}
      <div className="sc-hero">
        {audioButton}
        {sentence}
      </div>
      {typing && !flipped && <p className="sc-hint">Điền phần ngữ pháp rồi nhấn Enter.</p>}

      {flipped && (
        <>
          {!typing && <p className="sc-meaning" dangerouslySetInnerHTML={{ __html: clean(data.translationHtml) }} />}
          <div className="sc-panels">
            <section className="sc-panel sc-analysis">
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
        </>
      )}
    </div>
  );
}
