'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import {
  Activity,
  BarChart3,
  Bell,
  Blocks,
  Box,
  Briefcase,
  CalendarClock,
  ChevronRight,
  CreditCard,
  FileCheck2,
  FileText,
  Globe,
  HelpCircle,
  Home,
  Image as ImageIcon,
  Layers,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Mail,
  Menu,
  MessageSquareQuote,
  Moon,
  Navigation,
  Newspaper,
  Orbit,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Settings,
  Shield,
  Sparkles,
  Sun,
  Tags,
  Target,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { AveriqoLogo } from '@/components/brand/AveriqoLogo';
import { useTheme } from '@/components/providers/AppProviders';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';
import { apiRequest } from '@/services/apiClient';
import { cn } from '@/lib/utils';

export interface SidebarNavItem {
  num: string;
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const ADMIN_SIDEBAR_ITEMS: SidebarNavItem[] = [
  { num: '01', label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { num: '02', label: 'Website Management', href: '/admin/pages', icon: Globe },
  { num: '03', label: 'Homepage Management', href: '/admin/homepage', icon: Home },
  { num: '04', label: 'Page Builder', href: '/admin/page-builder', icon: Blocks },
  { num: '05', label: 'Products', href: '/admin/products', icon: Box },
  { num: '06', label: 'Product Features', href: '/admin/product-features', icon: ListChecks },
  { num: '07', label: 'Product Pricing', href: '/admin/pricing', icon: CreditCard },
  { num: '08', label: 'Solutions', href: '/admin/solutions', icon: Layers },
  { num: '09', label: 'Demo Requests', href: '/admin/demos', icon: CalendarClock },
  { num: '10', label: 'Contact Enquiries', href: '/admin/enquiries', icon: Mail },
  { num: '11', label: 'Lead Management', href: '/admin/leads', icon: Target },
  { num: '12', label: 'Blog Management', href: '/admin/blog', icon: Newspaper },
  { num: '13', label: 'Categories and Tags', href: '/admin/taxonomy', icon: Tags },
  { num: '14', label: 'Case Studies', href: '/admin/case-studies', icon: FileCheck2 },
  { num: '15', label: 'Testimonials', href: '/admin/testimonials', icon: MessageSquareQuote },
  { num: '16', label: 'FAQs', href: '/admin/faqs', icon: HelpCircle },
  { num: '17', label: 'Product Updates', href: '/admin/updates', icon: Sparkles },
  { num: '18', label: 'Careers', href: '/admin/careers', icon: Briefcase },
  { num: '19', label: 'Job Applications', href: '/admin/applications', icon: FileText },
  { num: '20', label: 'Team Members', href: '/admin/team', icon: UserCheck },
  { num: '21', label: 'Media Library', href: '/admin/media', icon: ImageIcon },
  { num: '22', label: 'Navigation Management', href: '/admin/navigation', icon: Navigation },
  { num: '23', label: 'SEO Management', href: '/admin/seo', icon: Search },
  { num: '24', label: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
  { num: '25', label: 'Email Templates', href: '/admin/email-templates', icon: Mail },
  { num: '26', label: 'Users and Roles', href: '/admin/users', icon: Users },
  { num: '27', label: 'Activity Logs', href: '/admin/activity-logs', icon: Activity },
  { num: '28', label: 'Website Settings', href: '/admin/settings', icon: Settings },
  { num: '29', label: 'Three.js Settings', href: '/admin/threejs', icon: Orbit },
  { num: '30', label: 'Security Settings', href: '/admin/security', icon: Shield },
];

function AdminSidebarBody({
  pathname,
  collapsed,
  setCollapsed,
  setMobileOpen,
  logout,
}: {
  pathname: string;
  collapsed: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  setMobileOpen: React.Dispatch<React.SetStateAction<boolean>>;
  logout: () => Promise<void>;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between border-b border-slate-200 dark:border-white/10 px-4">
        <Link href="/admin" className="truncate">
          {collapsed ? (
            <span className="font-heading text-base font-bold text-[#635BFF] dark:text-[#00D4FF]">AQ</span>
          ) : (
            <AveriqoLogo />
          )}
        </Link>
        <button
          type="button"
          onClick={() => setCollapsed((p) => !p)}
          aria-label="Toggle sidebar"
          className="hidden lg:inline-flex rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10"
        >
          {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-0.5" aria-label="Admin Sidebar">
        {ADMIN_SIDEBAR_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              title={collapsed ? item.label : undefined}
              className={cn(
                'flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors',
                active
                  ? 'bg-[#635BFF] text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-[#A1ABC3] dark:hover:bg-[#151A2E] dark:hover:text-white'
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}

        <button
          type="button"
          onClick={() => void logout()}
          title="Logout"
          className="mt-2 flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/30 cursor-pointer"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </nav>
    </div>
  );
}

export default function AdminShell({
  title,
  description,
  actions,
  children,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const { user, loading, logout } = useAdminAuth();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [globalQuery, setGlobalQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);

  const { data: notifData } = useQuery({
    queryKey: ['admin-notifications'],
    queryFn: () =>
      apiRequest<{
        kpis?: { newLeads: number; demoRequests: number; jobApplications: number };
        widgets?: { recentEnquiries?: Array<{ _id: string; fullName: string; topic?: string; type: string }> };
      }>('/admin/dashboard?range=7d'),
    enabled: Boolean(user),
    staleTime: 30_000,
  });

  const matchingModules = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    if (!q) return [];
    return ADMIN_SIDEBAR_ITEMS.filter(
      (item) => item.label.toLowerCase().includes(q) || item.num.includes(q)
    ).slice(0, 6);
  }, [globalQuery]);

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-[#F7F8FC] dark:bg-[#080B16] flex items-center justify-center">
        <div className="space-y-3 text-center">
          <div className="h-8 w-8 mx-auto rounded-full border-2 border-[#635BFF] border-t-transparent animate-spin" />
          <p className="text-xs text-slate-500 dark:text-[#A1ABC3]">Verifying administrator session…</p>
        </div>
      </div>
    );
  }

  const currentItem = ADMIN_SIDEBAR_ITEMS.find((i) => i.href === pathname);

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-slate-900 dark:bg-[#080B16] dark:text-white flex">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          'hidden lg:block shrink-0 border-r border-slate-200 dark:border-white/10 bg-white dark:bg-[#0C1020] transition-all duration-200',
          collapsed ? 'w-[68px]' : 'w-64'
        )}
      >
        <div className="sticky top-0 h-screen">
          <AdminSidebarBody
            pathname={pathname}
            collapsed={collapsed}
            setCollapsed={setCollapsed}
            setMobileOpen={setMobileOpen}
            logout={logout}
          />
        </div>
      </aside>

      {/* Mobile Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <aside className="relative z-10 w-72 bg-white dark:bg-[#0C1020] h-full border-r border-slate-200 dark:border-white/10">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-4 rounded-lg p-1.5 text-slate-500"
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </button>
            <AdminSidebarBody
              pathname={pathname}
              collapsed={false}
              setCollapsed={setCollapsed}
              setMobileOpen={setMobileOpen}
              logout={logout}
            />
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 h-16 border-b border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#0C1020]/90 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden rounded-lg border border-slate-200 dark:border-white/10 p-2"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>

            <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500 dark:text-[#A1ABC3]">
              <Link href="/admin" className="hover:text-slate-900 dark:hover:text-white">
                Admin
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="font-medium text-slate-900 dark:text-white truncate">
                {currentItem?.label || title}
              </span>
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Global Search */}
            <div className="relative hidden md:block w-60">
              <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={globalQuery}
                onChange={(e) => setGlobalQuery(e.target.value)}
                placeholder="Jump to module…"
                className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#101426] pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-[#635BFF]"
              />
              {matchingModules.length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-1 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] shadow-xl py-1 z-50">
                  {matchingModules.map((m) => (
                    <button
                      key={m.href}
                      type="button"
                      onClick={() => {
                        setGlobalQuery('');
                        router.push(m.href);
                      }}
                      className="flex w-full items-center justify-between px-3 py-2 text-left text-xs hover:bg-slate-100 dark:hover:bg-[#151A2E]"
                    >
                      <span>{m.label}</span>
                      <span className="font-tech text-[10px] text-slate-400">{m.num}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-white/10 px-2.5 py-1.5 text-xs font-medium hover:bg-slate-50 dark:hover:bg-[#151A2E]"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>View Site</span>
            </Link>

            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((p) => !p)}
                aria-label="Notifications"
                className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-[#151A2E]"
              >
                <Bell className="h-4 w-4" />
                {(notifData?.kpis?.newLeads || 0) > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#635BFF] text-[10px] font-bold text-white">
                    {notifData?.kpis?.newLeads}
                  </span>
                )}
              </button>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-3 shadow-xl z-50">
                  <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-2">
                    <span className="text-xs font-semibold">Notification Centre</span>
                    <button
                      type="button"
                      onClick={() => setNotifOpen(false)}
                      className="text-xs text-slate-400 hover:text-white"
                    >
                      Close
                    </button>
                  </div>
                  <div className="mt-2 space-y-2 text-xs">
                    {(notifData?.widgets?.recentEnquiries || []).slice(0, 4).map((item) => (
                      <Link
                        key={item._id}
                        href="/admin/leads"
                        onClick={() => setNotifOpen(false)}
                        className="block rounded-lg p-2 hover:bg-slate-50 dark:hover:bg-[#151A2E]"
                      >
                        <p className="font-medium">{item.fullName}</p>
                        <p className="text-slate-500 dark:text-[#A1ABC3]">
                          {item.type} · {item.topic || 'Enquiry'}
                        </p>
                      </Link>
                    ))}
                    {(notifData?.widgets?.recentEnquiries || []).length === 0 && (
                      <p className="py-3 text-center text-slate-500">All caught up.</p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Theme */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-[#151A2E]"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* User Profile */}
            <div className="hidden sm:flex items-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 px-2.5 py-1">
              <div className="h-6 w-6 rounded-full bg-[#635BFF] text-white text-xs font-bold flex items-center justify-center">
                {user.name.slice(0, 1).toUpperCase()}
              </div>
              <div className="leading-tight">
                <p className="text-xs font-medium">{user.name}</p>
                <p className="text-[10px] text-slate-500 dark:text-[#A1ABC3]">{user.roleName}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="font-heading text-2xl font-bold tracking-tight">{title}</h1>
              {description && (
                <p className="mt-1 text-sm text-slate-600 dark:text-[#A1ABC3]">{description}</p>
              )}
            </div>
            {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
          </div>

          {children}
        </main>
      </div>
    </div>
  );
}
