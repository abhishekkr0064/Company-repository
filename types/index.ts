import type { StaticImageData } from 'next/image';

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

export interface ProductData {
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
  faqs: ProductFAQ[];
  relatedBlogSlugs: string[];
  heroImageKey: 'scholastica' | 'workventory';
  videoNote?: string;
}

export interface SolutionData {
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
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readTime: string;
  author: {
    name: string;
    role: string;
  };
  relatedProductSlug?: string;
  content: string[];
  keyTakeaways: string[];
}

export interface CaseStudy {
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
}

export interface ProductUpdateItem {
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
  slug: string;
  title: string;
  department: string;
  location: string;
  employmentType: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  isOpen: boolean;
}

export interface CompanyStatistic {
  id: string;
  label: string;
  value: number;
  suffix?: string;
  unit?: string;
  verified: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  organization: string;
  productName: string;
  verified: boolean;
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface BrandConfig {
  companyName: string;
  shortName: string;
  tagline: string;
  logoUrl: string | null; // Replaceable via Phase 2 admin panel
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
  technologyArchitecture: StaticImageData;
  editorialCover: StaticImageData;
}
