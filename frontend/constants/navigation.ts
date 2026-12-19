import type { FooterLinkItem, NavMenuItem } from '@/types';

export const DEFAULT_HEADER_MENU: NavMenuItem[] = [
  {
    id: 'nav-home',
    label: 'Home',
    href: '/',
    isVisible: true,
  },
  {
    id: 'nav-products',
    label: 'Products',
    href: '/products',
    isVisible: true,
    children: [
      {
        id: 'nav-scholastica',
        label: 'Scholastica ERP',
        href: '/products/scholastica-erp',
        description: 'Admissions, academics, attendance, online exams and fee management.',
      },
      {
        id: 'nav-workventory',
        label: 'Workventory',
        href: '/products/workventory',
        description: 'Employee records, attendance, leave, payroll and field projects.',
      },
      {
        id: 'nav-products-all',
        label: 'All Products',
        href: '/products',
        description: 'Compare our complete software platform portfolio.',
      },
    ],
  },
  {
    id: 'nav-solutions',
    label: 'Solutions',
    href: '/solutions',
    isVisible: true,
    children: [
      {
        id: 'sol-edu',
        label: 'Education Management',
        href: '/solutions/education-management',
        description: 'Unified academic, fee and campus operations for schools.',
      },
      {
        id: 'sol-workforce',
        label: 'Workforce Management',
        href: '/solutions/workforce-management',
        description: 'Attendance, leave, payroll and mobile site operations.',
      },
      {
        id: 'sol-services',
        label: 'Implementation Services',
        href: '/services',
        description: 'Rollout, migration, customisation, training and support.',
      },
    ],
  },
  {
    id: 'nav-industries',
    label: 'Industries',
    href: '/industries',
    isVisible: true,
    children: [
      {
        id: 'ind-schools',
        label: 'Schools',
        href: '/industries/education',
        description: 'End-to-end digital administration for K–12 institutions.',
      },
      {
        id: 'ind-academies',
        label: 'Educational Academies',
        href: '/industries/educational-academies',
        description: 'Multi-batch schedules, assessments and fee tracking.',
      },
      {
        id: 'ind-corporate',
        label: 'Corporate Enterprises',
        href: '/industries/corporate-enterprises',
        description: 'Standardised HR, leave and payroll workflows.',
      },
      {
        id: 'ind-smb',
        label: 'Small & Medium Businesses',
        href: '/industries/small-and-medium-businesses',
        description: 'Practical workforce software without IT overhead.',
      },
      {
        id: 'ind-services',
        label: 'Professional Services',
        href: '/industries/professional-services',
        description: 'Project coordination, leave planning and utilisation.',
      },
      {
        id: 'ind-field',
        label: 'Field Workforce',
        href: '/industries/field-workforce',
        description: 'Mobile attendance and site operations for distributed teams.',
      },
    ],
  },
  {
    id: 'nav-company',
    label: 'Company',
    href: '/about',
    isVisible: true,
    children: [
      { id: 'comp-about', label: 'About Us', href: '/about', description: 'Our product-first engineering philosophy.' },
      { id: 'comp-experience', label: 'Our Experience', href: '/our-experience', description: 'Implementation approach and industry focus.' },
      { id: 'comp-tech', label: 'Technology', href: '/technology', description: 'Cloud architecture, APIs and security practices.' },
      { id: 'comp-partners', label: 'Partners', href: '/partners', description: 'Technology, reseller and implementation ecosystem.' },
      { id: 'comp-careers', label: 'Careers', href: '/careers', description: 'Open roles in product engineering and support.' },
    ],
  },
  {
    id: 'nav-resources',
    label: 'Resources',
    href: '/blog',
    isVisible: true,
    children: [
      { id: 'res-blog', label: 'Blog & Insights', href: '/blog', description: 'Operational guides and architecture notes.' },
      { id: 'res-reviews', label: 'Customer Reviews', href: '/customer-reviews', description: 'Verified reviews and submission portal.' },
      { id: 'res-cases', label: 'Case Studies', href: '/case-studies', description: 'Approved customer deployment stories.' },
      { id: 'res-updates', label: 'Product Updates', href: '/product-updates', description: 'Platform releases and improvements.' },
      { id: 'res-faqs', label: 'FAQs', href: '/faqs', description: 'Implementation, security and pricing answers.' },
      { id: 'res-support', label: 'Support', href: '/support', description: 'Dedicated technical assistance portal.' },
    ],
  },
];

export const DEFAULT_FOOTER_LINKS: FooterLinkItem[] = [
  // Products
  { id: 'f-prod-1', label: 'Scholastica ERP', href: '/products/scholastica-erp', group: 'Products' },
  { id: 'f-prod-2', label: 'Workventory', href: '/products/workventory', group: 'Products' },
  { id: 'f-prod-3', label: 'Platform Overview', href: '/products', group: 'Products' },
  { id: 'f-prod-4', label: 'Product Updates', href: '/product-updates', group: 'Products' },
  // Solutions
  { id: 'f-sol-1', label: 'Education Management', href: '/solutions/education-management', group: 'Solutions' },
  { id: 'f-sol-2', label: 'Workforce Management', href: '/solutions/workforce-management', group: 'Solutions' },
  { id: 'f-sol-3', label: 'All Solutions', href: '/solutions', group: 'Solutions' },
  // Services
  { id: 'f-srv-1', label: 'Software Implementation', href: '/services/software-implementation', group: 'Services' },
  { id: 'f-srv-2', label: 'Product Customisation', href: '/services/product-customisation', group: 'Services' },
  { id: 'f-srv-3', label: 'Data Migration', href: '/services/data-migration', group: 'Services' },
  { id: 'f-srv-4', label: 'Training & Onboarding', href: '/services/training-and-onboarding', group: 'Services' },
  { id: 'f-srv-5', label: 'All Services', href: '/services', group: 'Services' },
  // Industries
  { id: 'f-ind-1', label: 'Schools', href: '/industries/education', group: 'Industries' },
  { id: 'f-ind-2', label: 'Educational Academies', href: '/industries/educational-academies', group: 'Industries' },
  { id: 'f-ind-3', label: 'Corporate Enterprises', href: '/industries/corporate-enterprises', group: 'Industries' },
  { id: 'f-ind-4', label: 'SMBs', href: '/industries/small-and-medium-businesses', group: 'Industries' },
  { id: 'f-ind-5', label: 'Field Workforce', href: '/industries/field-workforce', group: 'Industries' },
  // Company
  { id: 'f-comp-1', label: 'About Us', href: '/about', group: 'Company' },
  { id: 'f-comp-2', label: 'Our Experience', href: '/our-experience', group: 'Company' },
  { id: 'f-comp-3', label: 'Technology', href: '/technology', group: 'Company' },
  { id: 'f-comp-4', label: 'Partners', href: '/partners', group: 'Company' },
  { id: 'f-comp-5', label: 'Become a Partner', href: '/become-a-partner', group: 'Company' },
  { id: 'f-comp-6', label: 'Careers', href: '/careers', group: 'Company' },
  // Resources
  { id: 'f-res-1', label: 'Blog & Insights', href: '/blog', group: 'Resources' },
  { id: 'f-res-2', label: 'Customer Reviews', href: '/customer-reviews', group: 'Resources' },
  { id: 'f-res-3', label: 'Case Studies', href: '/case-studies', group: 'Resources' },
  { id: 'f-res-4', label: 'FAQs', href: '/faqs', group: 'Resources' },
  { id: 'f-res-5', label: 'Support Portal', href: '/support', group: 'Resources' },
  { id: 'f-res-6', label: 'Contact Us', href: '/contact', group: 'Resources' },
];
