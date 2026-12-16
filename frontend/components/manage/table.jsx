"use client";

// Bảng dữ liệu và phân trang dùng chung cho các màn quản lý.
//
// Phần khung (skeleton khi tải, dòng kẻ, hover, trạng thái rỗng) dùng DataTable
// của Fabric Kit. Ô dữ liệu vẫn do React của trang vẽ qua portal vào từng <td>
// để giữ nguyên nút thao tác, icon, ảnh và component nội bộ.
import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, MoreHorizontal, Search } from 'lucide-react';
import { toast } from '@/components/liquid-glass/glass-toast';
import { ContextMenu } from '@/components/fabricui/context-menu';
import { DataTable as FabricDataTable } from '@/components/fabricui/data-table';
import { GlassInput } from '@/components/liquid-glass';
import { ConfirmDialog } from './Modal';
import { ErrorState, EmptyState, Button, IconButton } from './ui';
import './table.css';

export function DataTable({
  columns,
  rows,
  rowKey,
  loading = false,
  error = '',
  onRetry,
  empty,
  actions,
  rowMenu,
  bulkDelete,
  bulkLabel = 'mục',
  selectable,
  pageSize = 10,
  resetKey = '',
  minWidth = 760,
  skeletonRows = 5,
}) {
  const tableRef = useRef(null);
  const menuRef = useRef(null);
  const [slots, setSlots] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [bulkConfirmOpen, setBulkConfirmOpen] = useState(false);
  const [bulkBusy, setBulkBusy] = useState(false);
  const [mounted, setMounted] = useState(false);
  const hasActions = Boolean(rowMenu || actions);
  const canSelect = selectable ?? hasActions;
  const idOf = (row, index) => String(rowKey ? rowKey(row) : index);
  const selectedRows = rows.filter((row, index) => selectedIds.includes(idOf(row, index)));

  useEffect(() => setMounted(true), []);

  // Đổi bộ lọc / tìm kiếm thì về trang đầu và bỏ lựa chọn cũ.
  useEffect(() => {
    setSelectedIds([]);
    setBulkConfirmOpen(false);
  }, [resetKey]);

  const clearSelection = () => {
    setSelectedIds([]);
    tableRef.current?.select([]);
  };

  const fabricColumns = useMemo(() => {
    const cols = columns.map((column) => ({
      key: column.key,
      label: column.header,
      align: column.align === 'right' ? 'end' : undefined,
      html: () => '',
    }));
    if (hasActions) {
      cols.push({
        key: '__actions',
        label: 'Thao tác',
        align: 'end',
        width: rowMenu ? '76px' : '112px',
        html: () => '',
      });
    }
    return cols;
  }, [columns, hasActions, rowMenu]);

  // Mục menu (nhãn/icon) lấy từ hàng đầu; hành động thật tra theo hàng khi chọn.
  const menuItems = useMemo(() => {
    if (!rowMenu || rows.length === 0) return [];
    return rowMenu(rows[0])
      .filter(Boolean)
      .map((entry) => ({
        id: entry.id,
        text: entry.label,
        icon: entry.icon,
        danger: entry.danger,
        disabled: entry.disabled,
      }));
  }, [rowMenu, rows]);

  const rowOfTarget = (target) => {
    const tr = target?.closest?.('tr[data-id]');
    if (!tr) return null;
    const index = rows.findIndex((row, i) => String(rowKey ? rowKey(row) : i) === tr.dataset.id);
    return index === -1 ? null : rows[index];
  };

  const handleMenuSelect = (item, target) => {
    const row = rowOfTarget(target);
    if (!row || !rowMenu) return;
    rowMenu(row).find((entry) => entry?.id === item.id)?.onSelect?.();
  };

  const openRowMenu = (event, row) => {
    const menu = menuRef.current;
    if (!menu) return;
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    menu.openAt(rect.right - 6, rect.bottom + 4, button);
  };

  const handleRender = (tbody) => {
    const next = [];
    const offset = canSelect ? 1 : 0;
    tbody.querySelectorAll('tr[data-id]').forEach((tr) => {
      const id = tr.dataset.id;
      const index = rows.findIndex((row, i) => idOf(row, i) === id);
      if (index === -1) return;
      const tds = tr.querySelectorAll('td');
      columns.forEach((column, colIndex) => {
        const td = tds[colIndex + offset];
        if (!td) return;
        next.push({ key: `${id}-${column.key}`, td, rowIndex: index, colIndex });
      });
      if (hasActions) {
        const td = tds[columns.length + offset];
        if (td) {
          next.push({ key: `${id}-actions`, td, rowIndex: index, colIndex: -1 });
        }
      }
    });
    setSlots(next);
  };

  // Fabric Kit hiện skeleton khi engine ở trạng thái loading; đặt thời gian dài
  // và cho component mount lại (đổi key) khi dữ liệu xong để tắt skeleton.
  useEffect(() => {
    if (!loading) return;
    setSelectedIds([]);
    setBulkConfirmOpen(false);
    tableRef.current?.load(600000);
  }, [loading]);

  const handleBulkConfirm = async () => {
    if (!bulkDelete || selectedRows.length === 0) return;
    setBulkBusy(true);
    try {
      await bulkDelete(selectedRows);
      setBulkConfirmOpen(false);
      clearSelection();
    } catch (err) {
      toast.error(err?.message || 'Không thể xoá các mục đã chọn.');
    } finally {
      setBulkBusy(false);
    }
  };

  if (error) {
    return (
      <div className="manage-dt overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border-separator)] bg-[var(--color-bg-tertiary)]">
        <ErrorState message={error} onRetry={onRetry} />
      </div>
    );
  }

  const plainRowId = (row) => String(rowKey ? rowKey(row) : rows.indexOf(row));

  const dtClassName = [
    'manage-dt',
    loading ? 'manage-dt--loading' : '',
    !loading && rows.length === 0 ? 'manage-dt--empty' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const table = (
    <div className={dtClassName} style={{ '--manage-table-min': `${minWidth}px` }}>
      <FabricDataTable
        ref={tableRef}
        key={`${loading ? 'loading' : 'ready'}-${resetKey}`}
        rows={loading ? [] : rows}
        columns={fabricColumns}
        rowId={plainRowId}
        pageSize={loading ? skeletonRows : pageSize}
        selectable={canSelect}
        summary={(view, from, to) => `<b>${from}–${to}</b> / ${view.length} bản ghi`}
        onSelect={(ids) => setSelectedIds(ids.map(String))}
        onRender={handleRender}
        empty={() => ({ title: '' })}
      >
        {!loading && rows.length === 0 && (
          <EmptyState {...(empty ?? { title: 'Chưa có dữ liệu' })} />
        )}
        {!loading &&
          slots.map((slot) => {
            const row = rows[slot.rowIndex];
            if (!row) return null;
            if (slot.colIndex === -1) {
              const actionsContent = rowMenu ? (
                <div className="flex items-center justify-end">
                  <IconButton label="Thao tác" onClick={(event) => openRowMenu(event, row)}>
                    <MoreHorizontal size={16} strokeWidth={1.8} aria-hidden="true" />
                  </IconButton>
                </div>
              ) : (
                <div className="flex items-center justify-end gap-1">{actions(row)}</div>
              );
              return createPortal(actionsContent, slot.td, slot.key);
            }
            const column = columns[slot.colIndex];
            if (!column) return null;
            const content = column.render ? (
              column.render(row, slot.rowIndex)
            ) : (
              <span className="text-sm text-[var(--color-text-primary)]">
                {row[column.key] ?? '—'}
              </span>
            );
            return createPortal(content, slot.td, slot.key);
          })}
      </FabricDataTable>
    </div>
  );

  const bulkBar =
    mounted &&
    canSelect &&
    !loading &&
    selectedRows.length > 0 &&
    createPortal(
      <div className="manage-dt bulk-dock fui fui-data-table">
        <div className="dt-bulk" data-visible="">
          <div className="dt-bulk__body">
            <span className="dt-bulk__count">{selectedRows.length} đã chọn</span>
            {bulkDelete && (
              <button
                type="button"
                className="fui-btn fui-btn--sm fui-btn--danger"
                onClick={() => setBulkConfirmOpen(true)}
              >
                Xoá đã chọn
              </button>
            )}
            <button
              type="button"
              className="fui-btn fui-btn--sm dt-bulk__close"
              aria-label="Bỏ chọn"
              title="Bỏ chọn"
              onClick={clearSelection}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M6 6l12 12M18 6 6 18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>,
      document.body,
    );

  return (
    <>
      {rowMenu ? (
        <ContextMenu
          menuRef={menuRef}
          items={menuItems}
          label="Thao tác"
          selector="tr[data-id]"
          ignore="button, a, input, select"
          onSelect={handleMenuSelect}
        >
          {table}
        </ContextMenu>
      ) : (
        table
      )}
      {bulkBar}
      {bulkDelete && (
        <ConfirmDialog
          open={bulkConfirmOpen}
          onClose={() => setBulkConfirmOpen(false)}
          onConfirm={handleBulkConfirm}
          loading={bulkBusy}
          title={`Xoá ${selectedRows.length} ${bulkLabel} đã chọn?`}
          message={`Các ${bulkLabel} đã chọn sẽ bị xoá vĩnh viễn. Hành động này không thể hoàn tác.`}
          confirmLabel={`Xoá ${selectedRows.length} ${bulkLabel}`}
        />
      )}
    </>
  );
}

export function Pagination({ page, totalPages, total, onPage }) {
  if (!total && !totalPages) return null;

  const canPrev = page > 0;
  const canNext = page + 1 < totalPages;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
      <p className="text-xs text-[var(--color-text-secondary)]">
        Trang <span className="font-semibold text-[var(--color-text-primary)]">{page + 1}</span> /{' '}
        {Math.max(totalPages, 1)} · {total.toLocaleString('vi-VN')} bản ghi
      </p>
      <div className="flex items-center gap-2">
        <Button
          variant="secondary"
          size="sm"
          disabled={!canPrev}
          onClick={() => onPage(page - 1)}
          icon={<ChevronLeft size={15} strokeWidth={1.8} aria-hidden="true" />}
        >
          Trước
        </Button>
        <Button
          variant="secondary"
          size="sm"
          disabled={!canNext}
          onClick={() => onPage(page + 1)}
        >
          Sau
          <ChevronRight size={15} strokeWidth={1.8} aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}

// Bỏ đổ bóng của ô tìm kiếm kính lỏng (shadow mặc định của GlassInput là 1.74).
const SEARCH_OPTICS = { shadow: 0 };

export function SearchField({ value, onChange, placeholder = 'Tìm kiếm...', className = '' }) {
  return (
    <GlassInput
      optics={SEARCH_OPTICS}
      value={value}
      onValueChange={(next) => onChange(next ?? '')}
      placeholder={placeholder}
      aria-label={placeholder}
      clearLabel="Xoá từ khoá tìm kiếm"
      autoComplete="off"
      shake={false}
      start={<Search size={15} strokeWidth={1.6} aria-hidden="true" />}
      className={className}
    />
  );
}
