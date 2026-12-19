import { apiRequest } from './apiClient';
import { INDUSTRY_PROFILES } from '@/data/enterprise';
import type { IndustryProfile } from '@/types';

interface BackendIndustry {
  slug?: string;
  name?: string;
  image?: string;
  imageUrl?: string;
  description?: string;
  summary?: string;
  businessChallenges?: string[];
  applicableProductSlug?: string;
  applicableProductName?: string;
  recommendedSolutions?: string[];
  recommendedFeatures?: string[];
  displayOrder?: number;
  status?: IndustryProfile['publicationStatus'];
}

function mapIndustry(item: BackendIndustry, idx: number): IndustryProfile {
  return {
    slug: item.slug || `industry-${idx + 1}`,
    name: item.name || '',
    imageUrl: item.image || item.imageUrl || '/images/technology-cloud.jpg',
    summary: item.summary || item.description || '',
    businessChallenges: Array.isArray(item.businessChallenges) ? item.businessChallenges : [],
    applicableProductSlug: item.applicableProductSlug || 'workventory',
    applicableProductName: item.applicableProductName || 'Workventory',
    recommendedFeatures: Array.isArray(item.recommendedFeatures)
      ? item.recommendedFeatures
      : Array.isArray(item.recommendedSolutions)
        ? item.recommendedSolutions
        : [],
    displayOrder: typeof item.displayOrder === 'number' ? item.displayOrder : idx + 1,
    publicationStatus: item.status || 'published',
  };
}

export const industryService = {
  async listIndustries(): Promise<IndustryProfile[]> {
    const res = await apiRequest<BackendIndustry[] | { industries?: BackendIndustry[] }>(
      '/industries'
    ).catch(() => null);
    const raw = Array.isArray(res) ? res : res?.industries ?? [];
    const mapped = raw
      .map(mapIndustry)
      .filter((item) => item.publicationStatus === 'published' && Boolean(item.name))
      .sort((a, b) => a.displayOrder - b.displayOrder);
    return mapped.length > 0 ? mapped : INDUSTRY_PROFILES;
  },
  async getIndustryBySlug(slug: string): Promise<IndustryProfile | null> {
    const res = await apiRequest<BackendIndustry | { industry?: BackendIndustry }>(
      `/industries/${encodeURIComponent(slug)}`
    ).catch(() => null);
    if (res) {
      const target =
        'industry' in res && res.industry ? res.industry : 'name' in res ? res : undefined;
      if (target && target.name) return mapIndustry(target, 0);
    }
    return INDUSTRY_PROFILES.find((i) => i.slug === slug) ?? null;
  },
  getDefaultIndustries(): IndustryProfile[] {
    return INDUSTRY_PROFILES;
  },
};
