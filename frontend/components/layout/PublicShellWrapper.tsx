'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { DEFAULT_FOOTER_LINKS, DEFAULT_HEADER_MENU } from '@/constants/navigation';
import { analyticsService } from '@/services/analyticsService';
import { settingsService } from '@/services/settingsService';
import type { FooterLinkItem, NavMenuItem, SiteBootstrapSettings } from '@/types';

export function PublicShellWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '/';
  const isAdmin = pathname.startsWith('/admin');

  const [headerItems, setHeaderItems] = useState<NavMenuItem[]>(DEFAULT_HEADER_MENU);
  const [footerItems, setFooterItems] = useState<FooterLinkItem[]>(DEFAULT_FOOTER_LINKS);
  const [settings, setSettings] = useState<SiteBootstrapSettings | null>(null);

  useEffect(() => {
    if (isAdmin) return;
    let active = true;
    settingsService.getSiteConfig().then((cfg) => {
      if (!active || !cfg) return;
      if (cfg.settings) setSettings(cfg.settings);
      const headerMenu = cfg.menus?.find((m) => m.location === 'header');
      const footerMenu = cfg.menus?.find((m) => m.location === 'footer');
      if (headerMenu && Array.isArray(headerMenu.items) && headerMenu.items.length > 0) {
        setHeaderItems(headerMenu.items as NavMenuItem[]);
      }
      if (footerMenu && Array.isArray(footerMenu.items) && footerMenu.items.length > 0) {
        setFooterItems(footerMenu.items as FooterLinkItem[]);
      }
    });
    return () => {
      active = false;
    };
  }, [isAdmin]);

  useEffect(() => {
    if (isAdmin || !pathname) return;
    void analyticsService.trackEvent({
      eventType: 'page_view',
      path: pathname,
      referrer: typeof document !== 'undefined' ? document.referrer : '',
    });
  }, [pathname, isAdmin]);

  if (isAdmin) {
    return <>{children}</>;
  }

  if (settings?.maintenanceMode) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#080B16] text-white px-6 text-center">
        <div className="max-w-lg space-y-4">
          <p className="font-tech text-xs uppercase tracking-widest text-[#00D4FF]">
            {settings.companyName || 'AVERIQO TECHNOLOGIES'}
          </p>
          <h1 className="font-heading text-3xl font-bold">Scheduled Platform Maintenance</h1>
          <p className="text-sm text-slate-300">
            We are performing brief system upgrades. Please check back shortly or contact{' '}
            <a href={`mailto:${settings.supportEmail || 'contact@averiqo.com'}`} className="underline text-[#00D4FF]">
              {settings.supportEmail || 'contact@averiqo.com'}
            </a>
            .
          </p>
        </div>
      </div>
    );
  }

  const gaId = settings?.analytics?.gaMeasurementId?.trim();
  const gtmId = settings?.analytics?.gtmContainerId?.trim();

  return (
    <>
      {gaId && /^G-[A-Z0-9]+$/i.test(gaId) && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
          </Script>
        </>
      )}
      {gtmId && /^GTM-[A-Z0-9]+$/i.test(gtmId) && (
        <Script id="gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
        </Script>
      )}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#635BFF] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>
      <CustomCursor />
      <div className="flex min-h-screen flex-col">
        <SiteHeader menuItems={headerItems} settings={settings} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter footerItems={footerItems} settings={settings} />
      </div>
    </>
  );
}
