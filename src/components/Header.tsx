import Link from 'next/link';

export const Header = () => {
    return (
        <header className="bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100">
            <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3 group">
                    <img src="/image.png" alt="شركة مياه الشرب والصرف الصحى بأسيوط" className="h-12 w-auto object-contain transition-transform group-hover:scale-105" />
                </Link>

                <div className="flex items-center gap-4"></div>
            </div>
        </header>
    );
};
