import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ProductDetailView } from '@/components/products/ProductDetailView';
import { buildPageMetadata } from '@/lib/seo';
import { blogService } from '@/services/blogService';
import { pageService } from '@/services/pageService';
import { productService } from '@/services/productService';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await productService.getProductBySlug(slug);
  if (!product) return { title: 'Product Not Found' };
  return buildPageMetadata({
    title: product.seo?.metaTitle || product.name,
    description: product.seo?.metaDescription || product.shortDescription,
    path: `/products/${product.slug}`,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, allBlogs, testimonials] = await Promise.all([
    productService.getProductBySlug(slug),
    blogService.getBlogs(),
    pageService.getTestimonials(),
  ]);

  if (!product) notFound();

  const relatedBlogs = allBlogs.filter(
    (b) =>
      b.relatedProductSlug === product.slug ||
      (product.relatedBlogSlugs || []).includes(b.slug)
  );
  const pricing = Array.isArray(product.pricingPlans) ? product.pricingPlans : [];

  return (
    <>
      <ProductDetailView
        product={product}
        relatedBlogs={relatedBlogs}
        testimonials={testimonials}
      />

      {pricing.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20 space-y-6">
          <div className="space-y-2">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
              Licensing &amp; Deployment Plans
            </h2>
            <p className="text-sm text-slate-600 dark:text-[#A1ABC3]">
              {product.pricingSummary?.model} — {product.pricingSummary?.note}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pricing.map((plan) => (
              <div
                key={String(plan._id || plan.name)}
                className={`rounded-2xl border p-6 sm:p-8 flex flex-col justify-between space-y-5 bg-white dark:bg-[#151A2E] ${
                  plan.isHighlighted
                    ? 'border-[#635BFF] ring-1 ring-[#635BFF]/30'
                    : 'border-slate-200/80 dark:border-white/10'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-heading font-bold text-slate-950 dark:text-white">
                      {plan.name}
                    </h3>
                    {(plan.badge || plan.isHighlighted) && (
                      <span className="font-tech text-xs font-semibold text-[#635BFF] dark:text-[#00D4FF]">
                        {plan.badge || 'Recommended'}
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-tech uppercase tracking-wider text-slate-500 dark:text-[#A1ABC3]">
                    {plan.billingModel}
                  </p>
                  <p className="text-2xl font-heading font-bold text-slate-950 dark:text-white tabular-nums">
                    {plan.priceLabel}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-[#A1ABC3]">{plan.summary}</p>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200 pt-2">
                    {(plan.features || []).map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={plan.ctaHref || `/book-demo?product=${product.slug}`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#635BFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5248F5]"
                >
                  <span>{plan.ctaLabel || 'Request Quote'}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
