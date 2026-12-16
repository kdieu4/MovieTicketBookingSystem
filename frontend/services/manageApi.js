// Gọi API quản lý qua BFF /api/manage (cookie httpOnly được server đính kèm token).
// Mọi lỗi trả về ném ApiError kèm status để trang hiển thị thông điệp tiếng Việt.

const MANAGE_BASE = '/api/manage';

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

function buildQuery(params) {
  if (!params) return '';
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') return;
    query.set(key, String(value));
  });
  const text = query.toString();
  return text ? `?${text}` : '';
}

/** path tính từ gốc /api/manage, ví dụ 'movies/12' hay 'users' */
export async function manageRequest(path, { method = 'GET', body, query, signal } = {}) {
  const cleanPath = String(path)
    .split('/')
    .filter(Boolean)
    .map(encodeURIComponent)
    .join('/');

  let response;
  try {
    response = await fetch(`${MANAGE_BASE}/${cleanPath}${buildQuery(query)}`, {
      method,
      headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      credentials: 'same-origin',
      cache: 'no-store',
      signal,
    });
  } catch (error) {
    if (error?.name === 'AbortError') throw error;
    throw new ApiError('Không kết nối được máy chủ. Vui lòng thử lại.', 0);
  }

  if (response.status === 204) return null;

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    // Phiên hết hạn giữa chừng: quay về trang đăng nhập và nhớ trang đang mở.
    if (response.status === 401 && typeof window !== 'undefined') {
      const next = encodeURIComponent(window.location.pathname + window.location.search);
      window.location.href = `/dang-nhap?next=${next}`;
    }
    throw new ApiError(
      data?.message || `Yêu cầu thất bại (${response.status}).`,
      response.status,
    );
  }

  return data;
}

export const manageApi = {
  get: (path, options) => manageRequest(path, { ...options, method: 'GET' }),
  post: (path, body, options) => manageRequest(path, { ...options, method: 'POST', body }),
  put: (path, body, options) => manageRequest(path, { ...options, method: 'PUT', body }),
  remove: (path, options) => manageRequest(path, { ...options, method: 'DELETE' }),
};

/** Danh sách có phân trang của movie-service/user-service đều có dạng này. */
export function toPage(payload, fallbackSize = 0) {
  if (Array.isArray(payload)) {
    return {
      items: payload,
      page: 0,
      size: payload.length,
      total: payload.length,
      totalPages: 1,
    };
  }
  return {
    items: Array.isArray(payload?.content) ? payload.content : [],
    page: Number(payload?.page ?? 0),
    size: Number(payload?.size ?? fallbackSize),
    total: Number(payload?.totalElements ?? 0),
    totalPages: Number(payload?.totalPages ?? 1),
  };
}

/** Danh sách dạng mảng thuần (genres, rooms, seats, showtimes). */
export function toArray(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.content)) return payload.content;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
}

// ---------- Định dạng dùng chung trong khu vực quản lý ----------

const vndFormatter = new Intl.NumberFormat('vi-VN', {
  style: 'currency',
  currency: 'VND',
  maximumFractionDigits: 0,
});

export function formatVND(value) {
  return vndFormatter.format(Number(value) || 0);
}

const TIME_ZONE = 'Asia/Ho_Chi_Minh';

export function formatDateTime(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat('vi-VN', {
    timeZone: TIME_ZONE,
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
}

export function formatDate(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat('vi-VN', {
    timeZone: TIME_ZONE,
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
}

/** 'YYYY-MM-DDTHH:mm' theo giờ Việt Nam để điền vào input datetime-local. */
export function toVietnamInputValue(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const parts = new Intl.DateTimeFormat('sv-SE', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
  return parts.replace(' ', 'T');
}

/** 'YYYY-MM-DDTHH:mm' giờ Việt Nam thành chuỗi OffsetDateTime gửi lên backend. */
export function fromVietnamInputValue(value) {
  if (!value) return null;
  return `${value}:00+07:00`;
}

/** Ngày 'YYYY-MM-DD' theo giờ Việt Nam, lệch offsetDays ngày so với hôm nay. */
export function vietnamDateString(offsetDays = 0) {
  const date = new Date(Date.now() + offsetDays * 86400000);
  return toVietnamInputValue(date.toISOString()).slice(0, 10);
}

/** Dịch một ngày 'YYYY-MM-DD' thêm days ngày (giữ đúng múi giờ Việt Nam). */
export function shiftDateString(dateString, days) {
  const base = new Date(`${dateString}T00:00:00+07:00`);
  if (Number.isNaN(base.getTime())) return dateString;
  return toVietnamInputValue(new Date(base.getTime() + days * 86400000).toISOString()).slice(0, 10);
}

/** Nhãn ngày dễ đọc: 'Thứ Ba, 16/12/2026'. */
export function formatDateLabel(dateString) {
  const date = new Date(`${dateString}T00:00:00+07:00`);
  if (Number.isNaN(date.getTime())) return dateString || '—';
  return new Intl.DateTimeFormat('vi-VN', {
    timeZone: TIME_ZONE,
    weekday: 'long',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
}
