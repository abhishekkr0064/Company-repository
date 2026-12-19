'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpCircle,
  Cable,
  Check,
  DatabaseBackup,
  GraduationCap,
  LifeBuoy,
  Settings2,
  SlidersHorizontal,
  Workflow,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ServiceOffering } from '@/types';

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Settings2,
  SlidersHorizontal,
  DatabaseBackup,
  Cable,
  GraduationCap,
  LifeBuoy,
  Workflow,
  ArrowUpCircle,
};

export function ServicesShowcase({ services }: { services: ServiceOffering[] }) {
  const [activeSlug, setActiveSlug] = useState(services[0]?.slug ?? '');
  if (services.length === 0) return null;

  const active = services.find((s) => s.slug === activeSlug) ?? services[0];
  const ActiveIcon = ICONS[active.iconName] ?? Settings2;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
      <div
        className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
        role="tablist"
        aria-label="Implementation and lifecycle services"
      >
        {services.map((service) => {
          const Icon = ICONS[service.iconName] ?? Settings2;
          const isActive = service.slug === active.slug;
          return (
            <button
              key={service.slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveSlug(service.slug)}
              className={cn(
                'flex cursor-pointer items-center gap-3.5 rounded-xl border px-4 py-3.5 text-left transition-colors',
                isActive
                  ? 'border-[#5846E8] bg-white shadow-sm dark:border-[#8979FF] dark:bg-[#111827]'
                  : 'border-transparent bg-transparent hover:border-[#E4E7EC] hover:bg-white/70 dark:hover:border-[#1F2937] dark:hover:bg-[#111827]/60'
              )}
            >
              <span
                className={cn(
                  'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors',
                  isActive
                    ? 'bg-[#5846E8] text-white'
                    : 'bg-[#F0F2F7] text-[#475467] dark:bg-[#1E293B] dark:text-[#CBD5E1]'
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-[#101828] dark:text-[#F8FAFC]">
                  {service.indexLabel}. {service.name}
                </p>
              </div>
              <ArrowRight
                className={cn(
                  'h-4 w-4 shrink-0 transition-opacity',
                  isActive ? 'text-[#5846E8] opacity-100 dark:text-[#8979FF]' : 'opacity-0'
                )}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-7">
        <div
          role="tabpanel"
          className="overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white dark:border-[#1F2937] dark:bg-[#111827]"
        >
          <div className="relative aspect-[16/8] w-full overflow-hidden bg-[#F7F9FC] dark:bg-[#0B1120]">
            <Image
              src={active.imageUrl}
              alt={active.name}
              fill
              sizes="(max-width: 1024px) 100vw, 56vw"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>
          <div className="p-6 sm:p-8 space-y-5">
            <div className="flex items-start gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#5846E8]/10 text-[#5846E8] dark:bg-[#8979FF]/15 dark:text-[#8979FF]">
                <ActiveIcon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#5846E8] dark:text-[#8979FF]">
                  Service {active.indexLabel}
                </p>
                <h3 className="text-2xl font-semibold tracking-tight text-[#101828] dark:text-[#F8FAFC]">
                  {active.name}
                </h3>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#475467] dark:text-[#CBD5E1] sm:text-base">
              {active.detailedDescription}
            </p>

            <div className="grid grid-cols-1 gap-6 border-t border-[#E4E7EC] pt-5 dark:border-[#1F2937] sm:grid-cols-2">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#667085] dark:text-[#94A3B8]">
                  Key Benefits
                </p>
                <ul className="space-y-2">
                  {active.keyBenefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2 text-sm text-[#344054] dark:text-[#CBD5E1]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#667085] dark:text-[#94A3B8]">
                  Core Deliverables
                </p>
                <ul className="space-y-2">
                  {active.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-[#344054] dark:text-[#CBD5E1]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5846E8] dark:bg-[#8979FF]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={`/services/${active.slug}`}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#5846E8] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#4736D6]"
              >
                <span>View Service Details</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={active.ctaHref}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#D0D5DD] px-5 py-2 text-sm font-semibold text-[#101828] transition-colors hover:bg-[#F7F9FC] dark:border-[#334155] dark:text-[#F8FAFC] dark:hover:bg-[#1E293B]"
              >
                {active.ctaLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ServicesShowcase;
