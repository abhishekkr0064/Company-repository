import mongoose, { Schema } from 'mongoose';

const SiteSettingsSchema = new Schema(
  {
    key: { type: String, default: 'default', unique: true },
    companyName: { type: String, default: 'AVERIQO TECHNOLOGIES' },
    shortName: { type: String, default: 'AVERIQO' },
    tagline: { type: String, default: 'Intelligent Products. Limitless Possibilities.' },
    logoUrl: { type: String, default: '' },
    faviconUrl: { type: String, default: '' },
    supportEmail: { type: String, default: 'contact@averiqo.com' },
    phone: { type: String, default: '' },
    address: { type: String, default: '' },
    socialLinks: { type: [{ label: String, href: String }], default: [] },
    maintenanceMode: { type: Boolean, default: false },
    maintenanceMessage: {
      type: String,
      default: 'We are currently performing scheduled platform maintenance.',
    },
    analytics: {
      ga4MeasurementId: { type: String, default: '' },
      gtmContainerId: { type: String, default: '' },
      gscVerificationCode: { type: String, default: '' },
      enableTracking: { type: Boolean, default: true },
    },
    smtp: {
      host: { type: String, default: '' },
      port: { type: Number, default: 587 },
      user: { type: String, default: '' },
      pass: { type: String, default: '' },
      from: { type: String, default: 'AVERIQO TECHNOLOGIES <noreply@averiqo.com>' },
      secure: { type: Boolean, default: false },
    },
    turnstile: {
      enabled: { type: Boolean, default: false },
      siteKey: { type: String, default: '' },
      secretKey: { type: String, default: '' },
    },
    threeSettings: {
      enabled: { type: Boolean, default: true },
      heroOrbSpeed: { type: Number, default: 1.0 },
      networkRotationSpeed: { type: Number, default: 1.0 },
      particleDensity: { type: Number, default: 100 },
      enableBloom: { type: Boolean, default: true },
      respectReducedMotion: { type: Boolean, default: true },
      mobileFallbackMode: { type: String, enum: ['auto', 'always_static', 'always_3d'], default: 'auto' },
    },
    animationSettings: {
      enabled: { type: Boolean, default: true },
      heroAutoplay: { type: Boolean, default: true },
      heroSlideDuration: { type: Number, default: 6000 },
      heroTransitionDuration: { type: Number, default: 550 },
      heroTransitionType: {
        type: String,
        enum: ['fade', 'crossfade', 'slide-left', 'slide-right', 'subtle-zoom'],
        default: 'fade',
      },
      logoSliderSpeed: { type: Number, default: 34 },
      partnerSliderSpeed: { type: Number, default: 36 },
      testimonialSliderSpeed: { type: Number, default: 6500 },
      productSliderSpeed: { type: Number, default: 6000 },
      caseStudySliderSpeed: { type: Number, default: 7000 },
      counterDuration: { type: Number, default: 950 },
      scrollReveal: { type: Boolean, default: true },
      mobileAnimations: { type: Boolean, default: true },
      pauseOnHover: { type: Boolean, default: true },
      showArrows: { type: Boolean, default: true },
      showPagination: { type: Boolean, default: true },
    },
    appearance: {
      primaryColor: { type: String, default: '#5846E8' },
      scholasticaColor: { type: String, default: '#2563EB' },
      workventoryColor: { type: String, default: '#059669' },
      defaultTheme: { type: String, enum: ['light', 'dark'], default: 'light' },
    },
    security: {
      sessionTimeoutHours: { type: Number, default: 24 },
      require2FAForAdmins: { type: Boolean, default: false },
      maxLoginAttempts: { type: Number, default: 8 },
      passwordMinLength: { type: Number, default: 10 },
      allowedOrigins: { type: [String], default: [] },
    },
  },
  { timestamps: true }
);

const EmailTemplateSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true },
    subject: { type: String, required: true },
    htmlBody: { type: String, required: true },
    variables: { type: [String], default: [] },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const SeoMetaSchema = new Schema(
  {
    path: { type: String, required: true, unique: true, trim: true },
    title: { type: String, default: '' },
    description: { type: String, default: '' },
    keywords: { type: [String], default: [] },
    canonicalUrl: { type: String, default: '' },
    ogTitle: { type: String, default: '' },
    ogDescription: { type: String, default: '' },
    ogImage: { type: String, default: '' },
    robots: { type: String, default: 'index, follow' },
    schemaJson: { type: String, default: '' },
  },
  { timestamps: true }
);

const AuditLogSchema = new Schema(
  {
    actorId: { type: String, default: '' },
    actorEmail: { type: String, default: 'system' },
    actorRole: { type: String, default: 'system' },
    action: { type: String, required: true, index: true },
    module: { type: String, required: true, index: true },
    targetId: { type: String, default: '' },
    details: { type: Schema.Types.Mixed, default: {} },
    ipAddress: { type: String, default: '' },
  },
  { timestamps: true }
);

const AnalyticsEventSchema = new Schema(
  {
    eventType: {
      type: String,
      enum: ['page_view', 'product_click', 'demo_submit', 'contact_submit', 'job_apply'],
      default: 'page_view',
      index: true,
    },
    path: { type: String, default: '/', index: true },
    referrer: { type: String, default: '' },
    productSlug: { type: String, default: '' },
    sessionHash: { type: String, default: '' },
  },
  { timestamps: true }
);

const NewsletterSubscriberSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, default: '' },
    source: { type: String, default: 'website' },
    utmSource: { type: String, default: '' },
    utmMedium: { type: String, default: '' },
    utmCampaign: { type: String, default: '' },
    status: { type: String, enum: ['active', 'unsubscribed'], default: 'active', index: true },
    subscribedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const RedirectSchema = new Schema(
  {
    fromPath: { type: String, required: true, unique: true, trim: true },
    toPath: { type: String, required: true, trim: true },
    statusCode: { type: Number, enum: [301, 302], default: 301 },
    isActive: { type: Boolean, default: true },
    hits: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const SiteSettingsModel =
  mongoose.models.SiteSettings || mongoose.model('SiteSettings', SiteSettingsSchema);
export const EmailTemplateModel =
  mongoose.models.EmailTemplate || mongoose.model('EmailTemplate', EmailTemplateSchema);
export const SeoMetaModel = mongoose.models.SeoMeta || mongoose.model('SeoMeta', SeoMetaSchema);
export const AuditLogModel = mongoose.models.AuditLog || mongoose.model('AuditLog', AuditLogSchema);
export const AnalyticsEventModel =
  mongoose.models.AnalyticsEvent || mongoose.model('AnalyticsEvent', AnalyticsEventSchema);
export const NewsletterSubscriberModel =
  mongoose.models.NewsletterSubscriber ||
  mongoose.model('NewsletterSubscriber', NewsletterSubscriberSchema);
export const RedirectModel =
  mongoose.models.Redirect || mongoose.model('Redirect', RedirectSchema);
