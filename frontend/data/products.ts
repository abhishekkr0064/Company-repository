import type { ProductData } from '@/types';

export const PRODUCTS: ProductData[] = [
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
    targetAudience: [
      'Businesses',
      'Enterprises',
      'HR Departments',
      'Corporate Teams',
    ],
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

export function getProductBySlug(slug: string): ProductData | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
