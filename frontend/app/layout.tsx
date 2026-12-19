import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { PublicShellWrapper } from '@/components/layout/PublicShellWrapper';
import { AppProviders } from '@/components/providers/AppProviders';
import { BRAND_CONFIG } from '@/data/site';
import { getBaseUrl } from '@/lib/seo';
import './globals.css';

const inter = localFont({
  src: '../public/fonts/inter.woff2',
  weight: '400 700',
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = localFont({
  src: '../public/fonts/jetbrains-mono.woff2',
  weight: '400 500',
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const baseUrl = getBaseUrl();

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: `${BRAND_CONFIG.companyName} — Smarter Software. Simpler Operations.`,
    template: `%s | ${BRAND_CONFIG.companyName}`,
  },
  description:
    'From school administration to workforce management, AVERIQO brings people, processes and everyday operations together through Scholastica ERP and Workventory.',
  alternates: {
    canonical: baseUrl,
  },
  openGraph: {
    title: `${BRAND_CONFIG.companyName} — Smarter Software. Simpler Operations.`,
    description:
      'Purpose-built software platforms: Scholastica ERP for schools and Workventory for workforce management.',
    url: baseUrl,
    siteName: BRAND_CONFIG.companyName,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BRAND_CONFIG.companyName} — Smarter Software. Simpler Operations.`,
    description:
      'Purpose-built software platforms: Scholastica ERP for schools and Workventory for workforce management.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BRAND_CONFIG.companyName,
    url: baseUrl,
    slogan: 'Smarter Software. Simpler Operations.',
    email: BRAND_CONFIG.supportEmail,
    sameAs: BRAND_CONFIG.socialLinks.map((s) => s.href),
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('averiqo-theme');if(t==='dark'){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#FAFAFC] text-[#101114] antialiased dark:bg-[#08090D] dark:text-[#F5F6F8]">
        <AppProviders>
          <PublicShellWrapper>{children}</PublicShellWrapper>
        </AppProviders>
      </body>
    </html>
  );
}
