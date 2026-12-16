// Duong dan RESTful cua movie-service (base "/api").
// Moi noi goi movie-service lay URL tu day de khi API doi chi phai sua mot cho.
// Khong import gi de dung duoc ca o client component lan server/route handler.
export const MOVIE_API_PATHS = {
  // Phim
  movies: '/movies',
  movieTitles: '/movies/titles',
  movieSearch: '/movies/search',
  movie: (id) => `/movies/${encodeURIComponent(id)}`,
  movieReviews: (id) => `/movies/${encodeURIComponent(id)}/reviews`,

  // The loai
  genres: '/genres',

  // Rap
  cinemas: '/cinemas',
  cinemaCities: '/cinemas/cities',
  cinema: (id) => `/cinemas/${encodeURIComponent(id)}`,

  // Phong / ghe
  rooms: '/rooms',
  roomSeats: (roomId) => `/rooms/${encodeURIComponent(roomId)}/seats`,
  seat: (id) => `/seats/${encodeURIComponent(id)}`,

  // Suat chieu + ghe cua suat chieu
  showtimes: '/showtimes',
  showtime: (id) => `/showtimes/${encodeURIComponent(id)}`,
  showtimeSeats: (showtimeId) => `/showtimes/${encodeURIComponent(showtimeId)}/seats`,
  seatHolds: (showtimeId) => `/showtimes/${encodeURIComponent(showtimeId)}/seat-holds`,
};

/** Bo cac gia tri rong de query gon, giu 0 va false. */
function buildQuery(params) {
  const query = new URLSearchParams();
  if (!params) return '';
  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') return;
    query.set(key, String(value));
  });
  const text = query.toString();
  return text ? `?${text}` : '';
}

/**
 * Ghep base + path + query.
 * Gia tri query da duoc URLSearchParams ma hoa (dung encodeURIComponent).
 */
export function movieUrl(base, path, params) {
  const root = String(base || '').replace(/\/+$/, '');
  return `${root}${path}${buildQuery(params)}`;
}

/** Danh sach id gui dang 1,2,3 cho tham so lap. */
export function joinIds(ids) {
  return (ids ?? []).map((id) => encodeURIComponent(id)).join(',');
}
