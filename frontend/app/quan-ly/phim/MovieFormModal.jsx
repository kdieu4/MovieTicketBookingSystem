"use client";

import { useState } from 'react';
import { toast } from '@/components/liquid-glass/glass-toast';
import { manageApi } from '@/services/manageApi';
import {
  Button,
  Field,
  FilterChip,
  Input,
  Select,
  Textarea,
} from '@/components/manage/ui';
import { Modal } from '@/components/manage/Modal';
import DateField from '@/components/manage/DateField';

export const MOVIE_STATUS_OPTIONS = [
  { value: 'SHOWING', label: 'Đang chiếu' },
  { value: 'UPCOMING', label: 'Sắp chiếu' },
  { value: 'ENDED', label: 'Ngừng chiếu' },
];

export const AGE_OPTIONS = [
  { value: 'P', label: 'P — Mọi lứa tuổi' },
  { value: 'K', label: 'K — Dưới 13 tuổi' },
  { value: 'T13', label: 'T13 — Từ 13 tuổi' },
  { value: 'T16', label: 'T16 — Từ 16 tuổi' },
  { value: 'T18', label: 'T18 — Từ 18 tuổi' },
];

function initialForm(movie) {
  if (!movie) {
    return {
      title: '',
      description: '',
      durationMinutes: '',
      language: '',
      releaseDate: '',
      posterUrl: '',
      trailerUrl: '',
      ageRestriction: 'P',
      status: 'SHOWING',
      director: '',
      actors: '',
      genreIds: [],
    };
  }

  return {
    title: movie.title ?? '',
    description: movie.description ?? '',
    durationMinutes: movie.durationMinutes != null ? String(movie.durationMinutes) : '',
    language: movie.language ?? '',
    releaseDate: movie.releaseDate ? String(movie.releaseDate).slice(0, 10) : '',
    posterUrl: movie.posterUrl ?? '',
    trailerUrl: movie.trailerUrl ?? '',
    ageRestriction: movie.ageRestriction ?? 'P',
    status: movie.status ?? 'SHOWING',
    director: movie.director ?? '',
    actors: movie.actors ?? '',
    genreIds: (movie.genres ?? []).map((genre) => genre.genreId),
  };
}

function trimmedOrNull(value) {
  const text = String(value ?? '').trim();
  return text ? text : null;
}

