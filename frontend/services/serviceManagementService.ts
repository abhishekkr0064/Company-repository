import { apiRequest } from './apiClient';
import { SERVICE_OFFERINGS } from '@/data/enterprise';
import type { ServiceOffering } from '@/types';

interface BackendService {
  slug?: string;
  indexLabel?: string;
  name?: string;
  icon?: string;
  iconName?: string;
  thumbnail?: string;
  imageUrl?: string;
  shortDescription?: string;
  detailedDescription?: string;
  keyBenefits?: string[];
  features?: string[];
  deliverables?: string[];
  relatedProducts?: string[];
  relatedProductSlugs?: string[];
  ctaText?: string;
  ctaLabel?: string;
  ctaUrl?: string;
  ctaHref?: string;
  displayOrder?: number;
  status?: ServiceOffering['publicationStatus'];
}

function mapService(s: BackendService, idx: number): ServiceOffering {
  return {
    slug: s.slug || `service-${idx + 1}`,
    indexLabel: s.indexLabel || String(idx + 1).padStart(2, '0'),
    name: s.name || '',
    iconName: s.icon || s.iconName || 'Settings2',
    imageUrl: s.thumbnail || s.imageUrl || '/images/hero-ecosystem.jpg',
    shortDescription: s.shortDescription || '',
    detailedDescription: s.detailedDescription || s.shortDescription || '',
    keyBenefits: Array.isArray(s.keyBenefits) ? s.keyBenefits : [],
    deliverables: Array.isArray(s.deliverables)
      ? s.deliverables
      : Array.isArray(s.features)
        ? s.features
        : [],
    relatedProductSlugs: Array.isArray(s.relatedProductSlugs)
      ? s.relatedProductSlugs
      : Array.isArray(s.relatedProducts)
        ? s.relatedProducts
        : [],
    ctaLabel: s.ctaText || s.ctaLabel || 'Discuss Service',
    ctaHref: s.ctaUrl || s.ctaHref || '/contact',
    displayOrder: typeof s.displayOrder === 'number' ? s.displayOrder : idx + 1,
    publicationStatus: s.status || 'published',
  };
}

export const serviceManagementService = {
  async listServices(): Promise<ServiceOffering[]> {
    const res = await apiRequest<BackendService[] | { services?: BackendService[] }>(
      '/services'
    ).catch(() => null);
    const raw = Array.isArray(res) ? res : res?.services ?? [];
    const mapped = raw
      .map(mapService)
      .filter((item) => item.publicationStatus === 'published' && Boolean(item.name))
      .sort((a, b) => a.displayOrder - b.displayOrder);
    return mapped.length > 0 ? mapped : SERVICE_OFFERINGS;
  },
  async getServiceBySlug(slug: string): Promise<ServiceOffering | null> {
    const res = await apiRequest<BackendService | { service?: BackendService }>(
      `/services/${encodeURIComponent(slug)}`
    ).catch(() => null);
    if (res) {
      const target =
        'service' in res && res.service ? res.service : 'name' in res ? res : undefined;
      if (target && target.name) return mapService(target, 0);
    }
    return SERVICE_OFFERINGS.find((s) => s.slug === slug) ?? null;
  },
  getDefaultServices(): ServiceOffering[] {
    return SERVICE_OFFERINGS;
  },
};
