import React from 'react';
import PublicShell from '@/components/layout/PublicShell';
import SupportForm from '@/components/forms/SupportForm';
import { getPublicBootstrap } from '@/lib/server/public-data';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Customer Support',
  description: 'Technical support desk for Scholastica ERP and Workventory deployments.',
};

export default async function SupportPage() {
  const { products, settings } = await getPublicBootstrap();

  return (
    <PublicShell>
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <div className="space-y-3 max-w-2xl">
          <p className="text-sm font-medium text-[#635BFF] dark:text-[#00D4FF]">Support Portal</p>
          <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
            Product Support & Onboarding Desk
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300">
            Submit a support request directly to our engineering triage queue ({settings?.supportEmail || 'contact@averiqo.com'}).
          </p>
        </div>

        <SupportForm products={products.map((p) => ({ slug: p.slug, name: p.name }))} />
      </section>
    </PublicShell>
  );
}
