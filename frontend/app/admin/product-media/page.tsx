'use client';

import React from 'react';
import { CrudTableManager } from '@/components/admin/CrudTableManager';

interface ProductMediaRow {
  _id: string;
  productSlug: string;
  moduleName: string;
  mediaType: string;
  mediaUrl: string;
  caption?: string;
  deviceType?: string;
  isActive?: boolean;
}

export default function AdminProductMediaPage() {
  return (
    <CrudTableManager<ProductMediaRow>
      title="Product Media"
      description="Manage product screenshots, mobile previews, feature demos, videos, and brochures across Scholastica ERP and Workventory."
      endpoint="/admin/product-media"
      queryKey="admin-product-media"
      reorderEndpoint="/admin/product-media/reorder"
      searchKeys={['productSlug', 'moduleName', 'caption', 'mediaType']}
      emptyMessage="No custom product media items uploaded yet."
      columns={[
        { key: 'productSlug', label: 'Product' },
        { key: 'moduleName', label: 'Module' },
        { key: 'mediaType', label: 'Type' },
        { key: 'deviceType', label: 'Device' },
        { key: 'caption', label: 'Caption' },
      ]}
      fields={[
        {
          key: 'productSlug',
          label: 'Product Slug',
          type: 'select',
          defaultValue: 'scholastica-erp',
          options: [
            { label: 'Scholastica ERP', value: 'scholastica-erp' },
            { label: 'Workventory', value: 'workventory' },
          ],
        },
        { key: 'moduleName', label: 'Module Name', type: 'text', required: true },
        {
          key: 'mediaType',
          label: 'Media Type',
          type: 'select',
          defaultValue: 'dashboard_screenshot',
          options: [
            { label: 'Dashboard Screenshot', value: 'dashboard_screenshot' },
            { label: 'Mobile Screenshot', value: 'mobile_screenshot' },
            { label: 'Feature Screenshot', value: 'feature_screenshot' },
            { label: 'Product Video', value: 'product_video' },
            { label: 'Module Demo', value: 'module_demo' },
            { label: 'Brochure', value: 'brochure' },
          ],
        },
        { key: 'mediaUrl', label: 'Media URL', type: 'text', required: true },
        { key: 'thumbnail', label: 'Thumbnail URL', type: 'text' },
        { key: 'caption', label: 'Caption', type: 'text' },
        { key: 'altText', label: 'Alt Text', type: 'text' },
        {
          key: 'deviceType',
          label: 'Device Type',
          type: 'select',
          defaultValue: 'desktop',
          options: [
            { label: 'Desktop', value: 'desktop' },
            { label: 'Mobile', value: 'mobile' },
            { label: 'Tablet', value: 'tablet' },
            { label: 'Any', value: 'any' },
          ],
        },
        { key: 'featured', label: 'Featured', type: 'checkbox', defaultValue: false },
        { key: 'isActive', label: 'Active', type: 'checkbox', defaultValue: true },
      ]}
    />
  );
}
