import { apiRequest } from './apiClient';
import type { CaseStudy } from '@/types';

export const caseStudyService = {
  async listApprovedCaseStudies(): Promise<CaseStudy[]> {
    const res = await apiRequest<{ caseStudies?: CaseStudy[]; items?: CaseStudy[] } | CaseStudy[]>(
      '/case-studies'
    ).catch(() => null);
    const items = Array.isArray(res) ? res : res?.caseStudies ?? res?.items ?? [];
    return items.filter((item) => item.approved !== false);
  },
  async getCaseStudyBySlug(slug: string): Promise<CaseStudy | null> {
    const res = await apiRequest<{ caseStudy?: CaseStudy } | CaseStudy>(
      `/case-studies/${encodeURIComponent(slug)}`
    ).catch(() => null);
    if (!res) return null;
    if ('caseStudy' in res) return res.caseStudy ?? null;
    return 'slug' in res ? res : null;
  },
};
