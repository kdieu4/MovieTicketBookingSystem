"use client";

// Khung giao diện khu vực quản lý: thanh bên + thanh trên cùng + nội dung.
// Dùng đúng token và chất liệu của site (nền parchment, viền hairline, chữ
// Be Vietnam Pro, xanh thương hiệu) để đồng nhất với các trang khách hàng.
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Home, LogOut, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { toast } from '@/components/liquid-glass/glass-toast';
import { BRAND_NAME } from '@/styles/tokens';
import { ManageSessionProvider } from './ManageContext';
import { MANAGE_ROLE_LABEL, navForSession, primaryRole, titleForPath } from './nav';
import { IconButton, StatusPill } from './ui';

function initialsOf(email) {
  const name = String(email || '').trim();
  if (!name) return '?';
  return name.slice(0, 2).toUpperCase();
}

export default function ManageShell({ session, children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [navOpen, setNavOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const sections = navForSession(session);
  const role = primaryRole(session);
  const pageTitle = titleForPath(pathname, session);

  // Cần ở client mới tạo portal được cho ngăn kéo mobile.
  useEffect(() => setMounted(true), []);

  // Đổi trang thì đóng ngăn kéo trên điện thoại.
  useEffect(() => {
    setNavOpen(false);
  }, [pathname]);

  // Ngăn kéo mở thì không cho trang phía sau cuộn.
  useEffect(() => {
    if (!navOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [navOpen]);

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
      router.push('/dang-nhap');
      router.refresh();
    }
  }

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-[var(--color-border-separator)] px-5">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[var(--color-text-primary)] transition-opacity hover:opacity-80"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-brand-primary)]">
            <span className="h-3 w-3 rounded-full bg-[var(--color-brand-fill)]" />
          </span>
          <span className="text-base font-semibold tracking-tight">{BRAND_NAME}</span>
        </Link>
        <IconButton label="Đóng menu" className="lg:hidden" onClick={() => setNavOpen(false)}>
          <X size={18} strokeWidth={1.7} aria-hidden="true" />
        </IconButton>
      </div>

      <nav aria-label="Điều hướng quản lý" className="flex-1 overflow-y-auto px-3 py-4">
        {sections.map((section) => (
          <div key={section.group ?? 'root'} className="mb-5 last:mb-0">
            {section.group && (
              <p className="px-3 pb-1.5 text-[11px] font-semibold tracking-wider text-[var(--color-text-tertiary)] uppercase">
                {section.group}
              </p>
            )}
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const active = item.exact
                  ? pathname === item.href
                  : pathname.startsWith(item.href);
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center gap-2.5 rounded-[var(--radius-sm)] px-3 py-2 text-[13px] transition-colors duration-150 ${
                        active
                          ? 'bg-[var(--color-brand-primary-container)] font-semibold text-[var(--color-brand-on-primary-container)]'
                          : 'font-medium text-[var(--color-text-secondary)] hover:bg-[var(--color-fill-tertiary)] hover:text-[var(--color-text-primary)]'
                      }`}
                    >
                      <Icon size={17} strokeWidth={1.6} aria-hidden="true" />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="shrink-0 border-t border-[var(--color-border-separator)] p-3">
        <div className="flex items-center gap-3 px-2 py-2">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand-fill)] text-[11px] font-semibold text-[var(--color-brand-on-primary)]">
            {initialsOf(session.email)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-[var(--color-text-primary)]">
              {session.email ?? 'Tài khoản'}
            </p>
            <p className="text-[11px] text-[var(--color-text-secondary)]">
              {MANAGE_ROLE_LABEL[role] ?? 'Thành viên'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="mt-1 flex w-full items-center gap-2.5 rounded-[var(--radius-sm)] px-3 py-2 text-[13px] font-semibold text-[var(--color-system-error)] transition-colors duration-150 hover:bg-[var(--color-system-error)]/10 disabled:opacity-60"
        >
          <LogOut size={16} strokeWidth={1.6} aria-hidden="true" />
          {loggingOut ? 'Đang đăng xuất...' : 'Đăng xuất'}
        </button>
      </div>
    </div>
  );

  return (
    <ManageSessionProvider session={session}>
      <div className="flex min-h-screen bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] transition-colors duration-200">
        {/* Sidebar sticky (không dùng fixed): template.tsx bọc trang trong .page-enter
            có transform, khiến fixed neo theo chiều cao cả trang và đẩy mục Đăng xuất
            xuống dưới khi danh sách dài thêm. Sticky vẫn bám theo màn hình. */}
        <aside className="sticky top-0 z-40 hidden h-screen w-[264px] shrink-0 border-r border-[var(--color-border-separator)] bg-[var(--color-bg-tertiary)] lg:block">
          {sidebar}
        </aside>

        {/* Ngăn kéo mobile tạo qua portal vào body để thoát khỏi .page-enter có transform. */}
        {mounted &&
          navOpen &&
          createPortal(
            <div className="fixed inset-0 z-50 lg:hidden">
              <button
                type="button"
                aria-label="Đóng menu"
                onClick={() => setNavOpen(false)}
                className="absolute inset-0 h-full w-full cursor-default bg-black/40 backdrop-blur-sm"
              />
              <aside className="animate-fade-in absolute inset-y-0 left-0 w-[280px] max-w-[85vw] border-r border-[var(--color-border-separator)] bg-[var(--color-bg-tertiary)]">
                {sidebar}
              </aside>
            </div>,
            document.body,
          )}

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 border-b border-[var(--color-border-separator)] bg-[var(--color-bg-translucent-header)] backdrop-blur-xl backdrop-saturate-180">
            <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
              <div className="flex min-w-0 items-center gap-2">
                <IconButton
                  label="Mở menu"
                  className="lg:hidden"
                  onClick={() => setNavOpen(true)}
                >
                  <Menu size={19} strokeWidth={1.7} aria-hidden="true" />
                </IconButton>
                <span className="truncate text-base font-semibold tracking-tight">
                  {pageTitle}
                </span>
              </div>

              <div className="flex items-center gap-1 sm:gap-2">
                <span className="hidden sm:block">
                  <StatusPill tone="brand">{MANAGE_ROLE_LABEL[role]}</StatusPill>
                </span>
                <IconButton
                  label={theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
                  onClick={toggleTheme}
                >
                  {theme === 'dark' ? (
                    <Sun size={17} strokeWidth={1.6} aria-hidden="true" />
                  ) : (
                    <Moon size={17} strokeWidth={1.6} aria-hidden="true" />
                  )}
                </IconButton>
                <Link
                  href="/"
                  aria-label="Về trang chủ"
                  title="Về trang chủ"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--color-text-secondary)] transition-colors duration-200 hover:bg-[var(--color-fill-tertiary)] hover:text-[var(--color-text-primary)]"
                >
                  <Home size={17} strokeWidth={1.6} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </header>

          <main className="animate-fade-in mx-auto w-full max-w-7xl px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
            {children}
          </main>
        </div>
      </div>
    </ManageSessionProvider>
  );
}
