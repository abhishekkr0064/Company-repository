import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { buildPageMetadata } from '@/lib/seo';
import { industryService } from '@/services/industryService';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Industries We Serve',
  description:
    'Discover how Scholastica ERP and Workventory support schools, academies, corporate enterprises, SMBs, professional services and field teams.',
  path: '/industries',
});

export default async function IndustriesPage() {
  const industries = await industryService.listIndustries();

  return (
    <section className="container-editorial py-12 sm:py-16 space-y-12">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Industries' }]} />

      <div className="max-w-3xl space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#5846E8] dark:text-[#8979FF]">
          Industries We Serve
        </p>
        <h1 className="hero-title text-[#101828] dark:text-[#F8FAFC]">
          Software Tailored to How Your Sector Operates
        </h1>
        <p className="editorial-body text-[#475467] dark:text-[#CBD5E1]">
          From academic calendars and fee reconciliation to shift-based attendance and distributed
          project sites, AVERIQO platforms address practical day-to-day workflows across six core
          sectors.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {industries.map((industry) => (
          <article
            key={industry.slug}
            className="flex flex-col overflow-hidden rounded-xl border border-[#E4E7EC] bg-white dark:border-[#1F2937] dark:bg-[#111827]"
          >
            <div className="relative aspect-[16/10] w-full bg-[#F7F9FC] dark:bg-[#0B1120]">
              <Image
                src={industry.imageUrl}
                alt={`${industry.name} operations`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-6 space-y-3">
              <p className="text-xs font-semibold text-[#5846E8] dark:text-[#8979FF]">
                {industry.applicableProductName}
              </p>
              <h2 className="text-xl font-semibold text-[#101828] dark:text-[#F8FAFC]">
                {industry.name}
              </h2>
              <p className="flex-1 text-sm leading-relaxed text-[#475467] dark:text-[#CBD5E1]">
                {industry.summary}
              </p>
              <p className="border-t border-[#E4E7EC] pt-3 text-xs text-[#667085] dark:border-[#1F2937] dark:text-[#94A3B8]">
                {industry.recommendedFeatures.slice(0, 3).join(' · ')}
              </p>
              <Link
                href={`/industries/${industry.slug}`}
                className="inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-[#101828] hover:text-[#5846E8] dark:text-[#F8FAFC]"
              >
                <span>Explore Industry Solution</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
