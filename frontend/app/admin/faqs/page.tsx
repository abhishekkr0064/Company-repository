'use client';

import React, { useMemo, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Edit, Trash2 } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import DataTable, { type ColumnDef } from '@/components/admin/DataTable';
import ConfirmModal from '@/components/admin/ConfirmModal';
import { apiRequest } from '@/services/apiClient';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

interface FaqRow {
  _id: string;
  category: string;
  question: string;
  answer: string;
  sortOrder: number;
}

export default function AdminFaqsPage() {
  const qc = useQueryClient();
  const { toast } = useAdminAuth();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<FaqRow | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<FaqRow | null>(null);
  const [form, setForm] = useState({ category: 'General', question: '', answer: '', sortOrder: 0 });

  const { data, isLoading } = useQuery({
    queryKey: ['admin-faqs'],
    queryFn: () => apiRequest<{ items: FaqRow[] }>('/admin/faqs'),
  });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      await apiRequest(`/admin/faqs/${editing._id}`, { method: 'PUT', body: form });
      toast('FAQ updated.');
    } else {
      await apiRequest('/admin/faqs', { method: 'POST', body: form });
      toast('FAQ created.');
    }
    setModalOpen(false);
    await qc.invalidateQueries({ queryKey: ['admin-faqs'] });
  };

  const columns = useMemo<ColumnDef<FaqRow>[]>(
    () => [
      { header: 'Category', accessorKey: 'category' },
      { header: 'Question', accessorKey: 'question' },
      {
        header: 'Actions',
        id: 'actions',
        cell: ({ row }) => (
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => {
                const f = row.original;
                setEditing(f);
                setForm({ category: f.category, question: f.question, answer: f.answer, sortOrder: f.sortOrder });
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
      title="FAQs Management"
      description="Maintain frequently asked questions for Scholastica ERP, Workventory, and AVERIQO."
      actions={
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setForm({ category: 'General', question: '', answer: '', sortOrder: 0 });
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#635BFF] px-3.5 py-2 text-xs font-semibold text-white"
        >
          <Plus className="h-4 w-4" /> Add FAQ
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
            <h2 className="font-heading text-lg font-semibold">{editing ? 'Edit FAQ' : 'Add FAQ'}</h2>
            <input
              required
              placeholder="Category"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
            />
            <input
              required
              placeholder="Question"
              value={form.question}
              onChange={(e) => setForm({ ...form, question: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
            />
            <textarea
              rows={4}
              required
              placeholder="Answer"
              value={form.answer}
              onChange={(e) => setForm({ ...form, answer: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 text-xs">
                Cancel
              </button>
              <button type="submit" className="rounded-lg bg-[#635BFF] px-4 py-2 text-xs font-semibold text-white">
                Save FAQ
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete FAQ"
        message={`Delete "${deleteTarget?.question}"?`}
        onConfirm={async () => {
          if (!deleteTarget) return;
          await apiRequest(`/admin/faqs/${deleteTarget._id}`, { method: 'DELETE' });
          setDeleteTarget(null);
          toast('FAQ deleted.');
          await qc.invalidateQueries({ queryKey: ['admin-faqs'] });
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminShell>
  );
}
