import crypto from 'node:crypto';
import { Router, type Request, type Response } from 'express';
import multer from 'multer';
import { z } from 'zod';
import {
  contactFormSchema,
  demoFormSchema,
  jobApplicationSchema,
  supportFormSchema,
} from '../../lib/validations/forms';
import { HomepageConfigModel, NavigationMenuModel, PageModel } from '../models/Cms';
import {
  BlogPostModel,
  CaseStudyModel,
  FaqModel,
  ProductUpdateModel,
  StatisticModel,
  TeamMemberModel,
  TestimonialModel,
} from '../models/Content';
import { DemoRequestModel, JobApplicationModel, JobPostingModel, LeadModel } from '../models/Crm';
import {
  PricingPlanModel,
  ProductFeatureModel,
  ProductModel,
  SolutionModel,
} from '../models/Product';
import { AnalyticsEventModel, SeoMetaModel, SiteSettingsModel } from '../models/System';
import { sendTemplatedEmail } from '../lib/email';
import { sanitizeText, verifyTurnstileToken } from '../lib/security';
import { readStoredFile, saveUploadedFile } from '../lib/storage';

const router = Router();

const resumeUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF, DOC, and DOCX resume files up to 5MB are allowed.'));
    }
  },
});

router.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'averiqo-api', timestamp: new Date().toISOString() });
});

router.get('/site-config', async (_req: Request, res: Response) => {
  const [settings, homepage, menus, seo] = await Promise.all([
    SiteSettingsModel.findOne({ key: 'default' })
      .select('-smtp.pass -smtp.user -turnstile.secretKey')
      .lean(),
    HomepageConfigModel.findOne({ key: 'default' }).lean(),
    NavigationMenuModel.find().lean(),
    SeoMetaModel.find().lean(),
  ]);

  res.json({
    settings: settings || null,
    homepage: homepage || null,
    menus,
    seo,
    threeSettings: settings?.threeSettings || null,
  });
});

router.get('/products', async (_req: Request, res: Response) => {
  const products = await ProductModel.find({ status: 'published' }).sort({ sortOrder: 1 }).lean();
  res.json(products);
});

router.get('/products/:slug', async (req: Request, res: Response) => {
  const slug = String(req.params.slug).toLowerCase();
  const product = await ProductModel.findOne({ slug, status: 'published' }).lean();
  if (!product) {
    res.status(404).json({ message: 'Product not found.' });
    return;
  }
  const [features, pricing] = await Promise.all([
    ProductFeatureModel.find({ productSlug: slug }).sort({ sortOrder: 1 }).lean(),
    PricingPlanModel.find({ productSlug: slug, status: 'published' }).sort({ sortOrder: 1 }).lean(),
  ]);
  res.json({ ...product, featureDetails: features, pricingPlans: pricing });
});

router.get('/solutions', async (_req: Request, res: Response) => {
  const solutions = await SolutionModel.find({ status: 'published' }).sort({ sortOrder: 1 }).lean();
  res.json(solutions);
});

router.get('/solutions/:slug', async (req: Request, res: Response) => {
  const slug = String(req.params.slug).toLowerCase();
  const solution = await SolutionModel.findOne({ slug, status: 'published' }).lean();
  if (!solution) {
    res.status(404).json({ message: 'Solution not found.' });
    return;
  }
  res.json(solution);
});

router.get('/pages/:slug', async (req: Request, res: Response) => {
  const slug = String(req.params.slug).toLowerCase();
  const page = await PageModel.findOne({ slug, status: 'published' }).lean();
  if (!page) {
    res.status(404).json({ message: 'Page not found.' });
    return;
  }
  res.json(page);
});

router.get('/blog', async (_req: Request, res: Response) => {
  const posts = await BlogPostModel.find({ status: 'published' }).sort({ createdAt: -1 }).lean();
  res.json(posts);
});

router.get('/blog/:slug', async (req: Request, res: Response) => {
  const slug = String(req.params.slug).toLowerCase();
  const post = await BlogPostModel.findOne({ slug, status: 'published' }).lean();
  if (!post) {
    res.status(404).json({ message: 'Blog article not found.' });
    return;
  }
  res.json(post);
});

router.get('/case-studies', async (_req: Request, res: Response) => {
  const items = await CaseStudyModel.find({ status: 'published', approved: true })
    .sort({ createdAt: -1 })
    .lean();
  res.json(items);
});

router.get('/testimonials', async (_req: Request, res: Response) => {
  const items = await TestimonialModel.find({ status: 'published', verified: true })
    .sort({ createdAt: -1 })
    .lean();
  res.json(items);
});

router.get('/faqs', async (_req: Request, res: Response) => {
  const items = await FaqModel.find({ status: 'published' }).sort({ sortOrder: 1 }).lean();
  res.json(items);
});

