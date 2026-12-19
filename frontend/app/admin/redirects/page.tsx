'use client';

import React from 'react';
import { CrudTableManager } from '@/components/admin/CrudTableManager';

interface RedirectRow {
  _id: string;
  fromPath: string;
  toPath: string;
  statusCode: number;
  isActive?: boolean;
}

export default function AdminRedirectsPage() {
  return (
    <CrudTableManager<RedirectRow>
      title="URL Redirects"
      description="Manage 301 permanent and 302 temporary redirects to preserve search visibility when URLs change."
      endpoint="/admin/redirects"
      queryKey="admin-redirects"
      searchKeys={['fromPath', 'toPath']}
      emptyMessage="No redirects configured yet."
      columns={[
        { key: 'fromPath', label: 'From Path' },
        { key: 'toPath', label: 'Destination' },
        { key: 'statusCode', label: 'HTTP Code' },
        {
          key: 'isActive',
          label: 'Status',
          render: (r) => (
            <span className="rounded bg-slate-100 dark:bg-white/10 px-2 py-0.5 text-[10px]">
              {r.isActive !== false ? 'Active' : 'Disabled'}
            </span>
          ),
        },
      ]}
      fields={[
        { key: 'fromPath', label: 'From Path (starts with /)', type: 'text', required: true, placeholder: '/old-page' },
        { key: 'toPath', label: 'Destination Path or URL', type: 'text', required: true, placeholder: '/new-page' },
        {
          key: 'statusCode',
          label: 'Redirect Type',
          type: 'select',
          defaultValue: '301',
          options: [
            { label: '301 Permanent', value: '301' },
            { label: '302 Temporary', value: '302' },
          ],
        },
        { key: 'isActive', label: 'Active', type: 'checkbox', defaultValue: true },
      ]}
    />
  );
}
