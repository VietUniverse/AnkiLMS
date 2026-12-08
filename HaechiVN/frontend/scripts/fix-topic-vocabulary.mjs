// Dọn bộ "TỪ VỰNG THEO CHỦ ĐỀ (TOPIK)" trong public/data/course-vocabulary.json:
//   1. Chuẩn hoá Unicode NFC (13 nghĩa đang ở dạng NFD, dấu tách rời).
//   2. Sửa lỗi chính tả tiếng Việt đã phát hiện.
//   3. 선반 / 반전: đổi chữ Hàn thành cụm có ngữ cảnh (mỗi nghĩa một cụm).
//   4. Sắp 56 chủ đề từ dễ đến khó (băng TOPIK NIKL khi khớp >= 3 từ, không thì
//      theo tag cấp của thẻ) rồi đánh số 01..56.
// Chạy: node scripts/fix-topic-vocabulary.mjs [--dry]
import { readFileSync, writeFileSync } from "node:fs";

const dry = process.argv.includes("--dry");
const checkOnly = process.argv.includes("--check");
const file = new URL("../public/data/course-vocabulary.json", import.meta.url);
const nikl = JSON.parse(readFileSync(new URL("../src/data/topikCuratedDecks.json", import.meta.url), "utf8"));
const data = JSON.parse(readFileSync(file, "utf8"));
const course = data.decks.flatMap((g) => g.courses).find((c) => c.id === "topic-vocabulary");
if (!course) throw new Error("không thấy course topic-vocabulary");

// ---------- 1. NFC ----------
let nfcFixed = 0;
// Sửa tại chỗ: giữ nguyên tham chiếu tới course.units dùng ở dưới.
const walk = (node) => {
  if (Array.isArray(node)) {
    node.forEach((v, i) => {
      if (typeof v === "string") {
        const n = v.normalize("NFC");
        if (n !== v) { node[i] = n; nfcFixed++; }
      } else walk(v);
    });
    return;
  }
  if (node && typeof node === "object") {
    for (const [k, v] of Object.entries(node)) {
      if (typeof v === "string") {
        const n = v.normalize("NFC");
        if (n !== v) { node[k] = n; nfcFixed++; }
      } else walk(v);
    }
  }
};
walk(data);

// ---------- 2. chính tả ----------
const TYPOS = [
  [/\bkhỏe\b/g, "khoẻ"],
  [/\bvể\b/g, "về"],
  [/sụp đỗ/g, "sụp đổ"],
  [/\s+;/g, ";"],
  [/\s{2,}/g, " "],
];
let typoFixed = 0;
const fixTypos = (s) => {
  if (typeof s !== "string") return s;
  let out = s;
  for (const [re, to] of TYPOS) out = out.replace(re, to);
  out = out.trim().replace(/[;,]$/, "");
  if (out !== s) typoFixed++;
  return out;
};
for (const unit of course.units) for (const w of unit.words) w[2] = fixTypos(w[2]);

// ---------- 3. cụm có ngữ cảnh: [từ, nghĩa hiện tại, từ mới, nghĩa mới] ----------
const PHRASES = [
  ["선반", "máy tiện", "선반으로 쇠붙이를 깎다", "tiện kim loại bằng máy tiện"],
  ["선반", "giá đỡ, kệ", "선반에 책을 올려놓다", "đặt sách lên giá, kệ"],
  ["반전", "phản chiến", "반전 시위가 열렸다", "đã diễn ra biểu tình phản chiến"],
  ["반전", "sự đảo ngược, cú lật ngược (tình tiết)", "영화의 반전이 인상적이다", "cú lật ngược của phim gây ấn tượng"],
];
let phraseFixed = 0;
for (const unit of course.units) {
  for (const w of unit.words) {
    const hit = PHRASES.find(([ko, vi]) => w[1] === ko && String(w[2]).includes(vi));
    if (!hit) continue;
    w[1] = hit[2];
    w[2] = hit[3];
    phraseFixed++;
  }
}

