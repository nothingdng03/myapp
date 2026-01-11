import { fetcher } from '@/lib/graphql-client';
import { GET_VIDEO_BY_SLUG } from '@/lib/queries';
import VideoPlayer from '@/components/video/VideoPlayer';
import VideoDetails from '@/components/video/VideoDetails';
import { ChevronLeft, Film } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { transformEmbedUrl } from '@/lib/video-utils';

interface PageProps {
    params: {
        slug: string;
    };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const data = await fetcher(GET_VIDEO_BY_SLUG, { slug });
    const video = data?.post;

    if (!video) return { title: 'Không tìm thấy video' };

    return {
        title: `${video.title} - JavHDHay`,
        description: video.excerpt?.replace(/<[^>]*>/g, '').substring(0, 160) || `Xem phim ${video.title} HD cực hay tại JavHDHay`,
        openGraph: {
            images: [video.featuredImage?.node?.sourceUrl || ''],
        }
    };
}

export default async function VideoPage({ params }: PageProps) {
    const { slug } = await params;

    const data = await fetcher(GET_VIDEO_BY_SLUG, { slug });
    const video = data?.post;

    if (!video) {
        notFound();
    }

    const relatedVideos = video.relatedVideos?.nodes || [];
    const rawServers = video.videoDetailsCustom?.parsed_urls || [];
    const servers = rawServers.map((s: any) => ({
        ...s,
        url: transformEmbedUrl(s.url)
    }));

    return (
        <div className="min-h-screen bg-background">
            {/* Header / Breadcrumb Area */}
            <div className="bg-gray-900 border-b border-gray-800 py-4">
                <div className="container mx-auto px-4">
                    <Link href="/" className="inline-flex items-center text-sm font-medium text-gray-400 hover:text-white transition-colors gap-1 mb-2">
                        <ChevronLeft size={16} />
                        Trở lại trang chủ
                    </Link>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Main Content */}
                    <div className="lg:w-[70%] space-y-8">
                        <VideoPlayer servers={servers} />
                        <VideoDetails video={video} />
                    </div>

                    {/* Sidebar */}
                    <div className="lg:w-[30%] space-y-8">
                        <div className="bg-card rounded-2xl p-6 shadow-sm border border-border sticky top-24">
                            <h3 className="text-xl font-black mb-6 flex items-center gap-2">
                                <div className="w-8 h-8 rounded-lg bg-orange-100 dark:bg-orange-900/30 text-orange-500 flex items-center justify-center">
                                    <Film size={18} />
                                </div>
                                Video Liên Quan
                            </h3>

                            <div className="flex flex-col gap-6">
                                {relatedVideos.map((rev: any) => (
                                    <Link
                                        key={rev.id}
                                        href={`/video/${rev.slug}`}
                                        className="flex gap-4 group"
                                    >
                                        <div className="relative w-32 aspect-video rounded-lg overflow-hidden flex-shrink-0 shadow-sm">
                                            <img
                                                src={rev.featuredImage?.node?.sourceUrl || '/placeholder.svg'}
                                                alt={rev.title}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                            />
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white scale-75 group-hover:scale-100 transition-transform">
                                                    <Film size={14} />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex flex-col justify-center">
                                            <h4 className="text-sm font-bold line-clamp-2 leading-snug group-hover:text-primary transition-colors">
                                                {rev.title}
                                            </h4>
                                            <p className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1 font-bold">
                                                {rev.videoDetailsCustom?.video_code || 'JAV'}
                                            </p>
                                        </div>
                                    </Link>
                                ))}

                                {relatedVideos.length === 0 && (
                                    <p className="text-sm text-muted-foreground italic text-center py-10">
                                        Chưa có video đề xuất.
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
