// Gộp /tmp/blog-vi/batch-*.json vào src/data/blogPosts.ts (thêm object vào cuối mảng BLOG_POSTS).
// Bỏ qua bài đã có slug trong file; kiểm category hợp lệ; in tổng số bài sau khi gộp.
// Chạy: node scripts/merge-blog-posts.mjs [--dry]
import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const dry = process.argv.includes("--dry");
const file = new URL("../src/data/blogPosts.ts", import.meta.url);
const dir = "/tmp/blog-vi";

let src = readFileSync(file, "utf8");
const existing = new Set([...src.matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]));
const cats = new Set([...src.matchAll(/\{ id: "([a-z-]+)", label/g)].map((m) => m[1]));

const posts = [];
for (const f of readdirSync(dir).filter((f) => /^batch-.*\.json$/.test(f)).sort()) {
  for (const p of JSON.parse(readFileSync(`${dir}/${f}`, "utf8"))) {
    if (!cats.has(p.category)) throw new Error(`${f}: category lạ "${p.category}" (${p.slug})`);
    if (existing.has(p.slug)) { console.error("bỏ qua slug đã có: " + p.slug); continue; }
    existing.add(p.slug);
    posts.push(p);
  }
}
if (!posts.length) { console.log("không có bài mới"); process.exit(0); }

// JSON.stringify bọc key trong ngoặc kép; bỏ đi để giữ style file và để các script khác
// đọc được bằng regex `slug: "..."`.
const asTs = (p) => ("  " + JSON.stringify(p, null, 2).replace(/\n/g, "\n  "))
  .replace(/^(\s*)"(\w+)":/gm, "$1$2:");
const block = posts.map(asTs).join(",\n");
// Mảng BLOG_POSTS kết thúc ở "];" đầu tiên sau khai báo; cắt luôn dấu phẩy thừa cuối phần tử cũ.
const start = src.indexOf("export const BLOG_POSTS");
const at = src.indexOf("\n];", start);
if (at < 0) throw new Error("không tìm thấy cuối mảng BLOG_POSTS");
const head = src.slice(0, at).replace(/[\s,]+$/, "");
src = head + ",\n" + block + "\n" + src.slice(at);

if (dry) console.log(`[dry] sẽ thêm ${posts.length} bài, tổng ${existing.size}`);
else {
  writeFileSync(file, src);
  console.log(`đã thêm ${posts.length} bài, tổng ${existing.size}`);
}
