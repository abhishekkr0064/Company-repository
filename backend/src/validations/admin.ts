import { z } from 'zod';

export const createLeadSchema = z.object({
  fullName: z.string().trim().min(1, 'Full name and email are required.'),
  email: z.string().trim().email('Full name and email are required.'),
  phone: z.string().optional(),
  organizationName: z.string().optional(),
  productInterest: z.string().optional(),
  message: z.string().optional(),
  source: z
    .enum(['website_demo_form', 'website_contact_form', 'support_portal', 'manual', 'referral'])
    .optional(),
  status: z
    .enum([
      'New',
      'Contacted',
      'Qualified',
      'Demo Scheduled',
      'Demo Completed',
      'Proposal Sent',
      'Converted',
      'Lost',
      'Archived',
    ])
    .optional(),
  priority: z.enum(['Low', 'Medium', 'High', 'Urgent']).optional(),
  assignedTo: z.string().optional(),
});

export const createAdminUserSchema = z.object({
  name: z.string().trim().min(1, 'Name, valid email, and password (min 10 chars) are required.'),
  email: z.string().trim().email('Name, valid email, and password (min 10 chars) are required.'),
  password: z.string().min(10, 'Name, valid email, and password (min 10 chars) are required.'),
  roleSlug: z.string().trim().optional(),
});
