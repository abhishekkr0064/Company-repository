'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import {
  Box,
  Building2,
  CalendarClock,
  CheckCircle2,
  Clock,
  FileText,
  Handshake,
  Mail,
  MessageSquareQuote,
  Newspaper,
  Plus,
  Star,
  Target,
  TrendingUp,
  Wrench,
} from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import { apiRequest } from '@/services/apiClient';

const COLORS = ['#635BFF', '#00D4FF', '#10B981', '#F59E0B', '#A855F7', '#EC4899'];

interface DashboardResponse {
  kpis: {
    totalProducts: number;
    publishedProducts: number;
    publishedServices?: number;
    totalCustomers?: number;
    activePartners?: number;
    totalReviews?: number;
    pendingReviews?: number;
    partnershipEnquiries?: number;
    totalEnquiries: number;
    newLeads: number;
    demoRequests: number;
    pendingFollowUps: number;
    convertedLeads: number;
    publishedBlogs: number;
    jobApplications: number;
    pageViews: number;
  };
  charts: {
    monthlyEnquiries: Array<{ month: string; enquiries: number; demos: number }>;
    productWiseLeads: Array<{ name: string; value: number }>;
    serviceWiseLeads?: Array<{ name: string; value: number }>;
    leadConversion: Array<{ stage: string; count: number }>;
    leadSources: Array<{ name: string; value: number }>;
    ratingDistribution?: Array<{ rating: string; count: number }>;
  };
  widgets: {
    recentEnquiries: Array<{ _id: string; fullName: string; email: string; type: string; status: string }>;
    upcomingDemos: Array<{
      _id: string;
      organizationName: string;
      productInterest: string;
      preferredDemoDate: string;
      preferredTime: string;
      demoStatus: string;
    }>;
    latestApplications: Array<{ _id: string; fullName: string; jobTitle: string; status: string }>;
    recentActivities: Array<{ _id: string; actorEmail: string; action: string; module: string; createdAt: string }>;
    pendingContent: Array<{ kind: string; title: string; slug: string }>;
  };
}

