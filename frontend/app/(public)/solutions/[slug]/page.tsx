import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { buildPageMetadata } from '@/lib/seo';
import { productService } from '@/services/productService';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = await productService.getSolutionBySlug(slug);
  if (!solution) return { title: 'Solution Not Found' };
  return buildPageMetadata({
    title: solution.title,
    description: solution.description,
    path: `/solutions/${solution.slug}`,
  });
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = await productService.getSolutionBySlug(slug);
  if (!solution) notFound();

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Solutions', href: '/solutions' },
          { label: solution.title },
        ]}
      />

      <div className="max-w-3xl space-y-4">
        <p className="font-tech text-xs uppercase tracking-wider text-[#635BFF] dark:text-[#00D4FF]">
          {solution.eyebrow}
        </p>
        <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
          {solution.headline}
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          {solution.description}
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href={`/book-demo?product=${solution.relatedProductSlug}`}
            className="inline-flex items-center gap-2 rounded-lg bg-[#635BFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5248F5]"
          >
            <span>Schedule Solution Demo</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href={`/products/${solution.relatedProductSlug}`}
            className="inline-flex items-center rounded-lg border border-slate-300 dark:border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            Inspect Underlying Product
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {(solution.sections || []).map((sec) => (
          <div
            key={sec.id}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101426] p-6 space-y-4"
          >
            <h2 className="text-lg font-display font-semibold text-slate-900 dark:text-white">
              {sec.title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">{sec.summary}</p>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {(sec.capabilities || []).map((cap) => (
                <li key={cap} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {Array.isArray(solution.outcomes) && solution.outcomes.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {solution.outcomes.map((out) => (
            <div
              key={out.title}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0C1020] p-6 space-y-1.5"
            >
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">{out.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">{out.detail}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
