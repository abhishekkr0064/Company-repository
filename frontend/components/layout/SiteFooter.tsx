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
    <footer className="border-t border-[#E7E8EE] bg-[#FAFAFC] text-[#626875] dark:border-[#242730] dark:bg-[#08090D] dark:text-[#9CA3AF]">
      <div className="container-editorial py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-6">
          <div className="space-y-4 md:col-span-2">
            <Link href="/" className="inline-block">
              <AveriqoLogo />
            </Link>
            <p className="text-sm font-medium text-[#101114] dark:text-[#F5F6F8]">
              Smarter Software. Simpler Operations.
            </p>
            <p className="max-w-sm text-sm leading-relaxed">
              {settings?.companyDescription ||
                'Purpose-built software platforms connecting schools and growing workforces through Scholastica ERP and Workventory.'}
            </p>
            <div className="space-y-1 pt-1 text-xs">
              {settings?.primaryEmail && (
                <p>
                  Email:{' '}
                  <a
                    href={`mailto:${settings.primaryEmail}`}
                    className="text-[#101114] hover:underline dark:text-[#F5F6F8]"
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
                <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#101114] dark:text-[#F5F6F8]">
                  {group}
                </h3>
                <ul className="space-y-2.5 text-sm">
                  {links.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        className="transition-colors hover:text-[#101114] dark:hover:text-[#F5F6F8]"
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

        <div className="mt-14 flex flex-col gap-4 border-t border-[#E7E8EE] pt-8 text-xs dark:border-[#242730] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()}{' '}
            {settings?.copyrightText || 'AVERIQO TECHNOLOGIES. All rights reserved.'}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-[#101114] dark:hover:text-[#F5F6F8]">
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-[#101114] dark:hover:text-[#F5F6F8]"
            >
              Terms of Service
            </Link>
            <Link href="/cookie-policy" className="hover:text-[#101114] dark:hover:text-[#F5F6F8]">
              Cookie Policy
            </Link>
            <Link href="/security" className="hover:text-[#101114] dark:hover:text-[#F5F6F8]">
              Security
            </Link>
            <Link href="/sitemap" className="hover:text-[#101114] dark:hover:text-[#F5F6F8]">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;
