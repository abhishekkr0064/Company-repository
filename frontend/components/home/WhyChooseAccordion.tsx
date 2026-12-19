'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { WhyChooseItem } from '@/types';

export function WhyChooseAccordion({ items }: { items: WhyChooseItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? '');
  if (items.length === 0) return null;

  const active = items.find((item) => item.id === activeId) ?? items[0];

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
      <div className="divide-y divide-[#E4E7EC] border-y border-[#E4E7EC] dark:divide-[#1F2937] dark:border-[#1F2937] lg:col-span-6">
        {items.map((item, idx) => {
          const isOpen = item.id === active.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setActiveId(item.id)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className="text-xs font-semibold tabular-nums"
                    style={{ color: isOpen ? item.accentColor : '#667085' }}
                  >
                    0{idx + 1}
                  </span>
                  <span
                    className={cn(
                      'text-base font-semibold transition-colors',
                      isOpen
                        ? 'text-[#101828] dark:text-[#F8FAFC]'
                        : 'text-[#475467] hover:text-[#101828] dark:text-[#CBD5E1] dark:hover:text-white'
                    )}
                  >
                    {item.title}
                  </span>
                </div>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 shrink-0 text-[#667085] transition-transform duration-200',
                    isOpen && 'rotate-180 text-[#5846E8] dark:text-[#8979FF]'
                  )}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="pb-4 pl-8 pr-6 text-sm leading-relaxed text-[#475467] dark:text-[#CBD5E1]">
                  {item.description}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="lg:col-span-6 lg:sticky lg:top-28">
        <div className="overflow-hidden rounded-2xl border border-[#E4E7EC] bg-[#F7F9FC] dark:border-[#1F2937] dark:bg-[#111827]">
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            <Image
              key={active.id}
              src={active.imageUrl}
              alt={active.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              referrerPolicy="no-referrer"
              className="object-cover transition-transform duration-500"
            />
          </div>
          <div className="border-t border-[#E4E7EC] bg-white p-6 dark:border-[#1F2937] dark:bg-[#111827]">
            <div className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: active.accentColor }}
                aria-hidden="true"
              />
              <p className="text-sm font-semibold text-[#101828] dark:text-[#F8FAFC]">
                {active.title}
              </p>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#475467] dark:text-[#CBD5E1]">
              {active.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WhyChooseAccordion;
