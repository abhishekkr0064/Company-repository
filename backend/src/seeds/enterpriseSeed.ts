import { HomepageConfigModel } from '../models/Cms';
import {
  HeroSlideModel,
  ImplementationStepModel,
  IndustryModel,
  PartnerCategoryModel,
  ServiceModel,
  WhyChooseItemModel,
} from '../models/Enterprise';
import { SiteSettingsModel } from '../models/System';

export const DEFAULT_HOMEPAGE_SECTIONS = [
  { key: 'hero', name: 'Hero Slider', eyebrow: 'AVERIQO TECHNOLOGIES', heading: 'Smarter Software. Simpler Operations.', displayOrder: 0, isActive: true, desktopVisible: true, mobileVisible: true, status: 'published' },
  { key: 'customerLogos', name: 'Customer Logos', eyebrow: '', heading: 'Trusted by Teams and Institutions', displayOrder: 1, isActive: true, desktopVisible: true, mobileVisible: true, status: 'published' },
  { key: 'about', name: 'About Company', eyebrow: 'About AVERIQO TECHNOLOGIES', heading: 'Purpose-Built Software for Connected Operations.', description: 'AVERIQO TECHNOLOGIES develops dependable, easy-to-adopt software products designed for real schools, growing businesses and distributed teams.', displayOrder: 2, isActive: true, desktopVisible: true, mobileVisible: true, status: 'published' },
  { key: 'statistics', name: 'Experience and Statistics', eyebrow: '', heading: 'Verified Operational Figures', displayOrder: 3, isActive: true, desktopVisible: true, mobileVisible: true, status: 'published' },
  { key: 'products', name: 'Our Products', eyebrow: 'Our Software Platforms', heading: 'Two Platforms. Designed Around Real Work.', displayOrder: 4, isActive: true, desktopVisible: true, mobileVisible: true, status: 'published' },
  { key: 'experience', name: 'Product Demonstration', eyebrow: 'Interactive Walkthrough', heading: 'Inspect real operational workflows.', description: 'Switch between Scholastica ERP and Workventory modules to see how daily records stay connected across every team.', displayOrder: 5, isActive: true, desktopVisible: true, mobileVisible: true, status: 'published' },
  { key: 'services', name: 'Our Services', eyebrow: 'Our Services', heading: 'End-to-end support from rollout to growth.', displayOrder: 6, isActive: true, desktopVisible: true, mobileVisible: true, status: 'published' },
  { key: 'industries', name: 'Industries', eyebrow: 'Industries We Serve', heading: 'Built for schools and modern organisations.', displayOrder: 7, isActive: true, desktopVisible: true, mobileVisible: true, status: 'published' },
  { key: 'whyChooseUs', name: 'Why Choose Us', eyebrow: 'Why Choose AVERIQO', heading: 'Practical engineering built for daily teams.', displayOrder: 8, isActive: true, desktopVisible: true, mobileVisible: true, status: 'published' },
  { key: 'reviews', name: 'Customer Reviews', eyebrow: 'Customer Voices', heading: 'Verified feedback from active teams.', displayOrder: 9, isActive: true, desktopVisible: true, mobileVisible: true, status: 'published' },
  { key: 'partners', name: 'Our Partners', eyebrow: 'Partner Ecosystem', heading: 'Collaborate with AVERIQO TECHNOLOGIES', description: 'We welcome technology, implementation, channel, reseller and integration partners supporting schools and modern organisations.', displayOrder: 10, isActive: true, desktopVisible: true, mobileVisible: true, status: 'published' },
  { key: 'caseStudies', name: 'Customer Success Stories', eyebrow: 'Case Studies', heading: 'Documented customer deployments.', displayOrder: 11, isActive: true, desktopVisible: true, mobileVisible: true, status: 'published' },
  { key: 'implementation', name: 'Implementation Process', eyebrow: 'Implementation Process', heading: 'A structured path from discovery to launch.', displayOrder: 12, isActive: true, desktopVisible: true, mobileVisible: true, status: 'published' },
  { key: 'technology', name: 'Technology and Security', eyebrow: 'Technology & Security', heading: 'Layered architecture built for reliability.', displayOrder: 13, isActive: true, desktopVisible: true, mobileVisible: true, status: 'published' },
  { key: 'blog', name: 'Blog', eyebrow: 'Insights & Updates', heading: 'Notes from the product team.', displayOrder: 14, isActive: true, desktopVisible: true, mobileVisible: true, status: 'published' },
  { key: 'faq', name: 'FAQ', eyebrow: 'FAQs', heading: 'Frequently asked questions.', displayOrder: 15, isActive: true, desktopVisible: true, mobileVisible: true, status: 'published' },
  { key: 'cta', name: 'Final CTA', eyebrow: '', heading: 'Ready to simplify your everyday operations?', description: 'Schedule a focused walkthrough of Scholastica ERP or Workventory with our product specialists.', ctaText: 'Book a Demo', ctaUrl: '/book-demo', displayOrder: 16, isActive: true, desktopVisible: true, mobileVisible: true, status: 'published' },
];

