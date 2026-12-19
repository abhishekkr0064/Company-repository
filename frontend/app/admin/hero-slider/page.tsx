'use client';

import React from 'react';
import { CrudTableManager } from '@/components/admin/CrudTableManager';

interface HeroSlideRow {
  _id: string;
  title: string;
  eyebrow?: string;
  productSlug?: string;
  themeVariant?: string;
  status?: string;
  isActive?: boolean;
  displayOrder?: number;
}

export default function AdminHeroSliderPage() {
  return (
    <CrudTableManager<HeroSlideRow>
      title="Hero Slider"
      description="Manage homepage hero slides, imagery, CTAs, ordering, scheduling, and publishing status."
      endpoint="/admin/hero-slides"
      queryKey="admin-hero-slides"
      reorderEndpoint="/admin/hero-slides/reorder"
      duplicateEndpoint={(id) => `/admin/hero-slides/${id}/duplicate`}
      searchKeys={['title', 'eyebrow', 'subtitle', 'productSlug']}
      statusFilterKey="status"
      statusFilterOptions={[
        { label: 'Published', value: 'published' },
        { label: 'Draft', value: 'draft' },
        { label: 'Archived', value: 'archived' },
      ]}
      createLabel="Add Slide"
      columns={[
        {
          key: 'title',
          label: 'Slide',
          render: (row) => (
            <div>
              <p className="font-medium">{row.title}</p>
              <p className="text-[11px] text-slate-500">{row.eyebrow || '—'}</p>
            </div>
          ),
        },
        { key: 'productSlug', label: 'Product' },
        { key: 'themeVariant', label: 'Theme' },
        {
          key: 'status',
          label: 'Status',
          render: (row) => (
            <span className="rounded bg-slate-100 dark:bg-white/10 px-2 py-0.5 text-[10px] font-medium">
              {row.status || 'draft'} {row.isActive === false ? '(hidden)' : ''}
            </span>
          ),
        },
      ]}
      fields={[
        { key: 'title', label: 'Heading', type: 'text', required: true },
        { key: 'eyebrow', label: 'Eyebrow Label', type: 'text' },
        { key: 'subtitle', label: 'Subtitle', type: 'text' },
        { key: 'description', label: 'Description', type: 'textarea' },
        { key: 'desktopImage', label: 'Desktop Image URL', type: 'text', defaultValue: '/images/hero-ecosystem.jpg' },
        { key: 'mobileImage', label: 'Mobile Image URL', type: 'text' },
        { key: 'imageAlt', label: 'Image Alt Text', type: 'text' },
        {
          key: 'themeVariant',
          label: 'Theme Variant',
          type: 'select',
          defaultValue: 'lavender',
          options: [
            { label: 'Lavender', value: 'lavender' },
            { label: 'Blue', value: 'blue' },
            { label: 'Emerald', value: 'emerald' },
            { label: 'Slate', value: 'slate' },
          ],
        },
        { key: 'accentColor', label: 'Accent Color', type: 'text', defaultValue: '#5846E8' },
        { key: 'primaryButtonText', label: 'Primary CTA Label', type: 'text', defaultValue: 'Explore Our Products' },
        { key: 'primaryButtonUrl', label: 'Primary CTA URL', type: 'text', defaultValue: '/products' },
        { key: 'secondaryButtonText', label: 'Secondary CTA Label', type: 'text' },
        { key: 'secondaryButtonUrl', label: 'Secondary CTA URL', type: 'text' },
        { key: 'productSlug', label: 'Linked Product Slug', type: 'text' },
        { key: 'productWebsiteUrl', label: 'Product External URL', type: 'url' },
        { key: 'featureHighlights', label: 'Feature Highlights', type: 'tags' },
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
        { key: 'publishAt', label: 'Publish Date', type: 'date' },
        { key: 'expireAt', label: 'Expire Date', type: 'date' },
        { key: 'isActive', label: 'Active / Visible', type: 'checkbox', defaultValue: true },
        { key: 'showDashboardOverlay', label: 'Show Dashboard Preview Overlay', type: 'checkbox', defaultValue: false },
      ]}
    />
  );
}
