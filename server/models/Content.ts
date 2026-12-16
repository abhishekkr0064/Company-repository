import mongoose, { Schema, type InferSchemaType } from 'mongoose';

const BlogPostSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true, trim: true },
    excerpt: { type: String, required: true },
    category: { type: String, default: 'Engineering' },
    tags: { type: [String], default: [] },
    publishedAt: { type: String, default: '' },
    readTime: { type: String, default: '5 min read' },
    author: {
      name: { type: String, default: 'AVERIQO Engineering' },
      role: { type: String, default: 'Product Team' },
    },
    relatedProductSlug: { type: String, default: '' },
    featuredImage: { type: String, default: '' },
    contentHtml: { type: String, default: '' },
    content: { type: [String], default: [] },
    keyTakeaways: { type: [String], default: [] },
    status: {
      type: String,
      enum: ['draft', 'published', 'scheduled', 'archived'],
      default: 'published',
      index: true,
    },
    scheduledFor: { type: Date, default: null },
    seo: {
      metaTitle: { type: String, default: '' },
      metaDescription: { type: String, default: '' },
    },
    revisions: {
      type: [
        {
          title: String,
          excerpt: String,
          contentHtml: String,
          savedAt: Date,
        },
      ],
      default: [],
    },
  },
  { timestamps: true }
);

const TaxonomySchema = new Schema(
  {
    kind: { type: String, enum: ['category', 'tag'], required: true, index: true },
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true, lowercase: true },
    description: { type: String, default: '' },
  },
  { timestamps: true }
);
TaxonomySchema.index({ kind: 1, slug: 1 }, { unique: true });

const CaseStudySchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true },
    organization: { type: String, required: true },
    industry: { type: String, required: true },
    productSlug: { type: String, default: '' },
    summary: { type: String, required: true },
    challenge: { type: String, default: '' },
    solution: { type: String, default: '' },
    verifiedOutcomes: { type: [String], default: [] },
    publishedAt: { type: String, default: '' },
    status: { type: String, enum: ['draft', 'published'], default: 'published', index: true },
    approved: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const TestimonialSchema = new Schema(
  {
    quote: { type: String, required: true },
    authorName: { type: String, required: true },
    authorRole: { type: String, default: '' },
    organization: { type: String, default: '' },
    productName: { type: String, default: '' },
    rating: { type: Number, default: 5 },
    verified: { type: Boolean, default: true },
    status: { type: String, enum: ['draft', 'published'], default: 'published', index: true },
  },
  { timestamps: true }
);

const FaqSchema = new Schema(
  {
    category: { type: String, default: 'General' },
    productSlug: { type: String, default: '' },
    question: { type: String, required: true },
    answer: { type: String, required: true },
    sortOrder: { type: Number, default: 0 },
    status: { type: String, enum: ['draft', 'published'], default: 'published', index: true },
  },
  { timestamps: true }
);

const ProductUpdateSchema = new Schema(
  {
    productSlug: { type: String, required: true, index: true },
    productName: { type: String, required: true },
    version: { type: String, default: 'v1.0' },
    title: { type: String, required: true },
    category: { type: String, default: 'Feature Release' },
    date: { type: String, default: '' },
    summary: { type: String, required: true },
    highlights: { type: [String], default: [] },
    status: { type: String, enum: ['draft', 'published'], default: 'published', index: true },
  },
  { timestamps: true }
);

const StatisticSchema = new Schema(
  {
    label: { type: String, required: true },
    value: { type: Number, required: true },
    suffix: { type: String, default: '' },
    unit: { type: String, default: '' },
    verified: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const TeamMemberSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, required: true },
    department: { type: String, default: 'Engineering' },
    bio: { type: String, default: '' },
    avatarUrl: { type: String, default: '' },
    linkedinUrl: { type: String, default: '' },
    isLeadership: { type: Boolean, default: false },
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export type BlogPostDoc = InferSchemaType<typeof BlogPostSchema>;
export const BlogPostModel = mongoose.models.BlogPost || mongoose.model('BlogPost', BlogPostSchema);
export const TaxonomyModel = mongoose.models.Taxonomy || mongoose.model('Taxonomy', TaxonomySchema);
export const CaseStudyModel =
  mongoose.models.CaseStudy || mongoose.model('CaseStudy', CaseStudySchema);
export const TestimonialModel =
  mongoose.models.Testimonial || mongoose.model('Testimonial', TestimonialSchema);
export const FaqModel = mongoose.models.Faq || mongoose.model('Faq', FaqSchema);
export const ProductUpdateModel =
  mongoose.models.ProductUpdate || mongoose.model('ProductUpdate', ProductUpdateSchema);
export const StatisticModel =
  mongoose.models.Statistic || mongoose.model('Statistic', StatisticSchema);
export const TeamMemberModel =
  mongoose.models.TeamMember || mongoose.model('TeamMember', TeamMemberSchema);
