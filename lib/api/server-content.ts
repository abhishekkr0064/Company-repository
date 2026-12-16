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

async function queryServerDb<T>(loader: () => Promise<T>, fallback: T): Promise<T> {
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
    return queryServerDb(async () => {
      const { ProductModel } = await import('@/server/models/Product');
      const docs = await ProductModel.find({ status: 'published' }).sort({ sortOrder: 1 }).lean();
      return docs.length > 0 ? (docs as unknown as ProductData[]) : PRODUCTS;
    }, PRODUCTS);
  },

  async getProductBySlug(slug: string): Promise<ProductData | undefined> {
    return queryServerDb(async () => {
      const { ProductModel } = await import('@/server/models/Product');
      const doc = await ProductModel.findOne({ slug: slug.toLowerCase(), status: 'published' }).lean();
      return (doc as unknown as ProductData) || getStaticProduct(slug);
    }, getStaticProduct(slug));
  },

  async getBlogs(): Promise<BlogPost[]> {
    return queryServerDb(async () => {
      const { BlogPostModel } = await import('@/server/models/Content');
      const docs = await BlogPostModel.find({ status: 'published' }).sort({ createdAt: -1 }).lean();
      return docs as unknown as BlogPost[];
    }, BLOG_POSTS);
  },

  async getProductUpdates(): Promise<ProductUpdateItem[]> {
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
    return queryServerDb(async () => {
      const { CaseStudyModel } = await import('@/server/models/Content');
      const docs = await CaseStudyModel.find({ status: 'published', approved: true })
        .sort({ createdAt: -1 })
        .lean();
      return docs as unknown as CaseStudy[];
    }, CASE_STUDIES);
  },

  async getStatistics(): Promise<CompanyStatistic[]> {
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
    return queryServerDb(async () => {
      const { TestimonialModel } = await import('@/server/models/Content');
      const docs = await TestimonialModel.find({ status: 'published', verified: true })
        .sort({ createdAt: -1 })
        .lean();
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
    return queryServerDb(async () => {
      const { JobPostingModel } = await import('@/server/models/Crm');
      const docs = await JobPostingModel.find({ isOpen: true }).sort({ createdAt: -1 }).lean();
      return docs as unknown as JobPosting[];
    }, JOBS.filter((j) => j.isOpen));
  },

  async getFaqs(): Promise<FAQItem[]> {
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
    return queryServerDb(async () => {
      const { PageModel } = await import('@/server/models/Cms');
      return PageModel.findOne({ slug: slug.toLowerCase(), status: 'published' }).lean();
    }, null);
  },
};
