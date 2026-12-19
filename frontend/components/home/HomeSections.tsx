'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Check, GraduationCap, Users } from 'lucide-react';
import { HeroEcosystem3D } from '@/components/three/HeroEcosystem3D';
import { TechNetwork3D } from '@/components/three/TechNetwork3D';
import { ProductDashboardPreview } from '@/components/products/ProductDashboardPreview';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { HOME_COPY } from '@/data/site';
import { cn } from '@/lib/utils';
import type {
  BlogPost,
  CaseStudy,
  CompanyStatistic,
  FAQItem,
  ProductData,
  TestimonialItem,
} from '@/types';
import { HomeProductExperience } from './HomeProductExperience';
import {
  CaseStudiesSection,
  TestimonialsCarousel,
  VerifiedStatsSection,
} from './DynamicTrustSections';

export interface HomepageCmsConfig {
  hero?: {
    eyebrow?: string;
    headingLine1?: string;
    headingLine2?: string;
    description?: string;
    primaryCtaLabel?: string;
    primaryCtaHref?: string;
    secondaryCtaLabel?: string;
    secondaryCtaHref?: string;
  };
  intro?: {
    heading?: string;
    description?: string;
  };
  finalCta?: {
    heading?: string;
    description?: string;
    primaryCtaLabel?: string;
    primaryCtaHref?: string;
    secondaryCtaLabel?: string;
    secondaryCtaHref?: string;
  };
}

interface HomeSectionsProps {
  products: ProductData[];
  blogs: BlogPost[];
  faqs: FAQItem[];
  statistics: CompanyStatistic[];
  caseStudies: CaseStudy[];
  testimonials: TestimonialItem[];
  homepage?: HomepageCmsConfig | null;
}

const LEGACY_EYEBROWS = new Set(['Product-Driven Technology Company']);
const LEGACY_LINE1 = new Set(['Intelligent Products.']);
const LEGACY_LINE2 = new Set(['Limitless Possibilities.']);
const LEGACY_INTRO_HEADING = new Set(['We Build Software That Makes Work Simpler.']);

function resolveCopy(value: string | undefined, legacySet: Set<string>, fallback: string): string {
  const trimmed = value?.trim();
  if (!trimmed || legacySet.has(trimmed)) return fallback;
  return trimmed;
}