router.get('/product-updates', async (_req: Request, res: Response) => {
  const items = await ProductUpdateModel.find({ status: 'published' })
    .sort({ createdAt: -1 })
    .lean();
  res.json(items);
});

router.get('/statistics', async (_req: Request, res: Response) => {
  const items = await StatisticModel.find({ verified: true }).sort({ sortOrder: 1 }).lean();
  res.json(items);
});

router.get('/careers', async (_req: Request, res: Response) => {
  const jobs = await JobPostingModel.find({ isOpen: true }).sort({ createdAt: -1 }).lean();
  res.json(jobs);
});

router.get('/team', async (_req: Request, res: Response) => {
  const team = await TeamMemberModel.find({ status: 'published' }).sort({ sortOrder: 1 }).lean();
  res.json(team);
});

router.get('/seo', async (req: Request, res: Response) => {
  const pathParam = typeof req.query.path === 'string' ? req.query.path.trim() : '';
  if (pathParam) {
    const item = await SeoMetaModel.findOne({ path: pathParam }).lean();
    res.json(item || null);
    return;
  }
  const items = await SeoMetaModel.find().lean();
  res.json(items);
});

router.get('/public/media/:filename', async (req: Request, res: Response) => {
  try {
    const filename = String(req.params.filename);
    const buffer = await readStoredFile(filename, false);
    const ext = filename.split('.').pop()?.toLowerCase() || '';
    const mimeMap: Record<string, string> = {
      png: 'image/png',
      jpg: 'image/jpeg',
      jpeg: 'image/jpeg',
      webp: 'image/webp',
      svg: 'image/svg+xml',
      gif: 'image/gif',
      pdf: 'application/pdf',
    };
    res.setHeader('Content-Type', mimeMap[ext] || 'application/octet-stream');
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.send(buffer);
  } catch {
    res.status(404).json({ message: 'Media file not found.' });
  }
});

router.post('/analytics/event', async (req: Request, res: Response) => {
  const schema = z.object({
    eventType: z.enum(['page_view', 'product_click', 'demo_submit', 'contact_submit', 'job_apply']),
    path: z.string().max(300).optional(),
    referrer: z.string().max(500).optional(),
    productSlug: z.string().max(120).optional(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ ok: false });
    return;
  }
  await AnalyticsEventModel.create({
    ...parsed.data,
    sessionHash: crypto
      .createHash('sha256')
      .update(`${req.ip || ''}:${req.headers['user-agent'] || ''}`)
      .digest('hex')
      .slice(0, 16),
  });
  res.status(201).json({ ok: true });
});

router.post('/leads/demo', async (req: Request, res: Response) => {
  const parsed = demoFormSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: parsed.error.issues[0]?.message || 'Validation failed.' });
    return;
  }

  const turnstileOk = await verifyTurnstileToken(req.body?.turnstileToken, req.ip);
  if (!turnstileOk) {
    res.status(400).json({ message: 'Bot verification failed. Please retry.' });
    return;
  }

  const d = parsed.data;
  const referenceId = `DEMO-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;

  const lead = await LeadModel.create({
    referenceId,
    type: 'demo',
    source: 'website_demo_form',
    status: 'Demo Scheduled',
    priority: 'High',
    fullName: d.fullName,
    email: d.businessEmail.toLowerCase(),
    phone: d.phone,
    organizationName: d.organizationName,
    designation: d.designation,
    country: d.country,
    state: d.state,
    city: d.city,
    productInterest: d.productInterest,
    organisationSize: d.organisationSize,
    message: d.requirements,
    followUpDate: new Date(d.preferredDemoDate),
  });

  const demo = await DemoRequestModel.create({
    referenceId,
    leadId: lead._id,
    fullName: d.fullName,
    businessEmail: d.businessEmail.toLowerCase(),
    phone: d.phone,
    organizationName: d.organizationName,
    designation: d.designation,
    country: d.country,
    state: d.state,
    city: d.city,
    productInterest: d.productInterest,
    organisationSize: d.organisationSize,
    preferredDemoDate: d.preferredDemoDate,
    preferredTime: d.preferredTime,
    timeZone: d.timeZone,
    requirements: d.requirements,
    demoStatus: 'Pending',
  });

  await AnalyticsEventModel.create({
    eventType: 'demo_submit',
    path: '/book-demo',
    productSlug: d.productInterest,
  });

  await sendTemplatedEmail({
    to: d.businessEmail,
    templateKey: 'demo_confirmation',
    variables: {
      name: d.fullName,
      product: d.productInterest,
      date: `${d.preferredDemoDate} ${d.preferredTime}`,
      timeZone: d.timeZone,
      referenceId,
    },
  });

  res.status(201).json({
    accepted: true,
    referenceId,
    id: String(lead._id),
    demoId: String(demo._id),
    message: 'Your demo request has been scheduled and logged.',
  });
});

router.post('/leads/contact', async (req: Request, res: Response) => {
  const parsed = contactFormSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: parsed.error.issues[0]?.message || 'Validation failed.' });
    return;
  }

  const turnstileOk = await verifyTurnstileToken(req.body?.turnstileToken, req.ip);
  if (!turnstileOk) {
    res.status(400).json({ message: 'Bot verification failed. Please retry.' });
    return;
  }

  const c = parsed.data;
  const referenceId = `ENQ-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;

  const lead = await LeadModel.create({
    referenceId,
    type: 'contact',
    source: 'website_contact_form',
    status: 'New',
    priority: 'Medium',
    fullName: c.fullName,
    email: c.email.toLowerCase(),
    organizationName: c.organization,
    topic: c.topic,
    message: c.message,
  });

  await AnalyticsEventModel.create({
    eventType: 'contact_submit',
    path: '/contact',
  });

  await sendTemplatedEmail({
    to: c.email,
    templateKey: 'contact_acknowledgement',
    variables: {
      name: c.fullName,
      topic: c.topic,
      referenceId,
    },
  });

  res.status(201).json({
    accepted: true,
    referenceId,
    id: String(lead._id),
    message: 'Your message has been received by AVERIQO TECHNOLOGIES.',
  });
});

