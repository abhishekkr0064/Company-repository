import { z } from 'zod';

export const demoFormSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  businessEmail: z.string().trim().email('Please enter a valid business or institutional email.'),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone number.')
    .max(24, 'Phone number is too long.'),
  organizationName: z.string().trim().min(2, 'Please enter your company or school name.'),
  designation: z.string().trim().min(2, 'Please enter your role or designation.'),
  country: z.string().trim().min(2, 'Please select or enter your country.'),
  state: z.string().trim().min(2, 'Please enter your state or province.'),
  city: z.string().trim().min(2, 'Please enter your city.'),
  productInterest: z.string().min(1, 'Please select a product.'),
  organisationSize: z.string().min(1, 'Please select your organization size.'),
  preferredDemoDate: z.string().min(1, 'Please select a preferred date.'),
  preferredTime: z.string().min(1, 'Please select a preferred time.'),
  timeZone: z.string().min(1, 'Please select your time zone.'),
  requirements: z
    .string()
    .trim()
    .min(10, 'Please briefly describe your requirements (at least 10 characters).'),
  privacyConsent: z.boolean().refine((val) => val === true, {
    message: 'You must accept the Privacy Policy to continue.',
  }),
});

export const contactFormSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  organization: z.string().trim().min(2, 'Please enter your organization name.'),
  topic: z.string().min(1, 'Please select an inquiry topic.'),
  message: z.string().trim().min(10, 'Please enter at least 10 characters.'),
  privacyConsent: z.boolean().refine((val) => val === true, {
    message: 'Please accept the Privacy Policy.',
  }),
});

export const supportFormSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  email: z.string().trim().email('Please enter your registered work email.'),
  organization: z.string().trim().min(2, 'Please enter your organization or school name.'),
  product: z.string().min(1, 'Please select the affected product.'),
  severity: z.string().min(1, 'Please select a priority level.'),
  subject: z.string().trim().min(4, 'Please enter a brief subject.'),
  details: z
    .string()
    .trim()
    .min(15, 'Please provide reproduction details (at least 15 characters).'),
});

export const jobApplicationSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z.string().trim().min(7, 'Please enter a valid phone number.'),
  roleSlug: z.string().min(1, 'Please select a position.'),
  location: z.string().trim().min(2, 'Please enter your city and country.'),
  portfolioUrl: z
    .string()
    .trim()
    .url('Please enter a valid URL (including https://).')
    .or(z.literal('')),
  linkedinUrl: z
    .string()
    .trim()
    .url('Please enter a valid LinkedIn URL (including https://).')
    .or(z.literal('')),
  experienceYears: z.string().min(1, 'Please select your years of experience.'),
  coverNote: z.string().trim().min(20, 'Please share a short note about your relevant work.'),
  privacyConsent: z.boolean().refine((val) => val === true, {
    message: 'Please accept the Privacy Policy to submit.',
  }),
});

export const setupSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email(),
  password: z.string().min(10, 'Password must be at least 10 characters.'),
});

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
  totpCode: z.string().trim().optional(),
});

export const analyticsEventSchema = z.object({
  eventType: z.enum(['page_view', 'product_click', 'demo_submit', 'contact_submit', 'job_apply']),
  path: z.string().max(300).optional(),
  referrer: z.string().max(500).optional(),
  productSlug: z.string().max(120).optional(),
});