const SEED_HERO_SLIDES = [
  {
    slideKey: 'slide-company-intro',
    eyebrow: 'AVERIQO TECHNOLOGIES',
    title: 'Smarter Software. Simpler Operations.',
    description:
      'We build connected software products that help schools, businesses and growing organisations manage people, processes and everyday operations more efficiently.',
    primaryButtonText: 'Explore Our Products',
    primaryButtonUrl: '/products',
    secondaryButtonText: 'Book a Demo',
    secondaryButtonUrl: '/book-demo',
    desktopImage: '/images/hero-ecosystem.jpg',
    mobileImage: '/images/hero-ecosystem.jpg',
    imageAlt: 'AVERIQO connected software ecosystem presentation',
    themeVariant: 'lavender',
    accentColor: '#5846E8',
    showDashboardOverlay: true,
    displayOrder: 0,
    isActive: true,
    status: 'published',
  },
  {
    slideKey: 'slide-scholastica-erp',
    eyebrow: 'EDUCATION MANAGEMENT SOFTWARE',
    title: 'Your Entire School. One Connected Platform.',
    description:
      'Simplify admissions, attendance, examinations, fee management and parent communication with Scholastica ERP.',
    featureHighlights: [
      'Student Management',
      'Academic Management',
      'Attendance',
      'Online Examinations',
      'Fee Management',
    ],
    primaryButtonText: 'Explore Scholastica ERP',
    primaryButtonUrl: '/products/scholastica-erp',
    secondaryButtonText: 'Request a Demo',
    secondaryButtonUrl: '/book-demo?product=scholastica-erp',
    desktopImage: '/images/scholastica-platform.jpg',
    mobileImage: '/images/scholastica-platform.jpg',
    imageAlt: 'Scholastica ERP school management platform workspace',
    themeVariant: 'blue',
    accentColor: '#2563EB',
    productSlug: 'scholastica-erp',
    productWebsiteUrl: 'https://scholastica-erp-in85.vercel.app/',
    showDashboardOverlay: false,
    displayOrder: 1,
    isActive: true,
    status: 'published',
  },
  {
    slideKey: 'slide-workventory',
    eyebrow: 'WORKFORCE MANAGEMENT SOFTWARE',
    title: 'Your People. Your Processes. One Platform.',
    description:
      'Manage employees, attendance, leave, payroll and projects through a connected workforce management solution.',
    featureHighlights: [
      'Employee Management',
      'Attendance and Leave',
      'Payroll',
      'Projects',
      'Mobile Accessibility',
    ],
    primaryButtonText: 'Explore Workventory',
    primaryButtonUrl: '/products/workventory',
    secondaryButtonText: 'Schedule a Demo',
    secondaryButtonUrl: '/book-demo?product=workventory',
    desktopImage: '/images/workventory-platform.jpg',
    mobileImage: '/images/workventory-platform.jpg',
    imageAlt: 'Workventory workforce management platform workspace',
    themeVariant: 'emerald',
    accentColor: '#059669',
    productSlug: 'workventory',
    productWebsiteUrl: 'https://workventory-frontend.vercel.app/',
    showDashboardOverlay: false,
    displayOrder: 2,
    isActive: true,
    status: 'published',
  },
  {
    slideKey: 'slide-business-automation',
    eyebrow: 'CONNECTED OPERATIONS',
    title: 'Less Manual Work. More Time to Grow.',
    description:
      'Connect everyday workflows, simplify administration and give your teams better visibility into business operations.',
    primaryButtonText: 'Explore Solutions',
    primaryButtonUrl: '/solutions',
    secondaryButtonText: 'Talk to Our Team',
    secondaryButtonUrl: '/contact',
    desktopImage: '/images/technology-cloud.jpg',
    mobileImage: '/images/technology-cloud.jpg',
    imageAlt: 'Connected business operations and cloud platform infrastructure',
    themeVariant: 'slate',
    accentColor: '#101828',
    showDashboardOverlay: false,
    displayOrder: 3,
    isActive: true,
    status: 'published',
  },
];

