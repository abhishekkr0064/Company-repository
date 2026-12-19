import { PartnerApplicationForm } from '@/components/forms/PartnerApplicationForm';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { buildPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Become a Partner',
  description:
    'Apply to collaborate with AVERIQO TECHNOLOGIES as a technology, implementation, channel, reseller or integration partner.',
  path: '/become-a-partner',
});

export default function BecomeAPartnerPage() {
  return (
    <section className="container-editorial py-12 sm:py-16 space-y-10 max-w-4xl">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Partners', href: '/partners' },
          { label: 'Become a Partner' },
        ]}
      />

      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#5846E8] dark:text-[#8979FF]">
          Partner Applications
        </p>
        <h1 className="hero-title text-[#101828] dark:text-[#F8FAFC]">Become an AVERIQO Partner</h1>
        <p className="editorial-body text-[#475467] dark:text-[#CBD5E1]">
          Tell us about your organisation and how you would like to collaborate around Scholastica
          ERP or Workventory. Every application is reviewed individually.
        </p>
      </div>

      <div className="rounded-2xl border border-[#E4E7EC] bg-white p-6 sm:p-8 dark:border-[#1F2937] dark:bg-[#111827]">
        <PartnerApplicationForm />
      </div>
    </section>
  );
}
