'use client';

import React from 'react';
import { CrudTableManager } from '@/components/admin/CrudTableManager';

interface IndustryRow {
  _id: string;
  name: string;
  slug: string;
  applicableProductName?: string;
  status?: string;
}

export default function AdminIndustriesPage() {
  return (
    <CrudTableManager<IndustryRow>
      title="Industries"
      description="Manage industry profiles, business challenges, recommended solutions, and linked products."
      endpoint="/admin/industries"
      queryKey="admin-industries"
      reorderEndpoint="/admin/industries/reorder"
      searchKeys={['name', 'slug', 'applicableProductName']}
      statusFilterKey="status"
      statusFilterOptions={[
        { label: 'Published', value: 'published' },
        { label: 'Draft', value: 'draft' },
        { label: 'Archived', value: 'archived' },
      ]}
      columns={[
        {
          key: 'name',
          label: 'Industry',
          render: (r) => (
            <div>
              <p className="font-medium">{r.name}</p>
              <p className="text-[11px] text-slate-500">/{r.slug}</p>
            </div>
          ),
        },
        { key: 'applicableProductName', label: 'Primary Product' },
        {
          key: 'status',
          label: 'Status',
          render: (r) => (
            <span className="rounded bg-slate-100 dark:bg-white/10 px-2 py-0.5 text-[10px]">
              {r.status || 'published'}
            </span>
          ),
        },
      ]}
      fields={[
        { key: 'name', label: 'Industry Name', type: 'text', required: true },
        { key: 'slug', label: 'URL Slug', type: 'text', required: true },
        { key: 'icon', label: 'Lucide Icon Name', type: 'text', defaultValue: 'Building2' },
        { key: 'image', label: 'Image URL', type: 'text' },
        { key: 'banner', label: 'Banner Image URL', type: 'text' },
        { key: 'description', label: 'Summary Description', type: 'textarea', required: true },
        { key: 'businessChallenges', label: 'Business Challenges', type: 'tags' },
        { key: 'recommendedSolutions', label: 'Recommended Features', type: 'tags' },
        { key: 'applicableProductSlug', label: 'Applicable Product Slug', type: 'text' },
        { key: 'applicableProductName', label: 'Applicable Product Name', type: 'text' },
        { key: 'ctaText', label: 'CTA Label', type: 'text', defaultValue: 'Request Tailored Demo' },
        { key: 'ctaUrl', label: 'CTA URL', type: 'text', defaultValue: '/book-demo' },
        {
          key: 'status',
          label: 'Status',
          type: 'select',
          defaultValue: 'published',
          options: [
            { label: 'Published', value: 'published' },
            { label: 'Draft', value: 'draft' },
            { label: 'Archived', value: 'archived' },
          ],
        },
      ]}
    />
  );
}
