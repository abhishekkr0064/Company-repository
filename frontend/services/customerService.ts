import { apiRequest } from './apiClient';
import type { CustomerLogoItem } from '@/types';

interface BackendCustomer {
  _id?: string;
  id?: string;
  organizationName?: string;
  customerName?: string;
  logo?: string;
  logoUrl?: string;
  website?: string;
  websiteUrl?: string;
  industry?: string;
  displayOrder?: number;
  isActive?: boolean;
  publicationPermission?: boolean;
  verificationStatus?: string;
}

export const customerService = {
  async listApprovedCustomers(): Promise<CustomerLogoItem[]> {
    const res = await apiRequest<BackendCustomer[] | { customers?: BackendCustomer[] }>(
      '/customers'
    ).catch(() => null);
    const raw = Array.isArray(res) ? res : res?.customers ?? [];
    return raw
      .filter(
        (c) =>
          c.isActive !== false &&
          c.verificationStatus !== 'rejected' &&
          c.publicationPermission !== false &&
          Boolean(c.logo || c.logoUrl)
      )
      .map((c, idx) => ({
        id: String(c._id || c.id || `customer-${idx}`),
        name: c.organizationName || c.customerName || '',
        logoUrl: c.logo || c.logoUrl || '',
        websiteUrl: c.website || c.websiteUrl || undefined,
        industry: c.industry || '',
        displayOrder: typeof c.displayOrder === 'number' ? c.displayOrder : idx,
        publicationStatus: 'published' as const,
      }))
      .sort((a, b) => a.displayOrder - b.displayOrder);
  },
};
