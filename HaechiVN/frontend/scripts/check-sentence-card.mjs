// Tự kiểm phần tách câu và chấm ô điền của thẻ câu mẫu ngữ pháp: node scripts/check-sentence-card.mjs
import assert from "node:assert/strict";
import { splitSentence, sentenceAnswers, isAnswerRight, sentenceAnswerKey, normAnswer } from "../src/lib/sentenceCard.ts";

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
console.log("sentence card: ok");
