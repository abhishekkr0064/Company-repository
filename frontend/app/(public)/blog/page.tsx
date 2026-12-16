import BlogExplorer from '@/components/blog/BlogExplorer';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { buildPageMetadata } from '@/lib/seo';
import { blogService } from '@/services/blogService';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Engineering & Product Insights',
  description:
    'Articles on multi-tenant school ERP, offline Android engineering, payroll systems, and SaaS architecture.',
  path: '/blog',
});

export default async function BlogPage() {
  const posts = await blogService.getBlogs();
  const categories = Array.from(new Set(posts.map((p) => p.category).filter(Boolean)));

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Blog' }]} />

      <div className="max-w-3xl space-y-3">
        <p className="font-tech text-xs uppercase tracking-wider text-[#635BFF] dark:text-[#00D4FF]">
          AVERIQO Insights
        </p>
        <h1 className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
          Product &amp; Engineering Perspectives
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
          Architectural notes, domain guides, and platform releases from the engineers building Scholastica ERP and Workventory.
        </p>
      </div>

      <BlogExplorer posts={posts} categories={categories} />
    </section>
  );
}
