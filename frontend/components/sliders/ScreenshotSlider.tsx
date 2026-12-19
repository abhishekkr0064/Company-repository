'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import { cn } from '@/lib/utils';

export interface ScreenshotItem {
  id: string;
  title: string;
  caption?: string;
  imageUrl?: string;
  node?: React.ReactNode;
}

export function ScreenshotSlider({
  items,
  accentColor = '#5846E8',
  label = 'Product screenshots',
}: {
  items: ScreenshotItem[];
  accentColor?: string;
  label?: string;
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [fullscreenItem, setFullscreenItem] = useState<ScreenshotItem | null>(null);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: items.length > 1, align: 'start' });

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!fullscreenItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreenItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fullscreenItem]);

  if (items.length === 0) return null;

  return (
    <div className="space-y-4">
      <div ref={emblaRef} className="overflow-hidden rounded-xl border border-[#E4E7EC] bg-white dark:border-[#1F2937] dark:bg-[#111827]">
        <div className="flex">
          {items.map((item) => (
            <div key={item.id} className="min-w-0 shrink-0 grow-0 basis-full">
              {item.imageUrl ? (
                <div className="relative aspect-[16/10] w-full bg-[#F7F9FC] dark:bg-[#0B1120]">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setFullscreenItem(item)}
                    aria-label={`Preview ${item.title} fullscreen`}
                    className="absolute right-3 top-3 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E4E7EC] bg-white/95 text-[#101828] shadow-sm"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                item.node
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-[#101828] dark:text-[#F8FAFC]">
            {items[selectedIndex]?.title}
          </p>
          {items[selectedIndex]?.caption && (
            <p className="text-xs text-[#667085] dark:text-[#94A3B8]">
              {items[selectedIndex]?.caption}
            </p>
          )}
        </div>
        {items.length > 1 && (
          <div className="flex items-center gap-2 shrink-0" aria-label={label}>
            <div className="mr-1 flex items-center gap-1.5">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => emblaApi?.scrollTo(idx)}
                  aria-label={`Go to ${item.title}`}
                  className={cn(
                    'h-2 cursor-pointer rounded-full transition-all',
                    idx === selectedIndex ? 'w-6' : 'w-2 bg-[#D0D5DD] dark:bg-[#334155]'
                  )}
                  style={idx === selectedIndex ? { backgroundColor: accentColor } : undefined}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              aria-label="Previous screenshot"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E4E7EC] bg-white text-[#475467] dark:border-[#334155] dark:bg-[#111827]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              aria-label="Next screenshot"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E4E7EC] bg-white text-[#475467] dark:border-[#334155] dark:bg-[#111827]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {fullscreenItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#101828]/85 p-4"
          onClick={() => setFullscreenItem(null)}
        >
          <div
            className="w-full max-w-5xl rounded-xl border border-[#334155] bg-[#0B1120] p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-2 flex items-center justify-between px-2">
              <p className="text-sm font-medium text-white">{fullscreenItem.title}</p>
              <button
                type="button"
                onClick={() => setFullscreenItem(null)}
                aria-label="Close fullscreen preview"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#334155] text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {fullscreenItem.imageUrl ? (
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg">
                <Image
                  src={fullscreenItem.imageUrl}
                  alt={fullscreenItem.title}
                  fill
                  sizes="95vw"
                  referrerPolicy="no-referrer"
                  className="object-contain"
                />
              </div>
            ) : (
              fullscreenItem.node
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default ScreenshotSlider;
