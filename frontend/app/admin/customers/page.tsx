'use client';

import React from 'react';
import { CrudTableManager } from '@/components/admin/CrudTableManager';

interface CustomerRow {
  _id: string;
  customerName: string;
  organizationName: string;
  industry?: string;
  country?: string;
  verificationStatus?: string;
  publicationPermission?: boolean;
  isActive?: boolean;
}

export default function AdminCustomersPage() {
  return (
    <CrudTableManager<CustomerRow>
      title="Customers"
      description="Manage verified customer organisations. Only verified customers with publication permission appear publicly."
      endpoint="/admin/customers"
      queryKey="admin-customers"
      reorderEndpoint="/admin/customers/reorder"
      searchKeys={['customerName', 'organizationName', 'industry', 'country']}
      statusFilterKey="verificationStatus"
      statusFilterOptions={[
        { label: 'Verified', value: 'verified' },
        { label: 'Pending', value: 'pending' },
        { label: 'Rejected', value: 'rejected' },
      ]}
      emptyMessage="No customer records added yet. Add verified customers with written publication permission to display their logos."
      columns={[
        {
          key: 'organizationName',
          label: 'Organisation',
          render: (r) => (
            <div>
              <p className="font-medium">{r.organizationName}</p>
              <p className="text-[11px] text-slate-500">{r.customerName}</p>
            </div>
          ),
        },
        { key: 'industry', label: 'Industry' },
        { key: 'country', label: 'Country' },
        {
          key: 'verificationStatus',
          label: 'Verification',
          render: (r) => (
            <span className="rounded bg-slate-100 dark:bg-white/10 px-2 py-0.5 text-[10px]">
              {r.verificationStatus || 'pending'} · {r.publicationPermission ? 'Consent OK' : 'No consent'}
            </span>
          ),
        },
      ]}
      fields={[
        { key: 'customerName', label: 'Contact / Customer Name', type: 'text', required: true },
        { key: 'organizationName', label: 'Organisation Name', type: 'text', required: true },
        { key: 'logo', label: 'Logo URL', type: 'text' },
        { key: 'logoAltText', label: 'Logo Alt Text', type: 'text' },
        { key: 'website', label: 'Website URL', type: 'url' },
        { key: 'industry', label: 'Industry', type: 'text' },
        { key: 'country', label: 'Country', type: 'text' },
        { key: 'relatedProducts', label: 'Related Products', type: 'tags' },
        { key: 'description', label: 'Notes / Description', type: 'textarea' },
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
        { key: 'featured', label: 'Featured', type: 'checkbox', defaultValue: false },
        { key: 'isActive', label: 'Active', type: 'checkbox', defaultValue: true },
      ]}
    />
  );
}
