// Ghi public/version.json mỗi lần build: trang đang mở so với file này để biết đã có bản mới (xem UpdateNotice).
import { writeFileSync } from "node:fs";
writeFileSync(new URL("../public/version.json", import.meta.url), JSON.stringify({ version: Date.now().toString(36) }) + "\n");
