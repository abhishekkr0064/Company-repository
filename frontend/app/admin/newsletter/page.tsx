'use client';

import React from 'react';
import { Download } from 'lucide-react';
import { CrudTableManager } from '@/components/admin/CrudTableManager';

interface NewsletterRow {
  _id: string;
  email: string;
  name?: string;
  source?: string;
  status?: string;
  subscribedAt?: string;
}

export default function AdminNewsletterPage() {
  return (
    <CrudTableManager<NewsletterRow>
      title="Newsletter Subscribers"
      description="View and export subscribers who opted in to AVERIQO product and engineering updates."
      endpoint="/admin/newsletter"
      queryKey="admin-newsletter"
      allowCreate={false}
      searchKeys={['email', 'name', 'source']}
      emptyMessage="No newsletter subscribers yet."
      headerActions={
        <a
          href="/api/admin/newsletter/export"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/15 px-3.5 py-2 text-xs font-medium hover:bg-slate-50 dark:hover:bg-white/10"
        >
          <Download className="h-3.5 w-3.5" /> Export CSV
        </a>
      }
      columns={[
        { key: 'email', label: 'Email' },
        { key: 'name', label: 'Name' },
        { key: 'source', label: 'Source' },
        { key: 'status', label: 'Status' },
        {
          key: 'subscribedAt',
          label: 'Subscribed',
          render: (r) => (r.subscribedAt ? new Date(r.subscribedAt).toLocaleDateString() : '—'),
        },
      ]}
      fields={[]}
    />
  );
}
