"use client";

// Bọc DatePicker của Fabric Kit (lịch xổ xuống như vải) cho dữ liệu dạng chuỗi
// 'YYYY-MM-DD' mà form và API của site đang dùng.
import { useEffect, useRef } from 'react';
import { DatePicker } from '@/components/fabricui/date-picker';

export const VIETNAM_PRESETS = [
  { label: 'Hôm nay', days: 0 },
  { label: 'Ngày mai', days: 1 },
  { label: 'Tuần sau', days: 7 },
];

/** 'YYYY-MM-DD' → Date (theo lịch địa phương, đúng ngày người dùng thấy). */
export function parseDateValue(value) {
  if (!value) return null;
  const [year, month, day] = String(value).split('-').map(Number);
  if (!year || !month || !day) return null;
  const date = new Date(year, month - 1, day);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** Date → 'YYYY-MM-DD'. */
export function formatDateValue(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return '';
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export default function DateField({
  value,
  onChange,
  presets = VIETNAM_PRESETS,
  placeholder = 'Chọn ngày',
  panelLabel,
  ariaLabelledBy,
  className = '',
}) {
  const wrapRef = useRef(null);

  // Trong hộp thoại có thanh cuộn, bảng lịch mở xuống có thể nằm dưới mép khung:
  // khi lịch mở thì cuộn vừa đủ để thấy trọn bảng.
  useEffect(() => {
    const root = wrapRef.current?.querySelector('.cal');
    if (!root) return undefined;

    let frame = 0;
    const observer = new MutationObserver(() => {
      if (!root.hasAttribute('data-open')) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.querySelector('.cal__panel')?.scrollIntoView({
          block: 'nearest',
          behavior: 'smooth',
        });
      });
    });

    observer.observe(root, { attributes: true, attributeFilter: ['data-open'] });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={wrapRef} className={`manage-date ${className}`}>
      <DatePicker
        value={parseDateValue(value)}
        onValueChange={(date) => onChange?.(formatDateValue(date))}
        presets={presets}
        placeholder={placeholder}
        panelLabel={panelLabel}
        aria-labelledby={ariaLabelledBy}
        className="w-full"
      />
    </div>
  );
}
