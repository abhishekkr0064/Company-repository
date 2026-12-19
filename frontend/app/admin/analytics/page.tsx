'use client';

import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Save } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import { apiRequest } from '@/services/apiClient';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

interface AnalyticsData {
  config: {
    ga4MeasurementId?: string;
    gtmContainerId?: string;
    gscVerificationCode?: string;
    enableTracking?: boolean;
  };
  totalEvents: number;
  topPages: Array<{ path: string; views: number }>;
  productInterest: Array<{ product: string; count: number }>;
}

export default function AdminAnalyticsPage() {
  const { toast } = useAdminAuth();
  const { data } = useQuery({
    queryKey: ['admin-analytics'],
    queryFn: () => apiRequest<AnalyticsData>('/admin/analytics'),
  });

  const [ga4Draft, setGa4] = useState<string | null>(null);
  const [gtmDraft, setGtm] = useState<string | null>(null);
  const [gscDraft, setGsc] = useState<string | null>(null);

  const ga4 = ga4Draft ?? data?.config?.ga4MeasurementId ?? '';
  const gtm = gtmDraft ?? data?.config?.gtmContainerId ?? '';
  const gsc = gscDraft ?? data?.config?.gscVerificationCode ?? '';

  const saveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiRequest('/admin/settings', {
      method: 'PUT',
      body: {
        analytics: {
          ga4MeasurementId: ga4,
          gtmContainerId: gtm,
          gscVerificationCode: gsc,
          enableTracking: true,
        },
      },
    });
    toast('Analytics integrations updated.');
  };

  return (
    <AdminShell
      title="Analytics & Integrations"
      description="Monitor real traffic events and configure Google Analytics 4, Tag Manager, and Search Console."
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={saveConfig}
          className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-5 space-y-3 h-fit"
        >
          <h2 className="font-heading text-base font-semibold">Google Tracking Integrations</h2>
          <div>
            <label className="block text-xs font-medium mb-1">GA4 Measurement ID</label>
            <input
              placeholder="G-XXXXXXXXXX"
              value={ga4}
              onChange={(e) => setGa4(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">GTM Container ID</label>
            <input
              placeholder="GTM-XXXXXXX"
              value={gtm}
              onChange={(e) => setGtm(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1">Google Search Console Verification</label>
            <input
              placeholder="google-site-verification token"
              value={gsc}
              onChange={(e) => setGsc(e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm font-mono"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#635BFF] px-4 py-2 text-xs font-semibold text-white"
          >
            <Save className="h-3.5 w-3.5" /> Save Tracking IDs
          </button>
        </form>

        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-5">
            <h3 className="font-heading text-sm font-semibold">
              Recorded Traffic Events ({data?.totalEvents ?? 0})
            </h3>
            <div className="mt-3 space-y-2 text-xs">
              {(data?.topPages || []).map((p) => (
                <div key={p.path} className="flex justify-between border-b border-slate-100 dark:border-white/5 pb-1.5">
                  <span className="font-mono">{p.path}</span>
                  <span className="font-semibold tabular-nums">{p.views} views</span>
                </div>
              ))}
              {(data?.topPages || []).length === 0 && (
                <p className="text-slate-500">Page views will appear as visitors browse public pages.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
