import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Handshake } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { PARTNER_CATEGORIES } from '@/data/enterprise';
import { buildPageMetadata } from '@/lib/seo';
import { partnerService } from '@/services/partnerService';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Partner Ecosystem',
  description:
    'Explore technology, implementation, channel, reseller, consulting and integration partnerships with AVERIQO TECHNOLOGIES.',
  path: '/partners',
});

export default async function PartnersPage() {
  const partners = await partnerService.listApprovedPartners();

  return (
    <section className="container-editorial py-12 sm:py-16 space-y-14">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Partners' }]} />

      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#5846E8] dark:text-[#8979FF]">
            Partner Ecosystem
          </p>
          <h1 className="hero-title text-[#101828] dark:text-[#F8FAFC]">
            Growing Together With Trusted Partners
          </h1>
          <p className="editorial-body text-[#475467] dark:text-[#CBD5E1]">
            We collaborate with consultants, implementation specialists, technology providers and
            resellers to deliver dependable outcomes for schools and enterprises.
          </p>
        </div>
        <Link
          href="/become-a-partner"
          className="inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-lg bg-[#5846E8] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#4736D6]"
        >
          <Handshake className="h-4 w-4" aria-hidden="true" />
          <span>Become a Partner</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PARTNER_CATEGORIES.map((category, idx) => (
          <div
            key={category}
            className="rounded-xl border border-[#E4E7EC] bg-[#F7F9FC] p-6 space-y-2 dark:border-[#1F2937] dark:bg-[#111827]"
          >
            <p className="text-xs font-semibold tabular-nums text-[#5846E8] dark:text-[#8979FF]">
              0{idx + 1}
            </p>
            <h2 className="text-base font-semibold text-[#101828] dark:text-[#F8FAFC]">
              {category}
            </h2>
          </div>
        ))}
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold tracking-tight text-[#101828] dark:text-[#F8FAFC]">
          Approved Partner Directory
        </h2>

        {partners.length === 0 ? (
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#E4E7EC] bg-white p-8 dark:border-[#1F2937] dark:bg-[#111827] md:flex-row md:items-center">
            <p className="max-w-xl text-sm leading-relaxed text-[#475467] dark:text-[#CBD5E1]">
              Only verified, approved partners are listed in this public directory. Interested in
              joining the AVERIQO partner programme?
            </p>
            <Link
              href="/become-a-partner"
              className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-lg bg-[#101828] px-5 py-2 text-sm font-semibold text-white dark:bg-[#F8FAFC] dark:text-[#101828]"
            >
              <span>Apply Now</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {partners.map((partner) => (
              <div
                key={partner.id}
                className="rounded-xl border border-[#E4E7EC] bg-white p-6 space-y-4 dark:border-[#1F2937] dark:bg-[#111827]"
              >
                <div className="flex h-12 items-center">
                  <Image
                    src={partner.logoUrl}
                    alt={`${partner.name} logo`}
                    width={136}
                    height={40}
                    referrerPolicy="no-referrer"
                    className="max-h-9 w-auto object-contain"
                  />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#5846E8]">{partner.category}</p>
                  <h3 className="mt-1 text-base font-semibold text-[#101828] dark:text-[#F8FAFC]">
                    {partner.name}
                  </h3>
                  {partner.description && (
                    <p className="mt-2 text-xs leading-relaxed text-[#475467] dark:text-[#94A3B8]">
                      {partner.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
