"use client";

import { useEffect, useRef, useState } from 'react';

// Hiện dần nội dung khi khối vào trang (thay cho `ascii-reveal`).
// `lazy` (mặc định true): chờ khối vào khung nhìn rồi mới chạy; truyền
// `lazy={false}` để chạy ngay khi mount. Hiệu ứng thuần CSS (xem `.reveal`
// trong app/globals.css) nên vẫn chạy dù JS chậm.
export function Reveal({ children, className = '', loading = false, lazy = true, ...props }) {
  const ref = useRef(null);
  const [pending, setPending] = useState(lazy && !loading);

  useEffect(() => {
    if (!pending) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setPending(false);
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setPending(false);
        observer.disconnect();
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [pending]);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      data-lazy={pending ? 'pending' : undefined}
      {...props}
    >
      {children}
    </div>
  );
}
