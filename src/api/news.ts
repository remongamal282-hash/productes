import axios from 'axios';
import type { NewsItem, ProductApiItem } from '../types/news';
export type { NewsItem };

const API_ORIGIN = 'https://myprojectnew.up.railway.app';
const PRODUCTS_PATH = '/api/prodects';
export const IMAGE_BASE_URL = `${API_ORIGIN}/storage/`;

const apiClient = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

const normalizeImagePath = (path?: string | null) => {
    if (!path) return '';
    if (path.startsWith('http://') || path.startsWith('https://')) {
        return path;
    }
    return `${IMAGE_BASE_URL}${path}`;
};

export const normalizeProductToNews = (item: ProductApiItem): NewsItem => {
    const imagePath = normalizeImagePath(item.image);

    return {
        id: item.id,
        title: item.name || `منتج رقم ${item.id}`,
        slug: String(item.id),
        active: 1,
        home: 1,
        user_id: 0,
        description: item.descripshin || '',
        price: item.price,
        created_at: item.created_at,
        updated_at: item.updated_at,
        news_images: imagePath
            ? [
                {
                    id: item.id,
                    news_id: item.id,
                    name: item.name || `image-${item.id}`,
                    path: imagePath,
                    main_image: 1,
                    created_at: item.created_at,
                    updated_at: item.updated_at,
                },
            ]
            : [],
    };
};

export const getNews = async (page: number = 1): Promise<NewsItem[]> => {
    const response = await apiClient.get<NewsItem[]>(`/news?page=${page}`);
    return response.data;
};

export const getNewsDetails = async (id: string | number): Promise<NewsItem> => {
    const response = await apiClient.get<NewsItem>(`/news/${id}`);
    return response.data;
};

export const getNewsDetailsServer = async (id: string | number): Promise<NewsItem> => {
    try {
        const response = await fetch(`${API_ORIGIN}${PRODUCTS_PATH}/${id}`, {
            next: { revalidate: 60 } // Revalidate every minute
        });

        if (!response.ok) {
            throw new Error('Failed to fetch product');
        }

        const data = await response.json() as ProductApiItem;
        return normalizeProductToNews(data);
    } catch (error) {
        console.error('Error fetching product details:', error);
        throw error;
    }
};
