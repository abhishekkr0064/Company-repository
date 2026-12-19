'use client';

import React, { useState } from 'react';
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
  const [exporting, setExporting] = useState(false);
  const [exportError, setExportError] = useState('');

  async function handleExportCsv() {
    setExporting(true);
    setExportError('');
    try {
      const res = await fetch('/api/admin/newsletter/export', {
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Unable to export subscribers.');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'averiqo-newsletter-subscribers.csv';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      setExportError(err instanceof Error ? err.message : 'Export failed.');
    } finally {
      setExporting(false);
    }
  }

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
        <div className="flex items-center gap-2">
          {exportError && (
            <span className="text-xs text-rose-600 dark:text-rose-400">{exportError}</span>
          )}
          <button
            type="button"
            onClick={() => void handleExportCsv()}
            disabled={exporting}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/15 px-3.5 py-2 text-xs font-medium hover:bg-slate-50 dark:hover:bg-white/10 disabled:opacity-60 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" /> {exporting ? 'Exporting…' : 'Export CSV'}
          </button>
        </div>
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
