import { PricingPlanModel, ProductFeatureModel, ProductModel, SolutionModel } from '../models/Product';
import { AppError } from '../middleware/errorHandler';

export const productService = {
  async listPublishedProducts() {
    return ProductModel.find({ status: 'published' }).sort({ sortOrder: 1 }).lean();
  },

  async getPublishedProductBySlug(slug: string) {
    const cleanSlug = slug.toLowerCase();
    const product = await ProductModel.findOne({ slug: cleanSlug, status: 'published' }).lean();
    if (!product) {
      throw new AppError('Product not found.', 404);
    }
    const [featureDetails, pricingPlans] = await Promise.all([
      ProductFeatureModel.find({ productSlug: cleanSlug }).sort({ sortOrder: 1 }).lean(),
      PricingPlanModel.find({ productSlug: cleanSlug, status: 'published' }).sort({ sortOrder: 1 }).lean(),
    ]);
    return { ...product, featureDetails, pricingPlans };
  },

  async listPublishedSolutions() {
    return SolutionModel.find({ status: 'published' }).sort({ sortOrder: 1 }).lean();
  },

  async getPublishedSolutionBySlug(slug: string) {
    const solution = await SolutionModel.findOne({ slug: slug.toLowerCase(), status: 'published' }).lean();
    if (!solution) {
      throw new AppError('Solution not found.', 404);
    }
    return solution;
  },

  async listAllProductsAdmin() {
    return ProductModel.find().sort({ sortOrder: 1 }).lean();
  },

  async createProductAdmin(body: Record<string, unknown>) {
    const slug = String(body.slug || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '-');
    if (!slug || !body.name) {
      throw new AppError('Product name and slug are required.', 400);
    }
    return ProductModel.create({
      ...body,
      id: body.id || `prod-${slug}`,
      slug,
    });
  },

  async updateProductAdmin(id: string, body: Record<string, unknown>) {
    return ProductModel.findByIdAndUpdate(id, { $set: body }, { returnDocument: 'after' });
  },

  async archiveProductAdmin(id: string) {
    await ProductModel.findByIdAndUpdate(id, { $set: { status: 'archived' } });
  },
};
