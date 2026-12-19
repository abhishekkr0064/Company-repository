import crypto from 'node:crypto';
import { BlogPostModel, TestimonialModel } from '../models/Content';
import { PageModel } from '../models/Cms';
import { DemoRequestModel, JobApplicationModel, LeadModel } from '../models/Crm';
import {
  CustomerModel,
  PartnerModel,
  PartnershipEnquiryModel,
  ServiceModel,
} from '../models/Enterprise';
import { ProductModel } from '../models/Product';
import { AnalyticsEventModel, AuditLogModel, SiteSettingsModel } from '../models/System';

function resolveDateFilter(range: string, fromStr?: string): Date | null {
  const now = new Date();
  switch (range) {
    case 'today': {
      const start = new Date(now);
      start.setHours(0, 0, 0, 0);
      return start;
    }
    case '7d':
      return new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    case '30d':
      return new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    case 'this_month':
      return new Date(now.getFullYear(), now.getMonth(), 1);
    case 'last_month':
      return new Date(now.getFullYear(), now.getMonth() - 1, 1);
    case 'custom':
      return fromStr ? new Date(fromStr) : null;
    default:
      return null;
  }
}

export const analyticsService = {
  async recordEvent(
    data: {
      eventType: 'page_view' | 'product_click' | 'demo_submit' | 'contact_submit' | 'job_apply';
      path?: string;
      referrer?: string;
      productSlug?: string;
    },
    ip?: string,
    userAgent?: string
  ) {
    await AnalyticsEventModel.create({
      ...data,
      sessionHash: crypto
        .createHash('sha256')
        .update(`${ip || ''}:${userAgent || ''}`)
        .digest('hex')
        .slice(0, 16),
    });
  },

  async getDashboardMetrics(range: string, fromStr?: string) {
    const fromDate = resolveDateFilter(range, fromStr);
    const dateQuery = fromDate ? { createdAt: { $gte: fromDate } } : {};

    const [
      totalProducts,
      publishedProducts,
      totalEnquiries,
      newLeads,
      demoRequests,
      pendingFollowUps,
      convertedLeads,
      publishedBlogs,
      jobApplications,
      leadsAll,
      demosAll,
      recentEnquiries,
      upcomingDemos,
      latestApplications,
      recentActivities,
      draftPages,
      draftBlogs,
      pageViews,
      publishedServices,
      totalCustomers,
      activePartners,
      totalReviews,
      pendingReviews,
      partnershipEnquiries,
      approvedReviewsForRatings,
    ] = await Promise.all([
      ProductModel.countDocuments({ status: { $ne: 'archived' } }),
      ProductModel.countDocuments({ status: 'published' }),
      LeadModel.countDocuments({ isDeleted: false, ...dateQuery }),
      LeadModel.countDocuments({ isDeleted: false, status: 'New', ...dateQuery }),
      DemoRequestModel.countDocuments(dateQuery),
      LeadModel.countDocuments({
        isDeleted: false,
        status: { $in: ['New', 'Contacted', 'Qualified', 'Demo Scheduled'] },
      }),
      LeadModel.countDocuments({ isDeleted: false, status: 'Converted', ...dateQuery }),
      BlogPostModel.countDocuments({ status: 'published' }),
      JobApplicationModel.countDocuments(dateQuery),
      LeadModel.find({ isDeleted: false, ...dateQuery }).lean(),
      DemoRequestModel.find(dateQuery).lean(),
      LeadModel.find({ isDeleted: false }).sort({ createdAt: -1 }).limit(6).lean(),
      DemoRequestModel.find({ demoStatus: { $in: ['Pending', 'Confirmed', 'Rescheduled'] } })
        .sort({ preferredDemoDate: 1 })
        .limit(6)
        .lean(),
      JobApplicationModel.find().sort({ createdAt: -1 }).limit(5).lean(),
      AuditLogModel.find().sort({ createdAt: -1 }).limit(8).lean(),
      PageModel.find({ status: 'draft' }).select('title slug updatedAt').limit(5).lean(),
      BlogPostModel.find({ status: 'draft' }).select('title slug updatedAt').limit(5).lean(),
      AnalyticsEventModel.countDocuments({ eventType: 'page_view', ...dateQuery }),
      ServiceModel.countDocuments({ status: 'published' }),
      CustomerModel.countDocuments({ isActive: true }),
      PartnerModel.countDocuments({ isActive: true }),
      TestimonialModel.countDocuments(),
      TestimonialModel.countDocuments({ moderationStatus: 'Pending' }),
      PartnershipEnquiryModel.countDocuments(dateQuery),
      TestimonialModel.find({ moderationStatus: 'Approved', publicationConsent: true })
        .select('rating')
        .lean(),
    ]);

    const productMap = new Map<string, number>();
    for (const lead of leadsAll) {
      const key = lead.productInterest || 'General';
      productMap.set(key, (productMap.get(key) || 0) + 1);
    }
    const productWiseLeads = Array.from(productMap.entries()).map(([name, value]) => ({ name, value }));

    const stageOrder = ['New', 'Contacted', 'Qualified', 'Demo Scheduled', 'Converted', 'Lost'];
    const leadConversion = stageOrder.map((stage) => ({
      stage,
      count: leadsAll.filter((l) => l.status === stage).length,
    }));

    const sourceMap = new Map<string, number>();
    for (const lead of leadsAll) {
      const key = lead.source || 'website_contact_form';
      sourceMap.set(key, (sourceMap.get(key) || 0) + 1);
    }
    const leadSources = Array.from(sourceMap.entries()).map(([name, value]) => ({ name, value }));

    const monthBuckets: Array<{ month: string; enquiries: number; demos: number }> = [];
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const label = d.toLocaleString('en-US', { month: 'short' });
      const y = d.getFullYear();
      const m = d.getMonth();
      const enquiries = leadsAll.filter((l) => {
        const cd = new Date(l.createdAt);
        return cd.getFullYear() === y && cd.getMonth() === m;
      }).length;
      const demos = demosAll.filter((dm) => {
        const cd = new Date(dm.createdAt);
        return cd.getFullYear() === y && cd.getMonth() === m;
      }).length;
      monthBuckets.push({ month: label, enquiries, demos });
    }

    const serviceMap = new Map<string, number>();
    for (const lead of leadsAll) {
      const key = String((lead as { serviceId?: string; topic?: string }).serviceId || lead.topic || 'General');
      serviceMap.set(key, (serviceMap.get(key) || 0) + 1);
    }
    const serviceWiseLeads = Array.from(serviceMap.entries()).map(([name, value]) => ({ name, value }));

    const ratingDistribution = [5, 4, 3, 2, 1].map((star) => ({
      rating: `${star} Star`,
      count: approvedReviewsForRatings.filter((r) => Math.round(Number(r.rating) || 0) === star).length,
    }));

    return {
      kpis: {
        totalProducts,
        publishedProducts,
        publishedServices,
        totalCustomers,
        activePartners,
        totalReviews,
        pendingReviews,
        partnershipEnquiries,
        totalEnquiries,
        newLeads,
        demoRequests,
        pendingFollowUps,
        convertedLeads,
        publishedBlogs,
        jobApplications,
        pageViews,
      },
      charts: {
        monthlyEnquiries: monthBuckets,
        productWiseLeads,
        serviceWiseLeads,
        leadConversion,
        leadSources,
        ratingDistribution,
      },
      widgets: {
        recentEnquiries,
        upcomingDemos,
        latestApplications,
        recentActivities,
        pendingContent: [
          ...draftPages.map((p) => ({ kind: 'Page', title: p.title, slug: p.slug })),
          ...draftBlogs.map((b) => ({ kind: 'Blog', title: b.title, slug: b.slug })),
        ],
      },
    };
  },

  async getAnalyticsOverview() {
    const [events, settings] = await Promise.all([
      AnalyticsEventModel.find().sort({ createdAt: -1 }).limit(500).lean(),
      SiteSettingsModel.findOne({ key: 'default' }).select('analytics').lean(),
    ]);

    const pathCounts = new Map<string, number>();
    const productClicks = new Map<string, number>();
    for (const ev of events) {
      if (ev.eventType === 'page_view') {
        pathCounts.set(ev.path || '/', (pathCounts.get(ev.path || '/') || 0) + 1);
      }
      if (ev.productSlug) {
        productClicks.set(ev.productSlug, (productClicks.get(ev.productSlug) || 0) + 1);
      }
    }

    return {
      config: settings?.analytics || {},
      totalEvents: events.length,
      topPages: Array.from(pathCounts.entries())
        .map(([path, views]) => ({ path, views }))
        .sort((a, b) => b.views - a.views)
        .slice(0, 10),
      productInterest: Array.from(productClicks.entries()).map(([product, count]) => ({
        product,
        count,
      })),
    };
  },
};
