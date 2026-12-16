import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import PublicShell from '@/components/layout/PublicShell';
import ProductDashboardPreview from '@/components/products/ProductDashboardPreview';
import { getPublicProductBySlug } from '@/lib/server/public-data';
import { ASSETS } from '@/lib/assets';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = await getPublicProductBySlug(slug);
  if (!data) return { title: 'Product Not Found' };
  return {
    title: data.product.seo?.metaTitle || data.product.name,
    description: data.product.seo?.metaDescription || data.product.shortDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getPublicProductBySlug(slug);
  if (!data) notFound();

  const { product, pricing } = data;
  const visual =
    product.bannerImageUrl ||
    (product.heroImageKey === 'workventory'
      ? ASSETS.workventoryVisual
      : ASSETS.scholasticaVisual);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: product.name,
    applicationCategory: product.category,
    operatingSystem: (product.supportedDevices || []).join(', ') || 'Web',
    description: product.shortDescription,
    url: product.websiteUrl,
  };

  return (
    <PublicShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Product Hero */}
      <section className="border-b border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#080B16]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-[#635BFF] dark:text-[#00D4FF]">{product.category}</span>
                <span aria-hidden="true">·</span>
                <span>{product.status}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
                {product.headline}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                {product.fullDescription}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href={`/book-demo?product=${product.slug}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#635BFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5248F5]"
                >
                  <span>Book {product.shortName} Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                {product.websiteUrl && (
                  <a
                    href={product.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-200"
                  >
                    <span>Launch Platform</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900">
                <Image
                  src={visual}
                  alt={product.name}
                  fill
                  unoptimized={Boolean(product.bannerImageUrl)}
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* Interactive Preview */}
        {Array.isArray(product.interactiveModules) && product.interactiveModules.length > 0 && (
          <ProductDashboardPreview
            productName={product.name}
            themeKey={product.themeKey}
            modules={product.interactiveModules}
          />
        )}

        {/* Complete Features Grid */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white">
              Core Capabilities & Modules
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Comprehensive capabilities engineered directly into {product.name}.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {(product.features || []).map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101426] p-4"
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* User Roles & Target Audience */}
        {Array.isArray(product.userRoles) && product.userRoles.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white">
              Role-Based Access & Stakeholders
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {product.userRoles.map((r) => (
                <div
                  key={r.role}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101426] p-5 space-y-1.5"
                >
                  <h3 className="text-base font-display font-semibold text-slate-900 dark:text-white">
                    {r.role}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{r.scope}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Pricing Tiers */}
        {pricing.length > 0 && (
          <section className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white">
                Licensing & Deployment Plans
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {product.pricingSummary?.model} — {product.pricingSummary?.note}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pricing.map((plan) => (
                <div
                  key={String(plan._id)}
                  className={`rounded-2xl border p-6 sm:p-8 space-y-5 bg-white dark:bg-[#101426] ${
                    plan.isRecommended
                      ? 'border-[#635BFF] ring-1 ring-[#635BFF]/30'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                      {plan.planName}
                    </h3>
                    {plan.isRecommended && (
                      <span className="text-xs font-semibold text-[#635BFF] dark:text-[#00D4FF]">
                        Recommended
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {plan.userLimits} · {plan.trialDuration}
                  </p>
                  <p className="text-2xl font-display font-bold text-slate-900 dark:text-white tabular-nums">
                    {plan.isCustomPricing || !plan.monthlyPrice
                      ? 'Custom Institutional Quote'
                      : `${plan.currency} ${plan.monthlyPrice} / mo`}
                  </p>
                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                    {(plan.features || []).map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={plan.ctaUrl || `/book-demo?product=${product.slug}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#635BFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5248F5]"
                  >
                    <span>{plan.ctaText || 'Request Quote'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Implementation Process & FAQs */}
        {Array.isArray(product.faqs) && product.faqs.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101426]">
              {product.faqs.map((faq) => (
                <div key={faq.question} className="p-6 space-y-2">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </PublicShell>
  );
}
