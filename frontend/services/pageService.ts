import {
  CASE_STUDIES,
  GLOBAL_FAQS,
  JOBS,
  PRODUCT_UPDATES,
  TESTIMONIALS,
  VERIFIED_STATISTICS,
} from '@/data/content';
import type {
  CaseStudy,
  CompanyStatistic,
  FAQItem,
  JobPosting,
  PageBuilderDocument,
  ProductUpdateItem,
  TeamMemberData,
  TestimonialItem,
} from '@/types';
import { apiRequest, safeServerGet } from './apiClient';

export const pageService = {
  async listPublishedPages(): Promise<Array<{ slug: string; title: string; updatedAt?: string }>> {
    return safeServerGet<Array<{ slug: string; title: string; updatedAt?: string }>>('/pages', []);
  },
  async getDynamicPage(slug: string): Promise<PageBuilderDocument | null> {
    try {
      return await apiRequest<PageBuilderDocument>(`/pages/${encodeURIComponent(slug)}`);
    } catch {
      return null;
    }
  },
  async getFaqs(): Promise<FAQItem[]> {
    const items = await safeServerGet<FAQItem[]>('/faqs', GLOBAL_FAQS);
    return items.length > 0 ? items : GLOBAL_FAQS;
  },
  async getProductUpdates(): Promise<ProductUpdateItem[]> {
    const items = await safeServerGet<ProductUpdateItem[]>('/product-updates', PRODUCT_UPDATES);
    return items.length > 0 ? items : PRODUCT_UPDATES;
  },
  async getCaseStudies(): Promise<CaseStudy[]> {
    return safeServerGet<CaseStudy[]>('/case-studies', CASE_STUDIES.filter((c) => c.approved));
  },
  async getCaseStudyBySlug(slug: string): Promise<CaseStudy | null> {
    try {
      return await apiRequest<CaseStudy>(`/case-studies/${encodeURIComponent(slug)}`);
    } catch {
      return CASE_STUDIES.find((c) => c.slug === slug && c.approved) ?? null;
    }
  },
  async getStatistics(): Promise<CompanyStatistic[]> {
    return safeServerGet<CompanyStatistic[]>(
      '/statistics',
      VERIFIED_STATISTICS.filter((s) => s.verified)
    );
  },
  async getTestimonials(): Promise<TestimonialItem[]> {
    return safeServerGet<TestimonialItem[]>(
      '/testimonials',
      TESTIMONIALS.filter((t) => t.verified)
    );
  },
  async getJobs(): Promise<JobPosting[]> {
    const items = await safeServerGet<JobPosting[]>('/careers', JOBS.filter((j) => j.isOpen));
    return items.length > 0 ? items : JOBS.filter((j) => j.isOpen);
  },
  async getJobBySlug(slug: string): Promise<JobPosting | null> {
    try {
      return await apiRequest<JobPosting>(`/careers/${encodeURIComponent(slug)}`);
    } catch {
      return JOBS.find((j) => j.slug === slug && j.isOpen) ?? null;
    }
  },
  async getTeamMembers(): Promise<TeamMemberData[]> {
    return safeServerGet<TeamMemberData[]>('/team', []);
  },
};
