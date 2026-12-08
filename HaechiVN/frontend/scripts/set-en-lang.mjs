// Next chỉ cho đặt lang của <html> ở layout gốc (đang là "vi" cho cả site), mà bản dịch tiếng Anh
// lại là HTML dựng sẵn dưới /en. Sửa thẳng thuộc tính trong file đã export; chạy sau flatten-next-export.
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../out/en", import.meta.url));
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".html") ? [p] : [];
  });

let changed = 0;
for (const file of walk(root)) {
  const html = readFileSync(file, "utf8");
  const next = html.replace(/<html([^>]*?)\slang="vi"/, '<html$1 lang="en"');
  if (next !== html) {
    writeFileSync(file, next);
    changed++;
  }
}
console.log(`set-en-lang: ${changed} tệp /en/*.html đổi sang lang="en"`);
