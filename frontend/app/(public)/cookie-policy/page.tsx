import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { BRAND_CONFIG } from '@/data/site';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Cookie Policy',
  description: 'Cookie and local storage disclosure for the AVERIQO TECHNOLOGIES website.',
  path: '/cookie-policy',
});

export default function CookiePolicyPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Cookie Policy' }]} />

        <h1 className="font-heading text-4xl font-bold text-slate-950 dark:text-white">
          Cookie Policy
        </h1>
        <p className="mt-3 text-xs text-slate-500 dark:text-[#A1ABC3]">
          {BRAND_CONFIG.companyName} · Last Updated: 2026
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700 dark:text-[#A1ABC3]">
          <section>
            <h2 className="font-heading text-lg font-semibold text-slate-950 dark:text-white">
              1. Essential Storage Only
            </h2>
            <p className="mt-2">
              AVERIQO TECHNOLOGIES keeps browser storage minimal. We store your light or dark theme
              selection locally (<code>averiqo-theme</code>) so your visual preference persists across page
              navigation, alongside HTTP-only session cookies solely for authenticated administrators.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-lg font-semibold text-slate-950 dark:text-white">
              2. Managing Preferences
            </h2>
            <p className="mt-2">
              You can clear local storage or cookies at any time via your browser settings.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
