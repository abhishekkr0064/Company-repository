'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Pause,
  Play,
  Check,
  GraduationCap,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import useEmblaCarousel from 'embla-carousel-react';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';
import { cn } from '@/lib/utils';
import type { HeroSlide } from '@/types';

const SLIDE_BACKGROUNDS: Record<HeroSlide['themeVariant'], string> = {
  lavender:
    'bg-[linear-gradient(135deg,#FFFFFF_0%,#F6F5FF_58%,#F0EEFF_100%)] dark:bg-[linear-gradient(135deg,#0B1120_0%,#121633_100%)]',
  blue:
    'bg-[linear-gradient(135deg,#FFFFFF_0%,#F2F7FF_60%,#E7F0FF_100%)] dark:bg-[linear-gradient(135deg,#0B1120_0%,#0F1D3A_100%)]',
  emerald:
    'bg-[linear-gradient(135deg,#FFFFFF_0%,#F1FBF6_60%,#E6F7EE_100%)] dark:bg-[linear-gradient(135deg,#0B1120_0%,#0B2620_100%)]',
  slate:
    'bg-[linear-gradient(135deg,#FFFFFF_0%,#F7F9FC_60%,#EEF2F6_100%)] dark:bg-[linear-gradient(135deg,#0B1120_0%,#141C2E_100%)]',
};

const CTA_STYLES: Record<HeroSlide['themeVariant'], string> = {
  lavender: 'bg-[#5846E8] hover:bg-[#4736D6] text-white',
  blue: 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white',
  emerald: 'bg-[#059669] hover:bg-[#047857] text-white',
  slate: 'bg-[#101828] hover:bg-[#1D2939] text-white dark:bg-[#F8FAFC] dark:text-[#101828] dark:hover:bg-[#E2E8F0]',
};

function SlideDashboardOverlay() {
  return (
    <div className="pointer-events-none hidden sm:grid grid-cols-2 gap-2.5 absolute bottom-4 left-4 right-4 max-w-[440px]">
      <div className="rounded-lg border border-[#E4E7EC] bg-white/95 p-3 shadow-sm dark:border-[#1F2937] dark:bg-[#111827]/95">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#2563EB]/10 text-[#2563EB]">
            <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <p className="text-xs font-semibold text-[#101828] dark:text-[#F8FAFC] truncate">
            Scholastica ERP
          </p>
        </div>
        <p className="mt-1.5 text-[11px] leading-snug text-[#475467] dark:text-[#94A3B8]">
          Admissions, exams &amp; fees
        </p>
      </div>
      <div className="rounded-lg border border-[#E4E7EC] bg-white/95 p-3 shadow-sm dark:border-[#1F2937] dark:bg-[#111827]/95">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#059669]/10 text-[#059669]">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <p className="text-xs font-semibold text-[#101828] dark:text-[#F8FAFC] truncate">
            Workventory
          </p>
        </div>
        <p className="mt-1.5 text-[11px] leading-snug text-[#475467] dark:text-[#94A3B8]">
          Attendance, leave &amp; payroll
        </p>
      </div>
    </div>
  );
}