const SEED_SERVICES = [
  {
    slug: 'software-implementation',
    indexLabel: '01',
    name: 'Software Implementation',
    category: 'Deployment',
    icon: 'Settings2',
    thumbnail: '/images/hero-ecosystem.jpg',
    bannerImage: '/images/hero-ecosystem.jpg',
    shortDescription: 'Structured rollout planning, workspace configuration and guided deployment for schools and enterprises.',
    detailedDescription: 'We work closely with school leaders, HR heads and operations managers to configure Scholastica ERP or Workventory around real organisational workflows.',
    keyBenefits: ['Dedicated onboarding blueprint aligned with academic or payroll cycles', 'Clean role-based permission setup', 'Staged verification checkpoints before production rollout'],
    features: ['Discovery and workflow mapping workshop', 'Configured production workspace and user roles', 'Pre-launch checklist and stakeholder sign-off'],
    relatedProducts: ['scholastica-erp', 'workventory'],
    ctaText: 'Discuss Implementation',
    ctaUrl: '/book-demo',
    displayOrder: 0,
    featured: true,
    status: 'published',
  },
  {
    slug: 'product-customisation',
    indexLabel: '02',
    name: 'Product Customisation',
    category: 'Engineering',
    icon: 'SlidersHorizontal',
    thumbnail: '/images/editorial-insights.jpg',
    bannerImage: '/images/editorial-insights.jpg',
    shortDescription: 'Tailored forms, approval hierarchies, reporting structures and institutional branding aligned to your policies.',
    detailedDescription: 'Configure custom fields, document layouts, grading schemes, leave rules and multi-level approval chains without compromising upgradeability.',
    keyBenefits: ['Matches existing institutional templates and ID cards', 'Supports branch-level policy variations', 'Maintains compatibility with core updates'],
    features: ['Configuration specification document', 'Tailored approval flows and document templates', 'User acceptance testing support'],
    relatedProducts: ['scholastica-erp', 'workventory'],
    ctaText: 'Explore Customisation',
    ctaUrl: '/contact',
    displayOrder: 1,
    featured: true,
    status: 'published',
  },
  {
    slug: 'data-migration',
    indexLabel: '03',
    name: 'Data Migration',
    category: 'Data',
    icon: 'DatabaseBackup',
    thumbnail: '/images/technology-cloud.jpg',
    bannerImage: '/images/technology-cloud.jpg',
    shortDescription: 'Accurate transfer and validation of legacy spreadsheets, student records, employee rosters and historical logs.',
    detailedDescription: 'We clean, map, import and reconcile student, guardian, fee, employee and attendance histories so teams start day one with reliable records.',
    keyBenefits: ['Template validation catches missing or duplicate records early', 'Dry-run import reconciliation with department leads', 'Preserves historical continuity'],
    features: ['Source data audit and field-mapping sheet', 'Staged test import and reconciliation report', 'Verified production data load'],
    relatedProducts: ['scholastica-erp', 'workventory'],
    ctaText: 'Plan Your Migration',
    ctaUrl: '/contact',
    displayOrder: 2,
    status: 'published',
  },
  {
    slug: 'software-integration',
    indexLabel: '04',
    name: 'Software Integration',
    category: 'Integration',
    icon: 'Cable',
    thumbnail: '/images/technology-cloud.jpg',
    bannerImage: '/images/technology-cloud.jpg',
    shortDescription: 'API-led connections linking your ERP or workforce suite with payment gateways, communication and accounting tools.',
    detailedDescription: 'Connect Scholastica ERP and Workventory into your existing digital tools, reducing double entry between finance, messaging and reporting.',
    keyBenefits: ['Documented REST APIs and webhooks', 'Reduces manual CSV re-entry', 'Centralised visibility across workflows'],
    features: ['Integration architecture review', 'API endpoint and webhook configuration', 'End-to-end sync verification'],
    relatedProducts: ['scholastica-erp', 'workventory'],
    ctaText: 'Review Integration Needs',
    ctaUrl: '/contact',
    displayOrder: 3,
    status: 'published',
  },
  {
    slug: 'training-and-onboarding',
    indexLabel: '05',
    name: 'Training and Onboarding',
    category: 'Enablement',
    icon: 'GraduationCap',
    thumbnail: '/images/scholastica-platform.jpg',
    bannerImage: '/images/scholastica-platform.jpg',
    shortDescription: 'Role-specific live training sessions for administrators, teachers, HR teams, managers and field staff.',
    detailedDescription: 'Concise, practical walkthroughs tailored to each user role along with quick-reference guides so teams become productive quickly.',
    keyBenefits: ['Focused tracks for admins, educators and staff', 'Hands-on sessions using your workspace', 'Reusable onboarding handbooks'],
    features: ['Role-based live workshops', 'Quick-start handbooks', 'Post-launch Q&A review'],
    relatedProducts: ['scholastica-erp', 'workventory'],
    ctaText: 'Schedule Training',
    ctaUrl: '/book-demo',
    displayOrder: 4,
    status: 'published',
  },
  {
    slug: 'technical-support-and-maintenance',
    indexLabel: '06',
    name: 'Technical Support and Maintenance',
    category: 'Support',
    icon: 'LifeBuoy',
    thumbnail: '/images/editorial-insights.jpg',
    bannerImage: '/images/editorial-insights.jpg',
    shortDescription: 'Responsive ongoing assistance, troubleshooting and operational guidance for active customer workspaces.',
    detailedDescription: 'Structured ticket tracking, proactive configuration guidance and routine maintenance so operations remain steady across peak cycles.',
    keyBenefits: ['Clear ticket tracking via support portal', 'Escalation paths for peak periods', 'Guidance during term and year-end closures'],
    features: ['Support portal access', 'Issue resolution and troubleshooting', 'Periodic workspace reviews'],
    relatedProducts: ['scholastica-erp', 'workventory'],
    ctaText: 'Visit Support Portal',
    ctaUrl: '/support',
    displayOrder: 5,
    status: 'published',
  },
  {
    slug: 'workflow-automation',
    indexLabel: '07',
    name: 'Workflow Automation',
    category: 'Operations',
    icon: 'Workflow',
    thumbnail: '/images/hero-ecosystem.jpg',
    bannerImage: '/images/hero-ecosystem.jpg',
    shortDescription: 'Streamline repetitive approvals, reminders, attendance tracking and recurring operational reporting.',
    detailedDescription: 'Configure structured approval steps, automated notifications and scheduled summaries so staff spend less time chasing paperwork.',
    keyBenefits: ['Clear audit trail for approvals', 'Fewer missed deadlines', 'Consistent reporting across departments'],
    features: ['Workflow bottleneck assessment', 'Approval and alert rule setup', 'Adoption review'],
    relatedProducts: ['scholastica-erp', 'workventory'],
    ctaText: 'Automate Workflows',
    ctaUrl: '/book-demo',
    displayOrder: 6,
    status: 'published',
  },
  {
    slug: 'product-upgrades',
    indexLabel: '08',
    name: 'Product Upgrades',
    category: 'Lifecycle',
    icon: 'ArrowUpCircle',
    thumbnail: '/images/workventory-platform.jpg',
    bannerImage: '/images/workventory-platform.jpg',
    shortDescription: 'Guided adoption of newly released features, mobile improvements and security enhancements.',
    detailedDescription: 'We help existing teams adopt newly released modules cleanly—reviewing release notes, enabling new settings and briefing leads.',
    keyBenefits: ['Zero-surprise feature rollouts', 'Release readiness briefings', 'Alignment with evolving needs'],
    features: ['Release impact walkthrough', 'Optional module setup', 'Updated staff guidance'],
    relatedProducts: ['scholastica-erp', 'workventory'],
    ctaText: 'View Product Updates',
    ctaUrl: '/product-updates',
    displayOrder: 7,
    status: 'published',
  },
];

