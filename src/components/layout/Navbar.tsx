'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { Search, Moon, Sun, Menu, Flame, ChevronDown } from 'lucide-react';

export default function Navbar() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border shadow-sm">
            <div className="container mx-auto px-4 py-2.5">
                <div className="flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity min-h-[44px]">
                        <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center text-white">
                            <Flame size={20} fill="currentColor" />
                        </div>
                        <span className="text-xl font-bold text-foreground">
                            Jav<span className="text-primary">HDHay</span>
                        </span>
                    </Link>
                                    <nav className="hidden md:flex items-center gap-6">
                        <Link href="/" className="text-base font-medium text-primary border-b-2 border-primary py-1.5">Trang chủ</Link>
                        <Link href="/trending" className="text-base font-medium text-muted-foreground hover:text-primary py-1.5 transition-colors">Trending</Link>
                        <Link href="/categories" className="text-base font-medium text-muted-foreground hover:text-primary py-1.5 transition-colors">Thể loại</Link>
                        <Link href="/actors" className="text-base font-medium text-muted-foreground hover:text-primary py-1.5 transition-colors">Top Idols</Link>
                    </nav>

                    <div className="flex items-center gap-3">
                        <div className="relative group hidden sm:block">
                            <input
                                type="text"
                                placeholder="Tìm kiếm phim..."
                                className="w-48 lg:w-64 h-10 pl-10 pr-4 bg-muted border border-transparent focus:border-primary focus:bg-background focus:ring-0 rounded-lg text-sm transition-all focus:w-80 outline-none text-foreground"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        const val = (e.target as HTMLInputElement).value;
                                        if (val.trim()) window.location.href = `/search?q=${encodeURIComponent(val)}`;
                                    }
                                }}
                            />
                            <Search className="absolute left-3 top-2.5 text-muted-foreground group-focus-within:text-primary transition-colors" size={18} />
                        </div>

                        <button
                            className="sm:hidden flex items-center justify-center w-10 h-10 bg-muted hover:bg-primary/10 text-primary rounded-lg transition-colors"
                            onClick={() => {
                                const q = prompt('Nhập từ khóa tìm kiếm:');
                                if (q?.trim()) window.location.href = `/search?q=${encodeURIComponent(q)}`;
                            }}
                        >
                            <Search size={20} />
                        </button>

                        {mounted && (
                            <button
                                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                                className="flex items-center justify-center w-10 h-10 bg-muted hover:bg-primary/10 text-primary rounded-lg transition-colors"
                            >
                                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                            </button>
                        )}

                        <button className="md:hidden flex items-center justify-center w-10 h-10 bg-primary text-white rounded-lg">
                            <Menu size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}
