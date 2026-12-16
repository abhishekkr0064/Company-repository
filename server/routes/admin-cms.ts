import { Router, type Response } from 'express';
import multer from 'multer';
import { HomepageConfigModel, MediaModel, NavigationMenuModel, PageModel } from '../models/Cms';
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
  ProductModel,
  SolutionModel,
} from '../models/Product';
import { sanitizeHtml, sanitizeText } from '../lib/security';
import { deleteStoredFile, saveUploadedFile } from '../lib/storage';
import {
  type AuthedRequest,
  logAudit,
  requireAdminAuth,
  requirePermission,
} from '../middleware/auth';

const router = Router();
router.use(requireAdminAuth);

const mediaUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

// ================= PAGES & PAGE BUILDER =================
router.get('/pages', requirePermission('pages', 'read'), async (_req, res: Response) => {
  const pages = await PageModel.find().sort({ updatedAt: -1 }).lean();
  res.json({ items: pages });
});

router.post('/pages', requirePermission('pages', 'write'), async (req: AuthedRequest, res: Response) => {
  const { title, slug, status, template, description, sections, seo } = req.body || {};
  if (!title || !slug) {
    res.status(400).json({ message: 'Title and slug are required.' });
    return;
  }
  const cleanSlug = String(slug).trim().toLowerCase().replace(/[^a-z0-9-]/g, '-');
  const page = await PageModel.create({
    title: sanitizeText(title, 200),
    slug: cleanSlug,
    status: status || 'draft',
    template: template || 'builder',
    description: sanitizeText(description, 500),
    sections: Array.isArray(sections) ? sections : [],
    seo: seo || {},
    publishedAt: status === 'published' ? new Date() : null,
  });
  await logAudit({ req, action: 'CREATE_PAGE', module: 'pages', targetId: String(page._id), details: { slug: cleanSlug } });
  res.status(201).json(page);
});

router.put('/pages/:id', requirePermission('pages', 'write'), async (req: AuthedRequest, res: Response) => {
  const id = String(req.params.id);
  const existing = await PageModel.findById(id);
  if (!existing) {
    res.status(404).json({ message: 'Page not found.' });
    return;
  }

  const revisions = Array.isArray(existing.revisions) ? [...existing.revisions] : [];
  revisions.unshift({
    savedAt: new Date(),
    savedBy: req.admin!.email,
    note: sanitizeText(req.body?.revisionNote || 'Updated in Page Builder', 160),
    sections: existing.sections,
  });

  const nextStatus = req.body?.status || existing.status;
  const updated = await PageModel.findByIdAndUpdate(
    id,
    {
      $set: {
        title: req.body?.title ? sanitizeText(req.body.title, 200) : existing.title,
        slug: req.body?.slug
          ? String(req.body.slug).trim().toLowerCase().replace(/[^a-z0-9-]/g, '-')
          : existing.slug,
        status: nextStatus,
        template: req.body?.template ?? existing.template,
        description: req.body?.description ?? existing.description,
        sections: Array.isArray(req.body?.sections) ? req.body.sections : existing.sections,
        seo: req.body?.seo ?? existing.seo,
        publishedAt: nextStatus === 'published' ? existing.publishedAt || new Date() : existing.publishedAt,
        revisions: revisions.slice(0, 15),
      },
    },
    { returnDocument: 'after' }
  );

  await logAudit({ req, action: 'UPDATE_PAGE', module: 'pages', targetId: id });
  res.json(updated);
});

router.post('/pages/:id/duplicate', requirePermission('pages', 'write'), async (req: AuthedRequest, res: Response) => {
  const id = String(req.params.id);
  const source = await PageModel.findById(id).lean();
  if (!source) {
    res.status(404).json({ message: 'Page not found.' });
    return;
  }
  const copySlug = `${source.slug}-copy-${Date.now().toString(36).slice(-4)}`;
  const copy = await PageModel.create({
    title: `${source.title} (Copy)`,
    slug: copySlug,
    status: 'draft',
    template: source.template,
    description: source.description,
    sections: source.sections,
    seo: source.seo,
  });
  await logAudit({ req, action: 'DUPLICATE_PAGE', module: 'pages', targetId: String(copy._id) });
  res.status(201).json(copy);
});