const SEED_INDUSTRIES = [
  {
    slug: 'education',
    name: 'Schools',
    image: '/images/scholastica-platform.jpg',
    banner: '/images/scholastica-platform.jpg',
    description: 'Bring admissions, student records, attendance, examinations, fee collection and parent communication under one structured roof.',
    businessChallenges: ['Fragmented student data across spreadsheets and paper registers', 'Time-consuming manual exam grading and report cards', 'Delayed fee tracking and repetitive parent follow-ups'],
    recommendedSolutions: ['Student Management', 'Academic Scheduling', 'Attendance Tracking', 'Online Examinations', 'Fee Management'],
    relatedProducts: ['scholastica-erp'],
    applicableProductSlug: 'scholastica-erp',
    applicableProductName: 'Scholastica ERP',
    displayOrder: 0,
    status: 'published',
  },
  {
    slug: 'educational-academies',
    name: 'Educational Academies',
    image: '/images/scholastica-platform.jpg',
    banner: '/images/scholastica-platform.jpg',
    description: 'Manage multi-batch coaching schedules, faculty assignments, learner assessments and fee receipts with clarity.',
    businessChallenges: ['Complex rotating batches and instructor timetables', 'Difficulty tracking learner performance across cohorts', 'Manual installment reconciliation across branches'],
    recommendedSolutions: ['Batch and Timetable Management', 'Assessment Analytics', 'Fee Reminders', 'Parent & Student Portal'],
    relatedProducts: ['scholastica-erp'],
    applicableProductSlug: 'scholastica-erp',
    applicableProductName: 'Scholastica ERP',
    displayOrder: 1,
    status: 'published',
  },
  {
    slug: 'corporate-enterprises',
    name: 'Corporate Enterprises',
    image: '/images/technology-cloud.jpg',
    banner: '/images/technology-cloud.jpg',
    description: 'Standardise employee records, multi-level leave approvals, attendance policies and payroll operations across departments.',
    businessChallenges: ['Disconnected HR records across branch offices', 'Slow manual approval cycles for leave requests', 'Limited real-time visibility into payroll readiness'],
    recommendedSolutions: ['Employee Directory & Lifecycle', 'Role-Based Access Control', 'Attendance & Leave Workflows', 'Payroll Preparation'],
    relatedProducts: ['workventory'],
    applicableProductSlug: 'workventory',
    applicableProductName: 'Workventory',
    displayOrder: 2,
    status: 'published',
  },
  {
    slug: 'small-and-medium-businesses',
    name: 'Small and Medium Businesses',
    image: '/images/editorial-insights.jpg',
    banner: '/images/editorial-insights.jpg',
    description: 'Replace ad-hoc spreadsheets with a calm, practical workforce platform that grows alongside your team.',
    businessChallenges: ['Outgrowing manual attendance logs and spreadsheet payroll', 'Managers juggling approvals via scattered messages', 'Need for dependable software without IT overhead'],
    recommendedSolutions: ['Quick Employee Onboarding', 'Daily Attendance & Shift Rules', 'Leave Requests', 'Monthly Summaries'],
    relatedProducts: ['workventory'],
    applicableProductSlug: 'workventory',
    applicableProductName: 'Workventory',
    displayOrder: 3,
    status: 'published',
  },
  {
    slug: 'professional-services',
    name: 'Professional Services',
    image: '/images/hero-ecosystem.jpg',
    banner: '/images/hero-ecosystem.jpg',
    description: 'Keep project teams aligned with clear attendance, task allocation, leave planning and resource visibility.',
    businessChallenges: ['Coordinating billable teams across client projects', 'Tracking leave impact on active milestones', 'Manual consolidation of utilisation reports'],
    recommendedSolutions: ['Project Management', 'Team Attendance & Leave', 'Role-Based Views', 'Operational Reporting'],
    relatedProducts: ['workventory'],
    applicableProductSlug: 'workventory',
    applicableProductName: 'Workventory',
    displayOrder: 4,
    status: 'published',
  },
  {
    slug: 'field-workforce',
    name: 'Field Workforce Organisations',
    image: '/images/workventory-platform.jpg',
    banner: '/images/workventory-platform.jpg',
    description: 'Equip distributed and on-site teams with mobile-friendly attendance, project updates and reliable sync.',
    businessChallenges: ['Limited visibility into attendance across remote sites', 'Connectivity gaps affecting daily reporting', 'Slow payroll compilation from paper site sheets'],
    recommendedSolutions: ['Mobile Accessibility', 'Geo-Ready Attendance', 'Project Site Coordination', 'Centralised HR Dashboard'],
    relatedProducts: ['workventory'],
    applicableProductSlug: 'workventory',
    applicableProductName: 'Workventory',
    displayOrder: 5,
    status: 'published',
  },
];

