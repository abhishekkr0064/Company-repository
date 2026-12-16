import type { SolutionData } from '@/types';

export const SOLUTIONS: SolutionData[] = [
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

export function getSolutionBySlug(slug: string): SolutionData | undefined {
  return SOLUTIONS.find((s) => s.slug === slug);
}
