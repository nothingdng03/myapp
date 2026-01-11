import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
    baseUrl: string;
    pageInfo: {
        hasNextPage: boolean;
        hasPreviousPage: boolean;
        startCursor: string | null;
        endCursor: string | null;
    };
}

export default function Pagination({ baseUrl, pageInfo }: PaginationProps) {
    if (!pageInfo.hasNextPage && !pageInfo.hasPreviousPage) return null;

    return (
        <div className="flex items-center justify-center gap-4 mt-12 pb-10">
            {pageInfo.hasPreviousPage ? (
                <Link
                    href={`${baseUrl}?before=${pageInfo.startCursor}`}
                    className="flex items-center gap-2 px-6 py-3 bg-card border border-border rounded-xl font-bold text-foreground hover:border-primary hover:text-primary transition-all shadow-sm"
                >
                    <ChevronLeft size={18} />
                    Trang trước
                </Link>
            ) : (
                <button
                    disabled
                    className="flex items-center gap-2 px-6 py-3 bg-card border border-border rounded-xl font-bold text-muted-foreground opacity-50 cursor-not-allowed"
                >
                    <ChevronLeft size={18} />
                    Trang trước
                </button>
            )}

            {pageInfo.hasNextPage ? (
                <Link
                    href={`${baseUrl}?after=${pageInfo.endCursor}`}
                    className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-bold hover:opacity-90 transition-all shadow-lg shadow-primary/20"
                >
                    Trang tiếp
                    <ChevronRight size={18} />
                </Link>
            ) : (
                <button
                    disabled
                    className="flex items-center gap-2 px-6 py-3 bg-muted text-muted-foreground rounded-xl font-bold cursor-not-allowed"
                >
                    Trang tiếp
                    <ChevronRight size={18} />
                </button>
            )}
        </div>
    );
}