const SEED_PARTNER_CATEGORIES = [
  'Technology Partners',
  'Implementation Partners',
  'Channel Partners',
  'Reseller Partners',
  'Business Consultants',
  'Integration Partners',
];

const SEED_WHY_CHOOSE = [
  { itemKey: 'purpose-built', title: 'Purpose-Built Software', description: 'Dedicated platforms engineered specifically for education administration and workforce management—never bloated generic templates.', image: '/images/hero-ecosystem.jpg', imageAlt: 'Purpose-built AVERIQO software platforms', accentColor: '#5846E8', displayOrder: 0 },
  { itemKey: 'simplified-ux', title: 'Simplified User Experience', description: 'Clear navigation, structured forms and calm visual hierarchy help staff complete daily tasks with minimal training.', image: '/images/scholastica-platform.jpg', imageAlt: 'Intuitive Scholastica ERP workspace', accentColor: '#2563EB', displayOrder: 1 },
  { itemKey: 'centralised-info', title: 'Centralised Information', description: 'Replace disconnected spreadsheets with a single trustworthy source of truth for students, employees, schedules and reports.', image: '/images/technology-cloud.jpg', imageAlt: 'Unified operational data architecture', accentColor: '#5846E8', displayOrder: 2 },
  { itemKey: 'flexible-config', title: 'Flexible Configuration', description: 'Adapt grading patterns, fee heads, shift rules, leave policies and approval chains to match how your organisation operates.', image: '/images/workventory-platform.jpg', imageAlt: 'Configurable Workventory workflows', accentColor: '#059669', displayOrder: 3 },
  { itemKey: 'rbac', title: 'Role-Based Access', description: 'Give administrators, teachers, HR managers, accountants and staff precisely the views and controls appropriate to their responsibilities.', image: '/images/technology-cloud.jpg', imageAlt: 'Structured role-based access governance', accentColor: '#101828', displayOrder: 4 },
  { itemKey: 'product-improvements', title: 'Product Improvements', description: 'Active engineering roadmap delivering thoughtful feature refinements, mobile updates and usability enhancements over time.', image: '/images/editorial-insights.jpg', imageAlt: 'Continuous engineering improvement cycle', accentColor: '#5846E8', displayOrder: 5 },
  { itemKey: 'implementation-help', title: 'Implementation Assistance', description: 'Structured onboarding, data preparation guidance and team walkthroughs designed to make adoption predictable and smooth.', image: '/images/workventory-platform.jpg', imageAlt: 'Guided implementation and onboarding view', accentColor: '#059669', displayOrder: 6 },
  { itemKey: 'customer-support', title: 'Customer Support', description: 'Accessible technical assistance through our dedicated support portal whenever your team has a question or workflow need.', image: '/images/editorial-insights.jpg', imageAlt: 'Responsive customer support team desk', accentColor: '#2563EB', displayOrder: 7 },
];

