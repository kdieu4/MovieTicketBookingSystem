import HomePageClient from './HomePageClient';
import { getMoviePage, getMovieTitles } from '@/services/movieApi.server';

// Trang chủ phụ thuộc backend; render mỗi request để container mới khởi động
// không dùng bản prerender lúc build (khi backend chưa chạy).
export const dynamic = "force-dynamic";

export default async function Page() {
  const [showingPage, movieTitles] = await Promise.all([
    getMoviePage('SHOWING').catch(() => null),
    getMovieTitles().catch(() => []),
  ]);

  return (
    <HomePageClient
      initialNowShowing={showingPage?.items ?? []}
      movieTitles={movieTitles}
      initialError={showingPage === null}
    />
  );
}
