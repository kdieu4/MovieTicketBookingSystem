// Đọc phiên đăng nhập từ cookie httpOnly và giải mã payload JWT để biết vai trò.
// Chữ ký JWT do backend kiểm tra; ở đây chỉ đọc claim "roles" để ẩn/hiện giao diện,
// còn mọi thao tác ghi vẫn được backend phân quyền lại lần nữa.
import { cookies } from 'next/headers';

const ACCESS_TOKEN_COOKIE = 'mtbs_access_token';

/** Giải mã phần payload của JWT (base64url). Sai định dạng thì trả null. */
export function decodeJwtPayload(token) {
  if (typeof token !== 'string') return null;

  const parts = token.split('.');
  if (parts.length < 2) return null;

  try {
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
    const bytes = Uint8Array.from(atob(padded), (char) => char.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return null;
  }
}

// Claim "roles" do auth-service sinh ra dạng ROLE_ADMIN, ROLE_STAFF, ROLE_CUSTOMER.
// Bỏ tiền tố ROLE_ để phần còn lại của frontend so sánh cho gọn.
function readRoles(payload) {
  const raw = Array.isArray(payload?.roles) ? payload.roles : [];
  const roles = raw
    .map((role) => String(role).trim().toUpperCase())
    .map((role) => (role.startsWith('ROLE_') ? role.slice(5) : role))
    .filter(Boolean);

  return Array.from(new Set(roles));
}

const EMPTY_SESSION = Object.freeze({
  hasSession: false,
  roles: [],
  isAdmin: false,
  isStaff: false,
  canManage: false,
  email: null,
  userId: null,
});

/** Dựng thông tin phiên từ access token (đã hết hạn coi như chưa đăng nhập). */
export function buildSession(accessToken) {
  if (!accessToken) return { ...EMPTY_SESSION };

  const payload = decodeJwtPayload(accessToken);
  if (!payload) return { ...EMPTY_SESSION };

  const exp = Number(payload.exp);
  if (Number.isFinite(exp) && exp * 1000 <= Date.now()) {
    return { ...EMPTY_SESSION };
  }

  const roles = readRoles(payload);
  const isAdmin = roles.includes('ADMIN');
  const isStaff = roles.includes('STAFF');

  return {
    hasSession: true,
    roles,
    isAdmin,
    isStaff,
    canManage: isAdmin || isStaff,
    email: typeof payload.sub === 'string' ? payload.sub : null,
    userId: payload.userId ?? null,
  };
}

/** Phiên của request hiện tại (dùng trong server component / route handler). */
export async function getSession() {
  const cookieStore = await cookies();
  return buildSession(cookieStore.get(ACCESS_TOKEN_COOKIE)?.value);
}

/** Phiên đọc trực tiếp từ NextRequest (dùng trong route handler). */
export function getSessionFromRequest(request) {
  return buildSession(request.cookies.get(ACCESS_TOKEN_COOKIE)?.value);
}
