import { fetcher } from '@/lib/graphql-client';
import { GET_TRENDING_VIDEOS } from '@/lib/queries';
import VideoCard from '@/components/common/VideoCard';
import { Flame, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import Pagination from '@/components/common/Pagination';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Phim JAV Đề Cử - Top Phim Hot Nhất - JavHDHay',
    description: 'Danh sách những bộ phim JAV được xem nhiều nhất và đánh giá cao nhất bởi cộng đồng.',
};

export const revalidate = 3600; // Revalidate every 1 hour

interface PageProps {
    searchParams: {
        after?: string;
        before?: string;
    };
}

export default async function TrendingPage({ searchParams }: PageProps) {
    const search = await searchParams;
    const { after, before } = search;

    const queryVariables: any = {
        first: 24,
    };

    if (after) {
        queryVariables.after = after;
    } else if (before) {
        queryVariables.before = before;
        queryVariables.last = 24;
        delete queryVariables.first;
    }

    const data = await fetcher(GET_TRENDING_VIDEOS, queryVariables);
    const videos = data?.posts?.nodes || [];
    const pageInfo = data?.posts?.pageInfo;

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Header */}
            <div className="mb-8">
                <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors gap-1 mb-4">
                    <ChevronLeft size={16} />
                    Trở lại trang chủ
                </Link>

                <div className="flex items-center gap-3">
                    <div className="p-3 bg-orange-100 dark:bg-orange-900/30 text-orange-500 rounded-xl">
                        <Flame size={32} />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-foreground uppercase tracking-tight">Phim Đề Cử</h1>
                        <p className="text-muted-foreground mt-1">Những bộ phim hot nhất được cộng đồng đánh giá cao</p>
                    </div>
                </div>
            </div>

            {/* Video Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {videos.map((video: any) => (
                    <VideoCard key={video.id} video={video} />
                ))}
            </div>

            {/* Pagination */}
            <Pagination
                baseUrl="/trending"
                pageInfo={pageInfo}
            />
        </div>
    );
}
