import { apiRequest } from './apiClient';
import type { CompanyStatistic } from '@/types';

interface BackendStatistic extends Partial<CompanyStatistic> {
  isActive?: boolean;
}

export const statisticsService = {
  async listVerifiedStatistics(): Promise<CompanyStatistic[]> {
    const res = await apiRequest<{ statistics?: BackendStatistic[]; items?: BackendStatistic[] } | BackendStatistic[]>(
      '/statistics'
    ).catch(() => null);
    const items = Array.isArray(res) ? res : res?.statistics ?? res?.items ?? [];
    return items
      .filter(
        (stat): stat is CompanyStatistic =>
          stat.isActive !== false &&
          stat.verified === true &&
          typeof stat.value === 'number' &&
          Number.isFinite(stat.value) &&
          Boolean(stat.label)
      );
  },
};
