import { fetcher } from '@/lib/graphql-client';
import { GET_HOMEPAGE_DATA } from '@/lib/queries';
import VideoCard from '@/components/common/VideoCard';
import { Flame, Star, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export const revalidate = 3600; // Revalidate every 1 hour

export default async function Home() {
  const data = await fetcher(GET_HOMEPAGE_DATA);
  const trendingVideos = data?.trendingVideos?.nodes || [];
  const latestVideos = data?.latestVideos?.nodes || [];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Trending Section */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-orange-500/10 dark:bg-orange-500/20 rounded-lg text-orange-500">
              <Flame size={24} />
            </div>
            <h2 className="text-2xl font-black text-foreground">Phim Đề Cử</h2>
          </div>
          <Link href="/trending" className="group flex items-center text-sm font-bold text-primary hover:opacity-80 transition-all">
            Xem tất cả
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {trendingVideos.map((video: any) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>

      {/* Latest Videos Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-blue-500/10 dark:bg-blue-500/20 rounded-lg text-blue-500">
              <Star size={24} />
            </div>
            <h2 className="text-2xl font-black text-foreground">Phim Mới Cập Nhật</h2>
          </div>
          <Link href="/latest" className="group flex items-center text-sm font-bold text-primary hover:opacity-80 transition-all">
            Xem tất cả
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {latestVideos.map((video: any) => (
            <VideoCard key={video.id} video={video} />
          ))}
          {latestVideos.length === 0 && (
            <div className="col-span-full py-20 text-center text-muted-foreground">
              Không có video nào được tìm thấy.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