export function HomeSections({
  products,
  blogs,
  faqs,
  statistics,
  caseStudies,
  testimonials,
  homepage,
}: HomeSectionsProps) {
  const [heroActiveSlug, setHeroActiveSlug] = React.useState<string | null>(null);

  const heroEyebrow = resolveCopy(homepage?.hero?.eyebrow, LEGACY_EYEBROWS, HOME_COPY.hero.eyebrow);
  const heroLine1 = resolveCopy(
    homepage?.hero?.headingLine1,
    LEGACY_LINE1,
    HOME_COPY.hero.headingLine1
  );
  const heroLine2 = resolveCopy(
    homepage?.hero?.headingLine2,
    LEGACY_LINE2,
    HOME_COPY.hero.headingLine2
  );
  const heroDescription =
    homepage?.hero?.description &&
    !homepage.hero.description.includes('AVERIQO TECHNOLOGIES builds intelligent software products')
      ? homepage.hero.description
      : HOME_COPY.hero.description;
  const heroPrimaryLabel = homepage?.hero?.primaryCtaLabel?.trim() || HOME_COPY.hero.primaryCta.label;
  const heroPrimaryHref = homepage?.hero?.primaryCtaHref?.trim() || HOME_COPY.hero.primaryCta.href;
  const heroSecondaryLabel =
    homepage?.hero?.secondaryCtaLabel?.trim() || HOME_COPY.hero.secondaryCta.label;
  const heroSecondaryHref =
    homepage?.hero?.secondaryCtaHref?.trim() || HOME_COPY.hero.secondaryCta.href;

  const introHeading = resolveCopy(
    homepage?.intro?.heading,
    LEGACY_INTRO_HEADING,
    HOME_COPY.intro.heading
  );
  const introDescription =
    homepage?.intro?.description &&
    !homepage.intro.description.startsWith('At AVERIQO TECHNOLOGIES, we develop software products')
      ? homepage.intro.description
      : HOME_COPY.intro.description;

  const scholastica = products.find((p) => p.slug === 'scholastica-erp');
  const workventory = products.find((p) => p.slug === 'workventory');

  return (
    <div className="bg-[#FAFAFC] dark:bg-[#08090D]">
      {/* SECTION 01 — IMMERSIVE FULL-WIDTH HERO */}
      <section className="relative overflow-x-clip border-b border-[#E7E8EE] dark:border-[#242730]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(65%_58%_at_76%_44%,rgba(88,70,232,0.08),transparent_72%)] dark:bg-[radial-gradient(65%_58%_at_76%_44%,rgba(137,121,255,0.12),transparent_72%)]"
        />

        <div className="container-editorial flex min-h-[calc(86vh-80px)] flex-col justify-center py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
            <div className="order-1 lg:col-span-5">
              <p className="font-mono text-xs font-medium tracking-[0.06em] text-[#5846E8] dark:text-[#8979FF]">
                {heroEyebrow}
              </p>

              <h1 className="hero-title mt-5 text-[#101114] dark:text-[#F5F6F8]">
                <span className="block">{heroLine1}</span>
                <span className="block text-[#626875] dark:text-[#9CA3AF]">{heroLine2}</span>
              </h1>

              <motion.p
                initial={{ opacity: 0.92, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="editorial-body mt-6 max-w-lg text-[#626875] dark:text-[#9CA3AF]"
              >
                {heroDescription}
              </motion.p>

              <motion.div
                initial={{ opacity: 0.92, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <Button asChild size="lg" variant="primaryDark">
                  <Link href={heroPrimaryHref}>
                    <span>{heroPrimaryLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href={heroSecondaryHref}>
                    <span>{heroSecondaryLabel}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </motion.div>

              <div className="mt-10 hidden items-center gap-6 border-t border-[#E7E8EE] pt-6 dark:border-[#242730] lg:flex">
                {scholastica && (
                  <Link
                    href={`/products/${scholastica.slug}`}
                    onMouseEnter={() => setHeroActiveSlug('scholastica-erp')}
                    onMouseLeave={() => setHeroActiveSlug(null)}
                    onFocus={() => setHeroActiveSlug('scholastica-erp')}
                    onBlur={() => setHeroActiveSlug(null)}
                    className={cn(
                      'group inline-flex items-center gap-2 text-sm font-medium transition-colors',
                      heroActiveSlug === 'scholastica-erp'
                        ? 'text-[#407BFF]'
                        : 'text-[#626875] hover:text-[#407BFF] dark:text-[#9CA3AF] dark:hover:text-[#60A5FA]'
                    )}
                  >
                    <GraduationCap className="h-4 w-4 text-[#407BFF]" aria-hidden="true" />
                    <span>{scholastica.name}</span>
                  </Link>
                )}
                {workventory && (
                  <Link
                    href={`/products/${workventory.slug}`}
                    onMouseEnter={() => setHeroActiveSlug('workventory')}
                    onMouseLeave={() => setHeroActiveSlug(null)}
                    onFocus={() => setHeroActiveSlug('workventory')}
                    onBlur={() => setHeroActiveSlug(null)}
                    className={cn(
                      'group inline-flex items-center gap-2 text-sm font-medium transition-colors',
                      heroActiveSlug === 'workventory'
                        ? 'text-[#059669] dark:text-[#34D399]'
                        : 'text-[#626875] hover:text-[#059669] dark:text-[#9CA3AF] dark:hover:text-[#34D399]'
                    )}
                  >
                    <Users className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                    <span>{workventory.name}</span>
                  </Link>
                )}
              </div>
            </div>

            <div className="order-2 lg:col-span-7">
              <HeroEcosystem3D
                products={products}
                activeProductSlug={heroActiveSlug}
                onActiveProductChange={setHeroActiveSlug}
              />

              <div className="mt-4 flex flex-wrap items-center justify-center gap-3 lg:hidden">
                {scholastica && (
                  <Link
                    href={`/products/${scholastica.slug}`}
                    onClick={() => setHeroActiveSlug('scholastica-erp')}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E7E8EE] bg-white px-4 py-2 text-sm font-medium text-[#101114] dark:border-[#242730] dark:bg-[#111318] dark:text-[#F5F6F8]"
                  >
                    <GraduationCap className="h-4 w-4 text-[#407BFF]" aria-hidden="true" />
                    <span>{scholastica.name}</span>
                  </Link>
                )}
                {workventory && (
                  <Link
                    href={`/products/${workventory.slug}`}
                    onClick={() => setHeroActiveSlug('workventory')}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E7E8EE] bg-white px-4 py-2 text-sm font-medium text-[#101114] dark:border-[#242730] dark:bg-[#111318] dark:text-[#F5F6F8]"
                  >
                    <Users className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                    <span>{workventory.name}</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — COMPANY INTRO */}
      <section aria-labelledby="intro-heading" className="section-rhythm">
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#5846E8] dark:text-[#8979FF]">
                Our Philosophy
              </p>
              <h2
                id="intro-heading"
                className="section-title mt-3 text-[#101114] dark:text-[#F5F6F8]"
              >
                {introHeading}
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 lg:flex lg:items-end">
              <p className="editorial-body text-[#626875] dark:text-[#9CA3AF]">
                {introDescription}
              </p>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 border-t border-[#E7E8EE] pt-10 dark:border-[#242730] md:grid-cols-3">
            {HOME_COPY.intro.pillars.map((pillar) => (
              <div key={pillar.index} className="space-y-3">
                <span className="font-mono text-xs text-[#8A909E] dark:text-[#6B7280]">
                  {pillar.index}
                </span>
                <h3 className="card-title text-[#101114] dark:text-[#F5F6F8]">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#626875] dark:text-[#9CA3AF]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 03 — PRODUCT SHOWCASE (ALWAYS opacity: 1) */}
      <section
        aria-labelledby="showcase-heading"
        className="section-rhythm border-y border-[#E7E8EE] bg-white dark:border-[#242730] dark:bg-[#0B0C11]"
      >
        <div className="container-editorial">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#5846E8] dark:text-[#8979FF]">
              Our Software Platforms
            </p>
            <h2
              id="showcase-heading"
              className="section-title mt-3 text-[#101114] dark:text-[#F5F6F8]"
            >
              Two Platforms. Designed Around Real Work.
            </h2>
          </div>

          <div className="mt-16 space-y-24 lg:space-y-32">
            {products.map((product, idx) => {
              const isScholastica = product.themeKey === 'scholastica';
              const isWorkventory = product.themeKey === 'workventory';
              const isReversed = idx % 2 === 1;
              const accentHex = isScholastica
                ? '#407BFF'
                : isWorkventory
                  ? '#10B981'
                  : product.accentColor || '#5846E8';

              return (
                <div
                  key={product.id || product._id || product.slug}
                  className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14"
                >
                  <div className={cn('lg:col-span-5', isReversed && 'lg:order-2')}>
                    <p
                      className="font-mono text-xs uppercase tracking-[0.12em]"
                      style={{ color: accentHex }}
                    >
                      {product.category}
                    </p>
                    <h3 className="mt-3 text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-[#101114] dark:text-[#F5F6F8] sm:text-4xl">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 text-base font-medium text-[#626875] dark:text-[#9CA3AF]">
                      {product.headline}
                    </p>
                    <p className="mt-5 text-sm leading-relaxed text-[#626875] dark:text-[#9CA3AF] sm:text-base">
                      {product.shortDescription}
                    </p>

                    <ul className="mt-7 grid grid-cols-1 gap-x-6 gap-y-2.5 border-t border-[#E7E8EE] pt-6 dark:border-[#242730] sm:grid-cols-2">
                      {product.features.slice(0, 8).map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs leading-snug text-[#101114] dark:text-[#E5E7EB]"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0"
                            style={{ color: accentHex }}
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <Button asChild variant={isScholastica ? 'blue' : isWorkventory ? 'emerald' : 'default'}>
                        <Link href={`/products/${product.slug}`}>
                          <span>Explore Product</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </Button>

                      <Button asChild variant="outline">
                        <a href={product.websiteUrl} target="_blank" rel="noopener noreferrer">
                          <span>Visit Website</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </Button>

                      <Button asChild variant="ghost">
                        <Link href={`/book-demo?product=${product.slug}`}>Request Demo</Link>
                      </Button>
                    </div>
                  </div>

                  <div className={cn('lg:col-span-7', isReversed && 'lg:order-1')}>
                    <div
                      className={cn(
                        'rounded-3xl p-2 sm:p-5 lg:p-6',
                        isScholastica ? 'product-stage-blue' : 'product-stage-emerald'
                      )}
                    >
                      <ProductDashboardPreview
                        product={product}
                        interactive
                        browserChrome
                        showMobileOverlay={isWorkventory}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 04 — INTERACTIVE PRODUCT EXPERIENCE */}
      <section aria-labelledby="experience-heading" className="section-rhythm">
        <div className="container-editorial">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#5846E8] dark:text-[#8979FF]">
              Interactive Walkthrough
            </p>
            <h2
              id="experience-heading"
              className="section-title mt-3 text-[#101114] dark:text-[#F5F6F8]"
            >
              Inspect real operational workflows.
            </h2>
            <p className="editorial-body mt-4 text-[#626875] dark:text-[#9CA3AF]">
              Switch between Scholastica ERP and Workventory modules to see how daily records stay
              connected across every team.
            </p>
          </div>

          <div className="mt-12">
            <HomeProductExperience products={products} />
          </div>
        </div>
      </section>

      {/* SECTION 05 — WHY AVERIQO */}
      <section
        aria-labelledby="why-averiqo-heading"
        className="section-rhythm border-t border-[#E7E8EE] dark:border-[#242730]"
      >
        <div className="container-editorial">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#5846E8] dark:text-[#8979FF]">
                Why AVERIQO
              </p>
              <h2
                id="why-averiqo-heading"
                className="section-title mt-3 text-[#101114] dark:text-[#F5F6F8]"
              >
                Engineered to endure daily use.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#626875] dark:text-[#9CA3AF]">
                Thoughtful defaults, clean data models, and continuous maintenance for teams that
                rely on software every morning.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 border-t border-[#E7E8EE] dark:border-[#242730] sm:grid-cols-2">
                {HOME_COPY.whyAveriqo.map((item, idx) => (
                  <div
                    key={item.title}
                    className={cn(
                      'border-b border-[#E7E8EE] py-7 dark:border-[#242730]',
                      idx % 2 === 0 ? 'sm:pr-8 sm:border-r' : 'sm:pl-8'
                    )}
                  >
                    <span className="font-mono text-xs text-[#8A909E] dark:text-[#6B7280]">
                      {item.index}
                    </span>
                    <h3 className="card-title mt-2 text-[#101114] dark:text-[#F5F6F8]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#626875] dark:text-[#9CA3AF]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06 — INDUSTRIES WE SERVE */}
      <section
        aria-labelledby="industries-heading"
        className="section-rhythm border-t border-[#E7E8EE] bg-white dark:border-[#242730] dark:bg-[#0B0C11]"
      >
        <div className="container-editorial">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#5846E8] dark:text-[#8979FF]">
              Industries We Serve
            </p>
            <h2
              id="industries-heading"
              className="section-title mt-3 text-[#101114] dark:text-[#F5F6F8]"
            >
              Built for schools and growing workforces.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-14 border-t border-[#E7E8EE] dark:border-[#242730] md:grid-cols-2">
            {HOME_COPY.industries.map((ind) => {
              const isBlue = ind.accent === 'blue';
              return (
                <Link
                  key={ind.name}
                  href={`/products/${ind.productSlug}`}
                  className="group flex items-start justify-between gap-6 border-b border-[#E7E8EE] py-7 transition-colors hover:border-[#D5D7E1] dark:border-[#242730] dark:hover:border-[#323643]"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="text-lg font-semibold tracking-tight text-[#101114] dark:text-[#F5F6F8]">
                        {ind.name}
                      </h3>
                      <span
                        className={cn(
                          'font-mono text-[11px] font-medium',
                          isBlue ? 'text-[#407BFF]' : 'text-[#059669] dark:text-[#34D399]'
                        )}
                      >
                        {ind.productName}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#626875] dark:text-[#9CA3AF]">
                      {ind.description}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 shrink-0 text-[#8A909E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#101114] dark:text-[#6B7280] dark:group-hover:text-[#F5F6F8]"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 07 — TECHNOLOGY & EXPLODED 5-LAYER 3D ARCHITECTURE */}
      <section
        aria-labelledby="technology-heading"
        className="section-rhythm border-t border-[#E7E8EE] dark:border-[#242730]"
      >
        <div className="container-editorial">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#5846E8] dark:text-[#8979FF]">
                Technology &amp; Architecture
              </p>
              <h2
                id="technology-heading"
                className="section-title mt-3 text-[#101114] dark:text-[#F5F6F8]"
              >
                Layered for security and speed.
              </h2>
              <p className="editorial-body mt-4 text-[#626875] dark:text-[#9CA3AF]">
                Every AVERIQO platform shares a disciplined five-layer stack engineered for isolated
                multi-tenant storage, strict API contracts, and resilient field operation.
              </p>

              <dl className="mt-8 divide-y divide-[#E7E8EE] border-y border-[#E7E8EE] dark:divide-[#242730] dark:border-[#242730]">
                {HOME_COPY.technologyLayers.map((layer) => (
                  <div
                    key={layer.id}
                    className="flex items-baseline justify-between gap-4 py-3 text-sm"
                  >
                    <dt className="font-medium text-[#101114] dark:text-[#F5F6F8]">
                      {layer.label}
                    </dt>
                    <dd className="text-right text-xs text-[#626875] dark:text-[#9CA3AF]">
                      {layer.title}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8">
                <Button asChild variant="outline">
                  <Link href="/technology">
                    <span>Explore Our Technology</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <TechNetwork3D />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08 — VERIFIED STATISTICS */}
      <VerifiedStatsSection stats={statistics} />

      {/* SECTION 09 — CASE STUDIES */}
      <CaseStudiesSection items={caseStudies} />

      {/* SECTION 10 — TESTIMONIALS */}
      <TestimonialsCarousel items={testimonials} />

      {/* SECTION 11 — INSIGHTS & PRODUCT UPDATES */}
      <section
        aria-labelledby="blog-heading"
        className="section-rhythm border-t border-[#E7E8EE] dark:border-[#242730]"
      >
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#5846E8] dark:text-[#8979FF]">
                Insights &amp; Updates
              </p>
              <h2
                id="blog-heading"
                className="section-title mt-3 text-[#101114] dark:text-[#F5F6F8]"
              >
                Notes from the product team.
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5846E8] hover:underline dark:text-[#8979FF]"
            >
              <span>Read all articles</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 border-t border-[#E7E8EE] pt-10 dark:border-[#242730] md:grid-cols-3">
            {blogs.slice(0, 3).map((post) => (
              <article key={post.slug} className="group flex flex-col">
                <p className="text-xs text-[#8A909E] dark:text-[#6B7280]">
                  {post.category} · {post.publishedAt} · {post.readTime}
                </p>
                <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-[#101114] dark:text-[#F5F6F8]">
                  <Link href={`/blog/${post.slug}`} className="group-hover:underline">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#626875] dark:text-[#9CA3AF]">
                  {post.excerpt}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#5846E8] dark:text-[#8979FF]"
                >
                  <span>Read article</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12 — FAQ */}
      <section
        aria-labelledby="faq-heading"
        className="section-rhythm border-t border-[#E7E8EE] bg-white dark:border-[#242730] dark:bg-[#0B0C11]"
      >
        <div className="container-editorial">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#5846E8] dark:text-[#8979FF]">
                FAQs
              </p>
              <h2
                id="faq-heading"
                className="section-title mt-3 text-[#101114] dark:text-[#F5F6F8]"
              >
                Frequently asked questions.
              </h2>
            </div>

            <Accordion type="single" collapsible className="mt-12">
              {faqs.map((faq, idx) => {
                const faqKey = faq.id || faq._id || `faq-${idx}`;
                return (
                  <AccordionItem key={faqKey} value={faqKey}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>

            <div className="mt-8 text-center">
              <Link
                href="/faqs"
                className="text-sm font-medium text-[#5846E8] hover:underline dark:text-[#8979FF]"
              >
                View complete FAQ directory
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13 — FINAL CTA */}
      <section className="relative overflow-hidden border-t border-[#E7E8EE] py-24 dark:border-[#242730] sm:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_55%_at_50%_50%,rgba(88,70,232,0.09),transparent_72%)] dark:bg-[radial-gradient(50%_55%_at_50%_50%,rgba(137,121,255,0.14),transparent_72%)]"
        />
        <div className="container-editorial text-center">
          <h2 className="hero-title mx-auto max-w-3xl text-[#101114] dark:text-[#F5F6F8]">
            Ready to simplify your operations?
          </h2>
          <p className="editorial-body mx-auto mt-5 max-w-xl text-[#626875] dark:text-[#9CA3AF]">
            Schedule a focused walkthrough of Scholastica ERP or Workventory with our product
            specialists.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Button asChild size="lg" variant="primaryDark">
              <Link href="/book-demo">
                <span>Book a Demo</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/products">
                <span>Explore Our Products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
