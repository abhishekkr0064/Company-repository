'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowRight, ExternalLink } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import type { ProductData } from '@/types';

export function ProductSlider({ products }: { products: ProductData[] }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: 'start', loop: products.length > 2 });

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi]);

  if (products.length === 0) return null;

  return (
    <div className="space-y-5">
      <div ref={emblaRef} className="overflow-hidden">
        <div className="-ml-5 flex">
          {products.map((product) => (
            <div key={product.slug} className="min-w-0 shrink-0 grow-0 basis-full pl-5 md:basis-1/2">
              <article className="flex h-full flex-col justify-between rounded-xl border border-[#E4E7EC] bg-white p-6 dark:border-[#1F2937] dark:bg-[#111827]">
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.06em]" style={{ color: product.accentColor }}>
                    {product.category}
                  </p>
                  <h3 className="card-title text-[#101828] dark:text-[#F8FAFC]">{product.name}</h3>
                  <p className="text-sm leading-relaxed text-[#475467] dark:text-[#CBD5E1]">{product.shortDescription}</p>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#E4E7EC] pt-4 dark:border-[#1F2937]">
                  <Link href={`/products/${product.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101828] hover:text-[#5846E8] dark:text-[#F8FAFC]">
                    <span>Explore Product</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  {product.websiteUrl && (
                    <a href={product.websiteUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-medium text-[#667085] hover:text-[#101828]">
                      <span>Visit website</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
      {products.length > 2 && (
        <div className="flex items-center justify-between">
          <p className="text-xs text-[#667085] tabular-nums">Slide {selectedIndex + 1} / {products.length}</p>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => emblaApi?.scrollPrev()} aria-label="Previous product" className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E4E7EC] bg-white text-[#475467]"><ChevronLeft className="h-4 w-4" /></button>
            <button type="button" onClick={() => emblaApi?.scrollNext()} aria-label="Next product" className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E4E7EC] bg-white text-[#475467]"><ChevronRight className="h-4 w-4" /></button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductSlider;
