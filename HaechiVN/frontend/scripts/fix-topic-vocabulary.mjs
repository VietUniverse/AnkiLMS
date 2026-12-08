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

// ---------- 3b. từ nhiều nghĩa: tách mỗi nghĩa thành một cụm có ngữ cảnh ----------
// [từ gốc, [[cụm Hàn, nghĩa Việt], ...]] - dòng đầu giữ id cũ, các dòng sau lấy id mới.
const SPLIT = [
  ["두다", [
    ["책을 책상 위에 두다", "đặt sách lên bàn"],
    ["우산을 회사에 두고 왔다", "để quên ô ở công ty"],
    ["그 일을 마음에 두다", "để việc đó trong lòng"],
    ["장기를 두다", "đánh cờ tướng"],
    ["거리를 두다", "giữ khoảng cách"],
    ["직원을 두다", "có, thuê nhân viên"],
  ]],
  ["무너지다", [
    ["담이 무너지다", "bức tường đổ sập"],
    ["나라가 무너지다", "quốc gia sụp đổ"],
    ["계획이 무너지다", "kế hoạch đổ bể"],
    ["그는 충격에 무너졌다", "anh ấy khuỵu xuống vì sốc"],
  ]],
  ["국수를 먹다", [
    ["점심에 국수를 먹었다", "bữa trưa đã ăn mì"],
    ["친구가 국수를 먹였다", "bạn tôi mời ăn tiệc cưới"],
  ]],
  ["도도하다", [
    ["그녀는 도도한 태도를 보였다", "cô ấy tỏ thái độ kiêu ngạo"],
    ["강물이 도도하게 흘렀다", "nước sông chảy cuồn cuộn"],
  ]],
  ["갖다", [
    ["우산을 갖다 주세요", "làm ơn mang ô đến cho tôi"],
    ["상자를 갖다 놓았다", "đã mang đặt cái hộp xuống"],
    ["쓰레기를 갖다 버렸다", "đã đem rác đi vứt"],
  ]],
  ["기원", [
    ["기원전 2333년", "năm 2333 trước công nguyên"],
    ["문명의 기원", "nguồn gốc của văn minh"],
    ["무병장수를 기원하다", "cầu mong sống lâu mạnh khoẻ"],
  ]],
];
const allIds = new Set(course.units.flatMap((u) => u.words).map((w) => String(w[0])));
let splitAdded = 0;
for (const unit of course.units) {
  const next = [];
  for (const w of unit.words) {
    const hit = SPLIT.find(([ko]) => w[1] === ko);
    if (!hit) { next.push(w); continue; }
    hit[1].forEach(([phrase, meaning], i) => {
      const row = [...w];
      row[1] = phrase;
      row[2] = meaning;
      if (i > 0) {
        let id = Number(w[0]) * 100 + i;
        while (allIds.has(String(id))) id++;
        allIds.add(String(id));
        row[0] = id;
        splitAdded++;
      }
      next.push(row);
    });
  }
  unit.words = next;
}




