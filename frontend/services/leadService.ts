import type {
  ContactFormValues,
  JobApplicationValues,
  SupportFormValues,
} from '@/validations/forms';
import { apiRequest } from './apiClient';

export interface SubmissionResponse {
  accepted: boolean;
  referenceId?: string;
  id?: string;
  demoId?: string;
  message: string;
}

export const leadService = {
  submitContactForm(payload: ContactFormValues): Promise<SubmissionResponse> {
    return apiRequest<SubmissionResponse, ContactFormValues>('/leads/contact', {
      method: 'POST',
      body: payload,
    });
  },
  submitSupportTicket(payload: SupportFormValues): Promise<SubmissionResponse> {
    return apiRequest<SubmissionResponse, SupportFormValues>('/support/tickets', {
      method: 'POST',
      body: payload,
    });
  },
  submitJobApplication(
    payload: JobApplicationValues & { resumeFile?: File | null }
  ): Promise<SubmissionResponse> {
    if (payload.resumeFile) {
      const formData = new FormData();
      formData.append('fullName', payload.fullName);
      formData.append('email', payload.email);
      formData.append('phone', payload.phone);
      formData.append('roleSlug', payload.roleSlug);
      formData.append('location', payload.location);
      formData.append('portfolioUrl', payload.portfolioUrl || '');
      formData.append('linkedinUrl', payload.linkedinUrl || '');
      formData.append('experienceYears', payload.experienceYears);
      formData.append('coverNote', payload.coverNote);
      formData.append('privacyConsent', String(payload.privacyConsent));
      formData.append('resume', payload.resumeFile);
      return apiRequest<SubmissionResponse, FormData>('/careers/applications', {
        method: 'POST',
        body: formData,
      });
    }
    return apiRequest<SubmissionResponse, JobApplicationValues>('/careers/applications', {
      method: 'POST',
      body: payload,
    });
  },
};