router.delete('/pages/:id', requirePermission('pages', 'write'), async (req: AuthedRequest, res: Response) => {
  const id = String(req.params.id);
  await PageModel.findByIdAndDelete(id);
  await logAudit({ req, action: 'DELETE_PAGE', module: 'pages', targetId: id });
  res.json({ deleted: true });
});

// ================= HOMEPAGE CONFIG =================
router.get('/homepage', requirePermission('pages', 'read'), async (_req, res: Response) => {
  const config = await HomepageConfigModel.findOne({ key: 'default' }).lean();
  res.json(config);
});

router.put('/homepage', requirePermission('pages', 'write'), async (req: AuthedRequest, res: Response) => {
  const updated = await HomepageConfigModel.findOneAndUpdate(
    { key: 'default' },
    { $set: req.body },
    { returnDocument: 'after', upsert: true }
  );
  await logAudit({ req, action: 'UPDATE_HOMEPAGE', module: 'homepage', targetId: 'default' });
  res.json(updated);
});

// ================= PRODUCTS, FEATURES, PRICING, SOLUTIONS =================
router.get('/products', requirePermission('products', 'read'), async (_req, res: Response) => {
  const items = await ProductModel.find().sort({ sortOrder: 1 }).lean();
  res.json({ items });
});

router.post('/products', requirePermission('products', 'write'), async (req: AuthedRequest, res: Response) => {
  const slug = String(req.body?.slug || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '-');
  if (!slug || !req.body?.name) {
    res.status(400).json({ message: 'Product name and slug are required.' });
    return;
  }
  const product = await ProductModel.create({
    ...req.body,
    id: req.body?.id || `prod-${slug}`,
    slug,
  });
  await logAudit({ req, action: 'CREATE_PRODUCT', module: 'products', targetId: String(product._id), details: { slug } });
  res.status(201).json(product);
});

router.put('/products/:id', requirePermission('products', 'write'), async (req: AuthedRequest, res: Response) => {
  const id = String(req.params.id);
  const updated = await ProductModel.findByIdAndUpdate(id, { $set: req.body }, { returnDocument: 'after' });
  await logAudit({ req, action: 'UPDATE_PRODUCT', module: 'products', targetId: id });
  res.json(updated);
});

router.delete('/products/:id', requirePermission('products', 'write'), async (req: AuthedRequest, res: Response) => {
  const id = String(req.params.id);
  await ProductModel.findByIdAndUpdate(id, { $set: { status: 'archived' } });
  await logAudit({ req, action: 'ARCHIVE_PRODUCT', module: 'products', targetId: id });
  res.json({ archived: true });
});

router.get('/product-features', requirePermission('products', 'read'), async (_req, res: Response) => {
  const items = await ProductFeatureModel.find().sort({ productSlug: 1, sortOrder: 1 }).lean();
  res.json({ items });
});

router.post('/product-features', requirePermission('products', 'write'), async (req: AuthedRequest, res: Response) => {
  const item = await ProductFeatureModel.create(req.body);
  await logAudit({ req, action: 'CREATE_FEATURE', module: 'product_features', targetId: String(item._id) });
  res.status(201).json(item);
});

router.put('/product-features/:id', requirePermission('products', 'write'), async (req: AuthedRequest, res: Response) => {
  const id = String(req.params.id);
  const item = await ProductFeatureModel.findByIdAndUpdate(id, { $set: req.body }, { returnDocument: 'after' });
  res.json(item);
});

router.delete('/product-features/:id', requirePermission('products', 'write'), async (req: AuthedRequest, res: Response) => {
  await ProductFeatureModel.findByIdAndDelete(String(req.params.id));
  res.json({ deleted: true });
});

router.get('/pricing', requirePermission('products', 'read'), async (_req, res: Response) => {
  const items = await PricingPlanModel.find().sort({ productSlug: 1, sortOrder: 1 }).lean();
  res.json({ items });
});

router.post('/pricing', requirePermission('products', 'write'), async (req: AuthedRequest, res: Response) => {
  const item = await PricingPlanModel.create(req.body);
  await logAudit({ req, action: 'CREATE_PRICING', module: 'pricing', targetId: String(item._id) });
  res.status(201).json(item);
});

