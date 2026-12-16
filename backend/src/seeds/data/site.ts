export const BRAND_CONFIG_SEED = {
  companyName: 'AVERIQO TECHNOLOGIES',
  shortName: 'AVERIQO',
  tagline: 'Intelligent Products. Limitless Possibilities.',
  supportEmail: 'contact@averiqo.com',
  socialLinks: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
    { label: 'X / Twitter', href: 'https://x.com' },
    { label: 'GitHub', href: 'https://github.com' },
  ],
};

export interface NavSubItemSeed {
  id?: string;
  label: string;
  description?: string;
  href: string;
}

export const SITE_NAVIGATION_SEED = {
  primary: [
    { label: 'Products', href: '/products', hasMenu: 'products' as const },
    { label: 'Solutions', href: '/solutions', hasMenu: 'solutions' as const },
    { label: 'Company', href: '/about', hasMenu: 'company' as const },
    { label: 'Resources', href: '/blog', hasMenu: 'resources' as const },
    { label: 'Contact', href: '/contact' },
  ],
  products: [
    {
      label: 'Scholastica ERP',
      description: 'One platform to manage admissions, academics, fees, and exams.',
      href: '/products/scholastica-erp',
    },
    {
      label: 'Workventory',
      description: 'Smarter HRMS, geo-fenced attendance, offline Android sync, and payroll.',
      href: '/products/workventory',
    },
  ] satisfies NavSubItemSeed[],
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
  ] satisfies NavSubItemSeed[],
  company: [
    { label: 'About Us', href: '/about', description: 'Our product-first engineering philosophy.' },
    { label: 'Our Vision', href: '/about#vision', description: 'Building dependable software platforms.' },
    { label: 'Technology', href: '/technology', description: 'Cloud architecture, security, and offline sync.' },
    { label: 'Careers', href: '/careers', description: 'Join the team engineering our platforms.' },
    { label: 'Contact Us', href: '/contact', description: 'Connect with our product specialists.' },
  ] satisfies NavSubItemSeed[],
  resources: [
    { label: 'Blog', href: '/blog', description: 'Engineering notes and product insights.' },
    { label: 'Product Updates', href: '/product-updates', description: 'Platform releases and capability improvements.' },
    { label: 'Case Studies', href: '/case-studies', description: 'Verified customer outcomes and deployments.' },
    { label: 'FAQs', href: '/faqs', description: 'Answers on deployment, security, and onboarding.' },
    { label: 'Support', href: '/support', description: 'Technical assistance for active organizations.' },
  ] satisfies NavSubItemSeed[],
};

export const HOME_COPY_SEED = {
  hero: {
    eyebrow: 'Product-Driven Technology Company',
    headingLine1: 'Intelligent Products.',
    headingLine2: 'Limitless Possibilities.',
    description:
      'AVERIQO TECHNOLOGIES builds intelligent software products that simplify school administration, workforce management and everyday business operations.',
    primaryCta: { label: 'Explore Our Products', href: '/products' },
    secondaryCta: { label: 'Book a Demo', href: '/book-demo' },
  },
  intro: {
    heading: 'We Build Software That Makes Work Simpler.',
    description:
      'At AVERIQO TECHNOLOGIES, we develop software products that bring people, processes and information together. Our platforms help educational institutions and businesses manage everyday operations with greater clarity and control.',
    pillars: [
      {
        index: '01',
        title: 'Product Innovation',
        description:
          'Dedicated in-house engineering teams focused continuously on usability, reliability, and long-term platform depth rather than one-off client builds.',
      },
      {
        index: '02',
        title: 'Connected Operations',
        description:
          'Every module shares a unified data model—from admissions and fee ledgers in schools to attendance, leave, and payroll across distributed teams.',
      },
      {
        index: '03',
        title: 'Scalable Technology',
        description:
          'Multi-tenant architecture, strict role-based permissions, and resilient mobile connectivity engineered to perform consistently as organizations grow.',
      },
    ],
  },
  whyAveriqo: [
    {
      title: 'Purpose-Built Products',
      description:
        'Each platform is crafted specifically for the operational realities of schools and corporate workforces—never generic templates.',
      span: 'lg:col-span-2',
    },
    {
      title: 'Intuitive User Experience',
      description:
        'Clean interfaces designed for administrators, teachers, HR managers, parents, and field employees alike.',
      span: 'lg:col-span-1',
    },
    {
      title: 'Connected Workflows',
      description:
        'Attendance updates feed payroll and academic reporting automatically, eliminating duplicate manual entry.',
      span: 'lg:col-span-1',
    },
    {
      title: 'Scalable Architecture',
      description:
        'Multi-tenant, white-label ready foundations built to support single campuses or multi-branch enterprises.',
      span: 'lg:col-span-2',
    },
    {
      title: 'Role-Based Access',
      description:
        'Granular server-enforced permissions ensure every user sees exactly what their role authorizes—nothing more.',
      span: 'lg:col-span-1',
    },
    {
      title: 'Continuous Product Improvement',
      description:
        'Ongoing platform updates, security hardening, and feature refinements delivered across all active deployments.',
      span: 'lg:col-span-2',
    },
  ],
  industries: [
    {
      name: 'Schools',
      description: 'K-12 campuses digitizing admissions, attendance, exams, fees, and parent communication.',
      productSlug: 'scholastica-erp',
    },
    {
      name: 'Educational Institutions',
      description: 'Academies and multi-branch school groups operating on multi-tenant, white-label ERP.',
      productSlug: 'scholastica-erp',
    },
    {
      name: 'Small Businesses',
      description: 'Growing organizations replacing spreadsheets with unified attendance, leave, and payroll.',
      productSlug: 'workventory',
    },
    {
      name: 'Corporate Companies',
      description: 'Structured multi-department teams managing projects, shifts, and transparent approvals.',
      productSlug: 'workventory',
    },
    {
      name: 'Enterprises',
      description: 'Distributed operations requiring geo-fenced sites, audit trails, and role-based governance.',
      productSlug: 'workventory',
    },
    {
      name: 'HR Departments',
      description: 'People operations teams automating leave balances, statutory payroll runs, and PDF payslips.',
      productSlug: 'workventory',
    },
  ],
  technologyHighlights: [
    {
      title: 'Cloud-Based Software',
      description: 'Web dashboards and mobile clients synchronized against a unified backend source of truth.',
    },
    {
      title: 'Modern Architecture',
      description: 'Modular multi-tenant application design supporting isolated data and custom institution branding.',
    },
    {
      title: 'Workflow Automation',
      description: 'Automated billing cycles, exam scheduling, leave carry-forwards, and structured payroll runs.',
    },
    {
      title: 'Data Insights',
      description: 'Operational reports across attendance, fee collections, academic progress, and workforce hours.',
    },
    {
      title: 'Mobile Accessibility',
      description: 'Dedicated Android support engineered with encrypted local storage for poor-network environments.',
    },
    {
      title: 'Secure Application Design',
      description: 'Server-verified permissions, device keystore encryption, and traceable administrative audit logs.',
    },
  ],
};
