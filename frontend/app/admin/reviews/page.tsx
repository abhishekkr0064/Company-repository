'use client';

import React from 'react';
import { CrudTableManager } from '@/components/admin/CrudTableManager';
import { apiRequest } from '@/services/apiClient';

interface ReviewRow {
  _id: string;
  authorName: string;
  authorRole?: string;
  organization?: string;
  email?: string;
  phone?: string;
  productName?: string;
  rating?: number;
  quote: string;
  publicationConsent?: boolean;
  moderationStatus?: string;
  featured?: boolean;
}

export default function AdminReviewsPage() {
  return (
    <CrudTableManager<ReviewRow>
      title="Reviews & Moderation"
      description="Moderate submitted customer reviews. Private contact email and phone numbers are visible only to administrators and are never published publicly."
      endpoint="/admin/reviews"
      queryKey="admin-reviews"
      searchKeys={['authorName', 'organization', 'productName', 'quote']}
      statusFilterKey="moderationStatus"
      statusFilterOptions={[
        { label: 'Pending', value: 'Pending' },
        { label: 'Approved', value: 'Approved' },
        { label: 'Rejected', value: 'Rejected' },
        { label: 'Archived', value: 'Archived' },
        { label: 'Spam', value: 'Spam' },
      ]}
      emptyMessage="No customer reviews submitted yet."
      columns={[
        {
          key: 'authorName',
          label: 'Reviewer (Private Contact)',
          render: (r) => (
            <div className="space-y-0.5">
              <p className="font-medium">{r.authorName}</p>
              <p className="text-[11px] text-slate-500">
                {r.authorRole ? `${r.authorRole} · ` : ''}
                {r.organization || '—'}
              </p>
              {(r.email || r.phone) && (
                <p className="text-[10px] text-amber-700 dark:text-amber-300">
                  Private: {r.email || '—'}
                  {r.phone ? ` · ${r.phone}` : ''}
                </p>
              )}
            </div>
          ),
        },
        {
          key: 'productName',
          label: 'Product & Rating',
          render: (r) => (
            <div>
              <p className="font-medium">{r.productName || '—'}</p>
              <p className="text-[11px] text-amber-600 tabular-nums">{r.rating || 5} / 5 stars</p>
            </div>
          ),
        },
        {
          key: 'quote',
          label: 'Review',
          render: (r) => <p className="max-w-sm line-clamp-2 text-slate-600 dark:text-slate-300">{r.quote}</p>,
        },
        {
          key: 'moderationStatus',
          label: 'Status & Consent',
          render: (r) => (
            <div className="space-y-1">
              <span
                className={`inline-block rounded px-2 py-0.5 text-[10px] font-medium ${
                  r.moderationStatus === 'Approved'
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                    : r.moderationStatus === 'Pending'
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-200'
                      : 'bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-300'
                }`}
              >
                {r.moderationStatus || 'Pending'}
              </span>
              <p className="text-[10px] text-slate-500">
                {r.publicationConsent ? 'Consent given' : 'No consent'}
              </p>
            </div>
          ),
        },
      ]}
      rowActions={[
        {
          label: 'Approve',
          visible: (r) => r.moderationStatus !== 'Approved',
          className:
            'rounded border border-emerald-200 bg-emerald-50 px-2 py-1 text-[11px] font-medium text-emerald-800 hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-950/30 dark:text-emerald-200 cursor-pointer',
          onClick: async (r, refresh) => {
            await apiRequest(`/admin/reviews/${r._id}/approve`, { method: 'POST' });
            refresh();
          },
        },
        {
          label: 'Reject',
          visible: (r) => r.moderationStatus !== 'Rejected',
          className:
            'rounded border border-rose-200 bg-rose-50 px-2 py-1 text-[11px] font-medium text-rose-800 hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-950/30 dark:text-rose-200 cursor-pointer',
          onClick: async (r, refresh) => {
            await apiRequest(`/admin/reviews/${r._id}/reject`, { method: 'POST' });
            refresh();
          },
        },
      ]}
      fields={[
        { key: 'authorName', label: 'Reviewer Name', type: 'text', required: true },
        { key: 'authorRole', label: 'Role / Designation', type: 'text' },
        { key: 'organization', label: 'Organisation', type: 'text' },
        { key: 'email', label: 'Private Email (Admin Only)', type: 'text' },
        { key: 'phone', label: 'Private Phone (Admin Only)', type: 'text' },
        { key: 'productName', label: 'Product Name', type: 'text', required: true },
        { key: 'rating', label: 'Rating (1-5)', type: 'number', defaultValue: 5 },
        { key: 'reviewTitle', label: 'Headline (optional)', type: 'text' },
        { key: 'quote', label: 'Review Text', type: 'textarea', required: true },
        { key: 'profileImage', label: 'Avatar URL (optional)', type: 'url' },
        {
          key: 'moderationStatus',
          label: 'Moderation Status',
          type: 'select',
          defaultValue: 'Pending',
          options: [
            { label: 'Pending', value: 'Pending' },
            { label: 'Approved', value: 'Approved' },
            { label: 'Rejected', value: 'Rejected' },
            { label: 'Archived', value: 'Archived' },
            { label: 'Spam', value: 'Spam' },
          ],
        },
        { key: 'publicationConsent', label: 'Publication Consent Verified', type: 'checkbox', defaultValue: false },
        { key: 'featured', label: 'Featured Review', type: 'checkbox', defaultValue: false },
      ]}
    />
  );
}
