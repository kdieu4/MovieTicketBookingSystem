// Số liệu kinh doanh cho trang Tổng quan (chỉ ADMIN).
// Gộp từ các API sẵn có, không cần sửa booking-service/payment-service:
//   - GET /api/bookings?page=&size=  (ADMIN thấy tất cả đơn) → doanh thu, số vé, trạng thái
//   - GET /api/showtimes/{id}        → suất chiếu của từng đơn đã thanh toán (ra phim, rạp)
//   - GET /api/movies, /api/cinemas  → tên phim, tên rạp
// Kết quả được giữ trong bộ nhớ 3 phút vì mỗi lần tính cần khá nhiều truy vấn.
import { NextResponse } from 'next/server';
import { getSessionFromRequest } from '@/lib/session';

const BOOKING_SERVICE_URL =
  process.env.BOOKING_SERVICE_URL || 'http://localhost:8080';
const MOVIE_SERVICE_URL =
  process.env.MOVIE_SERVICE_URL || 'http://localhost:8080';

const NO_STORE = { 'Cache-Control': 'no-store' };
const CACHE_TTL_MS = 3 * 60 * 1000;
// booking-service giới hạn 50 đơn mỗi trang; các trang được tải song song
// vì mỗi trang mất vài giây (dịch vụ tra ghế của từng đơn).
const BOOKING_PAGE_SIZE = 50;
const MAX_BOOKING_PAGES = 20;
const SHOWTIME_CONCURRENCY = 12;
const TOP_N = 5;

// Cache theo tài khoản đang đăng nhập (module sống cùng tiến trình Node của Next).
let cache = { at: 0, userId: null, data: null };

async function getJson(url, token) {
  try {
    const response = await fetch(url, {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      cache: 'no-store',
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) return null;
    return await response.json().catch(() => null);
  } catch {
    return null;
  }
}

function pageContent(payload) {
  if (Array.isArray(payload)) return payload;
  return Array.isArray(payload?.content) ? payload.content : [];
}

async function fetchAllBookings(token) {
  const urlFor = (page) =>
    `${BOOKING_SERVICE_URL}/api/bookings?page=${page}&size=${BOOKING_PAGE_SIZE}`;

  const first = await getJson(urlFor(0), token);
  if (!first) return [];
  if (Array.isArray(first)) return first;

  const firstContent = pageContent(first);
  const totalPages = Math.min(Number(first.totalPages ?? 1), MAX_BOOKING_PAGES);
  if (totalPages <= 1) return firstContent;

  const rest = await Promise.all(
    Array.from({ length: totalPages - 1 }, (_, index) => getJson(urlFor(index + 1), token)),
  );

  const all = [...firstContent];
  for (const payload of rest) {
    if (payload) all.push(...pageContent(payload));
  }
  return all;
}

/** Chạy mapper với tối đa `limit` request song song. */
async function mapWithConcurrency(items, limit, mapper) {
  const results = new Array(items.length);
  let cursor = 0;

  async function worker() {
    while (cursor < items.length) {
      const index = cursor;
      cursor += 1;
      results[index] = await mapper(items[index], index);
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, () => worker()),
  );
  return results;
}

function topEntries(map, limit = TOP_N) {
  return [...map.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([label, value]) => ({ label, value }));
}

export async function GET(request) {
  const session = getSessionFromRequest(request);

  if (!session.hasSession) {
    return NextResponse.json(
      { message: 'Vui lòng đăng nhập để tiếp tục.' },
      { status: 401, headers: NO_STORE },
    );
  }

  if (!session.isAdmin) {
    return NextResponse.json(
      { message: 'Chỉ quản trị viên mới xem được số liệu kinh doanh.' },
      { status: 403, headers: NO_STORE },
    );
  }

  if (
    cache.data &&
    cache.userId === session.userId &&
    Date.now() - cache.at < CACHE_TTL_MS
  ) {
    return NextResponse.json(
      { ...cache.data, cached: true },
      { status: 200, headers: NO_STORE },
    );
  }

  const token = request.cookies.get('mtbs_access_token')?.value;

  const [bookings, moviesPayload, cinemasPayload] = await Promise.all([
    fetchAllBookings(token),
    getJson(`${MOVIE_SERVICE_URL}/api/movies?page=0&size=200`),
    getJson(`${MOVIE_SERVICE_URL}/api/cinemas?page=0&size=200`),
  ]);

  if (bookings.length === 0 && !moviesPayload) {
    return NextResponse.json(
      { message: 'Không tải được số liệu kinh doanh. Vui lòng thử lại.' },
      { status: 503, headers: NO_STORE },
    );
  }

  const movies = Array.isArray(moviesPayload)
    ? moviesPayload
    : moviesPayload?.content ?? [];
  const cinemas = Array.isArray(cinemasPayload)
    ? cinemasPayload
    : cinemasPayload?.content ?? [];

  const movieTitle = new Map(movies.map((movie) => [movie.movieId, movie.title]));
  const cinemaName = new Map(cinemas.map((cinema) => [cinema.cinemaId, cinema.name]));

  const paidBookings = bookings.filter((booking) => booking.status === 'PAID');

  const totals = {
    totalBookings: bookings.length,
    paidBookings: paidBookings.length,
    pendingBookings: bookings.filter((booking) => booking.status === 'PENDING').length,
    ticketsSold: paidBookings.reduce(
      (sum, booking) => sum + (Array.isArray(booking.seatIds) ? booking.seatIds.length : 0),
      0,
    ),
    revenue: paidBookings.reduce((sum, booking) => sum + (Number(booking.amount) || 0), 0),
  };

  // Mỗi đơn chỉ có showtimeId: tra suất chiếu một lần cho mỗi id để biết phim và rạp.
  const showtimeIds = [
    ...new Set(
      paidBookings
        .map((booking) => booking.showtimeId)
        .filter((id) => id !== null && id !== undefined),
    ),
  ];

  const showtimePairs = await mapWithConcurrency(showtimeIds, SHOWTIME_CONCURRENCY, async (id) => {
    const showtime = await getJson(`${MOVIE_SERVICE_URL}/api/showtimes/${id}`);
    return [id, showtime];
  });
  const showtimeMap = new Map(showtimePairs.filter(([, showtime]) => showtime));

  const revenueByMovie = new Map();
  const ticketsByCinema = new Map();

  for (const booking of paidBookings) {
    const showtime = showtimeMap.get(booking.showtimeId);
    if (!showtime) continue;

    const title = movieTitle.get(showtime.movieId) ?? `Phim #${showtime.movieId}`;
    const cinema =
      cinemaName.get(showtime.cinemaId) ?? showtime.cinemaName ?? `Rạp #${showtime.cinemaId}`;
    const seats = Array.isArray(booking.seatIds) ? booking.seatIds.length : 0;

    revenueByMovie.set(title, (revenueByMovie.get(title) || 0) + (Number(booking.amount) || 0));
    ticketsByCinema.set(cinema, (ticketsByCinema.get(cinema) || 0) + seats);
  }

  const data = {
    totals,
    revenueByMovie: topEntries(revenueByMovie),
    ticketsByCinema: topEntries(ticketsByCinema),
    updatedAt: new Date().toISOString(),
  };

  cache = { at: Date.now(), userId: session.userId, data };

  return NextResponse.json(data, { status: 200, headers: NO_STORE });
}
