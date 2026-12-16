import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/button';
import { getSolutionBySlug } from '@/data/solutions';
import { buildPageMetadata } from '@/lib/seo';
import { productService } from '@/services/productService';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Human Resource & Workforce Management',
  description:
    'Coordinate attendance, 5-stage payroll, leave policies, and offline-capable Android field operations.',
  path: '/solutions/workforce-management',
});

export default async function WorkforceManagementPage() {
  const solution =
    (await productService.getSolutionBySlug('workforce-management')) ||
    getSolutionBySlug('workforce-management')!;

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Solutions', href: '/solutions' },
            { label: 'Workforce Management' },
          ]}
        />

        <header className="max-w-3xl">
          <p className="font-tech text-xs uppercase tracking-wider text-[#10B981]">
            {solution.eyebrow}
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
            {solution.headline}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-[#A1ABC3] sm:text-lg">
            {solution.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-[#10B981] text-[#080B16] hover:bg-[#34D399]">
              <Link href="/products/workventory">
                <span>Explore Workventory</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/book-demo?product=workventory">Book Workforce Demo</Link>
            </Button>
          </div>
        </header>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {solution.sections.map((sec) => (
            <section
              key={sec.id}
              id={sec.id}
              className="rounded-2xl border border-slate-200/80 bg-white p-8 dark:border-white/10 dark:bg-[#151A2E]"
            >
              <h2 className="font-heading text-2xl font-bold text-slate-950 dark:text-white">
                {sec.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-[#A1ABC3]">
                {sec.summary}
              </p>
              <ul className="mt-6 space-y-3">
                {sec.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-center gap-2.5 text-sm text-slate-800 dark:text-slate-200"
                  >
                    <Check className="h-4 w-4 shrink-0 text-[#10B981]" aria-hidden="true" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <section className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {solution.outcomes.map((o) => (
            <div
              key={o.title}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-white/10 dark:bg-[#101426]"
            >
              <h3 className="font-heading text-lg font-semibold text-slate-950 dark:text-white">
                {o.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-[#A1ABC3]">{o.detail}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
