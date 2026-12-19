import type { Request, Response } from 'express';
import { AppError } from '../middleware/errorHandler';
import { logAudit, type AuthedRequest } from '../middleware/auth';
import { enterpriseService } from '../services/enterpriseService';
import {
  animationSettingsSchema,
  customerSchema,
  heroSlideSchema,
  industrySchema,
  newsletterSchema,
  partnerSchema,
  productMediaSchema,
  publicPartnerEnquirySchema,
  publicReviewSchema,
  reorderSchema,
  serviceSchema,
  statisticSchema,
} from '../validations/enterprise';

function parseOrThrow<T>(schema: { safeParse: (d: unknown) => any }, payload: unknown): T {
  const result = schema.safeParse(payload);
  if (!result.success) {
    const firstMsg = result.error?.issues?.[0]?.message || 'Validation failed.';
    throw new AppError(firstMsg, 400);
  }
  return result.data as T;
}

export const enterpriseController = {
  // -------- Public Endpoints --------
  async listPublicHeroSlides(_req: Request, res: Response) {
    res.json(await enterpriseService.listPublicHeroSlides());
  },

  async listPublicCustomers(req: Request, res: Response) {
    res.json(await enterpriseService.listPublicCustomers(req.query as Record<string, unknown>));
  },

  async listPublicServices(_req: Request, res: Response) {
    res.json(await enterpriseService.listPublicServices());
  },

  async getPublicServiceBySlug(req: Request, res: Response) {
    res.json(await enterpriseService.getPublicServiceBySlug(String(req.params.slug)));
  },

  async listPublicIndustries(_req: Request, res: Response) {
    res.json(await enterpriseService.listPublicIndustries());
  },

  async getPublicIndustryBySlug(req: Request, res: Response) {
    res.json(await enterpriseService.getPublicIndustryBySlug(String(req.params.slug)));
  },

  async listPublicReviews(req: Request, res: Response) {
    res.json(await enterpriseService.listPublicReviews(req.query as Record<string, unknown>));
  },

  async submitPublicReview(req: Request, res: Response) {
    const parsed = parseOrThrow<Record<string, unknown>>(publicReviewSchema, req.body);
    const result = await enterpriseService.submitPublicReview(parsed);
    res.status(201).json(result);
  },

  async listPublicPartners(_req: Request, res: Response) {
    res.json(await enterpriseService.listPublicPartners());
  },

  async submitPartnershipEnquiry(req: Request, res: Response) {
    const parsed = parseOrThrow<Record<string, unknown>>(publicPartnerEnquirySchema, req.body);
    const result = await enterpriseService.submitPartnershipEnquiry(parsed);
    res.status(201).json(result);
  },

  async listPublicWhyChoose(_req: Request, res: Response) {
    res.json(await enterpriseService.listPublicWhyChoose());
  },

  async listPublicImplementationSteps(_req: Request, res: Response) {
    res.json(await enterpriseService.listPublicImplementationSteps());
  },

  async listPublicProductMedia(req: Request, res: Response) {
    res.json(await enterpriseService.listPublicProductMedia(String(req.params.slug)));
  },

  async getPublicAnimationSettings(_req: Request, res: Response) {
    res.json(await enterpriseService.getAnimationSettings());
  },

  async subscribeNewsletter(req: Request, res: Response) {
    const parsed = parseOrThrow<Record<string, unknown>>(newsletterSchema, req.body);
    const result = await enterpriseService.subscribeNewsletter(parsed);
    res.status(201).json(result);
  },

  async listPublicRedirects(_req: Request, res: Response) {
    res.json(await enterpriseService.listPublicRedirects());
  },

  // -------- Admin Hero Slides --------
  async listAdminHeroSlides(req: AuthedRequest, res: Response) {
    res.json(await enterpriseService.listAdminHeroSlides(req.query as Record<string, unknown>));
  },

  async createHeroSlide(req: AuthedRequest, res: Response) {
    const parsed = parseOrThrow<Record<string, unknown>>(heroSlideSchema, req.body);
    const created = await enterpriseService.createHeroSlide(parsed, req.admin?.email || 'admin');
    await logAudit({ req, action: 'create', module: 'sliders', targetId: String(created._id) });
    res.status(201).json(created);
  },

  async updateHeroSlide(req: AuthedRequest, res: Response) {
    const parsed = parseOrThrow<Record<string, unknown>>(heroSlideSchema.partial(), req.body);
    const updated = await enterpriseService.updateHeroSlide(
      String(req.params.id),
      parsed,
      req.admin?.email || 'admin'
    );
    await logAudit({ req, action: 'update', module: 'sliders', targetId: String(req.params.id) });
    res.json(updated);
  },

  async duplicateHeroSlide(req: AuthedRequest, res: Response) {
    const copy = await enterpriseService.duplicateHeroSlide(
      String(req.params.id),
      req.admin?.email || 'admin'
    );
    await logAudit({ req, action: 'duplicate', module: 'sliders', targetId: String(copy._id) });
    res.status(201).json(copy);
  },

  async deleteHeroSlide(req: AuthedRequest, res: Response) {
    const out = await enterpriseService.deleteHeroSlide(String(req.params.id));
    await logAudit({ req, action: 'delete', module: 'sliders', targetId: String(req.params.id) });
    res.json(out);
  },

  async reorderHeroSlides(req: AuthedRequest, res: Response) {
    const { orderedIds } = parseOrThrow<{ orderedIds: string[] }>(reorderSchema, req.body);
    const out = await enterpriseService.reorderHeroSlides(orderedIds);
    await logAudit({ req, action: 'reorder', module: 'sliders' });
    res.json(out);
  },

  // -------- Admin Customers --------
  async listAdminCustomers(req: AuthedRequest, res: Response) {
    res.json(await enterpriseService.listAdminCustomers(req.query as Record<string, unknown>));
  },

  async createCustomer(req: AuthedRequest, res: Response) {
    const parsed = parseOrThrow<Record<string, unknown>>(customerSchema, req.body);
    const created = await enterpriseService.createCustomer(parsed);
    await logAudit({ req, action: 'create', module: 'customers', targetId: String(created._id) });
    res.status(201).json(created);
  },

  async updateCustomer(req: AuthedRequest, res: Response) {
    const parsed = parseOrThrow<Record<string, unknown>>(customerSchema.partial(), req.body);
    const updated = await enterpriseService.updateCustomer(String(req.params.id), parsed);
    await logAudit({ req, action: 'update', module: 'customers', targetId: String(req.params.id) });
    res.json(updated);
  },

  async deleteCustomer(req: AuthedRequest, res: Response) {
    const out = await enterpriseService.deleteCustomer(String(req.params.id));
    await logAudit({ req, action: 'delete', module: 'customers', targetId: String(req.params.id) });
    res.json(out);
  },

  async reorderCustomers(req: AuthedRequest, res: Response) {
    const { orderedIds } = parseOrThrow<{ orderedIds: string[] }>(reorderSchema, req.body);
    const out = await enterpriseService.reorderCustomers(orderedIds);
    await logAudit({ req, action: 'reorder', module: 'customers' });
    res.json(out);
  },

  // -------- Admin Services --------
  async listAdminServices(req: AuthedRequest, res: Response) {
    res.json(await enterpriseService.listAdminServices(req.query as Record<string, unknown>));
  },

  async createService(req: AuthedRequest, res: Response) {
    const parsed = parseOrThrow<Record<string, unknown>>(serviceSchema, req.body);
    const created = await enterpriseService.createService(parsed);
    await logAudit({ req, action: 'create', module: 'services', targetId: String(created._id) });
    res.status(201).json(created);
  },

  async updateService(req: AuthedRequest, res: Response) {
    const parsed = parseOrThrow<Record<string, unknown>>(serviceSchema.partial(), req.body);
    const updated = await enterpriseService.updateService(String(req.params.id), parsed);
    await logAudit({ req, action: 'update', module: 'services', targetId: String(req.params.id) });
    res.json(updated);
  },

  async deleteService(req: AuthedRequest, res: Response) {
    const out = await enterpriseService.deleteService(String(req.params.id));
    await logAudit({ req, action: 'delete', module: 'services', targetId: String(req.params.id) });
    res.json(out);
  },

  async reorderServices(req: AuthedRequest, res: Response) {
    const { orderedIds } = parseOrThrow<{ orderedIds: string[] }>(reorderSchema, req.body);
    const out = await enterpriseService.reorderServices(orderedIds);
    await logAudit({ req, action: 'reorder', module: 'services' });
    res.json(out);
  },

  // -------- Admin Industries --------
  async listAdminIndustries(req: AuthedRequest, res: Response) {
    res.json(await enterpriseService.listAdminIndustries(req.query as Record<string, unknown>));
  },

  async createIndustry(req: AuthedRequest, res: Response) {
    const parsed = parseOrThrow<Record<string, unknown>>(industrySchema, req.body);
    const created = await enterpriseService.createIndustry(parsed);
    await logAudit({ req, action: 'create', module: 'industries', targetId: String(created._id) });
    res.status(201).json(created);
  },

  async updateIndustry(req: AuthedRequest, res: Response) {
    const parsed = parseOrThrow<Record<string, unknown>>(industrySchema.partial(), req.body);
    const updated = await enterpriseService.updateIndustry(String(req.params.id), parsed);
    await logAudit({ req, action: 'update', module: 'industries', targetId: String(req.params.id) });
    res.json(updated);
  },

  async deleteIndustry(req: AuthedRequest, res: Response) {
    const out = await enterpriseService.deleteIndustry(String(req.params.id));
    await logAudit({ req, action: 'delete', module: 'industries', targetId: String(req.params.id) });
    res.json(out);
  },

  async reorderIndustries(req: AuthedRequest, res: Response) {
    const { orderedIds } = parseOrThrow<{ orderedIds: string[] }>(reorderSchema, req.body);
    const out = await enterpriseService.reorderIndustries(orderedIds);
    await logAudit({ req, action: 'reorder', module: 'industries' });
    res.json(out);
  },

  // -------- Admin Reviews --------
  async listAdminReviews(req: AuthedRequest, res: Response) {
    res.json(await enterpriseService.listAdminReviews(req.query as Record<string, unknown>));
  },

  async createAdminReview(req: AuthedRequest, res: Response) {
    const created = await enterpriseService.createAdminReview(
      req.body as Record<string, unknown>,
      req.admin?.email || 'admin'
    );
    await logAudit({ req, action: 'create', module: 'reviews', targetId: String(created._id) });
    res.status(201).json(created);
  },

  async updateAdminReview(req: AuthedRequest, res: Response) {
    const updated = await enterpriseService.updateAdminReview(
      String(req.params.id),
      req.body as Record<string, unknown>,
      req.admin?.email || 'admin'
    );
    await logAudit({ req, action: 'update', module: 'reviews', targetId: String(req.params.id) });
    res.json(updated);
  },

  async approveReview(req: AuthedRequest, res: Response) {
    const updated = await enterpriseService.moderateReview(
      String(req.params.id),
      'Approved',
      req.admin?.email || 'admin'
    );
    await logAudit({ req, action: 'approve', module: 'reviews', targetId: String(req.params.id) });
    res.json(updated);
  },

  async rejectReview(req: AuthedRequest, res: Response) {
    const updated = await enterpriseService.moderateReview(
      String(req.params.id),
      'Rejected',
      req.admin?.email || 'admin'
    );
    await logAudit({ req, action: 'reject', module: 'reviews', targetId: String(req.params.id) });
    res.json(updated);
  },

  async deleteAdminReview(req: AuthedRequest, res: Response) {
    const out = await enterpriseService.deleteAdminReview(String(req.params.id));
    await logAudit({ req, action: 'delete', module: 'reviews', targetId: String(req.params.id) });
    res.json(out);
  },

  // -------- Admin Partner Categories --------
  async listAdminPartnerCategories(_req: AuthedRequest, res: Response) {
    res.json(await enterpriseService.listAdminPartnerCategories());
  },

  async createPartnerCategory(req: AuthedRequest, res: Response) {
    const created = await enterpriseService.createPartnerCategory(req.body as Record<string, unknown>);
    await logAudit({ req, action: 'create', module: 'partners', targetId: String(created._id) });
    res.status(201).json(created);
  },

  async updatePartnerCategory(req: AuthedRequest, res: Response) {
    const updated = await enterpriseService.updatePartnerCategory(
      String(req.params.id),
      req.body as Record<string, unknown>
    );
    await logAudit({ req, action: 'update', module: 'partners', targetId: String(req.params.id) });
    res.json(updated);
  },

  async deletePartnerCategory(req: AuthedRequest, res: Response) {
    const out = await enterpriseService.deletePartnerCategory(String(req.params.id));
    await logAudit({ req, action: 'delete', module: 'partners', targetId: String(req.params.id) });
    res.json(out);
  },

  // -------- Admin Partners --------
  async listAdminPartners(req: AuthedRequest, res: Response) {
    res.json(await enterpriseService.listAdminPartners(req.query as Record<string, unknown>));
  },

  async createPartner(req: AuthedRequest, res: Response) {
    const parsed = parseOrThrow<Record<string, unknown>>(partnerSchema, req.body);
    const created = await enterpriseService.createPartner(parsed);
    await logAudit({ req, action: 'create', module: 'partners', targetId: String(created._id) });
    res.status(201).json(created);
  },

  async updatePartner(req: AuthedRequest, res: Response) {
    const parsed = parseOrThrow<Record<string, unknown>>(partnerSchema.partial(), req.body);
    const updated = await enterpriseService.updatePartner(String(req.params.id), parsed);
    await logAudit({ req, action: 'update', module: 'partners', targetId: String(req.params.id) });
    res.json(updated);
  },

  async deletePartner(req: AuthedRequest, res: Response) {
    const out = await enterpriseService.deletePartner(String(req.params.id));
    await logAudit({ req, action: 'delete', module: 'partners', targetId: String(req.params.id) });
    res.json(out);
  },

  async reorderPartners(req: AuthedRequest, res: Response) {
    const { orderedIds } = parseOrThrow<{ orderedIds: string[] }>(reorderSchema, req.body);
    const out = await enterpriseService.reorderPartners(orderedIds);
    await logAudit({ req, action: 'reorder', module: 'partners' });
    res.json(out);
  },

  // -------- Admin Partnership Enquiries --------
  async listAdminPartnershipEnquiries(req: AuthedRequest, res: Response) {
    res.json(await enterpriseService.listAdminPartnershipEnquiries(req.query as Record<string, unknown>));
  },

  async updatePartnershipEnquiry(req: AuthedRequest, res: Response) {
    const updated = await enterpriseService.updatePartnershipEnquiry(
      String(req.params.id),
      req.body as Record<string, unknown>
    );
    await logAudit({ req, action: 'update', module: 'partners', targetId: String(req.params.id) });
    res.json(updated);
  },

  async deletePartnershipEnquiry(req: AuthedRequest, res: Response) {
    const out = await enterpriseService.deletePartnershipEnquiry(String(req.params.id));
    await logAudit({ req, action: 'delete', module: 'partners', targetId: String(req.params.id) });
    res.json(out);
  },

  // -------- Admin Why Choose Us --------
  async listAdminWhyChoose(_req: AuthedRequest, res: Response) {
    res.json(await enterpriseService.listAdminWhyChoose());
  },

  async createWhyChoose(req: AuthedRequest, res: Response) {
    const created = await enterpriseService.createWhyChoose(req.body as Record<string, unknown>);
    await logAudit({ req, action: 'create', module: 'homepage', targetId: String(created._id) });
    res.status(201).json(created);
  },

  async updateWhyChoose(req: AuthedRequest, res: Response) {
    const updated = await enterpriseService.updateWhyChoose(
      String(req.params.id),
      req.body as Record<string, unknown>
    );
    await logAudit({ req, action: 'update', module: 'homepage', targetId: String(req.params.id) });
    res.json(updated);
  },

  async deleteWhyChoose(req: AuthedRequest, res: Response) {
    const out = await enterpriseService.deleteWhyChoose(String(req.params.id));
    await logAudit({ req, action: 'delete', module: 'homepage', targetId: String(req.params.id) });
    res.json(out);
  },

  async reorderWhyChoose(req: AuthedRequest, res: Response) {
    const { orderedIds } = parseOrThrow<{ orderedIds: string[] }>(reorderSchema, req.body);
    const out = await enterpriseService.reorderWhyChoose(orderedIds);
    await logAudit({ req, action: 'reorder', module: 'homepage' });
    res.json(out);
  },

  // -------- Admin Implementation Process --------
  async listAdminImplementationSteps(_req: AuthedRequest, res: Response) {
    res.json(await enterpriseService.listAdminImplementationSteps());
  },

  async createImplementationStep(req: AuthedRequest, res: Response) {
    const created = await enterpriseService.createImplementationStep(req.body as Record<string, unknown>);
    await logAudit({ req, action: 'create', module: 'services', targetId: String(created._id) });
    res.status(201).json(created);
  },

  async updateImplementationStep(req: AuthedRequest, res: Response) {
    const updated = await enterpriseService.updateImplementationStep(
      String(req.params.id),
      req.body as Record<string, unknown>
    );
    await logAudit({ req, action: 'update', module: 'services', targetId: String(req.params.id) });
    res.json(updated);
  },

  async deleteImplementationStep(req: AuthedRequest, res: Response) {
    const out = await enterpriseService.deleteImplementationStep(String(req.params.id));
    await logAudit({ req, action: 'delete', module: 'services', targetId: String(req.params.id) });
    res.json(out);
  },

  async reorderImplementationSteps(req: AuthedRequest, res: Response) {
    const { orderedIds } = parseOrThrow<{ orderedIds: string[] }>(reorderSchema, req.body);
    const out = await enterpriseService.reorderImplementationSteps(orderedIds);
    await logAudit({ req, action: 'reorder', module: 'services' });
    res.json(out);
  },

  // -------- Admin Product Media --------
  async listAdminProductMedia(req: AuthedRequest, res: Response) {
    res.json(await enterpriseService.listAdminProductMedia(req.query as Record<string, unknown>));
  },

  async createProductMedia(req: AuthedRequest, res: Response) {
    const parsed = parseOrThrow<Record<string, unknown>>(productMediaSchema, req.body);
    const created = await enterpriseService.createProductMedia(parsed);
    await logAudit({ req, action: 'create', module: 'products', targetId: String(created._id) });
    res.status(201).json(created);
  },

  async updateProductMedia(req: AuthedRequest, res: Response) {
    const parsed = parseOrThrow<Record<string, unknown>>(productMediaSchema.partial(), req.body);
    const updated = await enterpriseService.updateProductMedia(String(req.params.id), parsed);
    await logAudit({ req, action: 'update', module: 'products', targetId: String(req.params.id) });
    res.json(updated);
  },

  async deleteProductMedia(req: AuthedRequest, res: Response) {
    const out = await enterpriseService.deleteProductMedia(String(req.params.id));
    await logAudit({ req, action: 'delete', module: 'products', targetId: String(req.params.id) });
    res.json(out);
  },

  async reorderProductMedia(req: AuthedRequest, res: Response) {
    const { orderedIds } = parseOrThrow<{ orderedIds: string[] }>(reorderSchema, req.body);
    const out = await enterpriseService.reorderProductMedia(orderedIds);
    await logAudit({ req, action: 'reorder', module: 'products' });
    res.json(out);
  },

  // -------- Admin Statistics Extensions --------
  async updateStatistic(req: AuthedRequest, res: Response) {
    const parsed = parseOrThrow<Record<string, unknown>>(statisticSchema.partial(), req.body);
    const updated = await enterpriseService.updateStatistic(String(req.params.id), parsed);
    await logAudit({ req, action: 'update', module: 'statistics', targetId: String(req.params.id) });
    res.json(updated);
  },

  async reorderStatistics(req: AuthedRequest, res: Response) {
    const { orderedIds } = parseOrThrow<{ orderedIds: string[] }>(reorderSchema, req.body);
    const out = await enterpriseService.reorderStatistics(orderedIds);
    await logAudit({ req, action: 'reorder', module: 'statistics' });
    res.json(out);
  },

  // -------- Homepage Publish & Restore --------
  async publishHomepage(req: AuthedRequest, res: Response) {
    const updated = await enterpriseService.publishHomepage(
      req.body as Record<string, unknown>,
      req.admin?.email || 'admin'
    );
    await logAudit({ req, action: 'publish', module: 'homepage' });
    res.json(updated);
  },

  async restoreHomepageRevision(req: AuthedRequest, res: Response) {
    const idx = Number(req.body?.revisionIndex);
    if (!Number.isInteger(idx) || idx < 0) {
      throw new AppError('Valid revisionIndex is required.', 400);
    }
    const updated = await enterpriseService.restoreHomepageRevision(idx, req.admin?.email || 'admin');
    await logAudit({ req, action: 'restore', module: 'homepage', details: { revisionIndex: idx } });
    res.json(updated);
  },

  // -------- Animation Settings --------
  async getAdminAnimationSettings(_req: AuthedRequest, res: Response) {
    res.json(await enterpriseService.getAnimationSettings());
  },

  async updateAnimationSettings(req: AuthedRequest, res: Response) {
    const parsed = parseOrThrow<Record<string, unknown>>(animationSettingsSchema, req.body);
    const updated = await enterpriseService.updateAnimationSettings(parsed);
    await logAudit({ req, action: 'update', module: 'animations' });
    res.json(updated);
  },

  // -------- Newsletter --------
  async listNewsletterSubscribers(_req: AuthedRequest, res: Response) {
    res.json(await enterpriseService.listNewsletterSubscribers());
  },

  async exportNewsletterCsv(_req: AuthedRequest, res: Response) {
    const csv = await enterpriseService.exportNewsletterCsv();
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="averiqo-newsletter.csv"');
    res.send(csv);
  },

  async deleteNewsletterSubscriber(req: AuthedRequest, res: Response) {
    const out = await enterpriseService.deleteNewsletterSubscriber(String(req.params.id));
    await logAudit({ req, action: 'delete', module: 'settings', targetId: String(req.params.id) });
    res.json(out);
  },

  // -------- Redirects --------
  async listAdminRedirects(_req: AuthedRequest, res: Response) {
    res.json(await enterpriseService.listAdminRedirects());
  },

  async createRedirect(req: AuthedRequest, res: Response) {
    const created = await enterpriseService.createRedirect(req.body as Record<string, unknown>);
    await logAudit({ req, action: 'create', module: 'settings', targetId: String(created._id) });
    res.status(201).json(created);
  },

  async updateRedirect(req: AuthedRequest, res: Response) {
    const updated = await enterpriseService.updateRedirect(
      String(req.params.id),
      req.body as Record<string, unknown>
    );
    await logAudit({ req, action: 'update', module: 'settings', targetId: String(req.params.id) });
    res.json(updated);
  },

  async deleteRedirect(req: AuthedRequest, res: Response) {
    const out = await enterpriseService.deleteRedirect(String(req.params.id));
    await logAudit({ req, action: 'delete', module: 'settings', targetId: String(req.params.id) });
    res.json(out);
  },
};
