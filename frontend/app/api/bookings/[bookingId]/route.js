import { NextResponse } from "next/server";
import { getRequestOrigin } from "@/lib/requestOrigin";

const BOOKING_SERVICE_URL =
  process.env.BOOKING_SERVICE_URL || "http://localhost:8080";

// Hủy booking đang chờ thanh toán khi người dùng quay lại bước trước.
export async function DELETE(request, { params }) {
  const origin = request.headers.get("origin");
  if (origin !== getRequestOrigin(request)) {
    return NextResponse.json(
      { message: "Nguồn yêu cầu không hợp lệ." },
      { status: 403 },
    );
  }

  const accessToken = request.cookies.get("mtbs_access_token")?.value;
  if (!accessToken) {
    return NextResponse.json(
      { message: "Vui lòng đăng nhập trước khi hủy giao dịch." },
      { status: 401 },
    );
  }

  const { bookingId } = await params;
  if (!/^[1-9]\d*$/.test(bookingId) || !Number.isSafeInteger(Number(bookingId))) {
    return NextResponse.json(
      { message: "Booking ID không hợp lệ." },
      { status: 400 },
    );
  }

  try {
    const response = await fetch(
      `${BOOKING_SERVICE_URL}/api/bookings/${bookingId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
      },
    );

    if (response.ok) {
      return new NextResponse(null, { status: 204 });
    }

    const data = await response.json().catch(() => null);
    const message =
      typeof data?.message === "string" && data.message.trim()
        ? data.message
        : "Không thể hủy giao dịch.";

    return NextResponse.json(
      { message },
      {
        status: response.status,
        headers: { "Cache-Control": "no-store" },
      },
    );
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error.name === "TimeoutError"
            ? "Booking Service phản hồi quá thời gian."
            : "Không thể kết nối Booking Service.",
      },
      { status: error.name === "TimeoutError" ? 504 : 503 },
    );
  }
}
