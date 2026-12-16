import type { SiteConfigPayload } from '@/types';
import { apiRequest, safeServerGet } from './apiClient';

export const settingsService = {
  getSiteConfig(): Promise<SiteConfigPayload | null> {
    return safeServerGet<SiteConfigPayload | null>('/site-config', null);
  },
  getAdminSettings() {
    return apiRequest<Record<string, unknown>>('/admin/settings');
  },
  updateAdminSettings(payload: Record<string, unknown>) {
    return apiRequest<Record<string, unknown>>('/admin/settings', {
      method: 'PUT',
      body: payload,
    });
  },
};
