"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTheme } from '@/context/ThemeContext';
import { toast } from '@/components/liquid-glass/glass-toast';
import { getSessionInfo } from '@/services/authApi';
import {
  GlassTabs,
  GlassMenu,
  GlassMenuTrigger,
  GlassMenuContent,
  GlassMenuItem,
  GlassMenuSeparator,
} from '@/components/liquid-glass';

export default function AccountMenu() {
  const [loggingOut, setLoggingOut] = useState(false);
  const [sessionInfo, setSessionInfo] = useState(null);
  const { theme, setTheme } = useTheme();
  const router = useRouter();

  // Chỉ tài khoản có vai trò ADMIN/STAFF mới thấy lối vào khu vực quản lý.
  useEffect(() => {
    let alive = true;
    getSessionInfo()
      .then((info) => {
        if (alive) setSessionInfo(info);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  // Đăng xuất: xoá cookie phía server (route BFF), rồi dọn dữ liệu phiên ở client
  async function handleLogout() {
    setLoggingOut(true);

    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      toast.success('Đã đăng xuất');
    } catch {
      // Phiên trên máy vẫn bị xoá, nên báo bằng cảnh báo thay vì lỗi chặn.
      toast.warning('Không kết nối được máy chủ', {
        description: 'Phiên trên máy vẫn đã được xoá.',
      });
    } finally {
      setLoggingOut(false);
      // Báo cho Header/RequireAuth biết phiên đã mất, không phải chờ đổi trang.
      window.dispatchEvent(new Event('mtbs-auth-changed'));
      router.push('/');
      router.refresh();
    }
  }

  return (
    <GlassMenu tempo="quick">
      {/* Trigger của kit: bấm vào menu "nở" ra từ chính nút này. Chỉ có icon nên bắt buộc aria-label.
          Giữ nguyên chất liệu gốc của kit (kính trong, tự lấy màu nền trang); chỉ ép lại kích thước
          40x40 tròn bằng `!` vì class mặc định h-12 px-5 của GlassMenuTrigger sẽ thắng. */}
      <GlassMenuTrigger
        aria-label="Tài khoản"
        className="h-10! w-10! gap-0 rounded-full px-0! [&_svg]:size-[18px]"
      >
        <UserIcon />
      </GlassMenuTrigger>

      <GlassMenuContent align="end" sideOffset={10} className="w-60 text-[13px]">
        {sessionInfo?.canManage && (
          <>
            <GlassMenuItem render={<Link href="/quan-ly" />}>
              {sessionInfo.isAdmin ? 'Trang quản trị' : 'Trang nhân viên'}
            </GlassMenuItem>
            <GlassMenuSeparator />
          </>
        )}
        <GlassMenuItem render={<Link href="/thong-tin-ca-nhan" />}>
          Thông tin cá nhân
        </GlassMenuItem>
        <GlassMenuItem render={<Link href="/ve-cua-toi" />}>Vé của tôi</GlassMenuItem>
        <GlassMenuItem render={<Link href="/cai-dat" />}>
          Cài đặt tài khoản
        </GlassMenuItem>

        {/* Theme vẫn là GlassTabs: menu chỉ là khung, không tự vẽ chữ hay ô chọn. */}
        <GlassMenuSeparator />
        <div role="group" aria-label="Giao diện" className="px-3.5 py-2">
          <p className="text-[11px] font-semibold tracking-wider text-[var(--color-text-secondary)] uppercase">
            Giao diện
          </p>

          <div className="mt-2">
            <GlassTabs
              aria-label="Chế độ hiển thị"
              size="sm"
              value={theme}
              onValueChange={setTheme}
              options={[
                { value: 'light', label: 'Sáng' },
                { value: 'dark', label: 'Tối' },
              ]}
            />
          </div>
        </div>

        <GlassMenuSeparator />


        <GlassMenuItem
          disabled={loggingOut}
          onSelect={handleLogout}
          // Không dùng `destructive` của kit (đỏ cố định): token lỗi của app tự đổi theo theme.
          className="font-semibold text-[var(--color-system-error)]"
        >
          <LogoutIcon />
          {loggingOut ? 'Đang đăng xuất...' : 'Đăng xuất'}
        </GlassMenuItem>
      </GlassMenuContent>
    </GlassMenu>
  );
}

function LogoutIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d="M11.5 5.5V4a1.5 1.5 0 0 0-1.5-1.5H4.5A1.5 1.5 0 0 0 3 4v10a1.5 1.5 0 0 0 1.5 1.5H10a1.5 1.5 0 0 0 1.5-1.5v-1.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path d="M8 9h7m0 0-2.2-2.2M15 9l-2.2 2.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <circle cx="9" cy="6" r="3" stroke="currentColor" strokeWidth="1.4" />
      <path d="M3.5 15c0-2.8 2.5-5 5.5-5s5.5 2.2 5.5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
