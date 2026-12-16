import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import PublicShell from '@/components/layout/PublicShell';
import JobApplicationForm from '@/components/forms/JobApplicationForm';
import { getPublicJobBySlug } from '@/lib/server/public-data';

export const dynamic = 'force-dynamic';

export default async function CareerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const job = await getPublicJobBySlug(slug);
  if (!job) notFound();

  return (
    <PublicShell>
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
            <span aria-hidden="true">·</span>
            <span>{job.experience}</span>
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

        <JobApplicationForm roleSlug={job.slug} roleTitle={job.title} />
      </section>
    </PublicShell>
  );
}
