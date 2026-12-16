export async function getSessionInfo() {
  const response = await fetch("/api/auth/session", {
    method: "GET",
    credentials: "same-origin",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Không thể kiểm tra phiên đăng nhập.");
  }

  const data = await response.json();

  return {
    hasSession: Boolean(data.hasSession),
    roles: Array.isArray(data.roles) ? data.roles : [],
    isAdmin: Boolean(data.isAdmin),
    isStaff: Boolean(data.isStaff),
    canManage: Boolean(data.canManage),
    email: data.email ?? null,
  };
}

export async function getSession() {
  const info = await getSessionInfo();
  return info.hasSession;
}
