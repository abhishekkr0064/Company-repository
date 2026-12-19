'use client';

import React, { useState } from 'react';
import { CheckCircle2, Lock, ShieldCheck, Smartphone } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ProductData, ProductModulePreview, ProductThemeKey } from '@/types';

export type PreviewModule = ProductModulePreview;

type BaseProps = {
  interactive?: boolean;
  browserChrome?: boolean;
  showMobileOverlay?: boolean;
  className?: string;
};

type PreviewProps = BaseProps &
  (
    | {
        product: ProductData;
        productName?: never;
        themeKey?: never;
        modules?: never;
      }
    | {
        product?: never;
        productName: string;
        themeKey: ProductThemeKey;
        modules: PreviewModule[];
      }
  );

export function ProductDashboardPreview(props: PreviewProps) {
  const productName = props.product ? props.product.name : props.productName;
  const themeKey = props.product ? props.product.themeKey : props.themeKey;
  const modules = props.product ? props.product.interactiveModules : props.modules;
  const interactive = props.interactive !== false;
  const browserChrome = props.browserChrome !== false;
  const showMobileOverlay = props.showMobileOverlay === true;

  const [activeId, setActiveId] = useState(modules[0]?.id || '');
  const current =
    (interactive ? modules.find((m) => m.id === activeId) : modules[0]) || modules[0];
  if (!current) return null;

  const isScholastica = themeKey === 'scholastica';
  const isWorkventory = themeKey === 'workventory';

  const accentHex = isScholastica
    ? '#407BFF'
    : isWorkventory
      ? '#10B981'
      : '#5846E8';

  const accentText = isScholastica
    ? 'text-[#407BFF] dark:text-[#60A5FA]'
    : isWorkventory
      ? 'text-[#059669] dark:text-[#34D399]'
      : 'text-[#5846E8] dark:text-[#8979FF]';

  const hostLabel = isScholastica
    ? 'app.scholastica.averiqo.com'
    : isWorkventory
      ? 'app.workventory.averiqo.com'
      : 'console.averiqo.com';

  return (
    <div className={cn('relative', props.className)}>
      <div className="overflow-hidden rounded-2xl border border-[#E7E8EE] bg-white shadow-[0_24px_60px_-28px_rgba(16,17,20,0.18)] dark:border-[#242730] dark:bg-[#111318] dark:shadow-[0_24px_64px_-24px_rgba(0,0,0,0.65)]">
        {browserChrome && (
          <div className="flex items-center justify-between gap-4 border-b border-[#E7E8EE] bg-[#FAFAFC] px-4 py-2.5 dark:border-[#242730] dark:bg-[#0D0F14]">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#D5D7E1] dark:bg-[#2E3240]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#D5D7E1] dark:bg-[#2E3240]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#D5D7E1] dark:bg-[#2E3240]" />
            </div>

            <div className="flex min-w-0 flex-1 max-w-xs items-center justify-center gap-1.5 rounded-md border border-[#E7E8EE] bg-white px-2.5 py-1 text-[11px] font-mono text-[#626875] dark:border-[#242730] dark:bg-[#161922] dark:text-[#9CA3AF]">
              <Lock className="h-2.5 w-2.5 shrink-0 opacity-70" aria-hidden="true" />
              <span className="truncate">{hostLabel}</span>
            </div>

            <div className="hidden w-12 sm:block" aria-hidden="true" />
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7E8EE] px-5 py-3.5 dark:border-[#242730]">
          <div className="flex items-center gap-2.5">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: accentHex }}
              aria-hidden="true"
            />
            <span className="text-sm font-semibold tracking-tight text-[#101114] dark:text-[#F5F6F8]">
              {productName}
            </span>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F2F3F7] p-0.5 dark:bg-[#1A1D26]"
            role="tablist"
            aria-label={`${productName} modules`}
          >
            {modules.map((mod) => {
              const active = mod.id === current.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => interactive && setActiveId(mod.id)}
                  className={cn(
                    'rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                    active
                      ? 'bg-white text-[#101114] shadow-[0_1px_2px_rgba(16,17,20,0.08)] dark:bg-[#2A2F3D] dark:text-[#F5F6F8]'
                      : 'text-[#626875] hover:text-[#101114] dark:text-[#9CA3AF] dark:hover:text-[#F5F6F8]'
                  )}
                >
                  {mod.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className={cn('p-5 sm:p-6 space-y-5', showMobileOverlay && 'xl:pr-44')}>
          <div className="space-y-1">
            <h3 className="text-base font-semibold tracking-tight text-[#101114] dark:text-[#F5F6F8]">
              {current.title}
            </h3>
            <p className="max-w-2xl text-xs leading-relaxed text-[#626875] dark:text-[#9CA3AF] sm:text-sm">
              {current.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 border-y border-[#E7E8EE] py-4 dark:border-[#242730] sm:grid-cols-3">
            {current.metrics.map((metric) => (
              <div key={metric.label} className="space-y-0.5">
                <p className="text-[11px] font-medium text-[#626875] dark:text-[#9CA3AF]">
                  {metric.label}
                </p>
                <p className={cn('text-xl font-semibold tracking-tight tabular-nums', accentText)}>
                  {metric.value}
                </p>
                <p className="text-[11px] text-[#8A909E] dark:text-[#6B7280]">{metric.detail}</p>
              </div>
            ))}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#E7E8EE] text-[11px] text-[#8A909E] dark:border-[#242730] dark:text-[#6B7280]">
                  <th className="py-2 pr-4 font-medium">Workflow</th>
                  <th className="py-2 pr-4 font-medium">Scope</th>
                  <th className="py-2 pr-4 font-medium">State</th>
                  <th className="py-2 text-right font-medium">Output</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F1F5] dark:divide-[#1D202A]">
                {current.rows.map((row) => (
                  <tr
                    key={row.primary}
                    className="transition-colors hover:bg-[#FAFAFC] dark:hover:bg-[#161922]"
                  >
                    <td className="py-2.5 pr-4 font-medium text-[#101114] dark:text-[#F5F6F8]">
                      {row.primary}
                    </td>
                    <td className="py-2.5 pr-4 text-[#626875] dark:text-[#9CA3AF]">
                      {row.secondary}
                    </td>
                    <td className="py-2.5 pr-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#101114] dark:text-[#E5E7EB]">
                        <CheckCircle2
                          className={cn('h-3.5 w-3.5 shrink-0', accentText)}
                          aria-hidden="true"
                        />
                        {row.status}
                      </span>
                    </td>
                    <td className="py-2.5 text-right font-mono text-[11px] tabular-nums text-[#626875] dark:text-[#9CA3AF]">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center gap-2 pt-1 text-[11px] text-[#8A909E] dark:text-[#6B7280]">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Role-based access controls and full audit history active across modules.</span>
          </div>
        </div>
      </div>

      {showMobileOverlay && (
        <div className="mt-4 sm:mt-0 sm:hidden xl:block xl:mt-0 xl:absolute xl:-bottom-6 xl:-right-4 xl:w-[196px]">
          <div className="overflow-hidden rounded-[26px] border-[5px] border-[#181A20] bg-white shadow-[0_24px_48px_-16px_rgba(16,17,20,0.3)] dark:border-[#2C303D] dark:bg-[#111318]">
            <div className="flex items-center justify-center bg-[#FAFAFC] py-1.5 dark:bg-[#0D0F14]">
              <span className="h-1 w-10 rounded-full bg-[#D5D7E1] dark:bg-[#2E3240]" />
            </div>

            <div className="space-y-3 p-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Smartphone className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                  <span className="text-[11px] font-semibold text-[#101114] dark:text-[#F5F6F8]">
                    Field App
                  </span>
                </div>
                <span className="text-[10px] font-mono text-[#059669] dark:text-[#34D399]">
                  Synced
                </span>
              </div>

              <div className="space-y-2 border-y border-[#E7E8EE] py-2.5 dark:border-[#242730]">
                {current.metrics.slice(0, 2).map((m) => (
                  <div key={m.label}>
                    <p className="text-[10px] text-[#8A909E] dark:text-[#6B7280]">{m.label}</p>
                    <p className="text-sm font-semibold tabular-nums text-[#059669] dark:text-[#34D399]">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5">
                {current.rows.slice(0, 2).map((r) => (
                  <div
                    key={r.primary}
                    className="flex items-center justify-between gap-2 text-[10px]"
                  >
                    <span className="truncate font-medium text-[#101114] dark:text-[#E5E7EB]">
                      {r.primary}
                    </span>
                    <span className="shrink-0 font-mono text-[#059669] dark:text-[#34D399]">
                      {r.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductDashboardPreview;
