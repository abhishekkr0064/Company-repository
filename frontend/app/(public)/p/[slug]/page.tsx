import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageSectionRenderer, type BuilderSection } from '@/components/cms/PageSectionRenderer';
import { pageService } from '@/services/pageService';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = await pageService.getDynamicPage(slug);
  if (!page) return { title: 'Page Not Found' };
  return {
    title: page.seo?.metaTitle || page.title,
    description: page.seo?.metaDescription || page.description || '',
  };
}

export default async function DynamicCmsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = await pageService.getDynamicPage(slug);
  if (!page) {
    notFound();
  }

  return <PageSectionRenderer sections={(page.sections as BuilderSection[]) || []} />;
}
