import type { BrandConfig } from '@/types';

export const BRAND_CONFIG: BrandConfig = {
  companyName: 'AVERIQO TECHNOLOGIES',
  shortName: 'AVERIQO',
  tagline: 'Smarter Software. Simpler Operations.',
  logoUrl: null,
  supportEmail: 'contact@averiqo.com',
  socialLinks: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
    { label: 'X / Twitter', href: 'https://x.com' },
    { label: 'GitHub', href: 'https://github.com' },
  ],
};

export interface NavSubItem {
  label: string;
  description?: string;
  href: string;
}

export const SITE_NAVIGATION = {
  primary: [
    { label: 'Products', href: '/products', hasMenu: 'products' as const },
    { label: 'Solutions', href: '/solutions', hasMenu: 'solutions' as const },
    { label: 'Company', href: '/about', hasMenu: 'company' as const },
    { label: 'Resources', href: '/blog', hasMenu: 'resources' as const },
  ],
  solutions: [
    {
      label: 'Education Management',
      description: 'Unified academic, fee, and campus operations for schools.',
      href: '/solutions/education-management',
    },
    {
      label: 'School Administration',
      description: 'Admissions, multi-tenant governance, and automated billing.',
      href: '/solutions/education-management#school-administration',
    },
    {
      label: 'Human Resource Management',
      description: 'Employee profiles, leave workflows, and statutory payroll.',
      href: '/solutions/workforce-management#hrm',
    },
    {
      label: 'Workforce Management',
      description: 'Geo-fenced attendance, offline Android sync, and project sites.',
      href: '/solutions/workforce-management',
    },
  ] satisfies NavSubItem[],
  company: [
    { label: 'About Us', href: '/about', description: 'Our product-first engineering philosophy.' },
    { label: 'Our Vision', href: '/about#vision', description: 'Building dependable software platforms.' },
    { label: 'Technology', href: '/technology', description: 'Cloud architecture, security, and offline sync.' },
    { label: 'Careers', href: '/careers', description: 'Join the team engineering our platforms.' },
    { label: 'Contact Us', href: '/contact', description: 'Connect with our product specialists.' },
  ] satisfies NavSubItem[],
  resources: [
    { label: 'Insights', href: '/blog', description: 'Engineering notes and product insights.' },
    { label: 'Product Updates', href: '/product-updates', description: 'Platform releases and capability improvements.' },
    { label: 'Case Studies', href: '/case-studies', description: 'Verified customer outcomes and deployments.' },
    { label: 'FAQs', href: '/faqs', description: 'Answers on deployment, security, and onboarding.' },
    { label: 'Support', href: '/support', description: 'Technical assistance for active organizations.' },
  ] satisfies NavSubItem[],
};

