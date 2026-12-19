'use client';

import React, { useMemo, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Edit, Trash2 } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import DataTable, { type ColumnDef } from '@/components/admin/DataTable';
import ConfirmModal from '@/components/admin/ConfirmModal';
import { apiRequest } from '@/services/apiClient';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

interface SolutionRow {
  _id: string;
  slug: string;
  title: string;
  eyebrow: string;
  headline: string;
  description: string;
  relatedProductSlug: string;
  status: string;
}

export default function AdminSolutionsPage() {
  const qc = useQueryClient();
  const { toast } = useAdminAuth();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<SolutionRow | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<SolutionRow | null>(null);

  const [form, setForm] = useState({
    title: '',
    slug: '',
    eyebrow: '',
    headline: '',
    description: '',
    relatedProductSlug: 'scholastica-erp',
    status: 'published',
  });

  const { data, isLoading } = useQuery({
    queryKey: ['admin-solutions'],
    queryFn: () => apiRequest<{ items: SolutionRow[] }>('/admin/solutions'),
  });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      await apiRequest(`/admin/solutions/${editing._id}`, { method: 'PUT', body: form });
      toast('Solution updated.');
    } else {
      await apiRequest('/admin/solutions', { method: 'POST', body: form });
      toast('Solution created.');
    }
    setModalOpen(false);
    await qc.invalidateQueries({ queryKey: ['admin-solutions'] });
  };

  const columns = useMemo<ColumnDef<SolutionRow>[]>(
    () => [
      { header: 'Title', accessorKey: 'title' },
      { header: 'Slug', accessorKey: 'slug' },
      { header: 'Linked Product', accessorKey: 'relatedProductSlug' },
      { header: 'Status', accessorKey: 'status' },
      {
        header: 'Actions',
        id: 'actions',
        cell: ({ row }) => (
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => {
                const s = row.original;
                setEditing(s);
                setForm({
                  title: s.title,
                  slug: s.slug,
                  eyebrow: s.eyebrow || '',
                  headline: s.headline,
                  description: s.description,
                  relatedProductSlug: s.relatedProductSlug || '',
                  status: s.status || 'published',
                });
                setModalOpen(true);
              }}
              className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-white/10"
            >
              <Edit className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setDeleteTarget(row.original)}
              className="p-1.5 rounded text-rose-500 hover:bg-rose-500/10"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ),
      },
    ],
    []
  );

  return (
    <AdminShell
      title="Solutions Management"
      description="Configure vertical industry solutions mapped to Scholastica ERP and Workventory."
      actions={
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setForm({
              title: '',
              slug: '',
              eyebrow: '',
              headline: '',
              description: '',
              relatedProductSlug: 'scholastica-erp',
              status: 'published',
            });
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#635BFF] px-3.5 py-2 text-xs font-semibold text-white"
        >
          <Plus className="h-4 w-4" /> Add Solution
        </button>
      }
    >
      <DataTable data={data?.items || []} columns={columns} loading={isLoading} />

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <form
            onSubmit={handleSave}
            className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-6 space-y-3"
          >
            <h2 className="font-heading text-lg font-semibold">{editing ? 'Edit Solution' : 'New Solution'}</h2>
            <input
              required
              placeholder="Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
            />
            <input
              required
              placeholder="Slug"
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm font-mono"
            />
            <input
              required
              placeholder="Headline"
              value={form.headline}
              onChange={(e) => setForm({ ...form, headline: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
            />
            <textarea
              rows={3}
              required
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 text-xs">
                Cancel
              </button>
              <button type="submit" className="rounded-lg bg-[#635BFF] px-4 py-2 text-xs font-semibold text-white">
                Save Solution
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Solution"
        message={`Delete "${deleteTarget?.title}"?`}
        onConfirm={async () => {
          if (!deleteTarget) return;
          await apiRequest(`/admin/solutions/${deleteTarget._id}`, { method: 'DELETE' });
          setDeleteTarget(null);
          toast('Solution deleted.');
          await qc.invalidateQueries({ queryKey: ['admin-solutions'] });
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminShell>
  );
}
