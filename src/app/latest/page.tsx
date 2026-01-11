import { fetcher } from '@/lib/graphql-client';
import { GET_TRENDING_VIDEOS } from '@/lib/queries';
import VideoCard from '@/components/common/VideoCard';
import { Star, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import Pagination from '@/components/common/Pagination';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Phim JAV Mới Cập Nhật - Xem Phim JAV HD - JavHDHay',
    description: 'Cập nhật phim JAV mới nhất mỗi ngày, đầy đủ vietsub, chất lượng HD cực nét.',
};

export const revalidate = 3600; // Revalidate every 1 hour

interface PageProps {
    searchParams: {
        after?: string;
        before?: string;
    };
}

export default async function LatestPage({ searchParams }: PageProps) {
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
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-500 rounded-xl">
                        <Star size={32} />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-foreground uppercase tracking-tight">Phim Mới Cập Nhật</h1>
                        <p className="text-muted-foreground mt-1">Khám phá những bộ phim vừa lên sóng</p>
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
                baseUrl="/latest"
                pageInfo={pageInfo}
            />
        </div>
    );
}
