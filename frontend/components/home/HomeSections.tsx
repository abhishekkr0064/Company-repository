'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, MessageSquarePlus, Handshake } from 'lucide-react';
import { AnimatedCounter, AnimatedHeading, FadeInSection } from '@/components/animations';
import {
  CaseStudySlider,
  HeroSlider,
  IndustrySlider,
  LogoSlider,
  PartnerSlider,
  ScreenshotSlider,
  TestimonialSlider,
} from '@/components/sliders';
import { TechnologyArchitectureVisual } from '@/components/technology/TechnologyArchitectureVisual';
import { ProductDashboardPreview } from '@/components/products/ProductDashboardPreview';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { ABOUT_HIGHLIGHTS, IMPLEMENTATION_STAGES, INDUSTRY_PROFILES, SERVICE_OFFERINGS, WHY_CHOOSE_ITEMS } from '@/data/enterprise';
import { cn } from '@/lib/utils';
import type {
  BlogPost,
  CaseStudy,
  CompanyStatistic,
  CustomerLogoItem,
  ExtendedTestimonial,
  FAQItem,
  HeroSlide,
  ImplementationStage,
  IndustryProfile,
  PartnerItem,
  ProductData,
  ServiceOffering,
  SliderAnimationSettings,
  WhyChooseItem,
} from '@/types';
import { HomeProductExperience } from './HomeProductExperience';
import { ImplementationTimeline } from './ImplementationTimeline';
import { ServicesShowcase } from './ServicesShowcase';
import { WhyChooseAccordion } from './WhyChooseAccordion';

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
  testimonials: ExtendedTestimonial[];
  customers?: CustomerLogoItem[];
  partners?: PartnerItem[];
  heroSlides: HeroSlide[];
  services?: ServiceOffering[];
  industries?: IndustryProfile[];
  whyChooseItems?: WhyChooseItem[];
  implementationStages?: ImplementationStage[];
  animationSettings?: SliderAnimationSettings;
  homepage?: HomepageCmsConfig | null;
}

