import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { BRAND_CONFIG } from '@/data/site';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Terms and Conditions',
  description: 'Terms governing use of the AVERIQO TECHNOLOGIES public website and software information.',
  path: '/terms-and-conditions',
});

export default function TermsPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[{ label: 'Home', href: '/' }, { label: 'Terms and Conditions' }]}
        />

        <h1 className="font-heading text-4xl font-bold text-slate-950 dark:text-white">
          Terms and Conditions
        </h1>
        <p className="mt-3 text-xs text-slate-500 dark:text-[#A1ABC3]">
          {BRAND_CONFIG.companyName} · Effective Date: 2026
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700 dark:text-[#A1ABC3]">
          <section>
            <h2 className="font-heading text-lg font-semibold text-slate-950 dark:text-white">
              1. Acceptance of Terms
            </h2>
            <p className="mt-2">
              By accessing the AVERIQO TECHNOLOGIES public website, you agree to use its content
              and interactive features lawfully and in accordance with these terms.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-slate-950 dark:text-white">
              2. Software Product Agreements
            </h2>
            <p className="mt-2">
              Use of Scholastica ERP, Workventory, and future AVERIQO software platforms in
              production is governed by separate institutional or enterprise subscription agreements
              and product-specific terms.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-slate-950 dark:text-white">
              3. Illustrative Previews &amp; Intellectual Property
            </h2>
            <p className="mt-2">
              All brand marks, geometric logos, interactive visual designs, and platform names are
              the intellectual property of AVERIQO TECHNOLOGIES. Dashboard previews displayed on
              marketing pages use synthetic sample records solely for illustration.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
