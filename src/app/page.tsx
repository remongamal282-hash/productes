import type { Metadata } from 'next';
import { NewsList } from '@/components/NewsList';

export const metadata: Metadata = {
    title: 'المنتجات | المتجر',
    description: 'تصفح أحدث المنتجات والتفاصيل الخاصة بكل منتج',
};

export default function Home() {
    return (
        <div className="space-y-8">
            <div className="flex flex-col items-center justify-center text-center space-y-4 py-8">
                <h1 className="text-4xl font-bold text-gray-900 bg-clip-text text-transparent bg-gradient-to-r from-primary-700 to-primary-500">
                    قائمة المنتجات
                </h1>
                <p className="text-gray-500 max-w-2xl text-lg">
                    تصفح كل المنتجات، واضغط على التفاصيل لعرض صفحة المنتج كاملة
                </p>
            </div>

            <NewsList />
        </div>
    );
}
