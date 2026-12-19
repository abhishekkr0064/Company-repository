import type { StaticImageData } from 'next/image';
export * from './enterprise';

export type ProductThemeKey = 'scholastica' | 'workventory' | 'averiqo';

export interface ProductModulePreview {
  id: string;
  tabLabel: string;
  title: string;
  summary: string;
  metrics: Array<{
    label: string;
    value: string;
    detail: string;
  }>;
  rows: Array<{
    primary: string;
    secondary: string;
    status: string;
    value: string;
  }>;
}

export interface ProductRoleSpec {
  role: string;
  scope: string;
}

export interface ProductImplementationStep {
  phase: string;
  title: string;
  description: string;
}

export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface PricingPlanData {
  _id?: string;
  productSlug: string;
  name: string;
  badge?: string;
  priceLabel: string;
  billingModel: string;
  summary: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  isHighlighted?: boolean;
  sortOrder?: number;
  status?: 'draft' | 'published' | 'archived';
}

export interface ProductData {
  _id?: string;
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: string;
  tagline: string;
  headline: string;
  shortDescription: string;
  fullDescription: string;
  websiteUrl: string;
  deploymentStatus: 'live' | 'maintenance' | 'preview';
  status?: 'draft' | 'published' | 'archived';
  themeKey: ProductThemeKey;
  accentColor: string;
  secondaryAccentColor: string;
  nodePositionSeed: {
    orbitRadius: number;
    orbitAngleDeg: number;
    elevation: number;
  };
  features: string[];
  targetAudience: string[];
  supportedDevices: string[];
  userRoles: ProductRoleSpec[];
  benefits: Array<{
    title: string;
    description: string;
  }>;
  implementationProcess: ProductImplementationStep[];
  interactiveModules: ProductModulePreview[];
  pricingSummary: {
    model: string;
    note: string;
  };
  pricingPlans?: PricingPlanData[];
  faqs: ProductFAQ[];
  relatedBlogSlugs: string[];
  heroImageKey: 'scholastica' | 'workventory';
  bannerImageUrl?: string;
  videoNote?: string;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
  };
}

export interface SolutionData {
  _id?: string;
  slug: string;
  title: string;
  eyebrow: string;
  headline: string;
  description: string;
  relatedProductSlug: string;
  sections: Array<{
    id: string;
    title: string;
    summary: string;
    capabilities: string[];
  }>;
  outcomes: Array<{
    title: string;
    detail: string;
  }>;
}

export interface BlogPost {
  _id?: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags?: string[];
  publishedAt: string;
  readTime: string;
  author: {
    name: string;
    role: string;
  };
  relatedProductSlug?: string;
  content: string[];
  contentHtml?: string;
  keyTakeaways: string[];
  featuredImageUrl?: string;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
  };
}

export interface CaseStudy {
  _id?: string;
  slug: string;
  title: string;
  organization: string;
  industry: string;
  productSlug: string;
  summary: string;
  challenge: string;
  solution: string;
  verifiedOutcomes: string[];
  publishedAt: string;
  approved?: boolean;
}

export interface ProductUpdateItem {
  _id?: string;
  id: string;
  productSlug: string;
  productName: string;
  title: string;
  category: string;
  date: string;
  summary: string;
  highlights: string[];
}

export interface JobPosting {
  _id?: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  employmentType: string;
  experience?: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  isOpen: boolean;
}

export interface CompanyStatistic {
  _id?: string;
  id?: string;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  unit?: string;
  verified: boolean;
}

export interface TestimonialItem {
  _id?: string;
  id?: string;
  quote: string;
  authorName: string;
  authorRole: string;
  organization: string;
  productName: string;
  verified: boolean;
}

export interface FAQItem {
  _id?: string;
  id?: string;
  category: string;
  question: string;
  answer: string;
}

export interface TeamMemberData {
  _id?: string;
  name: string;
  role: string;
  department: string;
  bio: string;
  avatarUrl?: string;
  sortOrder?: number;
}

export interface NavMenuItem {
  id: string;
  label: string;
  href: string;
  description?: string;
  isExternal?: boolean;
  isVisible?: boolean;
  children?: NavMenuItem[];
}

export interface FooterLinkItem {
  id: string;
  label: string;
  href: string;
  group?: string;
  isExternal?: boolean;
  isVisible?: boolean;
}

export interface SiteBootstrapSettings {
  companyName?: string;
  tagline?: string;
  companyDescription?: string;
  copyrightText?: string;
  primaryEmail?: string;
  supportEmail?: string;
  salesEmail?: string;
  phoneNumber?: string;
  officeAddress?: string;
  businessHours?: string;
  maintenanceMode?: boolean;
  announcementBar?: {
    enabled?: boolean;
    text?: string;
    href?: string;
  };
  socialLinks?: {
    linkedin?: string;
    x?: string;
    github?: string;
    youtube?: string;
  };
  analytics?: {
    gaMeasurementId?: string;
    gtmContainerId?: string;
    gscVerificationCode?: string;
  };
  threeSettings?: {
    enabled?: boolean;
    heroOrbSpeed?: number;
    networkRotationSpeed?: number;
    particleDensity?: number;
    enableBloom?: boolean;
    respectReducedMotion?: boolean;
    mobileFallbackMode?: 'auto' | '3d' | 'image';
  };
}

export interface SiteConfigPayload {
  settings: SiteBootstrapSettings | null;
  homepage: Record<string, unknown> | null;
  menus: Array<{
    location: 'header' | 'footer' | 'mobile';
    items: NavMenuItem[] | FooterLinkItem[];
  }>;
  seo: Array<{
    path: string;
    metaTitle?: string;
    metaDescription?: string;
    robots?: string;
    canonicalUrl?: string;
    ogTitle?: string;
    ogDescription?: string;
  }>;
  threeSettings: SiteBootstrapSettings['threeSettings'] | null;
}

export interface PageBuilderDocument {
  _id?: string;
  title: string;
  slug: string;
  status: 'draft' | 'published' | 'archived';
  template?: string;
  description?: string;
  sections: Array<{
    id: string;
    type: string;
    visible?: boolean;
    data?: Record<string, unknown>;
  }>;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
  };
}

export interface BrandConfig {
  companyName: string;
  shortName: string;
  tagline: string;
  logoUrl: string | null;
  supportEmail: string;
  socialLinks: Array<{
    label: string;
    href: string;
  }>;
}

export interface ImageAssetMap {
  heroEcosystem: StaticImageData;
  scholasticaVisual: StaticImageData;
  workventoryVisual: StaticImageData;
  technologyCloud: StaticImageData;
  editorialInsights: StaticImageData;
}
