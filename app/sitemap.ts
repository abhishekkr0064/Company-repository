import type { MetadataRoute } from 'next';
import {
  getPublicBlogs,
  getPublicCaseStudies,
  getPublicJobs,
  getPublicProducts,
  getPublicSolutions,
} from '@/lib/server/public-data';
import { Page } from '@/server/models/Cms';
import { connectDB } from '@/server/db/connect';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (process.env.APP_URL || 'https://www.averiqo.com').replace(/\/+$/, '');
  const staticPaths = [
    '/',
    '/products',
    '/solutions',
    '/technology',
    '/about',
    '/careers',
    '/blog',
    '/case-studies',
    '/updates',
    '/faq',
    '/support',
    '/contact',
    '/book-demo',
    '/security',
  ];

  const entries: MetadataRoute.Sitemap = staticPaths.map((p) => ({
    url: `${baseUrl}${p}`,
    lastModified: new Date(),
  }));

  try {
    await connectDB();
    const [products, solutions, { posts }, caseStudies, jobs, pages] = await Promise.all([
      getPublicProducts(),
      getPublicSolutions(),
      getPublicBlogs(),
      getPublicCaseStudies(),
      getPublicJobs(),
      Page.find({ status: 'published', deletedAt: null, isSystemPage: false }).lean(),
    ]);

    products.forEach((p) => entries.push({ url: `${baseUrl}/products/${p.slug}`, lastModified: new Date() }));
    solutions.forEach((s) => entries.push({ url: `${baseUrl}/solutions/${s.slug}`, lastModified: new Date() }));
    posts.forEach((b) => entries.push({ url: `${baseUrl}/blog/${b.slug}`, lastModified: new Date() }));
    caseStudies.forEach((c) => entries.push({ url: `${baseUrl}/case-studies/${c.slug}`, lastModified: new Date() }));
    jobs.forEach((j) => entries.push({ url: `${baseUrl}/careers/${j.slug}`, lastModified: new Date() }));
    pages.forEach((pg) => entries.push({ url: `${baseUrl}/${pg.slug}`, lastModified: new Date() }));
  } catch {
    // static routes remain valid even if DB is offline during build
  }

  return entries;
}