router.put('/pricing/:id', requirePermission('products', 'write'), async (req: AuthedRequest, res: Response) => {
  const item = await PricingPlanModel.findByIdAndUpdate(String(req.params.id), { $set: req.body }, { returnDocument: 'after' });
  res.json(item);
});

router.delete('/pricing/:id', requirePermission('products', 'write'), async (req: AuthedRequest, res: Response) => {
  await PricingPlanModel.findByIdAndDelete(String(req.params.id));
  res.json({ deleted: true });
});

router.get('/solutions', requirePermission('solutions', 'read'), async (_req, res: Response) => {
  const items = await SolutionModel.find().sort({ sortOrder: 1 }).lean();
  res.json({ items });
});

router.post('/solutions', requirePermission('solutions', 'write'), async (req: AuthedRequest, res: Response) => {
  const item = await SolutionModel.create(req.body);
  await logAudit({ req, action: 'CREATE_SOLUTION', module: 'solutions', targetId: String(item._id) });
  res.status(201).json(item);
});

router.put('/solutions/:id', requirePermission('solutions', 'write'), async (req: AuthedRequest, res: Response) => {
  const item = await SolutionModel.findByIdAndUpdate(String(req.params.id), { $set: req.body }, { returnDocument: 'after' });
  res.json(item);
});

router.delete('/solutions/:id', requirePermission('solutions', 'write'), async (req: AuthedRequest, res: Response) => {
  await SolutionModel.findByIdAndDelete(String(req.params.id));
  res.json({ deleted: true });
});

// ================= BLOG & TAXONOMY =================
router.get('/blog', requirePermission('content', 'read'), async (_req, res: Response) => {
  const items = await BlogPostModel.find().sort({ createdAt: -1 }).lean();
  res.json({ items });
});

router.post('/blog', requirePermission('content', 'write'), async (req: AuthedRequest, res: Response) => {
  const body = req.body || {};
  const contentHtml = sanitizeHtml(body.contentHtml || '');
  const paragraphs = Array.isArray(body.content) && body.content.length > 0
    ? body.content
    : contentHtml
        .replace(/<[^>]+>/g, '\n')
        .split('\n')
        .map((s: string) => s.trim())
        .filter(Boolean);

  const post = await BlogPostModel.create({
    ...body,
    slug: String(body.slug || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '-'),
    contentHtml,
    content: paragraphs,
  });
  await logAudit({ req, action: 'CREATE_BLOG', module: 'blog', targetId: String(post._id) });
  res.status(201).json(post);
});

router.put('/blog/:id', requirePermission('content', 'write'), async (req: AuthedRequest, res: Response) => {
  const id = String(req.params.id);
  const existing = await BlogPostModel.findById(id);
  if (!existing) {
    res.status(404).json({ message: 'Blog post not found.' });
    return;
  }

  const body = req.body || {};
  const contentHtml = body.contentHtml !== undefined ? sanitizeHtml(body.contentHtml) : existing.contentHtml;
  const paragraphs =
    Array.isArray(body.content) && body.content.length > 0
      ? body.content
      : contentHtml
          .replace(/<[^>]+>/g, '\n')
          .split('\n')
          .map((s: string) => s.trim())
          .filter(Boolean);

  const revisions = [
    {
      title: existing.title,
      excerpt: existing.excerpt,
      contentHtml: existing.contentHtml,
      savedAt: new Date(),
    },
    ...(existing.revisions || []),
  ].slice(0, 10);

  const updated = await BlogPostModel.findByIdAndUpdate(
    id,
    { $set: { ...body, contentHtml, content: paragraphs, revisions } },
    { returnDocument: 'after' }
  );
  await logAudit({ req, action: 'UPDATE_BLOG', module: 'blog', targetId: id });
  res.json(updated);
});

router.delete('/blog/:id', requirePermission('content', 'write'), async (req: AuthedRequest, res: Response) => {
  const id = String(req.params.id);
  await BlogPostModel.findByIdAndUpdate(id, { $set: { status: 'archived' } });
  await logAudit({ req, action: 'ARCHIVE_BLOG', module: 'blog', targetId: id });
  res.json({ archived: true });
});

