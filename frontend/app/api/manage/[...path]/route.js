// Cầu nối BFF cho giao diện quản lý: token nằm trong cookie httpOnly nên trình duyệt
// không tự gọi được các API cần Bearer. Route này đọc cookie, kiểm tra vai trò theo
// đúng ma trận quyền của backend rồi mới chuyển tiếp yêu cầu.
//
// Ma trận quyền (khớp SecurityConfig của movie-service và user-service):
//   - Đọc phim/thể loại/rạp/phòng/ghế/suất chiếu: ADMIN và STAFF (nhân viên cần
//     danh sách phim, phòng để lập suất chiếu).
//   - Ghi phim/thể loại/rạp/phòng/ghế: chỉ ADMIN.
//   - Ghi suất chiếu: ADMIN và STAFF.
//   - Người dùng: chỉ ADMIN, chỉ xem và xoá (không lộ các route /internal).
import { NextResponse } from "next/server";
import { getSessionFromRequest } from "@/lib/session";

const MOVIE_SERVICE_URL =
  process.env.MOVIE_SERVICE_URL || "http://localhost:8080";
const USER_SERVICE_URL =
  process.env.USER_SERVICE_URL || "http://localhost:8081";

const NO_STORE = { "Cache-Control": "no-store" };

// Tài nguyên đọc được bởi cả ADMIN và STAFF.
const CONSOLE_RESOURCES = new Set([
  "movies",
  "genres",
  "cinemas",
  "rooms",
  "seats",
  "showtimes",
]);

// Ghi được bởi ADMIN (nhân viên chỉ đọc).
const ADMIN_WRITE_RESOURCES = new Set([
  "movies",
  "genres",
  "cinemas",
  "rooms",
  "seats",
]);

// Ghi được bởi cả ADMIN và STAFF.
const STAFF_WRITE_RESOURCES = new Set(["showtimes"]);

const SAFE_METHODS = new Set(["GET", "HEAD"]);
const SEGMENT_PATTERN = /^[A-Za-z0-9_-]+$/;
const NUMERIC_ID_PATTERN = /^\d+$/;

function canAccess(session, method, segments) {
  const [resource, ...rest] = segments;

  if (resource === "users") {
    if (!session.isAdmin) return false;
    // Danh sách người dùng.
    if (rest.length === 0) return SAFE_METHODS.has(method);
    // Chi tiết hoặc xoá một người dùng; chặn các route /users/internal/**.
    if (rest.length === 1 && NUMERIC_ID_PATTERN.test(rest[0])) {
      return SAFE_METHODS.has(method) || method === "DELETE";
    }
    return false;
  }

  if (!CONSOLE_RESOURCES.has(resource)) return false;
  if (SAFE_METHODS.has(method)) return true;

  if (STAFF_WRITE_RESOURCES.has(resource)) {
    return session.isAdmin || session.isStaff;
  }

  if (ADMIN_WRITE_RESOURCES.has(resource)) {
    return session.isAdmin;
  }

  return false;
}

function errorMessageFor(status) {
  switch (status) {
    case 400:
      return "Dữ liệu gửi lên không hợp lệ.";
    case 401:
      return "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.";
    case 403:
      return "Tài khoản của bạn không có quyền thực hiện thao tác này.";
    case 404:
      return "Không tìm thấy dữ liệu yêu cầu.";
    case 409:
      return "Dữ liệu bị trùng hoặc đang được dữ liệu khác tham chiếu.";
    default:
      return `Máy chủ trả về lỗi (${status}).`;
  }
}

async function forward(request, context) {
  const session = getSessionFromRequest(request);

  if (!session.hasSession) {
    return NextResponse.json(
      { message: "Vui lòng đăng nhập để tiếp tục." },
      { status: 401, headers: NO_STORE },
    );
  }

  if (!session.canManage) {
    return NextResponse.json(
      { message: "Tài khoản của bạn không có quyền truy cập khu vực quản lý." },
      { status: 403, headers: NO_STORE },
    );
  }

  const params = await context.params;
  const segments = (Array.isArray(params?.path) ? params.path : []).map(String);

  if (
    segments.length === 0 ||
    segments.some((segment) => !SEGMENT_PATTERN.test(segment))
  ) {
    return NextResponse.json(
      { message: "Đường dẫn không hợp lệ." },
      { status: 400, headers: NO_STORE },
    );
  }

  const method = request.method.toUpperCase();

  if (!canAccess(session, method, segments)) {
    return NextResponse.json(
      { message: "Tài khoản của bạn không có quyền thực hiện thao tác này." },
      { status: 403, headers: NO_STORE },
    );
  }

  const resource = segments[0];
  const baseUrl =
    resource === "users" ? USER_SERVICE_URL : MOVIE_SERVICE_URL;
  const query = new URL(request.url).searchParams.toString();
  const target = `${baseUrl.replace(/\/+$/, "")}/api/${segments
    .map(encodeURIComponent)
    .join("/")}${query ? `?${query}` : ""}`;

  const accessToken = request.cookies.get("mtbs_access_token")?.value;
  const headers = { Authorization: `Bearer ${accessToken}` };

  let body;
  if (!SAFE_METHODS.has(method)) {
    const text = await request.text();
    if (text) {
      body = text;
      headers["Content-Type"] = "application/json";
    }
  }

  try {
    const response = await fetch(target, {
      method,
      headers,
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });

    if (response.status === 204) {
      return new NextResponse(null, { status: 204, headers: NO_STORE });
    }

    const text = await response.text();
    if (!text) {
      if (!response.ok) {
        return NextResponse.json(
          { message: errorMessageFor(response.status) },
          { status: response.status, headers: NO_STORE },
        );
      }
      return NextResponse.json(
        { status: response.status },
        { status: response.status, headers: NO_STORE },
      );
    }

    let data = null;
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }

    if (!response.ok) {
      // Auth service/gateway có thể trả 401/403 dạng văn bản: chuẩn hoá lại thông điệp.
      const message =
        typeof data?.message === "string" && data.message.trim()
          ? data.message
          : errorMessageFor(response.status);

      return NextResponse.json(
        { message, status: response.status },
        { status: response.status, headers: NO_STORE },
      );
    }

    return NextResponse.json(data ?? {}, {
      status: response.status,
      headers: NO_STORE,
    });
  } catch (error) {
    const timedOut = error?.name === "TimeoutError";
    return NextResponse.json(
      {
        message: timedOut
          ? "Máy chủ phản hồi quá thời gian. Vui lòng thử lại."
          : "Không thể kết nối máy chủ. Vui lòng thử lại sau.",
      },
      { status: timedOut ? 504 : 503, headers: NO_STORE },
    );
  }
}

export async function GET(request, context) {
  return forward(request, context);
}

export async function POST(request, context) {
  return forward(request, context);
}

export async function PUT(request, context) {
  return forward(request, context);
}

export async function PATCH(request, context) {
  return forward(request, context);
}

export async function DELETE(request, context) {
  return forward(request, context);
}
