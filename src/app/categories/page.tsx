import { fetcher } from '@/lib/graphql-client';
import { GET_ALL_CATEGORIES } from '@/lib/queries';
import { FolderOpen, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Danh Sách Thể Loại Phim JAV - JavHDHay',
    description: 'Duyệt phim theo thể loại: Uncensored, Vietsub, Cosplay, Schoolgirl và nhiều thể loại hấp dẫn khác.',
};

export const revalidate = 86400; // Revalidate every 24 hours (categories don't change often)

export default async function CategoriesPage() {
    const data = await fetcher(GET_ALL_CATEGORIES);
    const categories = data?.categories?.nodes || [];

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="mb-12 text-center">
                <h1 className="text-4xl font-black text-foreground uppercase tracking-tight mb-4 flex items-center justify-center gap-3">
                    <FolderOpen size={40} className="text-primary" />
                    Tất Cả Thể Loại
                </h1>
                <p className="text-muted-foreground max-w-2xl mx-auto font-medium">
                    Khám phá kho tàng phim JAV theo từng chủ đề yêu thích của bạn
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {categories.map((cat: any) => (
                    <Link
                        key={cat.id}
                        href={`/category/${cat.slug}`}
                        className="group bg-card hover:bg-primary/5 border border-border hover:border-primary/50 rounded-2xl p-6 transition-all duration-300 shadow-sm hover:shadow-md"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                                <FolderOpen size={24} />
                            </div>
                            <div className="text-xs font-black bg-secondary/10 text-secondary px-3 py-1 rounded-full uppercase">
                                {cat.count} Phim
                            </div>
                        </div>
                        <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                            {cat.name}
                        </h3>
                        {cat.description ? (
                            <p className="text-sm text-muted-foreground line-clamp-2 mb-4 leading-relaxed group-hover:text-muted-foreground/80">
                                {cat.description}
                            </p>
                        ) : (
                            <p className="text-sm text-muted-foreground italic mb-4">Chưa có mô tả cho thể loại này.</p>
                        )}
                        <div className="flex items-center text-primary text-sm font-black uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                            Khám phá ngay
                            <ChevronRight size={16} />
                        </div>
                    </Link>
                ))}
            </div>

            {categories.length === 0 && (
                <div className="py-20 text-center text-muted-foreground border-2 border-dashed border-border rounded-3xl">
                    Hiện chưa có danh mục nào được cập nhật.
                </div>
            )}
        </div>
    );
}
