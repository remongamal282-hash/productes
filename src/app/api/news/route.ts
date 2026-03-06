import { NextRequest, NextResponse } from 'next/server';
import axios, { AxiosError } from 'axios';
import type { NewsItem, ProductApiItem } from '@/types/news';
import { normalizeProductToNews } from '@/api/news';

export async function GET(request: NextRequest): Promise<NextResponse<NewsItem[] | { error: string; details: string }>> {
    try {
        const response = await axios.get<ProductApiItem[]>(`https://myprojectnew.up.railway.app/api/prodects`, {
            headers: {
                'Content-Type': 'application/json',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            },
            timeout: 10000, // 10 seconds timeout
        });

        const mapped = response.data.map(normalizeProductToNews);
        return NextResponse.json(mapped);
    } catch (error: unknown) {
        const axiosError = error as AxiosError;
        console.error('Error fetching products:', axiosError.response?.data || axiosError.message);
        return NextResponse.json(
            { error: 'Failed to fetch products', details: axiosError.message },
            { status: axiosError.response?.status || 500 }
        );
    }
}