export default function MovieFormModal({ movie, genres, onClose, onSaved }) {
  const [form, setForm] = useState(() => initialForm(movie));
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const editing = Boolean(movie);

  function updateField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  }

  function toggleGenre(genreId) {
    setForm((prev) => ({
      ...prev,
      genreIds: prev.genreIds.includes(genreId)
        ? prev.genreIds.filter((id) => id !== genreId)
        : [...prev.genreIds, genreId],
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const title = form.title.trim();
    if (!title) {
      setError('Vui lòng nhập tên phim.');
      return;
    }

    let durationMinutes = null;
    if (String(form.durationMinutes).trim() !== '') {
      const parsed = Number(form.durationMinutes);
      if (!Number.isFinite(parsed) || parsed <= 0 || parsed > 32767) {
        setError('Thời lượng phải là số phút lớn hơn 0.');
        return;
      }
      durationMinutes = Math.round(parsed);
    }

    const payload = {
      title,
      description: trimmedOrNull(form.description),
      durationMinutes,
      language: trimmedOrNull(form.language),
      releaseDate: trimmedOrNull(form.releaseDate),
      posterUrl: trimmedOrNull(form.posterUrl),
      trailerUrl: trimmedOrNull(form.trailerUrl),
      ageRestriction: form.ageRestriction || null,
      status: form.status || null,
      director: trimmedOrNull(form.director),
      actors: trimmedOrNull(form.actors),
      genreIds: form.genreIds,
    };

    setSaving(true);
    setError('');
    try {
      if (editing) {
        await manageApi.put(`movies/${movie.movieId}`, payload);
        toast.success('Đã cập nhật phim', { description: title });
      } else {
        await manageApi.post('movies', payload);
        toast.success('Đã thêm phim', { description: title });
      }
      await onSaved();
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
      title={editing ? 'Sửa phim' : 'Thêm phim'}
      description={
        editing
          ? `Cập nhật thông tin cho phim #${movie.movieId}.`
          : 'Phim mới sẽ xuất hiện trên trang chủ theo trạng thái chiếu.'
      }
      width="lg"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={saving}>
            Huỷ
          </Button>
          <Button type="submit" form="movie-form" disabled={saving}>
            {saving ? 'Đang lưu...' : editing ? 'Lưu thay đổi' : 'Thêm phim'}
          </Button>
        </>
      }
    >
      <form id="movie-form" onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
        <Field label="Tên phim" htmlFor="movie-title" required className="sm:col-span-2">
          <Input
            id="movie-title"
            value={form.title}
            onChange={(event) => updateField('title', event.target.value)}
            placeholder="Ví dụ: Dune: Hành Tinh Cát"
            maxLength={255}
            autoFocus
          />
        </Field>

        <Field label="Trạng thái" htmlFor="movie-status">
          <Select
            id="movie-status"
            value={form.status}
            onChange={(event) => updateField('status', event.target.value)}
          >
            {MOVIE_STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Độ tuổi" htmlFor="movie-age">
          <Select
            id="movie-age"
            value={form.ageRestriction}
            onChange={(event) => updateField('ageRestriction', event.target.value)}
          >
            {AGE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Thời lượng (phút)" htmlFor="movie-duration">
          <Input
            id="movie-duration"
            type="number"
            min="1"
            step="1"
            value={form.durationMinutes}
            onChange={(event) => updateField('durationMinutes', event.target.value)}
            placeholder="Ví dụ: 120"
          />
        </Field>

        <Field label="Ngôn ngữ" htmlFor="movie-language">
          <Input
            id="movie-language"
            value={form.language}
            onChange={(event) => updateField('language', event.target.value)}
            placeholder="Ví dụ: Tiếng Anh, phụ đề Việt"
            maxLength={100}
          />
        </Field>

        <Field label="Ngày khởi chiếu" labelId="movie-release-label">
          <DateField
            value={form.releaseDate}
            onChange={(next) => updateField('releaseDate', next)}
            ariaLabelledBy="movie-release-label"
            panelLabel="Chọn ngày khởi chiếu"
          />
        </Field>

        <Field label="Đạo diễn" htmlFor="movie-director">
          <Input
            id="movie-director"
            value={form.director}
            onChange={(event) => updateField('director', event.target.value)}
            placeholder="Tên đạo diễn"
            maxLength={255}
          />
        </Field>

        <Field label="Diễn viên" htmlFor="movie-actors" className="sm:col-span-2">
          <Input
            id="movie-actors"
            value={form.actors}
            onChange={(event) => updateField('actors', event.target.value)}
            placeholder="Danh sách diễn viên, cách nhau bằng dấu phẩy"
            maxLength={500}
          />
        </Field>

        <Field label="Poster (URL)" htmlFor="movie-poster" className="sm:col-span-2">
          <Input
            id="movie-poster"
            value={form.posterUrl}
            onChange={(event) => updateField('posterUrl', event.target.value)}
            placeholder="https://..."
            maxLength={500}
          />
        </Field>

        <Field label="Trailer (URL)" htmlFor="movie-trailer" className="sm:col-span-2">
          <Input
            id="movie-trailer"
            value={form.trailerUrl}
            onChange={(event) => updateField('trailerUrl', event.target.value)}
            placeholder="https://..."
            maxLength={500}
          />
        </Field>

        <Field label="Mô tả" htmlFor="movie-description" className="sm:col-span-2">
          <Textarea
            id="movie-description"
            rows={4}
            value={form.description}
            onChange={(event) => updateField('description', event.target.value)}
            placeholder="Tóm tắt nội dung phim"
          />
        </Field>

        <Field label="Thể loại" className="sm:col-span-2" hint="Chọn một hoặc nhiều thể loại cho phim.">
          {genres.length === 0 ? (
            <p className="text-xs text-[var(--color-text-tertiary)]">
              Chưa có thể loại nào. Hãy thêm thể loại trước.
            </p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {genres.map((genre) => (
                <FilterChip
                  key={genre.genreId}
                  active={form.genreIds.includes(genre.genreId)}
                  onClick={() => toggleGenre(genre.genreId)}
                >
                  {genre.name}
                </FilterChip>
              ))}
            </div>
          )}
        </Field>

        {error && (
          <p className="text-xs text-[var(--color-system-error)] sm:col-span-2">{error}</p>
        )}
      </form>
    </Modal>
  );
}
