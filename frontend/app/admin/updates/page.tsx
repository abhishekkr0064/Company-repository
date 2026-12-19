'use client';

import React, { useMemo, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Edit, Trash2 } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import DataTable, { type ColumnDef } from '@/components/admin/DataTable';
import ConfirmModal from '@/components/admin/ConfirmModal';
import { apiRequest } from '@/services/apiClient';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

interface UpdateRow {
  _id: string;
  productSlug: string;
  productName: string;
  version: string;
  title: string;
  category: string;
  date: string;
  summary: string;
}

export default function AdminUpdatesPage() {
  const qc = useQueryClient();
  const { toast } = useAdminAuth();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<UpdateRow | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<UpdateRow | null>(null);
  const [form, setForm] = useState({
    productSlug: 'scholastica-erp',
    productName: 'Scholastica ERP',
    version: 'v2.5',
    title: '',
    category: 'Feature Release',
    date: new Date().toISOString().slice(0, 10),
    summary: '',
  });

  const { data, isLoading } = useQuery({
    queryKey: ['admin-updates'],
    queryFn: () => apiRequest<{ items: UpdateRow[] }>('/admin/updates'),
  });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      await apiRequest(`/admin/updates/${editing._id}`, { method: 'PUT', body: form });
      toast('Release note updated.');
    } else {
      await apiRequest('/admin/updates', { method: 'POST', body: form });
      toast('Release note published.');
    }
    setModalOpen(false);
    await qc.invalidateQueries({ queryKey: ['admin-updates'] });
  };

  const columns = useMemo<ColumnDef<UpdateRow>[]>(
    () => [
      { header: 'Product', accessorKey: 'productName' },
      { header: 'Version', accessorKey: 'version' },
      { header: 'Title', accessorKey: 'title' },
      { header: 'Date', accessorKey: 'date' },
      {
        header: 'Actions',
        id: 'actions',
        cell: ({ row }) => (
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => {
                const u = row.original;
                setEditing(u);
                setForm({
                  productSlug: u.productSlug,
                  productName: u.productName,
                  version: u.version,
                  title: u.title,
                  category: u.category,
                  date: u.date,
                  summary: u.summary,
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
      title="Product Updates"
      description="Publish platform release notes and changelog highlights."
      actions={
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setForm({
              productSlug: 'scholastica-erp',
              productName: 'Scholastica ERP',
              version: 'v2.5',
              title: '',
              category: 'Feature Release',
              date: new Date().toISOString().slice(0, 10),
              summary: '',
            });
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#635BFF] px-3.5 py-2 text-xs font-semibold text-white"
        >
          <Plus className="h-4 w-4" /> Publish Update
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
            <h2 className="font-heading text-lg font-semibold">{editing ? 'Edit Release' : 'New Release Update'}</h2>
            <select
              value={form.productSlug}
              onChange={(e) =>
                setForm({
                  ...form,
                  productSlug: e.target.value,
                  productName: e.target.value === 'workventory' ? 'Workventory' : 'Scholastica ERP',
                })
              }
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#080B16] px-3 py-2 text-sm"
            >
              <option value="scholastica-erp">Scholastica ERP</option>
              <option value="workventory">Workventory</option>
            </select>
            <input
              required
              placeholder="Release Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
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
                Save Update
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Release Update"
        message={`Delete "${deleteTarget?.title}"?`}
        onConfirm={async () => {
          if (!deleteTarget) return;
          await apiRequest(`/admin/updates/${deleteTarget._id}`, { method: 'DELETE' });
          setDeleteTarget(null);
          toast('Deleted.');
          await qc.invalidateQueries({ queryKey: ['admin-updates'] });
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminShell>
  );
}
