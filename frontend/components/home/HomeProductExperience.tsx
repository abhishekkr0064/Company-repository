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
    <div className="space-y-6">
      {/* Platform Selector */}
      <div className="flex flex-wrap items-center justify-center gap-2" role="tablist" aria-label="Select platform preview">
        {products.map((product) => {
          const isSelected = product.slug === activeProduct.slug;
          return (
            <button
              key={product.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedProductSlug(product.slug)}
              className={cn(
                'inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                isSelected
                  ? 'border-transparent bg-slate-950 text-white dark:bg-white dark:text-[#080B16]'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-white/12 dark:bg-[#101426] dark:text-[#A1ABC3] dark:hover:text-white'
              )}
            >
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-sm"
                style={{ backgroundColor: product.accentColor }}
              />
              <span>{product.name}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Dashboard Switcher */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeProduct.slug}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.22 }}
          className="relative"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl opacity-25 blur-2xl"
            style={{
              background: `radial-gradient(circle at 50% 50%, ${activeProduct.accentColor}, transparent 70%)`,
            }}
          />
          <ProductDashboardPreview product={activeProduct} interactive />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
