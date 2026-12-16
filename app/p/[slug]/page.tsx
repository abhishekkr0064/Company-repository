import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { contentService } from '@/lib/api/server-content';
import { PageSectionRenderer, type BuilderSection } from '@/components/cms/PageSectionRenderer';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = await contentService.getDynamicPage(slug);
  if (!page) return { title: 'Page Not Found' };
  const seo = (page as { seo?: { metaTitle?: string; metaDescription?: string } }).seo;
  return {
    title: seo?.metaTitle || page.title,
    description: seo?.metaDescription || page.description || '',
  };
}

export default async function DynamicCmsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = await contentService.getDynamicPage(slug);
  if (!page) {
    notFound();
  }

  return (
    <PageSectionRenderer sections={(page.sections as BuilderSection[]) || []} />
  );
}
