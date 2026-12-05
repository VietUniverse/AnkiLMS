// Thẻ câu mẫu ngữ pháp (Seoul Korean Plus): chữ in đậm trong câu là phần ngữ pháp, thẻ Gõ biến mỗi chữ đậm thành một ô điền.

export type SentenceData = {
  /** Mã câu trong bộ gốc, vd SP1A-01-1-01. */
  sid: string;
  /** Câu tiếng Hàn, phần ngữ pháp bọc trong <b>. */
  html: string;
  translationHtml: string;
  analysisHtml: string;
  /** Mẫu ngữ pháp, vd "[명]은/는". */
  grammar: string;
  /** Giải thích ngữ pháp trong sách (HTML có class sp-*). */
  bookHtml: string;
  source: string;
  /** Có thẻ Gõ hay không. */
  typing: boolean;
};

export type SentencePart = { text: string } | { answer: string };

const stripTags = (html: string) => html.replace(/<[^>]*>/g, "");

/** Tách câu thành đoạn chữ (HTML) và ô điền (đáp án là chữ trong <b>). */
export function splitSentence(html: string): SentencePart[] {
  const parts: SentencePart[] = [];
  const re = /<b>([\s\S]*?)<\/b>/gi;
  let last = 0;
  for (let m = re.exec(html); m; m = re.exec(html)) {
    if (m.index > last) parts.push({ text: html.slice(last, m.index) });
    parts.push({ answer: stripTags(m[1]) });
    last = m.index + m[0].length;
  }
  if (last < html.length) parts.push({ text: html.slice(last) });
  return parts;
}

export const sentenceAnswers = (html: string) =>
  splitSentence(html).flatMap((part) => ("answer" in part ? [part.answer] : []));

/** Giống thẻ Anki: gộp khoảng trắng, bỏ dấu câu ở hai đầu; dấu cách giữa chữ vẫn tính. */
export function normAnswer(text: string): string {
  return String(text || "").normalize("NFC").replace(/\s+/g, " ").trim()
    .replace(/^[.?!,‘’'"~…]+|[.?!,‘’'"~…]+$/g, "").trim();
}

export const isAnswerRight = (typed: string, answer: string) => normAnswer(typed) !== "" && normAnswer(typed) === normAnswer(answer);

/** Chuỗi so khớp cho cả câu: màn học so chuỗi này với đáp án để biết gõ đúng hết chưa. */
export const sentenceAnswerKey = (values: string[]) => values.map(normAnswer).join("\u0001");

/** Bề rộng ô điền theo đáp án (em): chữ Hàn gần 1em, dấu cách và chữ Latinh hẹp hơn. */
export function blankWidth(answer: string): string {
  let width = 1;
  for (const ch of Array.from(answer)) width += /\s/.test(ch) ? 0.4 : /[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(ch) ? 1.05 : 0.6;
  return `${Math.max(2.2, width).toFixed(2)}em`;
}

export type HintCell = { kind: "space" } | { kind: "punct"; ch: string } | { kind: "char"; typed?: string; correct: boolean; cursor: boolean };

/** Gợi ý của một ô điền: mỗi chữ của đáp án một ô; dấu cách và dấu câu hiện sẵn, nên bỏ chúng khỏi chữ đã gõ trước khi so. */
export function hintCells(answer: string, typedRaw: string): HintCell[] {
  const typed = Array.from(typedRaw.normalize("NFC").replace(/[\s\p{P}~]/gu, ""));
  let t = 0;
  return Array.from(answer.normalize("NFC")).map((ch): HintCell => {
    if (/\s/.test(ch)) return { kind: "space" };
    if (/[\p{P}~]/u.test(ch)) return { kind: "punct", ch };
    const cell = { kind: "char" as const, typed: typed[t], correct: typed[t] === ch, cursor: t === typed.length };
    t += 1;
    return cell;
  });
}
