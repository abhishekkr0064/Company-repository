import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { buildPageMetadata } from '@/lib/seo';
import { productService } from '@/services/productService';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Solutions',
  description: 'Industry software solutions for educational institutions and enterprise workforces.',
  path: '/solutions',
});

export default async function SolutionsPage() {
  const solutions = await productService.getSolutions();

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Solutions' }]} />

      <div className="max-w-3xl space-y-3">
        <p className="font-tech text-xs uppercase tracking-wider text-[#635BFF] dark:text-[#00D4FF]">
          Vertical Solutions
        </p>
        <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
          Focused Platforms for High-Accountability Organizations
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
          Explore how AVERIQO platforms modernize educational institutions and distributed corporate workforces.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {solutions.map((sol) => (
          <div
            key={sol.slug}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101426] p-8 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <p className="text-xs font-medium text-[#635BFF] dark:text-[#00D4FF]">{sol.eyebrow}</p>
              <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
                {sol.title}
              </h2>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{sol.headline}</p>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {sol.description}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <Link
                href={`/solutions/${sol.slug}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#635BFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5248F5]"
              >
                <span>Explore Solution</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={`/products/${sol.relatedProductSlug}`}
                className="inline-flex items-center rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200"
              >
                View Platform
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
