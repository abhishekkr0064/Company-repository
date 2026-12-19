'use client';

import React from 'react';
import { CrudTableManager } from '@/components/admin/CrudTableManager';

interface PartnerRow {
  _id: string;
  name: string;
  category: string;
  country?: string;
  verificationStatus?: string;
  publicationPermission?: boolean;
  isActive?: boolean;
}

export default function AdminPartnersPage() {
  return (
    <CrudTableManager<PartnerRow>
      title="Partners"
      description="Manage verified partner organisations. Only verified partners with publication permission appear on the public website."
      endpoint="/admin/partners"
      queryKey="admin-partners"
      reorderEndpoint="/admin/partners/reorder"
      searchKeys={['name', 'category', 'country', 'description']}
      statusFilterKey="verificationStatus"
      statusFilterOptions={[
        { label: 'Verified', value: 'verified' },
        { label: 'Pending', value: 'pending' },
        { label: 'Rejected', value: 'rejected' },
      ]}
      emptyMessage="No partners added yet."
      columns={[
        { key: 'name', label: 'Partner Name' },
        { key: 'category', label: 'Category' },
        { key: 'country', label: 'Country' },
        {
          key: 'verificationStatus',
          label: 'Status',
          render: (r) => (
            <span className="rounded bg-slate-100 dark:bg-white/10 px-2 py-0.5 text-[10px]">
              {r.verificationStatus || 'pending'} · {r.publicationPermission ? 'Consent OK' : 'No consent'}
            </span>
          ),
        },
      ]}
      fields={[
        { key: 'name', label: 'Partner Name', type: 'text', required: true },
        {
          key: 'category',
          label: 'Category',
          type: 'select',
          defaultValue: 'Technology Partners',
          options: [
            { label: 'Technology Partners', value: 'Technology Partners' },
            { label: 'Implementation Partners', value: 'Implementation Partners' },
            { label: 'Channel Partners', value: 'Channel Partners' },
            { label: 'Reseller Partners', value: 'Reseller Partners' },
            { label: 'Business Consultants', value: 'Business Consultants' },
            { label: 'Integration Partners', value: 'Integration Partners' },
          ],
        },
        { key: 'logo', label: 'Logo URL', type: 'text' },
        { key: 'website', label: 'Website URL', type: 'url' },
        { key: 'country', label: 'Country', type: 'text' },
        { key: 'relatedProducts', label: 'Related Products', type: 'tags' },
        { key: 'description', label: 'Description', type: 'textarea' },
        {
          key: 'verificationStatus',
          label: 'Verification Status',
          type: 'select',
          defaultValue: 'pending',
          options: [
            { label: 'Pending', value: 'pending' },
            { label: 'Verified', value: 'verified' },
            { label: 'Rejected', value: 'rejected' },
          ],
        },
        { key: 'publicationPermission', label: 'Publication Permission Confirmed', type: 'checkbox', defaultValue: false },
        { key: 'isActive', label: 'Active', type: 'checkbox', defaultValue: true },
      ]}
    />
  );
}
