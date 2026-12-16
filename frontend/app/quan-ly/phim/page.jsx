"use client";

import { useMemo, useState } from 'react';
import { Film, Plus } from 'lucide-react';
import { toast } from '@/components/liquid-glass/glass-toast';
import Poster from '@/components/common/Poster';
import { useList } from '@/utils/useList';
import { GlassTabs } from '@/components/liquid-glass';
import { formatDate, manageApi, toArray, toPage } from '@/services/manageApi';
import { useManageSession } from '@/components/manage/ManageContext';
import {
  AddGlassButton,
  Button,
  Card,
  ErrorState,
  Forbidden,
  PageHeader,
  StatusPill,
} from '@/components/manage/ui';
import { MENU_ICONS } from '@/components/manage/menuIcons';
import { DataTable, SearchField } from '@/components/manage/table';
import { ConfirmDialog } from '@/components/manage/Modal';
import MovieFormModal, { MOVIE_STATUS_OPTIONS } from './MovieFormModal';

// Mảng rỗng dùng chung để giữ nguyên tham chiếu khi chưa có dữ liệu.
const EMPTY = [];

const STATUS_TONE = {
  SHOWING: 'success',
  UPCOMING: 'warning',
  ENDED: 'neutral',
};

const STATUS_LABEL = Object.fromEntries(
  MOVIE_STATUS_OPTIONS.map((option) => [option.value, option.label]),
);

export default function MoviesPage() {
  const { isAdmin } = useManageSession();
  if (!isAdmin) return <Forbidden />;
  return <MoviesManager />;
}

