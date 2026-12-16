import {
  AnalyticsEventModel,
  AuditLogModel,
  BlogPostModel,
  DemoRequestModel,
  JobApplicationModel,
  LeadModel,
  PageModel,
  ProductModel,
} from '../models';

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

export async function getDashboardSummary(range: string, fromStr?: string) {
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

  return {
    kpis: {
      totalProducts,
      publishedProducts,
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
      leadConversion,
      leadSources,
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
}
