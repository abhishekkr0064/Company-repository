import {
  BlogPostModel,
  CaseStudyModel,
  EmailTemplateModel,
  FaqModel,
  HomepageConfigModel,
  JobPostingModel,
  NavigationMenuModel,
  PageModel,
  PricingPlanModel,
  ProductFeatureModel,
  ProductModel,
  ProductUpdateModel,
  RoleModel,
  SeoMetaModel,
  SiteSettingsModel,
  SolutionModel,
  StatisticModel,
  TaxonomyModel,
  TeamMemberModel,
  TestimonialModel,
} from '../models';
import {
  BLOG_POSTS_SEED,
  CASE_STUDIES_SEED,
  GLOBAL_FAQS_SEED,
  JOBS_SEED,
  PRODUCT_UPDATES_SEED,
  TESTIMONIALS_SEED,
  VERIFIED_STATISTICS_SEED,
} from './data/content';
import { PRODUCTS_SEED } from './data/products';
import { BRAND_CONFIG_SEED, HOME_COPY_SEED, SITE_NAVIGATION_SEED } from './data/site';
import { SOLUTIONS_SEED } from './data/solutions';

let seeded = false;

export const DEFAULT_ROLES = [
  {
    name: 'Super Admin',
    slug: 'super_admin',
    description: 'Full unrestricted access across all CMS, CRM, security, and user role settings.',
    permissions: ['*'],
    isSystem: true,
  },
  {
    name: 'Admin',
    slug: 'admin',
    description: 'Manage products, website pages, CRM leads, demos, content, and settings.',
    permissions: [
      'dashboard:read',
      'pages:*',
      'products:*',
      'solutions:*',
      'crm:*',
      'content:*',
      'careers:*',
      'media:*',
      'seo:*',
      'analytics:read',
      'settings:read',
      'settings:write',
    ],
    isSystem: true,
  },
  {
    name: 'Editor',
    slug: 'editor',
    description: 'Author and manage blogs, pages, case studies, FAQs, product updates, and media.',
    permissions: ['dashboard:read', 'pages:*', 'content:*', 'media:*', 'seo:read'],
    isSystem: true,
  },
  {
    name: 'HR Manager',
    slug: 'hr_manager',
    description: 'Manage careers, job applications, and team directory.',
    permissions: ['dashboard:read', 'careers:*', 'content:read'],
    isSystem: true,
  },
  {
    name: 'Sales Manager',
    slug: 'sales_manager',
    description: 'Manage demo requests, contact enquiries, and lead pipelines.',
    permissions: ['dashboard:read', 'crm:*'],
    isSystem: true,
  },
  {
    name: 'Viewer',
    slug: 'viewer',
    description: 'Read-only access to dashboard metrics and reports.',
    permissions: ['dashboard:read', 'analytics:read'],
    isSystem: true,
  },
];

