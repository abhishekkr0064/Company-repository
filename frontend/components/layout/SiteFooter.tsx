import React from 'react';
import Link from 'next/link';
import { AveriqoLogo } from '@/components/brand/AveriqoLogo';
import { DEFAULT_FOOTER_LINKS } from '@/constants/navigation';
import type { FooterLinkItem, SiteBootstrapSettings } from '@/types';
import { BackToTopButton } from './BackToTopButton';

export type { FooterLinkItem };

const FOOTER_GROUPS = ['Products', 'Solutions', 'Services', 'Industries', 'Company', 'Resources'];

export function SiteFooter({
  footerItems = DEFAULT_FOOTER_LINKS,
  settings,
}: {
  footerItems?: FooterLinkItem[];
  settings?: SiteBootstrapSettings | null;
}) {
  const hasExtendedGroups =
    Array.isArray(footerItems) &&
    footerItems.some((i) => i.group === 'Services' || i.group === 'Industries');
  const source = hasExtendedGroups ? footerItems : DEFAULT_FOOTER_LINKS;
  const visible = source.filter((i) => i.isVisible !== false);

  return (
    <footer className="border-t border-[#E4E7EC] bg-[#F7F9FC] text-[#475467] dark:border-[#1F2937] dark:bg-[#0B1120] dark:text-[#94A3B8]">
      <div className="container-editorial py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-3">
            <Link href="/" className="inline-block">
              <AveriqoLogo />
            </Link>
            <p className="text-sm font-semibold text-[#101828] dark:text-[#F8FAFC]">
              Smarter Software. Simpler Operations.
            </p>
            <p className="max-w-xs text-sm leading-relaxed">
              {settings?.companyDescription ||
                'Connected software products that help schools, businesses and growing organisations manage people, processes and everyday operations.'}
            </p>
            <div className="space-y-1 pt-1 text-xs">
              {settings?.primaryEmail && (
                <p>
                  Email:{' '}
                  <a
                    href={`mailto:${settings.primaryEmail}`}
                    className="font-medium text-[#101828] hover:text-[#5846E8] dark:text-[#F8FAFC]"
                  >
                    {settings.primaryEmail}
                  </a>
                </p>
              )}
              {settings?.officeAddress && <p>{settings.officeAddress}</p>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-6">
            {FOOTER_GROUPS.map((group) => {
              const links = visible.filter((item) => (item.group || 'Resources') === group);
              return (
                <div key={group} className="space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#101828] dark:text-[#F8FAFC]">
                    {group}
                  </h3>
                  <ul className="space-y-2.5 text-sm">
                    {links.map((item) => (
                      <li key={item.id}>
                        <Link
                          href={item.href}
                          className="transition-colors hover:text-[#5846E8] dark:hover:text-white"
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
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[#E4E7EC] pt-8 text-xs dark:border-[#1F2937] md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {new Date().getFullYear()}{' '}
            {settings?.copyrightText || 'AVERIQO TECHNOLOGIES. All rights reserved.'}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-[#101828] dark:hover:text-white">
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-[#101828] dark:hover:text-white"
            >
              Terms of Service
            </Link>
            <Link href="/cookie-policy" className="hover:text-[#101828] dark:hover:text-white">
              Cookie Policy
            </Link>
            <Link href="/security" className="hover:text-[#101828] dark:hover:text-white">
              Security
            </Link>
            <Link href="/sitemap" className="hover:text-[#101828] dark:hover:text-white">
              Sitemap
            </Link>
            <BackToTopButton />
          </div>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;
