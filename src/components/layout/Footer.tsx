import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-card border-t border-border py-8 mt-auto">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="text-muted-foreground text-sm">
                        © {new Date().getFullYear()} JavHDHay. All rights reserved.
                    </div>
                    <div className="flex gap-6">
                        <Link href="/ve-chuong-toi" className="text-muted-foreground hover:text-primary text-sm transition-colors">Về chúng tôi</Link>
                        <Link href="/dieu-khoan" className="text-muted-foreground hover:text-primary text-sm transition-colors">Điều khoản</Link>
                        <Link href="/lien-he" className="text-muted-foreground hover:text-primary text-sm transition-colors">Liên hệ</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
