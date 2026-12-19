import mongoose, { Schema, type InferSchemaType } from 'mongoose';

const PageRevisionSchema = new Schema(
  {
    savedAt: { type: Date, default: Date.now },
    savedBy: { type: String, default: 'system' },
    note: { type: String, default: '' },
    sections: { type: Schema.Types.Mixed, default: [] },
  },
  { _id: false }
);

const PageSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    status: {
      type: String,
      enum: ['draft', 'published', 'archived'],
      default: 'published',
      index: true,
    },
    template: { type: String, default: 'builder' },
    description: { type: String, default: '' },
    sections: { type: Schema.Types.Mixed, default: [] },
    seo: {
      metaTitle: { type: String, default: '' },
      metaDescription: { type: String, default: '' },
      keywords: { type: [String], default: [] },
      canonicalUrl: { type: String, default: '' },
      ogTitle: { type: String, default: '' },
      ogDescription: { type: String, default: '' },
      ogImage: { type: String, default: '' },
      robots: { type: String, default: 'index, follow' },
      schemaType: { type: String, default: 'WebPage' },
    },
    revisions: { type: [PageRevisionSchema], default: [] },
    publishedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

const HomepageConfigSchema = new Schema(
  {
    key: { type: String, default: 'default', unique: true },
    hero: {
      eyebrow: { type: String, default: 'Product-Driven Technology Company' },
      headingLine1: { type: String, default: 'Intelligent Products.' },
      headingLine2: { type: String, default: 'Limitless Possibilities.' },
      description: {
        type: String,
        default:
          'AVERIQO TECHNOLOGIES builds intelligent software products that simplify school administration, workforce management and everyday business operations.',
      },
      primaryCtaLabel: { type: String, default: 'Explore Our Products' },
      primaryCtaHref: { type: String, default: '/products' },
      secondaryCtaLabel: { type: String, default: 'Book a Demo' },
      secondaryCtaHref: { type: String, default: '/book-demo' },
    },
    intro: {
      heading: { type: String, default: 'We Build Software That Makes Work Simpler.' },
      description: {
        type: String,
        default:
          'At AVERIQO TECHNOLOGIES, we develop software products that bring people, processes and information together. Our platforms help educational institutions and businesses manage everyday operations with greater clarity and control.',
      },
      pillars: { type: [{ index: String, title: String, description: String }], default: [] },
    },
    sectionOrder: {
      type: [String],
      default: [
        'hero',
        'intro',
        'products',
        'experience',
        'whyAveriqo',
        'industries',
        'technology',
        'stats',
        'caseStudies',
        'testimonials',
        'blog',
        'faq',
        'cta',
      ],
    },
    visibility: {
      hero: { type: Boolean, default: true },
      intro: { type: Boolean, default: true },
      products: { type: Boolean, default: true },
      experience: { type: Boolean, default: true },
      whyAveriqo: { type: Boolean, default: true },
      industries: { type: Boolean, default: true },
      technology: { type: Boolean, default: true },
      stats: { type: Boolean, default: true },
      caseStudies: { type: Boolean, default: true },
      testimonials: { type: Boolean, default: true },
      blog: { type: Boolean, default: true },
      faq: { type: Boolean, default: true },
      cta: { type: Boolean, default: true },
    },
    whyAveriqo: { type: [{ title: String, description: String, span: String }], default: [] },
    industries: { type: [{ name: String, description: String, productSlug: String }], default: [] },
    technologyHighlights: { type: [{ title: String, description: String }], default: [] },
    finalCta: {
      heading: { type: String, default: 'Ready to Simplify Your Operations?' },
      description: {
        type: String,
        default:
          'Schedule a guided product walkthrough with our engineering specialists for Scholastica ERP or Workventory.',
      },
      primaryLabel: { type: String, default: 'Book a Free Demo' },
      primaryHref: { type: String, default: '/book-demo' },
      secondaryLabel: { type: String, default: 'Explore Our Products' },
      secondaryHref: { type: String, default: '/products' },
    },
    sections: {
      type: [
        {
          key: { type: String, required: true },
          name: { type: String, required: true },
          eyebrow: { type: String, default: '' },
          heading: { type: String, default: '' },
          subheading: { type: String, default: '' },
          description: { type: String, default: '' },
          backgroundColor: { type: String, default: '' },
          backgroundImage: { type: String, default: '' },
          textColor: { type: String, default: '' },
          ctaText: { type: String, default: '' },
          ctaUrl: { type: String, default: '' },
          layoutStyle: { type: String, default: 'default' },
          animationStyle: { type: String, default: 'fade' },
          desktopVisible: { type: Boolean, default: true },
          mobileVisible: { type: Boolean, default: true },
          displayOrder: { type: Number, default: 0 },
          isActive: { type: Boolean, default: true },
          status: { type: String, enum: ['draft', 'published'], default: 'published' },
        },
      ],
      default: [],
    },
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
    publishAt: { type: Date, default: null },
    revisions: {
      type: [
        {
          savedAt: { type: Date, default: Date.now },
          savedBy: { type: String, default: 'system' },
          note: { type: String, default: '' },
          snapshot: { type: Schema.Types.Mixed, default: {} },
        },
      ],
      default: [],
    },
  },
  { timestamps: true }
);

const NavItemSchema = new Schema(
  {
    id: { type: String, required: true },
    label: { type: String, required: true },
    href: { type: String, required: true },
    description: { type: String, default: '' },
    hasMenu: { type: String, default: '' },
    openInNewTab: { type: Boolean, default: false },
    children: { type: Schema.Types.Mixed, default: [] },
  },
  { _id: false }
);

const NavigationMenuSchema = new Schema(
  {
    location: { type: String, required: true, unique: true, trim: true },
    items: { type: [NavItemSchema], default: [] },
  },
  { timestamps: true }
);

const MediaSchema = new Schema(
  {
    filename: { type: String, required: true },
    originalName: { type: String, required: true },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true },
    url: { type: String, required: true },
    storageKey: { type: String, default: '' },
    driver: { type: String, default: 'local' },
    folder: { type: String, default: 'general' },
    altText: { type: String, default: '' },
    isPrivate: { type: Boolean, default: false },
    uploadedBy: { type: String, default: 'admin' },
  },
  { timestamps: true }
);

export type PageDoc = InferSchemaType<typeof PageSchema>;
export const PageModel = mongoose.models.Page || mongoose.model('Page', PageSchema);
export const HomepageConfigModel =
  mongoose.models.HomepageConfig || mongoose.model('HomepageConfig', HomepageConfigSchema);
export const NavigationMenuModel =
  mongoose.models.NavigationMenu || mongoose.model('NavigationMenu', NavigationMenuSchema);
export const MediaModel = mongoose.models.Media || mongoose.model('Media', MediaSchema);
