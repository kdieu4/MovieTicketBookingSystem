export const AGE_LABEL = {
  P: 'P - Phổ biến',
  K: 'K - Dưới 13 tuổi cần người lớn đi kèm',
  T13: 'T13',
  T16: 'T16',
  T18: 'T18',
};

export const STATUS_LABEL = {
  SHOWING: 'Đang chiếu',
  UPCOMING: 'Sắp chiếu',
  ENDED: 'Ngừng chiếu',
};

export function formatRating(rating) {
  const value = Number(rating);
  return rating == null || Number.isNaN(value) ? null : value.toFixed(1);
}

export function formatVoteCount(count) {
  const value = Number(count);
  if (count == null || Number.isNaN(value)) return null;
  if (value < 1000) return new Intl.NumberFormat('vi-VN').format(value);
  return `${(value / 1000).toFixed(value >= 10000 ? 0 : 1).replace('.', ',')}k`;
}

export function formatDuration(minutes) {
  if (!minutes) return null;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} phút`;
  return m === 0 ? `${h} giờ` : `${h}h${m}p`;
}

export function getYouTubeEmbedUrl(url) {
  if (!url) return '';
  if (url.includes('youtube.com/embed/')) return url;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11
    ? `https://www.youtube-nocookie.com/embed/${match[2]}?autoplay=1`
    : url;
}

export function groupSeatsByRow(seats) {
  const map = new Map();
  seats.forEach((seat) => {
    const row = seat.row || 'A';
    if (!map.has(row)) map.set(row, []);
    map.get(row).push(seat);
  });
  Array.from(map.values()).forEach((rowSeats) => rowSeats.sort((a, b) => a.number - b.number));
  return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
}