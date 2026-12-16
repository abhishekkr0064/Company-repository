'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { TiltCard } from '@/components/ui/TiltCard';
import { cn } from '@/lib/utils';
import type { BlogPost } from '@/types';

export function BlogFilterList({ posts }: { posts: BlogPost[] }) {
  const categories = React.useMemo(
    () => ['All', ...Array.from(new Set(posts.map((p) => p.category)))],
    [posts]
  );
  const [selectedCategory, setSelectedCategory] = React.useState('All');

  const filtered =
    selectedCategory === 'All'
      ? posts
      : posts.filter((p) => p.category === selectedCategory);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter articles by category">
        {categories.map((cat) => {
          const active = cat === selectedCategory;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                'rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                active
                  ? 'border-[#635BFF] bg-[#635BFF] text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-white/10 dark:bg-[#151A2E] dark:text-[#A1ABC3] dark:hover:text-white'
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((post) => (
          <TiltCard key={post.slug} className="flex flex-col p-6">
            <p className="text-xs text-slate-500 dark:text-[#A1ABC3]">
              {post.category} · {post.publishedAt} · {post.readTime}
            </p>
            <h2 className="mt-3 font-heading text-xl font-semibold text-slate-950 dark:text-white">
              <Link href={`/blog/${post.slug}`} className="hover:underline">
                {post.title}
              </Link>
            </h2>
            <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-[#A1ABC3]">
              {post.excerpt}
            </p>
            <Link
              href={`/blog/${post.slug}`}
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#635BFF] dark:text-[#00D4FF]"
            >
              <span>Read Article</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </TiltCard>
        ))}
      </div>
    </div>
  );
}
