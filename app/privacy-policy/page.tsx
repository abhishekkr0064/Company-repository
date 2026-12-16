import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { BRAND_CONFIG } from '@/data/site';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description: 'Privacy practices and data handling standards of AVERIQO TECHNOLOGIES.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]} />

        <h1 className="font-heading text-4xl font-bold text-slate-950 dark:text-white">
          Privacy Policy
        </h1>
        <p className="mt-3 text-xs text-slate-500 dark:text-[#A1ABC3]">
          {BRAND_CONFIG.companyName} · Effective Date: 2026
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700 dark:text-[#A1ABC3]">
          <section>
            <h2 className="font-heading text-lg font-semibold text-slate-950 dark:text-white">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you request a product demonstration, submit a contact inquiry, open a support
              request, or apply for a career opportunity, we collect only the contact and
              organizational information you voluntarily provide in those forms.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-slate-950 dark:text-white">
              2. Platform Data Isolation
            </h2>
            <p className="mt-2">
              Each independent software platform operated by AVERIQO TECHNOLOGIES (including
              Scholastica ERP and Workventory) maintains its own dedicated institutional or
              enterprise data governance and privacy controls. In Workventory, for example, work
              location records are captured only during active work sessions with explicit in-app
              consent.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-slate-950 dark:text-white">
              3. Local Browser Preferences
            </h2>
            <p className="mt-2">
              This public website stores your selected light or dark display preference locally in
              your browser so pages render consistently across visits.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-slate-950 dark:text-white">
              4. Contact Regarding Privacy
            </h2>
            <p className="mt-2">
              For questions regarding data privacy or access requests, email{' '}
              <a
                href={`mailto:${BRAND_CONFIG.supportEmail}`}
                className="text-[#635BFF] underline dark:text-[#00D4FF]"
              >
                {BRAND_CONFIG.supportEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
