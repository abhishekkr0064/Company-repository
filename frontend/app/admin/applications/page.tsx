'use client';

import React, { useCallback, useMemo, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Download, Eye } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import DataTable, { type ColumnDef } from '@/components/admin/DataTable';
import { apiRequest, getApiBaseUrl } from '@/services/apiClient';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

const APP_STATUSES = ['Applied', 'Shortlisted', 'Interview Scheduled', 'Offer Sent', 'Rejected', 'Hired'];

interface ApplicationRow {
  _id: string;
  referenceId: string;
  jobTitle: string;
  fullName: string;
  email: string;
  location: string;
  experienceYears: string;
  coverNote: string;
  status: string;
  resumeFile?: { filename?: string; originalName?: string };
}

export default function AdminApplicationsPage() {
  const qc = useQueryClient();
  const { toast } = useAdminAuth();
  const [selected, setSelected] = useState<ApplicationRow | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ['admin-applications'],
    queryFn: () => apiRequest<{ items: ApplicationRow[] }>('/admin/applications'),
  });

  const updateStatus = useCallback(
    async (id: string, status: string) => {
      await apiRequest(`/admin/applications/${id}`, { method: 'PUT', body: { status } });
      toast(`Applicant status updated to ${status}.`);
      await qc.invalidateQueries({ queryKey: ['admin-applications'] });
    },
    [qc, toast]
  );

  const columns = useMemo<ColumnDef<ApplicationRow>[]>(
    () => [
      { header: 'Ref', accessorKey: 'referenceId' },
      {
        header: 'Candidate',
        accessorKey: 'fullName',
        cell: ({ row }) => (
          <div>
            <p className="font-semibold">{row.original.fullName}</p>
            <p className="text-xs text-slate-500">{row.original.email}</p>
          </div>
        ),
      },
      { header: 'Role', accessorKey: 'jobTitle' },
      { header: 'Experience', accessorKey: 'experienceYears' },
      {
        header: 'Stage',
        accessorKey: 'status',
        cell: ({ row }) => (
          <select
            value={row.original.status}
            onChange={(e) => void updateStatus(row.original._id, e.target.value)}
            className="rounded border border-slate-200 dark:border-white/15 bg-white dark:bg-[#080B16] px-2 py-1 text-xs"
          >
            {APP_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        ),
      },
      {
        header: 'Resume & Details',
        id: 'actions',
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSelected(row.original)}
              className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-white/10"
              title="View cover note"
            >
              <Eye className="h-3.5 w-3.5" />
            </button>
            {row.original.resumeFile?.filename && (
              <a
                href={`${getApiBaseUrl()}/admin/applications/${row.original._id}/resume`}
                className="inline-flex items-center gap-1 text-xs text-[#635BFF] dark:text-[#00D4FF] hover:underline"
              >
                <Download className="h-3.5 w-3.5" /> Resume
              </a>
            )}
          </div>
        ),
      },
    ],
    [updateStatus]
  );

  return (
    <AdminShell
      title="Job Applications"
      description="Screen candidates, advance hiring stages, and securely download private resumes."
    >
      <DataTable data={data?.items || []} columns={columns} loading={isLoading} />

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-6 space-y-3">
            <h2 className="font-heading text-lg font-semibold">{selected.fullName}</h2>
            <p className="text-xs text-slate-500">
              {selected.jobTitle} · {selected.location} ({selected.experienceYears} yrs)
            </p>
            <div className="rounded-xl bg-slate-50 dark:bg-[#080B16] p-4 text-sm whitespace-pre-wrap">
              {selected.coverNote}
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
