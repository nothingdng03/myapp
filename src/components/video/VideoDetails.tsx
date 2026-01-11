import { Eye, Clock, Calendar, Hash, TrendingUp, Tag, User, Play } from 'lucide-react';

import Link from 'next/link';

interface Actor {
    id: string;
    name: string;
    slug: string;
    actorProfileCustom?: {
        avatar_url?: string;
        title?: string;
    };
}

interface VideoDetailsProps {
    video: {
        title: string;
        content?: string;
        date: string;
        videoDetailsCustom?: {
            video_code?: string;
            duration?: string;
            views?: number;
            video_trending?: string;
        };
        actors?: {
            nodes: Actor[];
        };
        categories?: {
            nodes: { name: string; slug: string }[];
        };
        tags?: {
            nodes: { name: string; slug: string }[];
        };
    };
}

export default function VideoDetails({ video }: VideoDetailsProps) {
    const meta = video.videoDetailsCustom;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Title & Headline Meta */}
            <div>
                <h1 className="text-2xl md:text-3xl font-black text-foreground mb-4 leading-tight">
                    {video.title}
                </h1>

                <div className="flex flex-wrap gap-4 text-sm font-medium text-muted-foreground">
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full border border-border">
                        <Hash size={14} className="text-primary" />
                        <span className="text-primary font-bold">{meta?.video_code || 'N/A'}</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full border border-border">
                        <Clock size={14} className="text-orange-500" />
                        <span className="font-bold">{meta?.duration || '00:00'}</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full border border-border">
                        <Eye size={14} className="text-blue-500" />
                        <span>{(meta?.views || 0).toLocaleString()} lượt xem</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full border border-border">
                        <Calendar size={14} className="text-green-500" />
                        <span>{new Date(video.date).toLocaleDateString('vi-VN')}</span>
                    </div>
                    {meta?.video_trending && (
                        <div className="flex items-center gap-1.5 px-3 py-1 bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 rounded-full border border-pink-200 dark:border-pink-800/50">
                            <TrendingUp size={14} />
                            <span className="font-bold uppercase tracking-wider text-[10px]">{meta.video_trending}</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Description Section */}
            <div className="bg-card rounded-2xl p-6 md:p-8 shadow-sm border border-border">
                <h3 className="text-xl font-black mb-6 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                        <Play size={18} fill="currentColor" />
                    </div>
                    Nội Dung Phim
                </h3>
                <div
                    className="prose prose-blue dark:prose-invert max-w-none text-muted-foreground"
                    dangerouslySetInnerHTML={{ __html: video.content || 'Chưa có mô tả.' }}
                />
            </div>

            {/* Actors Section */}
            {video.actors?.nodes && video.actors.nodes.length > 0 && (
                <div className="bg-card rounded-2xl p-6 md:p-8 shadow-sm border border-border">
                    <h3 className="text-xl font-black mb-6 flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center">
                            <User size={18} fill="currentColor" />
                        </div>
                        Diễn Viên Tham Gia
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {video.actors.nodes.map((actor: any) => (
                            <Link
                                key={actor.id}
                                href={`/actor/${actor.slug}`}
                                className="flex items-center gap-4 p-4 rounded-xl border border-border bg-gray-50/50 dark:bg-gray-800/50 hover:border-primary transition-all group"
                            >
                                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-primary/20 group-hover:border-primary transition-colors">
                                    <img
                                        src={actor.actorProfileCustom?.avatar_url || '/placeholder.svg'}
                                        alt={actor.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                </div>
                                <div>
                                    <h4 className="font-bold group-hover:text-primary transition-colors">{actor.name}</h4>
                                    <p className="text-xs text-muted-foreground capitalize">{actor.actorProfileCustom?.title || 'Actor'}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            )}

            {/* Tags Section */}
            <div className="flex flex-wrap gap-2 pt-4">
                {video.categories?.nodes.map((cat: any) => (
                    <Link
                        key={cat.slug}
                        href={`/category/${cat.slug}`}
                        className="px-4 py-2 bg-primary/10 text-primary rounded-xl text-sm font-bold hover:bg-primary hover:text-white transition-all shadow-sm"
                    >
                        {cat.name}
                    </Link>
                ))}
                {video.tags?.nodes.map((tag: any) => (
                    <Link
                        key={tag.slug}
                        href={`/tag/${tag.slug}`}
                        className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-muted-foreground rounded-xl text-sm font-medium hover:bg-primary/20 transition-all border border-border"
                    >
                        #{tag.name}
                    </Link>
                ))}
            </div>
        </div>
    );
}
