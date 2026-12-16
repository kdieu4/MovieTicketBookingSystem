"use client";

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { toast } from '@/components/liquid-glass/glass-toast';
import { useList } from '@/utils/useList';
import { manageApi, toPage } from '@/services/manageApi';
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
  StatusPill,
} from '@/components/manage/ui';
import { MENU_ICONS } from '@/components/manage/menuIcons';
import { DataTable } from '@/components/manage/table';
import { ConfirmDialog, Modal } from '@/components/manage/Modal';

const EMPTY_FORM = { name: '', address: '', city: '', phoneNumber: '' };

export default function CinemasPage() {
  const { isAdmin } = useManageSession();
  if (!isAdmin) return <Forbidden />;
  return <CinemasManager />;
}

function CinemasManager() {
  const { data, loading, error, reload } = useList('cinemas', {
    query: { page: 0, size: 200 },
    select: toPage,
  });
  const cinemas = data?.items ?? [];

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const [deleting, setDeleting] = useState(null);
  const [removing, setRemoving] = useState(false);

  function updateField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function openCreate() {
    setEditing(null);
    setForm(EMPTY_FORM);
    setFormError('');
    setFormOpen(true);
  }

  function openEdit(cinema) {
    setEditing(cinema);
    setForm({
      name: cinema.name ?? '',
      address: cinema.address ?? '',
      city: cinema.city ?? '',
      phoneNumber: cinema.phoneNumber ?? '',
    });
    setFormError('');
    setFormOpen(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const payload = {
      name: form.name.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      phoneNumber: form.phoneNumber.trim(),
    };

    if (!payload.name) return setFormError('Vui lòng nhập tên rạp.');
    if (!payload.address) return setFormError('Vui lòng nhập địa chỉ rạp.');
    if (!payload.city) return setFormError('Vui lòng nhập thành phố.');

    setSaving(true);
    setFormError('');
    try {
      if (editing) {
        await manageApi.put(`cinemas/${editing.cinemaId}`, payload);
        toast.success('Đã cập nhật rạp chiếu', { description: payload.name });
      } else {
        await manageApi.post('cinemas', payload);
        toast.success('Đã thêm rạp chiếu', { description: payload.name });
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
      await manageApi.remove(`cinemas/${deleting.cinemaId}`);
      toast.success('Đã xoá rạp chiếu', { description: deleting.name });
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
      selected.map((cinema) => manageApi.remove(`cinemas/${cinema.cinemaId}`)),
    );
    const failed = results.filter((r) => r.status === 'rejected').length;
    await reload();
    if (failed > 0) {
      throw new Error(`Không xoá được ${failed}/${selected.length} rạp.`);
    }
    toast.success(`Đã xoá ${selected.length} rạp`);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Rạp chiếu"
        actions={
          <AddGlassButton icon={<Plus size={15} strokeWidth={1.9} aria-hidden="true" />} onClick={openCreate}>
            Thêm rạp
          </AddGlassButton>
        }
      />

      {error && cinemas.length === 0 ? (
        <Card>
          <ErrorState message={error} onRetry={reload} />
        </Card>
      ) : (
        <DataTable
          columns={[
            {
              key: 'name',
              header: 'Rạp',
              render: (cinema) => (
                <div className="min-w-0">
                  <p className="font-medium text-[var(--color-text-primary)]">{cinema.name}</p>
                  <p className="mt-0.5 max-w-md text-xs text-[var(--color-text-secondary)]">
                    {cinema.address || '—'}
                  </p>
                </div>
              ),
            },
            {
              key: 'city',
              header: 'Thành phố',
              render: (cinema) => (
                <StatusPill tone="neutral">{cinema.city || '—'}</StatusPill>
              ),
            },
            {
              key: 'phoneNumber',
              header: 'Điện thoại',
              render: (cinema) => (
                <span className="text-sm tabular-nums text-[var(--color-text-secondary)]">
                  {cinema.phoneNumber || '—'}
                </span>
              ),
            },
          ]}
          rows={cinemas}
          rowKey={(cinema) => cinema.cinemaId}
          loading={loading}
          onRetry={reload}
          minWidth={720}
          empty={{
            title: 'Chưa có rạp chiếu nào',
            description: 'Thêm rạp đầu tiên, sau đó tạo phòng chiếu cho rạp đó.',
            action: (
              <AddGlassButton icon={<Plus size={15} strokeWidth={1.9} aria-hidden="true" />} onClick={openCreate}>
                Thêm rạp
              </AddGlassButton>
            ),
          }}
          bulkDelete={handleBulkDelete}
          bulkLabel="rạp"
          rowMenu={(cinema) => [
            {
              id: 'edit',
              label: 'Sửa rạp',
              icon: MENU_ICONS.edit,
              onSelect: () => openEdit(cinema),
            },
            {
              id: 'delete',
              label: 'Xoá rạp',
              icon: MENU_ICONS.delete,
              danger: true,
              onSelect: () => setDeleting(cinema),
            },
          ]}
        />
      )}


      <Modal
        open={formOpen}
        onClose={saving ? undefined : () => setFormOpen(false)}
        title={editing ? 'Sửa rạp chiếu' : 'Thêm rạp chiếu'}
        description="Thông tin này hiển thị trên trang rạp chiếu của khách hàng."
        footer={
          <>
            <Button variant="secondary" onClick={() => setFormOpen(false)} disabled={saving}>
              Huỷ
            </Button>
            <Button type="submit" form="cinema-form" disabled={saving}>
              {saving ? 'Đang lưu...' : editing ? 'Lưu thay đổi' : 'Thêm rạp'}
            </Button>
          </>
        }
      >
        <form id="cinema-form" onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          <Field label="Tên rạp" htmlFor="cinema-name" required className="sm:col-span-2">
            <Input
              id="cinema-name"
              value={form.name}
              onChange={(event) => updateField('name', event.target.value)}
              placeholder="Ví dụ: Seenema Quận 1"
              maxLength={255}
              autoFocus
            />
          </Field>
          <Field label="Địa chỉ" htmlFor="cinema-address" required className="sm:col-span-2">
            <Input
              id="cinema-address"
              value={form.address}
              onChange={(event) => updateField('address', event.target.value)}
              placeholder="Số nhà, đường, phường..."
              maxLength={255}
            />
          </Field>
          <Field label="Thành phố" htmlFor="cinema-city" required>
            <Input
              id="cinema-city"
              value={form.city}
              onChange={(event) => updateField('city', event.target.value)}
              placeholder="Ví dụ: TP. Hồ Chí Minh"
              maxLength={100}
            />
          </Field>
          <Field label="Điện thoại" htmlFor="cinema-phone">
            <Input
              id="cinema-phone"
              value={form.phoneNumber}
              onChange={(event) => updateField('phoneNumber', event.target.value)}
              placeholder="Ví dụ: 028 1234 5678"
              maxLength={20}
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
        title="Xoá rạp chiếu"
        message={
          deleting
            ? `Xoá rạp "${deleting.name}"? Thao tác sẽ bị chặn nếu rạp còn phòng chiếu hoặc suất chiếu.`
            : ''
        }
      />
    </div>
  );
}
