import { apiRequest } from './apiClient';

export const homepageService = {
  async getHomepageConfig(): Promise<Record<string, unknown> | null> {
    const config = await apiRequest<{ homepage?: Record<string, unknown> | null }>('/site-config').catch(() => null);
    return config?.homepage ?? null;
  },
};
