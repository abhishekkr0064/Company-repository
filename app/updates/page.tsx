import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import PublicShell from '@/components/layout/PublicShell';
import { getPublicUpdates } from '@/lib/server/public-data';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Product Updates',
  description: 'Release notes and feature updates for Scholastica ERP and Workventory.',
};

export default async function UpdatesPage() {
  const updates = await getPublicUpdates();

  return (
    <PublicShell>
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <div className="space-y-3">
          <p className="text-sm font-medium text-[#635BFF] dark:text-[#00D4FF]">Changelog</p>
          <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
            Product Updates & Releases
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300">
            Continuous platform improvements delivered across Scholastica ERP and Workventory.
          </p>
        </div>

        <div className="space-y-6">
          {updates.map((u) => (
            <article
              key={String(u._id)}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101426] p-6 sm:p-8 space-y-4"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-[#635BFF] dark:text-[#00D4FF]">{u.productName}</span>
                <span aria-hidden="true">·</span>
                <span>{u.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{u.date}</span>
              </div>
              <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">{u.title}</h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{u.summary}</p>
              {Array.isArray(u.highlights) && u.highlights.length > 0 && (
                <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 pt-1">
                  {u.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
