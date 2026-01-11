import { Users, Filter, LayoutGrid } from 'lucide-react';
import { fetcher } from '@/lib/graphql-client';
import { GET_ACTORS } from '@/lib/queries';
import ActorCard from '@/components/common/ActorCard';
import Pagination from '@/components/common/Pagination';

export const revalidate = 3600; // Revalidate every 1 hour

interface PageProps {
    searchParams: {
        after?: string;
        before?: string;
    };
}

export default async function ActorsPage({ searchParams }: PageProps) {
    const { after, before } = await searchParams;

    const queryVariables: any = {
        first: 48,
    };

    if (after) {
        queryVariables.after = after;
    } else if (before) {
        queryVariables.before = before;
        queryVariables.last = 48;
        delete queryVariables.first;
    }

    const data = await fetcher(GET_ACTORS, queryVariables);
    const actors = data?.actors?.nodes || [];
    const pageInfo = data?.actors?.pageInfo;

    return (
        <div className="container mx-auto px-4 py-10">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div>
                    <h1 className="text-3xl font-black text-foreground flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                            <Users size={24} />
                        </div>
                        Danh Sách Diễn Viên
                    </h1>
                    <p className="text-sm text-muted-foreground mt-2 font-medium">
                        Khám phá những ngôi sao Jav nổi tiếng nhất hiện nay
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2.5 bg-card rounded-xl border border-border text-sm font-bold text-foreground hover:border-primary transition-all shadow-sm">
                        <Filter size={16} />
                        Bộ lọc
                    </button>
                    <div className="h-10 w-[1px] bg-border mx-1" />
                    <button className="p-2.5 bg-primary text-white rounded-xl shadow-lg shadow-primary/20">
                        <LayoutGrid size={20} />
                    </button>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {actors.map((actor: any) => (
                    <ActorCard key={actor.id} actor={actor} />
                ))}
            </div>

            {/* Empty State */}
            {actors.length === 0 && (
                <div className="py-32 text-center bg-card rounded-3xl border-2 border-dashed border-border">
                    <Users size={48} className="mx-auto text-muted-foreground opacity-20 mb-4" />
                    <p className="text-xl font-bold text-muted-foreground">Không tìm thấy diễn viên nào.</p>
                </div>
            )}

            {/* Pagination */}
            <Pagination
                baseUrl="/actors"
                pageInfo={pageInfo}
            />
        </div>
    );
}
