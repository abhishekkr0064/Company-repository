'use client';

import React from 'react';
import { CrudTableManager } from '@/components/admin/CrudTableManager';

interface ServiceRow {
  _id: string;
  name: string;
  slug: string;
  indexLabel?: string;
  category?: string;
  status?: string;
}

export default function AdminServicesPage() {
  return (
    <CrudTableManager<ServiceRow>
      title="Services"
      description="Manage enterprise implementation, customisation, migration, training, and support services."
      endpoint="/admin/services"
      queryKey="admin-services"
      reorderEndpoint="/admin/services/reorder"
      searchKeys={['name', 'slug', 'category', 'shortDescription']}
      statusFilterKey="status"
      statusFilterOptions={[
        { label: 'Published', value: 'published' },
        { label: 'Draft', value: 'draft' },
        { label: 'Archived', value: 'archived' },
      ]}
      columns={[
        {
          key: 'name',
          label: 'Service',
          render: (r) => (
            <div>
              <p className="font-medium">
                {r.indexLabel ? `${r.indexLabel} · ` : ''}
                {r.name}
              </p>
              <p className="text-[11px] text-slate-500">/{r.slug}</p>
            </div>
          ),
        },
        { key: 'category', label: 'Category' },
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
        { key: 'name', label: 'Service Name', type: 'text', required: true },
        { key: 'slug', label: 'URL Slug', type: 'text', required: true },
        { key: 'indexLabel', label: 'Index Label (e.g. 01)', type: 'text' },
        { key: 'category', label: 'Category', type: 'text', defaultValue: 'Delivery' },
        { key: 'icon', label: 'Lucide Icon Name', type: 'text', defaultValue: 'Settings2' },
        { key: 'thumbnail', label: 'Thumbnail URL', type: 'text' },
        { key: 'bannerImage', label: 'Banner Image URL', type: 'text' },
        { key: 'shortDescription', label: 'Short Description', type: 'textarea', required: true },
        { key: 'detailedDescription', label: 'Detailed Description', type: 'textarea' },
        { key: 'keyBenefits', label: 'Key Benefits', type: 'tags' },
        { key: 'features', label: 'Deliverables / Features', type: 'tags' },
        { key: 'relatedProducts', label: 'Related Product Slugs', type: 'tags' },
        { key: 'ctaText', label: 'CTA Label', type: 'text', defaultValue: 'Discuss Service' },
        { key: 'ctaUrl', label: 'CTA URL', type: 'text', defaultValue: '/contact' },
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
        { key: 'featured', label: 'Featured', type: 'checkbox', defaultValue: false },
      ]}
    />
  );
}
