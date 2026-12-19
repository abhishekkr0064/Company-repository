import mongoose, { Schema, type InferSchemaType } from 'mongoose';

const SeoSubSchema = new Schema(
  {
    metaTitle: { type: String, default: '' },
    metaDescription: { type: String, default: '' },
    keywords: { type: [String], default: [] },
    canonicalUrl: { type: String, default: '' },
    ogTitle: { type: String, default: '' },
    ogDescription: { type: String, default: '' },
    ogImage: { type: String, default: '' },
    robots: { type: String, default: 'index, follow' },
  },
  { _id: false }
);

const HeroSlideSchema = new Schema(
  {
    slideKey: { type: String, trim: true, default: '' },
    title: { type: String, required: true, trim: true },
    highlightedText: { type: String, default: '' },
    eyebrow: { type: String, default: '' },
    subtitle: { type: String, default: '' },
    description: { type: String, default: '' },
    desktopImage: { type: String, default: '/images/hero-ecosystem.jpg' },
    tabletImage: { type: String, default: '' },
    mobileImage: { type: String, default: '' },
    imageAlt: { type: String, default: '' },
    backgroundImage: { type: String, default: '' },
    backgroundColor: { type: String, default: '' },
    textColor: { type: String, default: '' },
    themeVariant: {
      type: String,
      enum: ['lavender', 'blue', 'emerald', 'slate'],
      default: 'lavender',
    },
    accentColor: { type: String, default: '#5846E8' },
    primaryButtonText: { type: String, default: 'Explore Our Products' },
    primaryButtonUrl: { type: String, default: '/products' },
    secondaryButtonText: { type: String, default: '' },
    secondaryButtonUrl: { type: String, default: '' },
    productId: { type: Schema.Types.ObjectId, ref: 'Product', default: null },
    productSlug: { type: String, default: '' },
    productWebsiteUrl: { type: String, default: '' },
    featureHighlights: { type: [String], default: [] },
    showDashboardOverlay: { type: Boolean, default: false },
    layout: { type: String, enum: ['split', 'centered', 'product'], default: 'split' },
    animationType: {
      type: String,
      enum: ['fade', 'crossfade', 'slide-left', 'slide-right', 'subtle-zoom'],
      default: 'fade',
    },
    transitionDuration: { type: Number, default: 550 },
    displayDuration: { type: Number, default: 6000 },
    displayOrder: { type: Number, default: 0, index: true },
    isActive: { type: Boolean, default: true, index: true },
    status: {
      type: String,
      enum: ['draft', 'published', 'archived'],
      default: 'published',
      index: true,
    },
    publishAt: { type: Date, default: null },
    expireAt: { type: Date, default: null },
    createdBy: { type: String, default: 'system' },
    updatedBy: { type: String, default: 'system' },
  },
  { timestamps: true }
);

const CustomerSchema = new Schema(
  {
    customerName: { type: String, required: true, trim: true },
    organizationName: { type: String, required: true, trim: true },
    logo: { type: String, default: '' },
    logoAltText: { type: String, default: '' },
    website: { type: String, default: '' },
    industry: { type: String, default: '' },
    country: { type: String, default: '' },
    relatedProducts: { type: [String], default: [] },
    description: { type: String, default: '' },
    displayOrder: { type: Number, default: 0, index: true },
    publicationPermission: { type: Boolean, default: false, index: true },
    verificationStatus: {
      type: String,
      enum: ['pending', 'verified', 'rejected'],
      default: 'pending',
      index: true,
    },
    featured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

const ServiceSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: { type: String, default: 'Delivery' },
    indexLabel: { type: String, default: '' },
    icon: { type: String, default: 'Settings2' },
    thumbnail: { type: String, default: '' },
    bannerImage: { type: String, default: '' },
    shortDescription: { type: String, required: true },
    detailedDescription: { type: String, default: '' },
    keyBenefits: { type: [String], default: [] },
    features: { type: [String], default: [] },
    implementationSteps: { type: [String], default: [] },
    relatedProducts: { type: [String], default: [] },
    relatedIndustries: { type: [String], default: [] },
    faqs: { type: [{ question: String, answer: String }], default: [] },
    ctaText: { type: String, default: 'Discuss Service' },
    ctaUrl: { type: String, default: '/contact' },
    displayOrder: { type: Number, default: 0, index: true },
    featured: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ['draft', 'published', 'archived'],
      default: 'published',
      index: true,
    },
    seo: { type: SeoSubSchema, default: () => ({}) },
  },
  { timestamps: true }
);

const IndustrySchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    icon: { type: String, default: 'Building2' },
    image: { type: String, default: '' },
    banner: { type: String, default: '' },
    description: { type: String, required: true },
    businessChallenges: { type: [String], default: [] },
    recommendedSolutions: { type: [String], default: [] },
    relatedProducts: { type: [String], default: [] },
    relatedServices: { type: [String], default: [] },
    applicableProductSlug: { type: String, default: '' },
    applicableProductName: { type: String, default: '' },
    benefits: { type: [String], default: [] },
    faqs: { type: [{ question: String, answer: String }], default: [] },
    ctaText: { type: String, default: 'Request Tailored Demo' },
    ctaUrl: { type: String, default: '/book-demo' },
    displayOrder: { type: Number, default: 0, index: true },
    status: {
      type: String,
      enum: ['draft', 'published', 'archived'],
      default: 'published',
      index: true,
    },
    seo: { type: SeoSubSchema, default: () => ({}) },
  },
  { timestamps: true }
);

