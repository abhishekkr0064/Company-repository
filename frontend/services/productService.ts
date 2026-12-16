import { PRODUCTS } from '@/data/products';
import { SOLUTIONS } from '@/data/solutions';
import type { ProductData, SolutionData } from '@/types';
import { apiRequest, safeServerGet } from './apiClient';

export const productService = {
  async getProducts(): Promise<ProductData[]> {
    const items = await safeServerGet<ProductData[]>('/products', PRODUCTS);
    return items.length > 0 ? items : PRODUCTS;
  },
  async getProductBySlug(slug: string): Promise<ProductData | null> {
    try {
      return await apiRequest<ProductData>(`/products/${encodeURIComponent(slug)}`);
    } catch {
      return PRODUCTS.find((p) => p.slug === slug) ?? null;
    }
  },
  async getSolutions(): Promise<SolutionData[]> {
    const items = await safeServerGet<SolutionData[]>('/solutions', SOLUTIONS);
    return items.length > 0 ? items : SOLUTIONS;
  },
  async getSolutionBySlug(slug: string): Promise<SolutionData | null> {
    try {
      return await apiRequest<SolutionData>(`/solutions/${encodeURIComponent(slug)}`);
    } catch {
      return SOLUTIONS.find((s) => s.slug === slug) ?? null;
    }
  },
};
