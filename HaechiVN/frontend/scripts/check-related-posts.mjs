// Tự kiểm hàm chọn bài liên quan: node scripts/check-related-posts.mjs
import assert from "node:assert/strict";
import { BLOG_POSTS, relatedPostSlugs } from "../src/data/blogPosts.ts";
import { BLOG_POSTS_EN } from "../src/data/blogPostsEn.ts";

for (const post of BLOG_POSTS) {
  const rel = relatedPostSlugs(post.slug);
  assert.equal(rel.length, 4, post.slug);
  assert.ok(!rel.includes(post.slug), `${post.slug} tự trỏ về chính nó`);
  assert.equal(new Set(rel).size, 4, `${post.slug} trùng bài`);
  assert.deepEqual(rel, relatedPostSlugs(post.slug), `${post.slug} không ổn định`);
  const en = relatedPostSlugs(post.slug, 4, (s) => Boolean(BLOG_POSTS_EN[s]));
  assert.ok(en.every((s) => BLOG_POSTS_EN[s]), `${post.slug} trỏ tới bài chưa có bản Anh`);
}
assert.deepEqual(relatedPostSlugs("khong-co-bai-nay"), []);
// Bài TOPIK 1 phải gợi ý bài TOPIK, không gợi ý bài học bổng.
assert.ok(relatedPostSlugs("topik-1-la-gi").every((s) => s.includes("topik")), String(relatedPostSlugs("topik-1-la-gi")));
console.log("ok", BLOG_POSTS.length, "bài");
for (const s of ["topik-1-la-gi", "chi-phi-du-hoc-han-quoc", "ngu-phap-tieng-han-so-cap", "gks-dai-hoc-han-quoc"]) console.log(s, "→", relatedPostSlugs(s).join(", "));
