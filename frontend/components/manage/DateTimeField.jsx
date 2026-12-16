"use client";

// Chọn ngày + giờ cho suất chiếu: ngày dùng DatePicker của Fabric Kit,
// giờ dùng ô giờ gốc của trình duyệt. Giá trị luôn ở dạng 'YYYY-MM-DDTHH:mm'.
import DateField from './DateField';

const TIME_INPUT =
  'h-[38px] w-[104px] shrink-0 rounded-[var(--radius-sm)] border border-[var(--color-border-separator)] bg-[var(--color-bg-secondary)] px-2.5 text-sm text-[var(--color-text-primary)] transition-[border-color,box-shadow] duration-200 focus:border-[var(--color-brand-primary)] focus:ring-2 focus:ring-[var(--color-brand-primary)]/20 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60';

export default function DateTimeField({
  value,
  onChange,
  placeholder = 'Chọn ngày',
  ariaLabelledBy,
}) {
  const datePart = value ? String(value).slice(0, 10) : '';
  const timePart = value && String(value).length >= 16 ? String(value).slice(11, 16) : '09:00';

  function handleDate(nextDate) {
    if (!nextDate) {
      onChange?.('');
      return;
    }
    onChange?.(`${nextDate}T${timePart || '09:00'}`);
  }

  function handleTime(nextTime) {
    if (!datePart) return;
    onChange?.(`${datePart}T${nextTime || '09:00'}`);
  }

  return (
    <div className="flex items-start gap-2">
      <DateField
        value={datePart}
        onChange={handleDate}
        placeholder={placeholder}
        ariaLabelledBy={ariaLabelledBy}
        className="min-w-0 flex-1"
      />
      <label className="sr-only" htmlFor={`${ariaLabelledBy ?? 'datetime'}-time`}>
        Giờ
      </label>
      <input
        id={`${ariaLabelledBy ?? 'datetime'}-time`}
        type="time"
        value={timePart}
        disabled={!datePart}
        onChange={(event) => handleTime(event.target.value)}
        className={TIME_INPUT}
      />
    </div>
  );
}
