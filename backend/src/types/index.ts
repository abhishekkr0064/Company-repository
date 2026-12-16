import type { Request } from 'express';

export interface AuthenticatedAdmin {
  userId: string;
  email: string;
  name: string;
  roleSlug: string;
  roleName: string;
  permissions: string[];
  sessionId: string;
}

export interface AuthedRequest extends Request {
  admin?: AuthenticatedAdmin;
}

export interface SeedBrandConfig {
  companyName: string;
  shortName: string;
  tagline: string;
  logoUrl: string | null;
  supportEmail: string;
  socialLinks: Array<{ label: string; href: string }>;
}

export interface SeedNavSubItem {
  label: string;
  description?: string;
  href: string;
}

export interface SeedProduct {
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
  themeKey: 'scholastica' | 'workventory' | 'averiqo';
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
  userRoles: Array<{ role: string; scope: string }>;
  benefits: Array<{ title: string; description: string }>;
  implementationProcess: Array<{ phase: string; title: string; description: string }>;
  interactiveModules: Array<{
    id: string;
    tabLabel: string;
    title: string;
    summary: string;
    metrics: Array<{ label: string; value: string; detail: string }>;
    rows: Array<{ primary: string; secondary: string; status: string; value: string }>;
  }>;
  pricingSummary: { model: string; note: string };
  faqs: Array<{ question: string; answer: string }>;
  relatedBlogSlugs: string[];
  heroImageKey: 'scholastica' | 'workventory';
}

export interface SeedSolution {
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
  outcomes: Array<{ title: string; detail: string }>;
}
