import { fetcher } from '@/lib/graphql-client';
import { GET_TAG_BY_SLUG } from '@/lib/queries';
import VideoCard from '@/components/common/VideoCard';
import { notFound } from 'next/navigation';
import { ChevronLeft, Tag } from 'lucide-react';
import Link from 'next/link';
import Pagination from '@/components/common/Pagination';

export const revalidate = 3600; // Revalidate every 1 hour

import { Metadata } from 'next';

interface PageProps {
    params: {
        slug: string;
    };
    searchParams: {
        after?: string;
        before?: string;
    };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const data = await fetcher(GET_TAG_BY_SLUG, { slug });
    const tag = data?.tag;

    if (!tag) return { title: 'Không tìm thấy thẻ' };

    return {
        title: `Thẻ ${tag.name} - Phim JAV HD Tuyển Chọn`,
        description: tag.description || `Danh sách phim gắn thẻ ${tag.name} chất lượng cao, cập nhật mới nhất tại JavHDHay.`,
    };
}

export default async function TagPage({ params, searchParams }: PageProps) {
    const { slug } = await params;
    const search = await searchParams;
    const { after, before } = search;

    const queryVariables: any = {
        slug,
        first: 24,
    };

    if (after) {
        queryVariables.after = after;
    } else if (before) {
        queryVariables.before = before;
        queryVariables.last = 24;
        delete queryVariables.first;
    }

    const data = await fetcher(GET_TAG_BY_SLUG, queryVariables);
    const tag = data?.tag;

    if (!tag) {
        notFound();
    }

    const videos = tag.posts?.nodes || [];
    const pageInfo = tag.posts?.pageInfo;

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Breadcrumb / Header */}
            <div className="mb-8">
                <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors gap-1 mb-4">
                    <ChevronLeft size={16} />
                    Trở lại trang chủ
                </Link>

                <div className="flex items-center gap-3">
                    <div className="p-3 bg-secondary/10 text-secondary rounded-xl">
                        <Tag size={32} />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-foreground uppercase tracking-tight">Thẻ: {tag.name}</h1>
                        {tag.description && (
                            <p className="text-muted-foreground mt-1 max-w-2xl">{tag.description}</p>
                        )}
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
                    Không có video nào được gắn thẻ này.
                </div>
            )}

            {/* Pagination */}
            <Pagination
                baseUrl={`/tag/${slug}`}
                pageInfo={pageInfo}
            />
        </div>
    );
}
