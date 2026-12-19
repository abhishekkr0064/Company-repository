'use client';

import * as React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ProductDashboardPreview } from '@/components/products/ProductDashboardPreview';
import { cn } from '@/lib/utils';
import type { ProductData } from '@/types';

export function HomeProductExperience({ products }: { products: ProductData[] }) {
  const [selectedProductSlug, setSelectedProductSlug] = React.useState(products[0]?.slug ?? '');
  const activeProduct = products.find((p) => p.slug === selectedProductSlug) ?? products[0];

  if (!activeProduct) return null;

  return (
    <div className="space-y-8">
      <div className="flex justify-center">
        <div
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#E7E8EE] bg-white p-1 dark:border-[#242730] dark:bg-[#111318]"
          role="tablist"
          aria-label="Select platform preview"
        >
          {products.map((product) => {
            const isSelected = product.slug === activeProduct.slug;
            return (
              <button
                key={product.id || product._id || product.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedProductSlug(product.slug)}
                className={cn(
                  'inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0',
                  isSelected
                    ? 'bg-[#101114] text-white dark:bg-[#F5F6F8] dark:text-[#08090D]'
                    : 'text-[#626875] hover:text-[#101114] dark:text-[#9CA3AF] dark:hover:text-[#F5F6F8]'
                )}
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: product.accentColor }}
                />
                <span>{product.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeProduct.slug}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            'mx-auto max-w-5xl rounded-3xl p-2 sm:p-5',
            activeProduct.themeKey === 'scholastica'
              ? 'product-stage-blue'
              : 'product-stage-emerald'
          )}
        >
          <ProductDashboardPreview product={activeProduct} interactive browserChrome />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
