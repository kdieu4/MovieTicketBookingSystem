"use client";

import { useCallback, useEffect, useRef, useState } from 'react';
import { manageApi } from '@/services/manageApi';

/**
 * Tải một tài nguyên quản lý qua BFF và tự tải lại khi đường dẫn hoặc bộ lọc đổi.
 * select: hàm biến đổi payload (ví dụ toPage/toArray) trước khi trả về `data`.
 */
export function useList(path, { query, select, enabled = true } = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(enabled);
  const [error, setError] = useState('');

  const requestRef = useRef(0);
  const selectRef = useRef(select);
  selectRef.current = select;
  const queryRef = useRef(query);
  queryRef.current = query;
  const queryKey = JSON.stringify(query ?? null);

  const load = useCallback(async () => {
    if (!enabled) {
      setLoading(false);
      return;
    }

    const requestId = requestRef.current + 1;
    requestRef.current = requestId;
    setLoading(true);
    setError('');

    try {
      const payload = await manageApi.get(path, { query: queryRef.current });
      if (requestId !== requestRef.current) return;
      setData(selectRef.current ? selectRef.current(payload) : payload);
    } catch (err) {
      if (requestId !== requestRef.current) return;
      if (err?.name === 'AbortError') return;
      setError(err?.message || 'Không tải được dữ liệu.');
    } finally {
      if (requestId === requestRef.current) setLoading(false);
    }
    // queryKey đại diện cho queryRef.current; đổi bộ lọc là tải lại.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, queryKey, enabled]);

  useEffect(() => {
    load();
    return () => {
      requestRef.current += 1;
    };
  }, [load]);

  return { data, loading, error, reload: load, setData };
}
