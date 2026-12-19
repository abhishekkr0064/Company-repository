'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ImplementationStage } from '@/types';

export function ImplementationTimeline({ stages }: { stages: ImplementationStage[] }) {
  const [expandedStep, setExpandedStep] = useState(stages[0]?.step ?? '');
  if (stages.length === 0) return null;

  return (
    <>
      {/* Desktop Horizontal 6-Step Process */}
      <div className="hidden lg:grid lg:grid-cols-6 gap-5 relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-6 right-6 top-5 h-px bg-[#E4E7EC] dark:bg-[#1F2937]"
        />
        {stages.map((stage, idx) => (
          <div key={stage.step} className="relative flex flex-col">
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  'relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border text-xs font-bold tabular-nums',
                  idx === 0
                    ? 'border-[#5846E8] bg-[#5846E8] text-white'
                    : 'border-[#D0D5DD] bg-white text-[#101828] dark:border-[#334155] dark:bg-[#111827] dark:text-[#F8FAFC]'
                )}
              >
                {stage.step}
              </span>
            </div>
            <div className="mt-5 flex flex-1 flex-col rounded-xl border border-[#E4E7EC] bg-white p-4 dark:border-[#1F2937] dark:bg-[#111827]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#5846E8] dark:text-[#8979FF]">
                {stage.timeframeLabel}
              </p>
              <h3 className="mt-1.5 text-sm font-semibold leading-snug text-[#101828] dark:text-[#F8FAFC]">
                {stage.title}
              </h3>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-[#475467] dark:text-[#94A3B8]">
                {stage.summary}
              </p>
              <p className="mt-3 border-t border-[#E4E7EC] pt-3 text-[11px] font-medium text-[#344054] dark:border-[#1F2937] dark:text-[#CBD5E1]">
                {stage.deliverable}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile & Tablet Vertical Expandable Timeline */}
      <div className="space-y-3 lg:hidden">
        {stages.map((stage) => {
          const isOpen = expandedStep === stage.step;
          return (
            <div
              key={stage.step}
              className="rounded-xl border border-[#E4E7EC] bg-white dark:border-[#1F2937] dark:bg-[#111827]"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setExpandedStep(isOpen ? '' : stage.step)}
                className="flex w-full cursor-pointer items-center justify-between gap-3 p-4 text-left"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#5846E8]/10 text-xs font-bold text-[#5846E8] dark:bg-[#8979FF]/20 dark:text-[#8979FF]">
                    {stage.step}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#101828] dark:text-[#F8FAFC]">
                      {stage.title}
                    </p>
                    <p className="text-xs text-[#667085] dark:text-[#94A3B8]">
                      {stage.timeframeLabel}
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 shrink-0 text-[#667085] transition-transform',
                    isOpen && 'rotate-180'
                  )}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="border-t border-[#E4E7EC] px-4 pb-4 pt-3 dark:border-[#1F2937]">
                  <p className="text-sm leading-relaxed text-[#475467] dark:text-[#CBD5E1]">
                    {stage.summary}
                  </p>
                  <p className="mt-2.5 text-xs font-semibold text-[#101828] dark:text-[#F8FAFC]">
                    Deliverable: <span className="font-normal text-[#475467] dark:text-[#94A3B8]">{stage.deliverable}</span>
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}

export default ImplementationTimeline;
