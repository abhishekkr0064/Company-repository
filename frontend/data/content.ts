import type {
  BlogPost,
  CaseStudy,
  CompanyStatistic,
  FAQItem,
  JobPosting,
  ProductUpdateItem,
  TestimonialItem,
} from '@/types';

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'unifying-school-operations-with-multi-tenant-erp',
    title: 'Unifying School Operations with Multi-Tenant ERP Architecture',
    excerpt:
      'Why modern schools and multi-campus academies are replacing fragmented point tools with unified, white-label ERP platforms.',
    category: 'Education Technology',
    publishedAt: '2026-11-18',
    readTime: '5 min read',
    author: {
      name: 'AVERIQO Product Engineering',
      role: 'Architecture Team',
    },
    relatedProductSlug: 'scholastica-erp',
    keyTakeaways: [
      'Disconnected tools create reconciliation delays between admissions, attendance, and fee ledgers.',
      'Multi-tenant architecture enables white-label branding per school while centralizing updates.',
      'Role-based permissions protect student records across administrators, teachers, parents, and students.',
    ],
    content: [
      'Educational institutions manage an extraordinary range of daily workflows: student admissions, homeroom attendance, homework distribution, transport logistics, automated fee billing, and proctored examinations.',
      'When these workflows live in separate spreadsheets or disconnected software tools, administrative teams spend hours reconciling records manually. A change in student enrollment or transport allocation fails to reflect in billing, and parents receive inconsistent updates.',
      'Scholastica ERP was architected by AVERIQO TECHNOLOGIES to solve this fragmentation at the data-model level. Admissions, student profiles, attendance, fee schedules, online examinations, and parent portals operate against one shared source of truth.',
      'For school groups running multiple campuses, multi-tenant isolation paired with white-label branding ensures every institution presents its own identity while benefiting from continuous platform improvements and role-based security.',
    ],
  },
  {
    slug: 'designing-offline-first-workforce-attendance',
    title: 'Designing Offline-Resilient Workforce Attendance for Field Teams',
    excerpt:
      'How Workventory preserves verified GPS and selfie attendance punches securely on Android devices even when cellular signal drops.',
    category: 'Workforce Engineering',
    publishedAt: '2026-10-29',
    readTime: '6 min read',
    author: {
      name: 'AVERIQO Mobile Systems',
      role: 'Platform Engineering',
    },
    relatedProductSlug: 'workventory',
    keyTakeaways: [
      'Field teams frequently operate in low-connectivity zones where standard cloud-only apps fail.',
      'Workventory encrypts offline punches inside a local database tied to the Android device keystore.',
      'Original timestamps and GPS fixes upload automatically once network connectivity returns.',
    ],
    content: [
      'Workforce software often assumes uninterrupted high-speed connectivity—an assumption that breaks down on construction sites, remote logistics hubs, and transit corridors.',
      'When an attendance app blocks a punch due to poor signal, employees are forced back onto paper registers and manual corrections, creating friction for HR and payroll teams.',
      'In Workventory, the Android application is engineered for poor network connectivity. When a device goes offline, verified selfie and GPS punches are stored in an encrypted local database tied to the phone’s hardware keystore, preserving the exact capture time.',
      'As soon as connectivity is restored, queued records synchronize with the unified backend, updating manager dashboards, geo-fence alerts, and payroll calculations without manual intervention.',
    ],
  },
  {
    slug: 'role-based-access-and-audit-trails-in-enterprise-saas',
    title: 'Role-Based Access and Auditability in People & Academic Platforms',
    excerpt:
      'Why sensitive operational software demands granular server-enforced permissions and clear separation between payroll and location scope.',
    category: 'Security & Architecture',
    publishedAt: '2026-09-14',
    readTime: '4 min read',
    author: {
      name: 'AVERIQO Security Engineering',
      role: 'Platform Team',
    },
    keyTakeaways: [
      'Over-privileged admin roles increase operational risk across HR and school systems.',
      'Every API request must validate role scope and team boundaries on the server.',
      'Audit logs provide accountability for permission, payroll, and configuration updates.',
    ],
    content: [
      'Platforms managing student data, employee salaries, and work-session locations carry high responsibility. Access control cannot be an afterthought bolted onto client-side navigation.',
      'Across AVERIQO TECHNOLOGIES platforms, permissions are enforced on every server request. In Workventory, for example, six structured roles separate Super Admin, Director, GM / HR, Reporting User, Project Manager, and Employee responsibilities—ensuring payroll visibility never implicitly grants location tracking access.',
      'Every sensitive modification—from permission changes to finalized payroll runs—is recorded in an audit trail with actor and timestamp attribution, giving organizations clear operational accountability.',
    ],
  },
];

