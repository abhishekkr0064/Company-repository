import { connectDB } from '@/server/db/connect';
import { ensureSeeded } from '@/server/db/seed';
import { Menu, Page } from '@/server/models/Cms';
import { Product, ProductPricing, Solution } from '@/server/models/Product';
import {
  BlogCategory,
  BlogPost,
  CaseStudy,
  FAQ,
  Job,
  ProductUpdate,
  TeamMember,
  Testimonial,
} from '@/server/models/Content';
import { AnimationSettings, Redirect, SiteSettings } from '@/server/models/System';

function serialize<T>(data: T): T {
  return JSON.parse(JSON.stringify(data)) as T;
}

export async function getPublicBootstrap() {
  await connectDB();
  await ensureSeeded();

  const [settings, animationSettings, menus, products, solutions] = await Promise.all([
    SiteSettings.findOne({ key: 'default' }).lean(),
    AnimationSettings.findOne({ key: 'default' }).lean(),
    Menu.find({}).lean(),
    Product.find({ status: { $ne: 'Archived' }, deletedAt: null })
      .sort({ displayOrder: 1, createdAt: 1 })
      .lean(),
    Solution.find({ isPublished: true }).sort({ displayOrder: 1 }).lean(),
  ]);

  return serialize({
    settings,
    animationSettings,
    menus: {
      header: menus.find((m) => m.location === 'header')?.items || [],
      footer: menus.find((m) => m.location === 'footer')?.items || [],
      mobile: menus.find((m) => m.location === 'mobile')?.items || [],
    },
    products,
    solutions,
  });
}

export async function getPublicPage(slug: string) {
  await connectDB();
  await ensureSeeded();
  const now = new Date();
  const page = await Page.findOne({
    slug: slug.toLowerCase(),
    deletedAt: null,
    $or: [
      { status: 'published' },
      { status: 'scheduled', scheduledAt: { $lte: now } },
    ],
  }).lean();
  return page ? serialize(page) : null;
}

export async function getActiveRedirect(pathname: string) {
  await connectDB();
  await ensureSeeded();
  const redir = await Redirect.findOne({ fromPath: pathname, isActive: true }).lean();
  if (redir) {
    await Redirect.updateOne({ _id: redir._id }, { $inc: { hits: 1 } });
  }
  return redir ? serialize(redir) : null;
}

export async function getPublicProducts() {
  await connectDB();
  await ensureSeeded();
  const products = await Product.find({ status: { $ne: 'Archived' }, deletedAt: null })
    .sort({ displayOrder: 1, createdAt: 1 })
    .lean();
  return serialize(products);
}

export async function getPublicProductBySlug(slug: string) {
  await connectDB();
  await ensureSeeded();
  const product = await Product.findOne({
    slug: slug.toLowerCase(),
    status: { $ne: 'Archived' },
    deletedAt: null,
  }).lean();
  if (!product) return null;
  const pricing = await ProductPricing.find({ productId: product._id, isActive: true })
    .sort({ displayOrder: 1 })
    .lean();
  return serialize({ product, pricing });
}

export async function getPublicSolutions() {
  await connectDB();
  await ensureSeeded();
  return serialize(await Solution.find({ isPublished: true }).sort({ displayOrder: 1 }).lean());
}

export async function getPublicSolutionBySlug(slug: string) {
  await connectDB();
  await ensureSeeded();
  const sol = await Solution.findOne({ slug: slug.toLowerCase(), isPublished: true }).lean();
  return sol ? serialize(sol) : null;
}

export async function getPublicBlogs() {
  await connectDB();
  await ensureSeeded();
  const now = new Date();
  const [posts, categories] = await Promise.all([
    BlogPost.find({
      deletedAt: null,
      $or: [
        { status: 'published' },
        { status: 'scheduled', scheduledAt: { $lte: now } },
      ],
    })
      .sort({ publishedAt: -1, createdAt: -1 })
      .lean(),
    BlogCategory.find({}).sort({ name: 1 }).lean(),
  ]);
  return serialize({ posts, categories });
}

export async function getPublicBlogBySlug(slug: string) {
  await connectDB();
  await ensureSeeded();
  const now = new Date();
  const post = await BlogPost.findOne({
    slug: slug.toLowerCase(),
    deletedAt: null,
    $or: [
      { status: 'published' },
      { status: 'scheduled', scheduledAt: { $lte: now } },
    ],
  }).lean();
  return post ? serialize(post) : null;
}

export async function getPublicCaseStudies() {
  await connectDB();
  await ensureSeeded();
  return serialize(await CaseStudy.find({ isPublished: true }).sort({ publishedAt: -1 }).lean());
}

export async function getPublicCaseStudyBySlug(slug: string) {
  await connectDB();
  await ensureSeeded();
  const cs = await CaseStudy.findOne({ slug: slug.toLowerCase(), isPublished: true }).lean();
  return cs ? serialize(cs) : null;
}

export async function getPublicTestimonials() {
  await connectDB();
  await ensureSeeded();
  return serialize(await Testimonial.find({ isPublished: true }).sort({ createdAt: -1 }).lean());
}

export async function getPublicFaqs() {
  await connectDB();
  await ensureSeeded();
  return serialize(await FAQ.find({ isPublished: true }).sort({ displayOrder: 1 }).lean());
}

export async function getPublicUpdates() {
  await connectDB();
  await ensureSeeded();
  return serialize(await ProductUpdate.find({ isPublished: true }).sort({ date: -1 }).lean());
}

export async function getPublicJobs() {
  await connectDB();
  await ensureSeeded();
  return serialize(await Job.find({ isOpen: true }).sort({ createdAt: -1 }).lean());
}

export async function getPublicJobBySlug(slug: string) {
  await connectDB();
  await ensureSeeded();
  const job = await Job.findOne({ slug: slug.toLowerCase(), isOpen: true }).lean();
  return job ? serialize(job) : null;
}

export async function getPublicTeam() {
  await connectDB();
  await ensureSeeded();
  return serialize(await TeamMember.find({ isVisible: true }).sort({ displayOrder: 1 }).lean());
}