const PartnerCategorySchema = new Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, default: '' },
    displayOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const PartnerSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    logo: { type: String, default: '' },
    website: { type: String, default: '' },
    country: { type: String, default: '' },
    description: { type: String, default: '' },
    relatedProducts: { type: [String], default: [] },
    displayOrder: { type: Number, default: 0, index: true },
    verificationStatus: {
      type: String,
      enum: ['pending', 'verified', 'rejected'],
      default: 'pending',
      index: true,
    },
    publicationPermission: { type: Boolean, default: false, index: true },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

const PartnershipEnquirySchema = new Schema(
  {
    referenceId: { type: String, required: true, unique: true, index: true },
    leadId: { type: Schema.Types.ObjectId, ref: 'Lead', default: null },
    fullName: { type: String, required: true, trim: true },
    organization: { type: String, required: true, trim: true },
    businessEmail: { type: String, required: true, lowercase: true, trim: true, index: true },
    phone: { type: String, default: '' },
    country: { type: String, default: '' },
    website: { type: String, default: '' },
    partnershipType: { type: String, required: true },
    experience: { type: String, default: '' },
    interestedProducts: { type: [String], default: [] },
    proposal: { type: String, default: '' },
    assignedEmployee: { type: String, default: '' },
    internalNotes: { type: String, default: '' },
    followUpDate: { type: Date, default: null },
    status: {
      type: String,
      enum: ['New', 'Under Review', 'Contacted', 'Meeting Scheduled', 'Approved', 'Rejected', 'Closed'],
      default: 'New',
      index: true,
    },
  },
  { timestamps: true }
);

const WhyChooseItemSchema = new Schema(
  {
    itemKey: { type: String, default: '' },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    icon: { type: String, default: 'CheckCircle2' },
    image: { type: String, default: '' },
    imageAlt: { type: String, default: '' },
    accentColor: { type: String, default: '#5846E8' },
    supportingPoints: { type: [String], default: [] },
    ctaLabel: { type: String, default: '' },
    ctaHref: { type: String, default: '' },
    displayOrder: { type: Number, default: 0, index: true },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

const ImplementationStepSchema = new Schema(
  {
    stepNumber: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    deliverable: { type: String, default: '' },
    timeframeLabel: { type: String, default: '' },
    icon: { type: String, default: 'CheckCircle2' },
    image: { type: String, default: '' },
    relatedProduct: { type: String, default: '' },
    displayOrder: { type: Number, default: 0, index: true },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

const ProductMediaSchema = new Schema(
  {
    productSlug: { type: String, required: true, lowercase: true, trim: true, index: true },
    moduleName: { type: String, default: 'General' },
    mediaType: {
      type: String,
      enum: ['dashboard_screenshot', 'mobile_screenshot', 'feature_screenshot', 'product_video', 'module_demo', 'brochure'],
      default: 'dashboard_screenshot',
    },
    mediaUrl: { type: String, required: true },
    thumbnail: { type: String, default: '' },
    caption: { type: String, default: '' },
    altText: { type: String, default: '' },
    deviceType: { type: String, enum: ['desktop', 'mobile', 'tablet', 'any'], default: 'desktop' },
    displayOrder: { type: Number, default: 0, index: true },
    featured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

export type HeroSlideDoc = InferSchemaType<typeof HeroSlideSchema>;
export type CustomerDoc = InferSchemaType<typeof CustomerSchema>;
export type ServiceDoc = InferSchemaType<typeof ServiceSchema>;
export type IndustryDoc = InferSchemaType<typeof IndustrySchema>;
export type PartnerDoc = InferSchemaType<typeof PartnerSchema>;
export type PartnershipEnquiryDoc = InferSchemaType<typeof PartnershipEnquirySchema>;

export const HeroSlideModel =
  mongoose.models.HeroSlide || mongoose.model('HeroSlide', HeroSlideSchema);
export const CustomerModel =
  mongoose.models.Customer || mongoose.model('Customer', CustomerSchema);
export const ServiceModel =
  mongoose.models.Service || mongoose.model('Service', ServiceSchema);
export const IndustryModel =
  mongoose.models.Industry || mongoose.model('Industry', IndustrySchema);
export const PartnerCategoryModel =
  mongoose.models.PartnerCategory || mongoose.model('PartnerCategory', PartnerCategorySchema);
export const PartnerModel =
  mongoose.models.Partner || mongoose.model('Partner', PartnerSchema);
export const PartnershipEnquiryModel =
  mongoose.models.PartnershipEnquiry ||
  mongoose.model('PartnershipEnquiry', PartnershipEnquirySchema);
export const WhyChooseItemModel =
  mongoose.models.WhyChooseItem || mongoose.model('WhyChooseItem', WhyChooseItemSchema);
export const ImplementationStepModel =
  mongoose.models.ImplementationStep ||
  mongoose.model('ImplementationStep', ImplementationStepSchema);
export const ProductMediaModel =
  mongoose.models.ProductMedia || mongoose.model('ProductMedia', ProductMediaSchema);
