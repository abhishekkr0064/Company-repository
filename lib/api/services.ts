import { PRODUCTS, getProductBySlug as getStaticProduct } from '@/data/products';
import {
  BLOG_POSTS,
  CASE_STUDIES,
  GLOBAL_FAQS,
  JOBS,
  PRODUCT_UPDATES,
  TESTIMONIALS,
  VERIFIED_STATISTICS,
} from '@/data/content';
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

async function queryServerDb<T>(loader: () => Promise<T>, fallback: T): Promise<T> {
  if (typeof window !== 'undefined') return fallback;
  if (process.env.NEXT_PHASE === 'phase-production-build') return fallback;
  try {
    const { ensureBackendReady } = await import('@/server/app');
    await ensureBackendReady();
    return await loader();
  } catch {
    return fallback;
  }
}

export const contentService = {
  async getProducts(): Promise<ProductData[]> {
    if (typeof window !== 'undefined') {
      return apiRequest<ProductData[]>('/products');
    }
    return queryServerDb(async () => {
      const { ProductModel } = await import('@/server/models/Product');
      const docs = await ProductModel.find({ status: 'published' }).sort({ sortOrder: 1 }).lean();
      return docs.length > 0 ? (docs as unknown as ProductData[]) : PRODUCTS;
    }, PRODUCTS);
  },

  async getProductBySlug(slug: string): Promise<ProductData | undefined> {
    if (typeof window !== 'undefined') {
      return apiRequest<ProductData>(`/products/${encodeURIComponent(slug)}`);
    }
    return queryServerDb(async () => {
      const { ProductModel } = await import('@/server/models/Product');
      const doc = await ProductModel.findOne({ slug: slug.toLowerCase(), status: 'published' }).lean();
      return (doc as unknown as ProductData) || getStaticProduct(slug);
    }, getStaticProduct(slug));
  },

  async getBlogs(): Promise<BlogPost[]> {
    if (typeof window !== 'undefined') {
      return apiRequest<BlogPost[]>('/blog');
    }
    return queryServerDb(async () => {
      const { BlogPostModel } = await import('@/server/models/Content');
      const docs = await BlogPostModel.find({ status: 'published' }).sort({ createdAt: -1 }).lean();
      return docs as unknown as BlogPost[];
    }, BLOG_POSTS);
  },

  async getProductUpdates(): Promise<ProductUpdateItem[]> {
    if (typeof window !== 'undefined') {
      return apiRequest<ProductUpdateItem[]>('/product-updates');
    }
    return queryServerDb(async () => {
      const { ProductUpdateModel } = await import('@/server/models/Content');
      const docs = await ProductUpdateModel.find({ status: 'published' }).sort({ createdAt: -1 }).lean();
      return docs.map((d) => ({
        id: String(d._id),
        productSlug: d.productSlug,
        productName: d.productName,
        title: d.title,
        category: d.category,
        date: d.date,
        summary: d.summary,
        highlights: d.highlights,
      }));
    }, PRODUCT_UPDATES);
  },

  async getCaseStudies(): Promise<CaseStudy[]> {
    if (typeof window !== 'undefined') {
      return apiRequest<CaseStudy[]>('/case-studies');
    }
    return queryServerDb(async () => {
      const { CaseStudyModel } = await import('@/server/models/Content');
      const docs = await CaseStudyModel.find({ status: 'published', approved: true }).sort({ createdAt: -1 }).lean();
      return docs as unknown as CaseStudy[];
    }, CASE_STUDIES);
  },

  async getStatistics(): Promise<CompanyStatistic[]> {
    if (typeof window !== 'undefined') {
      return apiRequest<CompanyStatistic[]>('/statistics');
    }
    return queryServerDb<CompanyStatistic[]>(async () => {
      const { StatisticModel } = await import('@/server/models/Content');
      const docs = await StatisticModel.find({ verified: true }).sort({ sortOrder: 1 }).lean();
      return docs.map((d) => ({
        id: String(d._id),
        label: String(d.label || ''),
        value: Number(d.value || 0),
        suffix: d.suffix ? String(d.suffix) : undefined,
        unit: d.unit ? String(d.unit) : undefined,
        verified: Boolean(d.verified),
      }));
    }, VERIFIED_STATISTICS.filter((s) => s.verified));
  },

  async getTestimonials(): Promise<TestimonialItem[]> {
    if (typeof window !== 'undefined') {
      return apiRequest<TestimonialItem[]>('/testimonials');
    }
    return queryServerDb(async () => {
      const { TestimonialModel } = await import('@/server/models/Content');
      const docs = await TestimonialModel.find({ status: 'published', verified: true }).sort({ createdAt: -1 }).lean();
      return docs.map((d) => ({
        id: String(d._id),
        quote: d.quote,
        authorName: d.authorName,
        authorRole: d.authorRole,
        organization: d.organization,
        productName: d.productName,
        verified: d.verified,
      }));
    }, TESTIMONIALS.filter((t) => t.verified));
  },

  async getJobs(): Promise<JobPosting[]> {
    if (typeof window !== 'undefined') {
      return apiRequest<JobPosting[]>('/careers');
    }
    return queryServerDb(async () => {
      const { JobPostingModel } = await import('@/server/models/Crm');
      const docs = await JobPostingModel.find({ isOpen: true }).sort({ createdAt: -1 }).lean();
      return docs as unknown as JobPosting[];
    }, JOBS.filter((j) => j.isOpen));
  },

  async getFaqs(): Promise<FAQItem[]> {
    if (typeof window !== 'undefined') {
      return apiRequest<FAQItem[]>('/faqs');
    }
    return queryServerDb(async () => {
      const { FaqModel } = await import('@/server/models/Content');
      const docs = await FaqModel.find({ status: 'published' }).sort({ sortOrder: 1 }).lean();
      return docs.map((d) => ({
        id: String(d._id),
        category: d.category,
        question: d.question,
        answer: d.answer,
      }));
    }, GLOBAL_FAQS);
  },

  async getDynamicPage(slug: string) {
    if (typeof window !== 'undefined') {
      return apiRequest<{ title: string; slug: string; description?: string; sections: Array<Record<string, unknown>> }>(
        `/pages/${encodeURIComponent(slug)}`
      );
    }
    return queryServerDb(async () => {
      const { PageModel } = await import('@/server/models/Cms');
      return PageModel.findOne({ slug: slug.toLowerCase(), status: 'published' }).lean();
    }, null);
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
