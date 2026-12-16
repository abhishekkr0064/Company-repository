import React from 'react';
import PublicShell from '@/components/layout/PublicShell';
import BlogExplorer from '@/components/blog/BlogExplorer';
import { getPublicBlogs } from '@/lib/server/public-data';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Engineering & Product Insights',
  description: 'Articles on multi-tenant school ERP, offline Android engineering, payroll systems, and SaaS architecture.',
};

export default async function BlogPage() {
  const { posts, categories } = await getPublicBlogs();

  return (
    <PublicShell>
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-medium text-[#635BFF] dark:text-[#00D4FF]">AVERIQO Insights</p>
          <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
            Product & Engineering Perspectives
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Architectural notes, domain guides, and platform releases from the engineers building Scholastica ERP and Workventory.
          </p>
        </div>

        <BlogExplorer
          posts={posts}
          categories={categories.map((c) => c.name)}
        />
      </section>
    </PublicShell>
  );
}
