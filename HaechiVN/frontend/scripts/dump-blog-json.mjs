// Xuất các bài blog (theo slug) ra JSON để dịch sang tiếng Anh.
// Dùng: node scripts/dump-blog-json.mjs <slug> [slug...] > /tmp/out.json
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../src/data/blogPosts.ts", import.meta.url), "utf8");
const slugs = process.argv.slice(2);
if (!slugs.length) {
  console.error("thiếu slug");
  process.exit(1);
}

// Tách từng object bài: từ `slug: "<slug>"` lùi về `{` mở đầu, tiến tới `\n  },` đóng.
const grab = (slug) => {
  const at = src.indexOf(`slug: "${slug}"`);
  if (at < 0) throw new Error(`không thấy slug ${slug}`);
  const start = src.lastIndexOf("{", at);
  let depth = 0;
  let end = start;
  for (let i = start; i < src.length; i++) {
    if (src[i] === "{") depth++;
    else if (src[i] === "}") {
      depth--;
      if (depth === 0) { end = i + 1; break; }
    }
  }
  return src.slice(start, end);
};

const out = slugs.map((slug) => {
  const literal = grab(slug);
  // Object trong file là TS hợp lệ nhưng có ref SOURCES.*: bỏ qua, ta chỉ cần nội dung chữ.
  const cleaned = literal.replace(/sources:\s*\[[\s\S]*?\],/g, "");
  const value = Function(`"use strict"; return (${cleaned.replace(/category: "([a-z-]+)"/g, 'category: "$1"')});`)();
  return { slug, title: value.title, description: value.description, sections: value.sections, faq: value.faq ?? [] };
});

console.log(JSON.stringify(out, null, 2));