// ---------- 4. sắp chủ đề dễ -> khó ----------
const norm = (s) => String(s ?? "").normalize("NFC").replace(/\s+/g, "").trim();
const bandOf = new Map();
for (const deck of nikl) {
  const m = /^topik-vocab-level(\d)-(\d)$/.exec(deck.id);
  if (!m) continue;
  const band = Number(m[1]) === 1 ? 1.5 : Number(m[1]) === 3 ? 3.5 : 5.5;
  for (const card of deck.cards ?? []) {
    const k = norm(card.frontText ?? card.frontHtml ?? "");
    if (k && !bandOf.has(k)) bandOf.set(k, band);
  }
}
const tagLevel = (s) => Number(/\d/.exec(String(s ?? ""))?.[0]) || 0;
const difficulty = (unit) => {
  const hits = unit.words.map((w) => bandOf.get(norm(w[1]))).filter((v) => v !== undefined);
  if (hits.length >= 3) return { score: hits.reduce((a, b) => a + b, 0) / hits.length, by: "nikl", n: hits.length };
  const tags = unit.words.map((w) => tagLevel(w[6])).filter((v) => v > 0);
  return { score: tags.length ? tags.reduce((a, b) => a + b, 0) / tags.length : 4, by: "tag", n: tags.length };
};
const scored = course.units.map((unit) => ({ unit, ...difficulty(unit) }));
scored.sort((a, b) => a.score - b.score || a.unit.title.localeCompare(b.unit.title));
course.units = scored.map(({ unit }, i) => {
  unit.title = `${String(i + 1).padStart(2, "0")}. ${unit.title.replace(/^\d+\.\s*/, "")}`;
  return unit;
});

const total = course.units.reduce((n, u) => n + u.words.length, 0);
console.log(`NFC ${nfcFixed} chuỗi | chính tả ${typoFixed} nghĩa | cụm ngữ cảnh ${phraseFixed} dòng | ${course.units.length} chủ đề | ${total} từ`);
console.log("10 chủ đề đầu:");
scored.slice(0, 10).forEach(({ unit, by, score, n }) => console.log(`  ${unit.title}  [${by} ${score.toFixed(2)}, ${n} từ]`));
console.log("3 chủ đề cuối:");
scored.slice(-3).forEach(({ unit, by, score }) => console.log(`  ${unit.title}  [${by} ${score.toFixed(2)}]`));

if (checkOnly) {
  // Kiểm dữ liệu đã dọn: chạy `node scripts/fix-topic-vocabulary.mjs --check`.
  const units = course.units;
  const words = units.flatMap((u) => u.words);
  const bad = [];
  const nfd = words.filter((w) => String(w[2]).normalize("NFC") !== String(w[2]));
  if (nfd.length) bad.push(`${nfd.length} nghĩa chưa NFC`);
  if (words.some((w) => /\bkhỏe\b|\bvể\b|sụp đỗ/.test(String(w[2])))) bad.push("còn lỗi chính tả");
  if (words.some((w) => !String(w[2]).trim())) bad.push("còn nghĩa rỗng");
  const ids = words.map((w) => String(w[0]));
  if (new Set(ids).size !== ids.length) bad.push("id trùng");
  if (units.length !== 56) bad.push(`số chủ đề ${units.length}`);
  const numbered = units.every((u, i) => u.title.startsWith(String(i + 1).padStart(2, "0") + ". "));
  if (!numbered) bad.push("chủ đề chưa đánh số liền mạch");
  const order = units.map((u) => difficulty(u).score);
  if (order.some((v, i) => i && v < order[i - 1] - 0.001)) bad.push("chủ đề chưa sắp dễ -> khó");
  for (const [ko, , phrase] of PHRASES) {
    if (!words.some((w) => w[1] === phrase)) bad.push(`thiếu cụm ${phrase} (${ko})`);
  }
  console.log(bad.length ? "LỖI: " + bad.join("; ") : `OK: ${units.length} chủ đề, ${words.length} từ, NFC sạch, chính tả sạch, đã đánh số và sắp dễ -> khó`);
  process.exit(bad.length ? 1 : 0);
}

if (!dry) {
  // File gốc là JSON nén 1 dòng; giữ nén để không phình 3x.
  writeFileSync(file, JSON.stringify(data));
  console.log("đã ghi public/data/course-vocabulary.json");
}
