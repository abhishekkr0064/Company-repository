import { CheckCircle2 } from 'lucide-react';
import { DemoRequestForm } from '@/components/forms/DemoRequestForm';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { buildPageMetadata } from '@/lib/seo';
import { productService } from '@/services/productService';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Book a Live Demo',
  description: 'Schedule a live walkthrough of Scholastica ERP or Workventory with AVERIQO TECHNOLOGIES.',
  path: '/book-demo',
});

export default async function BookDemoPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const [{ product }, products] = await Promise.all([
    searchParams,
    productService.getProducts(),
  ]);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Book Demo' }]} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <p className="font-tech text-xs uppercase tracking-wider text-[#635BFF] dark:text-[#00D4FF]">
            Guided Walkthrough
          </p>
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
              <span>Role-based security &amp; data migration roadmap review</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>Transparent SaaS licensing &amp; rollout timeline</span>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-white/10 dark:bg-[#151A2E] sm:p-8">
          <DemoRequestForm
            products={products.map((p) => ({ slug: p.slug, name: p.name, category: p.category }))}
            initialProductSlug={product || 'scholastica-erp'}
          />
        </div>
      </div>
    </section>
  );
}