export async function ensureSeedData(): Promise<void> {
  if (seeded) return;

  const roleCount = await RoleModel.countDocuments();
  if (roleCount === 0) {
    await RoleModel.insertMany(DEFAULT_ROLES);
  }

  const productCount = await ProductModel.countDocuments();
  if (productCount === 0) {
    await ProductModel.insertMany(
      PRODUCTS_SEED.map((p, idx) => ({
        ...p,
        status: 'published',
        sortOrder: idx,
      }))
    );

    const featureDocs = PRODUCTS_SEED.flatMap((p) =>
      p.features.map((feat, idx) => ({
        productSlug: p.slug,
        title: feat,
        description: `${feat} engineered natively inside ${p.name}.`,
        category: idx < 6 ? 'Core Platform' : idx < 12 ? 'Operations & Portals' : 'Architecture & Governance',
        iconName: 'CheckCircle2',
        isHighlighted: idx < 8,
        sortOrder: idx,
      }))
    );
    await ProductFeatureModel.insertMany(featureDocs);

    await PricingPlanModel.insertMany([
      {
        productSlug: 'scholastica-erp',
        name: 'Single Campus Institutional',
        badge: 'Schools & Academies',
        billingModel: 'Annual Per-Student Licensing',
        priceLabel: 'Custom Institutional Quote',
        features: [
          'Student & Admission Management',
          'Automated Fee Billing & Parent Portal',
          'Attendance, Homework & Report Cards',
          'Role-Based Permissions',
        ],
        ctaLabel: 'Request Quote',
        ctaHref: '/book-demo?product=scholastica-erp',
        isHighlighted: false,
        status: 'published',
        sortOrder: 0,
      },
      {
        productSlug: 'scholastica-erp',
        name: 'Multi-Campus White-Label',
        badge: 'School Groups',
        billingModel: 'Multi-Tenant Enterprise Agreement',
        priceLabel: 'Custom Multi-Campus Quote',
        features: [
          'Multi-Tenant Architecture across branches',
          'White-Label Institution Branding',
          'Online Examinations & Live Proctoring',
          'Transport Management & Executive Analytics',
        ],
        ctaLabel: 'Schedule Walkthrough',
        ctaHref: '/book-demo?product=scholastica-erp',
        isHighlighted: true,
        status: 'published',
        sortOrder: 1,
      },
      {
        productSlug: 'workventory',
        name: 'Growth Workforce',
        badge: 'Teams & SMEs',
        billingModel: 'Per Active Employee Seat',
        priceLabel: 'Custom Workforce Quote',
        features: [
          'Employee Directory & Profiles',
          'Web Dashboard & Android Application',
          'Selfie, GPS & Offline Punch Sync',
          'Leave Workflows & Payroll Runs',
        ],
        ctaLabel: 'Book Workventory Demo',
        ctaHref: '/book-demo?product=workventory',
        isHighlighted: false,
        status: 'published',
        sortOrder: 0,
      },
      {
        productSlug: 'workventory',
        name: 'Enterprise Operations',
        badge: 'Distributed Teams',
        billingModel: 'Enterprise Multi-Site Licensing',
        priceLabel: 'Custom Enterprise Quote',
        features: [
          'Unlimited Geo-Fenced Project Sites',
          'Six-Tier Built-In RBAC & Audit Logs',
          'Bulk Employee Onboarding & Statutory Payroll',
          'Dedicated Onboarding & Priority SLA',
        ],
        ctaLabel: 'Talk to Sales',
        ctaHref: '/book-demo?product=workventory',
        isHighlighted: true,
        status: 'published',
        sortOrder: 1,
      },
    ]);
  }

  if ((await SolutionModel.countDocuments()) === 0) {
    await SolutionModel.insertMany(
      SOLUTIONS_SEED.map((s, idx) => ({ ...s, status: 'published', sortOrder: idx }))
    );
  }

  if ((await HomepageConfigModel.countDocuments()) === 0) {
    await HomepageConfigModel.create({
      key: 'default',
      hero: {
        eyebrow: HOME_COPY_SEED.hero.eyebrow,
        headingLine1: HOME_COPY_SEED.hero.headingLine1,
        headingLine2: HOME_COPY_SEED.hero.headingLine2,
        description: HOME_COPY_SEED.hero.description,
        primaryCtaLabel: HOME_COPY_SEED.hero.primaryCta.label,
        primaryCtaHref: HOME_COPY_SEED.hero.primaryCta.href,
        secondaryCtaLabel: HOME_COPY_SEED.hero.secondaryCta.label,
        secondaryCtaHref: HOME_COPY_SEED.hero.secondaryCta.href,
      },
      intro: {
        heading: HOME_COPY_SEED.intro.heading,
        description: HOME_COPY_SEED.intro.description,
        pillars: HOME_COPY_SEED.intro.pillars,
      },
      whyAveriqo: HOME_COPY_SEED.whyAveriqo,
      industries: HOME_COPY_SEED.industries,
      technologyHighlights: HOME_COPY_SEED.technologyHighlights,
    });
  }

  if ((await NavigationMenuModel.countDocuments()) === 0) {
    await NavigationMenuModel.insertMany([
      {
        location: 'header',
        items: SITE_NAVIGATION_SEED.primary.map((item, idx) => ({
          id: `nav-${idx + 1}`,
          label: item.label,
          href: item.href,
          hasMenu: 'hasMenu' in item && item.hasMenu ? item.hasMenu : '',
          children:
            'hasMenu' in item && item.hasMenu === 'products'
              ? SITE_NAVIGATION_SEED.products.map((c, ci) => ({ id: `np-${ci + 1}`, ...c }))
              : 'hasMenu' in item && item.hasMenu === 'solutions'
              ? SITE_NAVIGATION_SEED.solutions.map((c, ci) => ({ id: `ns-${ci + 1}`, ...c }))
              : 'hasMenu' in item && item.hasMenu === 'company'
              ? SITE_NAVIGATION_SEED.company.map((c, ci) => ({ id: `nc-${ci + 1}`, ...c }))
              : 'hasMenu' in item && item.hasMenu === 'resources'
              ? SITE_NAVIGATION_SEED.resources.map((c, ci) => ({ id: `nr-${ci + 1}`, ...c }))
              : [],
        })),
      },
      {
        location: 'footer_company',
        items: SITE_NAVIGATION_SEED.company.map((item, idx) => ({
          id: `fc-${idx + 1}`,
          label: item.label,
          href: item.href,
          description: item.description || '',
        })),
      },
      {
        location: 'footer_resources',
        items: SITE_NAVIGATION_SEED.resources.map((item, idx) => ({
          id: `fr-${idx + 1}`,
          label: item.label,
          href: item.href,
          description: item.description || '',
        })),
      },
    ]);
  }

  if ((await PageModel.countDocuments()) === 0) {
    await PageModel.insertMany([
      {
        title: 'About Us',
        slug: 'about',
        status: 'published',
        template: 'standard',
        description: 'Our product-first engineering philosophy at AVERIQO TECHNOLOGIES.',
        sections: [
          {
            id: 'about-hero',
            type: 'Hero',
            visible: true,
            data: {
              eyebrow: 'About AVERIQO TECHNOLOGIES',
              heading: 'Engineering Dependable Software Platforms.',
              subheading:
                'We build long-term software products for schools and corporate workforces rather than one-off agency deliverables.',
            },
          },
          {
            id: 'about-mission',
            type: 'TextBlock',
            visible: true,
            data: {
              heading: 'Our Vision & Engineering Discipline',
              body: 'Every AVERIQO platform combines structured workflows, role-based security, and resilient offline/cloud synchronization.',
            },
          },
        ],
        seo: {
          metaTitle: 'About AVERIQO TECHNOLOGIES — Product Engineering',
          metaDescription: 'Learn about our mission building Scholastica ERP and Workventory.',
        },
        publishedAt: new Date(),
      },
      {
        title: 'Enterprise Deployment Architecture',
        slug: 'enterprise-architecture',
        status: 'published',
        template: 'builder',
        description: 'Custom CMS page managed with the Drag-and-Drop Page Builder.',
        sections: [
          {
            id: 'ent-hero',
            type: 'Hero',
            visible: true,
            data: {
              eyebrow: 'Enterprise Ready',
              heading: 'Isolated Multi-Tenancy & Audit Governance',
              subheading:
                'Designed for school groups and multi-location corporate organizations requiring strict data boundaries.',
              ctaLabel: 'Book an Architecture Demo',
              ctaHref: '/book-demo',
            },
          },
          {
            id: 'ent-features',
            type: 'FeaturesGrid',
            visible: true,
            data: {
              heading: 'Core Infrastructure Pillars',
              items: [
                { title: 'Tenant Isolation', description: 'Dedicated organizational workspaces and white-label controls.' },
                { title: 'Argon2id & RBAC', description: 'Zero-trust server enforcement on every endpoint and export.' },
                { title: 'Offline Android Sync', description: 'Encrypted keystore queues preserve attendance in low-connectivity zones.' },
              ],
            },
          },
        ],
        seo: {
          metaTitle: 'Enterprise Deployment Architecture | AVERIQO TECHNOLOGIES',
          metaDescription: 'Explore multi-tenant cloud and offline architecture across AVERIQO platforms.',
        },
        publishedAt: new Date(),
      },
    ]);
  }

  if ((await BlogPostModel.countDocuments()) === 0) {
    await BlogPostModel.insertMany(
      BLOG_POSTS_SEED.map((b) => ({
        ...b,
        contentHtml: b.content.map((p) => `<p>${p}</p>`).join('\n'),
        tags: [b.category, b.relatedProductSlug || 'platform'].filter(Boolean),
        status: 'published',
      }))
    );

    await TaxonomyModel.insertMany([
      { kind: 'category', name: 'Architecture', slug: 'architecture', description: 'Multi-tenant & cloud architecture notes.' },
      { kind: 'category', name: 'Mobile Engineering', slug: 'mobile-engineering', description: 'Android offline keystore & sync engineering.' },
      { kind: 'category', name: 'Product Design', slug: 'product-design', description: 'Workflow clarity across ERP and HRMS.' },
      { kind: 'tag', name: 'Scholastica ERP', slug: 'scholastica-erp', description: 'School ERP updates and guides.' },
      { kind: 'tag', name: 'Workventory', slug: 'workventory', description: 'HRMS and workforce management.' },
      { kind: 'tag', name: 'Security', slug: 'security', description: 'RBAC, encryption, and compliance.' },
    ]);
  }

  if ((await CaseStudyModel.countDocuments()) === 0 && CASE_STUDIES_SEED.length > 0) {
    await CaseStudyModel.insertMany(CASE_STUDIES_SEED.map((c) => ({ ...c, status: 'published', approved: true })));
  }

  if ((await TestimonialModel.countDocuments()) === 0 && TESTIMONIALS_SEED.length > 0) {
    await TestimonialModel.insertMany(TESTIMONIALS_SEED.map((t) => ({ ...t, status: 'published' })));
  }

  if ((await FaqModel.countDocuments()) === 0) {
    await FaqModel.insertMany(
      GLOBAL_FAQS_SEED.map((f, idx) => ({ ...f, sortOrder: idx, status: 'published' }))
    );
  }

  if ((await ProductUpdateModel.countDocuments()) === 0) {
    await ProductUpdateModel.insertMany(
      PRODUCT_UPDATES_SEED.map((u) => ({ ...u, version: 'v2.4', status: 'published' }))
    );
  }

  if ((await StatisticModel.countDocuments()) === 0 && VERIFIED_STATISTICS_SEED.length > 0) {
    await StatisticModel.insertMany(
      VERIFIED_STATISTICS_SEED.map((s, idx) => ({ ...s, sortOrder: idx }))
    );
  }

  if ((await JobPostingModel.countDocuments()) === 0) {
    await JobPostingModel.insertMany(JOBS_SEED);
  }

  if ((await TeamMemberModel.countDocuments()) === 0) {
    await TeamMemberModel.insertMany([
      {
        name: 'Arjun Deshmukh',
        role: 'Head of Platform Architecture',
        department: 'Engineering',
        bio: 'Leads multi-tenant infrastructure, RBAC security, and backend scalability across AVERIQO platforms.',
        isLeadership: true,
        status: 'published',
        sortOrder: 0,
      },
      {
        name: 'Meera Krishnan',
        role: 'Director of Product Engineering',
        department: 'Product',
        bio: 'Oversees Scholastica ERP academic workflows, assessment proctoring, and parent portal clarity.',
        isLeadership: true,
        status: 'published',
        sortOrder: 1,
      },
      {
        name: 'Kabir Malhotra',
        role: 'Lead Mobile & Sync Engineer',
        department: 'Mobile',
        bio: 'Architects Workventory Android offline keystore storage, geo-fencing, and telemetry resilience.',
        isLeadership: true,
        status: 'published',
        sortOrder: 2,
      },
    ]);
  }

  if ((await EmailTemplateModel.countDocuments()) === 0) {
    await EmailTemplateModel.insertMany([
      {
        key: 'demo_confirmation',
        name: 'Demo Request Confirmation',
        subject: 'Your AVERIQO Demo Request ({{referenceId}}) is Confirmed',
        htmlBody:
          '<h2>Thank you, {{name}}</h2><p>We received your demo request for <strong>{{product}}</strong> on <strong>{{date}}</strong> ({{timeZone}}).</p><p>Reference ID: <code>{{referenceId}}</code></p>',
        variables: ['name', 'product', 'date', 'timeZone', 'referenceId'],
      },
      {
        key: 'contact_acknowledgement',
        name: 'Contact Enquiry Acknowledgement',
        subject: 'We received your message ({{referenceId}}) — AVERIQO TECHNOLOGIES',
        htmlBody:
          '<h2>Hello {{name}}</h2><p>Thank you for contacting AVERIQO TECHNOLOGIES regarding <strong>{{topic}}</strong>. Our team will respond shortly.</p><p>Reference ID: <code>{{referenceId}}</code></p>',
        variables: ['name', 'topic', 'referenceId'],
      },
      {
        key: 'application_received',
        name: 'Job Application Received',
        subject: 'Application Received for {{role}} — AVERIQO Careers',
        htmlBody:
          '<h2>Thank you for applying, {{name}}</h2><p>Your application for <strong>{{role}}</strong> has been logged under reference <code>{{referenceId}}</code>.</p>',
        variables: ['name', 'role', 'referenceId'],
      },
      {
        key: 'password_reset',
        name: 'Admin Password Reset',
        subject: 'Reset your AVERIQO Admin Password',
        htmlBody:
          '<h2>Password Reset Request</h2><p>Use the link below within 30 minutes to reset your password:</p><p><a href="{{resetUrl}}">Reset Admin Password</a></p>',
        variables: ['resetUrl'],
      },
    ]);
  }

  if ((await SeoMetaModel.countDocuments()) === 0) {
    await SeoMetaModel.insertMany([
      {
        path: '/',
        title: `${BRAND_CONFIG_SEED.companyName} — ${BRAND_CONFIG_SEED.tagline}`,
        description:
          'Product-driven technology company developing Scholastica ERP for schools and Workventory for workforce management.',
        keywords: ['AVERIQO TECHNOLOGIES', 'Scholastica ERP', 'Workventory', 'School ERP', 'HRMS'],
        robots: 'index, follow',
      },
      {
        path: '/products/scholastica-erp',
        title: 'Scholastica ERP — One Platform to Manage Your Entire School',
        description:
          'Multi-tenant school ERP for admissions, attendance, automated billing, online exams with live proctoring, and parent-student portals.',
        keywords: ['Scholastica ERP', 'School Management ERP', 'Online Exam Proctoring'],
        robots: 'index, follow',
      },
      {
        path: '/products/workventory',
        title: 'Workventory — Smarter Workforce Management, All in One Place',
        description:
          'Enterprise HRMS and workforce operations with web dashboard, Android app, offline sync, leave workflows, and payroll.',
        keywords: ['Workventory', 'HRMS Software', 'Workforce Management Android'],
        robots: 'index, follow',
      },
    ]);
  }

  if ((await SiteSettingsModel.countDocuments()) === 0) {
    await SiteSettingsModel.create({
      key: 'default',
      companyName: BRAND_CONFIG_SEED.companyName,
      shortName: BRAND_CONFIG_SEED.shortName,
      tagline: BRAND_CONFIG_SEED.tagline,
      supportEmail: BRAND_CONFIG_SEED.supportEmail,
      socialLinks: BRAND_CONFIG_SEED.socialLinks,
    });
  }

  seeded = true;
}

export function resetSeedFlag(): void {
  seeded = false;
}
