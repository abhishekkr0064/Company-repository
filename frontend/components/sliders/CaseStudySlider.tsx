'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import type { CaseStudy } from '@/types';

export function CaseStudySlider({ studies }: { studies: CaseStudy[] }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const approved = studies.filter((c) => c.approved !== false);
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', loop: approved.length > 2 });

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi]);

  if (approved.length === 0) return null;

  return (
    <div className="space-y-6">
      <div ref={emblaRef} className="overflow-hidden">
        <div className="-ml-6 flex">
          {approved.map((study) => (
            <div key={study.slug} className="min-w-0 shrink-0 grow-0 basis-full pl-6 md:basis-1/2">
              <article className="flex h-full flex-col rounded-xl border border-[#E4E7EC] bg-white p-7 dark:border-[#1F2937] dark:bg-[#111827]">
                <p className="text-xs text-[#667085]">{study.industry} · {study.organization}</p>
                <h3 className="mt-2 text-xl font-semibold text-[#101828] dark:text-[#F8FAFC]">{study.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#475467] dark:text-[#CBD5E1]">{study.summary}</p>
                <div className="mt-auto pt-5">
                  <Link href={`/case-studies/${study.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5846E8] hover:underline">
                    <span>Read Full Story</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
      {approved.length > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-xs text-[#667085] tabular-nums">{selectedIndex + 1} / {approved.length}</p>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => emblaApi?.scrollPrev()} aria-label="Previous case study" className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E4E7EC] bg-white"><ChevronLeft className="h-4 w-4" /></button>
            <button type="button" onClick={() => emblaApi?.scrollNext()} aria-label="Next case study" className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E4E7EC] bg-white"><ChevronRight className="h-4 w-4" /></button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CaseStudySlider;
