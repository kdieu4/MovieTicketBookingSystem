// Trong output `standalone` của Next (server.js), `request.url` mang origin mà server
// bind (ví dụ http://0.0.0.0:3000) chứ không phải Host của trình duyệt. Dựng origin từ
// header để kiểm tra CSRF vẫn đúng khi chạy container.
export function getRequestOrigin(request) {
  const host =
    request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (host) {
    const proto = (request.headers.get("x-forwarded-proto") || "http")
      .split(",")[0]
      .trim();
    return `${proto}://${host.split(",")[0].trim()}`;
  }
  return new URL(request.url).origin;
}
