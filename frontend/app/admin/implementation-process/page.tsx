'use client';

import React from 'react';
import { CrudTableManager } from '@/components/admin/CrudTableManager';

interface ImplementationStepRow {
  _id: string;
  stepNumber: string;
  title: string;
  timeframeLabel?: string;
  deliverable?: string;
  isActive?: boolean;
}

export default function AdminImplementationProcessPage() {
  return (
    <CrudTableManager<ImplementationStepRow>
      title="Implementation Steps"
      description="Manage the ordered onboarding and delivery timeline displayed on the homepage."
      endpoint="/admin/implementation-process"
      queryKey="admin-implementation-process"
      reorderEndpoint="/admin/implementation-process/reorder"
      searchKeys={['stepNumber', 'title', 'deliverable']}
      columns={[
        { key: 'stepNumber', label: 'Step' },
        { key: 'title', label: 'Stage Title' },
        { key: 'timeframeLabel', label: 'Timeframe' },
        { key: 'deliverable', label: 'Deliverable' },
        {
          key: 'isActive',
          label: 'Visibility',
          render: (r) => (
            <span className="rounded bg-slate-100 dark:bg-white/10 px-2 py-0.5 text-[10px]">
              {r.isActive !== false ? 'Visible' : 'Hidden'}
            </span>
          ),
        },
      ]}
      fields={[
        { key: 'stepNumber', label: 'Step Number (e.g. 01)', type: 'text', required: true },
        { key: 'title', label: 'Stage Title', type: 'text', required: true },
        { key: 'description', label: 'Summary Description', type: 'textarea', required: true },
        { key: 'deliverable', label: 'Key Deliverable', type: 'text' },
        { key: 'timeframeLabel', label: 'Timeframe Label', type: 'text' },
        { key: 'relatedProduct', label: 'Related Product (optional)', type: 'text' },
        { key: 'isActive', label: 'Active / Visible', type: 'checkbox', defaultValue: true },
      ]}
    />
  );
}
