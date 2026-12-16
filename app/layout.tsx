import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import { PublicShellWrapper } from '@/components/layout/PublicShellWrapper';
import { AppProviders } from '@/components/providers/AppProviders';
import { BRAND_CONFIG } from '@/data/site';
import { getBaseUrl } from '@/lib/seo';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const baseUrl = getBaseUrl();

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: `${BRAND_CONFIG.companyName} — ${BRAND_CONFIG.tagline}`,
    template: `%s | ${BRAND_CONFIG.companyName}`,
  },
  description:
    'AVERIQO TECHNOLOGIES builds intelligent SaaS software products for school ERP (Scholastica ERP) and workforce management (Workventory).',
  alternates: {
    canonical: baseUrl,
  },
  openGraph: {
    title: `${BRAND_CONFIG.companyName} — ${BRAND_CONFIG.tagline}`,
    description:
      'Product-driven technology company developing Scholastica ERP and Workventory for schools and corporate enterprises.',
    url: baseUrl,
    siteName: BRAND_CONFIG.companyName,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BRAND_CONFIG.companyName} — ${BRAND_CONFIG.tagline}`,
    description:
      'Product-driven technology company developing Scholastica ERP and Workventory.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BRAND_CONFIG.companyName,
    url: baseUrl,
    slogan: BRAND_CONFIG.tagline,
    email: BRAND_CONFIG.supportEmail,
    sameAs: BRAND_CONFIG.socialLinks.map((s) => s.href),
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('averiqo-theme');if(t==='light'){document.documentElement.classList.remove('dark');}else{document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#F7F8FC] text-[#080B16] antialiased dark:bg-[#080B16] dark:text-white">
        <AppProviders>
          <PublicShellWrapper>{children}</PublicShellWrapper>
        </AppProviders>
      </body>
    </html>
  );
}
