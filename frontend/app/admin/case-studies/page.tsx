'use client';

import React, { useMemo, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Edit, Trash2 } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import DataTable, { type ColumnDef } from '@/components/admin/DataTable';
import ConfirmModal from '@/components/admin/ConfirmModal';
import { apiRequest } from '@/services/apiClient';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

interface CaseStudyRow {
  _id: string;
  slug: string;
  title: string;
  organization: string;
  industry: string;
  productSlug: string;
  summary: string;
  approved: boolean;
  status: string;
}

export default function AdminCaseStudiesPage() {
  const qc = useQueryClient();
  const { toast } = useAdminAuth();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CaseStudyRow | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<CaseStudyRow | null>(null);
  const [form, setForm] = useState({
    title: '',
    slug: '',
    organization: '',
    industry: '',
    productSlug: 'scholastica-erp',
    summary: '',
    approved: true,
    status: 'published',
  });

  const { data, isLoading } = useQuery({
    queryKey: ['admin-case-studies'],
    queryFn: () => apiRequest<{ items: CaseStudyRow[] }>('/admin/case-studies'),
  });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      await apiRequest(`/admin/case-studies/${editing._id}`, { method: 'PUT', body: form });
      toast('Case study updated.');
    } else {
      await apiRequest('/admin/case-studies', { method: 'POST', body: form });
      toast('Case study created.');
    }
    setModalOpen(false);
    await qc.invalidateQueries({ queryKey: ['admin-case-studies'] });
  };

  const columns = useMemo<ColumnDef<CaseStudyRow>[]>(
    () => [
      { header: 'Title', accessorKey: 'title' },
      { header: 'Organization', accessorKey: 'organization' },
      { header: 'Industry', accessorKey: 'industry' },
      { header: 'Product', accessorKey: 'productSlug' },
      {
        header: 'Approved',
        accessorKey: 'approved',
        cell: ({ row }) => (row.original.approved ? 'Yes' : 'Pending'),
      },
      {
        header: 'Actions',
        id: 'actions',
        cell: ({ row }) => (
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => {
                const c = row.original;
                setEditing(c);
                setForm({
                  title: c.title,
                  slug: c.slug,
                  organization: c.organization,
                  industry: c.industry,
                  productSlug: c.productSlug,
                  summary: c.summary,
                  approved: c.approved,
                  status: c.status,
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
      title="Case Studies"
      description="Publish verified customer deployment stories."
      actions={
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setForm({
              title: '',
              slug: '',
              organization: '',
              industry: '',
              productSlug: 'scholastica-erp',
              summary: '',
              approved: true,
              status: 'published',
            });
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#635BFF] px-3.5 py-2 text-xs font-semibold text-white"
        >
          <Plus className="h-4 w-4" /> Add Case Study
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
            <h2 className="font-heading text-lg font-semibold">{editing ? 'Edit Case Study' : 'New Case Study'}</h2>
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
              placeholder="Organization"
              value={form.organization}
              onChange={(e) => setForm({ ...form, organization: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
            />
            <input
              required
              placeholder="Industry"
              value={form.industry}
              onChange={(e) => setForm({ ...form, industry: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
            />
            <textarea
              rows={3}
              required
              placeholder="Summary"
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 text-xs">
                Cancel
              </button>
              <button type="submit" className="rounded-lg bg-[#635BFF] px-4 py-2 text-xs font-semibold text-white">
                Save
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Case Study"
        message={`Delete "${deleteTarget?.title}"?`}
        onConfirm={async () => {
          if (!deleteTarget) return;
          await apiRequest(`/admin/case-studies/${deleteTarget._id}`, { method: 'DELETE' });
          setDeleteTarget(null);
          toast('Deleted.');
          await qc.invalidateQueries({ queryKey: ['admin-case-studies'] });
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminShell>
  );
}
