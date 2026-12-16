"use client";

import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { toast } from '@/components/liquid-glass/glass-toast';
import { useList } from '@/utils/useList';
import { GlassTabs } from '@/components/liquid-glass';
import DateField from '@/components/manage/DateField';
import FilterSelect from '@/components/manage/FilterSelect';
import {
  formatDateLabel,
  formatDateTime,
  formatVND,
  manageApi,
  shiftDateString,
  toArray,
  toPage,
  toVietnamInputValue,
  vietnamDateString,
} from '@/services/manageApi';
import {
  AddGlassButton,
  Button,
  Card,
  ErrorState,
  PageHeader,
  StatusPill,
} from '@/components/manage/ui';
import { MENU_ICONS } from '@/components/manage/menuIcons';
import { DataTable, SearchField } from '@/components/manage/table';
import { ConfirmDialog } from '@/components/manage/Modal';
import ShowtimeFormModal, { SHOWTIME_STATUS_OPTIONS } from './ShowtimeFormModal';

// Mảng rỗng dùng chung để giữ nguyên tham chiếu khi chưa có dữ liệu.
const EMPTY = [];

const STATUS_TONE = {
  SCHEDULED: 'brand',
  ONGOING: 'success',
  ENDED: 'neutral',
  CANCELLED: 'error',
};

const STATUS_LABEL = Object.fromEntries(
  SHOWTIME_STATUS_OPTIONS.map((option) => [option.value, option.label]),
);

