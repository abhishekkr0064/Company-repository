import { BLOG_POSTS } from '@/data/content';
import type { BlogPost } from '@/types';
import { apiRequest, safeServerGet } from './apiClient';

export const blogService = {
  async getBlogs(): Promise<BlogPost[]> {
    const items = await safeServerGet<BlogPost[]>('/blog', BLOG_POSTS);
    return items.length > 0 ? items : BLOG_POSTS;
  },
  async getBlogBySlug(slug: string): Promise<BlogPost | null> {
    try {
      return await apiRequest<BlogPost>(`/blog/${encodeURIComponent(slug)}`);
    } catch {
      return BLOG_POSTS.find((b) => b.slug === slug) ?? null;
    }
  },
};
