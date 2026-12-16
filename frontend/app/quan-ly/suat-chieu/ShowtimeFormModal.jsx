"use client";

import { useMemo, useState } from 'react';
import { toast } from '@/components/liquid-glass/glass-toast';
import {
  formatVND,
  fromVietnamInputValue,
  manageApi,
  toVietnamInputValue,
} from '@/services/manageApi';
import { Button, Field, Input, Select } from '@/components/manage/ui';
import { Modal } from '@/components/manage/Modal';
import DateTimeField from '@/components/manage/DateTimeField';

export const SHOWTIME_STATUS_OPTIONS = [
  { value: 'SCHEDULED', label: 'Đã lên lịch' },
  { value: 'ONGOING', label: 'Đang chiếu' },
  { value: 'ENDED', label: 'Đã kết thúc' },
  { value: 'CANCELLED', label: 'Đã huỷ' },
];

/** Cộng thêm số phút vào chuỗi 'YYYY-MM-DDTHH:mm' theo giờ Việt Nam. */
function addMinutes(value, minutes) {
  if (!value || !Number.isFinite(minutes) || minutes <= 0) return '';
  const start = new Date(`${value}:00+07:00`);
  if (Number.isNaN(start.getTime())) return '';
  return toVietnamInputValue(new Date(start.getTime() + minutes * 60000).toISOString());
}

