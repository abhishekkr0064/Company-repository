'use client';

import React, { useState } from 'react';
import { CheckCircle2, Layers, ShieldCheck } from 'lucide-react';
import type { ProductData, ProductModulePreview, ProductThemeKey } from '@/types';

export type PreviewModule = ProductModulePreview;

type PreviewProps =
  | {
      product: ProductData;
      interactive?: boolean;
      productName?: never;
      themeKey?: never;
      modules?: never;
    }
  | {
      product?: never;
      interactive?: boolean;
      productName: string;
      themeKey: ProductThemeKey;
      modules: PreviewModule[];
    };

export function ProductDashboardPreview(props: PreviewProps) {
  const productName = props.product ? props.product.name : props.productName;
  const themeKey = props.product ? props.product.themeKey : props.themeKey;
  const modules = props.product ? props.product.interactiveModules : props.modules;
  const interactive = props.interactive !== false;

  const [activeId, setActiveId] = useState(modules[0]?.id || '');
  const current = (interactive ? modules.find((m) => m.id === activeId) : modules[0]) || modules[0];
  if (!current) return null;

  const accentText =
    themeKey === 'scholastica'
      ? 'text-blue-600 dark:text-blue-400'
      : themeKey === 'workventory'
        ? 'text-emerald-600 dark:text-emerald-400'
        : 'text-indigo-600 dark:text-indigo-400';

  const activeTabBg =
    themeKey === 'scholastica'
      ? 'bg-blue-600 text-white'
      : themeKey === 'workventory'
        ? 'bg-emerald-600 text-white'
        : 'bg-[#635BFF] text-white';

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101426] overflow-hidden shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 px-5 py-4 bg-slate-50/70 dark:bg-[#0C1020]">
        <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900 dark:text-white">
          <Layers className={`h-4 w-4 ${accentText}`} />
          <span>{productName} Interactive Module Preview</span>
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 dark:bg-slate-800/70 p-1">
          {modules.map((mod) => {
            const active = mod.id === current.id;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => interactive && setActiveId(mod.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? activeTabBg
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {mod.tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div className="space-y-1.5">
          <h3 className="text-lg font-display font-semibold text-slate-900 dark:text-white">
            {current.title}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
            {current.summary}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-slate-200 dark:border-slate-800 py-5">
          {current.metrics.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{metric.label}</p>
              <p className={`text-xl font-display font-bold tabular-nums ${accentText}`}>
                {metric.value}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{metric.detail}</p>
            </div>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                <th className="py-2.5 pr-4 font-medium">Workflow Stream</th>
                <th className="py-2.5 pr-4 font-medium">Operational Scope</th>
                <th className="py-2.5 pr-4 font-medium">State</th>
                <th className="py-2.5 text-right font-medium">Output</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {current.rows.map((row) => (
                <tr key={row.primary} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                  <td className="py-3 pr-4 font-medium text-slate-900 dark:text-slate-100">
                    {row.primary}
                  </td>
                  <td className="py-3 pr-4 text-slate-600 dark:text-slate-400">{row.secondary}</td>
                  <td className="py-3 pr-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className={`h-3.5 w-3.5 ${accentText}`} />
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 text-right font-mono text-xs tabular-nums text-slate-700 dark:text-slate-300">
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <ShieldCheck className="h-4 w-4 text-slate-400" />
          <span>Role-based permissions and full audit logs enforced across every module.</span>
        </div>
      </div>
    </div>
  );
}

export default ProductDashboardPreview;
