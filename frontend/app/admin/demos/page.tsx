'use client';

import React, { useMemo, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Calendar, Edit } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import DataTable, { type ColumnDef } from '@/components/admin/DataTable';
import { apiRequest } from '@/services/apiClient';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

interface DemoRow {
  _id: string;
  referenceId: string;
  fullName: string;
  businessEmail: string;
  organizationName: string;
  productInterest: string;
  preferredDemoDate: string;
  preferredTime: string;
  timeZone: string;
  assignedSpecialist: string;
  meetingLink: string;
  demoStatus: string;
}

export default function AdminDemosPage() {
  const qc = useQueryClient();
  const { toast } = useAdminAuth();
  const [editing, setEditing] = useState<DemoRow | null>(null);
  const [form, setForm] = useState({
    preferredDemoDate: '',
    preferredTime: '',
    assignedSpecialist: '',
    meetingLink: '',
    demoStatus: 'Pending',
  });

  const { data, isLoading } = useQuery({
    queryKey: ['admin-demos'],
    queryFn: () => apiRequest<{ items: DemoRow[] }>('/admin/demos'),
  });

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    try {
      await apiRequest(`/admin/demos/${editing._id}`, { method: 'PUT', body: form });
      setEditing(null);
      toast('Demo schedule updated.');
      await qc.invalidateQueries({ queryKey: ['admin-demos'] });
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Conflict or error updating demo', 'error');
    }
  };

  const columns = useMemo<ColumnDef<DemoRow>[]>(
    () => [
      { header: 'Ref ID', accessorKey: 'referenceId' },
      {
        header: 'Prospect',
        accessorKey: 'fullName',
        cell: ({ row }) => (
          <div>
            <p className="font-medium">{row.original.fullName}</p>
            <p className="text-xs text-slate-500">{row.original.organizationName}</p>
          </div>
        ),
      },
      { header: 'Product', accessorKey: 'productInterest' },
      {
        header: 'Schedule',
        accessorKey: 'preferredDemoDate',
        cell: ({ row }) => (
          <span className="inline-flex items-center gap-1 text-xs">
            <Calendar className="h-3.5 w-3.5 text-[#00D4FF]" />
            {row.original.preferredDemoDate} {row.original.preferredTime}
          </span>
        ),
      },
      { header: 'Specialist', accessorKey: 'assignedSpecialist' },
      {
        header: 'Status',
        accessorKey: 'demoStatus',
        cell: ({ row }) => (
          <span className="rounded bg-[#635BFF]/15 text-[#635BFF] dark:text-[#00D4FF] px-2 py-0.5 text-xs">
            {row.original.demoStatus}
          </span>
        ),
      },
      {
        header: 'Actions',
        id: 'actions',
        cell: ({ row }) => (
          <button
            type="button"
            onClick={() => {
              const d = row.original;
              setEditing(d);
              setForm({
                preferredDemoDate: d.preferredDemoDate,
                preferredTime: d.preferredTime,
                assignedSpecialist: d.assignedSpecialist || 'Product Solutions Team',
                meetingLink: d.meetingLink || '',
                demoStatus: d.demoStatus,
              });
            }}
            className="inline-flex items-center gap-1 rounded border border-slate-200 dark:border-white/15 px-2.5 py-1 text-xs hover:border-[#635BFF]"
          >
            <Edit className="h-3 w-3" /> Schedule
          </button>
        ),
      },
    ],
    []
  );

  return (
    <AdminShell
      title="Demo Requests"
      description="Schedule walkthroughs, assign product specialists, detect slot conflicts, and track meeting links."
    >
      <DataTable data={data?.items || []} columns={columns} loading={isLoading} searchPlaceholder="Search demos..." />

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <form
            onSubmit={handleUpdate}
            className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-6 space-y-3"
          >
            <h2 className="font-heading text-lg font-semibold">
              Manage Demo — {editing.organizationName}
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Date</label>
                <input
                  type="date"
                  value={form.preferredDemoDate}
                  onChange={(e) => setForm({ ...form, preferredDemoDate: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Time</label>
                <input
                  type="time"
                  value={form.preferredTime}
                  onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Assigned Specialist</label>
              <input
                value={form.assignedSpecialist}
                onChange={(e) => setForm({ ...form, assignedSpecialist: e.target.value })}
                className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Meeting Link</label>
              <input
                placeholder="https://meet.google.com/..."
                value={form.meetingLink}
                onChange={(e) => setForm({ ...form, meetingLink: e.target.value })}
                className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Status</label>
              <select
                value={form.demoStatus}
                onChange={(e) => setForm({ ...form, demoStatus: e.target.value })}
                className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#080B16] px-3 py-2 text-sm"
              >
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Rescheduled">Rescheduled</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 text-xs">
                Cancel
              </button>
              <button type="submit" className="rounded-lg bg-[#635BFF] px-4 py-2 text-xs font-semibold text-white">
                Save Demo Schedule
              </button>
            </div>
          </form>
        </div>
      )}
    </AdminShell>
  );
}
