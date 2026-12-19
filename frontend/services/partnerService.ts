import { apiRequest } from './apiClient';
import type { PartnerApplicationPayload, PartnerCategory, PartnerItem } from '@/types';

interface BackendPartner {
  _id?: string;
  id?: string;
  name?: string;
  logo?: string;
  logoUrl?: string;
  category?: string;
  website?: string;
  websiteUrl?: string;
  description?: string;
  displayOrder?: number;
  isActive?: boolean;
}

export const partnerService = {
  async listApprovedPartners(): Promise<PartnerItem[]> {
    const res = await apiRequest<{ items?: BackendPartner[]; partners?: BackendPartner[] } | BackendPartner[]>(
      '/partners'
    ).catch(() => null);
    const raw = Array.isArray(res) ? res : res?.items ?? res?.partners ?? [];
    return raw
      .filter((p) => p.isActive !== false)
      .map((p, idx) => ({
        id: String(p._id || p.id || `partner-${idx}`),
        name: p.name || '',
        logoUrl: p.logo || p.logoUrl || '',
        category: (p.category || 'Technology Partners') as PartnerCategory,
        websiteUrl: p.website || p.websiteUrl || undefined,
        description: p.description || '',
        displayOrder: typeof p.displayOrder === 'number' ? p.displayOrder : idx,
        publicationStatus: 'published' as const,
      }))
      .sort((a, b) => a.displayOrder - b.displayOrder);
  },
  async submitPartnerApplication(payload: PartnerApplicationPayload & { website_hp?: string }): Promise<{
    id?: string;
    referenceId?: string;
    submitted?: boolean;
    message: string;
  }> {
    return apiRequest('/partnership-enquiries', {
      method: 'POST',
      body: payload,
    });
  },
};
