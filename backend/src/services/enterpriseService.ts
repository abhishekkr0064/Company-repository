import crypto from 'node:crypto';
import mongoose from 'mongoose';
import { AppError } from '../middleware/errorHandler';
import { HomepageConfigModel } from '../models/Cms';
import { StatisticModel, TestimonialModel } from '../models/Content';
import { LeadModel } from '../models/Crm';
import {
  CustomerModel,
  HeroSlideModel,
  ImplementationStepModel,
  IndustryModel,
  PartnerCategoryModel,
  PartnerModel,
  PartnershipEnquiryModel,
  ProductMediaModel,
  ServiceModel,
  WhyChooseItemModel,
} from '../models/Enterprise';
import { NewsletterSubscriberModel, RedirectModel, SiteSettingsModel } from '../models/System';
import { csvCell, sanitizeHtml, sanitizeText } from '../utils/security';

const DEFAULT_ANIMATION_SETTINGS = {
  enabled: true,
  heroAutoplay: true,
  heroSlideDuration: 6000,
  heroTransitionDuration: 550,
  heroTransitionType: 'fade' as const,
  logoSliderSpeed: 34,
  partnerSliderSpeed: 36,
  testimonialSliderSpeed: 6500,
  productSliderSpeed: 6000,
  caseStudySliderSpeed: 7000,
  counterDuration: 950,
  scrollReveal: true,
  mobileAnimations: true,
  pauseOnHover: true,
  showArrows: true,
  showPagination: true,
};

function makeSlug(value: unknown, fallback = 'item'): string {
  const cleaned = String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || fallback;
}

function makeRef(prefix: string): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const rand = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `${prefix}-${stamp}${rand}`;
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function assertValidObjectId(id: string, label = 'Record'): void {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new AppError(`Invalid ${label} ID.`, 400);
  }
}

async function reorderCollection(
  model: mongoose.Model<any>,
  orderedIds: string[],
  orderField = 'displayOrder'
) {
  const validIds = orderedIds.filter((id) => mongoose.Types.ObjectId.isValid(id));
  if (validIds.length === 0) {
    throw new AppError('No valid IDs provided for reordering.', 400);
  }
  const ops = validIds.map((id, idx) => ({
    updateOne: {
      filter: { _id: new mongoose.Types.ObjectId(id) },
      update: { $set: { [orderField]: idx } },
    },
  }));
  await model.bulkWrite(ops);
  return { reordered: validIds.length };
}

function parseDateOrNull(val: unknown): Date | null {
  if (!val) return null;
  const d = new Date(String(val));
  return Number.isNaN(d.getTime()) ? null : d;
}

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

function sanitizeFaqList(faqs: unknown): Array<{ question: string; answer: string }> {
  if (!Array.isArray(faqs)) return [];
  return faqs
    .map((f) => ({
      question: sanitizeText((f as { question?: unknown })?.question, 300),
      answer: sanitizeText((f as { answer?: unknown })?.answer, 1500),
    }))
    .filter((f) => f.question && f.answer);
}

function buildSearchFilter(search: unknown, fields: string[]) {
  const q = sanitizeText(search, 120);
  if (!q) return {};
  const rx = new RegExp(escapeRegex(q), 'i');
  return { $or: fields.map((f) => ({ [f]: rx })) };
}

