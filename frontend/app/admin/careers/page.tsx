'use client';

import React, { useMemo, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Edit, Trash2 } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import DataTable, { type ColumnDef } from '@/components/admin/DataTable';
import ConfirmModal from '@/components/admin/ConfirmModal';
import { apiRequest } from '@/services/apiClient';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

interface JobRow {
  _id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  employmentType: string;
  summary: string;
  isOpen: boolean;
}

export default function AdminCareersPage() {
  const qc = useQueryClient();
  const { toast } = useAdminAuth();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<JobRow | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<JobRow | null>(null);
  const [form, setForm] = useState({
    title: '',
    slug: '',
    department: 'Engineering',
    location: 'Remote / Hybrid',
    employmentType: 'Full-Time',
    summary: '',
    isOpen: true,
  });

  const { data, isLoading } = useQuery({
    queryKey: ['admin-careers'],
    queryFn: () => apiRequest<{ items: JobRow[] }>('/admin/careers'),
  });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      await apiRequest(`/admin/careers/${editing._id}`, { method: 'PUT', body: form });
      toast('Job opening updated.');
    } else {
      await apiRequest('/admin/careers', { method: 'POST', body: form });
      toast('Job opening created.');
    }
    setModalOpen(false);
    await qc.invalidateQueries({ queryKey: ['admin-careers'] });
  };

  const columns = useMemo<ColumnDef<JobRow>[]>(
    () => [
      { header: 'Role Title', accessorKey: 'title' },
      { header: 'Department', accessorKey: 'department' },
      { header: 'Location', accessorKey: 'location' },
      {
        header: 'Status',
        accessorKey: 'isOpen',
        cell: ({ row }) => (row.original.isOpen ? 'Open' : 'Closed'),
      },
      {
        header: 'Actions',
        id: 'actions',
        cell: ({ row }) => (
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => {
                const j = row.original;
                setEditing(j);
                setForm({
                  title: j.title,
                  slug: j.slug,
                  department: j.department,
                  location: j.location,
                  employmentType: j.employmentType,
                  summary: j.summary,
                  isOpen: j.isOpen,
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
      title="Careers Management"
      description="Manage open engineering, product, and solutions positions."
      actions={
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setForm({
              title: '',
              slug: '',
              department: 'Engineering',
              location: 'Remote / Hybrid',
              employmentType: 'Full-Time',
              summary: '',
              isOpen: true,
            });
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#635BFF] px-3.5 py-2 text-xs font-semibold text-white"
        >
          <Plus className="h-4 w-4" /> Post Role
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
            <h2 className="font-heading text-lg font-semibold">{editing ? 'Edit Job Posting' : 'New Job Posting'}</h2>
            <input
              required
              placeholder="Job Title"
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
            <div className="grid grid-cols-2 gap-3">
              <input
                placeholder="Department"
                value={form.department}
                onChange={(e) => setForm({ ...form, department: e.target.value })}
                className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
              />
              <input
                placeholder="Location"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
              />
            </div>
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
                Save Position
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Job Posting"
        message={`Delete "${deleteTarget?.title}"?`}
        onConfirm={async () => {
          if (!deleteTarget) return;
          await apiRequest(`/admin/careers/${deleteTarget._id}`, { method: 'DELETE' });
          setDeleteTarget(null);
          toast('Job deleted.');
          await qc.invalidateQueries({ queryKey: ['admin-careers'] });
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminShell>
  );
}
