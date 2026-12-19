'use client';

import React, { useCallback, useMemo, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import AdminShell from '@/components/admin/AdminShell';
import DataTable, { type ColumnDef } from '@/components/admin/DataTable';
import { apiRequest } from '@/services/apiClient';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

interface EnquiryRow {
  _id: string;
  referenceId: string;
  type: string;
  fullName: string;
  email: string;
  organizationName: string;
  topic?: string;
  subject?: string;
  message: string;
  status: string;
  createdAt: string;
}

export default function AdminEnquiriesPage() {
  const qc = useQueryClient();
  const { toast } = useAdminAuth();
  const [selected, setSelected] = useState<EnquiryRow | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ['admin-enquiries'],
    queryFn: () => apiRequest<{ items: EnquiryRow[] }>('/admin/enquiries'),
  });

  const updateStatus = useCallback(
    async (id: string, status: string) => {
      await apiRequest(`/admin/leads/${id}`, { method: 'PUT', body: { status } });
      toast(`Enquiry marked ${status}.`);
      await qc.invalidateQueries({ queryKey: ['admin-enquiries'] });
    },
    [qc, toast]
  );

  const columns = useMemo<ColumnDef<EnquiryRow>[]>(
    () => [
      { header: 'Ref ID', accessorKey: 'referenceId' },
      { header: 'Type', accessorKey: 'type' },
      {
        header: 'Sender',
        accessorKey: 'fullName',
        cell: ({ row }) => (
          <div>
            <p className="font-medium">{row.original.fullName}</p>
            <p className="text-xs text-slate-500">{row.original.email}</p>
          </div>
        ),
      },
      { header: 'Organization', accessorKey: 'organizationName' },
      {
        header: 'Topic / Subject',
        id: 'topic',
        cell: ({ row }) => row.original.subject || row.original.topic || 'General',
      },
      {
        header: 'Status',
        accessorKey: 'status',
        cell: ({ row }) => (
          <select
            value={row.original.status}
            onChange={(e) => void updateStatus(row.original._id, e.target.value)}
            className="rounded border border-slate-200 dark:border-white/15 bg-white dark:bg-[#080B16] px-2 py-1 text-xs"
          >
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Qualified">Qualified</option>
            <option value="Converted">Converted</option>
            <option value="Archived">Archived</option>
          </select>
        ),
      },
      {
        header: 'Message',
        id: 'view',
        cell: ({ row }) => (
          <button
            type="button"
            onClick={() => setSelected(row.original)}
            className="text-xs font-medium text-[#635BFF] dark:text-[#00D4FF] hover:underline"
          >
            Inspect
          </button>
        ),
      },
    ],
    [updateStatus]
  );

  return (
    <AdminShell
      title="Contact & Support Enquiries"
      description="Review inbound contact messages and customer support tickets submitted on the public site."
    >
      <DataTable data={data?.items || []} columns={columns} loading={isLoading} searchPlaceholder="Search enquiries..." />

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-6 space-y-3">
            <h2 className="font-heading text-lg font-semibold">{selected.subject || selected.topic || 'Enquiry'}</h2>
            <p className="text-xs text-slate-500">
              From {selected.fullName} ({selected.email}) · {selected.organizationName}
            </p>
            <div className="rounded-xl bg-slate-50 dark:bg-[#080B16] p-4 text-sm whitespace-pre-wrap">
              {selected.message}
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg bg-[#635BFF] px-4 py-2 text-xs font-semibold text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