export default function ShowtimeFormModal({
  showtime,
  defaultDate,
  movies,
  cinemas,
  rooms,
  onClose,
  onSaved,
}) {
  const editing = Boolean(showtime);

  const [movieId, setMovieId] = useState(
    showtime?.movieId != null ? String(showtime.movieId) : '',
  );
  const [startTime, setStartTime] = useState(() => {
    if (showtime?.startTime) return toVietnamInputValue(showtime.startTime);
    // Tạo mới: điền sẵn ngày đang xem để đỡ phải chọn lại.
    return defaultDate ? `${defaultDate}T09:00` : '';
  });
  const [endTime, setEndTime] = useState(
    showtime?.endTime ? toVietnamInputValue(showtime.endTime) : '',
  );
  const [basePrice, setBasePrice] = useState(
    showtime?.basePrice != null ? String(showtime.basePrice) : '',
  );
  const [status, setStatus] = useState(showtime?.status ?? 'SCHEDULED');

  const initialRoom = showtime
    ? rooms.find((room) => room.roomId === showtime.roomId)
    : null;
  const [cinemaId, setCinemaId] = useState(() => {
    if (initialRoom) return String(initialRoom.cinemaId);
    if (showtime?.cinemaId) return String(showtime.cinemaId);
    const firstCinemaWithRooms = cinemas.find((cinema) =>
      rooms.some((room) => room.cinemaId === cinema.cinemaId),
    );
    return firstCinemaWithRooms ? String(firstCinemaWithRooms.cinemaId) : '';
  });
  const [roomId, setRoomId] = useState(
    showtime?.roomId != null ? String(showtime.roomId) : '',
  );

  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const roomsOfCinema = useMemo(
    () => rooms.filter((room) => String(room.cinemaId) === cinemaId),
    [rooms, cinemaId],
  );

  const selectedMovie = movies.find((movie) => String(movie.movieId) === movieId) ?? null;
  const selectedRoom = rooms.find((room) => String(room.roomId) === roomId) ?? null;
  const selectedCinema = cinemas.find((cinema) => String(cinema.cinemaId) === cinemaId) ?? null;

  function suggestEndTime(nextStart, nextMovieId) {
    const movie = movies.find((item) => String(item.movieId) === nextMovieId);
    if (!movie?.durationMinutes || !nextStart) return;
    const suggested = addMinutes(nextStart, Number(movie.durationMinutes));
    if (suggested) setEndTime(suggested);
  }

  function handleStartChange(value) {
    setStartTime(value);
    if (error) setError('');
    suggestEndTime(value, movieId);
  }

  function handleMovieChange(value) {
    setMovieId(value);
    if (error) setError('');
    suggestEndTime(startTime, value);
  }

  function handleCinemaChange(value) {
    setCinemaId(value);
    const nextRooms = rooms.filter((room) => String(room.cinemaId) === value);
    if (!nextRooms.some((room) => String(room.roomId) === roomId)) {
      setRoomId(nextRooms[0] ? String(nextRooms[0].roomId) : '');
    }
    if (error) setError('');
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!movieId) return setError('Vui lòng chọn phim.');
    if (!roomId) return setError('Vui lòng chọn phòng chiếu.');
    if (!startTime) return setError('Vui lòng nhập giờ bắt đầu.');
    if (!endTime) return setError('Vui lòng nhập giờ kết thúc.');

    const start = new Date(`${startTime}:00+07:00`);
    const end = new Date(`${endTime}:00+07:00`);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      return setError('Giờ chiếu không hợp lệ.');
    }
    if (end.getTime() <= start.getTime()) {
      return setError('Giờ kết thúc phải sau giờ bắt đầu.');
    }

    const price = Number(basePrice);
    if (!Number.isFinite(price) || price < 0) {
      return setError('Giá vé cơ bản phải là số không âm.');
    }

    const payload = {
      movieId: Number(movieId),
      roomId: Number(roomId),
      startTime: fromVietnamInputValue(startTime),
      endTime: fromVietnamInputValue(endTime),
      basePrice: price,
      status,
    };

    setSaving(true);
    setError('');
    try {
      let saved;
      if (editing) {
        saved = await manageApi.put(`showtimes/${showtime.showtimeId}`, payload);
        toast.success('Đã cập nhật suất chiếu', {
          description: selectedMovie?.title ?? `Suất #${showtime.showtimeId}`,
        });
      } else {
        saved = await manageApi.post('showtimes', payload);
        toast.success('Đã tạo suất chiếu', {
          description: selectedMovie?.title ?? 'Suất chiếu mới',
        });
      }
      await onSaved(saved);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal
      open
      onClose={saving ? undefined : onClose}
      title={editing ? 'Sửa suất chiếu' : 'Thêm suất chiếu'}
      description={
        editing
          ? `Cập nhật suất chiếu #${showtime.showtimeId}.`
          : 'Suất chiếu mới sẽ tự sinh danh sách ghế của phòng.'
      }
      width="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={saving}>
            Huỷ
          </Button>
          <Button type="submit" form="showtime-form" disabled={saving}>
            {saving ? 'Đang lưu...' : editing ? 'Lưu thay đổi' : 'Tạo suất chiếu'}
          </Button>
        </>
      }
    >
      <form id="showtime-form" onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
        <Field label="Phim" htmlFor="showtime-movie" required className="sm:col-span-2">
          <Select
            id="showtime-movie"
            value={movieId}
            onChange={(event) => handleMovieChange(event.target.value)}
          >
            <option value="">— Chọn phim —</option>
            {movies.map((movie) => (
              <option key={movie.movieId} value={String(movie.movieId)}>
                {movie.title}
                {movie.durationMinutes ? ` (${movie.durationMinutes} phút)` : ''}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Rạp chiếu" htmlFor="showtime-cinema" required>
          <Select
            id="showtime-cinema"
            value={cinemaId}
            onChange={(event) => handleCinemaChange(event.target.value)}
          >
            <option value="">— Chọn rạp —</option>
            {cinemas.map((cinema) => (
              <option key={cinema.cinemaId} value={String(cinema.cinemaId)}>
                {cinema.name}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Phòng chiếu" htmlFor="showtime-room" required>
          <Select
            id="showtime-room"
            value={roomId}
            onChange={(event) => {
              setRoomId(event.target.value);
              if (error) setError('');
            }}
            disabled={!cinemaId}
          >
            <option value="">— Chọn phòng —</option>
            {roomsOfCinema.map((room) => (
              <option key={room.roomId} value={String(room.roomId)}>
                {room.name} · {room.roomType} · {room.totalSeats} ghế
              </option>
            ))}
          </Select>
        </Field>

        <Field
          label="Bắt đầu"
          labelId="showtime-start"
          required
          hint="Theo giờ Việt Nam (GMT+7)."
        >
          <DateTimeField
            value={startTime}
            onChange={handleStartChange}
            placeholder="Chọn ngày chiếu"
            ariaLabelledBy="showtime-start"
          />
        </Field>

        <Field
          label="Kết thúc"
          labelId="showtime-end"
          required
          hint={
            selectedMovie?.durationMinutes
              ? `Gợi ý theo thời lượng phim (${selectedMovie.durationMinutes} phút).`
              : 'Nhập giờ kết thúc dự kiến.'
          }
        >
          <DateTimeField
            value={endTime}
            onChange={(next) => {
              setEndTime(next);
              if (error) setError('');
            }}
            placeholder="Chọn ngày kết thúc"
            ariaLabelledBy="showtime-end"
          />
        </Field>

        <Field label="Giá vé cơ bản (VND)" htmlFor="showtime-price" required>
          <Input
            id="showtime-price"
            type="number"
            min="0"
            step="1000"
            value={basePrice}
            onChange={(event) => {
              setBasePrice(event.target.value);
              if (error) setError('');
            }}
            placeholder="Ví dụ: 75000"
          />
        </Field>

        <Field label="Trạng thái" htmlFor="showtime-status">
          <Select
            id="showtime-status"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            {SHOWTIME_STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </Field>

        {selectedRoom && selectedCinema && (
          <div className="rounded-[var(--radius-sm)] bg-[var(--color-fill-tertiary)] px-4 py-3 text-xs text-[var(--color-text-secondary)] sm:col-span-2">
            <p className="font-semibold text-[var(--color-text-primary)]">
              {selectedMovie?.title ?? 'Chưa chọn phim'}
            </p>
            <p className="mt-1">
              {selectedCinema.name} · {selectedRoom.name} ({selectedRoom.roomType},{' '}
              {selectedRoom.totalSeats} ghế)
              {basePrice !== '' && Number.isFinite(Number(basePrice))
                ? ` · ${formatVND(basePrice)}`
                : ''}
            </p>
          </div>
        )}

        {error && (
          <p className="text-xs text-[var(--color-system-error)] sm:col-span-2">{error}</p>
        )}
      </form>
    </Modal>
  );
}
