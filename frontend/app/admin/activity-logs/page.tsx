'use client';

import React, { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import AdminShell from '@/components/admin/AdminShell';
import DataTable, { type ColumnDef } from '@/components/admin/DataTable';
import { apiRequest } from '@/services/apiClient';

interface AuditRow {
  _id: string;
  actorEmail: string;
  actorRole: string;
  action: string;
  module: string;
  targetId: string;
  createdAt: string;
}

export default function AdminActivityLogsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['admin-audit-logs'],
    queryFn: () => apiRequest<{ items: AuditRow[] }>('/admin/audit-logs'),
  });

  const columns = useMemo<ColumnDef<AuditRow>[]>(
    () => [
      { header: 'Actor', accessorKey: 'actorEmail' },
      { header: 'Role', accessorKey: 'actorRole' },
      { header: 'Action', accessorKey: 'action' },
      { header: 'Module', accessorKey: 'module' },
      { header: 'Target', accessorKey: 'targetId' },
      {
        header: 'Timestamp',
        accessorKey: 'createdAt',
        cell: ({ row }) => new Date(row.original.createdAt).toLocaleString(),
      },
    ],
    []
  );

  return (
    <AdminShell
      title="Activity Logs"
      description="Tamper-evident administrative audit trail across authentication, CMS, CRM, and security events."
    >
      <DataTable data={data?.items || []} columns={columns} loading={isLoading} searchPlaceholder="Search audit logs..." />
    </AdminShell>
  );
}
