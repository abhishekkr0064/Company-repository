import type {
  HeroSlide,
  ImplementationStage,
  IndustryProfile,
  PartnerCategory,
  SecurityCapability,
  ServiceOffering,
  SliderAnimationSettings,
  WhyChooseItem,
} from '@/types';

export const DEFAULT_SLIDER_ANIMATION_SETTINGS: SliderAnimationSettings = {
  autoplayEnabled: true,
  heroAutoplayMs: 6000,
  logoMarqueeSpeedSec: 34,
  transitionDurationMs: 550,
  respectReducedMotion: true,
  pauseOnHover: true,
};

export const INITIAL_HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-company-intro',
    eyebrow: 'AVERIQO TECHNOLOGIES',
    heading: 'Smarter Software. Simpler Operations.',
    description:
      'We build connected software products that help schools, businesses and growing organisations manage people, processes and everyday operations more efficiently.',
    primaryCta: { label: 'Explore Our Products', href: '/products', variant: 'primary' },
    secondaryCta: { label: 'Book a Demo', href: '/book-demo', variant: 'secondary' },
    desktopImage: '/images/hero-ecosystem.jpg',
    mobileImage: '/images/hero-ecosystem.jpg',
    imageAlt: 'AVERIQO connected software ecosystem presentation',
    themeVariant: 'lavender',
    accentColor: '#5846E8',
    showDashboardOverlay: true,
    displayOrder: 1,
    isVisible: true,
    publicationStatus: 'published',
  },
  {
    id: 'slide-scholastica-erp',
    eyebrow: 'EDUCATION MANAGEMENT SOFTWARE',
    heading: 'Your Entire School. One Connected Platform.',
    description:
      'Simplify admissions, attendance, examinations, fee management and parent communication with Scholastica ERP.',
    highlights: [
      'Student Management',
      'Academic Management',
      'Attendance',
      'Online Examinations',
      'Fee Management',
    ],
    primaryCta: {
      label: 'Explore Scholastica ERP',
      href: '/products/scholastica-erp',
      variant: 'primary',
    },
    secondaryCta: {
      label: 'Request a Demo',
      href: '/book-demo?product=scholastica-erp',
      variant: 'secondary',
    },
    desktopImage: '/images/scholastica-platform.jpg',
    mobileImage: '/images/scholastica-platform.jpg',
    imageAlt: 'Scholastica ERP school management platform workspace',
    themeVariant: 'blue',
    accentColor: '#2563EB',
    productSlug: 'scholastica-erp',
    productWebsiteUrl: 'https://scholastica-erp-in85.vercel.app/',
    showDashboardOverlay: false,
    displayOrder: 2,
    isVisible: true,
    publicationStatus: 'published',
  },
  {
    id: 'slide-workventory',
    eyebrow: 'WORKFORCE MANAGEMENT SOFTWARE',
    heading: 'Your People. Your Processes. One Platform.',
    description:
      'Manage employees, attendance, leave, payroll and projects through a connected workforce management solution.',
    highlights: [
      'Employee Management',
      'Attendance and Leave',
      'Payroll',
      'Projects',
      'Mobile Accessibility',
    ],
    primaryCta: {
      label: 'Explore Workventory',
      href: '/products/workventory',
      variant: 'primary',
    },
    secondaryCta: {
      label: 'Schedule a Demo',
      href: '/book-demo?product=workventory',
      variant: 'secondary',
    },
    desktopImage: '/images/workventory-platform.jpg',
    mobileImage: '/images/workventory-platform.jpg',
    imageAlt: 'Workventory workforce management platform workspace',
    themeVariant: 'emerald',
    accentColor: '#059669',
    productSlug: 'workventory',
    productWebsiteUrl: 'https://workventory-frontend.vercel.app/',
    showDashboardOverlay: false,
    displayOrder: 3,
    isVisible: true,
    publicationStatus: 'published',
  },
  {
    id: 'slide-business-automation',
    eyebrow: 'CONNECTED OPERATIONS',
    heading: 'Less Manual Work. More Time to Grow.',
    description:
      'Connect everyday workflows, simplify administration and give your teams better visibility into business operations.',
    primaryCta: { label: 'Explore Solutions', href: '/solutions', variant: 'primary' },
    secondaryCta: { label: 'Talk to Our Team', href: '/contact', variant: 'secondary' },
    desktopImage: '/images/technology-cloud.jpg',
    mobileImage: '/images/technology-cloud.jpg',
    imageAlt: 'Connected business operations and cloud platform infrastructure',
    themeVariant: 'slate',
    accentColor: '#101828',
    showDashboardOverlay: false,
    displayOrder: 4,
    isVisible: true,
    publicationStatus: 'published',
  },
];

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    slug: 'software-implementation',
    indexLabel: '01',
    name: 'Software Implementation',
    iconName: 'Settings2',
    imageUrl: '/images/hero-ecosystem.jpg',
    shortDescription:
      'Structured rollout planning, workspace configuration and guided deployment for schools and enterprises.',
    detailedDescription:
      'We work closely with school leaders, HR heads and operations managers to configure Scholastica ERP or Workventory around real organisational workflows. Every deployment follows clear milestones, role mapping and go-live validation.',
    keyBenefits: [
      'Dedicated onboarding blueprint aligned with academic or payroll cycles',
      'Clean role-based permission setup for leadership, staff and end users',
      'Staged verification checkpoints before production rollout',
    ],
    deliverables: [
      'Discovery and workflow mapping workshop',
      'Configured production workspace and user roles',
      'Pre-launch checklist and stakeholder sign-off',
    ],
    relatedProductSlugs: ['scholastica-erp', 'workventory'],
    ctaLabel: 'Discuss Implementation',
    ctaHref: '/book-demo',
    displayOrder: 1,
    publicationStatus: 'published',
  },
  {
    slug: 'product-customisation',
    indexLabel: '02',
    name: 'Product Customisation',
    iconName: 'SlidersHorizontal',
    imageUrl: '/images/editorial-insights.jpg',
    shortDescription:
      'Tailored forms, approval hierarchies, reporting structures and institutional branding aligned to your policies.',
    detailedDescription:
      'No two institutions or workplaces run identical processes. Our product engineering team configures custom fields, document layouts, grading schemes, leave rules and multi-level approval chains without compromising upgradeability.',
    keyBenefits: [
      'Matches existing institutional templates, ID cards and report formats',
      'Supports branch-level and department-specific policy variations',
      'Maintains compatibility with ongoing core platform updates',
    ],
    deliverables: [
      'Configuration specification document',
      'Tailored approval flows and document templates',
      'User acceptance testing support',
    ],
    relatedProductSlugs: ['scholastica-erp', 'workventory'],
    ctaLabel: 'Explore Customisation',
    ctaHref: '/contact',
    displayOrder: 2,
    publicationStatus: 'published',
  },
  {
    slug: 'data-migration',
    indexLabel: '03',
    name: 'Data Migration',
    iconName: 'DatabaseBackup',
    imageUrl: '/images/technology-cloud.jpg',
    shortDescription:
      'Accurate transfer and validation of legacy spreadsheets, student records, employee rosters and historical logs.',
    detailedDescription:
      'Moving off spreadsheets or older software requires careful hygiene and verification. We clean, map, import and reconcile student, guardian, fee, employee and attendance histories so teams start day one with reliable records.',
    keyBenefits: [
      'Structured template validation catches missing or duplicate records early',
      'Dry-run import reconciliation reviewed with your department leads',
      'Preserves historical continuity for academic transcripts and HR files',
    ],
    deliverables: [
      'Source data audit and field-mapping sheet',
      'Staged test import and reconciliation report',
      'Final verified production data load',
    ],
    relatedProductSlugs: ['scholastica-erp', 'workventory'],
    ctaLabel: 'Plan Your Migration',
    ctaHref: '/contact',
    displayOrder: 3,
    publicationStatus: 'published',
  },
  {
    slug: 'software-integration',
    indexLabel: '04',
    name: 'Software Integration',
    iconName: 'Cable',
    imageUrl: '/images/technology-cloud.jpg',
    shortDescription:
      'API-led connections linking your ERP or workforce suite with payment gateways, communication and accounting tools.',
    detailedDescription:
      'Connect Scholastica ERP and Workventory into the digital tools your organisation already relies on—reducing double entry between fee portals, payroll exports, messaging notifications and internal reporting.',
    keyBenefits: [
      'Documented REST APIs and webhook event patterns',
      'Reduces manual CSV re-entry across finance and administration',
      'Centralised visibility across connected business workflows',
    ],
    deliverables: [
      'Integration architecture review',
      'API endpoint and webhook configuration',
      'End-to-end sync verification testing',
    ],
    relatedProductSlugs: ['scholastica-erp', 'workventory'],
    ctaLabel: 'Review Integration Needs',
    ctaHref: '/contact',
    displayOrder: 4,
    publicationStatus: 'published',
  },
  {
    slug: 'training-and-onboarding',
    indexLabel: '05',
    name: 'Training and Onboarding',
    iconName: 'GraduationCap',
    imageUrl: '/images/scholastica-platform.jpg',
    shortDescription:
      'Role-specific live training sessions for administrators, teachers, HR teams, managers and field staff.',
    detailedDescription:
      'Software succeeds when teams feel confident using it every day. We deliver concise, practical walkthroughs tailored to each user role along with quick-reference guides that help new staff get productive quickly.',
    keyBenefits: [
      'Separate focused tracks for admins, educators, managers and staff',
      'Hands-on walkthroughs using your actual workspace configuration',
      'Reusable onboarding documentation for future team members',
    ],
    deliverables: [
      'Role-based live training workshops',
      'Quick-start operational handbooks',
      'Post-launch Q&A review session',
    ],
    relatedProductSlugs: ['scholastica-erp', 'workventory'],
    ctaLabel: 'Schedule Training',
    ctaHref: '/book-demo',
    displayOrder: 5,
    publicationStatus: 'published',
  },
  {
    slug: 'technical-support-and-maintenance',
    indexLabel: '06',
    name: 'Technical Support and Maintenance',
    iconName: 'LifeBuoy',
    imageUrl: '/images/editorial-insights.jpg',
    shortDescription:
      'Responsive ongoing assistance, troubleshooting and operational guidance for active customer workspaces.',
    detailedDescription:
      'Our support engineers stand behind every deployment with structured ticket tracking, proactive configuration guidance and routine maintenance so administrative operations remain steady across peak exam and payroll periods.',
    keyBenefits: [
      'Clear ticket tracking through the AVERIQO support portal',
      'Dedicated escalation paths for time-sensitive operational periods',
      'Proactive guidance during term transitions and year-end closures',
    ],
    deliverables: [
      'Support portal access and onboarding',
      'Issue resolution and troubleshooting assistance',
      'Periodic workspace health recommendations',
    ],
    relatedProductSlugs: ['scholastica-erp', 'workventory'],
    ctaLabel: 'Visit Support Portal',
    ctaHref: '/support',
    displayOrder: 6,
    publicationStatus: 'published',
  },
  {
    slug: 'workflow-automation',
    indexLabel: '07',
    name: 'Workflow Automation',
    iconName: 'Workflow',
    imageUrl: '/images/hero-ecosystem.jpg',
    shortDescription:
      'Streamline repetitive approvals, reminders, attendance tracking and recurring operational reporting.',
    detailedDescription:
      'Identify bottlenecks where manual follow-ups slow down your teams. We configure structured approval steps, automated notifications and scheduled summaries so staff spend less time chasing paperwork.',
    keyBenefits: [
      'Clear audit trail for leave, fee and administrative approvals',
      'Fewer missed deadlines with structured reminder flows',
      'Consistent reporting across departments and locations',
    ],
    deliverables: [
      'Workflow bottleneck assessment',
      'Configured approval and alert rules',
      'Operational adoption review',
    ],
    relatedProductSlugs: ['scholastica-erp', 'workventory'],
    ctaLabel: 'Automate Workflows',
    ctaHref: '/book-demo',
    displayOrder: 7,
    publicationStatus: 'published',
  },
  {
    slug: 'product-upgrades',
    indexLabel: '08',
    name: 'Product Upgrades',
    iconName: 'ArrowUpCircle',
    imageUrl: '/images/workventory-platform.jpg',
    shortDescription:
      'Guided adoption of newly released features, mobile improvements and security enhancements.',
    detailedDescription:
      'Both Scholastica ERP and Workventory evolve continuously. We help existing teams adopt newly released modules cleanly—reviewing release notes, enabling new settings and briefing department leads before rollout.',
    keyBenefits: [
      'Zero-surprise rollout of newly introduced platform capabilities',
      'Release readiness briefings for administrators',
      'Ongoing alignment with evolving operational requirements',
    ],
    deliverables: [
      'Release impact walkthrough',
      'Optional module activation and setup',
      'Updated staff guidance',
    ],
    relatedProductSlugs: ['scholastica-erp', 'workventory'],
    ctaLabel: 'View Product Updates',
    ctaHref: '/product-updates',
    displayOrder: 8,
    publicationStatus: 'published',
  },
];