export const PRODUCT_UPDATES: ProductUpdateItem[] = [
  {
    id: 'upd-wv-offline-sync',
    productSlug: 'workventory',
    productName: 'Workventory',
    title: 'Encrypted Offline Attendance Queue & Geo-Fence Radius Alerts',
    category: 'Mobile & Operations',
    date: '2026-11-10',
    summary:
      'Enhanced Android offline storage backed by device keystore encryption along with configurable workplace radius alerts for managers.',
    highlights: [
      'Original punch timestamp preserved across offline-to-online sync',
      'Configurable geo-fence radius per project site and work location',
      'Real-time manager alerts when punches occur outside assigned perimeter',
    ],
  },
  {
    id: 'upd-sch-proctoring',
    productSlug: 'scholastica-erp',
    productName: 'Scholastica ERP',
    title: 'Live Exam Proctoring & Automated Report Card Publishing',
    category: 'Academics & Assessments',
    date: '2026-10-15',
    summary:
      'Streamlined flow connecting online examinations, live session proctoring, and digital report card generation for Parent and Student Portals.',
    highlights: [
      'Integrated live exam proctoring checks during online test windows',
      'Direct mark compilation into customizable institution report cards',
      'Role-based publication controls for academic coordinators',
    ],
  },
  {
    id: 'upd-wv-payroll-flow',
    productSlug: 'workventory',
    productName: 'Workventory',
    title: 'Five-Stage Payroll Workflow & Self-Service PDF Payslips',
    category: 'HRMS & Payroll',
    date: '2026-09-22',
    summary:
      'Structured payroll progression across draft, review, approval, finalization, and payment with instant employee PDF payslip downloads.',
    highlights: [
      'Direct sync with approved leave and attendance records',
      'Configurable salary components and statutory rules',
      'Audit trail tracking across every approval stage',
    ],
  },
];

