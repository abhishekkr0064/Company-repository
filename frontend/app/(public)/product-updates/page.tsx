import Link from 'next/link';
import { Check } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { buildPageMetadata } from '@/lib/seo';
import { pageService } from '@/services/pageService';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Product Updates',
  description:
    'Release highlights and capability improvements across Scholastica ERP and Workventory.',
  path: '/product-updates',
});

export default async function ProductUpdatesPage() {
  const updates = await pageService.getProductUpdates();

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Product Updates' }]} />

        <header>
          <p className="font-tech text-xs uppercase tracking-wider text-[#635BFF] dark:text-[#00D4FF]">
            Platform Evolution
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
            Product Updates
          </h1>
          <p className="mt-4 text-base text-slate-600 dark:text-[#A1ABC3]">
            Ongoing capability enhancements shipped across our education and workforce platforms.
          </p>
        </header>

        <div className="mt-12 space-y-6">
          {updates.map((upd) => (
            <article
              key={upd.id || upd._id}
              className="rounded-2xl border border-slate-200/80 bg-white p-7 dark:border-white/10 dark:bg-[#151A2E]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-[#A1ABC3]">
                <span>
                  <Link
                    href={`/products/${upd.productSlug}`}
                    className="font-semibold text-[#635BFF] hover:underline dark:text-[#00D4FF]"
                  >
                    {upd.productName}
                  </Link>{' '}
                  · {upd.category}
                </span>
                <time dateTime={upd.date}>{upd.date}</time>
              </div>
              <h2 className="mt-3 font-heading text-xl font-semibold text-slate-950 dark:text-white">
                {upd.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#A1ABC3]">
                {upd.summary}
              </p>
              <ul className="mt-4 space-y-2 border-t border-slate-200/80 pt-4 dark:border-white/10">
                {(upd.highlights || []).map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-200"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
