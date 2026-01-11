import { fetcher } from '@/lib/graphql-client';
import { GET_CATEGORY_BY_SLUG } from '@/lib/queries';
import VideoCard from '@/components/common/VideoCard';
import { notFound } from 'next/navigation';
import { ChevronLeft, FolderOpen } from 'lucide-react';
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
    const data = await fetcher(GET_CATEGORY_BY_SLUG, { slug });
    const category = data?.category;

    if (!category) return { title: 'Không tìm thấy danh mục' };

    return {
        title: `Thể loại ${category.name} - Phim JAV HD Mới Nhất`,
        description: category.description || `Danh sách phim thuộc thể loại ${category.name} cực hay, cập nhật liên tục tại JavHDHay.`,
    };
}

export default async function CategoryPage({ params, searchParams }: PageProps) {
    const { slug } = await params;
    const { after, before } = await searchParams;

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

    const data = await fetcher(GET_CATEGORY_BY_SLUG, queryVariables);

    const category = data?.category;

    if (!category) {
        notFound();
    }

    const videos = category.posts?.nodes || [];
    const pageInfo = category.posts?.pageInfo;

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Breadcrumb / Header */}
            <div className="mb-8">
                <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors gap-1 mb-4">
                    <ChevronLeft size={16} />
                    Trở lại trang chủ
                </Link>

                <div className="flex items-center gap-3">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl text-blue-500">
                        <FolderOpen size={32} />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-foreground">thể loại: {category.name}</h1>
                        {category.description && (
                            <p className="text-muted-foreground mt-1">{category.description}</p>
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
                    Không có video nào trong danh mục này.
                </div>
            )}

            {/* Pagination */}
            <Pagination
                baseUrl={`/category/${slug}`}
                pageInfo={pageInfo}
            />
        </div>
    );
}
