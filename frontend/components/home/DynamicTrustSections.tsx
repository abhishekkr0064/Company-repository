'use client';

import * as React from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TiltCard } from '@/components/ui/TiltCard';
import type { CaseStudy, CompanyStatistic, TestimonialItem } from '@/types';

function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [display, setDisplay] = React.useState(0);
  const ref = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let started = false;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        const duration = 900;
        const start = performance.now();
        const step = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(value * eased));
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

/**
 * Section 08: Verified Company Statistics
 * Automatically hides unavailable statistics when empty.
 */
export function VerifiedStatsSection({ stats }: { stats: CompanyStatistic[] }) {
  const verified = stats.filter((s) => s.verified);
  if (verified.length === 0) return null;

  return (
    <section aria-labelledby="stats-heading" className="border-y border-slate-200/80 py-16 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="stats-heading" className="sr-only">
          Verified Platform Metrics
        </h2>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {verified.map((stat, idx) => (
            <div key={stat.id || stat._id || `${stat.label}-${idx}`} className="space-y-1">
              <p className="font-heading text-3xl font-bold text-slate-950 dark:text-white sm:text-4xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-sm text-slate-600 dark:text-[#A1ABC3]">
                {stat.label}
                {stat.unit ? ` · ${stat.unit}` : ''}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Section 09: Approved Case Studies
 * Automatically hides until approved case studies are available.
 */
export function CaseStudiesSection({ items }: { items: CaseStudy[] }) {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="case-studies-heading" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-tech text-xs uppercase tracking-wider text-[#635BFF] dark:text-[#00D4FF]">
              Customer Deployments
            </p>
            <h2
              id="case-studies-heading"
              className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl"
            >
              Verified Case Studies
            </h2>
          </div>
          <Link
            href="/case-studies"
            className="text-sm font-medium text-[#635BFF] hover:underline dark:text-[#00D4FF]"
          >
            View All Case Studies
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((cs) => (
            <TiltCard key={cs.slug} className="p-6">
              <p className="text-xs text-slate-500 dark:text-[#A1ABC3]">
                {cs.industry} · {cs.organization}
              </p>
              <h3 className="mt-3 font-heading text-xl font-semibold text-slate-950 dark:text-white">
                <Link href={`/case-studies/${cs.slug}`} className="hover:underline">
                  {cs.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#A1ABC3]">
                {cs.summary}
              </p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Section 10: Accessible Genuine Testimonials Carousel
 * Automatically hides unless verified genuine testimonials exist.
 */
export function TestimonialsCarousel({ items }: { items: TestimonialItem[] }) {
  const verified = items.filter((t) => t.verified);
  const [index, setIndex] = React.useState(0);

  if (verified.length === 0) return null;

  const current = verified[index % verified.length];

  return (
    <section
      aria-labelledby="testimonials-heading"
      aria-roledescription="carousel"
      className="py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <h2
            id="testimonials-heading"
            className="font-heading text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl"
          >
            Verified Customer Voices
          </h2>
          {verified.length > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => setIndex((prev) => (prev - 1 + verified.length) % verified.length)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-white/12 dark:text-white dark:hover:bg-white/5 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => setIndex((prev) => (prev + 1) % verified.length)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-white/12 dark:text-white dark:hover:bg-white/5 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.blockquote
            key={current.id || current._id || `testimonial-${index}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mt-8 rounded-2xl border border-slate-200/80 bg-white p-8 dark:border-white/10 dark:bg-[#151A2E]"
          >
            <p className="text-lg leading-relaxed text-slate-900 dark:text-white">
              &ldquo;{current.quote}&rdquo;
            </p>
            <footer className="mt-6 text-sm text-slate-600 dark:text-[#A1ABC3]">
              <span className="font-semibold text-slate-950 dark:text-white">
                {current.authorName}
              </span>{' '}
              · {current.authorRole}, {current.organization} · {current.productName}
            </footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>
    </section>
  );
}
