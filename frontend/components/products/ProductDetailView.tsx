import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Check, Layers, MonitorSmartphone, Shield } from 'lucide-react';
import { ProductDashboardPreview } from '@/components/products/ProductDashboardPreview';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/button';
import { TiltCard } from '@/components/ui/TiltCard';
import { IMAGE_ASSETS } from '@/constants/assets';
import { getBaseUrl } from '@/lib/seo';
import type { BlogPost, ProductData, TestimonialItem } from '@/types';

interface ProductDetailViewProps {
  product: ProductData;
  relatedBlogs: BlogPost[];
  testimonials: TestimonialItem[];
}

export function ProductDetailView({
  product,
  relatedBlogs,
  testimonials,
}: ProductDetailViewProps) {
  const heroVisual =
    product.heroImageKey === 'scholastica'
      ? IMAGE_ASSETS.scholasticaVisual
      : IMAGE_ASSETS.workventoryVisual;

  const baseUrl = getBaseUrl();

  const softwareJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: product.name,
    applicationCategory: product.category,
    operatingSystem: (product.supportedDevices || []).join(', '),
    description: product.shortDescription,
    url: `${baseUrl}/products/${product.slug}`,
    creator: {
      '@type': 'Organization',
      name: 'AVERIQO TECHNOLOGIES',
    },
  };

  const productTestimonials = testimonials.filter(
    (t) => t.verified && t.productName.toLowerCase() === product.name.toLowerCase()
  );

  return (
    <article className="py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Products', href: '/products' },
            { label: product.name },
          ]}
        />

        {/* Product Hero */}
        <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-white/12"
                style={{ backgroundColor: `${product.accentColor}20` }}
              >
                <span
                  className="h-3.5 w-3.5 rounded-sm"
                  style={{ backgroundColor: product.accentColor }}
                />
              </span>
              <span
                className="font-tech text-xs uppercase tracking-wider"
                style={{ color: product.accentColor }}
              >
                {product.category}
              </span>
            </div>

            <h1 className="mt-5 font-heading text-4xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-3 font-heading text-xl font-medium text-slate-700 dark:text-slate-200">
              {product.tagline}
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-[#A1ABC3]">
              {product.fullDescription}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                asChild
                size="lg"
                style={{ backgroundColor: product.accentColor, color: '#FFFFFF' }}
              >
                <Link href={`/book-demo?product=${product.slug}`}>
                  <span>Request Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={product.websiteUrl} target="_blank" rel="noopener noreferrer">
                  <span>Visit Website</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/12">
              <Image
                src={heroVisual}
                alt={`${product.name} operational environment`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080B16]/80 via-[#080B16]/25 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="font-tech text-xs text-white/80">
                  Target Audience · {(product.targetAudience || []).join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Dashboard Preview & Interactive Modules */}
        <section className="mt-20">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-bold text-slate-950 dark:text-white sm:text-3xl">
              Interactive Module Previews
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-[#A1ABC3]">
              Explore core workflows inside {product.name}. Shown with illustrative sample records.
            </p>
          </div>
          <div className="mt-8">
            <ProductDashboardPreview product={product} interactive />
          </div>
        </section>

        {/* Complete Feature Matrix */}
        <section className="mt-20">
          <h2 className="font-heading text-2xl font-bold text-slate-950 dark:text-white sm:text-3xl">
            Core Capabilities
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(product.features || []).map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white px-4 py-3.5 dark:border-white/10 dark:bg-[#151A2E]"
              >
                <Check
                  className="h-4 w-4 shrink-0"
                  style={{ color: product.accentColor }}
                  aria-hidden="true"
                />
                <span className="text-sm font-medium text-slate-900 dark:text-white">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Benefits */}
        <section className="mt-20">
          <h2 className="font-heading text-2xl font-bold text-slate-950 dark:text-white sm:text-3xl">
            Key Operational Benefits
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {(product.benefits || []).map((benefit) => (
              <TiltCard key={benefit.title} accentHex={product.accentColor} className="p-6">
                <h3 className="font-heading text-lg font-semibold text-slate-950 dark:text-white">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#A1ABC3]">
                  {benefit.description}
                </p>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* Target Industries, Supported Devices & User Roles */}
        <section className="mt-20 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-7 dark:border-white/10 dark:bg-[#151A2E] lg:col-span-5">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4" style={{ color: product.accentColor }} aria-hidden="true" />
              <h2 className="font-heading text-xl font-semibold text-slate-950 dark:text-white">
                Target Industries & Devices
              </h2>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <h3 className="font-tech text-xs uppercase tracking-wider text-slate-500 dark:text-[#A1ABC3]">
                  Designed For
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm text-slate-800 dark:text-slate-200">
                  {(product.targetAudience || []).map((aud) => (
                    <li key={aud}>{aud}</li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-slate-200/80 pt-5 dark:border-white/10">
                <h3 className="flex items-center gap-2 font-tech text-xs uppercase tracking-wider text-slate-500 dark:text-[#A1ABC3]">
                  <MonitorSmartphone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Supported Devices</span>
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm text-slate-800 dark:text-slate-200">
                  {(product.supportedDevices || []).map((dev) => (
                    <li key={dev}>{dev}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-7 dark:border-white/10 dark:bg-[#151A2E] lg:col-span-7">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4" style={{ color: product.accentColor }} aria-hidden="true" />
              <h2 className="font-heading text-xl font-semibold text-slate-950 dark:text-white">
                Role-Based Access & Permissions
              </h2>
            </div>
            <div className="mt-6 divide-y divide-slate-200/80 dark:divide-white/10">
              {(product.userRoles || []).map((r) => (
                <div key={r.role} className="py-3.5 first:pt-0 last:pb-0">
                  <h3 className="font-heading text-sm font-semibold text-slate-950 dark:text-white">
                    {r.role}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-[#A1ABC3]">
                    {r.scope}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Implementation Process */}
        <section className="mt-20">
          <h2 className="font-heading text-2xl font-bold text-slate-950 dark:text-white sm:text-3xl">
            Implementation Process
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {(product.implementationProcess || []).map((step) => (
              <div
                key={step.phase}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-white/10 dark:bg-[#151A2E]"
              >
                <span
                  className="font-tech text-xs font-medium"
                  style={{ color: product.accentColor }}
                >
                  Phase {step.phase}
                </span>
                <h3 className="mt-3 font-heading text-base font-semibold text-slate-950 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-[#A1ABC3]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Honest Licensing & Pricing Summary */}
        <section className="mt-20 rounded-2xl border border-slate-200/80 bg-white p-8 dark:border-white/10 dark:bg-[#151A2E]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="font-tech text-xs uppercase tracking-wider text-slate-500 dark:text-[#A1ABC3]">
                Licensing
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-slate-950 dark:text-white">
                {product.pricingSummary?.model}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#A1ABC3]">
                {product.pricingSummary?.note}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Button
                asChild
                size="lg"
                style={{ backgroundColor: product.accentColor, color: '#FFFFFF' }}
              >
                <Link href={`/book-demo?product=${product.slug}`}>Request Custom Quote</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Product FAQs */}
        <section className="mt-20">
          <h2 className="font-heading text-2xl font-bold text-slate-950 dark:text-white sm:text-3xl">
            {product.name} FAQs
          </h2>
          <Accordion type="single" collapsible className="mt-6">
            {(product.faqs || []).map((faq, idx) => (
              <AccordionItem key={faq.question} value={`pfaq-${idx}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* Verified Testimonials (rendered only when verified items exist) */}
        {productTestimonials.length > 0 && (
          <section className="mt-20">
            <h2 className="font-heading text-2xl font-bold text-slate-950 dark:text-white">
              Verified Customer Feedback
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {productTestimonials.map((t, idx) => (
                <blockquote
                  key={t.id || t._id || `${t.authorName}-${idx}`}
                  className="rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-white/10 dark:bg-[#151A2E]"
                >
                  <p className="text-sm leading-relaxed text-slate-800 dark:text-white">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer className="mt-4 text-xs text-slate-500 dark:text-[#A1ABC3]">
                    {t.authorName} · {t.authorRole}, {t.organization}
                  </footer>
                </blockquote>
              ))}
            </div>
          </section>
        )}

        {/* Related Blogs */}
        {relatedBlogs.length > 0 && (
          <section className="mt-20">
            <h2 className="font-heading text-2xl font-bold text-slate-950 dark:text-white">
              Related Insights
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {relatedBlogs.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="rounded-2xl border border-slate-200/80 bg-white p-6 transition-colors hover:border-[#635BFF]/50 dark:border-white/10 dark:bg-[#151A2E] dark:hover:border-[#00D4FF]/45"
                >
                  <p className="text-xs text-slate-500 dark:text-[#A1ABC3]">
                    {post.category} · {post.publishedAt}
                  </p>
                  <h3 className="mt-2 font-heading text-lg font-semibold text-slate-950 dark:text-white">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-[#A1ABC3]">{post.excerpt}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}

export default ProductDetailView;
