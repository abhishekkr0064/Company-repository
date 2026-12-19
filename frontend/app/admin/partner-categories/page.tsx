'use client';

import React from 'react';
import { CrudTableManager } from '@/components/admin/CrudTableManager';

interface PartnerCategoryRow {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  isActive?: boolean;
}

export default function AdminPartnerCategoriesPage() {
  return (
    <CrudTableManager<PartnerCategoryRow>
      title="Partner Categories"
      description="Organise partner classifications shown in the partner ecosystem directory and application form."
      endpoint="/admin/partner-categories"
      queryKey="admin-partner-categories"
      searchKeys={['name', 'slug', 'description']}
      columns={[
        { key: 'name', label: 'Name' },
        { key: 'slug', label: 'Slug' },
        { key: 'description', label: 'Description' },
        {
          key: 'isActive',
          label: 'Status',
          render: (r) => (
            <span className="rounded bg-slate-100 dark:bg-white/10 px-2 py-0.5 text-[10px]">
              {r.isActive !== false ? 'Active' : 'Inactive'}
            </span>
          ),
        },
      ]}
      fields={[
        { key: 'name', label: 'Category Name', type: 'text', required: true },
        { key: 'slug', label: 'Slug', type: 'text' },
        { key: 'description', label: 'Description', type: 'textarea' },
        { key: 'displayOrder', label: 'Display Order', type: 'number', defaultValue: 0 },
        { key: 'isActive', label: 'Active', type: 'checkbox', defaultValue: true },
      ]}
    />
  );
}
