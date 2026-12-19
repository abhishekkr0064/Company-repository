import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AnimatedCounter } from '@/components/animations';
import { ImplementationTimeline } from '@/components/home/ImplementationTimeline';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ABOUT_HIGHLIGHTS } from '@/data/enterprise';
import { buildPageMetadata } from '@/lib/seo';
import { caseStudyService } from '@/services/caseStudyService';
import { implementationService } from '@/services/implementationService';
import { statisticsService } from '@/services/statisticsService';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Our Experience',
  description:
    'Explore AVERIQO TECHNOLOGIES delivery philosophy, verified operational figures, implementation process and approved case studies.',
  path: '/our-experience',
});

export default async function OurExperiencePage() {
  const [statistics, caseStudies, stages] = await Promise.all([
    statisticsService.listVerifiedStatistics(),
    caseStudyService.listApprovedCaseStudies(),
    implementationService.getStages(),
  ]);

  return (
    <div className="bg-white dark:bg-[#0B1120]">
      <section className="container-editorial py-12 sm:py-16 space-y-12">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Our Experience' }]} />

        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#5846E8] dark:text-[#8979FF]">
            Our Experience
          </p>
          <h1 className="hero-title text-[#101828] dark:text-[#F8FAFC]">
            Focused Software Craft Grounded in Real Workflows
          </h1>
          <p className="editorial-body text-[#475467] dark:text-[#CBD5E1]">
            We focus on building reliable, maintainable products—Scholastica ERP and
            Workventory—backed by structured onboarding, clean data migration and honest reporting.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 border-t border-[#E4E7EC] pt-8 dark:border-[#1F2937] sm:grid-cols-2 lg:grid-cols-5">
          {ABOUT_HIGHLIGHTS.map((item, idx) => (
            <div key={item} className="border-l-2 border-[#5846E8]/40 pl-4">
              <span className="text-xs font-semibold tabular-nums text-[#667085]">0{idx + 1}</span>
              <p className="mt-1 text-sm font-semibold text-[#101828] dark:text-[#F8FAFC]">{item}</p>
            </div>
          ))}
        </div>

        {statistics.length > 0 && (
          <div className="rounded-2xl border border-[#E4E7EC] bg-[#F7F9FC] p-8 dark:border-[#1F2937] dark:bg-[#111827]">
            <h2 className="text-sm font-semibold uppercase tracking-[0.08em] text-[#475467] dark:text-[#94A3B8]">
              Verified Figures
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-8 md:grid-cols-4">
              {statistics.map((stat) => (
                <div key={stat._id || stat.id || stat.label}>
                  <p className="text-3xl font-bold text-[#101828] dark:text-[#F8FAFC]">
                    <AnimatedCounter
                      value={stat.value}
                      prefix={stat.prefix || ''}
                      suffix={stat.suffix || ''}
                    />
                  </p>
                  <p className="mt-1 text-sm text-[#475467] dark:text-[#94A3B8]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="border-y border-[#E4E7EC] bg-[#F7F9FC] py-16 dark:border-[#1F2937] dark:bg-[#0E1525]">
        <div className="container-editorial space-y-10">
          <h2 className="section-title text-[#101828] dark:text-[#F8FAFC]">
            How We Deliver Projects
          </h2>
          <ImplementationTimeline stages={stages} />
        </div>
      </section>

      <section className="container-editorial py-16 space-y-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="section-title text-[#101828] dark:text-[#F8FAFC]">
            Approved Case Studies
          </h2>
          <Link
            href="/book-demo"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5846E8] hover:underline dark:text-[#8979FF]"
          >
            <span>Request a live walkthrough</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {caseStudies.length === 0 ? (
          <div className="rounded-xl border border-[#E4E7EC] bg-[#F7F9FC] p-8 dark:border-[#1F2937] dark:bg-[#111827]">
            <p className="text-sm text-[#475467] dark:text-[#CBD5E1]">
              We publish case studies only with explicit customer approval and verified metrics.
              Book a personalised demo to walk through live workflows relevant to your sector.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {caseStudies.map((study) => (
              <article
                key={study.slug}
                className="rounded-xl border border-[#E4E7EC] bg-white p-6 space-y-3 dark:border-[#1F2937] dark:bg-[#111827]"
              >
                <p className="text-xs text-[#667085]">
                  {study.industry} · {study.organization}
                </p>
                <h3 className="text-xl font-semibold text-[#101828] dark:text-[#F8FAFC]">
                  {study.title}
                </h3>
                <p className="text-sm text-[#475467] dark:text-[#CBD5E1]">{study.summary}</p>
                <Link
                  href={`/case-studies/${study.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5846E8]"
                >
                  <span>Read Story</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