router.get('/taxonomy', requirePermission('content', 'read'), async (_req, res: Response) => {
  const items = await TaxonomyModel.find().sort({ kind: 1, name: 1 }).lean();
  res.json({ items });
});

router.post('/taxonomy', requirePermission('content', 'write'), async (req: AuthedRequest, res: Response) => {
  const item = await TaxonomyModel.create({
    kind: req.body.kind,
    name: sanitizeText(req.body.name, 100),
    slug: String(req.body.slug || req.body.name).trim().toLowerCase().replace(/[^a-z0-9-]/g, '-'),
    description: sanitizeText(req.body.description, 300),
  });
  res.status(201).json(item);
});

router.delete('/taxonomy/:id', requirePermission('content', 'write'), async (req: AuthedRequest, res: Response) => {
  await TaxonomyModel.findByIdAndDelete(String(req.params.id));
  res.json({ deleted: true });
});

// ================= CASE STUDIES, TESTIMONIALS, FAQS, UPDATES, TEAM =================
router.get('/case-studies', requirePermission('content', 'read'), async (_req, res: Response) => {
  res.json({ items: await CaseStudyModel.find().sort({ createdAt: -1 }).lean() });
});
router.post('/case-studies', requirePermission('content', 'write'), async (req: AuthedRequest, res: Response) => {
  const item = await CaseStudyModel.create(req.body);
  res.status(201).json(item);
});
router.put('/case-studies/:id', requirePermission('content', 'write'), async (req: AuthedRequest, res: Response) => {
  res.json(await CaseStudyModel.findByIdAndUpdate(String(req.params.id), { $set: req.body }, { returnDocument: 'after' }));
});
router.delete('/case-studies/:id', requirePermission('content', 'write'), async (req: AuthedRequest, res: Response) => {
  await CaseStudyModel.findByIdAndDelete(String(req.params.id));
  res.json({ deleted: true });
});

router.get('/testimonials', requirePermission('content', 'read'), async (_req, res: Response) => {
  res.json({ items: await TestimonialModel.find().sort({ createdAt: -1 }).lean() });
});
router.post('/testimonials', requirePermission('content', 'write'), async (req: AuthedRequest, res: Response) => {
  res.status(201).json(await TestimonialModel.create(req.body));
});
router.put('/testimonials/:id', requirePermission('content', 'write'), async (req: AuthedRequest, res: Response) => {
  res.json(await TestimonialModel.findByIdAndUpdate(String(req.params.id), { $set: req.body }, { returnDocument: 'after' }));
});
router.delete('/testimonials/:id', requirePermission('content', 'write'), async (req: AuthedRequest, res: Response) => {
  await TestimonialModel.findByIdAndDelete(String(req.params.id));
  res.json({ deleted: true });
});

router.get('/faqs', requirePermission('content', 'read'), async (_req, res: Response) => {
  res.json({ items: await FaqModel.find().sort({ sortOrder: 1 }).lean() });
});
router.post('/faqs', requirePermission('content', 'write'), async (req: AuthedRequest, res: Response) => {
  res.status(201).json(await FaqModel.create(req.body));
});
router.put('/faqs/:id', requirePermission('content', 'write'), async (req: AuthedRequest, res: Response) => {
  res.json(await FaqModel.findByIdAndUpdate(String(req.params.id), { $set: req.body }, { returnDocument: 'after' }));
});
router.delete('/faqs/:id', requirePermission('content', 'write'), async (req: AuthedRequest, res: Response) => {
  await FaqModel.findByIdAndDelete(String(req.params.id));
  res.json({ deleted: true });
});

router.get('/updates', requirePermission('content', 'read'), async (_req, res: Response) => {
  res.json({ items: await ProductUpdateModel.find().sort({ createdAt: -1 }).lean() });
});
router.post('/updates', requirePermission('content', 'write'), async (req: AuthedRequest, res: Response) => {
  res.status(201).json(await ProductUpdateModel.create(req.body));
});
router.put('/updates/:id', requirePermission('content', 'write'), async (req: AuthedRequest, res: Response) => {
  res.json(await ProductUpdateModel.findByIdAndUpdate(String(req.params.id), { $set: req.body }, { returnDocument: 'after' }));
});
router.delete('/updates/:id', requirePermission('content', 'write'), async (req: AuthedRequest, res: Response) => {
  await ProductUpdateModel.findByIdAndDelete(String(req.params.id));
  res.json({ deleted: true });
});

