import { fetcher } from '@/lib/graphql-client';
import { SEARCH_VIDEOS } from '@/lib/queries';
import VideoCard from '@/components/common/VideoCard';
import { Search, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import Pagination from '@/components/common/Pagination';
import { Metadata } from 'next';

export const revalidate = 0; // Search page should not be static

interface PageProps {
    searchParams: {
        q?: string;
        after?: string;
        before?: string;
    };
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
    const { q } = await searchParams;
    return {
        title: q ? `Kết quả tìm kiếm cho "${q}" - JavHDHay` : 'Tìm kiếm phim - JavHDHay',
        description: q ? `Danh sách các phim hot nhất phù hợp với từ khóa "${q}".` : 'Tìm kiếm phim JAV HD nhanh chóng và chính xác.',
    };
}

export default async function SearchPage({ searchParams }: PageProps) {
    const search = await searchParams;
    const { q, after, before } = search;

    if (!q) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <Search size={64} className="mx-auto text-muted-foreground mb-4 opacity-20" />
                <h1 className="text-2xl font-bold mb-2">Tìm kiếm video</h1>
                <p className="text-muted-foreground">Nhập từ khóa để tìm kiếm video bạn yêu thích.</p>
                <Link href="/" className="inline-block mt-6 px-6 py-2 bg-primary text-white rounded-xl font-bold">
                    Về trang chủ
                </Link>
            </div>
        );
    }

    const queryVariables: any = {
        search: q,
        first: 24,
    };

    if (after) {
        queryVariables.after = after;
    } else if (before) {
        queryVariables.before = before;
        queryVariables.last = 24;
        delete queryVariables.first;
    }

    const data = await fetcher(SEARCH_VIDEOS, queryVariables);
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
                    <div className="p-3 bg-primary/10 text-primary rounded-xl">
                        <Search size={32} />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-foreground uppercase tracking-tight">Kết quả cho: "{q}"</h1>
                        <p className="text-muted-foreground mt-1">Tìm thấy {videos.length} video (tối đa trang này)</p>
                    </div>
                </div>
            </div>

            {/* Video Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {videos.map((video: any) => (
                    <VideoCard key={video.id} video={video} />
                ))}
            </div>

            {videos.length === 0 && (
                <div className="py-20 text-center text-muted-foreground border-2 border-dashed border-border rounded-2xl">
                    Không tìm thấy video nào phù hợp với từ khóa "{q}".
                </div>
            )}

            {/* Pagination */}
            {videos.length > 0 && (
                <Pagination
                    baseUrl={`/search?q=${encodeURIComponent(q)}`}
                    pageInfo={pageInfo}
                />
            )}
        </div>
    );
}
