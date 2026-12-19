import { apiRequest } from './apiClient';
import { IMPLEMENTATION_STAGES } from '@/data/enterprise';
import type { ImplementationStage } from '@/types';

interface BackendImplementationStep {
  _id?: string;
  stepNumber?: string;
  step?: string;
  title?: string;
  description?: string;
  summary?: string;
  deliverable?: string;
  timeframeLabel?: string;
  displayOrder?: number;
  isActive?: boolean;
}

export const implementationService = {
  async getStages(): Promise<ImplementationStage[]> {
    const res = await apiRequest<
      BackendImplementationStep[] | { stages?: BackendImplementationStep[] }
    >('/implementation-process').catch(() => null);

    const raw = Array.isArray(res) ? res : res?.stages ?? [];
    const mapped = raw
      .filter((s) => s.isActive !== false && Boolean(s.title))
      .map((s, idx) => ({
        step: String(s.stepNumber || s.step || String(idx + 1).padStart(2, '0')),
        title: s.title || '',
        summary: s.description || s.summary || '',
        deliverable: s.deliverable || '',
        timeframeLabel: s.timeframeLabel || '',
      }));

    return mapped.length > 0 ? mapped : IMPLEMENTATION_STAGES;
  },
  getDefaultStages(): ImplementationStage[] {
    return IMPLEMENTATION_STAGES;
  },
};