export const enterpriseService = {
  // ---------------- Hero Slides ----------------
  async listPublicHeroSlides() {
    const now = new Date();
    return HeroSlideModel.find({
      isActive: true,
      status: 'published',
      $and: [
        { $or: [{ publishAt: null }, { publishAt: { $lte: now } }] },
        { $or: [{ expireAt: null }, { expireAt: { $gt: now } }] },
      ],
    })
      .sort({ displayOrder: 1, createdAt: 1 })
      .lean();
  },

  async listAdminHeroSlides(query: Record<string, unknown> = {}) {
    const filter: Record<string, unknown> = {
      ...buildSearchFilter(query.search, ['title', 'subtitle', 'eyebrow', 'productSlug']),
    };
    if (query.status && ['draft', 'published', 'archived'].includes(String(query.status))) {
      filter.status = String(query.status);
    }
    return HeroSlideModel.find(filter).sort({ displayOrder: 1, createdAt: -1 }).lean();
  },

  async createHeroSlide(data: Record<string, unknown>, actor = 'admin') {
    const count = await HeroSlideModel.countDocuments();
    return HeroSlideModel.create({
      ...data,
      slideKey: makeSlug(data.slideKey || data.title, `slide-${Date.now()}`),
      displayOrder: typeof data.displayOrder === 'number' ? data.displayOrder : count,
      publishAt: parseDateOrNull(data.publishAt),
      expireAt: parseDateOrNull(data.expireAt),
      createdBy: actor,
      updatedBy: actor,
    });
  },

  async updateHeroSlide(id: string, data: Record<string, unknown>, actor = 'admin') {
    assertValidObjectId(id, 'Hero slide');
    const patch: Record<string, unknown> = { ...data, updatedBy: actor };
    if ('publishAt' in data) patch.publishAt = parseDateOrNull(data.publishAt);
    if ('expireAt' in data) patch.expireAt = parseDateOrNull(data.expireAt);
    const updated = await HeroSlideModel.findByIdAndUpdate(
      id,
      { $set: patch },
      { returnDocument: 'after' }
    ).lean();
    if (!updated) throw new AppError('Hero slide not found.', 404);
    return updated;
  },

  async duplicateHeroSlide(id: string, actor = 'admin') {
    assertValidObjectId(id, 'Hero slide');
    const src = await HeroSlideModel.findById(id).lean();
    if (!src) throw new AppError('Hero slide not found.', 404);
    const { _id, createdAt, updatedAt, __v, ...rest } = src as Record<string, unknown>;
    void _id;
    void createdAt;
    void updatedAt;
    void __v;
    const count = await HeroSlideModel.countDocuments();
    return HeroSlideModel.create({
      ...rest,
      slideKey: `${String(rest.slideKey || 'slide')}-copy-${Date.now().toString(36).slice(-4)}`,
      title: `${String(rest.title || 'Slide')} (Copy)`,
      status: 'draft',
      isActive: false,
      displayOrder: count,
      createdBy: actor,
      updatedBy: actor,
    });
  },

  async deleteHeroSlide(id: string) {
    assertValidObjectId(id, 'Hero slide');
    const deleted = await HeroSlideModel.findByIdAndDelete(id).lean();
    if (!deleted) throw new AppError('Hero slide not found.', 404);
    return { deleted: true };
  },

  reorderHeroSlides(orderedIds: string[]) {
    return reorderCollection(HeroSlideModel, orderedIds, 'displayOrder');
  },

  // ---------------- Customers ----------------
  async listPublicCustomers(query: Record<string, unknown> = {}) {
    const filter: Record<string, unknown> = {
      isActive: true,
      verificationStatus: 'verified',
      publicationPermission: true,
    };
    if (query.featured === 'true') filter.featured = true;
    return CustomerModel.find(filter).sort({ displayOrder: 1, createdAt: -1 }).lean();
  },

  async listAdminCustomers(query: Record<string, unknown> = {}) {
    const filter: Record<string, unknown> = {
      ...buildSearchFilter(query.search, ['customerName', 'organizationName', 'industry', 'country']),
    };
    if (
      query.verificationStatus &&
      ['pending', 'verified', 'rejected'].includes(String(query.verificationStatus))
    ) {
      filter.verificationStatus = String(query.verificationStatus);
    }
    return CustomerModel.find(filter).sort({ displayOrder: 1, createdAt: -1 }).lean();
  },

  async createCustomer(data: Record<string, unknown>) {
    const count = await CustomerModel.countDocuments();
    return CustomerModel.create({
      ...data,
      displayOrder: typeof data.displayOrder === 'number' ? data.displayOrder : count,
    });
  },

  async updateCustomer(id: string, data: Record<string, unknown>) {
    assertValidObjectId(id, 'Customer');
    const updated = await CustomerModel.findByIdAndUpdate(
      id,
      { $set: data },
      { returnDocument: 'after' }
    ).lean();
    if (!updated) throw new AppError('Customer not found.', 404);
    return updated;
  },

  async deleteCustomer(id: string) {
    assertValidObjectId(id, 'Customer');
    const deleted = await CustomerModel.findByIdAndDelete(id).lean();
    if (!deleted) throw new AppError('Customer not found.', 404);
    return { deleted: true };
  },

  reorderCustomers(orderedIds: string[]) {
    return reorderCollection(CustomerModel, orderedIds, 'displayOrder');
  },

  // ---------------- Services ----------------
  async listPublicServices() {
    return ServiceModel.find({ status: 'published' }).sort({ displayOrder: 1, createdAt: 1 }).lean();
  },

  async getPublicServiceBySlug(slug: string) {
    const item = await ServiceModel.findOne({
      slug: makeSlug(slug),
      status: 'published',
    }).lean();
    if (!item) throw new AppError('Service not found.', 404);
    return item;
  },

  async listAdminServices(query: Record<string, unknown> = {}) {
    const filter: Record<string, unknown> = {
      ...buildSearchFilter(query.search, ['name', 'slug', 'category', 'shortDescription']),
    };
    if (query.status && ['draft', 'published', 'archived'].includes(String(query.status))) {
      filter.status = String(query.status);
    }
    return ServiceModel.find(filter).sort({ displayOrder: 1, createdAt: -1 }).lean();
  },

  async createService(data: Record<string, unknown>) {
    const count = await ServiceModel.countDocuments();
    return ServiceModel.create({
      ...data,
      slug: makeSlug(data.slug || data.name, `service-${Date.now()}`),
      detailedDescription: sanitizeHtml(String(data.detailedDescription || '')),
      faqs: sanitizeFaqList(data.faqs),
      displayOrder: typeof data.displayOrder === 'number' ? data.displayOrder : count,
    });
  },

  async updateService(id: string, data: Record<string, unknown>) {
    assertValidObjectId(id, 'Service');
    const patch: Record<string, unknown> = { ...data };
    if (data.slug !== undefined) patch.slug = makeSlug(data.slug);
    if (data.detailedDescription !== undefined) {
      patch.detailedDescription = sanitizeHtml(String(data.detailedDescription));
    }
    if (data.faqs !== undefined) patch.faqs = sanitizeFaqList(data.faqs);
    const updated = await ServiceModel.findByIdAndUpdate(
      id,
      { $set: patch },
      { returnDocument: 'after' }
    ).lean();
    if (!updated) throw new AppError('Service not found.', 404);
    return updated;
  },

  async deleteService(id: string) {
    assertValidObjectId(id, 'Service');
    const deleted = await ServiceModel.findByIdAndDelete(id).lean();
    if (!deleted) throw new AppError('Service not found.', 404);
    return { deleted: true };
  },

  reorderServices(orderedIds: string[]) {
    return reorderCollection(ServiceModel, orderedIds, 'displayOrder');
  },

  // ---------------- Industries ----------------
  async listPublicIndustries() {
    return IndustryModel.find({ status: 'published' }).sort({ displayOrder: 1, createdAt: 1 }).lean();
  },

  async getPublicIndustryBySlug(slug: string) {
    const item = await IndustryModel.findOne({
      slug: makeSlug(slug),
      status: 'published',
    }).lean();
    if (!item) throw new AppError('Industry not found.', 404);
    return item;
  },

  async listAdminIndustries(query: Record<string, unknown> = {}) {
    const filter: Record<string, unknown> = {
      ...buildSearchFilter(query.search, ['name', 'slug', 'description', 'applicableProductName']),
    };
    if (query.status && ['draft', 'published', 'archived'].includes(String(query.status))) {
      filter.status = String(query.status);
    }
    return IndustryModel.find(filter).sort({ displayOrder: 1, createdAt: -1 }).lean();
  },

  async createIndustry(data: Record<string, unknown>) {
    const count = await IndustryModel.countDocuments();
    return IndustryModel.create({
      ...data,
      slug: makeSlug(data.slug || data.name, `industry-${Date.now()}`),
      faqs: sanitizeFaqList(data.faqs),
      displayOrder: typeof data.displayOrder === 'number' ? data.displayOrder : count,
    });
  },

  async updateIndustry(id: string, data: Record<string, unknown>) {
    assertValidObjectId(id, 'Industry');
    const patch: Record<string, unknown> = { ...data };
    if (data.slug !== undefined) patch.slug = makeSlug(data.slug);
    if (data.faqs !== undefined) patch.faqs = sanitizeFaqList(data.faqs);
    const updated = await IndustryModel.findByIdAndUpdate(
      id,
      { $set: patch },
      { returnDocument: 'after' }
    ).lean();
    if (!updated) throw new AppError('Industry not found.', 404);
    return updated;
  },

  async deleteIndustry(id: string) {
    assertValidObjectId(id, 'Industry');
    const deleted = await IndustryModel.findByIdAndDelete(id).lean();
    if (!deleted) throw new AppError('Industry not found.', 404);
    return { deleted: true };
  },

  reorderIndustries(orderedIds: string[]) {
    return reorderCollection(IndustryModel, orderedIds, 'displayOrder');
  },

  // ---------------- Reviews / Testimonials ----------------
  async listPublicReviews(query: Record<string, unknown> = {}) {
    const filter: Record<string, unknown> = {
      moderationStatus: 'Approved',
      publicationConsent: true,
    };
    if (query.product && String(query.product).trim()) {
      const rx = new RegExp(escapeRegex(sanitizeText(query.product, 80)), 'i');
      filter.$or = [{ productName: rx }, { productId: rx }];
    }
    if (query.rating) {
      const ratingNum = Number(query.rating);
      if (Number.isInteger(ratingNum) && ratingNum >= 1 && ratingNum <= 5) {
        filter.rating = ratingNum;
      }
    }
    if (query.featured === 'true') filter.featured = true;

    const items = await TestimonialModel.find(filter)
      .select('-email -phone')
      .sort({ featured: -1, displayOrder: 1, approvedDate: -1, createdAt: -1 })
      .lean();

    const ratingCount = items.length;
    const sum = items.reduce((acc, item) => acc + (Number(item.rating) || 0), 0);
    const averageRating = ratingCount > 0 ? Number((sum / ratingCount).toFixed(1)) : 0;
    const ratingDistribution = [5, 4, 3, 2, 1].map((star) => ({
      rating: star,
      count: items.filter((item) => Math.round(Number(item.rating) || 0) === star).length,
    }));

    return { items, averageRating, ratingCount, ratingDistribution };
  },

  async submitPublicReview(input: Record<string, unknown>) {
    if (String(input.website_hp || '').trim().length > 0) {
      throw new AppError('Submission rejected.', 400);
    }
    const email = sanitizeText(input.email, 160).toLowerCase();
    const productName = sanitizeText(input.productUsed, 120);
    const quote = sanitizeText(input.review, 2500);
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000);

    const duplicate = await TestimonialModel.findOne({
      email,
      productName,
      quote,
      createdAt: { $gte: since },
    }).lean();
    if (duplicate) {
      throw new AppError(
        'We already received this review recently. Our team will verify it shortly.',
        409
      );
    }

    const created = await TestimonialModel.create({
      authorName: sanitizeText(input.fullName, 120),
      email,
      phone: sanitizeText(input.phone, 30),
      organization: sanitizeText(input.company, 160),
      authorRole: sanitizeText(input.designation, 120),
      productName,
      serviceId: sanitizeText(input.serviceId, 120),
      rating: clamp(Number(input.rating) || 5, 1, 5),
      reviewTitle: sanitizeText(input.reviewTitle, 140),
      quote,
      profileImage: sanitizeText(input.profileImageUrl, 400),
      publicationConsent: Boolean(input.publicationConsent),
      reviewSource: 'website',
      moderationStatus: 'Pending',
      verified: false,
      status: 'draft',
      submittedAt: new Date(),
    });

    return {
      id: String(created._id),
      status: 'Pending',
      message: 'Thank you for submitting your review. It will be published after team verification.',
    };
  },

  async listAdminReviews(query: Record<string, unknown> = {}) {
    const filter: Record<string, unknown> = {
      ...buildSearchFilter(query.search, ['authorName', 'organization', 'productName', 'quote', 'reviewTitle']),
    };
    if (
      query.moderationStatus &&
      ['Pending', 'Approved', 'Rejected', 'Archived', 'Spam'].includes(
        String(query.moderationStatus)
      )
    ) {
      filter.moderationStatus = String(query.moderationStatus);
    }
    return TestimonialModel.find(filter).sort({ displayOrder: 1, createdAt: -1 }).lean();
  },

  async createAdminReview(data: Record<string, unknown>, actor = 'admin') {
    const moderationStatus = String(data.moderationStatus || 'Pending');
    const isApproved = moderationStatus === 'Approved';
    return TestimonialModel.create({
      ...data,
      quote: sanitizeText(data.quote, 2500),
      authorName: sanitizeText(data.authorName, 120),
      moderationStatus,
      verified: isApproved,
      status: isApproved ? 'published' : moderationStatus === 'Archived' ? 'archived' : 'draft',
      approvedBy: isApproved ? actor : '',
      approvedDate: isApproved ? new Date() : null,
    });
  },

  async updateAdminReview(id: string, data: Record<string, unknown>, actor = 'admin') {
    assertValidObjectId(id, 'Review');
    const patch: Record<string, unknown> = { ...data };
    if (data.moderationStatus === 'Approved') {
      patch.verified = true;
      patch.status = 'published';
      patch.approvedBy = actor;
      patch.approvedDate = new Date();
    } else if (data.moderationStatus === 'Rejected' || data.moderationStatus === 'Spam') {
      patch.verified = false;
      patch.status = 'draft';
    } else if (data.moderationStatus === 'Archived') {
      patch.verified = false;
      patch.status = 'archived';
    }
    const updated = await TestimonialModel.findByIdAndUpdate(
      id,
      { $set: patch },
      { returnDocument: 'after' }
    ).lean();
    if (!updated) throw new AppError('Review not found.', 404);
    return updated;
  },

  async moderateReview(id: string, action: 'Approved' | 'Rejected' | 'Archived' | 'Spam', actor: string) {
    assertValidObjectId(id, 'Review');
    const update: Record<string, unknown> = {
      moderationStatus: action,
      verified: action === 'Approved',
      status: action === 'Approved' ? 'published' : action === 'Archived' ? 'archived' : 'draft',
    };
    if (action === 'Approved') {
      update.approvedBy = actor;
      update.approvedDate = new Date();
    }
    const updated = await TestimonialModel.findByIdAndUpdate(
      id,
      { $set: update },
      { returnDocument: 'after' }
    ).lean();
    if (!updated) throw new AppError('Review not found.', 404);
    return updated;
  },

  async deleteAdminReview(id: string) {
    assertValidObjectId(id, 'Review');
    const deleted = await TestimonialModel.findByIdAndDelete(id).lean();
    if (!deleted) throw new AppError('Review not found.', 404);
    return { deleted: true };
  },

  // ---------------- Partners & Categories ----------------
  async listPublicPartnerCategories() {
    return PartnerCategoryModel.find({ isActive: true }).sort({ displayOrder: 1, name: 1 }).lean();
  },

  async listAdminPartnerCategories() {
    return PartnerCategoryModel.find().sort({ displayOrder: 1, name: 1 }).lean();
  },

  async createPartnerCategory(data: Record<string, unknown>) {
    const name = sanitizeText(data.name, 120);
    if (!name) throw new AppError('Category name is required.', 400);
    const count = await PartnerCategoryModel.countDocuments();
    return PartnerCategoryModel.create({
      name,
      slug: makeSlug(data.slug || name),
      description: sanitizeText(data.description, 400),
      displayOrder: typeof data.displayOrder === 'number' ? data.displayOrder : count,
      isActive: data.isActive !== undefined ? Boolean(data.isActive) : true,
    });
  },

  async updatePartnerCategory(id: string, data: Record<string, unknown>) {
    assertValidObjectId(id, 'Partner category');
    const patch: Record<string, unknown> = { ...data };
    if (data.slug !== undefined) patch.slug = makeSlug(data.slug);
    const updated = await PartnerCategoryModel.findByIdAndUpdate(
      id,
      { $set: patch },
      { returnDocument: 'after' }
    ).lean();
    if (!updated) throw new AppError('Partner category not found.', 404);
    return updated;
  },

  async deletePartnerCategory(id: string) {
    assertValidObjectId(id, 'Partner category');
    const deleted = await PartnerCategoryModel.findByIdAndDelete(id).lean();
    if (!deleted) throw new AppError('Partner category not found.', 404);
    return { deleted: true };
  },

  async listPublicPartners() {
    const [categories, items] = await Promise.all([
      PartnerCategoryModel.find({ isActive: true }).sort({ displayOrder: 1, name: 1 }).lean(),
      PartnerModel.find({
        isActive: true,
        verificationStatus: 'verified',
        publicationPermission: true,
      })
        .sort({ displayOrder: 1, createdAt: -1 })
        .lean(),
    ]);
    return { items, categories };
  },

  async listAdminPartners(query: Record<string, unknown> = {}) {
    const filter: Record<string, unknown> = {
      ...buildSearchFilter(query.search, ['name', 'category', 'country', 'description']),
    };
    if (query.category && String(query.category).trim()) {
      filter.category = String(query.category).trim();
    }
    return PartnerModel.find(filter).sort({ displayOrder: 1, createdAt: -1 }).lean();
  },

  async createPartner(data: Record<string, unknown>) {
    const count = await PartnerModel.countDocuments();
    return PartnerModel.create({
      ...data,
      displayOrder: typeof data.displayOrder === 'number' ? data.displayOrder : count,
    });
  },

  async updatePartner(id: string, data: Record<string, unknown>) {
    assertValidObjectId(id, 'Partner');
    const updated = await PartnerModel.findByIdAndUpdate(
      id,
      { $set: data },
      { returnDocument: 'after' }
    ).lean();
    if (!updated) throw new AppError('Partner not found.', 404);
    return updated;
  },

  async deletePartner(id: string) {
    assertValidObjectId(id, 'Partner');
    const deleted = await PartnerModel.findByIdAndDelete(id).lean();
    if (!deleted) throw new AppError('Partner not found.', 404);
    return { deleted: true };
  },

  reorderPartners(orderedIds: string[]) {
    return reorderCollection(PartnerModel, orderedIds, 'displayOrder');
  },

  // ---------------- Partnership Enquiries ----------------
  async submitPartnershipEnquiry(input: Record<string, unknown>) {
    if (String(input.website_hp || '').trim().length > 0) {
      throw new AppError('Submission rejected.', 400);
    }

    const email = sanitizeText(input.businessEmail, 160).toLowerCase();
    const fullName = sanitizeText(input.fullName, 120);
    const organization = sanitizeText(input.organizationName, 180);
    const phone = sanitizeText(input.phoneNumber, 30);
    const country = sanitizeText(input.country, 100);
    const partnershipType = sanitizeText(input.partnershipType, 100);
    const interestedProducts = Array.isArray(input.interestedProducts)
      ? input.interestedProducts.map((p) => sanitizeText(p, 100)).filter(Boolean)
      : [];
    const proposal = sanitizeText(input.proposal, 3000);

    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    let existingLead = await LeadModel.findOne({
      email,
      source: 'partnership_page',
      isDeleted: false,
      createdAt: { $gte: sevenDaysAgo },
    });

    if (!existingLead) {
      existingLead = await LeadModel.create({
        referenceId: makeRef('AVQ-LD'),
        type: 'contact',
        source: 'partnership_page',
        status: 'New',
        priority: 'Medium',
        fullName,
        email,
        phone,
        organizationName: organization,
        country,
        productInterest: interestedProducts.join(', ') || 'Partnership',
        selectedProduct: interestedProducts[0] || '',
        topic: `Partnership: ${partnershipType}`,
        subject: `Partnership Enquiry from ${organization}`,
        message: proposal,
      });
    }

    const referenceId = makeRef('AVQ-PTN');
    const enquiry = await PartnershipEnquiryModel.create({
      referenceId,
      leadId: existingLead._id,
      fullName,
      organization,
      businessEmail: email,
      phone,
      country,
      website: sanitizeText(input.website, 300),
      partnershipType,
      experience: sanitizeText(input.industryExperience, 500),
      interestedProducts,
      proposal,
      status: 'New',
    });

    return {
      id: String(enquiry._id),
      referenceId: enquiry.referenceId,
      message: 'Your partnership enquiry has been submitted. Our alliances team will review it shortly.',
    };
  },

  async listAdminPartnershipEnquiries(query: Record<string, unknown> = {}) {
    const filter: Record<string, unknown> = {
      ...buildSearchFilter(query.search, ['referenceId', 'fullName', 'organization', 'businessEmail', 'partnershipType']),
    };
    if (
      query.status &&
      ['New', 'Under Review', 'Contacted', 'Meeting Scheduled', 'Approved', 'Rejected', 'Closed'].includes(
        String(query.status)
      )
    ) {
      filter.status = String(query.status);
    }
    return PartnershipEnquiryModel.find(filter).sort({ createdAt: -1 }).lean();
  },

  async updatePartnershipEnquiry(id: string, data: Record<string, unknown>) {
    assertValidObjectId(id, 'Partnership enquiry');
    const allowed: Record<string, unknown> = {};
    if (
      data.status &&
      ['New', 'Under Review', 'Contacted', 'Meeting Scheduled', 'Approved', 'Rejected', 'Closed'].includes(
        String(data.status)
      )
    ) {
      allowed.status = String(data.status);
    }
    if (data.assignedEmployee !== undefined) {
      allowed.assignedEmployee = sanitizeText(data.assignedEmployee, 120);
    }
    if (data.internalNotes !== undefined) {
      allowed.internalNotes = sanitizeText(data.internalNotes, 3000);
    }
    if (data.followUpDate !== undefined) {
      allowed.followUpDate = parseDateOrNull(data.followUpDate);
    }
    const updated = await PartnershipEnquiryModel.findByIdAndUpdate(
      id,
      { $set: allowed },
      { returnDocument: 'after' }
    ).lean();
    if (!updated) throw new AppError('Partnership enquiry not found.', 404);
    return updated;
  },

  async deletePartnershipEnquiry(id: string) {
    assertValidObjectId(id, 'Partnership enquiry');
    const deleted = await PartnershipEnquiryModel.findByIdAndDelete(id).lean();
    if (!deleted) throw new AppError('Partnership enquiry not found.', 404);
    return { deleted: true };
  },

  // ---------------- Why Choose Us ----------------
  listPublicWhyChoose() {
    return WhyChooseItemModel.find({ isActive: true }).sort({ displayOrder: 1, createdAt: 1 }).lean();
  },

  listAdminWhyChoose() {
    return WhyChooseItemModel.find().sort({ displayOrder: 1, createdAt: -1 }).lean();
  },

  async createWhyChoose(data: Record<string, unknown>) {
    const count = await WhyChooseItemModel.countDocuments();
    return WhyChooseItemModel.create({
      itemKey: makeSlug(data.itemKey || data.title, `why-${Date.now()}`),
      title: sanitizeText(data.title, 160),
      description: sanitizeText(data.description, 800),
      icon: sanitizeText(data.icon || 'CheckCircle2', 60),
      image: sanitizeText(data.image, 400),
      imageAlt: sanitizeText(data.imageAlt, 200),
      accentColor: sanitizeText(data.accentColor || '#5846E8', 40),
      supportingPoints: Array.isArray(data.supportingPoints)
        ? data.supportingPoints.map((p) => sanitizeText(p, 200)).filter(Boolean)
        : [],
      ctaLabel: sanitizeText(data.ctaLabel, 80),
      ctaHref: sanitizeText(data.ctaHref, 240),
      displayOrder: typeof data.displayOrder === 'number' ? data.displayOrder : count,
      isActive: data.isActive !== undefined ? Boolean(data.isActive) : true,
    });
  },

  async updateWhyChoose(id: string, data: Record<string, unknown>) {
    assertValidObjectId(id, 'Why Choose item');
    const updated = await WhyChooseItemModel.findByIdAndUpdate(
      id,
      { $set: data },
      { returnDocument: 'after' }
    ).lean();
    if (!updated) throw new AppError('Why Choose item not found.', 404);
    return updated;
  },

  async deleteWhyChoose(id: string) {
    assertValidObjectId(id, 'Why Choose item');
    const deleted = await WhyChooseItemModel.findByIdAndDelete(id).lean();
    if (!deleted) throw new AppError('Why Choose item not found.', 404);
    return { deleted: true };
  },

  reorderWhyChoose(orderedIds: string[]) {
    return reorderCollection(WhyChooseItemModel, orderedIds, 'displayOrder');
  },

  // ---------------- Implementation Process ----------------
  listPublicImplementationSteps() {
    return ImplementationStepModel.find({ isActive: true }).sort({ displayOrder: 1, stepNumber: 1 }).lean();
  },

  listAdminImplementationSteps() {
    return ImplementationStepModel.find().sort({ displayOrder: 1, stepNumber: 1 }).lean();
  },

  async createImplementationStep(data: Record<string, unknown>) {
    const count = await ImplementationStepModel.countDocuments();
    return ImplementationStepModel.create({
      stepNumber: sanitizeText(data.stepNumber || String(count + 1).padStart(2, '0'), 10),
      title: sanitizeText(data.title, 160),
      description: sanitizeText(data.description, 1000),
      deliverable: sanitizeText(data.deliverable, 300),
      timeframeLabel: sanitizeText(data.timeframeLabel, 80),
      icon: sanitizeText(data.icon || 'CheckCircle2', 60),
      image: sanitizeText(data.image, 400),
      relatedProduct: sanitizeText(data.relatedProduct, 120),
      displayOrder: typeof data.displayOrder === 'number' ? data.displayOrder : count,
      isActive: data.isActive !== undefined ? Boolean(data.isActive) : true,
    });
  },

  async updateImplementationStep(id: string, data: Record<string, unknown>) {
    assertValidObjectId(id, 'Implementation step');
    const updated = await ImplementationStepModel.findByIdAndUpdate(
      id,
      { $set: data },
      { returnDocument: 'after' }
    ).lean();
    if (!updated) throw new AppError('Implementation step not found.', 404);
    return updated;
  },

  async deleteImplementationStep(id: string) {
    assertValidObjectId(id, 'Implementation step');
    const deleted = await ImplementationStepModel.findByIdAndDelete(id).lean();
    if (!deleted) throw new AppError('Implementation step not found.', 404);
    return { deleted: true };
  },

  reorderImplementationSteps(orderedIds: string[]) {
    return reorderCollection(ImplementationStepModel, orderedIds, 'displayOrder');
  },

  // ---------------- Product Media ----------------
  listPublicProductMedia(productSlug: string) {
    return ProductMediaModel.find({
      productSlug: makeSlug(productSlug),
      isActive: true,
    })
      .sort({ featured: -1, displayOrder: 1, createdAt: -1 })
      .lean();
  },

  listAdminProductMedia(query: Record<string, unknown> = {}) {
    const filter: Record<string, unknown> = {};
    if (query.productSlug) filter.productSlug = makeSlug(query.productSlug);
    return ProductMediaModel.find(filter).sort({ productSlug: 1, displayOrder: 1 }).lean();
  },

  async createProductMedia(data: Record<string, unknown>) {
    const count = await ProductMediaModel.countDocuments({ productSlug: makeSlug(data.productSlug) });
    return ProductMediaModel.create({
      ...data,
      productSlug: makeSlug(data.productSlug),
      displayOrder: typeof data.displayOrder === 'number' ? data.displayOrder : count,
    });
  },

  async updateProductMedia(id: string, data: Record<string, unknown>) {
    assertValidObjectId(id, 'Product media');
    const patch: Record<string, unknown> = { ...data };
    if (data.productSlug !== undefined) patch.productSlug = makeSlug(data.productSlug);
    const updated = await ProductMediaModel.findByIdAndUpdate(
      id,
      { $set: patch },
      { returnDocument: 'after' }
    ).lean();
    if (!updated) throw new AppError('Product media not found.', 404);
    return updated;
  },

  async deleteProductMedia(id: string) {
    assertValidObjectId(id, 'Product media');
    const deleted = await ProductMediaModel.findByIdAndDelete(id).lean();
    if (!deleted) throw new AppError('Product media not found.', 404);
    return { deleted: true };
  },

  reorderProductMedia(orderedIds: string[]) {
    return reorderCollection(ProductMediaModel, orderedIds, 'displayOrder');
  },

  // ---------------- Statistics ----------------
  async updateStatistic(id: string, data: Record<string, unknown>) {
    assertValidObjectId(id, 'Statistic');
    const updated = await StatisticModel.findByIdAndUpdate(
      id,
      { $set: data },
      { returnDocument: 'after' }
    ).lean();
    if (!updated) throw new AppError('Statistic not found.', 404);
    return updated;
  },

  reorderStatistics(orderedIds: string[]) {
    return reorderCollection(StatisticModel, orderedIds, 'sortOrder');
  },

  // ---------------- Homepage Publishing & Revisions ----------------
  async publishHomepage(body: Record<string, unknown>, actor: string) {
    const existing = await HomepageConfigModel.findOne({ key: 'default' });
    const revisions = Array.isArray(existing?.revisions) ? [...existing.revisions] : [];
    if (existing) {
      revisions.unshift({
        savedAt: new Date(),
        savedBy: actor,
        note: sanitizeText(body.note || 'Published snapshot', 160),
        snapshot: {
          hero: existing.hero,
          intro: existing.intro,
          sections: existing.sections,
          finalCta: existing.finalCta,
          sectionOrder: existing.sectionOrder,
          visibility: existing.visibility,
        },
      });
    }

    const patch: Record<string, unknown> = {
      ...body,
      status: 'published',
      publishAt: new Date(),
      revisions: revisions.slice(0, 15),
    };
    delete patch.note;

    return HomepageConfigModel.findOneAndUpdate(
      { key: 'default' },
      { $set: patch },
      { returnDocument: 'after', upsert: true }
    ).lean();
  },

  async restoreHomepageRevision(revisionIndex: number, actor: string) {
    const existing = await HomepageConfigModel.findOne({ key: 'default' });
    if (!existing) throw new AppError('Homepage config not found.', 404);
    const revs = Array.isArray(existing.revisions) ? existing.revisions : [];
    const target = revs[revisionIndex];
    if (!target || !target.snapshot) {
      throw new AppError('Revision snapshot not found.', 404);
    }

    const nextRevs = [
      {
        savedAt: new Date(),
        savedBy: actor,
        note: 'Backup before restore',
        snapshot: {
          hero: existing.hero,
          intro: existing.intro,
          sections: existing.sections,
          finalCta: existing.finalCta,
          sectionOrder: existing.sectionOrder,
          visibility: existing.visibility,
        },
      },
      ...revs,
    ].slice(0, 15);

    const snap = target.snapshot as Record<string, unknown>;
    return HomepageConfigModel.findOneAndUpdate(
      { key: 'default' },
      {
        $set: {
          ...snap,
          revisions: nextRevs,
        },
      },
      { returnDocument: 'after' }
    ).lean();
  },

  // ---------------- Animation Settings ----------------
  async getAnimationSettings() {
    const settings = await SiteSettingsModel.findOne({ key: 'default' })
      .select('animationSettings')
      .lean();
    return {
      ...DEFAULT_ANIMATION_SETTINGS,
      ...(settings?.animationSettings || {}),
    };
  },

  async updateAnimationSettings(patch: Record<string, unknown>) {
    const current = await this.getAnimationSettings();
    const merged = {
      ...current,
      ...patch,
    };
    const updated = await SiteSettingsModel.findOneAndUpdate(
      { key: 'default' },
      { $set: { animationSettings: merged } },
      { returnDocument: 'after', upsert: true }
    )
      .select('animationSettings')
      .lean();
    return updated?.animationSettings || merged;
  },

  // ---------------- Newsletter Subscribers ----------------
  async subscribeNewsletter(input: Record<string, unknown>) {
    const email = sanitizeText(input.email, 160).toLowerCase();
    const updated = await NewsletterSubscriberModel.findOneAndUpdate(
      { email },
      {
        $set: {
          name: sanitizeText(input.name, 120),
          source: sanitizeText(input.source || 'website', 80),
          utmSource: sanitizeText(input.utmSource, 120),
          utmMedium: sanitizeText(input.utmMedium, 120),
          utmCampaign: sanitizeText(input.utmCampaign, 120),
          status: 'active',
        },
        $setOnInsert: { subscribedAt: new Date() },
      },
      { returnDocument: 'after', upsert: true }
    ).lean();
    return {
      subscribed: true,
      email: updated?.email || email,
      message: 'You are subscribed to AVERIQO product and engineering updates.',
    };
  },

  listNewsletterSubscribers() {
    return NewsletterSubscriberModel.find().sort({ createdAt: -1 }).lean();
  },

  async exportNewsletterCsv(): Promise<string> {
    const rows = await NewsletterSubscriberModel.find().sort({ createdAt: -1 }).lean();
    const header = ['Email', 'Name', 'Source', 'Status', 'Subscribed At'].map(csvCell).join(',');
    const body = rows.map((r) =>
      [r.email, r.name, r.source, r.status, r.subscribedAt ? new Date(r.subscribedAt).toISOString() : '']
        .map(csvCell)
        .join(',')
    );
    return [header, ...body].join('\n');
  },

  async deleteNewsletterSubscriber(id: string) {
    assertValidObjectId(id, 'Subscriber');
    const deleted = await NewsletterSubscriberModel.findByIdAndDelete(id).lean();
    if (!deleted) throw new AppError('Subscriber not found.', 404);
    return { deleted: true };
  },

  // ---------------- Redirects ----------------
  listPublicRedirects() {
    return RedirectModel.find({ isActive: true }).select('fromPath toPath statusCode -_id').lean();
  },

  listAdminRedirects() {
    return RedirectModel.find().sort({ createdAt: -1 }).lean();
  },

  async createRedirect(data: Record<string, unknown>) {
    const fromPath = sanitizeText(data.fromPath, 300);
    const toPath = sanitizeText(data.toPath, 500);
    if (!fromPath.startsWith('/') || (!toPath.startsWith('/') && !/^https?:\/\//i.test(toPath))) {
      throw new AppError('Redirect paths must start with "/" (or http/https for destination).', 400);
    }
    return RedirectModel.create({
      fromPath,
      toPath,
      statusCode: Number(data.statusCode) === 302 ? 302 : 301,
      isActive: data.isActive !== undefined ? Boolean(data.isActive) : true,
    });
  },

  async updateRedirect(id: string, data: Record<string, unknown>) {
    assertValidObjectId(id, 'Redirect');
    const patch: Record<string, unknown> = {};
    if (data.fromPath !== undefined) patch.fromPath = sanitizeText(data.fromPath, 300);
    if (data.toPath !== undefined) patch.toPath = sanitizeText(data.toPath, 500);
    if (data.statusCode !== undefined) patch.statusCode = Number(data.statusCode) === 302 ? 302 : 301;
    if (typeof data.isActive === 'boolean') patch.isActive = data.isActive;
    const updated = await RedirectModel.findByIdAndUpdate(
      id,
      { $set: patch },
      { returnDocument: 'after' }
    ).lean();
    if (!updated) throw new AppError('Redirect not found.', 404);
    return updated;
  },

  async deleteRedirect(id: string) {
    assertValidObjectId(id, 'Redirect');
    const deleted = await RedirectModel.findByIdAndDelete(id).lean();
    if (!deleted) throw new AppError('Redirect not found.', 404);
    return { deleted: true };
  },
};
