import { fetcher } from '@/lib/graphql-client';
import { GET_ACTOR_BY_SLUG } from '@/lib/queries';
import VideoCard from '@/components/common/VideoCard';
import { Star, Video, Eye, Calendar, User, Ruler, Award, CheckCircle } from 'lucide-react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';

interface PageProps {
    params: {
        slug: string;
    };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const data = await fetcher(GET_ACTOR_BY_SLUG, { slug });
    const actor = data?.actor;

    if (!actor) return { title: 'Không tìm thấy diễn viên' };

    return {
        title: `Diễn viên ${actor.name} - JavHDHay`,
        description: `Thông tin chi tiết, tiểu sử và danh sách phim của diễn viên ${actor.name} mới nhất.`,
        openGraph: {
            images: [actor.actorProfileCustom?.avatar_url || ''],
        }
    };
}

export default async function ActorPage({ params }: PageProps) {
    const { slug } = await params;
    const data = await fetcher(GET_ACTOR_BY_SLUG, { slug });
    const actor = data?.actor;

    if (!actor) {
        notFound();
    }

    const profile = actor.actorProfileCustom;
    const videos = actor.posts?.nodes || [];

    return (
        <div className="min-h-screen bg-background pb-20">
            {/* Hero Section */}
            <div className="relative h-[300px] md:h-[450px] w-full overflow-hidden">
                {/* Cover Background */}
                <div
                    className="absolute inset-0 bg-cover bg-center blur-sm scale-105 opacity-40"
                    style={{ backgroundImage: `url(${profile?.cover_url || profile?.avatar_url || '/placeholder.svg'})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

                <div className="container mx-auto px-4 h-full flex flex-col justify-end pb-10 relative z-10">
                    <div className="flex flex-col md:flex-row items-end gap-6 md:gap-10">
                        {/* Avatar */}
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-accent rounded-[2.5rem] blur-md opacity-75 group-hover:opacity-100 transition-opacity" />
                            <div className="relative w-40 h-40 md:w-56 md:h-56 rounded-[2rem] overflow-hidden border-4 border-card shadow-2xl">
                                <img
                                    src={profile?.avatar_url || '/placeholder.svg'}
                                    alt={actor.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>

                        {/* Name & Quick Stats */}
                        <div className="flex-1 space-y-4">
                            <div className="flex flex-wrap items-center gap-3">
                                <h1 className="text-4xl md:text-6xl font-black text-foreground drop-shadow-sm">
                                    {actor.name}
                                </h1>
                                {profile?.verified && (
                                    <CheckCircle className="text-blue-500 w-8 h-8 md:w-10 md:h-10" fill="currentColor" />
                                )}
                            </div>

                            <div className="flex flex-wrap items-center gap-6 text-sm md:text-base font-bold text-muted-foreground">
                                <div className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-xl border border-primary/20">
                                    <Star size={20} fill="currentColor" className="text-primary" />
                                    RANK #{profile?.ranking || 'N/A'}
                                </div>
                                <div className="flex items-center gap-2">
                                    <Video size={20} className="text-secondary" />
                                    {profile?.total_videos || 0} Phim
                                </div>
                                <div className="flex items-center gap-2">
                                    <Eye size={20} className="text-orange-500" />
                                    {(profile?.total_views || 0).toLocaleString()} Views
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 mt-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Sidebar - Details */}
                    <div className="space-y-8">
                        <div className="bg-card rounded-3xl p-8 border border-border shadow-sm">
                            <h3 className="text-xl font-black mb-8 flex items-center gap-3">
                                <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                                    <User size={22} />
                                </div>
                                Hồ Sơ Cá Nhân
                            </h3>

                            <div className="space-y-6">
                                {[
                                    { label: 'Tên thật', value: profile?.real_name || 'Chưa cập nhật', icon: <User size={18} /> },
                                    { label: 'Tên tiếng Nhật', value: profile?.japanese_name || 'Chưa cập nhật', icon: <span className="font-bold">JP</span> },
                                    { label: 'Năm sinh', value: profile?.birthday ? new Date(profile.birthday).getFullYear() : 'N/A', icon: <Calendar size={18} /> },
                                    { label: 'Chiều cao', value: profile?.height ? `${profile.height} cm` : 'N/A', icon: <Ruler size={18} /> },
                                    { label: 'Số đo', value: profile?.measurements || 'N/A', icon: <Star size={18} /> },
                                    { label: 'Nhóm máu', value: profile?.blood_type || 'N/A', icon: <div className="font-bold text-xs">ABO</div> },
                                ].map((item, id) => (
                                    <div key={id} className="flex items-center justify-between border-b border-border/50 pb-4">
                                        <div className="flex items-center gap-3 text-muted-foreground">
                                            <div className="w-5 flex justify-center text-primary/70">{item.icon}</div>
                                            <span className="text-sm font-bold">{item.label}</span>
                                        </div>
                                        <span className="text-sm font-black text-foreground">{item.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Achievements */}
                        {profile?.achievements_timeline && profile.achievements_timeline.length > 0 && (
                            <div className="bg-card rounded-3xl p-8 border border-border shadow-sm">
                                <h3 className="text-xl font-black mb-8 flex items-center gap-3">
                                    <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-500 rounded-xl flex items-center justify-center">
                                        <Award size={22} />
                                    </div>
                                    Thành Tựu
                                </h3>
                                <div className="space-y-6 relative before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-border">
                                    {profile.achievements_timeline.map((ach: any, idx: number) => (
                                        <div key={idx} className="relative pl-8">
                                            <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-primary border-4 border-card ring-2 ring-primary/20" />
                                            <div className="text-xs font-black text-primary mb-1 uppercase tracking-wider">{ach.year}</div>
                                            <div className="font-bold text-sm text-foreground">{ach.title}</div>
                                            {ach.description && <div className="text-xs text-muted-foreground mt-1 line-clamp-2">{ach.description}</div>}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Main - Video Grid */}
                    <div className="lg:col-span-2 space-y-10 focus:outline-none">
                        <div className="flex items-center justify-between">
                            <h2 className="text-2xl font-black text-foreground flex items-center gap-3">
                                <div className="w-10 h-10 bg-secondary/10 text-secondary rounded-xl flex items-center justify-center">
                                    <Video size={22} />
                                </div>
                                Tất Cả Phim ({videos.length})
                            </h2>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                            {videos.map((video: any) => (
                                <VideoCard key={video.id} video={video} />
                            ))}
                        </div>

                        {videos.length === 0 && (
                            <div className="py-20 text-center bg-card rounded-3xl border-2 border-dashed border-border">
                                <p className="text-muted-foreground font-bold">Chưa có video nào của diễn viên này.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
