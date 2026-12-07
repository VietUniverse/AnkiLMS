// Kiểm tra /api/auth/check-email: chặn email sai, trả đúng hình dạng cho email hợp lệ.
// Chạy: node scripts/check-login-email.mjs [baseUrl]   (mặc định http://localhost:3000)
const base = process.argv[2] || "http://localhost:3000";

const post = (body) =>
  fetch(`${base}/api/auth/check-email`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: base },
    body: JSON.stringify(body),
  });

const cases = [
  { name: "email sai định dạng", body: { email: "khong-phai-email" }, expect: 400 },
  { name: "thiếu email", body: {}, expect: 400 },
  { name: "email hợp lệ (có hoặc không có tài khoản)", body: { email: "check-login-email@example.com" }, expect: 200 },
];

let failed = 0;
for (const c of cases) {
  const res = await post(c.body);
  const data = await res.json().catch(() => ({}));
  const okStatus = res.status === c.expect;
  const okShape = c.expect !== 200 || (typeof data.exists === "boolean" && typeof data.hasPassword === "boolean");
  if (!okStatus || !okShape) {
    failed++;
    console.error(`FAIL ${c.name}: status=${res.status} (cần ${c.expect}), body=${JSON.stringify(data)}`);
  } else {
    console.log(`ok   ${c.name} → ${res.status} ${JSON.stringify(data)}`);
  }
}

if (failed) process.exit(1);
console.log("check-login-email: 3/3 ok");
