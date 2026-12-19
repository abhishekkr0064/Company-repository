import { z } from 'zod';

const safeUrlSchema = z
  .string()
  .trim()
  .refine(
    (val) => {
      if (!val) return true;
      if (val.startsWith('/') || val.startsWith('#')) return true;
      try {
        const parsed = new URL(val);
        return parsed.protocol === 'https:' || parsed.protocol === 'http:';
      } catch {
        return false;
      }
    },
    { message: 'URL must be a relative path or start with http:// or https://' }
  );

export const reorderSchema = z.object({
  orderedIds: z.array(z.string().min(1)).min(1),
});

export const heroSlideSchema = z.object({
  title: z.string().trim().min(2).max(200),
  highlightedText: z.string().trim().max(120).optional().default(''),
  eyebrow: z.string().trim().max(120).optional().default(''),
  subtitle: z.string().trim().max(220).optional().default(''),
  description: z.string().trim().max(1000).optional().default(''),
  desktopImage: safeUrlSchema.optional().default('/images/hero-ecosystem.jpg'),
  tabletImage: safeUrlSchema.optional().default(''),
  mobileImage: safeUrlSchema.optional().default(''),
  imageAlt: z.string().trim().max(200).optional().default(''),
  backgroundImage: safeUrlSchema.optional().default(''),
  backgroundColor: z.string().trim().max(60).optional().default(''),
  textColor: z.string().trim().max(60).optional().default(''),
  themeVariant: z.enum(['lavender', 'blue', 'emerald', 'slate']).optional().default('lavender'),
  accentColor: z.string().trim().max(40).optional().default('#5846E8'),
  primaryButtonText: z.string().trim().max(80).optional().default('Explore Our Products'),
  primaryButtonUrl: safeUrlSchema.optional().default('/products'),
  secondaryButtonText: z.string().trim().max(80).optional().default(''),
  secondaryButtonUrl: safeUrlSchema.optional().default(''),
  productSlug: z.string().trim().max(100).optional().default(''),
  productWebsiteUrl: safeUrlSchema.optional().default(''),
  featureHighlights: z.array(z.string().trim().max(120)).optional().default([]),
  showDashboardOverlay: z.boolean().optional().default(false),
  layout: z.enum(['split', 'centered', 'product']).optional().default('split'),
  animationType: z
    .enum(['fade', 'crossfade', 'slide-left', 'slide-right', 'subtle-zoom'])
    .optional()
    .default('fade'),
  transitionDuration: z.number().min(150).max(2000).optional().default(550),
  displayDuration: z.number().min(2500).max(20000).optional().default(6000),
  displayOrder: z.number().int().min(0).optional().default(0),
  isActive: z.boolean().optional().default(true),
  status: z.enum(['draft', 'published', 'archived']).optional().default('published'),
  publishAt: z.string().datetime().nullable().optional(),
  expireAt: z.string().datetime().nullable().optional(),
});

export const customerSchema = z.object({
  customerName: z.string().trim().min(2).max(160),
  organizationName: z.string().trim().min(2).max(180),
  logo: safeUrlSchema.optional().default(''),
  logoAltText: z.string().trim().max(200).optional().default(''),
  website: safeUrlSchema.optional().default(''),
  industry: z.string().trim().max(120).optional().default(''),
  country: z.string().trim().max(100).optional().default(''),
  relatedProducts: z.array(z.string().trim()).optional().default([]),
  description: z.string().trim().max(600).optional().default(''),
  displayOrder: z.number().int().min(0).optional().default(0),
  publicationPermission: z.boolean().optional().default(false),
  verificationStatus: z.enum(['pending', 'verified', 'rejected']).optional().default('pending'),
  featured: z.boolean().optional().default(false),
  isActive: z.boolean().optional().default(true),
});

