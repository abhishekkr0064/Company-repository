'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Star, CheckCircle2, X } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import type { ExtendedTestimonial } from '@/types';

export function TestimonialSlider({ testimonials }: { testimonials: ExtendedTestimonial[] }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeReview, setActiveReview] = useState<ExtendedTestimonial | null>(null);
  const verified = testimonials.filter((t) => t.verified);
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', loop: verified.length > 3 });

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi]);

  if (verified.length === 0) return null;

  return (
    <div className="space-y-6">
      <div ref={emblaRef} className="overflow-hidden">
        <div className="-ml-6 flex">
          {verified.map((item, idx) => (
            <div key={item.id || item._id || `rev-${idx}`} className="min-w-0 shrink-0 grow-0 basis-full pl-6 sm:basis-1/2 lg:basis-1/3">
              <article className="flex h-full flex-col rounded-xl border border-[#E4E7EC] bg-white p-6 dark:border-[#1F2937] dark:bg-[#111827]">
                <div className="flex items-center justify-between gap-3">
                  {typeof item.rating === 'number' && item.rating > 0 ? (
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star key={starIdx} className={`h-4 w-4 ${starIdx < (item.rating ?? 0) ? 'fill-[#F59E0B] text-[#F59E0B]' : 'text-[#D0D5DD]'}`} />
                      ))}
                    </div>
                  ) : (
                    <span className="text-xs font-medium text-[#5846E8]">{item.productName}</span>
                  )}
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#059669]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Verified</span>
                  </span>
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-[#344054] dark:text-[#CBD5E1]">&ldquo;{item.quote}&rdquo;</blockquote>
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E4E7EC] pt-4 dark:border-[#1F2937]">
                  <div className="flex min-w-0 items-center gap-3">
                    {item.avatarUrl && <Image src={item.avatarUrl} alt={item.authorName} width={36} height={36} referrerPolicy="no-referrer" className="h-9 w-9 shrink-0 rounded-full object-cover" />}
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#101828] dark:text-[#F8FAFC]">{item.authorName}</p>
                      <p className="truncate text-xs text-[#667085] dark:text-[#94A3B8]">{item.authorRole}, {item.organization}</p>
                    </div>
                  </div>
                  <button type="button" onClick={() => setActiveReview(item)} className="shrink-0 cursor-pointer text-xs font-semibold text-[#5846E8] hover:underline">Read more</button>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      {verified.length > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-xs text-[#667085] tabular-nums">{selectedIndex + 1} / {verified.length}</p>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => emblaApi?.scrollPrev()} aria-label="Previous review" className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E4E7EC] bg-white text-[#475467]"><ChevronLeft className="h-4 w-4" /></button>
            <button type="button" onClick={() => emblaApi?.scrollNext()} aria-label="Next review" className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E4E7EC] bg-white text-[#475467]"><ChevronRight className="h-4 w-4" /></button>
          </div>
        </div>
      )}

      {activeReview && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-[120] flex items-center justify-center bg-[#101828]/60 p-4" onClick={() => setActiveReview(null)}>
          <div className="w-full max-w-xl rounded-xl border border-[#E4E7EC] bg-white p-6 shadow-xl dark:border-[#1F2937] dark:bg-[#111827]" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-[#5846E8]">{activeReview.productName}</p>
              <button type="button" onClick={() => setActiveReview(null)} aria-label="Close review" className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#667085]"><X className="h-4 w-4" /></button>
            </div>
            <blockquote className="mt-4 text-base leading-relaxed text-[#101828] dark:text-[#F8FAFC]">&ldquo;{activeReview.quote}&rdquo;</blockquote>
            <div className="mt-6 border-t border-[#E4E7EC] pt-4 dark:border-[#1F2937]">
              <p className="text-sm font-semibold text-[#101828] dark:text-[#F8FAFC]">{activeReview.authorName}</p>
              <p className="text-xs text-[#667085]">{activeReview.authorRole}, {activeReview.organization}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TestimonialSlider;