router.post('/support/tickets', async (req: Request, res: Response) => {
  const parsed = supportFormSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ message: parsed.error.issues[0]?.message || 'Validation failed.' });
    return;
  }

  const s = parsed.data;
  const referenceId = `SUP-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;

  const lead = await LeadModel.create({
    referenceId,
    type: 'support',
    source: 'support_portal',
    status: 'New',
    priority: s.severity.toLowerCase().includes('critical') ? 'Urgent' : 'High',
    fullName: s.fullName,
    email: s.email.toLowerCase(),
    organizationName: s.organization,
    productInterest: s.product,
    severity: s.severity,
    subject: s.subject,
    message: s.details,
  });

  res.status(201).json({
    accepted: true,
    referenceId,
    id: String(lead._id),
    message: 'Support ticket created.',
  });
});

router.post(
  '/careers/applications',
  (req, res, next) => {
    const contentType = req.headers['content-type'] || '';
    if (contentType.includes('multipart/form-data')) {
      resumeUpload.single('resume')(req, res, (err) => {
        if (err) {
          res.status(400).json({ message: err.message });
          return;
        }
        next();
      });
    } else {
      next();
    }
  },
  async (req: Request, res: Response) => {
    const body = {
      ...req.body,
      privacyConsent:
        req.body?.privacyConsent === true || req.body?.privacyConsent === 'true',
    };

    const parsed = jobApplicationSchema.safeParse(body);
    if (!parsed.success) {
      res.status(400).json({ message: parsed.error.issues[0]?.message || 'Validation failed.' });
      return;
    }

    const data = parsed.data;
    const job = await JobPostingModel.findOne({ slug: data.roleSlug }).lean();
    let resumeFile = {
      filename: '',
      originalName: '',
      mimeType: '',
      size: 0,
      storagePath: '',
    };

    if (req.file) {
      const saved = await saveUploadedFile({
        buffer: req.file.buffer,
        originalName: req.file.originalname,
        mimeType: req.file.mimetype,
        isPrivate: true,
      });
      resumeFile = {
        filename: saved.filename,
        originalName: sanitizeText(req.file.originalname, 180),
        mimeType: req.file.mimetype,
        size: req.file.size,
        storagePath: saved.storageKey,
      };
    }

    const referenceId = `APP-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
    const application = await JobApplicationModel.create({
      referenceId,
      jobSlug: data.roleSlug,
      jobTitle: job?.title || data.roleSlug,
      fullName: data.fullName,
      email: data.email.toLowerCase(),
      phone: data.phone,
      location: data.location,
      portfolioUrl: data.portfolioUrl,
      linkedinUrl: data.linkedinUrl,
      experienceYears: data.experienceYears,
      coverNote: data.coverNote,
      resumeFile,
      status: 'Applied',
    });

    await AnalyticsEventModel.create({
      eventType: 'job_apply',
      path: '/careers',
    });

    await sendTemplatedEmail({
      to: data.email,
      templateKey: 'application_received',
      variables: {
        name: data.fullName,
        role: job?.title || data.roleSlug,
        referenceId,
      },
    });

    res.status(201).json({
      accepted: true,
      referenceId,
      id: String(application._id),
      message: 'Your application has been submitted.',
    });
  }
);

export default router;
