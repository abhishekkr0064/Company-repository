import type { Request, Response } from 'express';
import { JobPostingModel } from '../models/Crm';
import { SeoMetaModel } from '../models/System';
import { analyticsService } from '../services/analyticsService';
import { cmsService } from '../services/cmsService';
import { crmService } from '../services/crmService';
import { productService } from '../services/productService';
import { readStoredFile } from '../utils/storage';
import {
  analyticsEventSchema,
  contactFormSchema,
  demoFormSchema,
  jobApplicationSchema,
  supportFormSchema,
} from '../validations/forms';

export const publicController = {
  health(_req: Request, res: Response) {
    res.json({ status: 'ok', service: 'averiqo-api', timestamp: new Date().toISOString() });
  },

  async getSiteConfig(_req: Request, res: Response) {
    res.json(await cmsService.getSiteConfig());
  },

  async listProducts(_req: Request, res: Response) {
    res.json(await productService.listPublishedProducts());
  },

  async getProductBySlug(req: Request, res: Response) {
    res.json(await productService.getPublishedProductBySlug(String(req.params.slug)));
  },

  async listSolutions(_req: Request, res: Response) {
    res.json(await productService.listPublishedSolutions());
  },

  async getSolutionBySlug(req: Request, res: Response) {
    res.json(await productService.getPublishedSolutionBySlug(String(req.params.slug)));
  },

  async listPages(_req: Request, res: Response) {
    res.json(await cmsService.listPublishedPages());
  },

  async getPageBySlug(req: Request, res: Response) {
    res.json(await cmsService.getPublishedPageBySlug(String(req.params.slug)));
  },

  async listBlogs(_req: Request, res: Response) {
    res.json(await cmsService.listPublishedBlogs());
  },

  async getBlogBySlug(req: Request, res: Response) {
    res.json(await cmsService.getPublishedBlogBySlug(String(req.params.slug)));
  },

  async listCaseStudies(_req: Request, res: Response) {
    res.json(await cmsService.listPublishedCaseStudies());
  },

  async getCaseStudyBySlug(req: Request, res: Response) {
    res.json(await cmsService.getPublishedCaseStudyBySlug(String(req.params.slug)));
  },

  async listTestimonials(_req: Request, res: Response) {
    res.json(await cmsService.listPublishedTestimonials());
  },

  async listFaqs(_req: Request, res: Response) {
    res.json(await cmsService.listPublishedFaqs());
  },

  async listProductUpdates(_req: Request, res: Response) {
    res.json(await cmsService.listPublishedProductUpdates());
  },

  async listStatistics(_req: Request, res: Response) {
    res.json(await cmsService.listVerifiedStatistics());
  },

  async listCareers(_req: Request, res: Response) {
    res.json(await JobPostingModel.find({ isOpen: true }).sort({ createdAt: -1 }).lean());
  },

  async getCareerBySlug(req: Request, res: Response) {
    const job = await JobPostingModel.findOne({
      slug: String(req.params.slug).toLowerCase(),
      isOpen: true,
    }).lean();
    if (!job) {
      res.status(404).json({ message: 'Position not found.' });
      return;
    }
    res.json(job);
  },

  async listTeam(_req: Request, res: Response) {
    res.json(await cmsService.listPublishedTeam());
  },

  async getSeo(req: Request, res: Response) {
    const pathParam = typeof req.query.path === 'string' ? req.query.path.trim() : '';
    if (pathParam) {
      res.json((await SeoMetaModel.findOne({ path: pathParam }).lean()) || null);
      return;
    }
    res.json(await SeoMetaModel.find().lean());
  },

  async getPublicMedia(req: Request, res: Response) {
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
  },

  async trackAnalyticsEvent(req: Request, res: Response) {
    const parsed = analyticsEventSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ ok: false });
      return;
    }
    await analyticsService.recordEvent(parsed.data, req.ip, req.headers['user-agent']);
    res.status(201).json({ ok: true });
  },

  async submitDemo(req: Request, res: Response) {
    const parsed = demoFormSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: parsed.error.issues[0]?.message || 'Validation failed.' });
      return;
    }
    const result = await crmService.submitDemoRequest(
      { ...parsed.data, turnstileToken: req.body?.turnstileToken },
      req.ip
    );
    res.status(201).json(result);
  },

  async submitContact(req: Request, res: Response) {
    const parsed = contactFormSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: parsed.error.issues[0]?.message || 'Validation failed.' });
      return;
    }
    const result = await crmService.submitContactEnquiry(
      { ...parsed.data, turnstileToken: req.body?.turnstileToken },
      req.ip
    );
    res.status(201).json(result);
  },

  async submitSupportTicket(req: Request, res: Response) {
    const parsed = supportFormSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: parsed.error.issues[0]?.message || 'Validation failed.' });
      return;
    }
    res.status(201).json(await crmService.submitSupportTicket(parsed.data));
  },

  async submitJobApplication(req: Request, res: Response) {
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
    const result = await crmService.submitJobApplication(parsed.data, req.file);
    res.status(201).json(result);
  },
};
