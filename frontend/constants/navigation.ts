import type { FooterLinkItem, NavMenuItem } from '@/types';

export const DEFAULT_HEADER_MENU: NavMenuItem[] = [
  { id: 'nav-home', label: 'Home', href: '/', isVisible: true },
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
        description: 'Multi-tenant school ERP, admissions, billing, and proctored exams.',
      },
      {
        id: 'nav-workventory',
        label: 'Workventory',
        href: '/products/workventory',
        description: 'HRMS, geo-fenced attendance, offline Android sync, and 5-stage payroll.',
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
        description: 'Unified academic, fee, and campus operations for schools.',
      },
      {
        id: 'sol-workforce',
        label: 'Workforce Management',
        href: '/solutions/workforce-management',
        description: 'Geo-fenced attendance, offline Android sync, and project sites.',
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
      { id: 'comp-tech', label: 'Technology', href: '/technology', description: 'Multi-tenant cloud & offline cryptography.' },
      { id: 'comp-careers', label: 'Careers', href: '/careers', description: 'Open roles in product engineering.' },
      { id: 'comp-contact', label: 'Contact', href: '/contact', description: 'Speak with our specialists.' },
    ],
  },
  {
    id: 'nav-resources',
    label: 'Resources',
    href: '/blog',
    isVisible: true,
    children: [
      { id: 'res-blog', label: 'Blog & Insights', href: '/blog', description: 'Architecture notes & guides.' },
      { id: 'res-updates', label: 'Product Updates', href: '/product-updates', description: 'Platform releases & changelogs.' },
      { id: 'res-cases', label: 'Case Studies', href: '/case-studies', description: 'Verified institutional deployments.' },
      { id: 'res-faqs', label: 'FAQs', href: '/faqs', description: 'Deployment, security & pricing clarity.' },
      { id: 'res-support', label: 'Support', href: '/support', description: 'Technical support portal.' },
    ],
  },
];

export const DEFAULT_FOOTER_LINKS: FooterLinkItem[] = [
  { id: 'f-1', label: 'Scholastica ERP', href: '/products/scholastica-erp', group: 'Products' },
  { id: 'f-2', label: 'Workventory', href: '/products/workventory', group: 'Products' },
  { id: 'f-3', label: 'Platform Overview', href: '/products', group: 'Products' },
  { id: 'f-4', label: 'Education Management', href: '/solutions/education-management', group: 'Solutions' },
  { id: 'f-5', label: 'Workforce Management', href: '/solutions/workforce-management', group: 'Solutions' },
  { id: 'f-6', label: 'About Us', href: '/about', group: 'Company' },
  { id: 'f-7', label: 'Technology', href: '/technology', group: 'Company' },
  { id: 'f-8', label: 'Careers', href: '/careers', group: 'Company' },
  { id: 'f-9', label: 'Contact', href: '/contact', group: 'Company' },
  { id: 'f-10', label: 'Insights Blog', href: '/blog', group: 'Resources' },
  { id: 'f-11', label: 'Case Studies', href: '/case-studies', group: 'Resources' },
  { id: 'f-12', label: 'Product Updates', href: '/product-updates', group: 'Resources' },
  { id: 'f-13', label: 'FAQs', href: '/faqs', group: 'Resources' },
  { id: 'f-14', label: 'Support Desk', href: '/support', group: 'Resources' },
];
