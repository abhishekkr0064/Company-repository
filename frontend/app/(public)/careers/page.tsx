import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { buildPageMetadata } from '@/lib/seo';
import { pageService } from '@/services/pageService';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Careers',
  description: 'Build enduring SaaS software products at AVERIQO TECHNOLOGIES.',
  path: '/careers',
});

export default async function CareersPage() {
  const jobs = await pageService.getJobs();

  return (
    <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Careers' }]} />

      <div className="space-y-3">
        <p className="font-tech text-xs uppercase tracking-wider text-[#635BFF] dark:text-[#00D4FF]">
          Careers at AVERIQO
        </p>
        <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
          Build Software Platforms Used Every Day
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl">
          Join product engineers, mobile specialists, and designers building Scholastica ERP and Workventory.
        </p>
      </div>

      {jobs.length === 0 ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101426] p-8 text-center">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            No open roles right now. Check back soon or reach out via our contact page.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <Link
              key={job.slug}
              href={`/careers/${job.slug}`}
              className="block rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101426] p-6 hover:border-[#635BFF]/60 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-[#635BFF] dark:text-[#00D4FF]">
                      {job.department}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{job.employmentType}</span>
                    {job.experience && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{job.experience}</span>
                      </>
                    )}
                  </div>
                  <h2 className="text-xl font-display font-semibold text-slate-900 dark:text-white">
                    {job.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{job.summary}</p>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <MapPin className="h-3.5 w-3.5" />
                    {job.location}
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#635BFF] dark:text-[#00D4FF]">
                    <span>Apply</span>
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