const SEED_IMPLEMENTATION_STEPS = [
  { stepNumber: '01', title: 'Understand Your Requirements', description: 'We listen to your administrative bottlenecks, team size, reporting needs and existing tools before recommending a rollout path.', deliverable: 'Workflow Discovery Summary', timeframeLabel: 'Week 1', displayOrder: 0 },
  { stepNumber: '02', title: 'Personalised Product Demonstration', description: 'See Scholastica ERP or Workventory configured around realistic scenarios relevant to your school or organisation.', deliverable: 'Tailored Live Walkthrough', timeframeLabel: 'Week 1–2', displayOrder: 1 },
  { stepNumber: '03', title: 'Configuration and Planning', description: 'Structure academic sessions, departments, fee heads, shift policies, leave categories and role-based permissions.', deliverable: 'Configured Workspace Plan', timeframeLabel: 'Week 2–3', displayOrder: 2 },
  { stepNumber: '04', title: 'Data Migration and Setup', description: 'Validate, import and reconcile student, employee and historical records so teams begin with clean, reliable data.', deliverable: 'Verified Data Load', timeframeLabel: 'Week 3–4', displayOrder: 3 },
  { stepNumber: '05', title: 'Training and Go-Live', description: 'Run concise role-specific workshops for leadership, staff and end users ahead of a calm, guided launch.', deliverable: 'Team Readiness & Launch', timeframeLabel: 'Week 4–5', displayOrder: 4 },
  { stepNumber: '06', title: 'Ongoing Support and Improvement', description: 'Stay supported through ticket tracking, product updates and periodic reviews as your organisation grows.', deliverable: 'Continuous Support Access', timeframeLabel: 'Ongoing', displayOrder: 5 },
];

