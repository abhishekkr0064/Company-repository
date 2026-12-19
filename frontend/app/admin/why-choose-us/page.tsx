'use client';

import React from 'react';
import { CrudTableManager } from '@/components/admin/CrudTableManager';

interface WhyChooseRow {
  _id: string;
  title: string;
  description: string;
  accentColor?: string;
  isActive?: boolean;
}

export default function AdminWhyChooseUsPage() {
  return (
    <CrudTableManager<WhyChooseRow>
      title="Why Choose Us"
      description="Manage the interactive accordion highlights displayed in the Why Choose AVERIQO homepage section."
      endpoint="/admin/why-choose-us"
      queryKey="admin-why-choose-us"
      reorderEndpoint="/admin/why-choose-us/reorder"
      searchKeys={['title', 'description']}
      columns={[
        { key: 'title', label: 'Title' },
        {
          key: 'description',
          label: 'Description',
          render: (r) => <p className="max-w-md truncate text-slate-600 dark:text-slate-300">{r.description}</p>,
        },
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
        { key: 'title', label: 'Title', type: 'text', required: true },
        { key: 'description', label: 'Description', type: 'textarea', required: true },
        { key: 'image', label: 'Preview Image URL', type: 'text', defaultValue: '/images/hero-ecosystem.jpg' },
        { key: 'imageAlt', label: 'Image Alt Text', type: 'text' },
        { key: 'accentColor', label: 'Accent Color', type: 'text', defaultValue: '#5846E8' },
        { key: 'supportingPoints', label: 'Supporting Points', type: 'tags' },
        { key: 'ctaLabel', label: 'CTA Label', type: 'text' },
        { key: 'ctaHref', label: 'CTA URL', type: 'text' },
        { key: 'isActive', label: 'Active / Visible', type: 'checkbox', defaultValue: true },
      ]}
    />
  );
}
