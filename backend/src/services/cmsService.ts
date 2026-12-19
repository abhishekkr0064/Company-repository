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
import { SeoMetaModel, SiteSettingsModel } from '../models/System';
import { AppError } from '../middleware/errorHandler';
import { sanitizeHtml, sanitizeText } from '../utils/security';
import { deleteStoredFile, saveUploadedFile } from '../utils/storage';

export const cmsService = {
  async getSiteConfig() {
    const [settings, homepage, menus, seo] = await Promise.all([
      SiteSettingsModel.findOne({ key: 'default' })
        .select('-smtp.pass -smtp.user -turnstile.secretKey')
        .lean(),
      HomepageConfigModel.findOne({ key: 'default' }).lean(),
      NavigationMenuModel.find().lean(),
      SeoMetaModel.find().lean(),
    ]);

    return {
      settings: settings || null,
      homepage: homepage || null,
      menus,
      seo,
      animationSettings: (settings as { animationSettings?: unknown } | null)?.animationSettings || null,
      appearance: (settings as { appearance?: unknown } | null)?.appearance || null,
      threeSettings: settings?.threeSettings || null,
    };
  },

  async listPublishedPages() {
    return PageModel.find({ status: 'published' }).sort({ updatedAt: -1 }).lean();
  },

  async getPublishedPageBySlug(slug: string) {
    const page = await PageModel.findOne({ slug: slug.toLowerCase(), status: 'published' }).lean();
    if (!page) throw new AppError('Page not found.', 404);
    return page;
  },

  async listPublishedBlogs() {
    return BlogPostModel.find({ status: 'published' }).sort({ createdAt: -1 }).lean();
  },

  async getPublishedBlogBySlug(slug: string) {
    const post = await BlogPostModel.findOne({ slug: slug.toLowerCase(), status: 'published' }).lean();
    if (!post) throw new AppError('Blog article not found.', 404);
    return post;
  },

  async listPublishedCaseStudies() {
    return CaseStudyModel.find({ status: 'published', approved: true }).sort({ createdAt: -1 }).lean();
  },

  async getPublishedCaseStudyBySlug(slug: string) {
    const item = await CaseStudyModel.findOne({
      slug: slug.toLowerCase(),
      status: 'published',
      approved: true,
    }).lean();
    if (!item) throw new AppError('Case study not found.', 404);
    return item;
  },

  async listPublishedTestimonials() {
    return TestimonialModel.find({
      moderationStatus: 'Approved',
      publicationConsent: true,
    })
      .select('-email -phone')
      .sort({ featured: -1, displayOrder: 1, approvedDate: -1, createdAt: -1 })
      .lean();
  },

  async listPublishedFaqs() {
    return FaqModel.find({ status: 'published' }).sort({ sortOrder: 1 }).lean();
  },

  async listPublishedProductUpdates() {
    return ProductUpdateModel.find({ status: 'published' }).sort({ createdAt: -1 }).lean();
  },

  async listVerifiedStatistics() {
    return StatisticModel.find({ verified: true, isActive: { $ne: false } })
      .sort({ sortOrder: 1 })
      .lean();
  },

  async listPublishedTeam() {
    return TeamMemberModel.find({ status: 'published' }).sort({ sortOrder: 1 }).lean();
  },

  async listPagesAdmin() {
    return PageModel.find().sort({ updatedAt: -1 }).lean();
  },

  async createPageAdmin(body: Record<string, unknown>) {
    if (!body.title || !body.slug) {
      throw new AppError('Title and slug are required.', 400);
    }
    const cleanSlug = String(body.slug).trim().toLowerCase().replace(/[^a-z0-9-]/g, '-');
    return PageModel.create({
      title: sanitizeText(body.title, 200),
      slug: cleanSlug,
      status: (body.status as string) || 'draft',
      template: (body.template as string) || 'builder',
      description: sanitizeText(body.description, 500),
      sections: Array.isArray(body.sections) ? body.sections : [],
      seo: body.seo || {},
      publishedAt: body.status === 'published' ? new Date() : null,
    });
  },

  async updatePageAdmin(id: string, body: Record<string, unknown>, adminEmail: string) {
    const existing = await PageModel.findById(id);
    if (!existing) throw new AppError('Page not found.', 404);

    const revisions = Array.isArray(existing.revisions) ? [...existing.revisions] : [];
    revisions.unshift({
      savedAt: new Date(),
      savedBy: adminEmail,
      note: sanitizeText(body.revisionNote || 'Updated in Page Builder', 160),
      sections: existing.sections,
    });

    const nextStatus = (body.status as string) || existing.status;
    return PageModel.findByIdAndUpdate(
      id,
      {
        $set: {
          title: body.title ? sanitizeText(body.title, 200) : existing.title,
          slug: body.slug
            ? String(body.slug).trim().toLowerCase().replace(/[^a-z0-9-]/g, '-')
            : existing.slug,
          status: nextStatus,
          template: body.template ?? existing.template,
          description: body.description ?? existing.description,
          sections: Array.isArray(body.sections) ? body.sections : existing.sections,
          seo: body.seo ?? existing.seo,
          publishedAt:
            nextStatus === 'published' ? existing.publishedAt || new Date() : existing.publishedAt,
          revisions: revisions.slice(0, 15),
        },
      },
      { returnDocument: 'after' }
    );
  },

  async duplicatePageAdmin(id: string) {
    const source = await PageModel.findById(id).lean();
    if (!source) throw new AppError('Page not found.', 404);
    const copySlug = `${source.slug}-copy-${Date.now().toString(36).slice(-4)}`;
    return PageModel.create({
      title: `${source.title} (Copy)`,
      slug: copySlug,
      status: 'draft',
      template: source.template,
      description: source.description,
      sections: source.sections,
      seo: source.seo,
    });
  },

  async createBlogAdmin(body: Record<string, unknown>) {
    const contentHtml = sanitizeHtml(String(body.contentHtml || ''));
    const paragraphs =
      Array.isArray(body.content) && body.content.length > 0
        ? body.content
        : contentHtml
            .replace(/<[^>]+>/g, '\n')
            .split('\n')
            .map((s: string) => s.trim())
            .filter(Boolean);

    return BlogPostModel.create({
      ...body,
      slug: String(body.slug || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '-'),
      contentHtml,
      content: paragraphs,
    });
  },

  async updateBlogAdmin(id: string, body: Record<string, unknown>) {
    const existing = await BlogPostModel.findById(id);
    if (!existing) throw new AppError('Blog post not found.', 404);

    const contentHtml =
      body.contentHtml !== undefined ? sanitizeHtml(String(body.contentHtml)) : existing.contentHtml;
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

    return BlogPostModel.findByIdAndUpdate(
      id,
      { $set: { ...body, contentHtml, content: paragraphs, revisions } },
      { returnDocument: 'after' }
    );
  },

  async createTaxonomyAdmin(body: Record<string, unknown>) {
    return TaxonomyModel.create({
      kind: body.kind,
      name: sanitizeText(body.name, 100),
      slug: String(body.slug || body.name).trim().toLowerCase().replace(/[^a-z0-9-]/g, '-'),
      description: sanitizeText(body.description, 300),
    });
  },

  async uploadMediaAdmin(params: {
    buffer: Buffer;
    originalName: string;
    mimeType: string;
    size: number;
    folder?: string;
    altText?: string;
    uploadedBy: string;
  }) {
    const allowed = [
      'image/png',
      'image/jpeg',
      'image/webp',
      'image/svg+xml',
      'image/gif',
      'application/pdf',
    ];
    if (!allowed.includes(params.mimeType)) {
      throw new AppError('Unsupported file type.', 400);
    }

    const saved = await saveUploadedFile({
      buffer: params.buffer,
      originalName: params.originalName,
      mimeType: params.mimeType,
      isPrivate: false,
    });

    return MediaModel.create({
      filename: saved.filename,
      originalName: sanitizeText(params.originalName, 200),
      mimeType: params.mimeType,
      size: params.size,
      url: saved.url,
      storageKey: saved.storageKey,
      driver: saved.driver,
      folder: sanitizeText(params.folder || 'general', 60),
      altText: sanitizeText(params.altText || '', 200),
      isPrivate: false,
      uploadedBy: params.uploadedBy,
    });
  },

  async deleteMediaAdmin(id: string) {
    const doc = await MediaModel.findById(id);
    if (doc) {
      await deleteStoredFile(doc.filename, Boolean(doc.isPrivate));
      await doc.deleteOne();
    }
  },
};
