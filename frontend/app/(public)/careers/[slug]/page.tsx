import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { JobApplicationForm } from '@/components/forms/JobApplicationForm';
import { buildPageMetadata } from '@/lib/seo';
import { pageService } from '@/services/pageService';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = await pageService.getJobBySlug(slug);
  if (!job) return { title: 'Role Not Found' };
  return buildPageMetadata({
    title: `${job.title} — Careers`,
    description: job.summary,
    path: `/careers/${job.slug}`,
  });
}

export default async function CareerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = await pageService.getJobBySlug(slug);
  if (!job) notFound();

  return (
    <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <Link
        href="/careers"
        className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-900 dark:hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>All open positions</span>
      </Link>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="font-semibold text-[#635BFF] dark:text-[#00D4FF]">{job.department}</span>
          <span aria-hidden="true">·</span>
          <span>{job.location}</span>
          <span aria-hidden="true">·</span>
          <span>{job.employmentType}</span>
          {job.experience && (
            <>
              <span aria-hidden="true">·</span>
              <span>{job.experience}</span>
            </>
          )}
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white">
          {job.title}
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">{job.summary}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-3">
          <h2 className="text-lg font-display font-semibold text-slate-900 dark:text-white">
            Responsibilities
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
            {(job.responsibilities || []).map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#635BFF] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h2 className="text-lg font-display font-semibold text-slate-900 dark:text-white">
            Requirements
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
            {(job.requirements || []).map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-white/10 dark:bg-[#151A2E] sm:p-8">
        <h2 className="mb-6 font-heading text-xl font-semibold text-slate-950 dark:text-white">
          Apply for {job.title}
        </h2>
        <JobApplicationForm roleSlug={job.slug} roleTitle={job.title} />
      </div>
    </section>
  );
}
