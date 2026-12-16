import type { Metadata } from 'next';
import { BRAND_CONFIG } from '@/data/site';

export function getBaseUrl(): string {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || process.env.APP_URL;
  if (appUrl && appUrl.startsWith('http')) {
    return appUrl.replace(/\/+$/, '');
  }
  return 'https://averiqo.com';
}

export function buildPageMetadata({
  title,
  description,
  path = '/',
  type = 'website',
}: {
  title: string;
  description: string;
  path?: string;
  type?: 'website' | 'article';
}): Metadata {
  const baseUrl = getBaseUrl();
  const canonicalPath = path.startsWith('/') ? path : `/${path}`;
  const fullTitle = title.includes('AVERIQO') ? title : `${title} | ${BRAND_CONFIG.companyName}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: `${baseUrl}${canonicalPath}`,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: `${baseUrl}${canonicalPath}`,
      siteName: BRAND_CONFIG.companyName,
      type,
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
    },
  };
}
