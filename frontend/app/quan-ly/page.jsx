"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  CalendarClock,
  DoorOpen,
  Film,
  Users,
} from 'lucide-react';
import Skeleton from '@/components/common/Skeleton';
import {
  BarChart,
  ChartCard,
  ChartFigure,
  ChartHeader,
  ChartTitle,
} from '@/components/fabricui/chart';
import { useList } from '@/utils/useList';
import { useManageSession } from '@/components/manage/ManageContext';
import { Card, ErrorState, PageHeader, StatusPill } from '@/components/manage/ui';
import { MANAGE_ROLE_LABEL, navForSession, primaryRole } from '@/components/manage/nav';
import {
  formatDateLabel,
  formatDateTime,
  formatVND,
  manageApi,
  toArray,
  toPage,
  vietnamDateString,
} from '@/services/manageApi';

// Nhãn trục hoành của biểu đồ cột ngắn lại để các viên không đè nhau.
// Tên rạp bỏ tiền tố chuỗi rạp để phần còn lại phân biệt được các rạp cùng hệ.
function shortenLabel(text, max = 9) {
  const original = String(text ?? '').trim();
  const stripped = original
    .replace(/^(cgv|lotte cinema|beta cinemas|bhd star cineplex|starlight|galaxy cinema)\s+/i, '')
    .trim();
  const value = stripped || original;
  return value.length > max ? `${value.slice(0, max - 1)}…` : value;
}

function compactVnd(value) {
  const number = Number(value) || 0;
  if (number >= 1000000) return `${(number / 1000000).toFixed(1).replace('.', ',')}tr`;
  if (number >= 1000) return `${Math.round(number / 1000)}k`;
  return String(number);
}

const STAT_LINK_CLASS =
  'group flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-border-separator)] bg-[var(--color-bg-tertiary)] p-5 transition-colors duration-200 hover:border-[var(--color-border-opaque-separator)]';

function StatCard({ href, label, value, icon, loading }) {
  return (
    <Link href={href} className={STAT_LINK_CLASS}>
      <div className="flex items-start justify-between gap-3">
        <span className="text-xs font-medium text-[var(--color-text-secondary)]">{label}</span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-fill-tertiary)] text-[var(--color-text-secondary)] transition-colors duration-200 group-hover:bg-[var(--color-brand-primary-container)] group-hover:text-[var(--color-brand-primary)]">
          {icon}
        </span>
      </div>
      {loading ? (
        <Skeleton width={72} height={26} className="mt-4 rounded-full" />
      ) : (
        <p className="mt-3 text-[28px] leading-none font-semibold tracking-tight tabular-nums">
          {value}
        </p>
      )}
    </Link>
  );
}

