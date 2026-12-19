'use client';

import React, { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Save } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import { apiRequest } from '@/services/apiClient';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

interface TemplateItem {
  _id: string;
  key: string;
  name: string;
  subject: string;
  htmlBody: string;
  variables: string[];
}

export default function AdminEmailTemplatesPage() {
  const qc = useQueryClient();
  const { toast } = useAdminAuth();
  const [selected, setSelected] = useState<TemplateItem | null>(null);

  const { data } = useQuery({
    queryKey: ['admin-email-templates'],
    queryFn: () => apiRequest<{ items: TemplateItem[] }>('/admin/email-templates'),
  });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    await apiRequest('/admin/email-templates', { method: 'POST', body: selected });
    toast('Email template saved.');
    await qc.invalidateQueries({ queryKey: ['admin-email-templates'] });
  };

  const active = selected || data?.items?.[0] || null;

  return (
    <AdminShell title="Email Templates" description="Customize automated transactional emails sent for demos, enquiries, careers, and resets.">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4 space-y-2">
          {(data?.items || []).map((tpl) => (
            <button
              key={tpl.key}
              type="button"
              onClick={() => setSelected(tpl)}
              className={`w-full text-left rounded-xl border p-4 transition-colors ${
                active?.key === tpl.key
                  ? 'border-[#635BFF] bg-[#635BFF]/10'
                  : 'border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426]'
              }`}
            >
              <p className="font-heading text-sm font-semibold">{tpl.name}</p>
              <p className="font-mono text-[11px] text-slate-500 mt-0.5">{tpl.key}</p>
            </button>
          ))}
        </div>

        {active && (
          <form
            onSubmit={handleSave}
            className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-6 space-y-4"
          >
            <div>
              <label className="block text-xs font-medium mb-1">Subject Line</label>
              <input
                value={active.subject}
                onChange={(e) => setSelected({ ...active, subject: e.target.value })}
                className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">HTML Body</label>
              <textarea
                rows={8}
                value={active.htmlBody}
                onChange={(e) => setSelected({ ...active, htmlBody: e.target.value })}
                className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-xs font-mono"
              />
            </div>
            <p className="text-xs text-slate-500">
              Available variables: {(active.variables || []).map((v) => `{{${v}}}`).join(', ')}
            </p>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#635BFF] px-4 py-2 text-xs font-semibold text-white"
            >
              <Save className="h-3.5 w-3.5" /> Save Template
            </button>
          </form>
        )}
      </div>
    </AdminShell>
  );
}
