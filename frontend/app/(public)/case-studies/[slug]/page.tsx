import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { pageService } from '@/services/pageService';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = await pageService.getCaseStudyBySlug(slug);
  if (!cs) return { title: 'Case Study Not Found' };
  return buildPageMetadata({
    title: cs.title,
    description: cs.summary,
    path: `/case-studies/${cs.slug}`,
  });
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = await pageService.getCaseStudyBySlug(slug);
  if (!cs) notFound();

  return (
    <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14 space-y-8">
      <Link
        href="/case-studies"
        className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-900 dark:hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>All case studies</span>
      </Link>

      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="font-semibold text-[#635BFF] dark:text-[#00D4FF]">{cs.industry}</span>
          <span aria-hidden="true">·</span>
          <span>{cs.organization}</span>
          <span aria-hidden="true">·</span>
          <span>{cs.publishedAt}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white">
          {cs.title}
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">{cs.summary}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101426] p-6 space-y-2">
          <h2 className="text-base font-display font-semibold text-slate-900 dark:text-white">Challenge</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{cs.challenge}</p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101426] p-6 space-y-2">
          <h2 className="text-base font-display font-semibold text-slate-900 dark:text-white">
            AVERIQO Solution
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{cs.solution}</p>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0C1020] p-6 space-y-3">
        <h2 className="text-base font-display font-semibold text-slate-900 dark:text-white">
          Verified Outcomes
        </h2>
        <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
          {(cs.verifiedOutcomes || []).map((o) => (
            <li key={o} className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>{o}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
