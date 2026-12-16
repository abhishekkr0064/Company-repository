import React from 'react';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import { getPublicBootstrap } from '@/lib/server/public-data';

export default async function PublicShell({ children }: { children: React.ReactNode }) {
  const { settings, menus } = await getPublicBootstrap();

  if (settings?.maintenanceMode) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#080B16] text-slate-100 px-6 text-center">
        <div className="max-w-lg space-y-4">
          <p className="text-xs font-mono text-[#00D4FF]">AVERIQO TECHNOLOGIES</p>
          <h1 className="text-3xl font-display font-bold">Scheduled Platform Maintenance</h1>
          <p className="text-sm text-slate-400">
            We are performing brief infrastructure maintenance. Existing Scholastica ERP and Workventory portals remain unaffected.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader menuItems={menus.header} settings={settings} />
      <main className="flex-1">{children}</main>
      <SiteFooter footerItems={menus.footer} settings={settings} />
    </div>
  );
}