export async function ensureEnterpriseSeedData(): Promise<void> {
  // Never fabricate customers, reviews, partners, statistics, or case studies.
  if ((await HeroSlideModel.countDocuments()) === 0) {
    await HeroSlideModel.insertMany(SEED_HERO_SLIDES);
  }

  if ((await ServiceModel.countDocuments()) === 0) {
    await ServiceModel.insertMany(SEED_SERVICES);
  }

  if ((await IndustryModel.countDocuments()) === 0) {
    await IndustryModel.insertMany(SEED_INDUSTRIES);
  }

  if ((await PartnerCategoryModel.countDocuments()) === 0) {
    await PartnerCategoryModel.insertMany(
      SEED_PARTNER_CATEGORIES.map((name, idx) => ({
        name,
        slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
        displayOrder: idx,
        isActive: true,
      }))
    );
  }

  if ((await WhyChooseItemModel.countDocuments()) === 0) {
    await WhyChooseItemModel.insertMany(SEED_WHY_CHOOSE);
  }

  if ((await ImplementationStepModel.countDocuments()) === 0) {
    await ImplementationStepModel.insertMany(SEED_IMPLEMENTATION_STEPS);
  }

  // Safely backfill HomepageConfig.sections without overwriting existing admin edits
  const homepage = await HomepageConfigModel.findOne({ key: 'default' });
  if (homepage && (!Array.isArray(homepage.sections) || homepage.sections.length === 0)) {
    homepage.sections = DEFAULT_HOMEPAGE_SECTIONS;
    homepage.status = homepage.status || 'published';
    await homepage.save();
  }

  // Safely initialize animationSettings by migrating legacy threeSettings preference (without deleting threeSettings)
  const settings = await SiteSettingsModel.findOne({ key: 'default' });
  if (settings && (!settings.animationSettings || typeof settings.animationSettings.heroSlideDuration !== 'number')) {
    const legacyReduced = settings.threeSettings?.respectReducedMotion ?? true;
    const legacyMobile = settings.threeSettings?.mobileFallbackMode === 'always_static' ? false : true;
    settings.animationSettings = {
      enabled: true,
      heroAutoplay: true,
      heroSlideDuration: 6000,
      heroTransitionDuration: 550,
      heroTransitionType: 'fade',
      logoSliderSpeed: 34,
      partnerSliderSpeed: 36,
      testimonialSliderSpeed: 6500,
      productSliderSpeed: 6000,
      caseStudySliderSpeed: 7000,
      counterDuration: 950,
      scrollReveal: Boolean(legacyReduced) ? true : true,
      mobileAnimations: legacyMobile,
      pauseOnHover: true,
      showArrows: true,
      showPagination: true,
    };
    await settings.save();
  }
}
