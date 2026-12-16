import type { DemoFormValues } from '@/validations/forms';
import { apiRequest } from './apiClient';
import type { SubmissionResponse } from './leadService';

export const demoService = {
  submitDemoRequest(payload: DemoFormValues): Promise<SubmissionResponse> {
    return apiRequest<SubmissionResponse, DemoFormValues>('/leads/demo', {
      method: 'POST',
      body: payload,
    });
  },
};