export const INDUSTRY_PROFILES: IndustryProfile[] = [
  {
    slug: 'education',
    name: 'Schools',
    imageUrl: '/images/scholastica-platform.jpg',
    summary:
      'Bring admissions, student records, attendance, examinations, fee collection and parent communication under one structured roof.',
    businessChallenges: [
      'Fragmented student data across spreadsheets and paper registers',
      'Time-consuming manual exam grading and report card preparation',
      'Delayed fee tracking and repetitive parent follow-ups',
    ],
    applicableProductSlug: 'scholastica-erp',
    applicableProductName: 'Scholastica ERP',
    recommendedFeatures: [
      'Student Management',
      'Academic Scheduling',
      'Attendance Tracking',
      'Online Examinations',
      'Fee Management',
    ],
    displayOrder: 1,
    publicationStatus: 'published',
  },
  {
    slug: 'educational-academies',
    name: 'Educational Academies',
    imageUrl: '/images/scholastica-platform.jpg',
    summary:
      'Manage multi-batch coaching schedules, faculty assignments, learner assessments and fee receipts with clarity.',
    businessChallenges: [
      'Complex rotating batches and instructor timetables',
      'Difficulty tracking learner performance across multiple cohorts',
      'Manual installment reconciliation across branches',
    ],
    applicableProductSlug: 'scholastica-erp',
    applicableProductName: 'Scholastica ERP',
    recommendedFeatures: [
      'Batch and Timetable Management',
      'Assessment Analytics',
      'Fee Reminders',
      'Parent & Student Portal',
    ],
    displayOrder: 2,
    publicationStatus: 'published',
  },
  {
    slug: 'corporate-enterprises',
    name: 'Corporate Enterprises',
    imageUrl: '/images/technology-cloud.jpg',
    summary:
      'Standardise employee records, multi-level leave approvals, attendance policies and payroll operations across departments.',
    businessChallenges: [
      'Disconnected HR records across branch offices and departments',
      'Slow manual approval cycles for leave and expense requests',
      'Limited real-time visibility into attendance and payroll readiness',
    ],
    applicableProductSlug: 'workventory',
    applicableProductName: 'Workventory',
    recommendedFeatures: [
      'Employee Directory & Lifecycle',
      'Role-Based Access Control',
      'Attendance & Leave Workflows',
      'Payroll Preparation',
    ],
    displayOrder: 3,
    publicationStatus: 'published',
  },
  {
    slug: 'small-and-medium-businesses',
    name: 'Small and Medium Businesses',
    imageUrl: '/images/editorial-insights.jpg',
    summary:
      'Replace ad-hoc spreadsheets with a calm, practical workforce platform that grows alongside your team.',
    businessChallenges: [
      'Outgrowing manual attendance logs and spreadsheet payroll',
      'Managers juggling approvals via scattered messages and emails',
      'Need for dependable software without complex IT overhead',
    ],
    applicableProductSlug: 'workventory',
    applicableProductName: 'Workventory',
    recommendedFeatures: [
      'Quick Employee Onboarding',
      'Daily Attendance & Shift Rules',
      'Leave Requests',
      'Automated Monthly Summaries',
    ],
    displayOrder: 4,
    publicationStatus: 'published',
  },
  {
    slug: 'professional-services',
    name: 'Professional Services',
    imageUrl: '/images/hero-ecosystem.jpg',
    summary:
      'Keep project teams aligned with clear attendance, task allocation, leave planning and resource visibility.',
    businessChallenges: [
      'Coordinating billable teams across concurrent client projects',
      'Tracking leave impact on active project milestones',
      'Manual consolidation of team utilisation reports',
    ],
    applicableProductSlug: 'workventory',
    applicableProductName: 'Workventory',
    recommendedFeatures: [
      'Project Management',
      'Team Attendance & Leave',
      'Role-Based Views',
      'Operational Reporting',
    ],
    displayOrder: 5,
    publicationStatus: 'published',
  },
  {
    slug: 'field-workforce',
    name: 'Field Workforce Organisations',
    imageUrl: '/images/workventory-platform.jpg',
    summary:
      'Equip distributed and on-site teams with mobile-friendly attendance, project updates and reliable sync.',
    businessChallenges: [
      'Limited visibility into attendance across remote project sites',
      'Connectivity gaps affecting daily field reporting',
      'Slow payroll compilation from paper site sheets',
    ],
    applicableProductSlug: 'workventory',
    applicableProductName: 'Workventory',
    recommendedFeatures: [
      'Mobile Accessibility',
      'Geo-Ready Attendance',
      'Project Site Coordination',
      'Centralised HR Dashboard',
    ],
    displayOrder: 6,
    publicationStatus: 'published',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'purpose-built',
    title: 'Purpose-Built Software',
    description:
      'Dedicated platforms engineered specifically for education administration and workforce management—never bloated generic templates.',
    imageUrl: '/images/hero-ecosystem.jpg',
    imageAlt: 'Purpose-built AVERIQO software platforms',
    accentColor: '#5846E8',
  },
  {
    id: 'simplified-ux',
    title: 'Simplified User Experience',
    description:
      'Clear navigation, structured forms and calm visual hierarchy help staff complete daily tasks with minimal training.',
    imageUrl: '/images/scholastica-platform.jpg',
    imageAlt: 'Intuitive Scholastica ERP workspace',
    accentColor: '#2563EB',
  },
  {
    id: 'centralised-info',
    title: 'Centralised Information',
    description:
      'Replace disconnected spreadsheets with a single trustworthy source of truth for students, employees, schedules and reports.',
    imageUrl: '/images/technology-cloud.jpg',
    imageAlt: 'Unified operational data architecture',
    accentColor: '#5846E8',
  },
  {
    id: 'flexible-config',
    title: 'Flexible Configuration',
    description:
      'Adapt grading patterns, fee heads, shift rules, leave policies and approval chains to match how your organisation operates.',
    imageUrl: '/images/workventory-platform.jpg',
    imageAlt: 'Configurable Workventory workflows',
    accentColor: '#059669',
  },
  {
    id: 'rbac',
    title: 'Role-Based Access',
    description:
      'Give administrators, teachers, HR managers, accountants and staff precisely the views and controls appropriate to their responsibilities.',
    imageUrl: '/images/technology-cloud.jpg',
    imageAlt: 'Structured role-based access governance',
    accentColor: '#101828',
  },
  {
    id: 'product-improvements',
    title: 'Product Improvements',
    description:
      'Active engineering roadmap delivering thoughtful feature refinements, mobile updates and usability enhancements over time.',
    imageUrl: '/images/editorial-insights.jpg',
    imageAlt: 'Continuous engineering improvement cycle',
    accentColor: '#5846E8',
  },
  {
    id: 'implementation-help',
    title: 'Implementation Assistance',
    description:
      'Structured onboarding, data preparation guidance and team walkthroughs designed to make adoption predictable and smooth.',
    imageUrl: '/images/workventory-platform.jpg',
    imageAlt: 'Guided implementation and onboarding view',
    accentColor: '#059669',
  },
  {
    id: 'customer-support',
    title: 'Customer Support',
    description:
      'Accessible technical assistance through our dedicated support portal whenever your team has a question or workflow need.',
    imageUrl: '/images/editorial-insights.jpg',
    imageAlt: 'Responsive customer support team desk',
    accentColor: '#2563EB',
  },
];

