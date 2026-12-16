"use client";

// Thành phần giao diện dùng chung cho khu vực quản lý.
// Tất cả lấy token của site (--color-brand-*, --color-bg-*, --radius-*) để giữ
// cùng chất liệu, cùng theme sáng/tối và cùng nhịp chuyển động với phần còn lại.
import { AlertCircle, Inbox } from 'lucide-react';
import { BrandGlassButton } from '@/components/common/BrandButton';

export const INPUT_CLASS =
  'h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-border-separator)] bg-[var(--color-bg-secondary)] px-3.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] transition-[border-color,box-shadow] duration-200 focus:border-[var(--color-brand-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-primary)]/20 disabled:cursor-not-allowed disabled:opacity-60';

const BUTTON_SIZES = {
  md: 'h-10 px-5 text-[13px]',
  sm: 'h-9 px-4 text-xs',
};

const BUTTON_VARIANTS = {
  primary:
    'bg-[var(--color-brand-fill)] text-[var(--color-brand-on-primary)] hover:bg-[var(--color-brand-fill-hover)]',
  secondary:
    'border border-[var(--color-border-opaque-separator)] bg-[var(--color-bg-tertiary)] text-[var(--color-text-primary)] hover:bg-[var(--color-fill-tertiary)]',
  ghost:
    'text-[var(--color-text-secondary)] hover:bg-[var(--color-fill-tertiary)] hover:text-[var(--color-text-primary)]',
  danger:
    'bg-[var(--color-system-error)] text-white hover:brightness-110',
  dangerGhost:
    'text-[var(--color-system-error)] hover:bg-[var(--color-system-error)]/10',
};

/** Nút theo phong cách site: viên thuốc, chữ 600, nhấn nhẹ khi bấm. */
export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  children,
  className = '',
  type = 'button',
  ...rest
}) {
  return (
    <button
      type={type}
      className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full font-semibold whitespace-nowrap transition-[background-color,color,border-color,transform,filter] duration-200 active:scale-95 disabled:pointer-events-none disabled:opacity-50 ${BUTTON_SIZES[size]} ${BUTTON_VARIANTS[variant]} ${className}`}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
}

/** Nút "Thêm ..." bằng kính liquid-glass, cùng chất liệu với nút Đặt vé của site. */
export function AddGlassButton({ children, icon, className = '', style, ...rest }) {
  return (
    <BrandGlassButton
      type="button"
      size="md"
      icon={icon}
      iconPosition="start"
      className={className}
      style={{ fontSize: 13, ...style }}
      {...rest}
    >
      {children}
    </BrandGlassButton>
  );
}

/** Nút biểu tượng tròn cho thao tác trên từng dòng (sửa, xoá, xem). */
export function IconButton({ label, tone = 'default', children, className = '', ...rest }) {
  const toneClass =
    tone === 'danger'
      ? 'hover:bg-[var(--color-system-error)]/10 hover:text-[var(--color-system-error)]'
      : 'hover:bg-[var(--color-fill-tertiary)] hover:text-[var(--color-text-primary)]';
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--color-text-secondary)] transition-colors duration-200 disabled:pointer-events-none disabled:opacity-40 ${toneClass} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function PageHeader({ title, description, actions, children }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-[28px]">{title}</h1>
        {description && (
          <p className="mt-1.5 max-w-2xl text-sm text-[var(--color-text-secondary)]">
            {description}
          </p>
        )}
        {children}
      </div>
      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>
      )}
    </div>
  );
}

export function Card({ className = '', children }) {
  return (
    <section
      className={`rounded-[var(--radius-lg)] border border-[var(--color-border-separator)] bg-[var(--color-bg-tertiary)] ${className}`}
    >
      {children}
    </section>
  );
}

export function Field({ label, htmlFor, labelId, hint, error, required, className = '', children }) {
  return (
    <div className={className}>
      <label
        id={labelId}
        htmlFor={htmlFor}
        className="mb-1.5 block text-xs font-semibold text-[var(--color-text-secondary)]"
      >
        {label}
        {required && <span className="ml-0.5 text-[var(--color-system-error)]">*</span>}
      </label>
      {children}
      {error ? (
        <p className="mt-1.5 text-xs text-[var(--color-system-error)]">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-[var(--color-text-tertiary)]">{hint}</p>
      ) : null}
    </div>
  );
}

export function Input({ className = '', ...rest }) {
  return <input className={`${INPUT_CLASS} ${className}`} {...rest} />;
}

export function Textarea({ className = '', rows = 4, ...rest }) {
  return (
    <textarea
      rows={rows}
      className={`${INPUT_CLASS} h-auto resize-y py-2.5 leading-relaxed ${className}`}
      {...rest}
    />
  );
}

export function Select({ className = '', children, ...rest }) {
  return (
    <select className={`${INPUT_CLASS} appearance-none pr-9 ${className}`} {...rest}>
      {children}
    </select>
  );
}

const PILL_TONES = {
  neutral: 'bg-[var(--color-fill-secondary)] text-[var(--color-text-secondary)]',
  brand:
    'bg-[var(--color-brand-primary-container)] text-[var(--color-brand-on-primary-container)]',
  success: 'bg-[var(--color-brand-primary-container)] text-[var(--color-brand-primary)]',
  warning: 'bg-[var(--color-system-warning)]/10 text-[var(--color-system-warning)]',
  error: 'bg-[var(--color-system-error)]/10 text-[var(--color-system-error)]',
};

export function StatusPill({ tone = 'neutral', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap ${PILL_TONES[tone] ?? PILL_TONES.neutral}`}
    >
      {children}
    </span>
  );
}

/** Chip lọc dùng đúng lớp .chip của site (globals.css). */
export function FilterChip({ active, children, ...rest }) {
  return (
    <button type="button" className="chip" data-active={active ? 'true' : 'false'} {...rest}>
      {children}
    </button>
  );
}

export function EmptyState({ icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-fill-tertiary)] text-[var(--color-text-tertiary)]">
        {icon ?? <Inbox size={22} strokeWidth={1.6} aria-hidden="true" />}
      </span>
      <p className="mt-4 text-sm font-semibold text-[var(--color-text-primary)]">{title}</p>
      {description && (
        <p className="mt-1 max-w-sm text-xs text-[var(--color-text-secondary)]">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-system-error)]/10 text-[var(--color-system-error)]">
        <AlertCircle size={20} strokeWidth={1.7} aria-hidden="true" />
      </span>
      <p className="mt-3 max-w-md text-sm text-[var(--color-text-primary)]">{message}</p>
      {onRetry && (
        <Button variant="secondary" size="sm" className="mt-4" onClick={onRetry}>
          Thử lại
        </Button>
      )}
    </div>
  );
}

export function Forbidden({ message = 'Bạn không có quyền truy cập chức năng này.' }) {
  return (
    <Card>
      <EmptyState
        title="Không đủ quyền truy cập"
        description={message}
      />
    </Card>
  );
}
