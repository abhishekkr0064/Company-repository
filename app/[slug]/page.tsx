import React from 'react';
import { notFound, permanentRedirect, redirect } from 'next/navigation';
import PublicShell from '@/components/layout/PublicShell';
import PageSectionRenderer from '@/components/cms/PageSectionRenderer';
import { getActiveRedirect, getPublicPage } from '@/lib/server/public-data';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await getPublicPage(slug);
  if (!page) return { title: 'Page Not Found' };
  return {
    title: page.seo?.metaTitle || page.title,
    description: page.seo?.metaDescription || page.description,
  };
}

export default async function DynamicCmsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const activeRedirect = await getActiveRedirect(`/${slug}`);
  if (activeRedirect) {
    if (activeRedirect.statusCode === 301) permanentRedirect(activeRedirect.toPath);
    redirect(activeRedirect.toPath);
  }

  const page = await getPublicPage(slug);
  if (!page) notFound();

  return (
    <PublicShell>
      <PageSectionRenderer sections={page.sections || []} />
    </PublicShell>
  );
}