function MoviesManager() {
  const { data, loading, error, reload } = useList('movies', {
    query: { page: 0, size: 200 },
    select: toPage,
  });
  const { data: genresData } = useList('genres', { select: toArray });
  const genres = genresData ?? EMPTY;
  const movies = data?.items ?? EMPTY;

  const [status, setStatus] = useState('ALL');
  const [keyword, setKeyword] = useState('');

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const [deleting, setDeleting] = useState(null);
  const [removing, setRemoving] = useState(false);

  const filtered = useMemo(() => {
    const needle = keyword.trim().toLowerCase();
    return movies.filter((movie) => {
      if (status !== 'ALL' && movie.status !== status) return false;
      if (!needle) return true;
      const haystack = `${movie.title ?? ''} ${movie.director ?? ''}`.toLowerCase();
      return haystack.includes(needle);
    });
  }, [movies, status, keyword]);


  function openCreate() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(movie) {
    setEditing(movie);
    setFormOpen(true);
  }

  async function handleDelete() {
    if (!deleting) return;
    setRemoving(true);
    try {
      await manageApi.remove(`movies/${deleting.movieId}`);
      toast.success('Đã xoá phim', { description: deleting.title });
      setDeleting(null);
      await reload();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setRemoving(false);
    }
  }

  async function handleBulkDelete(selected) {
    const results = await Promise.allSettled(
      selected.map((movie) => manageApi.remove(`movies/${movie.movieId}`)),
    );
    const failed = results.filter((r) => r.status === 'rejected').length;
    await reload();
    if (failed > 0) {
      throw new Error(`Không xoá được ${failed}/${selected.length} phim.`);
    }
    toast.success(`Đã xoá ${selected.length} phim`);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Phim"
        actions={
          <AddGlassButton icon={<Plus size={15} strokeWidth={1.9} aria-hidden="true" />} onClick={openCreate}>
            Thêm phim
          </AddGlassButton>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <GlassTabs
          aria-label="Lọc theo trạng thái chiếu"
          size="md"
          value={status}
          onValueChange={setStatus}
          options={[{ value: 'ALL', label: 'Tất cả' }, ...MOVIE_STATUS_OPTIONS]}
        />
        <SearchField
          value={keyword}
          onChange={setKeyword}
          placeholder="Tìm theo tên phim, đạo diễn..."
          className="w-full sm:w-72"
        />
      </div>

      {error && movies.length === 0 ? (
        <Card>
          <ErrorState message={error} onRetry={reload} />
        </Card>
      ) : (
        <DataTable
          columns={[
            {
              key: 'title',
              header: 'Phim',
              render: (movie) => (
                <div className="flex items-center gap-3">
                  {movie.posterUrl ? (
                    <Poster
                      src={movie.posterUrl}
                      alt={movie.title ? `Poster ${movie.title}` : 'Poster phim'}
                      sizes="40px"
                      className="h-14 w-10 shrink-0 rounded-[var(--radius-xs)]"
                    />
                  ) : (
                    // Khung 40px không đủ chỗ cho chữ "Không có ảnh" của Poster:
                    // dùng biểu tượng cuộn phim cho gọn.
                    <span
                      aria-hidden="true"
                      className="flex h-14 w-10 shrink-0 items-center justify-center rounded-[var(--radius-xs)] bg-[var(--color-fill-tertiary)] text-[var(--color-text-tertiary)]"
                    >
                      <Film size={16} strokeWidth={1.5} />
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="max-w-xs truncate font-medium text-[var(--color-text-primary)]">
                      {movie.title}
                    </p>
                    <p className="mt-0.5 max-w-xs truncate text-xs text-[var(--color-text-secondary)]">
                      {(movie.genres ?? []).map((genre) => genre.name).join(', ') || 'Chưa có thể loại'}
                    </p>
                  </div>
                </div>
              ),
            },
            {
              key: 'status',
              header: 'Trạng thái',
              render: (movie) => (
                <StatusPill tone={STATUS_TONE[movie.status] ?? 'neutral'}>
                  {STATUS_LABEL[movie.status] ?? movie.status ?? '—'}
                </StatusPill>
              ),
            },
            {
              key: 'ageRestriction',
              header: 'Độ tuổi',
              render: (movie) =>
                movie.ageRestriction ? (
                  <StatusPill tone="neutral">{movie.ageRestriction}</StatusPill>
                ) : (
                  <span className="text-[var(--color-text-tertiary)]">—</span>
                ),
            },
            {
              key: 'durationMinutes',
              header: 'Thời lượng',
              render: (movie) => (
                <span className="tabular-nums text-[var(--color-text-secondary)]">
                  {movie.durationMinutes ? `${movie.durationMinutes} phút` : '—'}
                </span>
              ),
            },
            {
              key: 'releaseDate',
              header: 'Khởi chiếu',
              render: (movie) => (
                <span className="tabular-nums text-[var(--color-text-secondary)]">
                  {formatDate(movie.releaseDate)}
                </span>
              ),
            },
          ]}
          rows={filtered}
          rowKey={(movie) => movie.movieId}
          loading={loading}
          onRetry={reload}
          minWidth={860}
          empty={{
            title: movies.length === 0 ? 'Chưa có phim nào' : 'Không tìm thấy phim phù hợp',
            description:
              movies.length === 0
                ? 'Thêm phim đầu tiên để bắt đầu xếp lịch chiếu.'
                : 'Thử đổi từ khoá hoặc bộ lọc trạng thái.',
            action:
              movies.length === 0 ? (
                <AddGlassButton
                  icon={<Plus size={15} strokeWidth={1.9} aria-hidden="true" />}
                  onClick={openCreate}
                >
                  Thêm phim
                </AddGlassButton>
              ) : null,
          }}
          bulkDelete={handleBulkDelete}
          bulkLabel="phim"
          resetKey={`${status}|${keyword}`}
          rowMenu={(movie) => [
            {
              id: 'edit',
              label: 'Sửa phim',
              icon: MENU_ICONS.edit,
              onSelect: () => openEdit(movie),
            },
            {
              id: 'delete',
              label: 'Xoá phim',
              icon: MENU_ICONS.delete,
              danger: true,
              onSelect: () => setDeleting(movie),
            },
          ]}
        />
      )}


      {formOpen && (
        <MovieFormModal
          key={editing?.movieId ?? 'new'}
          movie={editing}
          genres={genres}
          onClose={() => setFormOpen(false)}
          onSaved={reload}
        />
      )}

      <ConfirmDialog
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
        loading={removing}
        title="Xoá phim"
        message={
          deleting
            ? `Xoá phim "${deleting.title}"? Thao tác sẽ bị chặn nếu phim còn suất chiếu.`
            : ''
        }
      />
    </div>
  );
}