export default function ShowtimesPage() {
  // Mỗi ngày một danh sách: backend lọc theo ngày nên không phải tải toàn bộ suất chiếu.
  const [dateFilter, setDateFilter] = useState(() => vietnamDateString());
  const todayDate = vietnamDateString();

  const showtimesList = useList('showtimes', {
    query: { date: dateFilter },
    select: toArray,
  });
  const moviesList = useList('movies', { query: { page: 0, size: 200 }, select: toPage });
  const cinemasList = useList('cinemas', { query: { page: 0, size: 200 }, select: toPage });
  const roomsList = useList('rooms', { select: toArray });

  const showtimes = showtimesList.data ?? EMPTY;
  const movies = moviesList.data?.items ?? EMPTY;
  const cinemas = cinemasList.data?.items ?? EMPTY;
  const rooms = roomsList.data ?? EMPTY;

  const loading =
    showtimesList.loading ||
    moviesList.loading ||
    cinemasList.loading ||
    roomsList.loading;
  const error =
    showtimesList.error || moviesList.error || cinemasList.error || roomsList.error;
  const reload = () => {
    showtimesList.reload();
    moviesList.reload();
    cinemasList.reload();
    roomsList.reload();
  };

  const movieTitle = useMemo(
    () => new Map(movies.map((movie) => [movie.movieId, movie.title])),
    [movies],
  );

  const [keyword, setKeyword] = useState('');
  const [cinemaFilter, setCinemaFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const [deleting, setDeleting] = useState(null);
  const [removing, setRemoving] = useState(false);

  const filtered = useMemo(() => {
    const needle = keyword.trim().toLowerCase();
    return [...showtimes]
      .filter((item) => {
        if (statusFilter !== 'ALL' && item.status !== statusFilter) return false;
        if (cinemaFilter !== 'ALL' && String(item.cinemaId) !== cinemaFilter) return false;
        if (!needle) return true;
        const title = movieTitle.get(item.movieId) ?? '';
        return `${title} ${item.cinemaName ?? ''} ${item.roomName ?? ''}`
          .toLowerCase()
          .includes(needle);
      })
      .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime());
  }, [showtimes, statusFilter, cinemaFilter, keyword, movieTitle]);

  // Vừa tạo/sửa suất ở ngày khác ngày đang xem thì chuyển sang ngày đó để thấy ngay.
  function handleSaved(showtime) {
    const savedDate = showtime?.startTime
      ? toVietnamInputValue(showtime.startTime).slice(0, 10)
      : '';
    if (savedDate && savedDate !== dateFilter) {
      setDateFilter(savedDate);
      return;
    }
    showtimesList.reload();
  }

  function openCreate() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(showtime) {
    setEditing(showtime);
    setFormOpen(true);
  }

  async function handleDelete() {
    if (!deleting) return;
    setRemoving(true);
    try {
      await manageApi.remove(`showtimes/${deleting.showtimeId}`);
      toast.success('Đã xoá suất chiếu', {
        description: movieTitle.get(deleting.movieId) ?? `Suất #${deleting.showtimeId}`,
      });
      setDeleting(null);
      await showtimesList.reload();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setRemoving(false);
    }
  }

  async function handleBulkDelete(selected) {
    const results = await Promise.allSettled(
      selected.map((showtime) => manageApi.remove(`showtimes/${showtime.showtimeId}`)),
    );
    const failed = results.filter((r) => r.status === 'rejected').length;
    await showtimesList.reload();
    if (failed > 0) {
      throw new Error(`Không xoá được ${failed}/${selected.length} suất chiếu.`);
    }
    toast.success(`Đã xoá ${selected.length} suất chiếu`);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Suất chiếu"
        actions={
          <AddGlassButton
            icon={<Plus size={15} strokeWidth={1.9} aria-hidden="true" />}
            onClick={openCreate}
            disabled={movies.length === 0 || rooms.length === 0}
            title={
              movies.length === 0 || rooms.length === 0
                ? 'Cần có phim và phòng chiếu trước'
                : undefined
            }
          >
            Thêm suất chiếu
          </AddGlassButton>
        }
      />

      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setDateFilter(shiftDateString(dateFilter, -1))}
          icon={<ChevronLeft size={15} strokeWidth={1.8} aria-hidden="true" />}
        >
          Ngày trước
        </Button>
        <span id="showtime-date-label" className="sr-only">
          Chọn ngày chiếu
        </span>
        <DateField
          value={dateFilter}
          onChange={(next) => {
            if (next) setDateFilter(next);
          }}
          ariaLabelledBy="showtime-date-label"
          panelLabel="Chọn ngày chiếu"
          className="w-[240px]"
        />
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setDateFilter(shiftDateString(dateFilter, 1))}
        >
          Ngày sau
          <ChevronRight size={15} strokeWidth={1.8} aria-hidden="true" />
        </Button>
        {dateFilter !== todayDate && (
          <Button variant="ghost" size="sm" onClick={() => setDateFilter(todayDate)}>
            Về hôm nay
          </Button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <SearchField
          value={keyword}
          onChange={setKeyword}
          placeholder="Tìm theo tên phim, rạp, phòng..."
          className="w-full sm:w-72"
        />

        <FilterSelect
          label="Lọc theo rạp"
          value={cinemaFilter}
          onChange={setCinemaFilter}
          className="w-full sm:w-56"
          options={[
            { value: 'ALL', label: 'Tất cả rạp chiếu' },
            ...cinemas.map((cinema) => ({
              value: String(cinema.cinemaId),
              label: cinema.name,
            })),
          ]}
        />

        {(keyword || cinemaFilter !== 'ALL' || statusFilter !== 'ALL') && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setKeyword('');
              setCinemaFilter('ALL');
              setStatusFilter('ALL');
            }}
          >
            Xoá bộ lọc
          </Button>
        )}
      </div>

      <GlassTabs
        aria-label="Lọc theo trạng thái suất chiếu"
        size="md"
        value={statusFilter}
        onValueChange={setStatusFilter}
        options={[{ value: 'ALL', label: 'Tất cả' }, ...SHOWTIME_STATUS_OPTIONS]}
      />

      {error && showtimes.length === 0 ? (
        <Card>
          <ErrorState message={error} onRetry={reload} />
        </Card>
      ) : (
        <DataTable
          columns={[
            {
              key: 'movie',
              header: 'Phim',
              render: (showtime) => (
                <span className="block max-w-56 truncate font-medium text-[var(--color-text-primary)]">
                  {movieTitle.get(showtime.movieId) ?? `Phim #${showtime.movieId}`}
                </span>
              ),
            },
            {
              key: 'room',
              header: 'Rạp & phòng',
              render: (showtime) => (
                <div className="min-w-0">
                  <p className="max-w-48 truncate text-sm text-[var(--color-text-primary)]">
                    {showtime.cinemaName ?? `Rạp #${showtime.cinemaId}`}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--color-text-secondary)]">
                    {showtime.roomName ?? `Phòng #${showtime.roomId}`}
                    {showtime.roomType ? ` · ${showtime.roomType}` : ''}
                  </p>
                </div>
              ),
            },
            {
              key: 'startTime',
              header: 'Bắt đầu',
              render: (showtime) => (
                <span className="text-sm tabular-nums text-[var(--color-text-primary)]">
                  {formatDateTime(showtime.startTime)}
                </span>
              ),
            },
            {
              key: 'endTime',
              header: 'Kết thúc',
              render: (showtime) => (
                <span className="text-sm tabular-nums text-[var(--color-text-secondary)]">
                  {formatDateTime(showtime.endTime)}
                </span>
              ),
            },
            {
              key: 'basePrice',
              header: 'Giá vé',
              render: (showtime) => (
                <span className="text-sm tabular-nums text-[var(--color-text-secondary)]">
                  {formatVND(showtime.basePrice)}
                </span>
              ),
            },
            {
              key: 'status',
              header: 'Trạng thái',
              render: (showtime) => (
                <StatusPill tone={STATUS_TONE[showtime.status] ?? 'neutral'}>
                  {STATUS_LABEL[showtime.status] ?? showtime.status ?? '—'}
                </StatusPill>
              ),
            },
          ]}
          rows={filtered}
          rowKey={(showtime) => showtime.showtimeId}
          loading={loading}
          onRetry={reload}
          minWidth={960}
          empty={{
            title:
              filtered.length === 0 && showtimes.length === 0
                ? 'Ngày này chưa có suất chiếu'
                : 'Không có suất chiếu phù hợp',
            description:
              showtimes.length === 0
                ? movies.length === 0 || rooms.length === 0
                  ? 'Cần có phim và phòng chiếu trước khi lập suất chiếu.'
                  : `Chọn ngày khác hoặc thêm suất chiếu cho ${formatDateLabel(dateFilter).toLowerCase()}.`
                : 'Thử đổi từ khoá, rạp hoặc bộ lọc trạng thái.',
            action:
              movies.length > 0 && rooms.length > 0 && showtimes.length === 0 ? (
                <AddGlassButton
                  icon={<Plus size={15} strokeWidth={1.9} aria-hidden="true" />}
                  onClick={openCreate}
                >
                  Thêm suất chiếu
                </AddGlassButton>
              ) : null,
          }}
          bulkDelete={handleBulkDelete}
          bulkLabel="suất chiếu"
          resetKey={`${dateFilter}|${keyword}|${cinemaFilter}|${statusFilter}`}
          rowMenu={(showtime) => [
            {
              id: 'edit',
              label: 'Sửa suất chiếu',
              icon: MENU_ICONS.edit,
              onSelect: () => openEdit(showtime),
            },
            {
              id: 'delete',
              label: 'Xoá suất chiếu',
              icon: MENU_ICONS.delete,
              danger: true,
              onSelect: () => setDeleting(showtime),
            },
          ]}
        />
      )}


      {formOpen && (
        <ShowtimeFormModal
          key={editing?.showtimeId ?? 'new'}
          showtime={editing}
          defaultDate={dateFilter}
          movies={movies}
          cinemas={cinemas}
          rooms={rooms}
          onClose={() => setFormOpen(false)}
          onSaved={handleSaved}
        />
      )}

      <ConfirmDialog
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
        loading={removing}
        title="Xoá suất chiếu"
        message={
          deleting
            ? `Xoá suất chiếu "${movieTitle.get(deleting.movieId) ?? `#${deleting.showtimeId}`}" lúc ${formatDateTime(deleting.startTime)}? Thao tác sẽ bị chặn nếu suất đã có vé.`
            : ''
        }
      />
    </div>
  );
}
