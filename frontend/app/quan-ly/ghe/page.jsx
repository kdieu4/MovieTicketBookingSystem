"use client";

import { useEffect, useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import { toast } from '@/components/liquid-glass/glass-toast';
import { useList } from '@/utils/useList';
import { manageApi, toArray, toPage } from '@/services/manageApi';
import { useManageSession } from '@/components/manage/ManageContext';
import {
  AddGlassButton,
  Button,
  Card,
  EmptyState,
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

// Mảng rỗng dùng chung để giữ nguyên tham chiếu khi chưa có dữ liệu
// (tránh useMemo/useEffect chạy lại mỗi lần render).
const EMPTY = [];

const SEAT_TYPES = [
  { value: 'NORMAL', label: 'Thường' },
  { value: 'VIP', label: 'VIP' },
  { value: 'COUPLE', label: 'Cặp đôi' },
];

const SEAT_TYPE_LABEL = Object.fromEntries(SEAT_TYPES.map((item) => [item.value, item.label]));

const SEAT_TONE = { NORMAL: 'neutral', VIP: 'brand', COUPLE: 'success' };

function seatLabel(seat) {
  return `${seat.seatRow ?? ''}${seat.seatNumber ?? ''}`;
}

export default function SeatsPage() {
  const { isAdmin } = useManageSession();
  if (!isAdmin) return <Forbidden />;
  return <SeatsManager />;
}

function SeatsManager() {
  const roomsList = useList('rooms', { select: toArray });
  const cinemasList = useList('cinemas', {
    query: { page: 0, size: 200 },
    select: toPage,
  });

  const rooms = roomsList.data ?? EMPTY;
  const cinemas = cinemasList.data?.items ?? EMPTY;

  const [roomId, setRoomId] = useState('');
  const [rowFilter, setRowFilter] = useState('ALL');

  // Chọn phòng đầu tiên khi danh sách phòng về; nếu phòng đang chọn bị xoá thì chọn lại.
  useEffect(() => {
    if (rooms.length === 0) {
      if (roomId) setRoomId('');
      return;
    }
    if (!roomId || !rooms.some((room) => String(room.roomId) === roomId)) {
      setRoomId(String(rooms[0].roomId));
      setRowFilter('ALL');
    }
  }, [rooms, roomId]);

  const seatsList = useList(`rooms/${roomId}/seats`, {
    select: toArray,
    enabled: Boolean(roomId),
  });
  const seats = seatsList.data ?? EMPTY;

  const selectedRoom = rooms.find((room) => String(room.roomId) === roomId) ?? null;
  const selectedCinema = selectedRoom
    ? cinemas.find((cinema) => cinema.cinemaId === selectedRoom.cinemaId)
    : null;

  const rows = useMemo(() => {
    const letters = Array.from(new Set(seats.map((seat) => seat.seatRow))).sort();
    return letters;
  }, [seats]);

  const filteredSeats = useMemo(() => {
    const list =
      rowFilter === 'ALL'
        ? seats
        : seats.filter((seat) => seat.seatRow === rowFilter);
    return [...list].sort(
      (a, b) =>
        String(a.seatRow).localeCompare(String(b.seatRow)) ||
        Number(a.seatNumber) - Number(b.seatNumber),
    );
  }, [seats, rowFilter]);


  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ seatRow: '', seatNumber: '', seatType: 'NORMAL' });
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const [deleting, setDeleting] = useState(null);
  const [removing, setRemoving] = useState(false);

  const loading = roomsList.loading || cinemasList.loading || (Boolean(roomId) && seatsList.loading && seats.length === 0);
  const error = roomsList.error || cinemasList.error || seatsList.error;
  const reloadAll = () => {
    roomsList.reload();
    cinemasList.reload();
    if (roomId) seatsList.reload();
  };

  function updateField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (formError) setFormError('');
  }

  function openCreate() {
    setEditing(null);
    setForm({ seatRow: '', seatNumber: '', seatType: 'NORMAL' });
    setFormError('');
    setFormOpen(true);
  }

  function openEdit(seat) {
    setEditing(seat);
    setForm({
      seatRow: seat.seatRow ?? '',
      seatNumber: seat.seatNumber != null ? String(seat.seatNumber) : '',
      seatType: seat.seatType ?? 'NORMAL',
    });
    setFormError('');
    setFormOpen(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const seatRow = form.seatRow.trim().toUpperCase();
    const seatNumber = Number(form.seatNumber);

    if (!seatRow) return setFormError('Vui lòng nhập hàng ghế (ví dụ: A).');
    if (!/^[A-Z]{1,2}$/.test(seatRow)) {
      return setFormError('Hàng ghế gồm 1–2 chữ cái, ví dụ A, B, AA.');
    }
    if (!Number.isFinite(seatNumber) || seatNumber <= 0) {
      return setFormError('Số ghế phải là số lớn hơn 0.');
    }

    const payload = {
      roomId: Number(roomId),
      seatRow,
      seatNumber: Math.round(seatNumber),
      seatType: form.seatType,
    };

    setSaving(true);
    setFormError('');
    try {
      if (editing) {
        await manageApi.put(`seats/${editing.id}`, payload);
        toast.success('Đã cập nhật ghế', { description: seatLabel(payload) });
      } else {
        await manageApi.post(`rooms/${roomId}/seats`, payload);
        toast.success('Đã thêm ghế', { description: seatLabel(payload) });
      }
      setFormOpen(false);
      await seatsList.reload();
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
      await manageApi.remove(`seats/${deleting.id}`);
      toast.success('Đã xoá ghế', { description: seatLabel(deleting) });
      setDeleting(null);
      await seatsList.reload();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setRemoving(false);
    }
  }

  async function handleBulkDelete(selected) {
    const results = await Promise.allSettled(
      selected.map((seat) => manageApi.remove(`seats/${seat.id}`)),
    );
    const failed = results.filter((r) => r.status === 'rejected').length;
    await seatsList.reload();
    if (failed > 0) {
      throw new Error(`Không xoá được ${failed}/${selected.length} ghế.`);
    }
    toast.success(`Đã xoá ${selected.length} ghế`);
  }

  const roomOptions = cinemas.length
    ? cinemas.map((cinema) => ({
        cinema,
        rooms: rooms.filter((room) => room.cinemaId === cinema.cinemaId),
      }))
    : [];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Ghế"
        actions={
          <AddGlassButton
            icon={<Plus size={15} strokeWidth={1.9} aria-hidden="true" />}
            onClick={openCreate}
            disabled={!roomId}
          >
            Thêm ghế
          </AddGlassButton>
        }
      />

      <div className="flex flex-wrap items-center gap-2">
        <FilterSelect
          label="Chọn phòng chiếu"
          value={roomId}
          onChange={(next) => {
            setRoomId(next);
            setRowFilter('ALL');
          }}
          className="w-full sm:w-96"
          disabled={rooms.length === 0}
          placeholder="Chưa có phòng chiếu"
          options={roomOptions.flatMap(({ cinema, rooms: cinemaRooms }) =>
            cinemaRooms.map((room) => ({
              value: String(room.roomId),
              label: `${cinema.name} — ${room.name} · ${room.roomType} · ${room.totalSeats} ghế`,
            })),
          )}
        />

        {selectedRoom && (
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-text-secondary)]">
            <StatusPill tone="neutral">{selectedRoom.roomType}</StatusPill>
            <span>
              {selectedCinema?.name ?? `Rạp #${selectedRoom.cinemaId}`} · {seats.length} ghế đã tạo
            </span>
          </div>
        )}
      </div>

      {rows.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant={rowFilter === 'ALL' ? 'secondary' : 'ghost'}
            size="sm"
            onClick={() => setRowFilter('ALL')}
          >
            Tất cả hàng
          </Button>
          {rows.map((letter) => (
            <Button
              key={letter}
              variant={rowFilter === letter ? 'secondary' : 'ghost'}
              size="sm"
              onClick={() => setRowFilter(letter)}
            >
              Hàng {letter}
            </Button>
          ))}
        </div>
      )}

      {!roomId ? (
        <Card>
          <EmptyState
            title="Chưa có phòng chiếu"
            description="Tạo phòng chiếu trước, sau đó thêm sơ đồ ghế cho phòng đó."
          />
        </Card>
      ) : error && seats.length === 0 ? (
        <Card>
          <ErrorState message={error} onRetry={reloadAll} />
        </Card>
      ) : (
        <DataTable
          columns={[
            {
              key: 'label',
              header: 'Ghế',
              render: (seat) => (
                <span className="font-semibold tabular-nums text-[var(--color-text-primary)]">
                  {seatLabel(seat)}
                </span>
              ),
            },
            {
              key: 'seatRow',
              header: 'Hàng',
              render: (seat) => (
                <span className="text-[var(--color-text-secondary)]">{seat.seatRow}</span>
              ),
            },
            {
              key: 'seatNumber',
              header: 'Số ghế',
              render: (seat) => (
                <span className="tabular-nums text-[var(--color-text-secondary)]">{seat.seatNumber}</span>
              ),
            },
            {
              key: 'seatType',
              header: 'Loại ghế',
              render: (seat) => (
                <StatusPill tone={SEAT_TONE[seat.seatType] ?? 'neutral'}>
                  {SEAT_TYPE_LABEL[seat.seatType] ?? seat.seatType ?? '—'}
                </StatusPill>
              ),
            },
          ]}
          rows={filteredSeats}
          rowKey={(seat) => seat.id}
          loading={loading || seatsList.loading}
          onRetry={reloadAll}
          minWidth={600}
          empty={{
            title: 'Phòng này chưa có ghế',
            description: 'Thêm ghế đầu tiên, hoặc tạo lần lượt theo hàng và số ghế.',
            action: (
              <AddGlassButton
                icon={<Plus size={15} strokeWidth={1.9} aria-hidden="true" />}
                onClick={openCreate}
              >
                Thêm ghế
              </AddGlassButton>
            ),
          }}
          bulkDelete={handleBulkDelete}
          bulkLabel="ghế"
          resetKey={`${roomId}-${rowFilter}`}
          rowMenu={(seat) => [
            {
              id: 'edit',
              label: 'Sửa ghế',
              icon: MENU_ICONS.edit,
              onSelect: () => openEdit(seat),
            },
            {
              id: 'delete',
              label: 'Xoá ghế',
              icon: MENU_ICONS.delete,
              danger: true,
              onSelect: () => setDeleting(seat),
            },
          ]}
        />
      )}


      <Modal
        open={formOpen}
        onClose={saving ? undefined : () => setFormOpen(false)}
        title={editing ? 'Sửa ghế' : 'Thêm ghế'}
        description={
          selectedRoom
            ? `Phòng ${selectedRoom.name}${selectedCinema ? ` — ${selectedCinema.name}` : ''}`
            : 'Chọn phòng chiếu trước khi thêm ghế.'
        }
        width="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => setFormOpen(false)} disabled={saving}>
              Huỷ
            </Button>
            <Button type="submit" form="seat-form" disabled={saving}>
              {saving ? 'Đang lưu...' : editing ? 'Lưu thay đổi' : 'Thêm ghế'}
            </Button>
          </>
        }
      >
        <form id="seat-form" onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          <Field label="Hàng ghế" htmlFor="seat-row" required>
            <Input
              id="seat-row"
              value={form.seatRow}
              onChange={(event) => updateField('seatRow', event.target.value.toUpperCase())}
              placeholder="Ví dụ: A"
              maxLength={2}
              autoFocus
            />
          </Field>
          <Field label="Số ghế" htmlFor="seat-number" required>
            <Input
              id="seat-number"
              type="number"
              min="1"
              step="1"
              value={form.seatNumber}
              onChange={(event) => updateField('seatNumber', event.target.value)}
              placeholder="Ví dụ: 1"
            />
          </Field>
          <Field label="Loại ghế" htmlFor="seat-type" className="sm:col-span-2">
            <Select
              id="seat-type"
              value={form.seatType}
              onChange={(event) => updateField('seatType', event.target.value)}
            >
              {SEAT_TYPES.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </Select>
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
        title="Xoá ghế"
        message={
          deleting
            ? `Xoá ghế ${seatLabel(deleting)} khỏi phòng? Ghế đã bán có thể bị ràng buộc bởi đơn đặt vé.`
            : ''
        }
      />
    </div>
  );
}
