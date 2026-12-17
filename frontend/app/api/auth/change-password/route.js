import { NextResponse } from "next/server";
import { getRequestOrigin } from "@/lib/requestOrigin";

const AUTH_SERVICE_URL =
  process.env.AUTH_SERVICE_URL || "http://localhost:8080";

const NO_STORE = { "Cache-Control": "no-store" };
const PASSWORD_RE = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

export async function POST(request) {
  const origin = request.headers.get("origin");

  if (origin !== getRequestOrigin(request)) {
    return NextResponse.json(
      { message: "Nguồn yêu cầu không hợp lệ." },
      { status: 403, headers: NO_STORE },
    );
  }

  const accessToken = request.cookies.get("mtbs_access_token")?.value;

  if (!accessToken) {
    return NextResponse.json(
      { message: "Vui lòng đăng nhập để đổi mật khẩu." },
      { status: 401, headers: NO_STORE },
    );
  }

  let payload;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Dữ liệu đổi mật khẩu không hợp lệ." },
      { status: 400, headers: NO_STORE },
    );
  }

  const currentPassword =
    typeof payload?.currentPassword === "string" ? payload.currentPassword : "";
  const newPassword =
    typeof payload?.newPassword === "string" ? payload.newPassword : "";
  const confirmPassword =
    typeof payload?.confirmPassword === "string" ? payload.confirmPassword : "";

  if (!currentPassword || !newPassword || !confirmPassword) {
    return NextResponse.json(
      { message: "Vui lòng nhập đầy đủ mật khẩu hiện tại và mật khẩu mới." },
      { status: 400, headers: NO_STORE },
    );
  }

  if (!PASSWORD_RE.test(newPassword)) {
    return NextResponse.json(
      { message: "Mật khẩu mới cần ít nhất 8 ký tự, gồm chữ hoa, chữ thường và số." },
      { status: 400, headers: NO_STORE },
    );
  }

  if (newPassword !== confirmPassword) {
    return NextResponse.json(
      { message: "Mật khẩu xác nhận không khớp." },
      { status: 400, headers: NO_STORE },
    );
  }

  try {
    const response = await fetch(`${AUTH_SERVICE_URL}/users/me/change-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ currentPassword, newPassword, confirmPassword }),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });

    const result = await response.json().catch(() => ({}));
    const backendStatus = result.status ?? response.status;

    if (!response.ok || backendStatus >= 400) {
      const status =
        backendStatus >= 400 && backendStatus <= 599 ? backendStatus : 502;
      console.error("[auth/change-password]", status, result.message);

      return NextResponse.json(
        {
          message:
            status === 401
              ? "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại."
              : result.message || "Không đổi được mật khẩu. Vui lòng thử lại.",
        },
        { status, headers: NO_STORE },
      );
    }

    return NextResponse.json(
      { message: "Đổi mật khẩu thành công." },
      { status: 200, headers: NO_STORE },
    );
  } catch {
    return NextResponse.json(
      { message: "Hiện không thể đổi mật khẩu. Vui lòng thử lại sau." },
      { status: 503, headers: NO_STORE },
    );
  }
}
