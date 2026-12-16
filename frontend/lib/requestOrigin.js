// Trong output `standalone` của Next (server.js), `request.url` mang origin mà server
// bind (ví dụ http://0.0.0.0:3000) chứ không phải Host của trình duyệt.
//
// Dựng origin từ header Host (và x-forwarded-proto cho giao thức) để kiểm tra CSRF.
// KHÔNG dùng x-forwarded-host vì client có thể tự đặt header đó. Nếu cấu hình
// APP_ORIGIN (origin cố định của site) thì ưu tiên biến đó.
export function getRequestOrigin(request) {
  const configured = (process.env.APP_ORIGIN || "").trim().replace(/\/+$/, "");
  if (configured) return configured;

  const host = request.headers.get("host");
  if (host) {
    const proto = (request.headers.get("x-forwarded-proto") || "http")
      .split(",")[0]
      .trim();
    return `${proto}://${host.split(",")[0].trim()}`;
  }

  return new URL(request.url).origin;
}
