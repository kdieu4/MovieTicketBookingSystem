"use client";

// Hộp thoại dùng thẻ <dialog> gốc của trình duyệt để có sẵn khoá tiêu điểm và
// đóng bằng Esc. Chỉ render khi mở nên form bên trong luôn bắt đầu từ dữ liệu mới.
import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { Button, IconButton } from './ui';

const WIDTHS = {
  sm: 'max-w-md',
  md: 'max-w-xl',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
};

function DialogFrame({ onClose, title, description, width = 'md', footer, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className={`manage-dialog m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] ${WIDTHS[width] ?? WIDTHS.md} rounded-[var(--radius-xl)] border border-[var(--color-border-separator)] bg-[var(--color-bg-tertiary)] p-0 text-[var(--color-text-primary)]`}
      onCancel={(event) => {
        event.preventDefault();
        onClose?.();
      }}
      onClick={(event) => {
        // Bấm ra vùng nền tối bên ngoài khung để đóng.
        if (event.target === ref.current) onClose?.();
      }}
    >
      <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border-separator)] px-6 py-5">
        <div className="min-w-0">
          <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
          {description && (
            <p className="mt-1 text-xs text-[var(--color-text-secondary)]">{description}</p>
          )}
        </div>
        <IconButton label="Đóng" onClick={onClose}>
          <X size={18} strokeWidth={1.7} aria-hidden="true" />
        </IconButton>
      </div>

      <div className="max-h-[calc(100dvh-13rem)] overflow-y-auto px-6 py-5">{children}</div>

      {footer && (
        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[var(--color-border-separator)] px-6 py-4">
          {footer}
        </div>
      )}
    </dialog>
  );
}

export function Modal({ open, ...rest }) {
  if (!open) return null;
  return <DialogFrame {...rest} />;
}

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title = 'Xác nhận xoá',
  message,
  confirmLabel = 'Xoá',
  loading = false,
}) {
  return (
    <Modal
      open={open}
      onClose={loading ? undefined : onClose}
      title={title}
      width="sm"
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={loading}>
            Huỷ
          </Button>
          <Button variant="danger" onClick={onConfirm} disabled={loading}>
            {loading ? 'Đang xoá...' : confirmLabel}
          </Button>
        </>
      }
    >
      <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">{message}</p>
    </Modal>
  );
}
