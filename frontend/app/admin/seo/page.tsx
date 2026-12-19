'use client';

import React, { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Trash2 } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import { apiRequest } from '@/services/apiClient';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

interface SeoRow {
  _id: string;
  path: string;
  title: string;
  description: string;
  robots: string;
}

export default function AdminSeoPage() {
  const qc = useQueryClient();
  const { toast } = useAdminAuth();
  const [form, setForm] = useState({
    path: '/',
    title: '',
    description: '',
    robots: 'index, follow',
  });

  const { data } = useQuery({
    queryKey: ['admin-seo'],
    queryFn: () => apiRequest<{ items: SeoRow[] }>('/admin/seo'),
  });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiRequest('/admin/seo', { method: 'POST', body: form });
    toast(`SEO metadata saved for ${form.path}`);
    await qc.invalidateQueries({ queryKey: ['admin-seo'] });
  };

  return (
    <AdminShell title="SEO Management" description="Configure per-route meta titles, descriptions, canonical paths, and robots directives.">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleSave}
          className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-5 space-y-3 h-fit"
        >
          <h2 className="font-heading text-base font-semibold">Upsert Route Metadata</h2>
          <input
            required
            placeholder="/products/scholastica-erp"
            value={form.path}
            onChange={(e) => setForm({ ...form, path: e.target.value })}
            className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm font-mono"
          />
          <input
            required
            placeholder="Meta Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
          />
          <textarea
            rows={3}
            required
            placeholder="Meta Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
          />
          <select
            value={form.robots}
            onChange={(e) => setForm({ ...form, robots: e.target.value })}
            className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#080B16] px-3 py-2 text-sm"
          >
            <option value="index, follow">index, follow</option>
            <option value="noindex, nofollow">noindex, nofollow</option>
          </select>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#635BFF] py-2 text-xs font-semibold text-white"
          >
            <Plus className="h-4 w-4" /> Save SEO Entry
          </button>
        </form>

        <div className="lg:col-span-7 space-y-3">
          {(data?.items || []).map((row) => (
            <div
              key={row._id}
              onClick={() =>
                setForm({ path: row.path, title: row.title, description: row.description, robots: row.robots })
              }
              className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-4 flex items-start justify-between gap-3 cursor-pointer hover:border-[#635BFF]"
            >
              <div>
                <p className="font-mono text-xs text-[#635BFF] dark:text-[#00D4FF]">{row.path}</p>
                <p className="font-heading text-sm font-semibold mt-1">{row.title}</p>
                <p className="text-xs text-slate-500 mt-1">{row.description}</p>
              </div>
              <button
                type="button"
                onClick={async (e) => {
                  e.stopPropagation();
                  await apiRequest(`/admin/seo/${row._id}`, { method: 'DELETE' });
                  toast('SEO entry deleted.');
                  await qc.invalidateQueries({ queryKey: ['admin-seo'] });
                }}
                className="text-rose-500 p-1"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
