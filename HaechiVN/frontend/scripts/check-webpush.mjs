// Self-check cho functions/api/_webpush.ts: push rỗng gửi đúng header VAPID và chữ ký ES256 hợp lệ.
// Chạy: node scripts/check-webpush.mjs (Node 24 tự bỏ kiểu TypeScript khi import file .ts).
import assert from "node:assert/strict";
import crypto from "node:crypto";
import http from "node:http";
import { sendEmptyPush } from "../functions/api/_webpush.ts";

const { publicKey, privateKey } = crypto.generateKeyPairSync("ec", { namedCurve: "prime256v1" });
const pub = Buffer.from(publicKey.export({ format: "der", type: "spki" }).subarray(-65)).toString("base64url");
const env = { DB: null, VAPID_PUBLIC_KEY: pub, VAPID_PRIVATE_KEY: privateKey.export({ format: "jwk" }).d, VAPID_SUBJECT: "mailto:test@example.com" };

let seen;
let status = 201;
const server = http.createServer((req, res) => { seen = req; res.statusCode = status; res.end(); });
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const endpoint = `http://127.0.0.1:${server.address().port}/push/abc`;

assert.equal(await sendEmptyPush(env, endpoint), true);
assert.equal(seen.method, "POST");
assert.equal(seen.headers["content-length"], "0");
assert.equal(seen.headers.ttl, "21600");
const match = /^vapid t=([^,]+), k=(.+)$/.exec(seen.headers.authorization);
assert.ok(match, "thiếu header vapid");
assert.equal(match[2], pub);
const [h, c, s] = match[1].split(".");
const claims = JSON.parse(Buffer.from(c, "base64url").toString());
assert.equal(claims.aud, new URL(endpoint).origin);
assert.equal(claims.sub, "mailto:test@example.com");
assert.ok(claims.exp > Date.now() / 1000);
const ok = crypto.verify("sha256", Buffer.from(`${h}.${c}`), { key: publicKey, dsaEncoding: "ieee-p1363" }, Buffer.from(s, "base64url"));
assert.ok(ok, "chữ ký VAPID sai");

status = 410;
assert.equal(await sendEmptyPush(env, endpoint), false, "410 phải báo đăng ký hết hạn");
status = 500;
await assert.rejects(() => sendEmptyPush(env, endpoint));

server.close();
console.log("check-webpush: OK");
