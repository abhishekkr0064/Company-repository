import React from 'react';
import Link from 'next/link';
import { AveriqoLogo } from '@/components/brand/AveriqoLogo';
import { DEFAULT_FOOTER_LINKS } from '@/constants/navigation';
import type { FooterLinkItem, SiteBootstrapSettings } from '@/types';

export type { FooterLinkItem };

export function SiteFooter({
  footerItems = DEFAULT_FOOTER_LINKS,
  settings,
}: {
  footerItems?: FooterLinkItem[];
  settings?: SiteBootstrapSettings | null;
}) {
  const source = footerItems && footerItems.length > 0 ? footerItems : DEFAULT_FOOTER_LINKS;
  const visible = source.filter((i) => i.isVisible !== false);
  const groups = ['Products', 'Solutions', 'Company', 'Resources'];

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800/90 bg-slate-50 dark:bg-[#080B16] text-slate-600 dark:text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-6">
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="inline-block">
              <AveriqoLogo />
            </Link>
            <p className="text-sm font-medium text-slate-900 dark:text-slate-200">
              {settings?.tagline || 'Intelligent Products. Limitless Possibilities.'}
            </p>
            <p className="text-sm leading-relaxed max-w-sm">
              {settings?.companyDescription ||
                'Product-based software company developing Scholastica ERP and Workventory for institutions and enterprises.'}
            </p>
            <div className="text-xs space-y-1 pt-1">
              {settings?.primaryEmail && (
                <p>
                  Email:{' '}
                  <a
                    href={`mailto:${settings.primaryEmail}`}
                    className="text-slate-900 dark:text-slate-200 hover:underline"
                  >
                    {settings.primaryEmail}
                  </a>
                </p>
              )}
              {settings?.officeAddress && <p>{settings.officeAddress}</p>}
            </div>
          </div>

          {groups.map((group) => {
            const links = visible.filter((item) => (item.group || 'Resources') === group);
            return (
              <div key={group} className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{group}</h3>
                <ul className="space-y-2.5 text-sm">
                  {links.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        className="hover:text-slate-900 dark:hover:text-white transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-slate-200 dark:border-slate-800/80 pt-8 sm:flex-row sm:items-center sm:justify-between text-xs">
          <p>
            &copy; {new Date().getFullYear()} {settings?.copyrightText || 'AVERIQO TECHNOLOGIES. All rights reserved.'}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-slate-900 dark:hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-slate-900 dark:hover:text-white">
              Terms of Service
            </Link>
            <Link href="/cookie-policy" className="hover:text-slate-900 dark:hover:text-white">
              Cookie Policy
            </Link>
            <Link href="/security" className="hover:text-slate-900 dark:hover:text-white">
              Security
            </Link>
            <Link href="/sitemap" className="hover:text-slate-900 dark:hover:text-white">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;
