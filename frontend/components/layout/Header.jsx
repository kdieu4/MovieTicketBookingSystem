"use client";

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { BRAND_NAME } from '@/styles/tokens';
import AccountMenu from '@/components/account/AccountMenu';
import { getSession } from '@/services/authApi';
import { MOVIE_API_PATHS, movieUrl } from '@/services/movieEndpoints';
import { Button } from 'glisse';
import { GlassSearch, GlassTabs } from '@/components/liquid-glass';
import { BrandGlassButton } from '@/components/common/BrandButton';

const NAV_LINKS = [
  { label: 'Trang chủ', href: '/' },
  { label: 'Rạp chiếu', href: '/rap-chieu' },
  { label: 'Ưu đãi', href: '/uu-dai' },
];

// Chỉ hiện khi đang xem chi tiết phim, chèn giữa "Trang chủ" và "Rạp chiếu".
const MOVIE_TAB = { label: 'Phim', href: '/#phim', detailOnly: true };

// Màn không có tab riêng trên thanh điều hướng: hiện tên màn đang mở ngay cạnh cụm tab
// (trượt vào từ bên phải) để người dùng vẫn biết mình đang ở đâu.
const PAGE_TITLES = [
  { match: /^\/ve-cua-toi/, label: 'Vé của tôi' },
  { match: /^\/cai-dat/, label: 'Quản lý tài khoản' },
  { match: /^\/thong-tin-ca-nhan/, label: 'Thông tin cá nhân' },
  { match: /^\/phim\//, label: 'Chi tiết phim' },
  { match: /^\/payment\//, label: 'Thanh toán' },
  { match: /^\/dang-nhap/, label: 'Đăng nhập' },
  { match: /^\/ho-tro/, label: 'Hỗ trợ' },
  { match: /^\/huong-dan-dat-ve/, label: 'Hướng dẫn đặt vé' },
  { match: /^\/faq/, label: 'Câu hỏi thường gặp' },
  { match: /^\/dieu-khoan/, label: 'Điều khoản' },
];

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8080/api';
const SEARCH_LIMIT = 6;
const SEARCH_DEBOUNCE_MS = 250;

// Ô tìm kiếm nằm trong header nên không đổ bóng: bóng của kính sẽ tràn xuống
// đường viền header. `shadow: 0` là tuỳ chọn chính thức của kit (GlassOptics).
const HEADER_SEARCH_OPTICS = { shadow: 0 };

// Kết quả tìm phim trả về từ movie-service, đổi sang dạng mà GlassSearch hiểu.
async function searchMoviesLayer(query, signal) {
  const keyword = query.trim();
  if (!keyword) return [];
  // GlassSearch hỏi lại mỗi lần gõ: chờ một nhịp rồi mới gọi movie-service.
  await new Promise((resolve) => setTimeout(resolve, SEARCH_DEBOUNCE_MS));
  if (signal.aborted) return [];
  const res = await fetch(
    movieUrl(API_BASE, MOVIE_API_PATHS.movieSearch, { q: keyword, limit: SEARCH_LIMIT }),
    { signal }
  );
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const movies = await res.json();
  return (Array.isArray(movies) ? movies : []).map((movie) => ({
    value: String(movie.movieId),
    label: movie.title ?? '',
    description: [movie.director, movie.releaseDate?.slice(0, 4)]
      .filter(Boolean)
      .join(' · '),
    keywords: [movie.director, ...(movie.genres ?? []).map((g) => g.name)].filter(Boolean),
  }));
}

const SEARCH_ANIMATIONS = `
/* Thanh tab nở ra để chứa nhãn: khung rộng dần từ 0 nên kính của thanh tab
   (GlassLens theo dõi kích thước host) lớn ra cùng, nhãn mới trượt vào bên trong. */
@keyframes hdr-tab-label-grow {
  from { max-width: 0; }
  to { max-width: 22rem; }
}
/* Nhãn trượt sang phải, từ phía sau các tab, vào chỗ của nó trong thân kính. */
@keyframes hdr-page-label-in {
  from { opacity: 0; translate: -100% 0; filter: blur(2px); }
  55% { opacity: 1; }
  to { opacity: 1; translate: 0 0; filter: blur(0); }
}
.hdr-tab-label { animation: hdr-tab-label-grow 420ms cubic-bezier(0.22, 1, 0.36, 1) both; }
.hdr-page-label { animation: hdr-page-label-in 420ms cubic-bezier(0.22, 1, 0.36, 1) both; }
@media (prefers-reduced-motion: reduce) {
  .hdr-tab-label, .hdr-page-label { animation: none !important; }
}
`;

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  // Vì cookie phiên là httpOnly, header hỏi route BFF; null = chưa biết.
  const [hasSession, setHasSession] = useState(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    let active = true;

    async function checkSession() {
      try {
        const ok = await getSession();
        if (active) setHasSession(ok);
      } catch {
        if (active) setHasSession(false);
      }
    }

    checkSession();
    // Đăng xuất tại chỗ không đổi pathname, nên phải nghe sự kiện để cập nhật ngay.
    window.addEventListener('mtbs-auth-changed', checkSession);

    return () => {
      active = false;
      window.removeEventListener('mtbs-auth-changed', checkSession);
    };
  }, [pathname]);

  // Trang chi tiết phim có thêm tab "Phim" trên thanh điều hướng nổi.
  const isMovieDetail = pathname?.startsWith('/phim/') ?? false;
  const navLinks = isMovieDetail
    ? [NAV_LINKS[0], MOVIE_TAB, ...NAV_LINKS.slice(1)]
    : NAV_LINKS;


  const activeIndex = navLinks.findIndex((link) =>
    link.detailOnly
      ? isMovieDetail
      : link.href === '/'
        ? pathname === '/'
        : pathname?.startsWith(link.href)
  );

  // Tên màn đang mở cho các trang không có tab riêng (vé của tôi, quản lý tài khoản, chi tiết phim…)
  const pageLabel = PAGE_TITLES.find((page) => page.match.test(pathname ?? ''))?.label ?? '';


  // Các lớp mà GlassSearch tìm trong đó: hiện chỉ có phim, lấy từ movie-service.
  const searchLayers = useMemo(
    () => [
      {
        value: 'movies',
        label: 'Phim',
        icon: <FilmIcon />,
        search: searchMoviesLayer,
      },
    ],
    []
  );

  function openMovie(item) {
    router.push(`/phim/${item.value}`);
  }


  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border-separator)] bg-[var(--color-bg-translucent-header)] backdrop-blur-xl backdrop-saturate-180 transition-colors duration-200">
      <style>{SEARCH_ANIMATIONS}</style>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

        {/* Brand Logo */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2.5 text-[var(--color-text-primary)] transition-opacity hover:opacity-80">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--color-brand-primary)]">
              <span className="h-3 w-3 rounded-full bg-[var(--color-brand-fill)]" />
            </span>
            <span className="text-base font-semibold tracking-tight">{BRAND_NAME}</span>
          </Link>
        </div>

        {/* Floating Navigation Bar Center */}
        <nav className="hidden md:flex items-center" aria-label="Điều hướng chính">
          <GlassTabs
            aria-label="Điều hướng chính"
            size="md"
            value={activeIndex >= 0 ? navLinks[activeIndex].href : null}
            onValueChange={(href) => router.push(href)}
            options={navLinks.map((link) => ({ value: link.href, label: link.label }))}
            // Kit vẽ kính cho ô đang chọn; thân thanh để trong suốt để lớp .nav-glass-body lo
            className="bg-transparent dark:bg-transparent"
          >
            {/* Thân kính của thanh tab: nằm trong chính thanh tab, sau các nhãn */}
            <span
              aria-hidden="true"
              className="nav-glass-body pointer-events-none absolute inset-0 -z-10 rounded-full"
            />

            {/* Trang không có tab riêng: tên màn nằm NGAY TRONG thân kính của thanh tab.
                Khung max-width chạy từ 0 nên thanh tab nở dần ra để chứa, còn nhãn thì
                trượt sang phải từ phía sau các tab — tức là trồi ra khỏi chính thanh tab.
                key={pathname} để mỗi lần đổi trang hiệu ứng chạy lại. */}
            {pageLabel && (
              <span className="hdr-tab-label relative overflow-hidden">
                <span
                  key={pathname}
                  className="hdr-page-label flex items-center gap-2.5 pl-2.5 pr-1.5 whitespace-nowrap"
                >
                  <span
                    aria-hidden="true"
                    className="h-3.5 w-px bg-[var(--color-border-opaque-separator)]"
                  />
                  <span className="text-[12px] font-semibold tracking-tight text-[var(--color-text-secondary)]">
                    {pageLabel}
                  </span>
                </span>
              </span>
            )}
          </GlassTabs>
        </nav>

        {/* Search & Actions Right */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <GlassSearch
              label="Tìm phim"
              placeholder="Tìm phim, đạo diễn..."
              layers={searchLayers}
              onAction={(item) => openMovie(item)}
              empty="Không tìm thấy phim"
              limit={SEARCH_LIMIT}
              optics={HEADER_SEARCH_OPTICS}
              className="w-52 lg:w-72"
            />
          </div>

          {hasSession === false && pathname !== '/dang-nhap' && (
            // asChild giữ nguyên thẻ <a> của Link, kính nằm trên chính thẻ đó.
            <div className="hidden sm:block">
              <BrandGlassButton asChild size="sm" style={{ height: 36, padding: '0 16px', fontSize: 12 }}>
                <Link href="/dang-nhap">Đăng nhập</Link>
              </BrandGlassButton>
            </div>
          )}

          {hasSession === true && (
            <div className="hidden sm:block">
              <AccountMenu />
            </div>
          )}

          <div className="md:hidden">
            <Button
              type="button"
              data-menu-trigger=""
              aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              icon={<MenuIcon open={menuOpen} />}
            />
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="animate-fade-in border-t border-[var(--color-border-separator)] bg-[var(--color-bg-tertiary)] px-4 pb-4 pt-3 md:hidden">
          <div className="mb-3">
            <GlassSearch
              label="Tìm phim"
              placeholder="Tìm phim, đạo diễn..."
              layers={searchLayers}
              onAction={(item) => {
                setMenuOpen(false);
                openMovie(item);
              }}
              empty="Không tìm thấy phim"
              limit={SEARCH_LIMIT}
              optics={HEADER_SEARCH_OPTICS}
              className="w-full"
            />
          </div>

          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--color-text-secondary)] hover:bg-[var(--color-fill-tertiary)] hover:text-[var(--color-text-primary)]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {hasSession === false && pathname !== '/dang-nhap' && (
            <BrandGlassButton
              asChild
              size="md"
              onClick={() => setMenuOpen(false)}
              className="mt-3 w-full text-sm"
              style={{ height: 40 }}
            >
              <Link href="/dang-nhap">Đăng nhập</Link>
            </BrandGlassButton>
          )}

          {hasSession === true && (
            <div className="mt-3 flex items-center justify-between border-t border-[var(--color-border-separator)] pt-3">
              <span className="text-sm font-medium text-[var(--color-text-secondary)]">Giao diện & Tài khoản</span>
              <AccountMenu />
            </div>
          )}
        </div>
      )}
    </header>
  );
}

// Icon của lớp "Phim" trong GlassSearch: cuộn phim, vẽ cùng nét với các icon khác của header.
function FilmIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="1.5" y="3" width="13" height="10" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M4.5 3v10M11.5 3v10M1.5 6h13M1.5 10h13" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function MenuIcon({ open }) {
  return open ? (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3 5.5H17M3 10H17M3 14.5H17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}