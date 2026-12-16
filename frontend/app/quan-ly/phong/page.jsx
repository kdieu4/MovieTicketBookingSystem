"use client";

import { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import { toast } from '@/components/liquid-glass/glass-toast';
import { useList } from '@/utils/useList';
import { manageApi, toArray, toPage } from '@/services/manageApi';
import { useManageSession } from '@/components/manage/ManageContext';
import {
  AddGlassButton,
  Button,
  Card,
  ErrorState,
  Field,
  Forbidden,
  Input,
  PageHeader,
  Select,
  StatusPill,
} from '@/components/manage/ui';
import FilterSelect from '@/components/manage/FilterSelect';
import { MENU_ICONS } from '@/components/manage/menuIcons';
import { DataTable } from '@/components/manage/table';
import { ConfirmDialog, Modal } from '@/components/manage/Modal';

// Mảng rỗng dùng chung để giữ nguyên tham chiếu khi chưa có dữ liệu.
const EMPTY = [];

const ROOM_TYPES = ['2D', '3D', 'IMAX', '4DX'];

export default function RoomsPage() {
  const { isAdmin } = useManageSession();
  if (!isAdmin) return <Forbidden />;
  return <RoomsManager />;
}

function RoomsManager() {
  const roomsList = useList('rooms', { select: toArray });
  const cinemasList = useList('cinemas', {
    query: { page: 0, size: 200 },
    select: toPage,
  });

  const rooms = roomsList.data ?? EMPTY;
  const cinemas = cinemasList.data?.items ?? EMPTY;
  const loading = roomsList.loading || cinemasList.loading;
  const error = roomsList.error || cinemasList.error;
  const reload = () => {
    roomsList.reload();
    cinemasList.reload();
  };

  const cinemaName = useMemo(
    () => new Map(cinemas.map((cinema) => [cinema.cinemaId, cinema.name])),
    [cinemas],
  );

  const [cinemaFilter, setCinemaFilter] = useState('ALL');
  const filtered = useMemo(
    () =>
      cinemaFilter === 'ALL'
        ? rooms
        : rooms.filter((room) => String(room.cinemaId) === cinemaFilter),
    [rooms, cinemaFilter],
  );

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ cinemaId: '', name: '', totalSeats: '', roomType: '2D' });
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const [deleting, setDeleting] = useState(null);
  const [removing, setRemoving] = useState(false);

  function updateField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (formError) setFormError('');
  }

  function openCreate() {
    setEditing(null);
    setForm({
      cinemaId: cinemaFilter !== 'ALL' ? cinemaFilter : cinemas[0]?.cinemaId ? String(cinemas[0].cinemaId) : '',
      name: '',
      totalSeats: '',
      roomType: '2D',
    });
    setFormError('');
    setFormOpen(true);
  }

  function openEdit(room) {
    setEditing(room);
    setForm({
      cinemaId: String(room.cinemaId ?? ''),
      name: room.name ?? '',
      totalSeats: room.totalSeats != null ? String(room.totalSeats) : '',
      roomType: room.roomType ?? '2D',
    });
    setFormError('');
    setFormOpen(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const cinemaId = Number(form.cinemaId);
    const name = form.name.trim();
    const totalSeats = Number(form.totalSeats);

    if (!cinemaId) return setFormError('Vui lòng chọn rạp chiếu.');
    if (!name) return setFormError('Vui lòng nhập tên phòng chiếu.');
    if (!Number.isFinite(totalSeats) || totalSeats <= 0) {
      return setFormError('Tổng số ghế phải là số lớn hơn 0.');
    }

    const payload = {
      cinemaId,
      name,
      totalSeats: Math.round(totalSeats),
      roomType: form.roomType,
    };

    setSaving(true);
    setFormError('');
    try {
      if (editing) {
        await manageApi.put(`rooms/${editing.roomId}`, payload);
        toast.success('Đã cập nhật phòng chiếu', { description: name });
      } else {
        await manageApi.post('rooms', payload);
        toast.success('Đã thêm phòng chiếu', { description: name });
      }
      setFormOpen(false);
      await reload();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleting) return;
    setRemoving(true);
    try {
      await manageApi.remove(`rooms/${deleting.roomId}`);
      toast.success('Đã xoá phòng chiếu', { description: deleting.name });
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
      selected.map((room) => manageApi.remove(`rooms/${room.roomId}`)),
    );
    const failed = results.filter((r) => r.status === 'rejected').length;
    await reload();
    if (failed > 0) {
      throw new Error(`Không xoá được ${failed}/${selected.length} phòng.`);
    }
    toast.success(`Đã xoá ${selected.length} phòng`);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Phòng chiếu"
        actions={
          <AddGlassButton
            icon={<Plus size={15} strokeWidth={1.9} aria-hidden="true" />}
            onClick={openCreate}
            disabled={cinemas.length === 0}
            title={cinemas.length === 0 ? 'Cần tạo rạp chiếu trước' : undefined}
          >
            Thêm phòng
          </AddGlassButton>
        }
      />

      <div className="flex flex-wrap items-center gap-2">
        <FilterSelect
          label="Lọc theo rạp"
          value={cinemaFilter}
          onChange={setCinemaFilter}
          className="w-full sm:w-64"
          options={[
            { value: 'ALL', label: 'Tất cả rạp chiếu' },
            ...cinemas.map((cinema) => ({
              value: String(cinema.cinemaId),
              label: cinema.name,
            })),
          ]}
        />
      </div>

      {error && rooms.length === 0 ? (
        <Card>
          <ErrorState message={error} onRetry={reload} />
        </Card>
      ) : (
        <DataTable
          columns={[
            {
              key: 'name',
              header: 'Phòng',
              render: (room) => (
                <span className="font-medium text-[var(--color-text-primary)]">{room.name}</span>
              ),
            },
            {
              key: 'cinemaId',
              header: 'Rạp chiếu',
              render: (room) => (
                <span className="text-[var(--color-text-secondary)]">
                  {cinemaName.get(room.cinemaId) ?? `Rạp #${room.cinemaId}`}
                </span>
              ),
            },
            {
              key: 'roomType',
              header: 'Loại phòng',
              render: (room) => <StatusPill tone="brand">{room.roomType ?? '—'}</StatusPill>,
            },
            {
              key: 'totalSeats',
              header: 'Tổng ghế',
              align: 'right',
              render: (room) => (
                <span className="tabular-nums text-[var(--color-text-secondary)]">
                  {room.totalSeats ?? '—'}
                </span>
              ),
            },
          ]}
          rows={filtered}
          rowKey={(room) => room.roomId}
          loading={loading}
          onRetry={reload}
          minWidth={700}
          empty={{
            title: cinemas.length === 0 ? 'Chưa có rạp chiếu' : 'Không có phòng chiếu nào',
            description:
              cinemas.length === 0
                ? 'Tạo rạp chiếu trước, sau đó thêm phòng cho rạp đó.'
                : 'Thêm phòng chiếu đầu tiên cho rạp đã chọn.',
            action:
              cinemas.length > 0 ? (
                <AddGlassButton
                  icon={<Plus size={15} strokeWidth={1.9} aria-hidden="true" />}
                  onClick={openCreate}
                >
                  Thêm phòng
                </AddGlassButton>
              ) : null,
          }}
          bulkDelete={handleBulkDelete}
          bulkLabel="phòng"
          resetKey={cinemaFilter}
          rowMenu={(room) => [
            {
              id: 'edit',
              label: 'Sửa phòng',
              icon: MENU_ICONS.edit,
              onSelect: () => openEdit(room),
            },
            {
              id: 'delete',
              label: 'Xoá phòng',
              icon: MENU_ICONS.delete,
              danger: true,
              onSelect: () => setDeleting(room),
            },
          ]}
        />
      )}


      <Modal
        open={formOpen}
        onClose={saving ? undefined : () => setFormOpen(false)}
        title={editing ? 'Sửa phòng chiếu' : 'Thêm phòng chiếu'}
        description="Phòng chiếu gắn với một rạp và một loại phòng."
        footer={
          <>
            <Button variant="secondary" onClick={() => setFormOpen(false)} disabled={saving}>
              Huỷ
            </Button>
            <Button type="submit" form="room-form" disabled={saving}>
              {saving ? 'Đang lưu...' : editing ? 'Lưu thay đổi' : 'Thêm phòng'}
            </Button>
          </>
        }
      >
        <form id="room-form" onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          <Field label="Rạp chiếu" htmlFor="room-cinema" required className="sm:col-span-2">
            <Select
              id="room-cinema"
              value={form.cinemaId}
              onChange={(event) => updateField('cinemaId', event.target.value)}
            >
              <option value="">— Chọn rạp —</option>
              {cinemas.map((cinema) => (
                <option key={cinema.cinemaId} value={String(cinema.cinemaId)}>
                  {cinema.name} — {cinema.city}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Tên phòng" htmlFor="room-name" required>
            <Input
              id="room-name"
              value={form.name}
              onChange={(event) => updateField('name', event.target.value)}
              placeholder="Ví dụ: P01, IMAX 1"
              maxLength={100}
              autoFocus
            />
          </Field>
          <Field label="Loại phòng" htmlFor="room-type" required>
            <Select
              id="room-type"
              value={form.roomType}
              onChange={(event) => updateField('roomType', event.target.value)}
            >
              {ROOM_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Tổng số ghế" htmlFor="room-seats" required className="sm:col-span-2">
            <Input
              id="room-seats"
              type="number"
              min="1"
              step="1"
              value={form.totalSeats}
              onChange={(event) => updateField('totalSeats', event.target.value)}
              placeholder="Ví dụ: 120"
            />
          </Field>
          {formError && (
            <p className="text-xs text-[var(--color-system-error)] sm:col-span-2">{formError}</p>
          )}
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
        loading={removing}
        title="Xoá phòng chiếu"
        message={
          deleting
            ? `Xoá phòng "${deleting.name}"? Thao tác sẽ bị chặn nếu phòng còn ghế hoặc suất chiếu.`
            : ''
        }
      />
    </div>
  );
}