export const JOBS: JobPosting[] = [
  {
    slug: 'senior-frontend-engineer',
    title: 'Senior Frontend Engineer (Next.js & TypeScript)',
    department: 'Product Engineering',
    location: 'Remote / Hybrid',
    employmentType: 'Full-time',
    summary:
      'Architect and refine multi-tenant web dashboards and public product experiences across AVERIQO’s software platforms.',
    responsibilities: [
      'Build accessible, responsive interfaces with Next.js App Router, React, and TypeScript.',
      'Partner with product designers to evolve shared component libraries and interactive data visualizations.',
      'Optimize Core Web Vitals, state synchronization, and client-side performance.',
    ],
    requirements: [
      'Strong proficiency in React, TypeScript, Next.js, and modern CSS / Tailwind workflows.',
      'Experience building complex B2B SaaS or ERP/HRMS data interfaces.',
      'Commitment to clean architecture, accessibility, and automated validation.',
    ],
    isOpen: true,
  },
  {
    slug: 'android-platform-engineer',
    title: 'Android Engineer (Offline-First & Kotlin)',
    department: 'Mobile Systems',
    location: 'Remote / Hybrid',
    employmentType: 'Full-time',
    summary:
      'Enhance Workventory’s Android application with resilient offline storage, GPS/camera reliability, and secure keystore encryption.',
    responsibilities: [
      'Maintain and expand offline-first synchronization engines for low-connectivity environments.',
      'Implement secure local persistence, background sync workers, and push notifications.',
      'Collaborate with backend engineers on unified REST API contracts.',
    ],
    requirements: [
      'Proven experience shipping production Android applications in Kotlin.',
      'Hands-on knowledge of encrypted local databases, location services, and background sync.',
      'Attention to battery efficiency, privacy consent flows, and device compatibility.',
    ],
    isOpen: true,
  },
  {
    slug: 'product-designer-saas',
    title: 'Product Designer (Enterprise SaaS)',
    department: 'Design',
    location: 'Remote / Hybrid',
    employmentType: 'Full-time',
    summary:
      'Design intuitive workflows across school ERP portals, workforce operations dashboards, and mobile experiences.',
    responsibilities: [
      'Own end-to-end UX flows for complex administrative tasks like payroll runs and exam management.',
      'Maintain consistent design tokens and accessible UI patterns across AVERIQO products.',
      'Conduct structured usability reviews with institutional and enterprise stakeholders.',
    ],
    requirements: [
      'Portfolio demonstrating clarity in complex B2B, ERP, or operational software.',
      'Strong command of typographic hierarchy, responsive layouts, and design systems.',
      'Ability to collaborate closely with frontend and mobile engineers.',
    ],
    isOpen: true,
  },
];

export const GLOBAL_FAQS: FAQItem[] = [
  {
    id: 'faq-product-company',
    category: 'Company',
    question: 'Is AVERIQO TECHNOLOGIES a software product company or an IT agency?',
    answer:
      'AVERIQO TECHNOLOGIES is a dedicated product-based software company. We engineer, own, and continuously improve our own SaaS platforms—Scholastica ERP and Workventory—rather than operating as a custom client-services agency.',
  },
  {
    id: 'faq-scholastica-audience',
    category: 'Scholastica ERP',
    question: 'Who is Scholastica ERP built for?',
    answer:
      'Scholastica ERP is purpose-built for schools, academies, and educational institutions seeking to unify admissions, student and teacher management, attendance, automated fee billing, online examinations with live proctoring, transport, and parent/student portals.',
  },
  {
    id: 'faq-workventory-offline',
    category: 'Workventory',
    question: 'How does Workventory work in areas with poor internet connectivity?',
    answer:
      'Workventory’s Android application records attendance punches and permitted GPS fixes locally in an encrypted database tied to the phone’s keystore. Records sync automatically with original timestamps once connectivity returns.',
  },
  {
    id: 'faq-demo',
    category: 'Onboarding',
    question: 'How can our organization schedule a product demonstration?',
    answer:
      'Use the Book a Demo page to select Scholastica ERP, Workventory, or both platforms along with your preferred date, time zone, and institutional requirements.',
  },
  {
    id: 'faq-security',
    category: 'Security',
    question: 'How is access control managed across your platforms?',
    answer:
      'Both Scholastica ERP and Workventory enforce granular role-based permissions on the server so every user—from administrators and HR managers to teachers, parents, and employees—only accesses data authorized for their role.',
  },
];

/**
 * Verified Company Statistics
 * Per company policy: hide unavailable statistics until verified figures are published via Phase 2 Admin.
 */
export const VERIFIED_STATISTICS: CompanyStatistic[] = [];

/**
 * Approved Case Studies
 * Per company policy: hide until approved case studies are published via Phase 2 Admin.
 */
export const CASE_STUDIES: CaseStudy[] = [];

/**
 * Genuine Verified Testimonials
 * Per company policy: only display genuine approved testimonials via Phase 2 Admin.
 */
export const TESTIMONIALS: TestimonialItem[] = [];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((item) => item.slug === slug);
}

export function getJobBySlug(slug: string): JobPosting | undefined {
  return JOBS.find((job) => job.slug === slug);
}
