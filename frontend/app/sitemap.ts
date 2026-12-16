import type { MetadataRoute } from 'next';
import { getBaseUrl } from '@/lib/seo';
import { blogService } from '@/services/blogService';
import { pageService } from '@/services/pageService';
import { productService } from '@/services/productService';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getBaseUrl();
  const staticPaths = [
    '/',
    '/products',
    '/solutions',
    '/technology',
    '/about',
    '/careers',
    '/blog',
    '/case-studies',
    '/product-updates',
    '/faqs',
    '/support',
    '/contact',
    '/book-demo',
    '/security',
    '/privacy-policy',
    '/terms-and-conditions',
    '/cookie-policy',
  ];

  const entries: MetadataRoute.Sitemap = staticPaths.map((p) => ({
    url: `${baseUrl}${p}`,
    lastModified: new Date(),
  }));

  try {
    const [products, solutions, posts, caseStudies, jobs, pages] = await Promise.all([
      productService.getProducts(),
      productService.getSolutions(),
      blogService.getBlogs(),
      pageService.getCaseStudies(),
      pageService.getJobs(),
      pageService.listPublishedPages(),
    ]);

    products.forEach((p) => entries.push({ url: `${baseUrl}/products/${p.slug}`, lastModified: new Date() }));
    solutions.forEach((s) => entries.push({ url: `${baseUrl}/solutions/${s.slug}`, lastModified: new Date() }));
    posts.forEach((b) => entries.push({ url: `${baseUrl}/blog/${b.slug}`, lastModified: new Date() }));
    caseStudies.forEach((c) => entries.push({ url: `${baseUrl}/case-studies/${c.slug}`, lastModified: new Date() }));
    jobs.forEach((j) => entries.push({ url: `${baseUrl}/careers/${j.slug}`, lastModified: new Date() }));
    pages.forEach((pg) => entries.push({ url: `${baseUrl}/p/${pg.slug}`, lastModified: new Date() }));
  } catch {
    // static routes remain valid even if backend API is unavailable during build
  }

  return entries;
}
