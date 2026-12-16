"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShieldAlert } from 'lucide-react';
import { toast } from '@/components/liquid-glass/glass-toast';
import { Button } from './ui';

/** Màn chặn cho tài khoản đã đăng nhập nhưng không có vai trò ADMIN/STAFF. */
export default function NoAccess({ email }) {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      toast.success('Đã đăng xuất');
    } catch {
      toast.warning('Không kết nối được máy chủ', {
        description: 'Phiên trên máy vẫn đã được xoá.',
      });
    } finally {
      setLoggingOut(false);
      window.dispatchEvent(new Event('mtbs-auth-changed'));
      router.push('/');
      router.refresh();
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--color-bg-secondary)] px-4 text-[var(--color-text-primary)]">
      <div className="animate-fade-in w-full max-w-md rounded-[var(--radius-xl)] border border-[var(--color-border-separator)] bg-[var(--color-bg-tertiary)] p-8 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-system-warning)]/10 text-[var(--color-system-warning)]">
          <ShieldAlert size={22} strokeWidth={1.6} aria-hidden="true" />
        </span>
        <h1 className="mt-4 text-xl font-semibold tracking-tight">Không có quyền truy cập</h1>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
          Khu vực quản lý chỉ dành cho tài khoản quản trị viên và nhân viên.
          {email ? (
            <>
              {' '}
              Tài khoản đang đăng nhập: <span className="font-medium text-[var(--color-text-primary)]">{email}</span>.
            </>
          ) : null}
        </p>
        <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
          <Button variant="secondary" onClick={handleLogout} disabled={loggingOut}>
            {loggingOut ? 'Đang đăng xuất...' : 'Đăng xuất'}
          </Button>
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-full bg-[var(--color-brand-fill)] px-5 text-[13px] font-semibold text-[var(--color-brand-on-primary)] transition-colors duration-200 hover:bg-[var(--color-brand-fill-hover)]"
          >
            Về trang chủ
          </Link>
        </div>
      </div>
    </div>
  );
}
