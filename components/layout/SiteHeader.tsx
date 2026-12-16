'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, Moon, Sun, X, ArrowRight } from 'lucide-react';
import AveriqoLogo from '@/components/brand/AveriqoLogo';
import { useAppContext } from '@/components/providers/AppProviders';
import { useIsHydrated } from '@/lib/hooks/useMediaQuery';

export interface NavMenuItem {
  id: string;
  label: string;
  href: string;
  description?: string;
  isExternal?: boolean;
  isVisible?: boolean;
  children?: NavMenuItem[];
}

export interface SiteBootstrapSettings {
  companyName?: string;
  tagline?: string;
  companyDescription?: string;
  copyrightText?: string;
  primaryEmail?: string;
  supportEmail?: string;
  salesEmail?: string;
  phoneNumber?: string;
  officeAddress?: string;
  businessHours?: string;
  maintenanceMode?: boolean;
  announcementBar?: {
    enabled?: boolean;
    text?: string;
    href?: string;
  };
  socialLinks?: {
    linkedin?: string;
    x?: string;
    github?: string;
    youtube?: string;
  };
}

export default function SiteHeader({
  menuItems,
  settings,
}: {
  menuItems: NavMenuItem[];
  settings?: SiteBootstrapSettings | null;
}) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useAppContext();
  const hydrated = useIsHydrated();

  const [menuState, setMenuState] = useState<{ path: string; openId: string | null }>({
    path: pathname,
    openId: null,
  });
  const [mobileState, setMobileState] = useState<{ path: string; open: boolean }>({
    path: pathname,
    open: false,
  });

  const openDropdown = menuState.path === pathname ? menuState.openId : null;
  const mobileOpen = mobileState.path === pathname ? mobileState.open : false;

  const visibleItems = (menuItems || []).filter((i) => i.isVisible !== false).slice(0, 5);
  const showAnnouncement = Boolean(settings?.announcementBar?.enabled && settings?.announcementBar?.text);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-[#080B16]/95 transition-colors">
      {showAnnouncement && (
        <div className="bg-[#635BFF] text-white text-xs font-medium py-1.5 px-4 text-center">
          <Link href={settings?.announcementBar?.href || '/products'} className="hover:underline inline-flex items-center gap-1.5">
            <span>{settings?.announcementBar?.text}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <Link href="/" className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-md">
          <AveriqoLogo />
        </Link>

        {/* Zone 2: 4-5 Clean Single-Line Nav Links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
          {visibleItems.map((item) => {
            const hasChildren = Array.isArray(item.children) && item.children.length > 0;
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            const isOpen = openDropdown === item.id;

            if (!hasChildren) {
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#635BFF] dark:text-[#00D4FF]'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => setMenuState({ path: pathname, openId: item.id })}
                onMouseLeave={() => setMenuState({ path: pathname, openId: null })}
              >
                <button
                  type="button"
                  onClick={() =>
                    setMenuState({ path: pathname, openId: isOpen ? null : item.id })
                  }
                  aria-expanded={isOpen}
                  className={`inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-2 ${
                    isActive
                      ? 'text-[#635BFF] dark:text-[#00D4FF]'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>

                {isOpen && (
                  <div className="absolute left-0 top-full pt-1 w-80 z-50">
                    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101426] p-2 shadow-xl">
                      {item.children!
                        .filter((c) => c.isVisible !== false)
                        .map((child) => (
                          <Link
                            key={child.id}
                            href={child.href}
                            onClick={() => setMenuState({ path: pathname, openId: null })}
                            className="block rounded-lg px-3.5 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                          >
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">{child.label}</p>
                            {child.description && (
                              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                                {child.description}
                              </p>
                            )}
                          </Link>
                        ))}
                      <div className="mt-1 border-t border-slate-100 dark:border-slate-800 pt-1">
                        <Link
                          href={item.href}
                          onClick={() => setMenuState({ path: pathname, openId: null })}
                          className="flex items-center justify-between rounded-lg px-3.5 py-2 text-xs font-semibold text-[#635BFF] dark:text-[#00D4FF] hover:bg-slate-50 dark:hover:bg-slate-800/40"
                        >
                          <span>View all {item.label.toLowerCase()}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA + Theme Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {hydrated && theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <Link
            href="/book-demo"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#635BFF] px-4 py-2 text-sm font-semibold text-white hover:bg-[#5248F5] transition-colors whitespace-nowrap shrink-0"
          >
            Book Demo
          </Link>

          <button
            type="button"
            onClick={() => setMobileState({ path: pathname, open: !mobileOpen })}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#080B16] px-4 py-4 space-y-2">
          {visibleItems.map((item) => (
            <div key={item.id} className="space-y-1">
              <Link
                href={item.href}
                onClick={() => setMobileState({ path: pathname, open: false })}
                className="block rounded-lg px-3 py-2 text-sm font-semibold text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60"
              >
                {item.label}
              </Link>
              {item.children && item.children.length > 0 && (
                <div className="pl-4 space-y-1">
                  {item.children.map((child) => (
                    <Link
                      key={child.id}
                      href={child.href}
                      onClick={() => setMobileState({ path: pathname, open: false })}
                      className="block rounded-lg px-3 py-1.5 text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
            <Link
              href="/book-demo"
              onClick={() => setMobileState({ path: pathname, open: false })}
              className="flex w-full items-center justify-center rounded-lg bg-[#635BFF] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Book Demo
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
