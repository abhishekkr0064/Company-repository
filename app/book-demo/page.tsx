import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import PublicShell from '@/components/layout/PublicShell';
import DemoRequestForm from '@/components/forms/DemoRequestForm';
import { getPublicProducts } from '@/lib/server/public-data';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Book a Live Demo',
  description: 'Schedule a live walkthrough of Scholastica ERP or Workventory with AVERIQO TECHNOLOGIES.',
};

export default async function BookDemoPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const [{ product }, products] = await Promise.all([searchParams, getPublicProducts()]);

  return (
    <PublicShell>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-sm font-medium text-[#635BFF] dark:text-[#00D4FF]">Guided Walkthrough</p>
            <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
              Schedule a Live Product Demonstration
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Experience Scholastica ERP or Workventory tailored to your school group or workforce operations.
            </p>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300 pt-2">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Live module tour scoped to your exact branch or workforce size</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Role-based security & data migration roadmap review</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Transparent SaaS licensing & rollout timeline</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <DemoRequestForm
              products={products.map((p) => ({ slug: p.slug, name: p.name }))}
              initialProductSlug={product || 'scholastica-erp'}
            />
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
