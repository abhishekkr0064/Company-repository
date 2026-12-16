import mongoose, { Schema, type InferSchemaType } from 'mongoose';

const ProductSchema = new Schema(
  {
    id: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    shortName: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    tagline: { type: String, required: true },
    headline: { type: String, required: true },
    shortDescription: { type: String, required: true },
    fullDescription: { type: String, required: true },
    websiteUrl: { type: String, default: '' },
    demoVideoUrl: { type: String, default: '' },
    deploymentStatus: {
      type: String,
      enum: ['live', 'maintenance', 'preview'],
      default: 'live',
    },
    status: {
      type: String,
      enum: ['draft', 'published', 'archived'],
      default: 'published',
      index: true,
    },
    themeKey: { type: String, enum: ['scholastica', 'workventory', 'averiqo'], default: 'averiqo' },
    accentColor: { type: String, default: '#635BFF' },
    secondaryAccentColor: { type: String, default: '#00D4FF' },
    nodePositionSeed: {
      orbitRadius: { type: Number, default: 3.1 },
      orbitAngleDeg: { type: Number, default: 25 },
      elevation: { type: Number, default: 0.3 },
    },
    features: { type: [String], default: [] },
    targetAudience: { type: [String], default: [] },
    supportedDevices: { type: [String], default: [] },
    userRoles: { type: [{ role: String, scope: String }], default: [] },
    benefits: { type: [{ title: String, description: String }], default: [] },
    implementationProcess: {
      type: [{ phase: String, title: String, description: String }],
      default: [],
    },
    interactiveModules: { type: Schema.Types.Mixed, default: [] },
    pricingSummary: {
      model: { type: String, default: '' },
      note: { type: String, default: '' },
    },
    faqs: { type: [{ question: String, answer: String }], default: [] },
    relatedBlogSlugs: { type: [String], default: [] },
    heroImageKey: { type: String, enum: ['scholastica', 'workventory'], default: 'scholastica' },
    screenshots: { type: [String], default: [] },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const ProductFeatureSchema = new Schema(
  {
    productSlug: { type: String, required: true, index: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    category: { type: String, default: 'Core' },
    iconName: { type: String, default: 'CheckCircle2' },
    isHighlighted: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const PricingPlanSchema = new Schema(
  {
    productSlug: { type: String, required: true, index: true },
    name: { type: String, required: true, trim: true },
    badge: { type: String, default: '' },
    billingModel: { type: String, default: 'Custom Institutional / Enterprise Licensing' },
    priceLabel: { type: String, default: 'Custom Quote' },
    currency: { type: String, default: 'USD' },
    features: { type: [String], default: [] },
    ctaLabel: { type: String, default: 'Request Quote' },
    ctaHref: { type: String, default: '/book-demo' },
    isHighlighted: { type: Boolean, default: false },
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const SolutionSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true, trim: true },
    eyebrow: { type: String, default: '' },
    headline: { type: String, required: true },
    description: { type: String, required: true },
    relatedProductSlug: { type: String, default: '' },
    sections: {
      type: [
        {
          id: String,
          title: String,
          summary: String,
          capabilities: [String],
        },
      ],
      default: [],
    },
    outcomes: { type: [{ title: String, detail: String }], default: [] },
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export type ProductDoc = InferSchemaType<typeof ProductSchema>;
export const ProductModel = mongoose.models.Product || mongoose.model('Product', ProductSchema);
export const ProductFeatureModel =
  mongoose.models.ProductFeature || mongoose.model('ProductFeature', ProductFeatureSchema);
export const PricingPlanModel =
  mongoose.models.PricingPlan || mongoose.model('PricingPlan', PricingPlanSchema);
export const SolutionModel = mongoose.models.Solution || mongoose.model('Solution', SolutionSchema);
