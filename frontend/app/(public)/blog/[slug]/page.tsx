import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { blogService } from '@/services/blogService';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await blogService.getBlogBySlug(slug);
  if (!post) return { title: 'Article Not Found' };
  return buildPageMetadata({
    title: post.seo?.metaTitle || post.title,
    description: post.seo?.metaDescription || post.excerpt,
    path: `/blog/${post.slug}`,
    type: 'article',
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await blogService.getBlogBySlug(slug);
  if (!post) notFound();

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: { '@type': 'Person', name: post.author?.name || 'AVERIQO Editorial' },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-14 space-y-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-900 dark:hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Insights</span>
        </Link>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-[#635BFF] dark:text-[#00D4FF]">{post.category}</span>
            <span aria-hidden="true">·</span>
            <span>{post.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-slate-900 dark:text-white">
            {post.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            {post.excerpt}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            By <span className="font-medium text-slate-900 dark:text-slate-200">{post.author?.name}</span>
            {post.author?.role ? ` · ${post.author.role}` : ''}
          </p>
        </header>

        {Array.isArray(post.keyTakeaways) && post.keyTakeaways.length > 0 && (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#101426] p-5 space-y-2.5">
            <p className="text-xs font-semibold text-slate-900 dark:text-white">Key Takeaways</p>
            <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
              {post.keyTakeaways.map((kt) => (
                <li key={kt} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{kt}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {post.contentHtml ? (
          <div
            className="prose prose-slate dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />
        ) : (
          <div className="space-y-4 text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {(post.content || []).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        )}
      </article>
    </>
  );
}
