import { apiRequest } from './apiClient';

export const analyticsService = {
  trackEvent(payload: {
    eventType: 'page_view' | 'product_click' | 'demo_submit' | 'contact_submit' | 'job_apply';
    path?: string;
    referrer?: string;
    productSlug?: string;
  }) {
    return apiRequest<{ ok: boolean }>('/analytics/event', {
      method: 'POST',
      body: payload,
    }).catch(() => ({ ok: false }));
  },
};
