import mongoose, { Schema, type InferSchemaType } from 'mongoose';

const LeadNoteSchema = new Schema(
  {
    authorName: { type: String, default: 'Admin' },
    authorEmail: { type: String, default: '' },
    note: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const LeadSchema = new Schema(
  {
    referenceId: { type: String, required: true, unique: true, index: true },
    type: {
      type: String,
      enum: ['demo', 'contact', 'support', 'manual'],
      required: true,
      index: true,
    },
    source: {
      type: String,
      enum: [
        'website_demo_form',
        'website_contact_form',
        'support_portal',
        'manual',
        'referral',
        'homepage',
        'product_page',
        'service_page',
        'industry_page',
        'contact_page',
        'hero_slider',
        'partnership_page',
        'blog',
        'campaign',
      ],
      default: 'website_contact_form',
      index: true,
    },
    status: {
      type: String,
      enum: [
        'New',
        'Contacted',
        'Qualified',
        'Demo Scheduled',
        'Demo Completed',
        'Proposal Sent',
        'Converted',
        'Lost',
        'Archived',
      ],
      default: 'New',
      index: true,
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Urgent'],
      default: 'Medium',
    },
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true, index: true },
    phone: { type: String, default: '' },
    organizationName: { type: String, default: '' },
    designation: { type: String, default: '' },
    country: { type: String, default: '' },
    state: { type: String, default: '' },
    city: { type: String, default: '' },
    productInterest: { type: String, default: '' },
    organisationSize: { type: String, default: '' },
    topic: { type: String, default: '' },
    severity: { type: String, default: '' },
    subject: { type: String, default: '' },
    message: { type: String, default: '' },
    assignedTo: { type: String, default: '' },
    followUpDate: { type: Date, default: null },
    utmSource: { type: String, default: '' },
    utmMedium: { type: String, default: '' },
    utmCampaign: { type: String, default: '' },
    referrer: { type: String, default: '' },
    landingPage: { type: String, default: '' },
    selectedProduct: { type: String, default: '' },
    selectedService: { type: String, default: '' },
    notes: { type: [LeadNoteSchema], default: [] },
    isDeleted: { type: Boolean, default: false, index: true },
  },
  { timestamps: true }
);

const DemoRequestSchema = new Schema(
  {
    referenceId: { type: String, required: true, unique: true, index: true },
    leadId: { type: Schema.Types.ObjectId, ref: 'Lead', default: null },
    fullName: { type: String, required: true },
    businessEmail: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, default: '' },
    organizationName: { type: String, required: true },
    designation: { type: String, default: '' },
    country: { type: String, default: '' },
    state: { type: String, default: '' },
    city: { type: String, default: '' },
    productInterest: { type: String, required: true, index: true },
    organisationSize: { type: String, default: '' },
    preferredDemoDate: { type: String, required: true, index: true },
    preferredTime: { type: String, required: true },
    timeZone: { type: String, default: 'UTC' },
    requirements: { type: String, default: '' },
    assignedSpecialist: { type: String, default: 'Product Solutions Team' },
    meetingLink: { type: String, default: '' },
    demoStatus: {
      type: String,
      enum: ['Pending', 'Confirmed', 'Completed', 'Rescheduled', 'Cancelled'],
      default: 'Pending',
      index: true,
    },
    rescheduleHistory: {
      type: [{ fromDate: String, fromTime: String, toDate: String, toTime: String, reason: String, at: Date }],
      default: [],
    },
  },
  { timestamps: true }
);

const JobPostingSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true, trim: true },
    department: { type: String, required: true },
    location: { type: String, required: true },
    employmentType: { type: String, default: 'Full-Time' },
    summary: { type: String, required: true },
    responsibilities: { type: [String], default: [] },
    requirements: { type: [String], default: [] },
    isOpen: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

const JobApplicationSchema = new Schema(
  {
    referenceId: { type: String, required: true, unique: true, index: true },
    jobSlug: { type: String, required: true, index: true },
    jobTitle: { type: String, default: '' },
    fullName: { type: String, required: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, default: '' },
    location: { type: String, default: '' },
    portfolioUrl: { type: String, default: '' },
    linkedinUrl: { type: String, default: '' },
    experienceYears: { type: String, default: '' },
    coverNote: { type: String, default: '' },
    resumeFile: {
      filename: { type: String, default: '' },
      originalName: { type: String, default: '' },
      mimeType: { type: String, default: '' },
      size: { type: Number, default: 0 },
      storagePath: { type: String, default: '' },
    },
    status: {
      type: String,
      enum: ['Applied', 'Shortlisted', 'Interview Scheduled', 'Offer Sent', 'Rejected', 'Hired'],
      default: 'Applied',
      index: true,
    },
    reviewerNotes: { type: String, default: '' },
  },
  { timestamps: true }
);

export type LeadDoc = InferSchemaType<typeof LeadSchema>;
export type DemoRequestDoc = InferSchemaType<typeof DemoRequestSchema>;
export const LeadModel = mongoose.models.Lead || mongoose.model('Lead', LeadSchema);
export const DemoRequestModel =
  mongoose.models.DemoRequest || mongoose.model('DemoRequest', DemoRequestSchema);
export const JobPostingModel =
  mongoose.models.JobPosting || mongoose.model('JobPosting', JobPostingSchema);
export const JobApplicationModel =
  mongoose.models.JobApplication || mongoose.model('JobApplication', JobApplicationSchema);
