'use client';

import React, { useMemo, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Edit, Trash2 } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import DataTable, { type ColumnDef } from '@/components/admin/DataTable';
import ConfirmModal from '@/components/admin/ConfirmModal';
import { apiRequest } from '@/services/apiClient';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

interface TeamRow {
  _id: string;
  name: string;
  role: string;
  department: string;
  bio: string;
  isLeadership: boolean;
}

export default function AdminTeamPage() {
  const qc = useQueryClient();
  const { toast } = useAdminAuth();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<TeamRow | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<TeamRow | null>(null);
  const [form, setForm] = useState({ name: '', role: '', department: 'Engineering', bio: '', isLeadership: false });

  const { data, isLoading } = useQuery({
    queryKey: ['admin-team'],
    queryFn: () => apiRequest<{ items: TeamRow[] }>('/admin/team'),
  });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      await apiRequest(`/admin/team/${editing._id}`, { method: 'PUT', body: form });
      toast('Team member updated.');
    } else {
      await apiRequest('/admin/team', { method: 'POST', body: form });
      toast('Team member added.');
    }
    setModalOpen(false);
    await qc.invalidateQueries({ queryKey: ['admin-team'] });
  };

  const columns = useMemo<ColumnDef<TeamRow>[]>(
    () => [
      { header: 'Name', accessorKey: 'name' },
      { header: 'Role', accessorKey: 'role' },
      { header: 'Department', accessorKey: 'department' },
      {
        header: 'Actions',
        id: 'actions',
        cell: ({ row }) => (
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => {
                const m = row.original;
                setEditing(m);
                setForm({
                  name: m.name,
                  role: m.role,
                  department: m.department,
                  bio: m.bio,
                  isLeadership: m.isLeadership,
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
      title="Team Members"
      description="Manage engineering leadership and product team directory."
      actions={
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setForm({ name: '', role: '', department: 'Engineering', bio: '', isLeadership: false });
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#635BFF] px-3.5 py-2 text-xs font-semibold text-white"
        >
          <Plus className="h-4 w-4" /> Add Member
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
            <h2 className="font-heading text-lg font-semibold">{editing ? 'Edit Member' : 'Add Team Member'}</h2>
            <input
              required
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
            />
            <input
              required
              placeholder="Role"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
            />
            <textarea
              rows={3}
              placeholder="Bio"
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 text-xs">
                Cancel
              </button>
              <button type="submit" className="rounded-lg bg-[#635BFF] px-4 py-2 text-xs font-semibold text-white">
                Save Member
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Remove Team Member"
        message={`Remove "${deleteTarget?.name}" from directory?`}
        onConfirm={async () => {
          if (!deleteTarget) return;
          await apiRequest(`/admin/team/${deleteTarget._id}`, { method: 'DELETE' });
          setDeleteTarget(null);
          toast('Removed.');
          await qc.invalidateQueries({ queryKey: ['admin-team'] });
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminShell>
  );
}
