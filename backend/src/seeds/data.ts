import type { SeedBrandConfig, SeedNavSubItem, SeedProduct, SeedSolution } from '../types';

export const SEED_BRAND_CONFIG: SeedBrandConfig = {
  companyName: 'AVERIQO TECHNOLOGIES',
  shortName: 'AVERIQO',
  tagline: 'Intelligent Products. Limitless Possibilities.',
  logoUrl: null,
  supportEmail: 'contact@averiqo.com',
  socialLinks: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
    { label: 'X / Twitter', href: 'https://x.com' },
    { label: 'GitHub', href: 'https://github.com' },
  ],
};

export const SEED_SITE_NAVIGATION = {
  primary: [
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products', hasMenu: 'products' as const },
    { label: 'Solutions', href: '/solutions', hasMenu: 'solutions' as const },
    { label: 'Company', href: '/about', hasMenu: 'company' as const },
    { label: 'Resources', href: '/blog', hasMenu: 'resources' as const },
    { label: 'Contact', href: '/contact' },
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
  ] satisfies SeedNavSubItem[],
  company: [
    { label: 'About Us', href: '/about', description: 'Our product-first engineering philosophy.' },
    { label: 'Our Vision', href: '/about#vision', description: 'Building dependable software platforms.' },
    { label: 'Technology', href: '/technology', description: 'Cloud architecture, security, and offline sync.' },
    { label: 'Careers', href: '/careers', description: 'Join the team engineering our platforms.' },
    { label: 'Contact Us', href: '/contact', description: 'Connect with our product specialists.' },
  ] satisfies SeedNavSubItem[],
  resources: [
    { label: 'Blog', href: '/blog', description: 'Engineering notes and product insights.' },
    { label: 'Product Updates', href: '/product-updates', description: 'Platform releases and capability improvements.' },
    { label: 'Case Studies', href: '/case-studies', description: 'Verified customer outcomes and deployments.' },
    { label: 'FAQs', href: '/faqs', description: 'Answers on deployment, security, and onboarding.' },
    { label: 'Support', href: '/support', description: 'Technical assistance for active organizations.' },
  ] satisfies SeedNavSubItem[],
};

