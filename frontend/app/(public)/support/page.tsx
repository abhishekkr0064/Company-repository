import { SupportForm } from '@/components/forms/SupportForm';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { buildPageMetadata } from '@/lib/seo';
import { productService } from '@/services/productService';
import { settingsService } from '@/services/settingsService';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Customer Support',
  description: 'Technical support desk for Scholastica ERP and Workventory deployments.',
  path: '/support',
});

export default async function SupportPage() {
  const [products, bootstrap] = await Promise.all([
    productService.getProducts(),
    settingsService.getSiteConfig().catch(() => null),
  ]);
  const settings = bootstrap?.settings;

  return (
    <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Support' }]} />

      <div className="space-y-3 max-w-2xl">
        <p className="font-tech text-xs uppercase tracking-wider text-[#635BFF] dark:text-[#00D4FF]">
          Support Portal
        </p>
        <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
          Product Support &amp; Onboarding Desk
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300">
          Submit a support request directly to our engineering triage queue (
          {settings?.supportEmail || 'contact@averiqo.com'}).
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-white/10 dark:bg-[#151A2E] sm:p-8">
        <SupportForm products={products.map((p) => ({ slug: p.slug, name: p.name }))} />
      </div>
    </section>
  );
}
