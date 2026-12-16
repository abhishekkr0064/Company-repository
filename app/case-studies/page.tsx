import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PublicShell from '@/components/layout/PublicShell';
import { getPublicCaseStudies } from '@/lib/server/public-data';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Case Studies',
  description: 'Institutional and enterprise deployment case studies for Scholastica ERP and Workventory.',
};

export default async function CaseStudiesPage() {
  const studies = await getPublicCaseStudies();

  return (
    <PublicShell>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-medium text-[#635BFF] dark:text-[#00D4FF]">Deployment Studies</p>
          <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
            How Organizations Run on AVERIQO Platforms
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {studies.map((cs) => (
            <Link
              key={cs.slug}
              href={`/case-studies/${cs.slug}`}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101426] p-7 flex flex-col justify-between space-y-5 hover:border-[#635BFF]/50 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-medium text-[#635BFF] dark:text-[#00D4FF]">{cs.industry}</span>
                  <span aria-hidden="true">·</span>
                  <span>{cs.organization}</span>
                </div>
                <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                  {cs.title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{cs.summary}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#635BFF] dark:text-[#00D4FF]">
                <span>Read Case Study</span>
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
