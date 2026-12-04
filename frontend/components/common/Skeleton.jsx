"use client";

import { Skeleton as FabricSkeleton } from '@/components/fabricui/skeleton';

// Khung chờ dùng chung của site: bọc Skeleton của Fabric Kit (hạt dither lướt
// qua) và giữ API cũ (lines/widths/width/height) để các chỗ đang gọi không phải
// viết lại. Muốn một khối lớn thì truyền `height` hoặc `shape="block"`.
export default function Skeleton({
  lines,
  widths = [],
  width = '100%',
  height,
  shape,
  className = '',
  ...props
}) {
  // Nhiều dòng chữ: mỗi dòng một khối --line, xếp dọc theo width đã cho.
  if (lines && lines > 1) {
    return (
      <span
        aria-hidden="true"
        className={`fui fui-skeleton flex flex-col gap-2 ${className}`}
        style={width ? { width } : undefined}
      >
        {Array.from({ length: lines }).map((_, index) => (
          <FabricSkeleton
            key={index}
            shape="line"
            width={widths[index] ?? '100%'}
            style={{ width: widths[index] ?? '100%' }}
          />
        ))}
      </span>
    );
  }

  return (
    <FabricSkeleton
      aria-hidden="true"
      shape={shape ?? (height === undefined && !widths.length ? 'line' : 'block')}
      width={widths[0] ?? width}
      height={height}
      className={className}
      {...props}
    />
  );
}
