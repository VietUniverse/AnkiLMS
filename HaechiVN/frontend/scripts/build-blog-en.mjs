// Sinh src/data/blogPostsEn.ts từ các file dịch /tmp/blog-en/batch-*.json.
// Chạy: node scripts/build-blog-en.mjs
import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const dir = "/tmp/blog-en";
const src = readFileSync(new URL("../src/data/blogPosts.ts", import.meta.url), "utf8");
const viSlugs = [...src.matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]);

const files = readdirSync(dir).filter((f) => /^batch-.*\.json$/.test(f));
if (!files.length) {
  console.error("không có batch nào trong " + dir);
  process.exit(1);
}

const merged = new Map();
for (const f of files) {
  const list = JSON.parse(readFileSync(`${dir}/${f}`, "utf8"));
  for (const post of list) merged.set(post.slug, post);
}

const missing = viSlugs.filter((s) => !merged.has(s));
if (missing.length) {
  console.error("thiếu bản dịch cho: " + missing.join(", "));
  process.exit(1);
}

// Kiểm hình dạng: số mục/số đoạn phải khớp bản Việt để không mất nội dung khi dịch.
const grab = (slug) => {
  const at = src.indexOf(`slug: "${slug}"`);
  const start = src.lastIndexOf("{", at);
  let depth = 0;
  for (let i = start; i < src.length; i++) {
    if (src[i] === "{") depth++;
    else if (src[i] === "}" && --depth === 0) return src.slice(start, i + 1);
  }
  return "";
};
const problems = [];
for (const slug of viSlugs) {
  const literal = grab(slug).replace(/sources:\s*\[[\s\S]*?\],/g, "");
  const vi = Function(`"use strict"; return (${literal});`)();
  const en = merged.get(slug);
  if (vi.sections.length !== en.sections.length) problems.push(`${slug}: số mục ${en.sections.length} ≠ ${vi.sections.length}`);
  vi.sections.forEach((sec, i) => {
    const enSec = en.sections[i];
    if (!enSec) return;
    if (sec.paragraphs.length !== enSec.paragraphs.length) problems.push(`${slug} mục ${i}: số đoạn ${enSec.paragraphs.length} ≠ ${sec.paragraphs.length}`);
    if (Boolean(sec.table) !== Boolean(enSec.table)) problems.push(`${slug} mục ${i}: lệch bảng`);
    else if (sec.table) {
      if (sec.table.rows.length !== enSec.table.rows.length) problems.push(`${slug} mục ${i}: số dòng bảng lệch`);
      sec.table.rows.forEach((row, r) => {
        if (row.length !== (enSec.table.rows[r] ?? []).length) problems.push(`${slug} mục ${i} dòng ${r}: số ô lệch`);
      });
    }
  });
  if ((vi.faq?.length ?? 0) !== (en.faq?.length ?? 0)) problems.push(`${slug}: số FAQ ${en.faq?.length ?? 0} ≠ ${vi.faq?.length ?? 0}`);
  const viChars = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
  const walk = (node, path) => {
    if (typeof node === "string") {
      if (viChars.test(node)) problems.push(`${slug} ${path}: còn chữ tiếng Việt: ${node.slice(0, 60)}`);
    } else if (Array.isArray(node)) node.forEach((v, i) => walk(v, `${path}[${i}]`));
    else if (node && typeof node === "object") for (const [k, v] of Object.entries(node)) walk(v, `${path}.${k}`);
  };
  walk({ title: en.title, description: en.description, sections: en.sections, faq: en.faq }, "");
}
if (problems.length) {
  console.error("BẢN DỊCH CHƯA ĐẠT:\n" + problems.slice(0, 40).join("\n"));
  process.exit(1);
}

const body = viSlugs
  .map((slug) => {
    // Chỉ giữ phần chữ nghĩa; category/date/author/sources/cta lấy từ bản Việt.
    const en = merged.get(slug);
    const rest = { title: en.title, description: en.description, sections: en.sections, faq: en.faq };
    return `  ${JSON.stringify(slug)}: ${JSON.stringify(rest, null, 2).split("\n").join("\n  ")},`;
  })
  .join("\n");

const out = `// BẢN DỊCH TIẾNG ANH của blog. Máy sinh từ /tmp/blog-en/*.json bằng \`node scripts/build-blog-en.mjs\`.
// Sửa bản dịch: sửa file JSON rồi chạy lại script; đừng sửa tay file này.
// Ngày, tác giả, danh mục, nguồn, nút CTA dùng chung với bản Việt trong blogPosts.ts.
import type { BlogFaq, BlogSection } from "./blogPosts";

export interface BlogPostEn {
  title: string;
  description: string;
  sections: BlogSection[];
  faq?: BlogFaq[];
}

export const BLOG_POSTS_EN: Record<string, BlogPostEn> = {
${body}
};

export const blogPostEnBySlug = (slug: string): BlogPostEn | undefined => BLOG_POSTS_EN[slug];
`;

writeFileSync(new URL("../src/data/blogPostsEn.ts", import.meta.url), out);
console.log(`đã ghi src/data/blogPostsEn.ts — ${viSlugs.length} bài`);