// ---------- 3d. lỗi chính tả trong tiêu đề/ từ tiếng Hàn ----------
const KO_FIXES = [["우제국", "우체국"]];
for (const unit of course.units) {
  unit.title = KO_FIXES.reduce((t, [from, to]) => t.replaceAll(from, to), unit.title);
  for (const w of unit.words) if (w[1] === "우제국") w[1] = "우체국";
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
  if (hits.length >= 2) return { score: hits.reduce((a, b) => a + b, 0) / hits.length, by: "nikl", n: hits.length };
  const tags = unit.words.map((w) => tagLevel(w[6])).filter((v) => v > 0);
  return { score: tags.length ? tags.reduce((a, b) => a + b, 0) / tags.length : 4, by: "tag", n: tags.length };
};
// ---------- 3c. 8 bộ thẻ con lớn, mỗi bộ chứa các chủ đề nhỏ ----------
// Tên nhóm đánh số 01..08; chủ đề đánh số lại từ 01 trong từng nhóm.
const GROUPS = [
  ["01. Giao tiếp hằng ngày", ["인사", "소개", "부탁", "예절", "몸짓", "일과", "가정"]],
  ["02. Ăn uống và mua sắm", ["음식", "주문", "요리", "쇼핑", "교환", "의상"]],
  ["03. Đi lại, chỗ ở, du lịch", ["교통", "위치", "부동산", "도시", "여행", "공항", "호텔"]],
  ["04. Giấy tờ – hành chính", ["은행", "우체국", "분실물"]],
  ["05. Dịch vụ đời sống", ["세탁소", "수리센터", "고객센터"]],
  ["06. Sức khoẻ và cơ thể", ["병원", "건강", "신체", "감정", "운동"]],
  ["07. Học tập và công việc", ["교육", "도서관", "컴퓨터", "계획", "조사"]],
  ["08. Văn hoá – giải trí", ["풍습", "방송", "공연", "예술", "역사", "스포츠"]],
  ["09. Con người – ngoại hình", ["외모", "미용실", "연애", "성격"]],
  ["10. Tự nhiên", ["날씨", "식물", "동물"]],
  ["11. Xã hội và chủ đề khó", ["경제", "사회 문제", "사회-정치", "사건", "과학", "재난", "방사"]],
];
const headOf = (title) => title.replace(/^\d+\.\s*/, "").split(" - ")[0].trim();
const groupOf = (unit) => {
  const head = headOf(unit.title);
  const hit = GROUPS.find(([, heads]) => heads.some((h) => head === h || head.startsWith(h)));
  return hit ? hit[0] : null;
};
const ungrouped = course.units.filter((u) => !groupOf(u));
if (ungrouped.length) throw new Error("chủ đề chưa có nhóm: " + ungrouped.map((u) => u.title).join(", "));
const ordered = [];
for (const [name] of GROUPS) {
  const members = course.units.filter((u) => groupOf(u) === name);
  members.sort((a, b) => difficulty(a).score - difficulty(b).score || a.words.length - b.words.length);
  members.forEach((u, i) => {
    u.group = name;
    u.title = `${String(i + 1).padStart(2, "0")}. ${headOf(u.title)}${u.title.includes(" - ") ? " - " + u.title.split(" - ").slice(1).join(" - ").replace(/^\d+\.\s*/, "") : ""}`;
    ordered.push(u);
  });
}
course.units = ordered;

const scored = ordered.map((unit) => ({ unit, ...difficulty(unit) }));

const total = course.units.reduce((n, u) => n + u.words.length, 0);
console.log(`NFC ${nfcFixed} chuỗi | chính tả ${typoFixed} nghĩa | cụm ngữ cảnh ${phraseFixed} dòng | tách nghĩa +${splitAdded} | ${course.units.length} chủ đề | ${total} từ`);
for (const [name] of GROUPS) {
  const members = scored.filter(({ unit }) => unit.group === name);
  console.log(`${name} (${members.length} chủ đề, ${members.reduce((n, m) => n + m.unit.words.length, 0)} từ)`);
  members.forEach(({ unit, by, score }) => console.log(`   ${unit.title}  [${by} ${score.toFixed(2)}]`));
}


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
  const longs = words.filter((w) => String(w[2]).length > 120);
  if (longs.length) bad.push(`${longs.length} nghĩa còn >120 ký tự`);
  const groups = [...new Set(units.map((u) => u.group))];
  if (groups.length !== 11) bad.push(`số nhóm ${groups.length}`);
  for (const g of groups) {
    const members = units.filter((u) => u.group === g);
    const numbered = members.every((u, i) => u.title.startsWith(String(i + 1).padStart(2, "0") + ". "));
    if (!numbered) bad.push(`nhóm ${g} chưa đánh số liền mạch`);
  }
  for (const g of groups) {
    const order = units.filter((u) => u.group === g).map((u) => difficulty(u).score);
    if (order.some((v, i) => i && v < order[i - 1] - 0.001)) bad.push(`nhóm ${g} chưa sắp dễ -> khó`);
  }
  for (const [ko, , phrase] of PHRASES) {
    if (!words.some((w) => w[1] === phrase)) bad.push(`thiếu cụm ${phrase} (${ko})`);
  }
  for (const [ko, senses] of SPLIT) {
    const missing = senses.filter(([phrase]) => !words.some((w) => w[1] === phrase)).map(([p]) => p);
    if (missing.length) bad.push(`${ko} thiếu cụm: ${missing.join(", ")}`);
  }
  console.log(bad.length ? "LỖI: " + bad.join("; ") : `OK: ${units.length} chủ đề, ${words.length} từ, NFC sạch, chính tả sạch, đã đánh số và sắp dễ -> khó`);
  process.exit(bad.length ? 1 : 0);
}

if (!dry) {
  // File gốc là JSON nén 1 dòng; giữ nén để không phình 3x.
  writeFileSync(file, JSON.stringify(data));
  console.log("đã ghi public/data/course-vocabulary.json");
}
