'use client';

import React, { useMemo, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Edit, Trash2 } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import DataTable, { type ColumnDef } from '@/components/admin/DataTable';
import ConfirmModal from '@/components/admin/ConfirmModal';
import { apiRequest } from '@/services/apiClient';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

interface TestimonialRow {
  _id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  organization: string;
  productName: string;
  verified: boolean;
}

export default function AdminTestimonialsPage() {
  const qc = useQueryClient();
  const { toast } = useAdminAuth();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<TestimonialRow | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<TestimonialRow | null>(null);
  const [form, setForm] = useState({
    quote: '',
    authorName: '',
    authorRole: '',
    organization: '',
    productName: 'Scholastica ERP',
    verified: true,
  });

  const { data, isLoading } = useQuery({
    queryKey: ['admin-testimonials'],
    queryFn: () => apiRequest<{ items: TestimonialRow[] }>('/admin/testimonials'),
  });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      await apiRequest(`/admin/testimonials/${editing._id}`, { method: 'PUT', body: form });
      toast('Testimonial updated.');
    } else {
      await apiRequest('/admin/testimonials', { method: 'POST', body: form });
      toast('Testimonial created.');
    }
    setModalOpen(false);
    await qc.invalidateQueries({ queryKey: ['admin-testimonials'] });
  };

  const columns = useMemo<ColumnDef<TestimonialRow>[]>(
    () => [
      { header: 'Author', accessorKey: 'authorName' },
      { header: 'Organization', accessorKey: 'organization' },
      { header: 'Product', accessorKey: 'productName' },
      {
        header: 'Verified',
        accessorKey: 'verified',
        cell: ({ row }) => (row.original.verified ? 'Verified' : 'Unverified'),
      },
      {
        header: 'Actions',
        id: 'actions',
        cell: ({ row }) => (
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => {
                const t = row.original;
                setEditing(t);
                setForm({
                  quote: t.quote,
                  authorName: t.authorName,
                  authorRole: t.authorRole,
                  organization: t.organization,
                  productName: t.productName,
                  verified: t.verified,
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
      title="Testimonials"
      description="Manage verified client quotes displayed on product and home pages."
      actions={
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setForm({
              quote: '',
              authorName: '',
              authorRole: '',
              organization: '',
              productName: 'Scholastica ERP',
              verified: true,
            });
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#635BFF] px-3.5 py-2 text-xs font-semibold text-white"
        >
          <Plus className="h-4 w-4" /> Add Testimonial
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
            <h2 className="font-heading text-lg font-semibold">{editing ? 'Edit Testimonial' : 'Add Testimonial'}</h2>
            <textarea
              rows={3}
              required
              placeholder="Customer quote"
              value={form.quote}
              onChange={(e) => setForm({ ...form, quote: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
            />
            <input
              required
              placeholder="Author Name"
              value={form.authorName}
              onChange={(e) => setForm({ ...form, authorName: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
            />
            <input
              placeholder="Role & Organization"
              value={form.organization}
              onChange={(e) => setForm({ ...form, organization: e.target.value })}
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
        title="Delete Testimonial"
        message="Remove this testimonial?"
        onConfirm={async () => {
          if (!deleteTarget) return;
          await apiRequest(`/admin/testimonials/${deleteTarget._id}`, { method: 'DELETE' });
          setDeleteTarget(null);
          toast('Deleted.');
          await qc.invalidateQueries({ queryKey: ['admin-testimonials'] });
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminShell>
  );
}
