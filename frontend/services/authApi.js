export async function getSession() {
  const response = await fetch("/api/auth/session", {
    method: "GET",
    credentials: "same-origin",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Không thể kiểm tra phiên đăng nhập.");
  }

  const data = await response.json();

  return Boolean(data.hasSession);
}
