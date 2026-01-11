import Link from 'next/link';
import Image from 'next/image';
import { Play, Eye, Clock } from 'lucide-react';

interface VideoProps {
    video: {
        id: string;
        title: string;
        slug: string;
        featuredImage?: {
            node: {
                sourceUrl: string;
            };
        };
        videoDetailsCustom?: {
            video_code?: string;
            duration?: string;
            views?: number;
            is_uncensored?: boolean;
        };
        actors?: {
            nodes: Array<{
                id: string;
                name: string;
                slug: string;
            }>;
        };
    };
}

export default function VideoCard({ video }: VideoProps) {
    const thumbnailUrl = video.featuredImage?.node?.sourceUrl || '/placeholder.svg';
    const duration = video.videoDetailsCustom?.duration || '00:00';
    const views = video.videoDetailsCustom?.views || 0;
    const videoCode = video.videoDetailsCustom?.video_code;
    const actors = video.actors?.nodes || [];

    return (
        <div className="group relative bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border">
            {/* Thumbnail */}
            <Link href={`/video/${video.slug}`} className="block relative aspect-video overflow-hidden">
                <Image
                    src={thumbnailUrl}
                    alt={video.title}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, (max-width: 1280px) 25vw, 20vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 duration-300">
                    <div className="w-12 h-12 bg-primary/90 rounded-full flex items-center justify-center text-white transform scale-50 group-hover:scale-100 transition-transform duration-300">
                        <Play size={24} fill="currentColor" />
                    </div>
                </div>

                {/* Badges */}
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                    {video.videoDetailsCustom?.is_uncensored && (
                        <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm">UNCENSORED</span>
                    )}
                    {videoCode && (
                        <span className="bg-black/60 text-white text-[10px] font-bold px-1.5 py-0.5 rounded backdrop-blur-sm">{videoCode}</span>
                    )}
                </div>

                <div className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1 backdrop-blur-sm">
                    <Clock size={10} />
                    {duration}
                </div>
            </Link>

            {/* Info */}
            <div className="p-3">
                <Link href={`/video/${video.slug}`} className="block group/title">
                    <h3 className="text-sm font-bold line-clamp-2 text-foreground group-hover/title:text-primary transition-colors min-h-[40px]">
                        {video.title}
                    </h3>
                </Link>

                <div className="mt-2 flex items-center justify-between text-muted-foreground text-[11px] font-medium">
                    <div className="flex items-center gap-2">
                        <span className="flex items-center gap-1">
                            <Eye size={12} className="text-primary/70" />
                            {views > 0 ? views.toLocaleString() : '---'}
                        </span>
                    </div>
                    <span className="opacity-80">JavHDHay</span>
                </div>
            </div>
        </div>
    );
}
