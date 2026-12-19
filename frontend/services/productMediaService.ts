import { apiRequest } from './apiClient';

export interface ProductMediaItem {
  id: string;
  productSlug: string;
  moduleName: string;
  mediaType:
    | 'dashboard_screenshot'
    | 'mobile_screenshot'
    | 'feature_screenshot'
    | 'product_video'
    | 'module_demo'
    | 'brochure';
  mediaUrl: string;
  thumbnail?: string;
  caption?: string;
  altText?: string;
  deviceType: 'desktop' | 'mobile' | 'tablet' | 'any';
  displayOrder: number;
  featured: boolean;
}

interface BackendProductMedia {
  _id?: string;
  id?: string;
  productSlug?: string;
  moduleName?: string;
  mediaType?: ProductMediaItem['mediaType'];
  mediaUrl?: string;
  thumbnail?: string;
  caption?: string;
  altText?: string;
  deviceType?: ProductMediaItem['deviceType'];
  displayOrder?: number;
  featured?: boolean;
  isActive?: boolean;
}

export const productMediaService = {
  async listByProductSlug(productSlug: string): Promise<ProductMediaItem[]> {
    const res = await apiRequest<BackendProductMedia[] | { items?: BackendProductMedia[] }>(
      `/products/${encodeURIComponent(productSlug)}/media`
    ).catch(() => null);
    const raw = Array.isArray(res) ? res : res?.items ?? [];
    return raw
      .filter((item) => item.isActive !== false && Boolean(item.mediaUrl))
      .map((item, idx) => ({
        id: String(item._id || item.id || `media-${idx}`),
        productSlug: item.productSlug || productSlug,
        moduleName: item.moduleName || 'General',
        mediaType: item.mediaType || 'dashboard_screenshot',
        mediaUrl: item.mediaUrl || '',
        thumbnail: item.thumbnail || undefined,
        caption: item.caption || '',
        altText: item.altText || item.caption || item.moduleName || 'Product screenshot',
        deviceType: item.deviceType || 'desktop',
        displayOrder: typeof item.displayOrder === 'number' ? item.displayOrder : idx,
        featured: Boolean(item.featured),
      }));
  },
};