export default function AdminDashboardPage() {
  const [range, setRange] = useState('30d');
  const [customFrom, setCustomFrom] = useState('');
  const [customTo, setCustomTo] = useState('');

  const queryUrl =
    range === 'custom' && customFrom
      ? `/admin/dashboard?range=custom&from=${encodeURIComponent(customFrom)}&to=${encodeURIComponent(customTo)}`
      : `/admin/dashboard?range=${range}`;

  const { data, isLoading } = useQuery({
    queryKey: ['admin-dashboard', range, customFrom, customTo],
    queryFn: () => apiRequest<DashboardResponse>(queryUrl),
  });

  const k = data?.kpis;

  const kpiCards = [
    { label: 'Total Products', value: k?.totalProducts ?? 0, icon: Box, accent: 'text-[#635BFF]' },
    { label: 'Published Products', value: k?.publishedProducts ?? 0, icon: CheckCircle2, accent: 'text-emerald-500' },
    { label: 'Published Services', value: k?.publishedServices ?? 0, icon: Wrench, accent: 'text-indigo-500' },
    { label: 'Active Customers', value: k?.totalCustomers ?? 0, icon: Building2, accent: 'text-sky-500' },
    { label: 'Active Partners', value: k?.activePartners ?? 0, icon: Handshake, accent: 'text-teal-500' },
    { label: 'Total Reviews', value: k?.totalReviews ?? 0, icon: Star, accent: 'text-amber-500' },
    { label: 'Pending Reviews', value: k?.pendingReviews ?? 0, icon: MessageSquareQuote, accent: 'text-orange-500' },
    { label: 'Partner Enquiries', value: k?.partnershipEnquiries ?? 0, icon: Handshake, accent: 'text-violet-500' },
    { label: 'Total Enquiries', value: k?.totalEnquiries ?? 0, icon: Mail, accent: 'text-sky-500' },
    { label: 'New Leads', value: k?.newLeads ?? 0, icon: Target, accent: 'text-amber-500' },
    { label: 'Demo Requests', value: k?.demoRequests ?? 0, icon: CalendarClock, accent: 'text-indigo-500' },
    { label: 'Pending Follow-Ups', value: k?.pendingFollowUps ?? 0, icon: Clock, accent: 'text-orange-500' },
    { label: 'Converted Leads', value: k?.convertedLeads ?? 0, icon: TrendingUp, accent: 'text-emerald-500' },
    { label: 'Published Blogs', value: k?.publishedBlogs ?? 0, icon: Newspaper, accent: 'text-violet-500' },
    { label: 'Job Applications', value: k?.jobApplications ?? 0, icon: FileText, accent: 'text-cyan-500' },
  ];

  return (
    <AdminShell
      title="Executive Dashboard"
      description="Real-time operational metrics driven directly from MongoDB collections."
      actions={
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={range}
            onChange={(e) => setRange(e.target.value)}
            aria-label="Dashboard date range"
            className="rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#101426] px-3 py-2 text-xs font-medium"
          >
            <option value="today">Today</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="this_month">This Month</option>
            <option value="last_month">Last Month</option>
            <option value="custom">Custom Range</option>
          </select>
          {range === 'custom' && (
            <>
              <input
                type="date"
                value={customFrom}
                onChange={(e) => setCustomFrom(e.target.value)}
                className="rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#101426] px-2.5 py-1.5 text-xs"
              />
              <input
                type="date"
                value={customTo}
                onChange={(e) => setCustomTo(e.target.value)}
                className="rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#101426] px-2.5 py-1.5 text-xs"
              />
            </>
          )}
        </div>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500 dark:text-[#A1ABC3]">
                  {card.label}
                </span>
                <Icon className={`h-4 w-4 ${card.accent}`} />
              </div>
              <p className="mt-2 font-heading text-2xl font-bold tabular-nums">
                {isLoading ? '—' : card.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-5">
          <h2 className="font-heading text-sm font-semibold">Monthly Enquiries & Demo Requests</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data?.charts.monthlyEnquiries || []}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.15} />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Area type="monotone" dataKey="enquiries" stroke="#635BFF" fill="#635BFF" fillOpacity={0.2} />
                <Area type="monotone" dataKey="demos" stroke="#00D4FF" fill="#00D4FF" fillOpacity={0.2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-5">
          <h2 className="font-heading text-sm font-semibold">Lead Conversion Funnel</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.charts.leadConversion || []}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.15} />
                <XAxis dataKey="stage" tick={{ fontSize: 10 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#10B981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-5">
          <h2 className="font-heading text-sm font-semibold">Approved Review Rating Distribution</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.charts.ratingDistribution || []}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.15} />
                <XAxis dataKey="rating" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#F59E0B" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-5">
          <h2 className="font-heading text-sm font-semibold">Lead Sources & Traffic ({k?.pageViews ?? 0} views)</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data?.charts.leadSources || []}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={82}
                  label
                >
                  {(data?.charts.leadSources || []).map((_, idx) => (
                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-sm font-semibold">Recent Enquiries</h2>
            <Link href="/admin/leads" className="text-xs text-[#635BFF] dark:text-[#00D4FF]">
              View all
            </Link>
          </div>
          <div className="mt-3 space-y-2.5 text-xs">
            {(data?.widgets.recentEnquiries || []).map((item) => (
              <div key={item._id} className="flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-2">
                <div>
                  <p className="font-medium">{item.fullName}</p>
                  <p className="text-slate-500">{item.email}</p>
                </div>
                <span className="rounded bg-slate-100 dark:bg-white/10 px-2 py-0.5 text-[10px]">
                  {item.status}
                </span>
              </div>
            ))}
            {(data?.widgets.recentEnquiries || []).length === 0 && (
              <p className="text-slate-500 py-4 text-center">No enquiries logged yet.</p>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-sm font-semibold">Upcoming Demos</h2>
            <Link href="/admin/demos" className="text-xs text-[#635BFF] dark:text-[#00D4FF]">
              Manage
            </Link>
          </div>
          <div className="mt-3 space-y-2.5 text-xs">
            {(data?.widgets.upcomingDemos || []).map((d) => (
              <div key={d._id} className="flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-2">
                <div>
                  <p className="font-medium">{d.organizationName}</p>
                  <p className="text-slate-500">
                    {d.productInterest} · {d.preferredDemoDate} {d.preferredTime}
                  </p>
                </div>
                <span className="rounded bg-[#635BFF]/15 text-[#635BFF] dark:text-[#00D4FF] px-2 py-0.5 text-[10px]">
                  {d.demoStatus}
                </span>
              </div>
            ))}
            {(data?.widgets.upcomingDemos || []).length === 0 && (
              <p className="text-slate-500 py-4 text-center">No upcoming demos scheduled.</p>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-5 space-y-5">
          <div>
            <h2 className="font-heading text-sm font-semibold">Quick Actions</h2>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <Link href="/admin/hero-slider" className="flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/10 p-2.5 hover:border-[#635BFF]">
                <Plus className="h-3.5 w-3.5 text-[#635BFF]" /> Hero Slider
              </Link>
              <Link href="/admin/reviews" className="flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/10 p-2.5 hover:border-[#635BFF]">
                <Star className="h-3.5 w-3.5 text-amber-500" /> Moderate Reviews
              </Link>
              <Link href="/admin/services" className="flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/10 p-2.5 hover:border-[#635BFF]">
                <Wrench className="h-3.5 w-3.5 text-[#635BFF]" /> Services
              </Link>
              <Link href="/admin/partnership-enquiries" className="flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/10 p-2.5 hover:border-[#635BFF]">
                <Handshake className="h-3.5 w-3.5 text-[#10B981]" /> Partners
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-xs font-semibold uppercase tracking-wider text-slate-500">
              Latest Activity
            </h3>
            <div className="mt-2 space-y-1.5 text-xs">
              {(data?.widgets.recentActivities || []).slice(0, 4).map((act) => (
                <div key={act._id} className="flex justify-between text-slate-600 dark:text-[#A1ABC3]">
                  <span className="truncate">{act.action}</span>
                  <span className="text-[10px] opacity-70">{act.module}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
