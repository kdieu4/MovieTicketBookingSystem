"use client";

import { useState } from 'react';
import Image from 'next/image';
import Skeleton from '@/components/common/Skeleton';

// Ảnh poster dùng chung: trong lúc tải hiện khung chờ của Fabric Kit, ảnh hỏng
// hoặc không có thì rơi về khối xám thay vì để trình duyệt in alt text.
// Nhận `className` cho khung ngoài (kích thước, bo góc) — ảnh luôn phủ kín khung.
//
// Ảnh Supabase đi qua next/image để máy chủ trả đúng cỡ đang hiển thị (thẻ vé chỉ
// cần ~96px, không phải tấm poster gốc cả MB); host khác thì dùng thẻ img thường.
const OPTIMIZED_HOST = 'supabase.co';

function isOptimizable(src) {
  try {
    const url = new URL(src, 'http://localhost');
    return url.hostname === OPTIMIZED_HOST || url.hostname.endsWith(`.${OPTIMIZED_HOST}`);
  } catch {
    return false;
  }
}
export default function Poster({
  src,
  alt = 'Poster phim',
  className = '',
  imgClassName = '',
  sizes,
  priority = false,
  ...props
}) {
  const [state, setState] = useState(src ? 'loading' : 'empty');

  if (!src || state === 'error' || state === 'empty') {
    return (
      <span
        aria-hidden="true"
        className={`flex items-center justify-center bg-[var(--color-fill-tertiary)] text-center text-[11px] leading-tight text-[var(--color-text-tertiary)] ${className}`}
      >
        Không có ảnh
      </span>
    );
  }

  return (
    <span className={`relative block overflow-hidden ${className}`}>
      {state === 'loading' && (
        <Skeleton shape="block" width="100%" height="100%" className="absolute inset-0 rounded-none" />
      )}
      {isOptimizable(src) ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          onLoad={() => setState('ready')}
          onError={() => setState('error')}
          className={`object-cover transition-opacity duration-300 ${state === 'loading' ? 'opacity-0' : 'opacity-100'} ${imgClassName}`}
          {...props}
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          onLoad={() => setState('ready')}
          onError={() => setState('error')}
          className={`h-full w-full object-cover transition-opacity duration-300 ${state === 'loading' ? 'opacity-0' : 'opacity-100'} ${imgClassName}`}
          {...props}
        />
      )}
    </span>
  );
}