export const IMPLEMENTATION_STAGES: ImplementationStage[] = [
  {
    step: '01',
    title: 'Understand Your Requirements',
    summary:
      'We listen to your administrative bottlenecks, team size, reporting needs and existing tools before recommending a rollout path.',
    deliverable: 'Workflow Discovery Summary',
    timeframeLabel: 'Week 1',
  },
  {
    step: '02',
    title: 'Personalised Product Demonstration',
    summary:
      'See Scholastica ERP or Workventory configured around realistic scenarios relevant to your school or organisation.',
    deliverable: 'Tailored Live Walkthrough',
    timeframeLabel: 'Week 1–2',
  },
  {
    step: '03',
    title: 'Configuration and Planning',
    summary:
      'Structure academic sessions, departments, fee heads, shift policies, leave categories and role-based permissions.',
    deliverable: 'Configured Workspace Plan',
    timeframeLabel: 'Week 2–3',
  },
  {
    step: '04',
    title: 'Data Migration and Setup',
    summary:
      'Validate, import and reconcile student, employee and historical records so teams begin with clean, reliable data.',
    deliverable: 'Verified Data Load',
    timeframeLabel: 'Week 3–4',
  },
  {
    step: '05',
    title: 'Training and Go-Live',
    summary:
      'Run concise role-specific workshops for leadership, staff and end users ahead of a calm, guided launch.',
    deliverable: 'Team Readiness & Launch',
    timeframeLabel: 'Week 4–5',
  },
  {
    step: '06',
    title: 'Ongoing Support and Improvement',
    summary:
      'Stay supported through ticket tracking, product updates and periodic reviews as your organisation grows.',
    deliverable: 'Continuous Support Access',
    timeframeLabel: 'Ongoing',
  },
];

