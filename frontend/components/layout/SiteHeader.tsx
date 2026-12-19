'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowRight,
  ChevronDown,
  GraduationCap,
  Menu,
  Moon,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { AveriqoLogo } from '@/components/brand/AveriqoLogo';
import { useAppContext } from '@/components/providers/AppProviders';
import { DEFAULT_HEADER_MENU } from '@/constants/navigation';
import { useIsHydrated } from '@/hooks/useMediaQuery';
import { cn } from '@/lib/utils';
import type { NavMenuItem, SiteBootstrapSettings } from '@/types';

export type { NavMenuItem, SiteBootstrapSettings };

export function SiteHeader({
  menuItems = DEFAULT_HEADER_MENU,
  settings,
}: {
  menuItems?: NavMenuItem[];
  settings?: SiteBootstrapSettings | null;
}) {
  const pathname = usePathname() || '/';
  const { theme, toggleTheme } = useAppContext();
  const hydrated = useIsHydrated();

  const [scrolled, setScrolled] = useState(false);
  const [menuState, setMenuState] = useState<{ path: string; openId: string | null }>({
    path: pathname,
    openId: null,
  });
  const [mobileState, setMobileState] = useState<{ path: string; open: boolean }>({
    path: pathname,
    open: false,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuState((prev) => ({ ...prev, openId: null }));
        setMobileState((prev) => ({ ...prev, open: false }));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openDropdown = menuState.path === pathname ? menuState.openId : null;
  const mobileOpen = mobileState.path === pathname ? mobileState.open : false;

  const sourceItems = (menuItems && menuItems.length > 0 ? menuItems : DEFAULT_HEADER_MENU).filter(
    (item) => item.isVisible !== false && item.href !== '/'
  );
  const visibleItems = sourceItems.slice(0, 4);
  const showAnnouncement = Boolean(
    settings?.announcementBar?.enabled && settings?.announcementBar?.text
  );

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-colors duration-200',
        scrolled
          ? 'border-b border-[#E7E8EE] bg-[#FAFAFC]/90 backdrop-blur-md dark:border-[#242730] dark:bg-[#08090D]/90'
          : 'border-b border-transparent bg-[#FAFAFC] dark:bg-[#08090D]'
      )}
    >
      {showAnnouncement && (
        <div className="bg-[#101114] px-4 py-1.5 text-center text-xs font-medium text-white dark:bg-[#5846E8]">
          <Link
            href={settings?.announcementBar?.href || '/products'}
            className="inline-flex items-center gap-1.5 hover:underline"
          >
            <span>{settings?.announcementBar?.text}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      )}

      <div className="container-editorial flex h-[76px] items-center justify-between gap-6 md:h-[80px]">
        <Link
          href="/"
          className="shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5846E8]"
        >
          <AveriqoLogo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {visibleItems.map((item) => {
            const hasChildren = Array.isArray(item.children) && item.children.length > 0;
            const isActive =
              pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            const isOpen = openDropdown === item.id;
            const isProductsMenu = item.href === '/products';

            if (!hasChildren) {
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={cn(
                    'rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors',
                    isActive
                      ? 'text-[#101114] dark:text-[#F5F6F8]'
                      : 'text-[#626875] hover:text-[#101114] dark:text-[#9CA3AF] dark:hover:text-[#F5F6F8]'
                  )}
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
                  className={cn(
                    'inline-flex cursor-pointer items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors',
                    isActive || isOpen
                      ? 'text-[#101114] dark:text-[#F5F6F8]'
                      : 'text-[#626875] hover:text-[#101114] dark:text-[#9CA3AF] dark:hover:text-[#F5F6F8]'
                  )}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={cn(
                      'h-3.5 w-3.5 opacity-70 transition-transform duration-200',
                      isOpen && 'rotate-180'
                    )}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    className={cn(
                      'absolute left-0 top-full z-50 pt-2',
                      isProductsMenu ? 'w-[460px]' : 'w-80'
                    )}
                  >
                    <div className="rounded-xl border border-[#E7E8EE] bg-white p-2 shadow-[0_20px_50px_-20px_rgba(16,17,20,0.16)] dark:border-[#242730] dark:bg-[#111318] dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)]">
                      <div
                        className={cn(
                          isProductsMenu ? 'grid grid-cols-2 gap-1.5' : 'space-y-0.5'
                        )}
                      >
                        {item.children!
                          .filter((c) => c.isVisible !== false)
                          .map((child) => {
                            const isScholastica = child.href.includes('scholastica');
                            const isWorkventory = child.href.includes('workventory');
                            return (
                              <Link
                                key={child.id}
                                href={child.href}
                                onClick={() => setMenuState({ path: pathname, openId: null })}
                                className="group block rounded-lg p-3 transition-colors hover:bg-[#FAFAFC] dark:hover:bg-[#161922]"
                              >
                                {isProductsMenu && (
                                  <span
                                    className={cn(
                                      'mb-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg',
                                      isScholastica
                                        ? 'bg-[#407BFF]/10 text-[#407BFF]'
                                        : isWorkventory
                                          ? 'bg-[#10B981]/10 text-[#059669] dark:text-[#34D399]'
                                          : 'bg-[#5846E8]/10 text-[#5846E8]'
                                    )}
                                  >
                                    {isScholastica ? (
                                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                                    ) : (
                                      <Users className="h-4 w-4" aria-hidden="true" />
                                    )}
                                  </span>
                                )}
                                <p className="text-sm font-medium text-[#101114] dark:text-[#F5F6F8]">
                                  {child.label}
                                </p>
                                {child.description && (
                                  <p className="mt-0.5 text-xs leading-snug text-[#626875] dark:text-[#9CA3AF]">
                                    {child.description}
                                  </p>
                                )}
                              </Link>
                            );
                          })}
                      </div>

                      <div className="mt-1.5 border-t border-[#E7E8EE] pt-1.5 dark:border-[#242730]">
                        <Link
                          href={item.href}
                          onClick={() => setMenuState({ path: pathname, openId: null })}
                          className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-[#5846E8] transition-colors hover:bg-[#FAFAFC] dark:text-[#8979FF] dark:hover:bg-[#161922]"
                        >
                          <span>View all {item.label.toLowerCase()}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E7E8EE] text-[#626875] transition-colors hover:bg-[#F2F3F7] hover:text-[#101114] dark:border-[#242730] dark:text-[#9CA3AF] dark:hover:bg-[#161922] dark:hover:text-[#F5F6F8]"
          >
            {hydrated && theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <Link
            href="/contact"
            className="hidden rounded-lg px-3 py-2 text-sm font-medium text-[#626875] transition-colors hover:text-[#101114] dark:text-[#9CA3AF] dark:hover:text-[#F5F6F8] sm:inline-flex"
          >
            Contact
          </Link>

          <Link
            href="/book-demo"
            className="hidden items-center justify-center rounded-lg bg-[#101114] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#23262F] dark:bg-[#F5F6F8] dark:text-[#08090D] dark:hover:bg-[#E2E4EB] sm:inline-flex whitespace-nowrap"
          >
            Book a Demo
          </Link>

          <button
            type="button"
            onClick={() => setMobileState({ path: pathname, open: !mobileOpen })}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[#E7E8EE] text-[#101114] dark:border-[#242730] dark:text-[#F5F6F8] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E7E8EE] bg-[#FAFAFC] px-5 py-5 dark:border-[#242730] dark:bg-[#08090D] lg:hidden">
          <div className="space-y-4">
            {visibleItems.map((item) => (
              <div key={item.id} className="space-y-1">
                <Link
                  href={item.href}
                  onClick={() => setMobileState({ path: pathname, open: false })}
                  className="flex min-h-[44px] items-center rounded-lg px-2 text-sm font-semibold text-[#101114] dark:text-[#F5F6F8]"
                >
                  {item.label}
                </Link>
                {item.children && item.children.length > 0 && (
                  <div className="space-y-0.5 pl-3">
                    {item.children.map((child) => (
                      <Link
                        key={child.id}
                        href={child.href}
                        onClick={() => setMobileState({ path: pathname, open: false })}
                        className="flex min-h-[44px] items-center rounded-lg px-2 text-sm text-[#626875] hover:text-[#101114] dark:text-[#9CA3AF] dark:hover:text-[#F5F6F8]"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="grid grid-cols-2 gap-3 border-t border-[#E7E8EE] pt-4 dark:border-[#242730]">
              <Link
                href="/contact"
                onClick={() => setMobileState({ path: pathname, open: false })}
                className="flex min-h-[44px] items-center justify-center rounded-lg border border-[#D5D7E1] text-sm font-medium text-[#101114] dark:border-[#242730] dark:text-[#F5F6F8]"
              >
                Contact
              </Link>
              <Link
                href="/book-demo"
                onClick={() => setMobileState({ path: pathname, open: false })}
                className="flex min-h-[44px] items-center justify-center rounded-lg bg-[#101114] text-sm font-medium text-white dark:bg-[#F5F6F8] dark:text-[#08090D]"
              >
                Book a Demo
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default SiteHeader;
