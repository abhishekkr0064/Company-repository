import React from 'react';
import Link from 'next/link';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface BuilderSection {
  id: string;
  type: string;
  visible?: boolean;
  data?: Record<string, unknown>;
}

export function PageSectionRenderer({ sections }: { sections: BuilderSection[] }) {
  return (
    <div className="divide-y divide-slate-200/70 dark:divide-white/10">
      {sections
        .filter((s) => s.visible !== false)
        .map((section) => {
          const d = (section.data || {}) as Record<string, unknown>;
          switch (section.type) {
            case 'Hero':
              return (
                <section key={section.id} className="py-20 sm:py-24">
                  <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
                    {typeof d.eyebrow === 'string' && d.eyebrow && (
                      <p className="font-tech text-xs uppercase tracking-[0.18em] text-[#635BFF] dark:text-[#00D4FF]">
                        {d.eyebrow}
                      </p>
                    )}
                    <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
                      {String(d.heading || 'AVERIQO Platform Page')}
                    </h1>
                    {typeof d.subheading === 'string' && d.subheading && (
                      <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-[#A1ABC3] sm:text-lg">
                        {d.subheading}
                      </p>
                    )}
                    {typeof d.ctaLabel === 'string' && d.ctaLabel && (
                      <div className="mt-8">
                        <Button asChild size="lg">
                          <Link href={String(d.ctaHref || '/book-demo')}>
                            <span>{d.ctaLabel}</span>
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </Button>
                      </div>
                    )}
                  </div>
                </section>
              );

            case 'FeaturesGrid':
            case 'ProductCards': {
              const items = Array.isArray(d.items) ? (d.items as Array<{ title: string; description: string }>) : [];
              return (
                <section key={section.id} className="py-16 sm:py-20">
                  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {typeof d.heading === 'string' && (
                      <h2 className="font-heading text-2xl font-bold text-slate-950 dark:text-white sm:text-3xl">
                        {d.heading}
                      </h2>
                    )}
                    <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                      {items.map((item, i) => (
                        <div
                          key={i}
                          className="rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-white/10 dark:bg-[#151A2E]"
                        >
                          <CheckCircle2 className="h-5 w-5 text-[#635BFF] dark:text-[#00D4FF]" />
                          <h3 className="mt-4 font-heading text-lg font-semibold text-slate-950 dark:text-white">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm text-slate-600 dark:text-[#A1ABC3]">{item.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              );
            }

            case 'StatsBar': {
              const stats = Array.isArray(d.stats) ? (d.stats as Array<{ label: string; value: string }>) : [];
              return (
                <section key={section.id} className="py-14 bg-white/60 dark:bg-[#101426]/40">
                  <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
                    {stats.map((st, idx) => (
                      <div key={idx} className="text-center">
                        <div className="font-heading text-3xl font-bold text-slate-950 dark:text-white">
                          {st.value}
                        </div>
                        <div className="mt-1 text-xs uppercase tracking-wider text-slate-500 dark:text-[#A1ABC3]">
                          {st.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            }

            case 'CTABanner':
            case 'CustomBanner':
              return (
                <section key={section.id} className="py-16">
                  <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    <div className="rounded-2xl border border-[#635BFF]/30 bg-gradient-to-r from-[#635BFF]/10 via-transparent to-[#00D4FF]/10 p-8 sm:p-10 text-center">
                      <h2 className="font-heading text-2xl font-bold text-slate-950 dark:text-white sm:text-3xl">
                        {String(d.heading || 'Ready to explore AVERIQO platforms?')}
                      </h2>
                      {typeof d.body === 'string' && (
                        <p className="mt-3 text-sm text-slate-600 dark:text-[#A1ABC3]">{d.body}</p>
                      )}
                      <div className="mt-6">
                        <Button asChild>
                          <Link href={String(d.ctaHref || '/book-demo')}>
                            {String(d.ctaLabel || 'Book a Demo')}
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </section>
              );

            case 'Divider':
              return <div key={section.id} className="mx-auto max-w-7xl border-t border-slate-200 dark:border-white/10" />;

            default:
              return (
                <section key={section.id} className="py-14">
                  <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    {typeof d.heading === 'string' && d.heading && (
                      <h2 className="font-heading text-2xl font-bold text-slate-950 dark:text-white">
                        {d.heading}
                      </h2>
                    )}
                    <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-600 dark:text-[#A1ABC3] sm:text-base">
                      {String(d.body || d.subheading || '')}
                    </p>
                  </div>
                </section>
              );
          }
        })}
    </div>
  );
}
