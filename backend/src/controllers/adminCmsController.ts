import type { Response } from 'express';
import { HomepageConfigModel, NavigationMenuModel, PageModel } from '../models/Cms';
import {
  BlogPostModel,
  CaseStudyModel,
  FaqModel,
  ProductUpdateModel,
  StatisticModel,
  TaxonomyModel,
  TeamMemberModel,
  TestimonialModel,
} from '../models/Content';
import {
  PricingPlanModel,
  ProductFeatureModel,
  SolutionModel,
} from '../models/Product';
import { cmsService } from '../services/cmsService';
import { productService } from '../services/productService';
import { logAudit } from '../middleware/auth';
import type { AuthedRequest } from '../types';

export const adminCmsController = {
  async listPages(_req: AuthedRequest, res: Response) {
    res.json({ items: await cmsService.listPagesAdmin() });
  },
  async createPage(req: AuthedRequest, res: Response) {
    const page = await cmsService.createPageAdmin(req.body || {});
    await logAudit({ req, action: 'CREATE_PAGE', module: 'pages', targetId: String(page._id), details: { slug: page.slug } });
    res.status(201).json(page);
  },
  async updatePage(req: AuthedRequest, res: Response) {
    const id = String(req.params.id);
    const updated = await cmsService.updatePageAdmin(id, req.body || {}, req.admin!.email);
    await logAudit({ req, action: 'UPDATE_PAGE', module: 'pages', targetId: id });
    res.json(updated);
  },
  async duplicatePage(req: AuthedRequest, res: Response) {
    const copy = await cmsService.duplicatePageAdmin(String(req.params.id));
    await logAudit({ req, action: 'DUPLICATE_PAGE', module: 'pages', targetId: String(copy._id) });
    res.status(201).json(copy);
  },
  async deletePage(req: AuthedRequest, res: Response) {
    const id = String(req.params.id);
    await PageModel.findByIdAndDelete(id);
    await logAudit({ req, action: 'DELETE_PAGE', module: 'pages', targetId: id });
    res.json({ deleted: true });
  },

  async getHomepage(_req: AuthedRequest, res: Response) {
    res.json(await HomepageConfigModel.findOne({ key: 'default' }).lean());
  },
  async updateHomepage(req: AuthedRequest, res: Response) {
    const updated = await HomepageConfigModel.findOneAndUpdate(
      { key: 'default' },
      { $set: req.body },
      { returnDocument: 'after', upsert: true }
    );
    await logAudit({ req, action: 'UPDATE_HOMEPAGE', module: 'homepage', targetId: 'default' });
    res.json(updated);
  },

  async listProducts(_req: AuthedRequest, res: Response) {
    res.json({ items: await productService.listAllProductsAdmin() });
  },
  async createProduct(req: AuthedRequest, res: Response) {
    const product = await productService.createProductAdmin(req.body || {});
    await logAudit({ req, action: 'CREATE_PRODUCT', module: 'products', targetId: String(product._id), details: { slug: product.slug } });
    res.status(201).json(product);
  },
  async updateProduct(req: AuthedRequest, res: Response) {
    const id = String(req.params.id);
    const updated = await productService.updateProductAdmin(id, req.body || {});
    await logAudit({ req, action: 'UPDATE_PRODUCT', module: 'products', targetId: id });
    res.json(updated);
  },
  async archiveProduct(req: AuthedRequest, res: Response) {
    const id = String(req.params.id);
    await productService.archiveProductAdmin(id);
    await logAudit({ req, action: 'ARCHIVE_PRODUCT', module: 'products', targetId: id });
    res.json({ archived: true });
  },

  async listProductFeatures(_req: AuthedRequest, res: Response) {
    res.json({ items: await ProductFeatureModel.find().sort({ productSlug: 1, sortOrder: 1 }).lean() });
  },
  async createProductFeature(req: AuthedRequest, res: Response) {
    const item = await ProductFeatureModel.create(req.body);
    await logAudit({ req, action: 'CREATE_FEATURE', module: 'product_features', targetId: String(item._id) });
    res.status(201).json(item);
  },
  async updateProductFeature(req: AuthedRequest, res: Response) {
    res.json(await ProductFeatureModel.findByIdAndUpdate(String(req.params.id), { $set: req.body }, { returnDocument: 'after' }));
  },
  async deleteProductFeature(req: AuthedRequest, res: Response) {
    await ProductFeatureModel.findByIdAndDelete(String(req.params.id));
    res.json({ deleted: true });
  },

  async listPricing(_req: AuthedRequest, res: Response) {
    res.json({ items: await PricingPlanModel.find().sort({ productSlug: 1, sortOrder: 1 }).lean() });
  },
  async createPricing(req: AuthedRequest, res: Response) {
    const item = await PricingPlanModel.create(req.body);
    await logAudit({ req, action: 'CREATE_PRICING', module: 'pricing', targetId: String(item._id) });
    res.status(201).json(item);
  },
  async updatePricing(req: AuthedRequest, res: Response) {
    res.json(await PricingPlanModel.findByIdAndUpdate(String(req.params.id), { $set: req.body }, { returnDocument: 'after' }));
  },
  async deletePricing(req: AuthedRequest, res: Response) {
    await PricingPlanModel.findByIdAndDelete(String(req.params.id));
    res.json({ deleted: true });
  },

  async listSolutions(_req: AuthedRequest, res: Response) {
    res.json({ items: await SolutionModel.find().sort({ sortOrder: 1 }).lean() });
  },
  async createSolution(req: AuthedRequest, res: Response) {
    const item = await SolutionModel.create(req.body);
    await logAudit({ req, action: 'CREATE_SOLUTION', module: 'solutions', targetId: String(item._id) });
    res.status(201).json(item);
  },
  async updateSolution(req: AuthedRequest, res: Response) {
    res.json(await SolutionModel.findByIdAndUpdate(String(req.params.id), { $set: req.body }, { returnDocument: 'after' }));
  },
  async deleteSolution(req: AuthedRequest, res: Response) {
    await SolutionModel.findByIdAndDelete(String(req.params.id));
    res.json({ deleted: true });
  },

  async listBlogs(_req: AuthedRequest, res: Response) {
    res.json({ items: await BlogPostModel.find().sort({ createdAt: -1 }).lean() });
  },
  async createBlog(req: AuthedRequest, res: Response) {
    const post = await cmsService.createBlogAdmin(req.body || {});
    await logAudit({ req, action: 'CREATE_BLOG', module: 'blog', targetId: String(post._id) });
    res.status(201).json(post);
  },
  async updateBlog(req: AuthedRequest, res: Response) {
    const id = String(req.params.id);
    const updated = await cmsService.updateBlogAdmin(id, req.body || {});
    await logAudit({ req, action: 'UPDATE_BLOG', module: 'blog', targetId: id });
    res.json(updated);
  },
  async archiveBlog(req: AuthedRequest, res: Response) {
    const id = String(req.params.id);
    await BlogPostModel.findByIdAndUpdate(id, { $set: { status: 'archived' } });
    await logAudit({ req, action: 'ARCHIVE_BLOG', module: 'blog', targetId: id });
    res.json({ archived: true });
  },

  async listTaxonomy(_req: AuthedRequest, res: Response) {
    res.json({ items: await TaxonomyModel.find().sort({ kind: 1, name: 1 }).lean() });
  },
  async createTaxonomy(req: AuthedRequest, res: Response) {
    res.status(201).json(await cmsService.createTaxonomyAdmin(req.body || {}));
  },
  async deleteTaxonomy(req: AuthedRequest, res: Response) {
    await TaxonomyModel.findByIdAndDelete(String(req.params.id));
    res.json({ deleted: true });
  },

  async listCaseStudies(_req: AuthedRequest, res: Response) {
    res.json({ items: await CaseStudyModel.find().sort({ createdAt: -1 }).lean() });
  },
  async createCaseStudy(req: AuthedRequest, res: Response) {
    res.status(201).json(await CaseStudyModel.create(req.body));
  },
  async updateCaseStudy(req: AuthedRequest, res: Response) {
    res.json(await CaseStudyModel.findByIdAndUpdate(String(req.params.id), { $set: req.body }, { returnDocument: 'after' }));
  },
  async deleteCaseStudy(req: AuthedRequest, res: Response) {
    await CaseStudyModel.findByIdAndDelete(String(req.params.id));
    res.json({ deleted: true });
  },

  async listTestimonials(_req: AuthedRequest, res: Response) {
    res.json({ items: await TestimonialModel.find().sort({ createdAt: -1 }).lean() });
  },
  async createTestimonial(req: AuthedRequest, res: Response) {
    res.status(201).json(await TestimonialModel.create(req.body));
  },
  async updateTestimonial(req: AuthedRequest, res: Response) {
    res.json(await TestimonialModel.findByIdAndUpdate(String(req.params.id), { $set: req.body }, { returnDocument: 'after' }));
  },
  async deleteTestimonial(req: AuthedRequest, res: Response) {
    await TestimonialModel.findByIdAndDelete(String(req.params.id));
    res.json({ deleted: true });
  },

  async listFaqs(_req: AuthedRequest, res: Response) {
    res.json({ items: await FaqModel.find().sort({ sortOrder: 1 }).lean() });
  },
  async createFaq(req: AuthedRequest, res: Response) {
    res.status(201).json(await FaqModel.create(req.body));
  },
  async updateFaq(req: AuthedRequest, res: Response) {
    res.json(await FaqModel.findByIdAndUpdate(String(req.params.id), { $set: req.body }, { returnDocument: 'after' }));
  },
  async deleteFaq(req: AuthedRequest, res: Response) {
    await FaqModel.findByIdAndDelete(String(req.params.id));
    res.json({ deleted: true });
  },

  async listUpdates(_req: AuthedRequest, res: Response) {
    res.json({ items: await ProductUpdateModel.find().sort({ createdAt: -1 }).lean() });
  },
  async createUpdate(req: AuthedRequest, res: Response) {
    res.status(201).json(await ProductUpdateModel.create(req.body));
  },
  async updateUpdate(req: AuthedRequest, res: Response) {
    res.json(await ProductUpdateModel.findByIdAndUpdate(String(req.params.id), { $set: req.body }, { returnDocument: 'after' }));
  },
  async deleteUpdate(req: AuthedRequest, res: Response) {
    await ProductUpdateModel.findByIdAndDelete(String(req.params.id));
    res.json({ deleted: true });
  },

  async listStatistics(_req: AuthedRequest, res: Response) {
    res.json({ items: await StatisticModel.find().sort({ sortOrder: 1 }).lean() });
  },
  async createStatistic(req: AuthedRequest, res: Response) {
    res.status(201).json(await StatisticModel.create(req.body));
  },
  async deleteStatistic(req: AuthedRequest, res: Response) {
    await StatisticModel.findByIdAndDelete(String(req.params.id));
    res.json({ deleted: true });
  },

  async listTeam(_req: AuthedRequest, res: Response) {
    res.json({ items: await TeamMemberModel.find().sort({ sortOrder: 1 }).lean() });
  },
  async createTeamMember(req: AuthedRequest, res: Response) {
    res.status(201).json(await TeamMemberModel.create(req.body));
  },
  async updateTeamMember(req: AuthedRequest, res: Response) {
    res.json(await TeamMemberModel.findByIdAndUpdate(String(req.params.id), { $set: req.body }, { returnDocument: 'after' }));
  },
  async deleteTeamMember(req: AuthedRequest, res: Response) {
    await TeamMemberModel.findByIdAndDelete(String(req.params.id));
    res.json({ deleted: true });
  },

  async listNavigation(_req: AuthedRequest, res: Response) {
    res.json({ items: await NavigationMenuModel.find().lean() });
  },
  async updateNavigation(req: AuthedRequest, res: Response) {
    const location = String(req.params.location);
    const updated = await NavigationMenuModel.findOneAndUpdate(
      { location },
      { $set: { items: Array.isArray(req.body?.items) ? req.body.items : [] } },
      { returnDocument: 'after', upsert: true }
    );
    await logAudit({ req, action: 'UPDATE_NAVIGATION', module: 'navigation', targetId: location });
    res.json(updated);
  },

  async listMedia(_req: AuthedRequest, res: Response) {
    const { MediaModel } = await import('../models/Cms');
    res.json({ items: await MediaModel.find({ isPrivate: false }).sort({ createdAt: -1 }).lean() });
  },
  async uploadMedia(req: AuthedRequest, res: Response) {
    if (!req.file) {
      res.status(400).json({ message: 'No file provided.' });
      return;
    }
    const doc = await cmsService.uploadMediaAdmin({
      buffer: req.file.buffer,
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      size: req.file.size,
      folder: req.body?.folder,
      altText: req.body?.altText,
      uploadedBy: req.admin!.email,
    });
    await logAudit({ req, action: 'UPLOAD_MEDIA', module: 'media', targetId: String(doc._id) });
    res.status(201).json(doc);
  },
  async deleteMedia(req: AuthedRequest, res: Response) {
    const id = String(req.params.id);
    await cmsService.deleteMediaAdmin(id);
    await logAudit({ req, action: 'DELETE_MEDIA', module: 'media', targetId: id });
    res.json({ deleted: true });
  },
};
