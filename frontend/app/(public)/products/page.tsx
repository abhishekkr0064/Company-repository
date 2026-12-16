import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { IMAGE_ASSETS } from '@/constants/assets';
import { buildPageMetadata } from '@/lib/seo';
import { productService } from '@/services/productService';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Software Products',
  description: 'Explore AVERIQO TECHNOLOGIES software platforms: Scholastica ERP and Workventory.',
  path: '/products',
});

export default async function ProductsPage() {
  const products = await productService.getProducts();

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Products' }]} />

      <div className="max-w-3xl space-y-3">
        <p className="font-tech text-xs uppercase tracking-wider text-[#635BFF] dark:text-[#00D4FF]">
          Product Portfolio
        </p>
        <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
          Independent SaaS Platforms Built for Operational Depth
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          AVERIQO TECHNOLOGIES develops, hosts, and continuously improves dedicated platforms tailored to institutions and enterprises.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {products.map((product) => {
          const visual =
            product.bannerImageUrl ||
            (product.heroImageKey === 'workventory'
              ? IMAGE_ASSETS.workventoryVisual
              : IMAGE_ASSETS.scholasticaVisual);

          return (
            <article
              key={product.slug}
              className="flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101426] overflow-hidden"
            >
              <div className="relative aspect-[16/10] w-full bg-slate-900 border-b border-slate-200 dark:border-slate-800">
                <Image
                  src={visual}
                  alt={`${product.name} software interface`}
                  fill
                  unoptimized={Boolean(product.bannerImageUrl)}
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
              <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-[#635BFF] dark:text-[#00D4FF]">
                      {product.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{product.deploymentStatus || 'live'}</span>
                  </div>
                  <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
                    {product.name}
                  </h2>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                    {product.headline}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {product.fullDescription}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#635BFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5248F5]"
                  >
                    <span>View Capabilities</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/book-demo?product=${product.slug}`}
                    className="inline-flex items-center rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200"
                  >
                    Book Demo
                  </Link>
                  {product.websiteUrl && (
                    <a
                      href={product.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white"
                    >
                      <span>Visit Platform</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