export function HeroSlider({
  slides,
  autoplayMs = 6000,
  initialAutoplay = true,
}: {
  slides: HeroSlide[];
  autoplayMs?: number;
  initialAutoplay?: boolean;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(initialAutoplay);
  const [isPausedByHover, setIsPausedByHover] = useState(false);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
    duration: reducedMotion ? 0 : 28,
  });

  const scrollTo = useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi]);
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || !isPlaying || isPausedByHover || reducedMotion || slides.length <= 1) return;
    const timer = window.setInterval(() => emblaApi.scrollNext(), autoplayMs);
    return () => window.clearInterval(timer);
  }, [emblaApi, isPlaying, isPausedByHover, reducedMotion, autoplayMs, slides.length, selectedIndex]);

  if (slides.length === 0) return null;
  const activeSlide = slides[selectedIndex] ?? slides[0];
  const progressActive = isPlaying && !isPausedByHover && !reducedMotion && slides.length > 1;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured AVERIQO software platforms"
      onMouseEnter={() => setIsPausedByHover(true)}
      onMouseLeave={() => setIsPausedByHover(false)}
      onFocusCapture={() => setIsPausedByHover(true)}
      onBlurCapture={() => setIsPausedByHover(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          scrollNext();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          scrollPrev();
        }
      }}
      className={cn(
        'relative overflow-hidden border-b border-[#E4E7EC] transition-colors duration-500 dark:border-[#1F2937]',
        SLIDE_BACKGROUNDS[activeSlide.themeVariant]
      )}
    >
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex">
          {slides.map((slide, idx) => {
            const isActive = idx === selectedIndex;
            const HeadingTag = idx === 0 ? 'h1' : 'h2';
            const lines = slide.heading.split(/(?<=\.)\s+/).filter(Boolean);
            return (
              <div
                key={slide.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${slides.length}: ${slide.heading}`}
                className="min-w-0 shrink-0 grow-0 basis-full"
              >
                <div className="container-editorial">
                  <div className="grid min-h-[540px] items-center gap-8 py-12 sm:py-14 md:min-h-[580px] lg:min-h-[650px] lg:grid-cols-12 lg:gap-12 lg:py-16">
                    <div className="lg:col-span-5 space-y-5 lg:space-y-6">
                      <p
                        className="text-xs font-semibold uppercase tracking-[0.09em]"
                        style={{ color: slide.accentColor === '#101828' ? undefined : slide.accentColor }}
                      >
                        {slide.eyebrow}
                      </p>
                      <motion.div
                        key={`${slide.id}-head`}
                        initial={idx === 0 || reducedMotion ? false : { opacity: 1, y: 10 }}
                        animate={isActive ? { opacity: 1, y: 0 } : { opacity: 1, y: 6 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <HeadingTag className="hero-title text-[#101828] dark:text-[#F8FAFC]">
                          {lines.length > 1 ? (
                            lines.map((line, i) => (
                              <span key={i} className="block">
                                {line}
                              </span>
                            ))
                          ) : (
                            slide.heading
                          )}
                        </HeadingTag>
                      </motion.div>
                      <p className="editorial-body max-w-[46ch] text-[#475467] dark:text-[#CBD5E1]">
                        {slide.description}
                      </p>
                      {slide.highlights && slide.highlights.length > 0 && (
                        <ul className="grid grid-cols-1 gap-x-4 gap-y-2 pt-1 sm:grid-cols-2">
                          {slide.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2 text-sm text-[#344054] dark:text-[#CBD5E1]"
                            >
                              <Check className="h-4 w-4 shrink-0" style={{ color: slide.accentColor }} aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <Link
                          href={slide.primaryCta.href}
                          className={cn(
                            'inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0',
                            CTA_STYLES[slide.themeVariant]
                          )}
                        >
                          <span>{slide.primaryCta.label}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                        {slide.secondaryCta && (
                          <Link
                            href={slide.secondaryCta.href}
                            className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-[#D0D5DD] bg-white px-6 py-2.5 text-sm font-semibold text-[#101828] transition-colors hover:bg-[#F7F9FC] whitespace-nowrap shrink-0 dark:border-[#334155] dark:bg-[#111827] dark:text-[#F8FAFC] dark:hover:bg-[#1E293B]"
                          >
                            {slide.secondaryCta.label}
                          </Link>
                        )}
                      </div>
                      {slide.productWebsiteUrl && (
                        <a
                          href={slide.productWebsiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475467] hover:text-[#101828] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
                        >
                          <span>Visit live product website</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>

                    <div className="lg:col-span-7">
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E4E7EC] bg-white shadow-[0_20px_50px_-24px_rgba(16,24,40,0.22)] dark:border-[#1F2937] dark:bg-[#111827]">
                        <Image
                          src={slide.desktopImage}
                          alt={slide.imageAlt}
                          fill
                          priority={idx === 0}
                          sizes="(max-width: 1024px) 100vw, 56vw"
                          referrerPolicy="no-referrer"
                          className={cn(
                            'object-cover transition-transform duration-[1400ms] ease-out',
                            isActive && !reducedMotion ? 'scale-[1.03]' : 'scale-100'
                          )}
                        />
                        {slide.showDashboardOverlay && <SlideDashboardOverlay />}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {slides.length > 1 && (
        <div className="border-t border-[#E4E7EC]/80 bg-white/75 dark:border-[#1F2937] dark:bg-[#0B1120]/80">
          <div className="container-editorial flex flex-wrap items-center justify-between gap-4 py-3">
            <div className="flex items-center gap-2 overflow-x-auto sm:gap-5" role="tablist" aria-label="Select hero slide">
              {slides.map((slide, idx) => {
                const active = idx === selectedIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => scrollTo(idx)}
                    className="group flex min-h-[38px] cursor-pointer flex-col justify-center gap-1.5 rounded px-1 text-left whitespace-nowrap shrink-0"
                  >
                    <span
                      className={cn(
                        'text-xs font-medium transition-colors',
                        active
                          ? 'text-[#101828] dark:text-[#F8FAFC]'
                          : 'text-[#667085] group-hover:text-[#101828] dark:text-[#94A3B8]'
                      )}
                    >
                      0{idx + 1}. {slide.productSlug === 'scholastica-erp'
                        ? 'Scholastica ERP'
                        : slide.productSlug === 'workventory'
                          ? 'Workventory'
                          : idx === 0
                            ? 'Overview'
                            : 'Automation'}
                    </span>
                    <span className="relative h-[2px] w-20 overflow-hidden rounded-full bg-[#E4E7EC] dark:bg-[#1F2937]">
                      {active && (
                        <span
                          key={`${selectedIndex}-${progressActive ? 'run' : 'pause'}`}
                          style={
                            {
                              backgroundColor: slide.accentColor,
                              '--hero-duration': `${autoplayMs}ms`,
                            } as React.CSSProperties
                          }
                          className={cn(
                            'block h-full w-full',
                            progressActive ? 'animate-hero-progress' : 'scale-x-100'
                          )}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Pause hero slideshow' : 'Play hero slideshow'}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E4E7EC] bg-white text-[#475467] hover:text-[#101828] dark:border-[#334155] dark:bg-[#111827] dark:text-[#CBD5E1]"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={scrollPrev}
                aria-label="Previous slide"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E4E7EC] bg-white text-[#475467] hover:text-[#101828] dark:border-[#334155] dark:bg-[#111827] dark:text-[#CBD5E1]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={scrollNext}
                aria-label="Next slide"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E4E7EC] bg-white text-[#475467] hover:text-[#101828] dark:border-[#334155] dark:bg-[#111827] dark:text-[#CBD5E1]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default HeroSlider;