export const serviceSchema = z.object({
  name: z.string().trim().min(2).max(160),
  slug: z.string().trim().min(2).max(160),
  category: z.string().trim().max(80).optional().default('Delivery'),
  indexLabel: z.string().trim().max(10).optional().default(''),
  icon: z.string().trim().max(60).optional().default('Settings2'),
  thumbnail: safeUrlSchema.optional().default(''),
  bannerImage: safeUrlSchema.optional().default(''),
  shortDescription: z.string().trim().min(5).max(500),
  detailedDescription: z.string().trim().max(4000).optional().default(''),
  keyBenefits: z.array(z.string().trim().max(300)).optional().default([]),
  features: z.array(z.string().trim().max(300)).optional().default([]),
  implementationSteps: z.array(z.string().trim().max(300)).optional().default([]),
  relatedProducts: z.array(z.string().trim()).optional().default([]),
  relatedIndustries: z.array(z.string().trim()).optional().default([]),
  faqs: z.array(z.object({ question: z.string().trim(), answer: z.string().trim() })).optional().default([]),
  ctaText: z.string().trim().max(80).optional().default('Discuss Service'),
  ctaUrl: safeUrlSchema.optional().default('/contact'),
  displayOrder: z.number().int().min(0).optional().default(0),
  featured: z.boolean().optional().default(false),
  status: z.enum(['draft', 'published', 'archived']).optional().default('published'),
  seo: z
    .object({
      metaTitle: z.string().max(200).optional(),
      metaDescription: z.string().max(400).optional(),
    })
    .optional(),
});

export const industrySchema = z.object({
  name: z.string().trim().min(2).max(160),
  slug: z.string().trim().min(2).max(160),
  icon: z.string().trim().max(60).optional().default('Building2'),
  image: safeUrlSchema.optional().default(''),
  banner: safeUrlSchema.optional().default(''),
  description: z.string().trim().min(5).max(1500),
  businessChallenges: z.array(z.string().trim().max(300)).optional().default([]),
  recommendedSolutions: z.array(z.string().trim().max(300)).optional().default([]),
  relatedProducts: z.array(z.string().trim()).optional().default([]),
  relatedServices: z.array(z.string().trim()).optional().default([]),
  applicableProductSlug: z.string().trim().max(120).optional().default(''),
  applicableProductName: z.string().trim().max(120).optional().default(''),
  benefits: z.array(z.string().trim().max(300)).optional().default([]),
  faqs: z.array(z.object({ question: z.string().trim(), answer: z.string().trim() })).optional().default([]),
  ctaText: z.string().trim().max(80).optional().default('Request Tailored Demo'),
  ctaUrl: safeUrlSchema.optional().default('/book-demo'),
  displayOrder: z.number().int().min(0).optional().default(0),
  status: z.enum(['draft', 'published', 'archived']).optional().default('published'),
  seo: z
    .object({
      metaTitle: z.string().max(200).optional(),
      metaDescription: z.string().max(400).optional(),
    })
    .optional(),
});

export const publicReviewSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required.').max(120),
  email: z.string().trim().email('A valid work email is required.'),
  phone: z.string().trim().max(30).optional().default(''),
  company: z.string().trim().min(2, 'Organisation name is required.').max(160),
  designation: z.string().trim().min(2, 'Role/designation is required.').max(120),
  productUsed: z.string().trim().min(2).max(120),
  serviceId: z.string().trim().max(120).optional().default(''),
  rating: z.number().int().min(1).max(5),
  reviewTitle: z.string().trim().max(140).optional().default(''),
  review: z.string().trim().min(20, 'Please share at least 20 characters.').max(2500),
  profileImageUrl: safeUrlSchema.optional().default(''),
  publicationConsent: z.boolean().refine((v) => v === true, {
    message: 'Consent is required before review submission.',
  }),
  website_hp: z.string().optional().default(''),
});

export const publicPartnerEnquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required.').max(120),
  organizationName: z.string().trim().min(2, 'Organisation name is required.').max(180),
  businessEmail: z.string().trim().email('Valid business email is required.'),
  phoneNumber: z.string().trim().min(6, 'Phone number is required.').max(30),
  country: z.string().trim().min(2, 'Country is required.').max(100),
  website: safeUrlSchema.optional().default(''),
  partnershipType: z.string().trim().min(2).max(100),
  industryExperience: z.string().trim().min(3).max(500),
  interestedProducts: z.array(z.string().trim().min(1)).min(1, 'Select at least one product.'),
  proposal: z.string().trim().min(20, 'Please share at least 20 characters.').max(3000),
  website_hp: z.string().optional().default(''),
});

