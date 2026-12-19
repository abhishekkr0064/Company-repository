'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Cpu,
  GraduationCap,
  Layers,
  ShieldCheck,
  Users,
} from 'lucide-react';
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
import { TiltCard } from '@/components/ui/TiltCard';
import { HOME_COPY } from '@/data/site';
import { IMAGE_ASSETS } from '@/constants/assets';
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

interface HomeSectionsProps {
  products: ProductData[];
  blogs: BlogPost[];
  faqs: FAQItem[];
  statistics: CompanyStatistic[];
  caseStudies: CaseStudy[];
  testimonials: TestimonialItem[];
}

export function HomeSections({
  products,
  blogs,
  faqs,
  statistics,
  caseStudies,
  testimonials,
}: HomeSectionsProps) {
  const [activePillarIndex, setActivePillarIndex] = React.useState(0);
  const showcaseRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches || !showcaseRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const blocks = gsap.utils.toArray<HTMLElement>('.gsap-product-reveal');
      blocks.forEach((block) => {
        gsap.fromTo(
          block,
          { opacity: 0.2, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: block,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    }, showcaseRef);

    return () => ctx.revert();
  }, []);

  return (
    <div>
      {/* SECTION 01 — HERO */}
      <section className="relative overflow-hidden border-b border-slate-200/80 py-14 dark:border-white/10 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] bg-[radial-gradient(ellipse_at_top,rgba(99,91,255,0.16),transparent_65%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(99,91,255,0.22),transparent_65%)]"
        />
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="font-tech text-xs font-medium uppercase tracking-[0.18em] text-[#635BFF] dark:text-[#00D4FF]">
              {HOME_COPY.hero.eyebrow}
            </p>
            <h1 className="mt-4 font-heading text-4xl font-bold leading-[1.08] tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-[3.5rem]">
              <span className="block">{HOME_COPY.hero.headingLine1}</span>
              <span className="animate-gradient-heading block bg-gradient-to-r from-[#635BFF] via-[#A855F7] to-[#00D4FF] bg-clip-text text-transparent">
                {HOME_COPY.hero.headingLine2}
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 dark:text-[#A1ABC3] sm:text-lg">
              {HOME_COPY.hero.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button asChild size="lg">
                <Link href={HOME_COPY.hero.primaryCta.href}>
                  <span>{HOME_COPY.hero.primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href={HOME_COPY.hero.secondaryCta.href}>
                  <span>{HOME_COPY.hero.secondaryCta.label}</span>
                </Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <HeroEcosystem3D products={products} />
          </div>
        </div>
      </section>

      {/* SECTION 02 — COMPANY INTRODUCTION */}
      <section aria-labelledby="intro-heading" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2
              id="intro-heading"
              className="font-heading text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl"
            >
              {HOME_COPY.intro.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-[#A1ABC3] sm:text-lg">
              {HOME_COPY.intro.description}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOME_COPY.intro.pillars.map((pillar, idx) => {
              const selected = activePillarIndex === idx;
              return (
                <TiltCard
                  key={pillar.index}
                  onClick={() => setActivePillarIndex(idx)}
                  className={cn(
                    'cursor-pointer p-7 transition-colors',
                    selected && 'border-[#635BFF]/60 dark:border-[#00D4FF]/50'
                  )}
                >
                  <span className="font-tech text-xs text-[#635BFF] dark:text-[#00D4FF]">
                    {pillar.index}
                  </span>
                  <h3 className="mt-3 font-heading text-xl font-semibold text-slate-950 dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-[#A1ABC3]">
                    {pillar.description}
                  </p>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 03 — PRODUCT SHOWCASE */}
      <section
        ref={showcaseRef}
        aria-labelledby="showcase-heading"
        className="border-y border-slate-200/80 bg-white/50 py-20 dark:border-white/10 dark:bg-[#101426]/40 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-tech text-xs uppercase tracking-wider text-[#635BFF] dark:text-[#00D4FF]">
              Our Software Platforms
            </p>
            <h2
              id="showcase-heading"
              className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl"
            >
              Two Products. One Connected Vision.
            </h2>
          </div>

          <div className="mt-14 space-y-20">
            {products.map((product, idx) => {
              const isReversed = idx % 2 === 1;
              const visualImg =
                product.heroImageKey === 'scholastica'
                  ? IMAGE_ASSETS.scholasticaVisual
                  : IMAGE_ASSETS.workventoryVisual;

              return (
                <div
                  key={product.id || product._id || product.slug}
                  className="gsap-product-reveal grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
                >
                  {/* Product Copy & Actions */}
                  <div className={cn('lg:col-span-5', isReversed && 'lg:order-2')}>
                    <p
                      className="font-tech text-xs uppercase tracking-wider"
                      style={{ color: product.accentColor }}
                    >
                      {product.category}
                    </p>
                    <h3 className="mt-2 font-heading text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
                      {product.name} — {product.headline}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-[#A1ABC3] sm:text-base">
                      {product.shortDescription}
                    </p>

                    <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {product.features.slice(0, 8).map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-200"
                        >
                          <Check
                            className="h-3.5 w-3.5 shrink-0"
                            style={{ color: product.accentColor }}
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <Button
                        asChild
                        style={{ backgroundColor: product.accentColor, color: '#FFFFFF' }}
                      >
                        <Link href={`/products/${product.slug}`}>
                          <span>Explore Product</span>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>

                      <Button asChild variant="outline">
                        <a href={product.websiteUrl} target="_blank" rel="noopener noreferrer">
                          <span>Visit Website</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </Button>

                      <Button asChild variant="ghost">
                        <Link href={`/book-demo?product=${product.slug}`}>Request Demo</Link>
                      </Button>
                    </div>
                  </div>

                  {/* Preview + Ambient Product Lighting */}
                  <div className={cn('relative lg:col-span-7', isReversed && 'lg:order-1')}>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl opacity-20 blur-2xl"
                      style={{
                        background: `radial-gradient(circle at 60% 40%, ${product.accentColor}, transparent 70%)`,
                      }}
                    />
                    <TiltCard accentHex={product.accentColor} className="p-3 sm:p-4">
                      <div className="mb-3 flex items-center justify-between gap-4 overflow-hidden rounded-xl border border-slate-200/70 dark:border-white/8">
                        <div className="relative h-28 w-full">
                          <Image
                            src={visualImg}
                            alt={`${product.name} environment`}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            referrerPolicy="no-referrer"
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-r from-[#080B16]/85 via-[#080B16]/55 to-transparent" />
                          <div className="relative z-10 flex h-full flex-col justify-center px-5">
                            <p className="font-tech text-[11px] text-white/80">{product.tagline}</p>
                            <p className="mt-1 font-heading text-sm font-semibold text-white">
                              {product.targetAudience.join(' · ')}
                            </p>
                          </div>
                        </div>
                      </div>
                      <ProductDashboardPreview product={product} interactive={false} />
                    </TiltCard>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 04 — INTERACTIVE PRODUCT EXPERIENCE */}
      <section aria-labelledby="experience-heading" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-tech text-xs uppercase tracking-wider text-[#635BFF] dark:text-[#00D4FF]">
              Interactive Modules
            </p>
            <h2
              id="experience-heading"
              className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl"
            >
              See Our Products in Action.
            </h2>
            <p className="mt-3 text-sm text-slate-600 dark:text-[#A1ABC3] sm:text-base">
              Switch between Scholastica ERP and Workventory modules to inspect how each platform
              structures daily operations.
            </p>
          </div>

          <div className="mt-10">
            <HomeProductExperience products={products} />
          </div>
        </div>
      </section>

      {/* SECTION 05 — WHY AVERIQO (ASYMMETRIC BENTO GRID) */}
      <section
        aria-labelledby="why-averiqo-heading"
        className="border-y border-slate-200/80 bg-white/50 py-20 dark:border-white/10 dark:bg-[#101426]/40 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-tech text-xs uppercase tracking-wider text-[#635BFF] dark:text-[#00D4FF]">
              Why AVERIQO
            </p>
            <h2
              id="why-averiqo-heading"
              className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl"
            >
              Software Craftsmanship Built for Longevity.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {HOME_COPY.whyAveriqo.map((item, idx) => (
              <TiltCard key={item.title} className={cn('p-7', item.span)}>
                <div className="flex items-center justify-between">
                  <span className="font-tech text-xs text-slate-500 dark:text-[#A1ABC3]">
                    0{idx + 1}
                  </span>
                  {idx % 3 === 0 ? (
                    <Layers className="h-4 w-4 text-[#635BFF] dark:text-[#00D4FF]" aria-hidden="true" />
                  ) : idx % 3 === 1 ? (
                    <ShieldCheck className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                  ) : (
                    <Cpu className="h-4 w-4 text-[#A855F7]" aria-hidden="true" />
                  )}
                </div>
                <h3 className="mt-4 font-heading text-xl font-semibold text-slate-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-[#A1ABC3]">
                  {item.description}
                </p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06 — INDUSTRIES */}
      <section aria-labelledby="industries-heading" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-tech text-xs uppercase tracking-wider text-[#635BFF] dark:text-[#00D4FF]">
              Industries Served
            </p>
            <h2
              id="industries-heading"
              className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl"
            >
              Built for Institutions and Modern Workforces.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {HOME_COPY.industries.map((ind) => {
              const isEdu = ind.productSlug === 'scholastica-erp';
              return (
                <Link
                  key={ind.name}
                  href={`/products/${ind.productSlug}`}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-6 transition-colors hover:border-[#635BFF]/50 dark:border-white/10 dark:bg-[#151A2E] dark:hover:border-[#00D4FF]/45"
                >
                  <div className="flex items-center justify-between">
                    {isEdu ? (
                      <GraduationCap className="h-5 w-5 text-[#3B82F6]" aria-hidden="true" />
                    ) : ind.name === 'HR Departments' ? (
                      <Users className="h-5 w-5 text-[#10B981]" aria-hidden="true" />
                    ) : (
                      <Building2 className="h-5 w-5 text-[#10B981]" aria-hidden="true" />
                    )}
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-950 dark:group-hover:text-white" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-slate-950 dark:text-white">
                    {ind.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#A1ABC3]">
                    {ind.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 07 — TECHNOLOGY */}
      <section
        aria-labelledby="technology-heading"
        className="border-y border-slate-200/80 bg-white/50 py-20 dark:border-white/10 dark:bg-[#101426]/40 sm:py-24"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="font-tech text-xs uppercase tracking-wider text-[#635BFF] dark:text-[#00D4FF]">
              Platform Engineering
            </p>
            <h2
              id="technology-heading"
              className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl"
            >
              Engineered for What Comes Next.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-[#A1ABC3] sm:text-base">
              Every AVERIQO platform combines cloud-native reliability, structured automation, and
              device-level security so critical operations keep moving even in constrained network
              environments.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {HOME_COPY.technologyHighlights.map((tech) => (
                <div
                  key={tech.title}
                  className="rounded-xl border border-slate-200/80 bg-white p-4 dark:border-white/10 dark:bg-[#151A2E]"
                >
                  <h3 className="font-heading text-sm font-semibold text-slate-950 dark:text-white">
                    {tech.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-[#A1ABC3]">
                    {tech.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button asChild variant="outline">
                <Link href="/technology">
                  <span>Explore Our Technology</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <TechNetwork3D />
          </div>
        </div>
      </section>

      {/* SECTION 08 — VERIFIED STATISTICS (hidden if unavailable) */}
      <VerifiedStatsSection stats={statistics} />

      {/* SECTION 09 — CASE STUDIES (hidden until approved) */}
      <CaseStudiesSection items={caseStudies} />

      {/* SECTION 10 — TESTIMONIALS (hidden unless genuine) */}
      <TestimonialsCarousel items={testimonials} />

      {/* SECTION 11 — BLOG */}
      <section aria-labelledby="blog-heading" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-tech text-xs uppercase tracking-wider text-[#635BFF] dark:text-[#00D4FF]">
                Journal & Updates
              </p>
              <h2
                id="blog-heading"
                className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl"
              >
                Ideas, Insights and Product Updates.
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-sm font-medium text-[#635BFF] hover:underline dark:text-[#00D4FF]"
            >
              Read All Articles
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {blogs.slice(0, 3).map((post) => (
              <TiltCard key={post.slug} className="flex flex-col p-6">
                <p className="text-xs text-slate-500 dark:text-[#A1ABC3]">
                  {post.category} · {post.publishedAt} · {post.readTime}
                </p>
                <h3 className="mt-3 font-heading text-lg font-semibold leading-snug text-slate-950 dark:text-white">
                  <Link href={`/blog/${post.slug}`} className="hover:underline">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-[#A1ABC3]">
                  {post.excerpt}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#635BFF] dark:text-[#00D4FF]"
                >
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12 — FAQ */}
      <section
        aria-labelledby="faq-heading"
        className="border-t border-slate-200/80 bg-white/50 py-20 dark:border-white/10 dark:bg-[#101426]/40 sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-tech text-xs uppercase tracking-wider text-[#635BFF] dark:text-[#00D4FF]">
              Questions & Clarity
            </p>
            <h2
              id="faq-heading"
              className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl"
            >
              Frequently Asked Questions
            </h2>
          </div>

          <Accordion type="single" collapsible className="mt-10">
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
              className="text-sm font-medium text-[#635BFF] hover:underline dark:text-[#00D4FF]"
            >
              View Complete FAQ Directory
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 13 — FINAL CTA */}
      <section className="relative overflow-hidden border-t border-slate-200/80 py-20 dark:border-white/10 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(99,91,255,0.18),transparent_68%)]"
        />
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl lg:text-5xl">
            Ready to Simplify Your Operations?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 dark:text-[#A1ABC3]">
            Schedule a guided product walkthrough with our engineering specialists for Scholastica
            ERP or Workventory.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/book-demo">Book a Free Demo</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/products">Explore Our Products</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
