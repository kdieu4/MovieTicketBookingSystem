"use client";

import { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from '@/components/liquid-glass/glass-toast';
import { formatDateTime, manageApi, toPage } from '@/services/manageApi';
import { useManageSession } from '@/components/manage/ManageContext';
import {
  Button,
  Card,
  ErrorState,
  Forbidden,
  PageHeader,
  StatusPill,
} from '@/components/manage/ui';
import { MENU_ICONS } from '@/components/manage/menuIcons';
import { DataTable } from '@/components/manage/table';
import { ConfirmDialog, Modal } from '@/components/manage/Modal';

// Tải toàn bộ người dùng một lần rồi để bảng tự phân trang bằng nút chuyển trang
// của Fabric Kit (số người dùng ít, một lần tải là đủ).
const FETCH_SIZE = 200;

function initialsOf(name) {
  const words = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}

export default function UsersPage() {
  const { isAdmin } = useManageSession();
  if (!isAdmin) return <Forbidden />;
  return <UsersManager />;
}

function UsersManager() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const requestRef = useRef(0);

  const loadUsers = useCallback(async () => {
    const requestId = requestRef.current + 1;
    requestRef.current = requestId;
    setLoading(true);
    setError('');

    try {
      const first = toPage(
        await manageApi.get('users', {
          query: { page: 0, size: FETCH_SIZE, sort: 'createdAt,desc' },
        }),
        FETCH_SIZE,
      );
      if (requestId !== requestRef.current) return;

      let all = first.items;
      if (first.totalPages > 1) {
        const rest = await Promise.all(
          Array.from({ length: first.totalPages - 1 }, (_, i) =>
            manageApi
              .get('users', {
                query: { page: i + 1, size: FETCH_SIZE, sort: 'createdAt,desc' },
              })
              .then((payload) => toPage(payload, FETCH_SIZE).items),
          ),
        );
        if (requestId !== requestRef.current) return;
        all = all.concat(...rest);
      }
      setItems(all);
    } catch (err) {
      if (requestId !== requestRef.current) return;
      setError(err?.message || 'Không tải được danh sách người dùng.');
    } finally {
      if (requestId === requestRef.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUsers();
    return () => {
      requestRef.current += 1;
    };
  }, [loadUsers]);

  const [viewing, setViewing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [removing, setRemoving] = useState(false);

  async function handleDelete() {
    if (!deleting) return;
    setRemoving(true);
    try {
      await manageApi.remove(`users/${deleting.id}`);
      toast.success('Đã xoá người dùng', { description: deleting.email });
      setDeleting(null);
      await loadUsers();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setRemoving(false);
    }
  }

  async function handleBulkDelete(selected) {
    const results = await Promise.allSettled(
      selected.map((user) => manageApi.remove(`users/${user.id}`)),
    );
    const failed = results.filter((r) => r.status === 'rejected').length;
    await loadUsers();
    if (failed > 0) {
      throw new Error(`Không xoá được ${failed}/${selected.length} người dùng.`);
    }
    toast.success(`Đã xoá ${selected.length} người dùng`);
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Người dùng" />

      {error && items.length === 0 ? (
        <Card>
          <ErrorState message={error} onRetry={loadUsers} />
        </Card>
      ) : (
        <>
          <DataTable
            columns={[
              {
                key: 'fullName',
                header: 'Người dùng',
                render: (user) => (
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-primary-container)] text-[11px] font-semibold text-[var(--color-brand-on-primary-container)]">
                      {initialsOf(user.fullName)}
                    </span>
                    <div className="min-w-0">
                      <p className="max-w-56 truncate font-medium text-[var(--color-text-primary)]">
                        {user.fullName || '—'}
                      </p>
                      <p className="mt-0.5 max-w-56 truncate text-xs text-[var(--color-text-secondary)]">
                        {user.email}
                      </p>
                    </div>
                  </div>
                ),
              },
              {
                key: 'phoneNumber',
                header: 'Điện thoại',
                render: (user) => (
                  <span className="text-sm tabular-nums text-[var(--color-text-secondary)]">
                    {user.phoneNumber || '—'}
                  </span>
                ),
              },
              {
                key: 'createdAt',
                header: 'Ngày tạo',
                render: (user) => (
                  <span className="text-sm tabular-nums text-[var(--color-text-secondary)]">
                    {formatDateTime(user.createdAt)}
                  </span>
                ),
              },
              {
                key: 'id',
                header: 'Mã',
                render: (user) => <StatusPill tone="neutral">#{user.id}</StatusPill>,
              },
            ]}
            rows={items}
            rowKey={(user) => user.id}
            loading={loading}
            onRetry={loadUsers}
            minWidth={760}
            empty={{
              title: 'Chưa có người dùng nào',
              description: 'Tài khoản đăng ký mới sẽ xuất hiện tại đây.',
            }}
            bulkDelete={handleBulkDelete}
            bulkLabel="người dùng"
            rowMenu={(user) => [
              {
                id: 'view',
                label: 'Xem chi tiết',
                icon: MENU_ICONS.view,
                onSelect: () => setViewing(user),
              },
              {
                id: 'delete',
                label: 'Xoá người dùng',
                icon: MENU_ICONS.delete,
                danger: true,
                onSelect: () => setDeleting(user),
              },
            ]}
          />

        </>
      )}

      <Modal
        open={Boolean(viewing)}
        onClose={() => setViewing(null)}
        title="Chi tiết người dùng"
        description={viewing ? `Hồ sơ #${viewing.id}` : undefined}
        width="sm"
        footer={
          <Button variant="secondary" onClick={() => setViewing(null)}>
            Đóng
          </Button>
        }
      >
        {viewing && (
          <div className="space-y-0">
            <div className="flex items-center gap-4 pb-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-fill)] text-sm font-semibold text-[var(--color-brand-on-primary)]">
                {initialsOf(viewing.fullName)}
              </span>
              <div className="min-w-0">
                <p className="truncate text-base font-semibold tracking-tight">
                  {viewing.fullName || '—'}
                </p>
                <p className="truncate text-xs text-[var(--color-text-secondary)]">
                  {viewing.email}
                </p>
              </div>
            </div>
            <dl className="divide-y divide-[var(--color-border-separator)] border-t border-[var(--color-border-separator)] text-sm">
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-xs text-[var(--color-text-secondary)]">Điện thoại</dt>
                <dd className="tabular-nums">{viewing.phoneNumber || '—'}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-xs text-[var(--color-text-secondary)]">Ngày tạo</dt>
                <dd className="tabular-nums">{formatDateTime(viewing.createdAt)}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-xs text-[var(--color-text-secondary)]">Cập nhật gần nhất</dt>
                <dd className="tabular-nums">{formatDateTime(viewing.updatedAt)}</dd>
              </div>
            </dl>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
        loading={removing}
        title="Xoá người dùng"
        message={
          deleting
            ? `Xoá hồ sơ của "${deleting.fullName || deleting.email}"? Hành động này không thể hoàn tác.`
            : ''
        }
      />
    </div>
  );
}