router.get('/statistics', requirePermission('content', 'read'), async (_req, res: Response) => {
  res.json({ items: await StatisticModel.find().sort({ sortOrder: 1 }).lean() });
});
router.post('/statistics', requirePermission('content', 'write'), async (req: AuthedRequest, res: Response) => {
  res.status(201).json(await StatisticModel.create(req.body));
});
router.delete('/statistics/:id', requirePermission('content', 'write'), async (req: AuthedRequest, res: Response) => {
  await StatisticModel.findByIdAndDelete(String(req.params.id));
  res.json({ deleted: true });
});

router.get('/team', requirePermission('content', 'read'), async (_req, res: Response) => {
  res.json({ items: await TeamMemberModel.find().sort({ sortOrder: 1 }).lean() });
});
router.post('/team', requirePermission('content', 'write'), async (req: AuthedRequest, res: Response) => {
  res.status(201).json(await TeamMemberModel.create(req.body));
});
router.put('/team/:id', requirePermission('content', 'write'), async (req: AuthedRequest, res: Response) => {
  res.json(await TeamMemberModel.findByIdAndUpdate(String(req.params.id), { $set: req.body }, { returnDocument: 'after' }));
});
router.delete('/team/:id', requirePermission('content', 'write'), async (req: AuthedRequest, res: Response) => {
  await TeamMemberModel.findByIdAndDelete(String(req.params.id));
  res.json({ deleted: true });
});

// ================= NAVIGATION =================
router.get('/navigation', requirePermission('pages', 'read'), async (_req, res: Response) => {
  res.json({ items: await NavigationMenuModel.find().lean() });
});

router.put('/navigation/:location', requirePermission('pages', 'write'), async (req: AuthedRequest, res: Response) => {
  const location = String(req.params.location);
  const updated = await NavigationMenuModel.findOneAndUpdate(
    { location },
    { $set: { items: Array.isArray(req.body?.items) ? req.body.items : [] } },
    { returnDocument: 'after', upsert: true }
  );
  await logAudit({ req, action: 'UPDATE_NAVIGATION', module: 'navigation', targetId: location });
  res.json(updated);
});

// ================= MEDIA LIBRARY =================
router.get('/media', requirePermission('media', 'read'), async (_req, res: Response) => {
  const items = await MediaModel.find({ isPrivate: false }).sort({ createdAt: -1 }).lean();
  res.json({ items });
});

router.post(
  '/media',
  requirePermission('media', 'write'),
  mediaUpload.single('file'),
  async (req: AuthedRequest, res: Response) => {
    if (!req.file) {
      res.status(400).json({ message: 'No file provided.' });
      return;
    }

    const allowed = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml', 'image/gif', 'application/pdf'];
    if (!allowed.includes(req.file.mimetype)) {
      res.status(400).json({ message: 'Unsupported file type.' });
      return;
    }

    const saved = await saveUploadedFile({
      buffer: req.file.buffer,
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      isPrivate: false,
    });

    const doc = await MediaModel.create({
      filename: saved.filename,
      originalName: sanitizeText(req.file.originalname, 200),
      mimeType: req.file.mimetype,
      size: req.file.size,
      url: saved.url,
      storageKey: saved.storageKey,
      driver: saved.driver,
      folder: sanitizeText(req.body?.folder || 'general', 60),
      altText: sanitizeText(req.body?.altText || '', 200),
      isPrivate: false,
      uploadedBy: req.admin!.email,
    });

    await logAudit({ req, action: 'UPLOAD_MEDIA', module: 'media', targetId: String(doc._id) });
    res.status(201).json(doc);
  }
);

router.delete('/media/:id', requirePermission('media', 'write'), async (req: AuthedRequest, res: Response) => {
  const id = String(req.params.id);
  const doc = await MediaModel.findById(id);
  if (doc) {
    await deleteStoredFile(doc.filename, Boolean(doc.isPrivate));
    await doc.deleteOne();
    await logAudit({ req, action: 'DELETE_MEDIA', module: 'media', targetId: id });
  }
  res.json({ deleted: true });
});

export default router;