export const SECURITY_CAPABILITIES: SecurityCapability[] = [
  {
    id: 'cloud-access',
    title: 'Cloud Accessibility',
    description:
      'Access institutional and workforce operations securely through modern web browsers across offices, campuses and home networks.',
    iconName: 'Cloud',
  },
  {
    id: 'rbac',
    title: 'Role-Based Access',
    description:
      'Granular permissions keep administrative, academic, HR and finance functions scoped cleanly to authorised staff.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'data-management',
    title: 'Data Management',
    description:
      'Structured schemas, validation rules and clear audit trails help keep student, employee and operational records consistent.',
    iconName: 'Database',
  },
  {
    id: 'mobile-access',
    title: 'Mobile Accessibility',
    description:
      'Responsive interfaces and mobile-ready workflows enable attendance, approvals and updates from anywhere.',
    iconName: 'Smartphone',
  },
  {
    id: 'api-integration',
    title: 'API Integration',
    description:
      'Clean REST API architecture supports integration with payment gateways, communication tools and internal software.',
    iconName: 'Webhook',
  },
  {
    id: 'backup-recovery',
    title: 'Backup and Recovery',
    description:
      'Disciplined backup workflows and structured recovery practices protect continuity for critical business records.',
    iconName: 'HardDriveDownload',
  },
  {
    id: 'app-security',
    title: 'Application Security',
    description:
      'Input validation, hashed authentication credentials, session protection and scoped API endpoints built into every layer.',
    iconName: 'Lock',
  },
];

export const PARTNER_CATEGORIES: PartnerCategory[] = [
  'Technology Partners',
  'Implementation Partners',
  'Channel Partners',
  'Reseller Partners',
  'Business Consultants',
  'Integration Partners',
];

export const ABOUT_HIGHLIGHTS = [
  'Product-First Engineering',
  'Customer-Focused Development',
  'Connected Business Operations',
  'Continuous Product Improvement',
  'Long-Term Technology Support',
];