export const SEED_HOME_COPY = {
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

export const SEED_PRODUCTS: SeedProduct[] = [
  {
    id: 'prod-scholastica',
    slug: 'scholastica-erp',
    name: 'Scholastica ERP',
    shortName: 'Scholastica',
    category: 'School Management ERP Software',
    tagline: 'One Platform to Manage Your Entire School.',
    headline: 'Bring Your Entire School Together.',
    shortDescription:
      'Comprehensive multi-tenant school ERP unifying admissions, attendance, academics, automated fee billing, proctored online exams, and parent-student portals.',
    fullDescription:
      'Scholastica ERP is AVERIQO TECHNOLOGIES’ dedicated education operations platform. Built for schools, academies, and multi-campus educational institutions, it brings admissions, student and teacher records, daily attendance, automated fee billing, proctored online examinations, transport, and dedicated portals for parents and students into one coherent system.',
    websiteUrl: 'https://scholastica-erp-in85.vercel.app/',
    deploymentStatus: 'maintenance',
    themeKey: 'scholastica',
    accentColor: '#3B82F6',
    secondaryAccentColor: '#635BFF',
    nodePositionSeed: {
      orbitRadius: 3.1,
      orbitAngleDeg: 25,
      elevation: 0.45,
    },
    features: [
      'Student Management',
      'Admission Management',
      'Teacher Management',
      'Attendance Management',
      'Academic Management',
      'Fee Management',
      'Automated Billing',
      'Online Examinations',
      'Live Exam Proctoring',
      'Report Cards',
      'Homework Management',
      'Transport Management',
      'Parent Portal',
      'Student Portal',
      'Reports and Analytics',
      'Multi-Tenant Architecture',
      'White-Label Branding',
      'Role-Based Permissions',
    ],
    targetAudience: ['Schools', 'Academies', 'Educational Institutions'],
    supportedDevices: [
      'Desktop Web Browsers',
      'Tablet Classrooms & Admin Desks',
      'Mobile Browsers (Parent & Student Portals)',
    ],
    userRoles: [
      {
        role: 'Institution Administrator',
        scope: 'Full multi-tenant configuration, white-label branding, fee structures, and role permissions.',
      },
      {
        role: 'Principal & Academic Coordinator',
        scope: 'Curriculum planning, exam oversight, report card approvals, and institution-wide analytics.',
      },
      {
        role: 'Teacher & Faculty',
        scope: 'Daily attendance, homework assignments, grading, and classroom performance tracking.',
      },
      {
        role: 'Accounts & Transport Staff',
        scope: 'Automated fee billing, collection tracking, and student transport route allocation.',
      },
      {
        role: 'Parent & Student',
        scope: 'Dedicated portals for attendance updates, homework, fee receipts, online exams, and report cards.',
      },
    ],
    benefits: [
      {
        title: 'Unified Campus Operations',
        description:
          'Replace disconnected spreadsheets for admissions, fees, transport, and academics with one shared institutional database.',
      },
      {
        title: 'Automated Billing Clarity',
        description:
          'Generate scheduled fee invoices, track due balances, and surface transparent payment histories inside the Parent Portal.',
      },
      {
        title: 'Integrity in Online Assessments',
        description:
          'Run online examinations with live exam proctoring and transition directly into structured digital report cards.',
      },
      {
        title: 'Institution-Branded Multi-Tenancy',
        description:
          'Deploy white-label branding across campuses while maintaining isolated tenant data and role-based permissions.',
      },
    ],
    implementationProcess: [
      {
        phase: '01',
        title: 'Tenant & White-Label Setup',
        description: 'Configure institutional identity, academic sessions, campus branches, and custom branding.',
      },
      {
        phase: '02',
        title: 'Data & Role Onboarding',
        description: 'Import student, teacher, and class rosters and assign granular role-based permissions.',
      },
      {
        phase: '03',
        title: 'Fee, Transport & Academic Mapping',
        description: 'Define fee schedules, automated billing rules, subjects, and transport routes.',
      },
      {
        phase: '04',
        title: 'Portal Launch & Ongoing Support',
        description: 'Enable Parent and Student Portals with guided onboarding for administrators and faculty.',
      },
    ],
    interactiveModules: [
      {
        id: 'students',
        tabLabel: 'Students',
        title: 'Student & Admission Directory',
        summary: 'Illustrative preview of unified student profiles, enrollments, and academic sections.',
        metrics: [
          { label: 'Active Enrollments', value: '1,420', detail: 'Grades 1 – 12' },
          { label: 'Pending Admissions', value: '38', detail: 'Document review' },
          { label: 'Active Sections', value: '42', detail: 'Academic term' },
        ],
        rows: [
          { primary: 'Aarav Mehta', secondary: 'Grade 10 · Section A', status: 'Enrolled', value: 'SCH-2041' },
          { primary: 'Elena Rostova', secondary: 'Grade 8 · Section B', status: 'Enrolled', value: 'SCH-1894' },
          { primary: 'Daniel Okafor', secondary: 'Grade 11 · Science', status: 'Admission Verified', value: 'ADM-0912' },
          { primary: 'Sophia Lin', secondary: 'Grade 6 · Section C', status: 'Enrolled', value: 'SCH-1650' },
        ],
      },
      {
        id: 'attendance',
        tabLabel: 'Attendance',
        title: 'Daily Attendance & Classroom Logs',
        summary: 'Illustrative preview of section-wise roll calls and automated parent notifications.',
        metrics: [
          { label: 'Present Today', value: '96.4%', detail: '1,369 students' },
          { label: 'Excused Leave', value: '34', detail: 'Parent verified' },
          { label: 'Teacher Attendance', value: '98.8%', detail: '84 of 85 staff' },
        ],
        rows: [
          { primary: 'Grade 10 · Section A', secondary: 'Homeroom: R. Sharma', status: 'Submitted', value: '35 / 36' },
          { primary: 'Grade 9 · Section B', secondary: 'Homeroom: M. Patel', status: 'Submitted', value: '34 / 35' },
          { primary: 'Grade 12 · Commerce', secondary: 'Homeroom: K. Nair', status: 'Submitted', value: '38 / 40' },
          { primary: 'Grade 7 · Section A', secondary: 'Homeroom: L. Chen', status: 'Submitted', value: '33 / 33' },
        ],
      },
      {
        id: 'fees',
        tabLabel: 'Fees',
        title: 'Fee Management & Automated Billing',
        summary: 'Illustrative preview of automated term invoices, collection states, and ledger receipts.',
        metrics: [
          { label: 'Term Collection', value: '91.2%', detail: 'Automated billing' },
          { label: 'Invoices Issued', value: '1,420', detail: 'Term 2 cycle' },
          { label: 'Pending Dues', value: '125', detail: 'Auto-reminders active' },
        ],
        rows: [
          { primary: 'Tuition & Lab Fee · Q2', secondary: 'Batch: Grade 10', status: 'Paid', value: 'INV-8841' },
          { primary: 'Transport Route 04', secondary: 'Monthly Pass', status: 'Paid', value: 'INV-8842' },
          { primary: 'Tuition & Exam Fee · Q2', secondary: 'Batch: Grade 8', status: 'Scheduled', value: 'INV-8843' },
          { primary: 'Annual Library & Sports', secondary: 'Batch: Grade 11', status: 'Paid', value: 'INV-8844' },
        ],
      },
      {
        id: 'online-exams',
        tabLabel: 'Online Exams',
        title: 'Online Examinations & Live Proctoring',
        summary: 'Illustrative preview of active digital assessments, proctoring status, and report cards.',
        metrics: [
          { label: 'Scheduled Exams', value: '14', detail: 'Mid-term window' },
          { label: 'Proctored Sessions', value: '312', detail: 'Active verification' },
          { label: 'Report Cards Ready', value: '890', detail: 'Published to portal' },
        ],
        rows: [
          { primary: 'Mathematics · Grade 10', secondary: 'Live Proctoring Enabled', status: 'In Progress', value: '72 / 72' },
          { primary: 'Physics · Grade 12', secondary: 'Question Bank Set B', status: 'Completed', value: '64 / 64' },
          { primary: 'English Literature · Grade 9', secondary: 'Rubric Evaluation', status: 'Graded', value: '70 / 70' },
          { primary: 'Computer Science · Grade 11', secondary: 'Lab & Theory', status: 'Scheduled', value: '58 Candidates' },
        ],
      },
      {
        id: 'parent-portal',
        tabLabel: 'Parent Portal',
        title: 'Parent & Student Portal Feed',
        summary: 'Illustrative preview of unified homework, transport tracking, notices, and report cards.',
        metrics: [
          { label: 'Homework Published', value: '48', detail: 'This week' },
          { label: 'Transport Routes', value: '16', detail: 'Active buses' },
          { label: 'Portal Notices', value: '12', detail: 'Term calendar' },
        ],
        rows: [
          { primary: 'Physics Lab Assignment', secondary: 'Due Thursday · Grade 10', status: 'Assigned', value: 'Submitted' },
          { primary: 'Route 04 Morning Pickup', secondary: 'Stop: Oakwood Avenue', status: 'Completed', value: '07:42 AM' },
          { primary: 'Mid-Term Report Card', secondary: 'Term 1 Academic Summary', status: 'Published', value: 'PDF Ready' },
          { primary: 'Term 2 Fee Receipt', secondary: 'Automated Receipt', status: 'Verified', value: 'RCPT-419' },
        ],
      },
    ],
    pricingSummary: {
      model: 'Institutional & Multi-Campus Licensing',
      note: 'Licensing is tailored by student enrollment volume, selected modules, and white-label deployment requirements. Request a personalized quote during your product demo.',
    },
    faqs: [
      {
        question: 'Does Scholastica ERP support multiple school branches?',
        answer:
          'Yes. Scholastica ERP is built on a multi-tenant architecture with white-label branding options, allowing school groups to manage separate campuses with isolated data and unified oversight.',
      },
      {
        question: 'How does live exam proctoring work in Online Examinations?',
        answer:
          'Online Examinations include integrated live exam proctoring controls to monitor assessment sessions and maintain academic integrity before grades flow into Report Cards.',
      },
      {
        question: 'Are separate portals provided for parents and students?',
        answer:
          'Yes. Dedicated Parent and Student Portals give families clear visibility into attendance, homework, fee billing, transport updates, and published report cards.',
      },
    ],
    relatedBlogSlugs: ['unifying-school-operations-with-multi-tenant-erp'],
    heroImageKey: 'scholastica',
  },
  {
    id: 'prod-workventory',
    slug: 'workventory',
    name: 'Workventory',
    shortName: 'Workventory',
    category: 'HRMS and Workforce Management Software',
    tagline: 'Smarter Workforce Management, All in One Place.',
    headline: 'Bring Your Workforce Into Focus.',
    shortDescription:
      'Connected HRMS and workforce operations platform with web dashboard, Android app, offline-resilient GPS/selfie attendance, leave, payroll, and project site management.',
    fullDescription:
      'Workventory is AVERIQO TECHNOLOGIES’ workforce operations and HRMS platform. One shared backend serves both the web dashboard and the Android application—enabling employee management, selfie and GPS punch tracking that works reliably through poor signal, geo-fenced work locations, leave approvals, structured payroll runs with PDF payslips, and strict role-based administration.',
    websiteUrl: 'https://workventory-frontend.vercel.app/',
    deploymentStatus: 'live',
    themeKey: 'workventory',
    accentColor: '#10B981',
    secondaryAccentColor: '#14B8A6',
    nodePositionSeed: {
      orbitRadius: 3.1,
      orbitAngleDeg: 205,
      elevation: -0.35,
    },
    features: [
      'Employee Management',
      'Attendance Management',
      'Leave Management',
      'Payroll Management',
      'Project Management',
      'Department Management',
      'Employee Profiles',
      'Workforce Operations',
      'Role-Based Access',
      'Web Dashboard',
      'Android Application',
      'Poor Network Connectivity Support',
    ],
    targetAudience: ['Businesses', 'Enterprises', 'HR Departments', 'Corporate Teams'],
    supportedDevices: [
      'Web Dashboard (Desktop & Tablet)',
      'Android Application (Encrypted Offline Support)',
    ],
    userRoles: [
      {
        role: 'Super Admin',
        scope: 'Complete organization configuration, role permission adjustments, and full audit log visibility.',
      },
      {
        role: 'Director / Administrator',
        scope: 'Executive workforce visibility, multi-department oversight, and payroll approval governance.',
      },
      {
        role: 'GM / HR',
        scope: 'Employee profiles, bulk import, leave policies, salary components, statutory settings, and payroll runs.',
      },
      {
        role: 'Project Manager',
        scope: 'Project sites, assigned team scope, attendance corrections, and work location monitoring for their team.',
      },
      {
        role: 'Reporting User',
        scope: 'Scoped team attendance reviews, leave approvals, and daily operational check-ins.',
      },
      {
        role: 'Employee',
        scope: 'Android punch in/out with selfie and GPS, leave applications, and finalized PDF payslip downloads.',
      },
    ],
    benefits: [
      {
        title: 'Attendance That Holds Up Offline',
        description:
          'Punches made in poor signal areas are saved encrypted on the Android device (tied to the phone keystore) and uploaded with the original timestamp once connectivity returns.',
      },
      {
        title: 'From Leave Request to Payslip in One Flow',
        description:
          'Approved leave feeds directly into attendance and payroll runs (draft, review, approval, finalization, payment) without double data entry.',
      },
      {
        title: 'Privacy-Respecting Location Governance',
        description:
          'Location is recorded only during active work sessions with explicit in-app consent and geo-fence radius alerts.',
      },
      {
        title: 'Strict Role-Based Administration',
        description:
          'Six built-in roles ensure payroll access never implies location access and every sensitive change is recorded in the audit trail.',
      },
    ],
    implementationProcess: [
      {
        phase: '01',
        title: 'Departments, Roles & Work Locations',
        description: 'Define company departments, geo-fenced work sites, shifts, and six-tier role permissions.',
      },
      {
        phase: '02',
        title: 'Bulk Employee Onboarding',
        description: 'Import employee profiles and issue secure first sign-in access for web and Android.',
      },
      {
        phase: '03',
        title: 'Leave & Payroll Configuration',
        description: 'Set leave carry-forward rules, salary components, and statutory payroll workflows.',
      },
      {
        phase: '04',
        title: 'Live Operations & Audit Control',
        description: 'Launch Android punch tracking, manager approvals, and PDF payslip distribution.',
      },
    ],
    interactiveModules: [
      {
        id: 'employees',
        tabLabel: 'Employees',
        title: 'Employee Profiles & Department Scope',
        summary: 'Illustrative preview of employee directories, departments, reporting lines, and role scope.',
        metrics: [
          { label: 'Active Employees', value: '248', detail: '9 departments' },
          { label: 'Android Connected', value: '231', detail: 'App enrolled' },
          { label: 'Built-in Roles', value: '6', detail: 'Audit logged' },
        ],
        rows: [
          { primary: 'Nadia Alvarez', secondary: 'Engineering · Project Manager', status: 'Active', value: 'EMP-104' },
          { primary: 'Rohan Kulkarni', secondary: 'Field Operations · Site Lead', status: 'Active', value: 'EMP-118' },
          { primary: 'Hannah Brooks', secondary: 'People & HR · GM / HR', status: 'Active', value: 'EMP-029' },
          { primary: 'Marcus Vance', secondary: 'Infrastructure · Employee', status: 'Active', value: 'EMP-192' },
        ],
      },
      {
        id: 'attendance',
        tabLabel: 'Attendance',
        title: 'Selfie, GPS & Offline-Resilient Attendance',
        summary: 'Illustrative preview of daily shift punches, geo-fence verification, and offline sync status.',
        metrics: [
          { label: 'Punched In', value: '219', detail: 'Verified GPS & selfie' },
          { label: 'Offline Synced', value: '14', detail: 'Original timestamp preserved' },
          { label: 'Geo-Fence Alerts', value: '2', detail: 'Pending manager review' },
        ],
        rows: [
          { primary: 'Site Alpha · North Hub', secondary: '08:58 AM · Inside Geo-Fence', status: 'Present', value: 'GPS Verified' },
          { primary: 'Field Unit 03', secondary: '09:04 AM · Queued Offline', status: 'Synced', value: 'Encrypted Upload' },
          { primary: 'Corporate HQ', secondary: '09:16 AM · Shift 09:00', status: 'Late', value: '16m variance' },
          { primary: 'Logistics Annex', secondary: '08:45 AM · Outside Radius', status: 'Alert Sent', value: 'Review Needed' },
        ],
      },
      {
        id: 'leave',
        tabLabel: 'Leave',
        title: 'Leave Applications & Balances',
        summary: 'Illustrative preview of mobile leave requests, manager approvals, and carry-forward balances.',
        metrics: [
          { label: 'Pending Approvals', value: '7', detail: 'Web & Android' },
          { label: 'Approved Today', value: '11', detail: 'Synced to payroll' },
          { label: 'Leave Types', value: '5', detail: 'Carry-forward enabled' },
        ],
        rows: [
          { primary: 'Priya Nair · Annual Leave', secondary: '3 Days · Engineering', status: 'Approved', value: '14d Balance' },
          { primary: 'David Kim · Sick Leave', secondary: '1 Day · Operations', status: 'Pending', value: '8d Balance' },
          { primary: 'Sara Jenkins · Casual Leave', secondary: '2 Days · Finance', status: 'Approved', value: '6d Balance' },
          { primary: 'Omar Farooq · Comp Off', secondary: '1 Day · Field Team', status: 'Approved', value: '2d Balance' },
        ],
      },
      {
        id: 'payroll',
        tabLabel: 'Payroll',
        title: 'Structured Payroll Runs & PDF Payslips',
        summary: 'Illustrative preview of draft, review, approval, finalization, and employee payslip access.',
        metrics: [
          { label: 'Current Cycle', value: 'Review', detail: '248 employees' },
          { label: 'Attendance Linked', value: '100%', detail: 'Zero double entry' },
          { label: 'PDF Payslips', value: 'Ready', detail: 'Upon finalization' },
        ],
        rows: [
          { primary: 'November Payroll Run', secondary: 'Step 2 of 5 · HR & Finance', status: 'In Review', value: '248 Staff' },
          { primary: 'October Payroll Run', secondary: 'Step 5 of 5 · Payment Complete', status: 'Finalized', value: 'PDF Issued' },
          { primary: 'Statutory Deductions', secondary: 'Automated Component Rules', status: 'Verified', value: 'Compliant' },
          { primary: 'Leave Encashment Batch', secondary: 'Year-End Policy', status: 'Draft', value: '18 Eligible' },
        ],
      },
      {
        id: 'projects',
        tabLabel: 'Projects',
        title: 'Projects & Geo-Fenced Work Locations',
        summary: 'Illustrative preview of project teams, assigned members, and site perimeter controls.',
        metrics: [
          { label: 'Active Projects', value: '18', detail: 'Across 4 regions' },
          { label: 'Geo-Fenced Sites', value: '26', detail: 'Configured radii' },
          { label: 'Assigned Members', value: '184', detail: 'Scoped visibility' },
        ],
        rows: [
          { primary: 'Metro Grid Expansion', secondary: '24 Members · 300m Radius', status: 'Active', value: 'Site North' },
          { primary: 'Campus Network Upgrade', secondary: '16 Members · 150m Radius', status: 'Active', value: 'Site East' },
          { primary: 'Warehouse Automation', secondary: '32 Members · 250m Radius', status: 'Active', value: 'Zone B' },
          { primary: 'HQ Operations', secondary: '68 Members · 100m Radius', status: 'Active', value: 'Main Campus' },
        ],
      },
    ],
    pricingSummary: {
      model: 'Organization & Workforce Tier Licensing',
      note: 'Pricing scales based on active employee seats, web/Android modules, and enterprise support requirements. Book a demo for an accurate quote.',
    },
    faqs: [
      {
        question: 'How does Workventory handle attendance in areas with poor network connectivity?',
        answer:
          'The Android application stores offline punch records and permitted GPS fixes in an encrypted local database tied to the device keystore, automatically syncing with original timestamps when signal returns.',
      },
      {
        question: 'Is employee location tracked outside working hours?',
        answer:
          'No. Location is recorded only during active work sessions in accordance with company policy, with explicit consent displayed inside the application.',
      },
      {
        question: 'Can employees access payslips and apply for leave from their phone?',
        answer:
          'Yes. Employees use the Android application to punch in/out, submit leave applications, and download finalized PDF payslips.',
      },
    ],
    relatedBlogSlugs: ['designing-offline-first-workforce-attendance'],
    heroImageKey: 'workventory',
  },
];

export const SEED_SOLUTIONS: SeedSolution[] = [
  {
    slug: 'education-management',
    title: 'Education Management & School Administration',
    eyebrow: 'Education Solutions',
    headline: 'Structured Clarity for Modern Schools & Academic Institutions.',
    description:
      'Powered by Scholastica ERP, our education solutions unify admissions, academic delivery, automated fee billing, proctored online exams, and parent engagement into a single multi-tenant platform.',
    relatedProductSlug: 'scholastica-erp',
    sections: [
      {
        id: 'education-management',
        title: 'Academic & Student Lifecycle Management',
        summary:
          'Connect every stage of the student journey—from digital admission inquiries and enrollment through classroom attendance, homework, online examinations, and final report cards.',
        capabilities: [
          'Student Management & Admission Workflows',
          'Teacher & Academic Curriculum Planning',
          'Homework Management & Digital Report Cards',
          'Online Examinations with Live Proctoring',
        ],
      },
      {
        id: 'school-administration',
        title: 'School Administration & Multi-Campus Governance',
        summary:
          'Equip principals, bursars, and institution directors with automated fee billing, transport route tracking, white-label branding, and strict role-based permissions.',
        capabilities: [
          'Fee Management & Automated Billing Cycles',
          'Transport Management & Route Oversight',
          'Multi-Tenant Architecture & White-Label Branding',
          'Parent Portal, Student Portal & Institutional Analytics',
        ],
      },
    ],
    outcomes: [
      {
        title: 'Single Source of Institutional Truth',
        detail: 'Eliminate fragmented spreadsheets across admissions, academics, and fee accounting.',
      },
      {
        title: 'Transparent Parent Communication',
        detail: 'Give families direct access to attendance logs, homework, receipts, and report cards.',
      },
      {
        title: 'Multi-Branch Governance',
        detail: 'Operate multiple schools under one unified platform with isolated tenant data.',
      },
    ],
  },
  {
    slug: 'workforce-management',
    title: 'Human Resource & Workforce Management',
    eyebrow: 'Enterprise Workforce Solutions',
    headline: 'Dependable HRMS & Field Operations for Distributed Teams.',
    description:
      'Powered by Workventory, our workforce solutions bridge corporate HR offices and field project sites through one shared backend powering both the web dashboard and Android app.',
    relatedProductSlug: 'workventory',
    sections: [
      {
        id: 'hrm',
        title: 'Human Resource Management (HRMS)',
        summary:
          'Centralize employee profiles, department structures, leave balances, and end-to-end payroll runs—moving cleanly from draft and review to finalized PDF payslips.',
        capabilities: [
          'Employee Management, Profiles & Bulk Import',
          'Department Structure & Reporting Hierarchies',
          'Leave Applications, Carry-Forward & Encashment',
          'Payroll Management, Statutory Rules & PDF Payslips',
        ],
      },
      {
        id: 'workforce-operations',
        title: 'Workforce & Field Site Operations',
        summary:
          'Maintain accurate attendance even when connectivity drops. Employees punch in with selfie and GPS verification on Android, encrypted offline when needed, with geo-fenced work locations.',
        capabilities: [
          'Selfie & GPS Attendance with Geo-Fence Alerts',
          'Encrypted Offline Sync for Poor Network Zones',
          'Project Management & Site-Scoped Team Visibility',
          'Six Built-In Roles with Complete Audit Trails',
        ],
      },
    ],
    outcomes: [
      {
        title: 'Zero Double Data Entry',
        detail: 'Approved leave and verified shift attendance flow straight into payroll calculations.',
      },
      {
        title: 'Resilient Field Accountability',
        detail: 'Encrypted local storage ensures remote sites never lose attendance timestamps.',
      },
      {
        title: 'Privacy-First Access Control',
        detail: 'Server-enforced permissions separate payroll, HR, and work-session location visibility.',
      },
    ],
  },
];

export const SEED_BLOG_POSTS = [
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

export const SEED_PRODUCT_UPDATES = [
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

export const SEED_JOBS = [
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

export const SEED_GLOBAL_FAQS = [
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
