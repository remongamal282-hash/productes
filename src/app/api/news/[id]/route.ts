import { NextRequest, NextResponse } from 'next/server';
import axios, { AxiosError } from 'axios';
import type { NewsItem, ProductApiItem } from '@/types/news';
import { normalizeProductToNews } from '@/api/news';

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse<NewsItem | { error: string }>> {
    try {
        const { id } = await params;

        const response = await axios.get<ProductApiItem>(`https://myprojectnew.up.railway.app/api/prodects/${id}`, {
            headers: {
                'Content-Type': 'application/json',
            },
        });

        return NextResponse.json(normalizeProductToNews(response.data));
    } catch (error: unknown) {
        const axiosError = error as AxiosError;
        console.error('Error fetching product details:', axiosError.message);
        return NextResponse.json(
            { error: 'Failed to fetch product details' },
            { status: axiosError.response?.status || 500 }
        );
    }
}
