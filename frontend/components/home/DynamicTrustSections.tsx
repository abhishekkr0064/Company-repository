'use client';

import * as React from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { CaseStudy, CompanyStatistic, TestimonialItem } from '@/types';

function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [display, setDisplay] = React.useState(value);
  const ref = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let started = false;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        const duration = 850;
        const start = performance.now();
        setDisplay(0);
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
      {display.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}

export function VerifiedStatsSection({ stats }: { stats: CompanyStatistic[] }) {
  const verified = stats.filter((s) => s.verified);
  if (verified.length === 0) return null;

  return (
    <section
      aria-labelledby="stats-heading"
      className="border-y border-[#E7E8EE] py-16 dark:border-[#242730]"
    >
      <div className="container-editorial">
        <h2 id="stats-heading" className="sr-only">
          Verified Platform Metrics
        </h2>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {verified.map((stat, idx) => (
            <div key={stat.id || stat._id || `${stat.label}-${idx}`} className="space-y-1.5">
              <p className="text-3xl font-semibold tracking-tight text-[#101114] dark:text-[#F5F6F8] sm:text-4xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-sm text-[#626875] dark:text-[#9CA3AF]">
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

export function CaseStudiesSection({ items }: { items: CaseStudy[] }) {
  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="case-studies-heading"
      className="section-rhythm border-t border-[#E7E8EE] dark:border-[#242730]"
    >
      <div className="container-editorial">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#5846E8] dark:text-[#8979FF]">
              Customer Stories
            </p>
            <h2
              id="case-studies-heading"
              className="section-title mt-3 text-[#101114] dark:text-[#F5F6F8]"
            >
              Verified deployments.
            </h2>
          </div>
          <Link
            href="/case-studies"
            className="text-sm font-medium text-[#5846E8] hover:underline dark:text-[#8979FF]"
          >
            View all case studies
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-[#E7E8EE] pt-8 dark:border-[#242730] md:grid-cols-2 lg:grid-cols-3">
          {items.map((cs) => (
            <article key={cs.slug} className="space-y-2.5">
              <p className="text-xs text-[#8A909E] dark:text-[#6B7280]">
                {cs.industry} · {cs.organization}
              </p>
              <h3 className="card-title text-[#101114] dark:text-[#F5F6F8]">
                <Link href={`/case-studies/${cs.slug}`} className="hover:underline">
                  {cs.title}
                </Link>
              </h3>
              <p className="text-sm leading-relaxed text-[#626875] dark:text-[#9CA3AF]">
                {cs.summary}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsCarousel({ items }: { items: TestimonialItem[] }) {
  const verified = items.filter((t) => t.verified);
  const [index, setIndex] = React.useState(0);

  if (verified.length === 0) return null;

  const current = verified[index % verified.length];

  return (
    <section
      aria-labelledby="testimonials-heading"
      aria-roledescription="carousel"
      className="section-rhythm border-t border-[#E7E8EE] dark:border-[#242730]"
    >
      <div className="container-editorial">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center justify-between gap-4">
            <h2
              id="testimonials-heading"
              className="text-xl font-semibold tracking-tight text-[#101114] dark:text-[#F5F6F8] sm:text-2xl"
            >
              Verified Customer Voices
            </h2>
            {verified.length > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() =>
                    setIndex((prev) => (prev - 1 + verified.length) % verified.length)
                  }
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#E7E8EE] text-[#101114] transition-colors hover:bg-[#F2F3F7] dark:border-[#242730] dark:text-[#F5F6F8] dark:hover:bg-[#161922]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() => setIndex((prev) => (prev + 1) % verified.length)}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#E7E8EE] text-[#101114] transition-colors hover:bg-[#F2F3F7] dark:border-[#242730] dark:text-[#F5F6F8] dark:hover:bg-[#161922]"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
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
              transition={{ duration: 0.22 }}
              className="mt-8 border-t border-[#E7E8EE] pt-8 dark:border-[#242730]"
            >
              <p className="text-xl leading-relaxed tracking-tight text-[#101114] dark:text-[#F5F6F8] sm:text-2xl">
                &ldquo;{current.quote}&rdquo;
              </p>
              <footer className="mt-6 text-sm text-[#626875] dark:text-[#9CA3AF]">
                <span className="font-semibold text-[#101114] dark:text-[#F5F6F8]">
                  {current.authorName}
                </span>{' '}
                · {current.authorRole}, {current.organization} · {current.productName}
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
