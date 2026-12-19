'use client';

import React, { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Trash2 } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import { apiRequest } from '@/services/apiClient';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

interface TaxonomyItem {
  _id: string;
  kind: 'category' | 'tag';
  name: string;
  slug: string;
  description: string;
}

export default function AdminTaxonomyPage() {
  const qc = useQueryClient();
  const { toast } = useAdminAuth();
  const [kind, setKind] = useState<'category' | 'tag'>('category');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const { data } = useQuery({
    queryKey: ['admin-taxonomy'],
    queryFn: () => apiRequest<{ items: TaxonomyItem[] }>('/admin/taxonomy'),
  });

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiRequest('/admin/taxonomy', {
      method: 'POST',
      body: { kind, name, description },
    });
    setName('');
    setDescription('');
    toast(`${kind} created.`);
    await qc.invalidateQueries({ queryKey: ['admin-taxonomy'] });
  };

  return (
    <AdminShell title="Categories and Tags" description="Organize blog posts and product updates by topic.">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleAdd}
          className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-5 space-y-3 h-fit"
        >
          <h2 className="font-heading text-base font-semibold">Add Taxonomy Term</h2>
          <select
            value={kind}
            onChange={(e) => setKind(e.target.value as 'category' | 'tag')}
            className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#080B16] px-3 py-2 text-sm"
          >
            <option value="category">Category</option>
            <option value="tag">Tag</option>
          </select>
          <input
            required
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
          />
          <textarea
            rows={2}
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#635BFF] py-2 text-xs font-semibold text-white"
          >
            <Plus className="h-4 w-4" /> Create Term
          </button>
        </form>

        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3 h-fit">
          {(data?.items || []).map((t) => (
            <div
              key={t._id}
              className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-4 flex items-start justify-between"
            >
              <div>
                <span className="font-tech text-[10px] uppercase text-[#00D4FF]">{t.kind}</span>
                <p className="font-heading text-sm font-semibold mt-0.5">{t.name}</p>
                <p className="text-xs text-slate-500 mt-1">{t.description}</p>
              </div>
              <button
                type="button"
                onClick={async () => {
                  await apiRequest(`/admin/taxonomy/${t._id}`, { method: 'DELETE' });
                  toast('Removed.');
                  await qc.invalidateQueries({ queryKey: ['admin-taxonomy'] });
                }}
                className="p-1 text-rose-500"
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
