'use client';

import { GlassSelect } from '@/components/liquid-glass';

/**
 * Dropdown lọc dùng GlassSelect của Liquid Glass cho các thanh công cụ quản lý.
 * Nhãn được giấu khỏi giao diện (trình đọc màn hình vẫn đọc được) và trigger
 * cao 40px để thẳng hàng với GlassTabs / DateField / SearchField.
 */
export default function FilterSelect({
  label,
  value,
  onChange,
  options,
  placeholder,
  className = '',
  disabled = false,
}) {
  return (
    <div className={`manage-filter-select ${className}`}>
      <GlassSelect
        label={label}
        options={options}
        value={value}
        onValueChange={(next) => {
          if (next !== null && next !== undefined) onChange(next);
        }}
        placeholder={placeholder}
        disabled={disabled}
        tempo="quick"
        className="manage-glass-select"
      />
    </div>
  );
}
