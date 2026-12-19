'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import type { IndustryProfile } from '@/types';

export function IndustrySlider({ industries }: { industries: IndustryProfile[] }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', loop: industries.length > 3 });

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi]);

  if (industries.length === 0) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-end gap-2">
        <button type="button" onClick={() => emblaApi?.scrollPrev()} aria-label="Previous industry" className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#E4E7EC] bg-white text-[#475467] dark:border-[#334155] dark:bg-[#111827]"><ChevronLeft className="h-4 w-4" /></button>
        <button type="button" onClick={() => emblaApi?.scrollNext()} aria-label="Next industry" className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#E4E7EC] bg-white text-[#475467] dark:border-[#334155] dark:bg-[#111827]"><ChevronRight className="h-4 w-4" /></button>
      </div>

      <div ref={emblaRef} className="overflow-hidden">
        <div className="-ml-6 flex">
          {industries.map((item) => (
            <div key={item.slug} className="min-w-0 shrink-0 grow-0 basis-full pl-6 sm:basis-1/2 lg:basis-1/3">
              <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#E4E7EC] bg-white dark:border-[#1F2937] dark:bg-[#111827]">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F7F9FC] dark:bg-[#151E31]">
                  <Image src={item.imageUrl} alt={`${item.name} software operations`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" referrerPolicy="no-referrer" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-medium text-[#5846E8] dark:text-[#8979FF]">{item.applicableProductName}</p>
                  <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-[#101828] dark:text-[#F8FAFC]">{item.name}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475467] dark:text-[#CBD5E1]">{item.summary}</p>
                  <p className="mt-4 border-t border-[#E4E7EC] pt-4 text-xs leading-relaxed text-[#667085] dark:border-[#1F2937] dark:text-[#94A3B8]">
                    {item.recommendedFeatures.slice(0, 3).join(' · ')}
                  </p>
                  <div className="mt-auto pt-5">
                    <Link href={`/industries/${item.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101828] hover:text-[#5846E8] dark:text-[#F8FAFC]">
                      <span>Explore Solution</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center gap-1.5">
        {industries.map((ind, idx) => (
          <button key={ind.slug} type="button" onClick={() => emblaApi?.scrollTo(idx)} aria-label={`View ${ind.name}`} className={`h-1.5 cursor-pointer rounded-full transition-all ${idx === selectedIndex ? 'w-7 bg-[#5846E8]' : 'w-1.5 bg-[#D0D5DD] dark:bg-[#334155]'}`} />
        ))}
      </div>
    </div>
  );
}

export default IndustrySlider;
