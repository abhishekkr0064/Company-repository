'use client';

import React, { useMemo, useState } from 'react';
import { CheckCircle2, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ExtendedTestimonial } from '@/types';

const PRODUCT_FILTERS = ['All', 'Scholastica ERP', 'Workventory'];
const RATING_FILTERS = [0, 5, 4, 3];

export function CustomerReviewsExplorer({ reviews }: { reviews: ExtendedTestimonial[] }) {
  const [productFilter, setProductFilter] = useState('All');
  const [minRating, setMinRating] = useState(0);

  const filtered = useMemo(() => {
    return reviews.filter((r) => {
      if (!r.verified) return false;
      if (productFilter !== 'All' && r.productName !== productFilter) return false;
      if (minRating > 0 && (r.rating ?? 0) < minRating) return false;
      return true;
    });
  }, [reviews, productFilter, minRating]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E7EC] pb-5 dark:border-[#1F2937]">
        <div className="flex flex-wrap items-center gap-2">
          {PRODUCT_FILTERS.map((product) => (
            <button
              key={product}
              type="button"
              onClick={() => setProductFilter(product)}
              className={cn(
                'cursor-pointer rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors',
                productFilter === product
                  ? 'border-[#5846E8] bg-[#5846E8] text-white'
                  : 'border-[#E4E7EC] bg-white text-[#475467] dark:border-[#334155] dark:bg-[#111827] dark:text-[#CBD5E1]'
              )}
            >
              {product}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-[#667085] dark:text-[#94A3B8]">Min rating:</span>
          {RATING_FILTERS.map((rating) => (
            <button
              key={rating}
              type="button"
              onClick={() => setMinRating(rating)}
              className={cn(
                'cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-semibold tabular-nums',
                minRating === rating
                  ? 'border-[#101828] bg-[#101828] text-white dark:border-[#F8FAFC] dark:bg-[#F8FAFC] dark:text-[#101828]'
                  : 'border-[#E4E7EC] bg-white text-[#475467] dark:border-[#334155] dark:bg-[#111827] dark:text-[#CBD5E1]'
              )}
            >
              {rating === 0 ? 'Any' : `${rating}★+`}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[#E4E7EC] bg-[#F7F9FC] p-8 text-center dark:border-[#1F2937] dark:bg-[#111827]">
          <p className="text-sm font-semibold text-[#101828] dark:text-[#F8FAFC]">
            No verified customer reviews match this selection yet.
          </p>
          <p className="mt-2 text-xs text-[#475467] dark:text-[#94A3B8]">
            We strictly publish verified reviews moderated before going live.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => (
            <article
              key={item.id || item._id || `rev-${idx}`}
              className="flex h-full flex-col rounded-xl border border-[#E4E7EC] bg-white p-6 dark:border-[#1F2937] dark:bg-[#111827]"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className={`h-4 w-4 ${
                        starIdx < (item.rating ?? 5)
                          ? 'fill-[#F59E0B] text-[#F59E0B]'
                          : 'text-[#CBD5E1]'
                      }`}
                    />
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#059669]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Verified</span>
                </span>
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-[#344054] dark:text-[#CBD5E1]">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <div className="mt-5 border-t border-[#E4E7EC] pt-4 dark:border-[#1F2937]">
                <p className="text-sm font-semibold text-[#101828] dark:text-[#F8FAFC]">
                  {item.authorName}
                </p>
                <p className="text-xs text-[#667085] dark:text-[#94A3B8]">
                  {item.authorRole}, {item.organization} · {item.productName}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default CustomerReviewsExplorer;
