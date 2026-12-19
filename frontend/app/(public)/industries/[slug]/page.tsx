import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { buildPageMetadata } from '@/lib/seo';
import { industryService } from '@/services/industryService';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = await industryService.getIndustryBySlug(slug);
  if (!industry) {
    return buildPageMetadata({
      title: 'Industry Not Found',
      description: 'The requested industry page could not be found.',
      path: `/industries/${slug}`,
    });
  }
  return buildPageMetadata({
    title: `${industry.name} — Software Solutions`,
    description: industry.summary,
    path: `/industries/${industry.slug}`,
  });
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = await industryService.getIndustryBySlug(slug);
  if (!industry) notFound();

  return (
    <section className="container-editorial py-12 sm:py-16 space-y-14">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Industries', href: '/industries' },
          { label: industry.name },
        ]}
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#5846E8] dark:text-[#8979FF]">
            Recommended Platform: {industry.applicableProductName}
          </p>
          <h1 className="hero-title text-[#101828] dark:text-[#F8FAFC]">{industry.name}</h1>
          <p className="editorial-body text-[#475467] dark:text-[#CBD5E1]">{industry.summary}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href={`/products/${industry.applicableProductSlug}`}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#5846E8] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#4736D6]"
            >
              <span>Explore {industry.applicableProductName}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={`/book-demo?product=${industry.applicableProductSlug}`}
              className="inline-flex min-h-[46px] items-center rounded-lg border border-[#D0D5DD] px-5 py-2.5 text-sm font-semibold text-[#101828] hover:bg-[#F7F9FC] dark:border-[#334155] dark:text-[#F8FAFC]"
            >
              Request Tailored Demo
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E4E7EC] dark:border-[#1F2937]">
            <Image
              src={industry.imageUrl}
              alt={`${industry.name} platform solution`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-[#E4E7EC] bg-white p-7 space-y-4 dark:border-[#1F2937] dark:bg-[#111827]">
          <h2 className="text-lg font-semibold text-[#101828] dark:text-[#F8FAFC]">
            Common Operational Challenges
          </h2>
          <ul className="space-y-3">
            {industry.businessChallenges.map((challenge) => (
              <li
                key={challenge}
                className="flex items-start gap-2.5 text-sm text-[#344054] dark:text-[#CBD5E1]"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#101828] dark:bg-[#F8FAFC]"
                  aria-hidden="true"
                />
                <span>{challenge}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-[#E4E7EC] bg-white p-7 space-y-4 dark:border-[#1F2937] dark:bg-[#111827]">
          <h2 className="text-lg font-semibold text-[#101828] dark:text-[#F8FAFC]">
            Recommended Capabilities
          </h2>
          <ul className="space-y-3">
            {industry.recommendedFeatures.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-sm text-[#344054] dark:text-[#CBD5E1]"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
