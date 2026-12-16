import crypto from 'node:crypto';
import { Router, type Response } from 'express';
import { BlogPostModel } from '../models/Content';
import { PageModel } from '../models/Cms';
import { DemoRequestModel, JobApplicationModel, JobPostingModel, LeadModel } from '../models/Crm';
import { ProductModel } from '../models/Product';
import { AnalyticsEventModel, AuditLogModel } from '../models/System';
import { csvCell, sanitizeText } from '../lib/security';
import { readStoredFile } from '../lib/storage';
import {
  type AuthedRequest,
  logAudit,
  requireAdminAuth,
  requirePermission,
} from '../middleware/auth';

const router = Router();
router.use(requireAdminAuth);

function resolveDateFilter(range: string, fromStr?: string, toStr?: string): Date | null {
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

// ================= DASHBOARD ANALYTICS =================
router.get('/dashboard', requirePermission('dashboard', 'read'), async (req: AuthedRequest, res: Response) => {
  const range = String(req.query.range || '30d');
  const fromDate = resolveDateFilter(
    range,
    typeof req.query.from === 'string' ? req.query.from : undefined,
    typeof req.query.to === 'string' ? req.query.to : undefined
  );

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

  // Product-Wise Leads
  const productMap = new Map<string, number>();
  for (const lead of leadsAll) {
    const key = lead.productInterest || 'General';
    productMap.set(key, (productMap.get(key) || 0) + 1);
  }
  const productWiseLeads = Array.from(productMap.entries()).map(([name, value]) => ({ name, value }));

  // Lead Conversion Pipeline
  const stageOrder = ['New', 'Contacted', 'Qualified', 'Demo Scheduled', 'Converted', 'Lost'];
  const leadConversion = stageOrder.map((stage) => ({
    stage,
    count: leadsAll.filter((l) => l.status === stage).length,
  }));

  // Lead Sources
  const sourceMap = new Map<string, number>();
  for (const lead of leadsAll) {
    const key = lead.source || 'website_contact_form';
    sourceMap.set(key, (sourceMap.get(key) || 0) + 1);
  }
  const leadSources = Array.from(sourceMap.entries()).map(([name, value]) => ({ name, value }));

  // Monthly Enquiries & Demos (real aggregated buckets across last 6 months)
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

  res.json({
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
  });
});

// ================= DEMO REQUESTS =================
router.get('/demos', requirePermission('crm', 'read'), async (_req, res: Response) => {
  const items = await DemoRequestModel.find().sort({ createdAt: -1 }).lean();
  res.json({ items });
});

router.put('/demos/:id', requirePermission('crm', 'write'), async (req: AuthedRequest, res: Response) => {
  const id = String(req.params.id);
  const existing = await DemoRequestModel.findById(id);
  if (!existing) {
    res.status(404).json({ message: 'Demo request not found.' });
    return;
  }

  const nextDate = req.body?.preferredDemoDate || existing.preferredDemoDate;
  const nextTime = req.body?.preferredTime || existing.preferredTime;
  const nextSpecialist = req.body?.assignedSpecialist || existing.assignedSpecialist;
  const nextStatus = req.body?.demoStatus || existing.demoStatus;

  if (nextStatus !== 'Cancelled' && !req.body?.ignoreConflict) {
    const conflict = await DemoRequestModel.findOne({
      _id: { $ne: existing._id },
      assignedSpecialist: nextSpecialist,
      preferredDemoDate: nextDate,
      preferredTime: nextTime,
      demoStatus: { $in: ['Pending', 'Confirmed', 'Rescheduled'] },
    }).lean();

    if (conflict) {
      res.status(409).json({
        message: `Schedule conflict: ${nextSpecialist} already has a demo booked on ${nextDate} at ${nextTime}.`,
      });
      return;
    }
  }

  const rescheduleHistory = [...(existing.rescheduleHistory || [])];
  if (nextDate !== existing.preferredDemoDate || nextTime !== existing.preferredTime) {
    rescheduleHistory.unshift({
      fromDate: existing.preferredDemoDate,
      fromTime: existing.preferredTime,
      toDate: nextDate,
      toTime: nextTime,
      reason: sanitizeText(req.body?.rescheduleReason || 'Rescheduled by team', 200),
      at: new Date(),
    });
  }

  const updated = await DemoRequestModel.findByIdAndUpdate(
    id,
    {
      $set: {
        preferredDemoDate: nextDate,
        preferredTime: nextTime,
        assignedSpecialist: nextSpecialist,
        meetingLink: sanitizeText(req.body?.meetingLink ?? existing.meetingLink, 300),
        demoStatus: nextStatus,
        rescheduleHistory,
      },
    },
    { returnDocument: 'after' }
  );

  if (existing.leadId && nextStatus === 'Completed') {
    await LeadModel.findByIdAndUpdate(existing.leadId, { $set: { status: 'Demo Completed' } });
  }

  await logAudit({ req, action: 'UPDATE_DEMO', module: 'demos', targetId: id, details: { nextStatus } });
  res.json(updated);
});

// ================= ENQUIRIES & SUPPORT =================
router.get('/enquiries', requirePermission('crm', 'read'), async (_req, res: Response) => {
  const items = await LeadModel.find({
    isDeleted: false,
    type: { $in: ['contact', 'support'] },
  })
    .sort({ createdAt: -1 })
    .lean();
  res.json({ items });
});

// ================= LEAD MANAGEMENT CRM =================
router.get('/leads', requirePermission('crm', 'read'), async (_req, res: Response) => {
  const items = await LeadModel.find({ isDeleted: false }).sort({ createdAt: -1 }).lean();
  res.json({ items });
});

router.post('/leads', requirePermission('crm', 'write'), async (req: AuthedRequest, res: Response) => {
  const body = req.body || {};
  if (!body.fullName || !body.email) {
    res.status(400).json({ message: 'Full name and email are required.' });
    return;
  }
  const referenceId = `LEAD-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
  const lead = await LeadModel.create({
    referenceId,
    type: 'manual',
    source: body.source || 'manual',
    status: body.status || 'New',
    priority: body.priority || 'Medium',
    fullName: sanitizeText(body.fullName, 120),
    email: String(body.email).trim().toLowerCase(),
    phone: sanitizeText(body.phone || '', 40),
    organizationName: sanitizeText(body.organizationName || '', 160),
    productInterest: sanitizeText(body.productInterest || '', 80),
    message: sanitizeText(body.message || '', 2000),
    assignedTo: sanitizeText(body.assignedTo || '', 120),
  });
  await logAudit({ req, action: 'CREATE_LEAD', module: 'leads', targetId: String(lead._id) });
  res.status(201).json(lead);
});

router.put('/leads/:id', requirePermission('crm', 'write'), async (req: AuthedRequest, res: Response) => {
  const id = String(req.params.id);
  const updated = await LeadModel.findByIdAndUpdate(
    id,
    { $set: req.body },
    { returnDocument: 'after' }
  );
  await logAudit({ req, action: 'UPDATE_LEAD', module: 'leads', targetId: id });
  res.json(updated);
});

router.post('/leads/:id/notes', requirePermission('crm', 'write'), async (req: AuthedRequest, res: Response) => {
  const id = String(req.params.id);
  const note = sanitizeText(req.body?.note, 1500);
  if (!note) {
    res.status(400).json({ message: 'Note text is required.' });
    return;
  }
  const updated = await LeadModel.findByIdAndUpdate(
    id,
    {
      $push: {
        notes: {
          $each: [
            {
              authorName: req.admin!.name,
              authorEmail: req.admin!.email,
              note,
              createdAt: new Date(),
            },
          ],
          $position: 0,
        },
      },
    },
    { returnDocument: 'after' }
  );
  await logAudit({ req, action: 'ADD_LEAD_NOTE', module: 'leads', targetId: id });
  res.json(updated);
});

router.delete('/leads/:id', requirePermission('crm', 'write'), async (req: AuthedRequest, res: Response) => {
  const id = String(req.params.id);
  await LeadModel.findByIdAndUpdate(id, { $set: { isDeleted: true, status: 'Archived' } });
  await logAudit({ req, action: 'ARCHIVE_LEAD', module: 'leads', targetId: id });
  res.json({ archived: true });
});

router.get('/leads/export', requirePermission('crm', 'read'), async (req: AuthedRequest, res: Response) => {
  const format = String(req.query.format || 'csv').toLowerCase();
  const leads = await LeadModel.find({ isDeleted: false }).sort({ createdAt: -1 }).lean();

  if (format === 'xls' || format === 'excel') {
    const header = ['Reference', 'Name', 'Email', 'Organization', 'Product', 'Source', 'Status', 'Priority', 'Created'];
    const rowsXml = leads
      .map((l) => {
        const vals = [
          l.referenceId,
          l.fullName,
          l.email,
          l.organizationName,
          l.productInterest,
          l.source,
          l.status,
          l.priority,
          new Date(l.createdAt).toISOString(),
        ];
        return `<Row>${vals
          .map((v) => {
            const safe = String(v || '').replace(/[<>&]/g, '');
            const neutralized = /^[=+\-@\t\r]/.test(safe) ? `'${safe}` : safe;
            return `<Cell><Data ss:Type="String">${neutralized}</Data></Cell>`;
          })
          .join('')}</Row>`;
      })
      .join('');
    const xml = `<?xml version="1.0"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Worksheet ss:Name="Leads"><Table><Row>${header
      .map((h) => `<Cell><Data ss:Type="String">${h}</Data></Cell>`)
      .join('')}</Row>${rowsXml}</Table></Worksheet></Workbook>`;
    res.setHeader('Content-Type', 'application/vnd.ms-excel');
    res.setHeader('Content-Disposition', 'attachment; filename="averiqo-leads.xls"');
    res.send(xml);
    return;
  }

  const lines = [
    ['Reference', 'Name', 'Email', 'Phone', 'Organization', 'Product', 'Source', 'Status', 'Priority', 'CreatedAt']
      .map(csvCell)
      .join(','),
    ...leads.map((l) =>
      [
        l.referenceId,
        l.fullName,
        l.email,
        l.phone,
        l.organizationName,
        l.productInterest,
        l.source,
        l.status,
        l.priority,
        new Date(l.createdAt).toISOString(),
      ]
        .map(csvCell)
        .join(',')
    ),
  ];

  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="averiqo-leads.csv"');
  res.send(lines.join('\n'));
});

// ================= CAREERS & JOB APPLICATIONS =================
router.get('/careers', requirePermission('careers', 'read'), async (_req, res: Response) => {
  res.json({ items: await JobPostingModel.find().sort({ createdAt: -1 }).lean() });
});

router.post('/careers', requirePermission('careers', 'write'), async (req: AuthedRequest, res: Response) => {
  const job = await JobPostingModel.create({
    ...req.body,
    slug: String(req.body?.slug || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '-'),
  });
  await logAudit({ req, action: 'CREATE_JOB', module: 'careers', targetId: String(job._id) });
  res.status(201).json(job);
});

router.put('/careers/:id', requirePermission('careers', 'write'), async (req: AuthedRequest, res: Response) => {
  const job = await JobPostingModel.findByIdAndUpdate(String(req.params.id), { $set: req.body }, { returnDocument: 'after' });
  res.json(job);
});

router.delete('/careers/:id', requirePermission('careers', 'write'), async (req: AuthedRequest, res: Response) => {
  await JobPostingModel.findByIdAndDelete(String(req.params.id));
  res.json({ deleted: true });
});

router.get('/applications', requirePermission('careers', 'read'), async (_req, res: Response) => {
  res.json({ items: await JobApplicationModel.find().sort({ createdAt: -1 }).lean() });
});

router.put('/applications/:id', requirePermission('careers', 'write'), async (req: AuthedRequest, res: Response) => {
  const id = String(req.params.id);
  const updated = await JobApplicationModel.findByIdAndUpdate(id, { $set: req.body }, { returnDocument: 'after' });
  await logAudit({ req, action: 'UPDATE_APPLICATION', module: 'applications', targetId: id });
  res.json(updated);
});

router.get('/applications/:id/resume', requirePermission('careers', 'read'), async (req: AuthedRequest, res: Response) => {
  const id = String(req.params.id);
  const app = await JobApplicationModel.findById(id).lean();
  if (!app || !app.resumeFile?.filename) {
    res.status(404).json({ message: 'Resume file not found.' });
    return;
  }
  try {
    const buffer = await readStoredFile(app.resumeFile.filename, true);
    res.setHeader('Content-Type', app.resumeFile.mimeType || 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${app.resumeFile.originalName || app.resumeFile.filename}"`
    );
    res.send(buffer);
  } catch {
    res.status(404).json({ message: 'Resume file unavailable on storage.' });
  }
});

export default router;
