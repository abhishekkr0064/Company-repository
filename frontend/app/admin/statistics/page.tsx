'use client';

import React from 'react';
import { CrudTableManager } from '@/components/admin/CrudTableManager';

interface StatisticRow {
  _id: string;
  label: string;
  value: number;
  suffix?: string;
  unit?: string;
  verified?: boolean;
  isActive?: boolean;
}

export default function AdminStatisticsPage() {
  return (
    <CrudTableManager<StatisticRow>
      title="Company Statistics"
      description="Manage verified numeric metrics shown on the homepage. Unverified metrics stay hidden from public view."
      endpoint="/admin/statistics"
      queryKey="admin-statistics"
      reorderEndpoint="/admin/statistics/reorder"
      searchKeys={['label', 'unit']}
      emptyMessage="No verified company statistics recorded yet."
      columns={[
        { key: 'label', label: 'Metric Label' },
        {
          key: 'value',
          label: 'Value',
          render: (r) => (
            <span className="font-semibold tabular-nums">
              {r.value}
              {r.suffix || ''} {r.unit || ''}
            </span>
          ),
        },
        {
          key: 'verified',
          label: 'Verification',
          render: (r) => (
            <span className="rounded bg-slate-100 dark:bg-white/10 px-2 py-0.5 text-[10px]">
              {r.verified ? 'Verified' : 'Unverified'}
            </span>
          ),
        },
      ]}
      fields={[
        { key: 'label', label: 'Metric Label', type: 'text', required: true },
        { key: 'value', label: 'Numeric Value', type: 'number', required: true },
        { key: 'suffix', label: 'Suffix (e.g. +, %)', type: 'text' },
        { key: 'unit', label: 'Unit', type: 'text' },
        { key: 'verified', label: 'Verified Accurate', type: 'checkbox', defaultValue: false },
        { key: 'isActive', label: 'Active', type: 'checkbox', defaultValue: true },
      ]}
    />
  );
}
