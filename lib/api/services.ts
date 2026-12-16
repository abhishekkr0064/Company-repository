import { apiRequest } from '@/lib/api/client';
import type {
  ContactFormValues,
  DemoFormValues,
  JobApplicationValues,
  SupportFormValues,
} from '@/lib/validations/forms';
import type {
  BlogPost,
  CaseStudy,
  CompanyStatistic,
  FAQItem,
  JobPosting,
  ProductData,
  ProductUpdateItem,
  TestimonialItem,
} from '@/types';

export interface SubmissionResponse {
  accepted: boolean;
  referenceId?: string;
  id?: string;
  demoId?: string;
  message: string;
}

export const contentService = {
  getProducts(): Promise<ProductData[]> {
    return apiRequest<ProductData[]>('/products');
  },
  getProductBySlug(slug: string): Promise<ProductData> {
    return apiRequest<ProductData>(`/products/${encodeURIComponent(slug)}`);
  },
  getBlogs(): Promise<BlogPost[]> {
    return apiRequest<BlogPost[]>('/blog');
  },
  getProductUpdates(): Promise<ProductUpdateItem[]> {
    return apiRequest<ProductUpdateItem[]>('/product-updates');
  },
  getCaseStudies(): Promise<CaseStudy[]> {
    return apiRequest<CaseStudy[]>('/case-studies');
  },
  getStatistics(): Promise<CompanyStatistic[]> {
    return apiRequest<CompanyStatistic[]>('/statistics');
  },
  getTestimonials(): Promise<TestimonialItem[]> {
    return apiRequest<TestimonialItem[]>('/testimonials');
  },
  getJobs(): Promise<JobPosting[]> {
    return apiRequest<JobPosting[]>('/careers');
  },
  getFaqs(): Promise<FAQItem[]> {
    return apiRequest<FAQItem[]>('/faqs');
  },
  getDynamicPage(slug: string) {
    return apiRequest<{
      title: string;
      slug: string;
      description?: string;
      sections: Array<Record<string, unknown>>;
    }>(`/pages/${encodeURIComponent(slug)}`);
  },
};

export const formService = {
  submitDemoRequest(payload: DemoFormValues): Promise<SubmissionResponse> {
    return apiRequest<SubmissionResponse, DemoFormValues>('/leads/demo', {
      method: 'POST',
      body: payload,
    });
  },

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