export function HomeSections({
  products,
  blogs,
  faqs,
  statistics,
  caseStudies,
  testimonials,
  customers = [],
  partners = [],
  heroSlides,
  services = SERVICE_OFFERINGS,
  industries = INDUSTRY_PROFILES,
  whyChooseItems = WHY_CHOOSE_ITEMS,
  implementationStages = IMPLEMENTATION_STAGES,
  animationSettings,
  homepage,
}: HomeSectionsProps) {
  const [visibleBlogCount, setVisibleBlogCount] = React.useState(3);
  const [activeFaqCategory, setActiveFaqCategory] = React.useState('All');

  const verifiedStats = statistics.filter((s) => s.verified && Number.isFinite(s.value));
  const approvedCustomers = customers.filter((c) => c.publicationStatus === 'published' && Boolean(c.logoUrl));
  const verifiedTestimonials = testimonials.filter((t) => t.verified);
  const approvedPartners = partners.filter((p) => p.publicationStatus === 'published' && Boolean(p.logoUrl));
  const approvedCaseStudies = caseStudies.filter((c) => c.approved !== false);

  const faqCategories = React.useMemo(() => {
    const unique = new Set<string>(['All']);
    for (const item of faqs) {
      if (item.category) unique.add(item.category);
    }
    return Array.from(unique);
  }, [faqs]);

  const filteredFaqs = React.useMemo(() => {
    if (activeFaqCategory === 'All') return faqs;
    return faqs.filter((item) => item.category === activeFaqCategory);
  }, [faqs, activeFaqCategory]);

  const visibleBlogs = blogs.slice(0, visibleBlogCount);
  const introHeading =
    homepage?.intro?.heading?.trim() || 'Purpose-Built Software for Connected Operations.';
  const introDescription =
    homepage?.intro?.description?.trim() ||
    'AVERIQO TECHNOLOGIES develops dependable, easy-to-adopt software products designed for real schools, growing businesses and distributed teams.';
  const finalHeading =
    homepage?.finalCta?.heading?.trim() || 'Ready to simplify your everyday operations?';
  const finalDescription =
    homepage?.finalCta?.description?.trim() ||
    'Schedule a focused walkthrough of Scholastica ERP or Workventory with our product specialists.';

  return (
    <div className="bg-white dark:bg-[#0B1120]">
      {/* 01. FULL-WIDTH 4-SLIDE HERO CAROUSEL */}
      <HeroSlider
        slides={heroSlides}
        autoplayMs={animationSettings?.heroAutoplayMs ?? 6000}
        initialAutoplay={animationSettings?.autoplayEnabled ?? true}
      />

      {/* 02. VERIFIED CUSTOMER LOGOS (hidden when empty) */}
      {approvedCustomers.length > 0 && (
        <LogoSlider
          logos={approvedCustomers}
          speedSec={animationSettings?.logoMarqueeSpeedSec ?? 34}
        />
      )}

      {/* 03. ABOUT / COMPANY PHILOSOPHY */}
      <section aria-labelledby="about-heading" className="section-rhythm">
        <div className="container-editorial">
          <FadeInSection>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#5846E8] dark:text-[#8979FF]">
                  About AVERIQO TECHNOLOGIES
                </p>
                <AnimatedHeading
                  as="h2"
                  className="section-title mt-3 text-[#101828] dark:text-[#F8FAFC]"
                >
                  <span id="about-heading">{introHeading}</span>
                </AnimatedHeading>
              </div>
              <div className="lg:col-span-6">
                <p className="editorial-body text-[#475467] dark:text-[#CBD5E1]">
                  {introDescription}
                </p>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-4 border-t border-[#E4E7EC] pt-8 dark:border-[#1F2937] sm:grid-cols-2 lg:grid-cols-5">
              {ABOUT_HIGHLIGHTS.map((highlight, idx) => (
                <div
                  key={highlight}
                  className="flex flex-col gap-1.5 border-l-2 border-[#5846E8]/40 pl-4 dark:border-[#8979FF]/50"
                >
                  <span className="text-xs font-semibold tabular-nums text-[#667085] dark:text-[#94A3B8]">
                    0{idx + 1}
                  </span>
                  <p className="text-sm font-semibold leading-snug text-[#101828] dark:text-[#F8FAFC]">
                    {highlight}
                  </p>
                </div>
              ))}
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* 04. VERIFIED COMPANY STATISTICS (renders only verified database figures) */}
      {verifiedStats.length > 0 && (
        <section
          aria-labelledby="verified-stats-heading"
          className="border-y border-[#E4E7EC] bg-[#F7F9FC] py-16 dark:border-[#1F2937] dark:bg-[#0E1525]"
        >
          <div className="container-editorial">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <h2
                id="verified-stats-heading"
                className="text-sm font-semibold uppercase tracking-[0.08em] text-[#475467] dark:text-[#94A3B8]"
              >
                Verified Operational Figures
              </h2>
              <Link
                href="/our-experience"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5846E8] hover:underline dark:text-[#8979FF]"
              >
                <span>View Our Experience</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-8 md:grid-cols-4">
              {verifiedStats.map((stat) => (
                <div key={stat._id || stat.id || stat.label} className="space-y-1.5">
                  <p className="text-3xl font-bold tracking-tight text-[#101828] dark:text-[#F8FAFC] sm:text-4xl">
                    <AnimatedCounter
                      value={stat.value}
                      prefix={stat.prefix || ''}
                      suffix={stat.suffix || ''}
                    />
                  </p>
                  <p className="text-sm text-[#475467] dark:text-[#94A3B8]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 05. PRODUCT SHOWCASE — SCHOLASTICA ERP & WORKVENTORY WITH SCREENSHOT SLIDERS */}
      <section
        aria-labelledby="products-showcase-heading"
        className="section-rhythm border-b border-[#E4E7EC] bg-[#F7F9FC] dark:border-[#1F2937] dark:bg-[#0E1525]"
      >
        <div className="container-editorial">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#5846E8] dark:text-[#8979FF]">
              Our Software Platforms
            </p>
            <AnimatedHeading
              as="h2"
              className="section-title mt-3 text-[#101828] dark:text-[#F8FAFC]"
            >
              <span id="products-showcase-heading">Two Platforms. Designed Around Real Work.</span>
            </AnimatedHeading>
          </div>

          <div className="mt-14 space-y-20 lg:space-y-28">
            {products.map((product, idx) => {
              const isScholastica = product.themeKey === 'scholastica';
              const isWorkventory = product.themeKey === 'workventory';
              const isReversed = idx % 2 === 1;
              const accentHex = isScholastica
                ? '#2563EB'
                : isWorkventory
                  ? '#059669'
                  : product.accentColor || '#5846E8';
              const platformImage = isScholastica
                ? '/images/scholastica-platform.jpg'
                : isWorkventory
                  ? '/images/workventory-platform.jpg'
                  : '/images/hero-ecosystem.jpg';

              const slides = [
                {
                  id: `${product.slug}-dashboard`,
                  title: `${product.name} — Interactive Workspace`,
                  caption: 'Explore live operational views across core modules.',
                  node: (
                    <div
                      className={cn(
                        'p-2 sm:p-4',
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
                  ),
                },
                {
                  id: `${product.slug}-overview`,
                  title: `${product.name} — Platform Overview`,
                  caption: product.headline,
                  imageUrl: platformImage,
                },
              ];

              return (
                <div
                  key={product.id || product._id || product.slug}
                  className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
                >
                  <div className={cn('lg:col-span-5', isReversed && 'lg:order-2')}>
                    <p
                      className="text-xs font-semibold uppercase tracking-[0.08em]"
                      style={{ color: accentHex }}
                    >
                      {product.category}
                    </p>
                    <h3 className="mt-2.5 text-3xl font-bold tracking-tight text-[#101828] dark:text-[#F8FAFC] sm:text-4xl">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 text-base font-medium text-[#475467] dark:text-[#94A3B8]">
                      {product.headline}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#475467] dark:text-[#CBD5E1] sm:text-base">
                      {product.shortDescription}
                    </p>

                    <ul className="mt-6 grid grid-cols-1 gap-x-5 gap-y-2.5 border-t border-[#E4E7EC] pt-5 dark:border-[#1F2937] sm:grid-cols-2">
                      {product.features.slice(0, 8).map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs leading-snug text-[#344054] dark:text-[#CBD5E1]"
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

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/products/${product.slug}`}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                        style={{ backgroundColor: accentHex }}
                      >
                        <span>Explore {product.name}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>

                      {product.websiteUrl && (
                        <a
                          href={product.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#D0D5DD] bg-white px-4 py-2 text-sm font-semibold text-[#101828] transition-colors hover:bg-[#F7F9FC] dark:border-[#334155] dark:bg-[#111827] dark:text-[#F8FAFC]"
                        >
                          <span>Visit Website</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}

                      <Link
                        href={`/book-demo?product=${product.slug}`}
                        className="inline-flex min-h-[44px] items-center px-2 text-sm font-semibold text-[#475467] hover:text-[#101828] dark:text-[#CBD5E1] dark:hover:text-white"
                      >
                        Request Demo
                      </Link>
                    </div>
                  </div>

                  <div className={cn('lg:col-span-7', isReversed && 'lg:order-1')}>
                    <ScreenshotSlider
                      items={slides}
                      accentColor={accentHex}
                      label={`${product.name} screenshots`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 06. INTERACTIVE PRODUCT EXPERIENCE */}
      <section aria-labelledby="experience-heading" className="section-rhythm">
        <div className="container-editorial">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#5846E8] dark:text-[#8979FF]">
              Interactive Walkthrough
            </p>
            <AnimatedHeading
              as="h2"
              className="section-title mt-3 text-[#101828] dark:text-[#F8FAFC]"
            >
              <span id="experience-heading">Inspect real operational workflows.</span>
            </AnimatedHeading>
            <p className="editorial-body mt-4 text-[#475467] dark:text-[#CBD5E1]">
              Switch between Scholastica ERP and Workventory modules to see how daily records stay
              connected across every team.
            </p>
          </div>
          <div className="mt-12">
            <HomeProductExperience products={products} />
          </div>
        </div>
      </section>

      {/* 07. 8-SERVICE IMPLEMENTATION & LIFECYCLE SHOWCASE */}
      <section
        aria-labelledby="services-heading"
        className="section-rhythm border-y border-[#E4E7EC] bg-[#F7F9FC] dark:border-[#1F2937] dark:bg-[#0E1525]"
      >
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#5846E8] dark:text-[#8979FF]">
                Our Services
              </p>
              <AnimatedHeading
                as="h2"
                className="section-title mt-3 text-[#101828] dark:text-[#F8FAFC]"
              >
                <span id="services-heading">End-to-end support from rollout to growth.</span>
              </AnimatedHeading>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5846E8] hover:underline dark:text-[#8979FF] shrink-0"
            >
              <span>View all services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ServicesShowcase services={services} />
        </div>
      </section>

      {/* 08. INDUSTRIES SLIDER */}
      <section aria-labelledby="industries-heading" className="section-rhythm">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#5846E8] dark:text-[#8979FF]">
                Industries We Serve
              </p>
              <AnimatedHeading
                as="h2"
                className="section-title mt-3 text-[#101828] dark:text-[#F8FAFC]"
              >
                <span id="industries-heading">Built for schools and modern organisations.</span>
              </AnimatedHeading>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5846E8] hover:underline dark:text-[#8979FF] shrink-0"
            >
              <span>Browse all industries</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <IndustrySlider industries={industries} />
        </div>
      </section>

      {/* 09. WHY CHOOSE AVERIQO ACCORDION */}
      <section
        aria-labelledby="why-averiqo-heading"
        className="section-rhythm border-y border-[#E4E7EC] bg-[#F7F9FC] dark:border-[#1F2937] dark:bg-[#0E1525]"
      >
        <div className="container-editorial">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#5846E8] dark:text-[#8979FF]">
              Why Choose AVERIQO
            </p>
            <AnimatedHeading
              as="h2"
              className="section-title mt-3 text-[#101828] dark:text-[#F8FAFC]"
            >
              <span id="why-averiqo-heading">Practical engineering built for daily teams.</span>
            </AnimatedHeading>
          </div>
          <WhyChooseAccordion items={whyChooseItems} />
        </div>
      </section>

      {/* 10. TESTIMONIALS (verified reviews only, clean invitation when empty) */}
      <section aria-labelledby="reviews-heading" className="section-rhythm">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#5846E8] dark:text-[#8979FF]">
                Customer Voices
              </p>
              <h2
                id="reviews-heading"
                className="section-title mt-3 text-[#101828] dark:text-[#F8FAFC]"
              >
                {verifiedTestimonials.length > 0
                  ? 'Verified feedback from active teams.'
                  : 'Verified reviews, moderated before publication.'}
              </h2>
            </div>
            <Link
              href="/customer-reviews"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5846E8] hover:underline dark:text-[#8979FF] shrink-0"
            >
              <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
              <span>{verifiedTestimonials.length > 0 ? 'All Reviews' : 'Share Your Experience'}</span>
            </Link>
          </div>

          {verifiedTestimonials.length > 0 ? (
            <TestimonialSlider testimonials={verifiedTestimonials} />
          ) : (
            <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#E4E7EC] bg-[#F7F9FC] p-8 dark:border-[#1F2937] dark:bg-[#111827] md:flex-row md:items-center">
              <p className="max-w-xl text-sm leading-relaxed text-[#475467] dark:text-[#CBD5E1]">
                We only publish verified reviews submitted by real institutions and organisations
                using Scholastica ERP or Workventory. Using our software today?
              </p>
              <Link
                href="/customer-reviews#submit-review"
                className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-lg bg-[#101828] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1D2939] dark:bg-[#F8FAFC] dark:text-[#101828]"
              >
                <span>Submit a Review</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* 11. PARTNERS ECOSYSTEM */}
      <section
        aria-labelledby="partners-heading"
        className="border-y border-[#E4E7EC] bg-[#F7F9FC] py-16 dark:border-[#1F2937] dark:bg-[#0E1525]"
      >
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#5846E8] dark:text-[#8979FF]">
                Partner Ecosystem
              </p>
              <h2
                id="partners-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-[#101828] dark:text-[#F8FAFC]"
              >
                Collaborate with AVERIQO TECHNOLOGIES
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475467] dark:text-[#CBD5E1]">
                We welcome technology, implementation, channel, reseller and integration partners
                supporting schools and modern organisations.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/partners"
                className="inline-flex min-h-[42px] items-center rounded-lg border border-[#D0D5DD] bg-white px-4 py-2 text-sm font-semibold text-[#101828] hover:bg-[#F7F9FC] dark:border-[#334155] dark:bg-[#111827] dark:text-[#F8FAFC]"
              >
                Partner Directory
              </Link>
              <Link
                href="/become-a-partner"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#5846E8] px-5 py-2 text-sm font-semibold text-white hover:bg-[#4736D6]"
              >
                <Handshake className="h-4 w-4" aria-hidden="true" />
                <span>Become a Partner</span>
              </Link>
            </div>
          </div>

          {approvedPartners.length > 0 && (
            <div className="mt-8">
              <PartnerSlider partners={approvedPartners} />
            </div>
          )}
        </div>
      </section>

      {/* 12. CASE STUDIES (only when approved stories exist) */}
      {approvedCaseStudies.length > 0 && (
        <section aria-labelledby="cases-heading" className="section-rhythm">
          <div className="container-editorial">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#5846E8] dark:text-[#8979FF]">
                  Case Studies
                </p>
                <h2
                  id="cases-heading"
                  className="section-title mt-3 text-[#101828] dark:text-[#F8FAFC]"
                >
                  Documented customer deployments.
                </h2>
              </div>
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5846E8] hover:underline dark:text-[#8979FF]"
              >
                <span>All case studies</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <CaseStudySlider studies={approvedCaseStudies} />
          </div>
        </section>
      )}

      {/* 13. 6-STEP IMPLEMENTATION TIMELINE */}
      <section
        aria-labelledby="implementation-heading"
        className="section-rhythm border-b border-[#E4E7EC] dark:border-[#1F2937]"
      >
        <div className="container-editorial">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#5846E8] dark:text-[#8979FF]">
              Implementation Process
            </p>
            <AnimatedHeading
              as="h2"
              className="section-title mt-3 text-[#101828] dark:text-[#F8FAFC]"
            >
              <span id="implementation-heading">A structured path from discovery to launch.</span>
            </AnimatedHeading>
          </div>
          <ImplementationTimeline stages={implementationStages} />
        </div>
      </section>

      {/* 14. TECHNOLOGY & SECURITY (INTERACTIVE SVG ARCHITECTURE VISUAL) */}
      <section
        aria-labelledby="technology-heading"
        className="section-rhythm border-b border-[#E4E7EC] bg-[#F7F9FC] dark:border-[#1F2937] dark:bg-[#0E1525]"
      >
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#5846E8] dark:text-[#8979FF]">
                Technology &amp; Security
              </p>
              <AnimatedHeading
                as="h2"
                className="section-title mt-3 text-[#101828] dark:text-[#F8FAFC]"
              >
                <span id="technology-heading">Layered architecture built for reliability.</span>
              </AnimatedHeading>
            </div>
            <Link
              href="/technology"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5846E8] hover:underline dark:text-[#8979FF] shrink-0"
            >
              <span>Explore Technology</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <TechnologyArchitectureVisual />
        </div>
      </section>

      {/* 15. INSIGHTS & BLOG WITH LOAD MORE */}
      <section aria-labelledby="blog-heading" className="section-rhythm">
        <div className="container-editorial">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#5846E8] dark:text-[#8979FF]">
                Insights &amp; Updates
              </p>
              <h2
                id="blog-heading"
                className="section-title mt-3 text-[#101828] dark:text-[#F8FAFC]"
              >
                Notes from the product team.
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5846E8] hover:underline dark:text-[#8979FF]"
            >
              <span>Read all articles</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {visibleBlogs.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col rounded-xl border border-[#E4E7EC] bg-white p-6 transition-colors hover:border-[#D0D5DD] dark:border-[#1F2937] dark:bg-[#111827]"
              >
                <p className="text-xs text-[#667085] dark:text-[#94A3B8]">
                  {post.category} · {post.publishedAt} · {post.readTime}
                </p>
                <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-[#101828] dark:text-[#F8FAFC]">
                  <Link href={`/blog/${post.slug}`} className="group-hover:text-[#5846E8] dark:group-hover:text-[#8979FF]">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#475467] dark:text-[#CBD5E1]">
                  {post.excerpt}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#5846E8] dark:text-[#8979FF]"
                >
                  <span>Read article</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          {visibleBlogCount < blogs.length && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setVisibleBlogCount((count) => count + 3)}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-[#D0D5DD] bg-white px-6 py-2 text-sm font-semibold text-[#101828] hover:bg-[#F7F9FC] dark:border-[#334155] dark:bg-[#111827] dark:text-[#F8FAFC]"
              >
                Load more articles
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 16. FAQS WITH CATEGORY FILTER */}
      <section
        aria-labelledby="faq-heading"
        className="section-rhythm border-t border-[#E4E7EC] bg-[#F7F9FC] dark:border-[#1F2937] dark:bg-[#0E1525]"
      >
        <div className="container-editorial">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#5846E8] dark:text-[#8979FF]">
                FAQs
              </p>
              <h2
                id="faq-heading"
                className="section-title mt-3 text-[#101828] dark:text-[#F8FAFC]"
              >
                Frequently asked questions.
              </h2>
            </div>

            {faqCategories.length > 2 && (
              <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
                {faqCategories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveFaqCategory(category)}
                    className={cn(
                      'cursor-pointer rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors',
                      activeFaqCategory === category
                        ? 'border-[#5846E8] bg-[#5846E8] text-white'
                        : 'border-[#E4E7EC] bg-white text-[#475467] hover:text-[#101828] dark:border-[#334155] dark:bg-[#111827] dark:text-[#CBD5E1]'
                    )}
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}

            <Accordion type="single" collapsible className="mt-8">
              {filteredFaqs.map((faq, idx) => {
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
                className="text-sm font-semibold text-[#5846E8] hover:underline dark:text-[#8979FF]"
              >
                View complete FAQ directory
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 17. FINAL CTA */}
      <section className="relative overflow-hidden border-t border-[#E4E7EC] bg-[#101828] py-20 text-white dark:border-[#1F2937] dark:bg-[#0B1120] sm:py-28">
        <div className="container-editorial text-center">
          <h2 className="hero-title mx-auto max-w-3xl text-white">{finalHeading}</h2>
          <p className="editorial-body mx-auto mt-5 max-w-xl text-[#CBD5E1]">
            {finalDescription}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href={homepage?.finalCta?.primaryCtaHref || '/book-demo'}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#5846E8] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#4736D6]"
            >
              <span>{homepage?.finalCta?.primaryCtaLabel || 'Book a Demo'}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={homepage?.finalCta?.secondaryCtaHref || '/products'}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <span>{homepage?.finalCta?.secondaryCtaLabel || 'Explore Our Products'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
