// Gửi URL trong sitemap thật của haechivn.com tới IndexNow (Bing, Yandex, Seznam, Naver...; Yahoo và DuckDuckGo dùng chỉ mục Bing).
// Mặc định chạy thử. Gửi thật: node scripts/indexnow-submit.mjs --send [--only=/blog]
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const HOST = "haechivn.com";
const args = process.argv.slice(2);
const send = args.includes("--send");
const only = args.find((a) => a.startsWith("--only="))?.slice(7);

// Key = file .txt trong public/ có tên trùng nội dung. Không in key ra log.
const publicDir = join(import.meta.dirname, "..", "public");
const key = readdirSync(publicDir)
  .filter((f) => /^[a-f0-9]{8,128}\.txt$/.test(f))
  .map((f) => f.slice(0, -4))
  .find((name) => readFileSync(join(publicDir, `${name}.txt`), "utf8").trim() === name);
if (!key) throw new Error("Không tìm thấy file key IndexNow trong public/.");

const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1].trim())
  .filter((u) => !only || new URL(u).pathname.startsWith(only));
if (!urls.length) throw new Error("Sitemap không có URL nào khớp.");
console.log(`${urls.length} URL${only ? ` (lọc ${only})` : ""}. Ví dụ:`, urls.slice(0, 5));
if (!send) {
  console.log("Chạy thử, chưa gửi. Thêm --send để gửi.");
  process.exit(0);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${key}.txt`, urlList: urls.slice(0, 10000) }),
});
const meaning = { 200: "đã nhận", 202: "đã nhận, đang kiểm key", 400: "sai định dạng", 403: "key không hợp lệ", 422: "URL không thuộc host", 429: "gửi quá nhiều" };
console.log(`IndexNow: HTTP ${res.status} ${meaning[res.status] ?? ""}`);
if (res.status !== 200 && res.status !== 202) process.exit(1);