export const partnerSchema = z.object({
  name: z.string().trim().min(2).max(160),
  category: z.string().trim().min(2).max(100),
  logo: safeUrlSchema.optional().default(''),
  website: safeUrlSchema.optional().default(''),
  country: z.string().trim().max(100).optional().default(''),
  description: z.string().trim().max(600).optional().default(''),
  relatedProducts: z.array(z.string().trim()).optional().default([]),
  displayOrder: z.number().int().min(0).optional().default(0),
  verificationStatus: z.enum(['pending', 'verified', 'rejected']).optional().default('pending'),
  publicationPermission: z.boolean().optional().default(false),
  isActive: z.boolean().optional().default(true),
});

export const newsletterSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
  name: z.string().trim().max(120).optional().default(''),
  source: z.string().trim().max(80).optional().default('website'),
  utmSource: z.string().trim().max(120).optional().default(''),
  utmMedium: z.string().trim().max(120).optional().default(''),
  utmCampaign: z.string().trim().max(120).optional().default(''),
});

export const animationSettingsSchema = z.object({
  enabled: z.boolean().optional(),
  heroAutoplay: z.boolean().optional(),
  heroSlideDuration: z.number().int().min(2500).max(20000).optional(),
  heroTransitionDuration: z.number().int().min(150).max(2000).optional(),
  heroTransitionType: z
    .enum(['fade', 'crossfade', 'slide-left', 'slide-right', 'subtle-zoom'])
    .optional(),
  logoSliderSpeed: z.number().int().min(10).max(120).optional(),
  partnerSliderSpeed: z.number().int().min(10).max(120).optional(),
  testimonialSliderSpeed: z.number().int().min(3000).max(20000).optional(),
  productSliderSpeed: z.number().int().min(3000).max(20000).optional(),
  caseStudySliderSpeed: z.number().int().min(3000).max(20000).optional(),
  counterDuration: z.number().int().min(300).max(3000).optional(),
  scrollReveal: z.boolean().optional(),
  mobileAnimations: z.boolean().optional(),
  pauseOnHover: z.boolean().optional(),
  showArrows: z.boolean().optional(),
  showPagination: z.boolean().optional(),
});

export const productMediaSchema = z.object({
  productSlug: z.string().trim().min(2).max(120),
  moduleName: z.string().trim().max(120).optional().default('General'),
  mediaType: z
    .enum([
      'dashboard_screenshot',
      'mobile_screenshot',
      'feature_screenshot',
      'product_video',
      'module_demo',
      'brochure',
    ])
    .optional()
    .default('dashboard_screenshot'),
  mediaUrl: safeUrlSchema.refine((v) => v.length > 0, { message: 'Media URL is required.' }),
  thumbnail: safeUrlSchema.optional().default(''),
  caption: z.string().trim().max(300).optional().default(''),
  altText: z.string().trim().max(240).optional().default(''),
  deviceType: z.enum(['desktop', 'mobile', 'tablet', 'any']).optional().default('desktop'),
  displayOrder: z.number().int().min(0).optional().default(0),
  featured: z.boolean().optional().default(false),
  isActive: z.boolean().optional().default(true),
});

export const statisticSchema = z.object({
  label: z.string().trim().min(2).max(120),
  value: z.number().finite(),
  prefix: z.string().trim().max(20).optional().default(''),
  suffix: z.string().trim().max(20).optional().default(''),
  unit: z.string().trim().max(40).optional().default(''),
  icon: z.string().trim().max(60).optional().default('BarChart3'),
  description: z.string().trim().max(300).optional().default(''),
  counterDuration: z.number().int().min(300).max(3000).optional().default(950),
  verified: z.boolean().optional().default(false),
  isActive: z.boolean().optional().default(true),
  sortOrder: z.number().int().min(0).optional().default(0),
});
