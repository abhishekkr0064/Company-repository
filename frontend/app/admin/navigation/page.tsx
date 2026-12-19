'use client';

import React, { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Save, Trash2 } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import { apiRequest } from '@/services/apiClient';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

interface NavItem {
  id: string;
  label: string;
  href: string;
  description?: string;
}

interface NavMenuDoc {
  location: string;
  items: NavItem[];
}

export default function AdminNavigationPage() {
  const qc = useQueryClient();
  const { toast } = useAdminAuth();
  const [location, setLocation] = useState('header');
  const [drafts, setDrafts] = useState<Record<string, NavItem[]>>({});

  const { data } = useQuery({
    queryKey: ['admin-navigation'],
    queryFn: () => apiRequest<{ items: NavMenuDoc[] }>('/admin/navigation'),
  });

  const items = drafts[location] ?? data?.items.find((m) => m.location === location)?.items ?? [];

  const setItems = (updater: (prev: NavItem[]) => NavItem[]) => {
    setDrafts((prev) => {
      const base = prev[location] ?? data?.items.find((m) => m.location === location)?.items ?? [];
      return { ...prev, [location]: updater(base) };
    });
  };

  const handleSave = async () => {
    await apiRequest(`/admin/navigation/${location}`, { method: 'PUT', body: { items } });
    toast(`Navigation "${location}" updated.`);
    await qc.invalidateQueries({ queryKey: ['admin-navigation'] });
  };

  return (
    <AdminShell
      title="Navigation Management"
      description="Customize header and footer navigation menus."
      actions={
        <div className="flex items-center gap-2">
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#101426] px-3 py-2 text-xs"
          >
            <option value="header">Header Navigation</option>
            <option value="footer_company">Footer Company</option>
            <option value="footer_resources">Footer Resources</option>
          </select>
          <button
            type="button"
            onClick={() => void handleSave()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#635BFF] px-3.5 py-2 text-xs font-semibold text-white"
          >
            <Save className="h-3.5 w-3.5" /> Save Menu
          </button>
        </div>
      }
    >
      <div className="max-w-3xl space-y-3">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-3.5"
          >
            <input
              value={item.label}
              onChange={(e) =>
                setItems((prev) => prev.map((it, i) => (i === idx ? { ...it, label: e.target.value } : it)))
              }
              placeholder="Label"
              className="sm:col-span-4 rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-1.5 text-sm"
            />
            <input
              value={item.href}
              onChange={(e) =>
                setItems((prev) => prev.map((it, i) => (i === idx ? { ...it, href: e.target.value } : it)))
              }
              placeholder="/path"
              className="sm:col-span-7 rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-1.5 text-sm font-mono"
            />
            <button
              type="button"
              onClick={() => setItems((prev) => prev.filter((_, i) => i !== idx))}
              className="sm:col-span-1 text-rose-500 justify-self-end"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() =>
            setItems((prev) => [
              ...prev,
              { id: `nav-${Date.now()}`, label: 'New Link', href: '/products' },
            ])
          }
          className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-300 dark:border-white/20 px-4 py-2 text-xs font-medium"
        >
          <Plus className="h-3.5 w-3.5" /> Add Menu Link
        </button>
      </div>
    </AdminShell>
  );
}
