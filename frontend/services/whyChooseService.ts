import { apiRequest } from './apiClient';
import { WHY_CHOOSE_ITEMS } from '@/data/enterprise';
import type { WhyChooseItem } from '@/types';

interface BackendWhyChooseItem {
  _id?: string;
  id?: string;
  itemKey?: string;
  title?: string;
  description?: string;
  image?: string;
  imageUrl?: string;
  imageAlt?: string;
  accentColor?: string;
  displayOrder?: number;
  isActive?: boolean;
}

export const whyChooseService = {
  async listItems(): Promise<WhyChooseItem[]> {
    const res = await apiRequest<BackendWhyChooseItem[] | { items?: BackendWhyChooseItem[] }>(
      '/why-choose-us'
    ).catch(() => null);

    const raw = Array.isArray(res) ? res : res?.items ?? [];
    const mapped = raw
      .filter((item) => item.isActive !== false && Boolean(item.title))
      .map((item, idx) => ({
        id: String(item.itemKey || item._id || item.id || `why-${idx}`),
        title: item.title || '',
        description: item.description || '',
        imageUrl: item.image || item.imageUrl || '/images/hero-ecosystem.jpg',
        imageAlt: item.imageAlt || item.title || 'AVERIQO capability illustration',
        accentColor: item.accentColor || '#5846E8',
      }));

    return mapped.length > 0 ? mapped : WHY_CHOOSE_ITEMS;
  },
  getDefaults(): WhyChooseItem[] {
    return WHY_CHOOSE_ITEMS;
  },
};