export const HOME_COPY = {
  hero: {
    eyebrow: 'Software products by AVERIQO',
    headingLine1: 'Smarter Software.',
    headingLine2: 'Simpler Operations.',
    description:
      'From school administration to workforce management, AVERIQO brings people, processes and everyday operations together through purpose-built software.',
    primaryCta: { label: 'Explore Our Products', href: '/products' },
    secondaryCta: { label: 'Book a Demo', href: '/book-demo' },
  },
  intro: {
    heading: 'We build software that removes operational friction.',
    description:
      'Every institution and team runs on dozens of connected decisions each day. We design, own, and continuously evolve two focused software platforms—so schools and businesses spend less time stitching tools together and more time doing meaningful work.',
    pillars: [
      {
        index: '01',
        title: 'Product-first engineering',
        description:
          'Dedicated in-house teams investing in long-term reliability, speed, and usability across every release—never disposable one-off builds.',
      },
      {
        index: '02',
        title: 'One unified data model',
        description:
          'Admissions connect directly to fee ledgers and report cards. Attendance syncs directly into leave balances and payroll runs.',
      },
      {
        index: '03',
        title: 'Built to scale with trust',
        description:
          'Multi-tenant isolation, granular role-based permissions, and encrypted offline mobile capture ready for growing organizations.',
      },
    ],
  },
  whyAveriqo: [
    {
      index: '01',
      title: 'Purpose-built, never generic',
      description:
        'Each platform is engineered specifically for the real workflows of schools and corporate workforces rather than adapted from broad templates.',
    },
    {
      index: '02',
      title: 'Quiet, intuitive interfaces',
      description:
        'Clear navigation and restrained screens designed for administrators, teachers, HR managers, parents, and field employees.',
    },
    {
      index: '03',
      title: 'Connected workflows end to end',
      description:
        'Eliminate duplicate spreadsheets: daily attendance, fee payments, approvals, and reporting update across one shared source of truth.',
    },
    {
      index: '04',
      title: 'Multi-tenant architecture',
      description:
        'Run a single campus or coordinate dozens of branches and departments with isolated data and custom institution branding.',
    },
    {
      index: '05',
      title: 'Strict role-based access',
      description:
        'Server-enforced permissions and traceable audit logs ensure every user sees only the records authorized for their role.',
    },
    {
      index: '06',
      title: 'Continuously improving platforms',
      description:
        'Security hardening, performance upgrades, and practical feature refinements ship continuously across every active deployment.',
    },
  ],
  industries: [
    {
      name: 'Schools & K–12 Campuses',
      description: 'Admissions, daily attendance, examinations, fee billing, and parent communication under one roof.',
      productName: 'Scholastica ERP',
      productSlug: 'scholastica-erp',
      accent: 'blue' as const,
    },
    {
      name: 'Multi-branch School Groups',
      description: 'Academies and educational trusts managing isolated campuses from a unified administrative foundation.',
      productName: 'Scholastica ERP',
      productSlug: 'scholastica-erp',
      accent: 'blue' as const,
    },
    {
      name: 'Growing Businesses',
      description: 'Teams moving off spreadsheets to structured employee profiles, shift attendance, and leave workflows.',
      productName: 'Workventory',
      productSlug: 'workventory',
      accent: 'emerald' as const,
    },
    {
      name: 'Corporate Organizations',
      description: 'Multi-department companies coordinating projects, approvals, and transparent monthly payroll cycles.',
      productName: 'Workventory',
      productSlug: 'workventory',
      accent: 'emerald' as const,
    },
    {
      name: 'Distributed Field Teams',
      description: 'Operations teams needing geo-fenced check-ins and offline-resilient Android sync in low-signal areas.',
      productName: 'Workventory',
      productSlug: 'workventory',
      accent: 'emerald' as const,
    },
    {
      name: 'HR & People Operations',
      description: 'People teams automating leave balances, statutory deductions, audit trails, and downloadable payslips.',
      productName: 'Workventory',
      productSlug: 'workventory',
      accent: 'emerald' as const,
    },
  ],
  technologyLayers: [
    {
      id: 'security',
      label: 'Security Layer',
      title: 'Zero-trust access & auditability',
      description: 'Server-verified RBAC, Argon2id credentials, CSRF protection, encrypted keystores, and immutable activity logs.',
      color: '#5846E8',
    },
    {
      id: 'application',
      label: 'Application Layer',
      title: 'Unified web & mobile surfaces',
      description: 'Fast Next.js web consoles paired with offline-capable Android clients engineered for low-connectivity field work.',
      color: '#407BFF',
    },
    {
      id: 'api',
      label: 'API Layer',
      title: 'Strict REST contracts & validation',
      description: 'Schema-validated Express 5 services coordinating permissions, workflows, notifications, and multi-tenant scoping.',
      color: '#6E7BFF',
    },
    {
      id: 'data',
      label: 'Data Layer',
      title: 'Isolated multi-tenant storage',
      description: 'Structured MongoDB collections with clean indexing, transactional consistency, and strict organization separation.',
      color: '#10B981',
    },
    {
      id: 'cloud',
      label: 'Cloud Infrastructure',
      title: 'Containerized, resilient foundation',
      description: 'Dockerized deployments, reverse-proxied APIs, automated health monitoring, and predictable scaling as usage grows.',
      color: '#475569',
    },
  ],
};