export default function ManageDashboardPage() {
  const session = useManageSession();
  const isAdmin = session.isAdmin;

  // Số liệu kinh doanh tải riêng để không chậm các thẻ thống kê khác.
  const [stats, setStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(isAdmin);
  const [statsError, setStatsError] = useState('');
  const [statsTick, setStatsTick] = useState(0);

  useEffect(() => {
    if (!isAdmin) return undefined;
    let alive = true;
    setStatsLoading(true);
    setStatsError('');
    manageApi
      .get('stats')
      .then((data) => {
        if (alive) setStats(data);
      })
      .catch((err) => {
        if (alive) setStatsError(err?.message || 'Không tải được số liệu kinh doanh.');
      })
      .finally(() => {
        if (alive) setStatsLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [isAdmin, statsTick]);

  const revenueRows = stats?.revenueByMovie ?? [];
  const ticketRows = stats?.ticketsByCinema ?? [];

  const todayDate = vietnamDateString(0);
  const tomorrowDate = vietnamDateString(1);

  const movies = useList('movies', { query: { page: 0, size: 200 }, select: toPage });
  const cinemas = useList('cinemas', { query: { page: 0, size: 1 }, select: toPage });
  const rooms = useList('rooms', { select: toArray });
  // Chỉ tải suất chiếu của hôm nay và ngày mai: backend lọc theo ngày nên payload nhỏ.
  const todayShowtimes = useList('showtimes', {
    query: { date: todayDate },
    select: toArray,
  });
  const tomorrowShowtimes = useList('showtimes', {
    query: { date: tomorrowDate },
    select: toArray,
  });
  const users = useList('users', {
    query: { page: 0, size: 1 },
    select: toPage,
    enabled: isAdmin,
  });

  const movieItems = movies.data?.items ?? [];
  const roomItems = rooms.data ?? [];
  const todayItems = todayShowtimes.data ?? [];
  const tomorrowItems = tomorrowShowtimes.data ?? [];

  const loading =
    movies.loading ||
    cinemas.loading ||
    rooms.loading ||
    todayShowtimes.loading ||
    tomorrowShowtimes.loading ||
    (isAdmin && users.loading);

  const error =
    movies.error ||
    cinemas.error ||
    rooms.error ||
    todayShowtimes.error ||
    tomorrowShowtimes.error ||
    (isAdmin ? users.error : '');
  const retry = () => {
    movies.reload();
    cinemas.reload();
    rooms.reload();
    todayShowtimes.reload();
    tomorrowShowtimes.reload();
    if (isAdmin) users.reload();
  };

  const movieTitle = new Map(movieItems.map((movie) => [movie.movieId, movie.title]));

  const now = Date.now();
  const stillRelevant = (item) => item.status !== 'CANCELLED' && item.status !== 'ENDED';
  const todayUpcoming = todayItems.filter(
    (item) => stillRelevant(item) && new Date(item.startTime).getTime() > now,
  );
  const tomorrowUpcoming = tomorrowItems.filter(stillRelevant);
  const upcoming = [...todayUpcoming, ...tomorrowUpcoming]
    .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime())
    .slice(0, 6);

  const todayCount = todayItems.length;
  const tomorrowCount = tomorrowItems.length;
  const upcomingCount = todayUpcoming.length + tomorrowUpcoming.length;

  const role = primaryRole(session);
  const quickLinks = navForSession(session)
    .flatMap((section) => section.items)
    .filter((item) => !item.exact);

  return (
    <div className="space-y-7">
      <PageHeader title="Tổng quan">
        <div className="mt-3 flex items-center gap-2">
          <StatusPill tone="brand">{MANAGE_ROLE_LABEL[role] ?? 'Thành viên'}</StatusPill>
          {session.email && (
            <span className="text-xs text-[var(--color-text-secondary)]">{session.email}</span>
          )}
        </div>
      </PageHeader>

      {error ? (
        <Card>
          <ErrorState message={error} onRetry={retry} />
        </Card>
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {isAdmin && (
              <StatCard
                href="/quan-ly/phim"
                label="Phim"
                value={(movies.data?.total ?? 0).toLocaleString('vi-VN')}
                icon={<Film size={16} strokeWidth={1.6} aria-hidden="true" />}
                loading={loading}
              />
            )}
            {isAdmin && (
              <StatCard
                href="/quan-ly/rap"
                label="Rạp chiếu"
                value={(cinemas.data?.total ?? 0).toLocaleString('vi-VN')}
                icon={<Building2 size={16} strokeWidth={1.6} aria-hidden="true" />}
                loading={loading}
              />
            )}
            {isAdmin && (
              <StatCard
                href="/quan-ly/phong"
                label="Phòng chiếu"
                value={roomItems.length.toLocaleString('vi-VN')}
                icon={<DoorOpen size={16} strokeWidth={1.6} aria-hidden="true" />}
                loading={loading}
              />
            )}
            <StatCard
              href="/quan-ly/suat-chieu"
              label="Suất chiếu hôm nay"
              value={todayCount.toLocaleString('vi-VN')}
              icon={<CalendarClock size={16} strokeWidth={1.6} aria-hidden="true" />}
              loading={loading}
            />
            <StatCard
              href="/quan-ly/suat-chieu"
              label="Suất chiếu ngày mai"
              value={tomorrowCount.toLocaleString('vi-VN')}
              icon={<CalendarClock size={16} strokeWidth={1.6} aria-hidden="true" />}
              loading={loading}
            />
            {!isAdmin && (
              <StatCard
                href="/quan-ly/suat-chieu"
                label="Suất chiếu sắp tới"
                value={upcomingCount.toLocaleString('vi-VN')}
                icon={<CalendarClock size={16} strokeWidth={1.6} aria-hidden="true" />}
                loading={loading}
              />
            )}
            {isAdmin && (
              <StatCard
                href="/quan-ly/nguoi-dung"
                label="Người dùng"
                value={(users.data?.total ?? 0).toLocaleString('vi-VN')}
                icon={<Users size={16} strokeWidth={1.6} aria-hidden="true" />}
                loading={loading}
              />
            )}
          </div>

          {isAdmin && (
            <div className="grid gap-5 xl:grid-cols-2">
              <ChartCard>
                <ChartHeader>
                  <div>
                    <ChartTitle>Doanh số theo phim</ChartTitle>
                    <ChartFigure>
                      {statsLoading ? '…' : formatVND(stats?.totals?.revenue ?? 0)}
                      <small>tổng doanh thu</small>
                    </ChartFigure>
                  </div>
                  {!statsLoading && stats && (
                    <span className="text-xs text-[var(--color-text-secondary)]">
                      {stats.totals.paidBookings} đơn đã thanh toán
                    </span>
                  )}
                </ChartHeader>
                {statsLoading ? (
                  <div className="flex h-[260px] flex-col items-center justify-center gap-3">
                    <Skeleton width={180} height={12} className="rounded-full" />
                    <Skeleton shape="block" width="80%" height={120} className="rounded-[var(--radius-sm)]" />
                  </div>
                ) : statsError ? (
                  <ErrorState message={statsError} onRetry={() => setStatsTick((t) => t + 1)} />
                ) : revenueRows.length === 0 ? (
                  <p className="flex h-[260px] items-center justify-center text-sm text-[var(--color-text-secondary)]">
                    Chưa có dữ liệu doanh số.
                  </p>
                ) : (
                  <BarChart
                    labels={revenueRows.map((row) => shortenLabel(row.label))}
                    values={revenueRows.map((row) => row.value)}
                    name="Doanh thu"
                    color="#0066cc"
                    format={(value) => formatVND(value)}
                    axis={compactVnd}
                    title="Doanh số theo phim"
                  />
                )}
              </ChartCard>

              <ChartCard>
                <ChartHeader>
                  <div>
                    <ChartTitle>Số vé bán ra theo rạp</ChartTitle>
                    <ChartFigure>
                      {statsLoading ? '…' : (stats?.totals?.ticketsSold ?? 0).toLocaleString('vi-VN')}
                      <small>vé đã bán</small>
                    </ChartFigure>
                  </div>
                  {!statsLoading && stats && (
                    <span className="text-xs text-[var(--color-text-secondary)]">
                      {stats.totals.totalBookings} đơn đặt vé
                    </span>
                  )}
                </ChartHeader>
                {statsLoading ? (
                  <div className="flex h-[260px] flex-col items-center justify-center gap-3">
                    <Skeleton width={180} height={12} className="rounded-full" />
                    <Skeleton shape="block" width="80%" height={120} className="rounded-[var(--radius-sm)]" />
                  </div>
                ) : statsError ? (
                  <ErrorState message={statsError} onRetry={() => setStatsTick((t) => t + 1)} />
                ) : ticketRows.length === 0 ? (
                  <p className="flex h-[260px] items-center justify-center text-sm text-[var(--color-text-secondary)]">
                    Chưa có dữ liệu vé bán ra.
                  </p>
                ) : (
                  <BarChart
                    labels={ticketRows.map((row) => shortenLabel(row.label))}
                    values={ticketRows.map((row) => row.value)}
                    name="Số vé"
                    color="#0066cc"
                    format={(value) => `${value} vé`}
                    title="Số vé bán ra theo rạp"
                  />
                )}
              </ChartCard>
            </div>
          )}

          <div className="grid items-start gap-5 lg:grid-cols-5">
            <Card className="lg:col-span-3">
              <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border-separator)] px-5 py-4">
                <div>
                  <h2 className="text-sm font-semibold">Suất chiếu sắp tới</h2>
                  <p className="mt-0.5 text-xs text-[var(--color-text-secondary)]">
                    Còn lại hôm nay và ngày mai · {formatDateLabel(todayDate)}
                  </p>
                </div>
                <Link
                  href="/quan-ly/suat-chieu"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-brand-primary)] hover:underline"
                >
                  Xem tất cả
                  <ArrowRight size={13} strokeWidth={1.8} aria-hidden="true" />
                </Link>
              </div>

              {loading ? (
                <div className="space-y-3 px-5 py-4">
                  {[0, 1, 2].map((index) => (
                    <div key={index} className="flex items-center justify-between gap-4">
                      <Skeleton width={200} height={14} className="rounded-full" />
                      <Skeleton width={96} height={14} className="rounded-full" />
                    </div>
                  ))}
                </div>
              ) : upcoming.length === 0 ? (
                <p className="px-5 py-8 text-center text-sm text-[var(--color-text-secondary)]">
                  Chưa có suất chiếu nào sắp diễn ra trong hôm nay và ngày mai.
                </p>
              ) : (
                <ul className="divide-y divide-[var(--color-border-separator)]">
                  {upcoming.map((item) => (
                    <li key={item.showtimeId} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-3.5">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[var(--color-text-primary)]">
                          {movieTitle.get(item.movieId) ?? `Phim #${item.movieId}`}
                        </p>
                        <p className="mt-0.5 text-xs text-[var(--color-text-secondary)]">
                          {item.cinemaName ?? '—'} · {item.roomName ?? `Phòng #${item.roomId}`}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-semibold tabular-nums text-[var(--color-text-primary)]">
                          {formatDateTime(item.startTime)}
                        </p>
                        <p className="mt-0.5 text-xs text-[var(--color-text-secondary)]">
                          {formatVND(item.basePrice)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </Card>

            <Card className="lg:col-span-2">
              <div className="border-b border-[var(--color-border-separator)] px-5 py-4">
                <h2 className="text-sm font-semibold">Truy cập nhanh</h2>
                <p className="mt-0.5 text-xs text-[var(--color-text-secondary)]">
                  Các chức năng trong phạm vi vai trò của bạn
                </p>
              </div>
              <ul className="p-2">
                {quickLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="flex items-center gap-3 rounded-[var(--radius-sm)] px-3 py-2.5 text-sm font-medium text-[var(--color-text-secondary)] transition-colors duration-150 hover:bg-[var(--color-fill-tertiary)] hover:text-[var(--color-text-primary)]"
                      >
                        <Icon size={17} strokeWidth={1.6} aria-hidden="true" />
                        <span className="flex-1">{item.label}</span>
                        <ArrowRight size={14} strokeWidth={1.8} aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
