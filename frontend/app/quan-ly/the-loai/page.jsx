"use client";

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { toast } from '@/components/liquid-glass/glass-toast';
import { useList } from '@/utils/useList';
import { manageApi, toArray } from '@/services/manageApi';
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
} from '@/components/manage/ui';
import { MENU_ICONS } from '@/components/manage/menuIcons';
import { DataTable } from '@/components/manage/table';
import { ConfirmDialog, Modal } from '@/components/manage/Modal';

export default function GenresPage() {
  const { isAdmin } = useManageSession();
  if (!isAdmin) return <Forbidden />;
  return <GenresManager />;
}

function GenresManager() {
  const { data, loading, error, reload } = useList('genres', { select: toArray });
  const genres = data ?? [];

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [name, setName] = useState('');
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const [deleting, setDeleting] = useState(null);
  const [removing, setRemoving] = useState(false);

  function openCreate() {
    setEditing(null);
    setName('');
    setFormError('');
    setFormOpen(true);
  }

  function openEdit(genre) {
    setEditing(genre);
    setName(genre.name ?? '');
    setFormError('');
    setFormOpen(true);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setFormError('Vui lòng nhập tên thể loại.');
      return;
    }

    setSaving(true);
    setFormError('');
    try {
      if (editing) {
        await manageApi.put(`genres/${editing.genreId}`, { name: trimmed });
        toast.success('Đã cập nhật thể loại', { description: trimmed });
      } else {
        await manageApi.post('genres', { name: trimmed });
        toast.success('Đã thêm thể loại', { description: trimmed });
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
      await manageApi.remove(`genres/${deleting.genreId}`);
      toast.success('Đã xoá thể loại', { description: deleting.name });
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
      selected.map((genre) => manageApi.remove(`genres/${genre.genreId}`)),
    );
    const failed = results.filter((r) => r.status === 'rejected').length;
    await reload();
    if (failed > 0) {
      throw new Error(`Không xoá được ${failed}/${selected.length} thể loại.`);
    }
    toast.success(`Đã xoá ${selected.length} thể loại`);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Thể loại"
        actions={
          <AddGlassButton icon={<Plus size={15} strokeWidth={1.9} aria-hidden="true" />} onClick={openCreate}>
            Thêm thể loại
          </AddGlassButton>
        }
      />

      {error && genres.length === 0 ? (
        <Card>
          <ErrorState message={error} onRetry={reload} />
        </Card>
      ) : (
        <DataTable
          columns={[
            {
              key: 'name',
              header: 'Tên thể loại',
              render: (genre) => (
                <span className="font-medium text-[var(--color-text-primary)]">{genre.name}</span>
              ),
            },
            {
              key: 'id',
              header: 'Mã',
              render: (genre) => (
                <span className="text-xs tabular-nums text-[var(--color-text-secondary)]">
                  #{genre.genreId}
                </span>
              ),
            },
          ]}
          rows={genres}
          rowKey={(genre) => genre.genreId}
          loading={loading}
          onRetry={reload}
          minWidth={520}
          empty={{
            title: 'Chưa có thể loại nào',
            description: 'Thêm thể loại đầu tiên để phân loại phim.',
            action: (
              <AddGlassButton icon={<Plus size={15} strokeWidth={1.9} aria-hidden="true" />} onClick={openCreate}>
                Thêm thể loại
              </AddGlassButton>
            ),
          }}
          bulkDelete={handleBulkDelete}
          bulkLabel="thể loại"
          rowMenu={(genre) => [
            {
              id: 'edit',
              label: 'Sửa thể loại',
              icon: MENU_ICONS.edit,
              onSelect: () => openEdit(genre),
            },
            {
              id: 'delete',
              label: 'Xoá thể loại',
              icon: MENU_ICONS.delete,
              danger: true,
              onSelect: () => setDeleting(genre),
            },
          ]}
        />
      )}


      <Modal
        open={formOpen}
        onClose={saving ? undefined : () => setFormOpen(false)}
        title={editing ? 'Sửa thể loại' : 'Thêm thể loại'}
        description={editing ? `Cập nhật tên cho thể loại #${editing.genreId}.` : 'Tên thể loại mới trong danh mục.'}
        width="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => setFormOpen(false)} disabled={saving}>
              Huỷ
            </Button>
            <Button type="submit" form="genre-form" disabled={saving}>
              {saving ? 'Đang lưu...' : editing ? 'Lưu thay đổi' : 'Thêm thể loại'}
            </Button>
          </>
        }
      >
        <form id="genre-form" onSubmit={handleSubmit} className="space-y-4">
          <Field label="Tên thể loại" htmlFor="genre-name" required error={formError}>
            <Input
              id="genre-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Ví dụ: Hành động, Kinh dị..."
              autoFocus
              maxLength={100}
            />
          </Field>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
        loading={removing}
        title="Xoá thể loại"
        message={
          deleting
            ? `Xoá thể loại "${deleting.name}"? Các phim đang gắn thể loại này sẽ bị gỡ liên kết.`
            : ''
        }
      />
    </div>
  );
}
