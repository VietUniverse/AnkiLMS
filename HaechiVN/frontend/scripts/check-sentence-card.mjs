// Tự kiểm phần tách câu và chấm ô điền của thẻ câu mẫu ngữ pháp: node scripts/check-sentence-card.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { splitSentence, sentenceAnswers, isAnswerRight, sentenceAnswerKey, normAnswer, hintCells } from "../src/lib/sentenceCard.ts";

assert.deepEqual(splitSentence("다니엘<b>은</b> 미국 사람<b>이에요</b>."), [
  { text: "다니엘" }, { answer: "은" }, { text: " 미국 사람" }, { answer: "이에요" }, { text: "." },
]);
assert.deepEqual(sentenceAnswers("<b>저는</b> 나나예요."), ["저는"]);
assert.deepEqual(sentenceAnswers("không có chữ đậm"), []);
assert.deepEqual(sentenceAnswers("<b>먹<i>어</i>요</b>"), ["먹어요"], "bỏ thẻ con trong chữ đậm");
assert.equal(normAnswer("  예요? "), "예요");
assert.ok(isAnswerRight("이에요.", "이에요"), "dấu câu ở cuối không tính");
assert.ok(!isAnswerRight("", ""), "ô trống không bao giờ đúng");
assert.ok(!isAnswerRight("이 에요", "이에요"), "dấu cách giữa chữ vẫn tính");
const answers = sentenceAnswers("다니엘<b>은</b> 미국 사람<b>이에요</b>.");
assert.equal(sentenceAnswerKey(["은", "이에요"]), sentenceAnswerKey(answers));
assert.notEqual(sentenceAnswerKey(["은", ""]), sentenceAnswerKey(answers));
assert.notEqual(sentenceAnswerKey(["은이", "에요"]), sentenceAnswerKey(answers), "không gộp ô");
// Gợi ý: dấu câu giữa đáp án hiện sẵn, gõ cả dấu câu thì các ô sau không bị lệch.
const show = (cells) => cells.map((c) => (c.kind === "space" ? " " : c.kind === "punct" ? c.ch : c.typed === undefined ? "_" : c.correct ? "+" : "-")).join("");
assert.equal(show(hintCells("가, 나다", "")), "_, __");
assert.equal(show(hintCells("가, 나다", "가,나")), "+, +_");
assert.equal(show(hintCells("가, 나다", "가나")), "+, +_");
assert.equal(show(hintCells("가, 나다", "가 나다")), "+, ++");
assert.equal(show(hintCells("이에요", "이애")), "+-_");
assert.ok(hintCells("이에요", "이").find((c) => c.kind === "char" && c.typed === undefined).cursor, "con trỏ ở ô trống đầu tiên");
// Mọi đáp án trong bộ Seoul Plus: gõ đúng thì mọi ô xanh.
for (const file of ["public/data/seoul-grammar-1a.json", "public/data/seoul-grammar-1b.json"]) {
  for (const card of JSON.parse(readFileSync(file, "utf8")).cards) {
    for (const answer of sentenceAnswers(card.sentence.html)) {
      assert.ok(hintCells(answer, answer).every((c) => c.kind !== "char" || c.correct), `${card.sentence.sid}: ${answer}`);
    }
  }
}
console.log("sentence card: ok");
