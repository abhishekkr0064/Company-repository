'use client';

import React, { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Save } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import { apiRequest } from '@/lib/api/client';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

interface SiteSettings {
  companyName: string;
  tagline: string;
  supportEmail: string;
  phone: string;
  address: string;
  maintenanceMode: boolean;
  maintenanceMessage: string;
  smtp: {
    host: string;
    port: number;
    user: string;
    pass: string;
    from: string;
    secure: boolean;
  };
}

export default function AdminSettingsPage() {
  const { toast } = useAdminAuth();
  const { data } = useQuery({
    queryKey: ['admin-settings'],
    queryFn: () => apiRequest<SiteSettings>('/admin/settings'),
  });

  const [form, setForm] = useState<SiteSettings | null>(null);

  useEffect(() => {
    if (data) setForm(data);
  }, [data]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    await apiRequest('/admin/settings', { method: 'PUT', body: form });
    toast('Website and SMTP settings updated.');
  };

  return (
    <AdminShell
      title="Website Settings"
      description="Manage company branding, contact channels, maintenance mode, and SMTP mail delivery."
    >
      {!form ? (
        <div className="h-48 rounded-xl bg-slate-200/40 dark:bg-white/5 animate-pulse" />
      ) : (
        <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-6 space-y-4">
            <h2 className="font-heading text-base font-semibold">Company Identity</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1">Company Name</label>
                <input
                  value={form.companyName || ''}
                  onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Tagline</label>
                <input
                  value={form.tagline || ''}
                  onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Support Email</label>
                <input
                  value={form.supportEmail || ''}
                  onChange={(e) => setForm({ ...form, supportEmail: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Phone</label>
                <input
                  value={form.phone || ''}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
                />
              </div>
            </div>
            <label className="flex items-center gap-2 text-xs font-medium pt-2 cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(form.maintenanceMode)}
                onChange={(e) => setForm({ ...form, maintenanceMode: e.target.checked })}
              />
              <span>Enable Maintenance Mode Banner</span>
            </label>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-6 space-y-4">
            <h2 className="font-heading text-base font-semibold">SMTP Email Configuration</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                placeholder="SMTP Host (e.g. smtp.resend.com)"
                value={form.smtp?.host || ''}
                onChange={(e) => setForm({ ...form, smtp: { ...form.smtp, host: e.target.value } })}
                className="rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
              />
              <input
                type="number"
                placeholder="SMTP Port (587)"
                value={form.smtp?.port || 587}
                onChange={(e) =>
                  setForm({ ...form, smtp: { ...form.smtp, port: Number(e.target.value) } })
                }
                className="rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
              />
              <input
                placeholder="SMTP Username"
                value={form.smtp?.user || ''}
                onChange={(e) => setForm({ ...form, smtp: { ...form.smtp, user: e.target.value } })}
                className="rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
              />
              <input
                type="password"
                placeholder="SMTP Password / API Key"
                value={form.smtp?.pass || ''}
                onChange={(e) => setForm({ ...form, smtp: { ...form.smtp, pass: e.target.value } })}
                className="rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-[#635BFF] px-5 py-2.5 text-sm font-semibold text-white"
          >
            <Save className="h-4 w-4" /> Save Website Settings
          </button>
        </form>
      )}
    </AdminShell>
  );
}
