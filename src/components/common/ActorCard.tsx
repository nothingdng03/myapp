import Link from 'next/link';
import Image from 'next/image';
import { Users, Video, Eye, Star } from 'lucide-react';

interface ActorProps {
    actor: {
        id: string;
        name: string;
        slug: string;
        count?: number;
        actorProfileCustom?: {
            ranking?: number;
            total_videos?: number;
            total_views?: number;
            avatar_url?: string;
            trending_status?: string;
        };
    };
}

export default function ActorCard({ actor }: ActorProps) {
    const profile = actor.actorProfileCustom;
    const avatarUrl = profile?.avatar_url || '/placeholder.svg';
    const ranking = profile?.ranking;

    return (
        <div className="group relative bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border">
            {/* Avatar Container */}
            <Link href={`/actor/${actor.slug}`} className="block relative aspect-[3/4] overflow-hidden">
                <Image
                    src={avatarUrl}
                    alt={actor.name}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 15vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                />

                {/* Overlays */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" />

                {/* Ranking Badge */}
                {ranking && (
                    <div className="absolute top-3 left-3 flex items-center gap-1 bg-primary text-white text-[11px] font-black px-2.5 py-1 rounded-lg shadow-lg">
                        <Star size={10} fill="currentColor" />
                        RANK #{ranking}
                    </div>
                )}

                {/* Content on Image */}
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <h3 className="text-lg font-black leading-tight group-hover:text-primary transition-colors">
                        {actor.name}
                    </h3>
                    <div className="flex items-center gap-3 mt-2 opacity-80 text-[10px] font-bold uppercase tracking-wider">
                        <span className="flex items-center gap-1">
                            <Video size={12} className="text-primary" />
                            {profile?.total_videos || 0} Phim
                        </span>
                        <span className="flex items-center gap-1">
                            <Eye size={12} className="text-primary" />
                            {profile?.total_views ? (profile.total_views / 1000).toFixed(1) + 'K' : '0.0K'}
                        </span>
                    </div>
                </div>
            </Link>

            {/* Action Footer */}
            <div className="p-3 bg-white dark:bg-gray-800 flex items-center justify-between border-t border-border">
                <Link
                    href={`/actor/${actor.slug}`}
                    className="w-full py-2 bg-gray-50 dark:bg-gray-700/50 hover:bg-primary hover:text-white rounded-xl text-xs font-black text-center transition-all group-hover:shadow-md"
                >
                    XEM CHI TIẾT
                </Link>
            </div>
        </div>
    );
}
