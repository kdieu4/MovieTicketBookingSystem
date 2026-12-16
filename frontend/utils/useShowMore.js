"use client";

import { useCallback, useEffect, useState } from 'react';

/**
 * Phân trang kiểu "xem thêm": hiện `step` mục đầu tiên, mỗi lần bấm thêm
 * `step` mục nữa cho tới hết danh sách.
 *
 * resetKey: đổi bộ lọc thì quay về `step` mục đầu (ví dụ chuỗi bộ lọc hiện tại).
 */
export function useShowMore(items, { step = 10, resetKey = '' } = {}) {
  const [count, setCount] = useState(step);

  useEffect(() => {
    setCount(step);
  }, [resetKey, step]);

  const showMore = useCallback(() => {
    setCount((current) => Math.min(items.length, current + step));
  }, [items.length, step]);

  return {
    visible: items.slice(0, count),
    hasMore: items.length > count,
    remaining: Math.max(0, items.length - count),
    total: items.length,
    showMore,
    reset: () => setCount(step),
  };
}
