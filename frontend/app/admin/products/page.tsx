'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Edit, Archive, ExternalLink, ListChecks } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import DataTable, { type ColumnDef } from '@/components/admin/DataTable';
import ConfirmModal from '@/components/admin/ConfirmModal';
import { apiRequest } from '@/services/apiClient';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

interface ProductRow {
  _id: string;
  name: string;
  shortName: string;
  slug: string;
  category: string;
  tagline: string;
  headline: string;
  shortDescription: string;
  fullDescription: string;
  websiteUrl: string;
  deploymentStatus: 'live' | 'maintenance' | 'preview';
  status: 'draft' | 'published' | 'archived';
  themeKey: 'scholastica' | 'workventory' | 'averiqo';
  accentColor: string;
  features: string[];
}

export default function AdminProductsPage() {
  const qc = useQueryClient();
  const { toast } = useAdminAuth();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<ProductRow | null>(null);
  const [archiveTarget, setArchiveTarget] = useState<ProductRow | null>(null);

  const [form, setForm] = useState({
    name: '',
    shortName: '',
    slug: '',
    category: 'Enterprise SaaS Software',
    tagline: '',
    headline: '',
    shortDescription: '',
    fullDescription: '',
    websiteUrl: '',
    deploymentStatus: 'live' as 'live' | 'maintenance' | 'preview',
    status: 'published' as 'draft' | 'published' | 'archived',
    themeKey: 'averiqo' as 'scholastica' | 'workventory' | 'averiqo',
    accentColor: '#635BFF',
    featuresCsv: '',
  });

  const { data, isLoading } = useQuery({
    queryKey: ['admin-products'],
    queryFn: () => apiRequest<{ items: ProductRow[] }>('/admin/products'),
  });

  const openNew = () => {
    setEditing(null);
    setForm({
      name: '',
      shortName: '',
      slug: '',
      category: 'Enterprise SaaS Software',
      tagline: '',
      headline: '',
      shortDescription: '',
      fullDescription: '',
      websiteUrl: '',
      deploymentStatus: 'live',
      status: 'published',
      themeKey: 'averiqo',
      accentColor: '#635BFF',
      featuresCsv: '',
    });
    setModalOpen(true);
  };

  const openEdit = (p: ProductRow) => {
    setEditing(p);
    setForm({
      name: p.name,
      shortName: p.shortName || p.name,
      slug: p.slug,
      category: p.category,
      tagline: p.tagline,
      headline: p.headline,
      shortDescription: p.shortDescription,
      fullDescription: p.fullDescription,
      websiteUrl: p.websiteUrl || '',
      deploymentStatus: p.deploymentStatus || 'live',
      status: p.status || 'published',
      themeKey: p.themeKey || 'averiqo',
      accentColor: p.accentColor || '#635BFF',
      featuresCsv: (p.features || []).join('\n'),
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...form,
      features: form.featuresCsv
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    try {
      if (editing) {
        await apiRequest(`/admin/products/${editing._id}`, { method: 'PUT', body: payload });
        toast('Product updated.');
      } else {
        await apiRequest('/admin/products', { method: 'POST', body: payload });
        toast('New product added.');
      }
      setModalOpen(false);
      await qc.invalidateQueries({ queryKey: ['admin-products'] });
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Save failed', 'error');
    }
  };

  const handleArchive = async () => {
    if (!archiveTarget) return;
    await apiRequest(`/admin/products/${archiveTarget._id}`, { method: 'DELETE' });
    setArchiveTarget(null);
    toast('Product archived.');
    await qc.invalidateQueries({ queryKey: ['admin-products'] });
  };

  const columns = useMemo<ColumnDef<ProductRow>[]>(
    () => [
      {
        header: 'Product',
        accessorKey: 'name',
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: row.original.accentColor }} />
            <div>
              <p className="font-semibold">{row.original.name}</p>
              <p className="text-[11px] text-slate-500">{row.original.category}</p>
            </div>
          </div>
        ),
      },
      { header: 'Slug', accessorKey: 'slug' },
      { header: 'Deployment', accessorKey: 'deploymentStatus' },
      {
        header: 'Visibility',
        accessorKey: 'status',
        cell: ({ row }) => (
          <span
            className={`rounded px-2 py-0.5 text-xs ${
              row.original.status === 'published'
                ? 'bg-emerald-500/15 text-emerald-500'
                : 'bg-slate-500/15 text-slate-400'
            }`}
          >
            {row.original.status}
          </span>
        ),
      },
      {
        header: 'Actions',
        id: 'actions',
        cell: ({ row }) => (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => openEdit(row.original)}
              className="rounded p-1.5 hover:bg-slate-100 dark:hover:bg-white/10"
              title="Edit product"
            >
              <Edit className="h-3.5 w-3.5" />
            </button>
            <Link
              href={`/admin/product-features?product=${row.original.slug}`}
              className="rounded p-1.5 hover:bg-slate-100 dark:hover:bg-white/10"
              title="Manage features"
            >
              <ListChecks className="h-3.5 w-3.5 text-[#635BFF]" />
            </Link>
            <Link
              href={`/products/${row.original.slug}`}
              target="_blank"
              className="rounded p-1.5 hover:bg-slate-100 dark:hover:bg-white/10"
              title="View product page"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setArchiveTarget(row.original)}
              className="rounded p-1.5 text-rose-500 hover:bg-rose-500/10"
              title="Archive product"
            >
              <Archive className="h-3.5 w-3.5" />
            </button>
          </div>
        ),
      },
    ],
    []
  );

  return (
    <AdminShell
      title="Products Management"
      description="Manage Scholastica ERP, Workventory, and launch unlimited future AVERIQO software products."
      actions={
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#635BFF] px-3.5 py-2 text-xs font-semibold text-white"
        >
          <Plus className="h-4 w-4" /> Add Product
        </button>
      }
    >
      <DataTable data={data?.items || []} columns={columns} loading={isLoading} searchPlaceholder="Search products..." />

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 overflow-y-auto">
          <form
            onSubmit={handleSave}
            className="w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-6 space-y-4 my-8"
          >
            <h2 className="font-heading text-lg font-semibold">
              {editing ? `Edit ${editing.name}` : 'Create Software Product'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Product Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">URL Slug</label>
                <input
                  required
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Category</label>
                <input
                  required
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Website URL</label>
                <input
                  value={form.websiteUrl}
                  onChange={(e) => setForm({ ...form, websiteUrl: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Tagline</label>
                <input
                  required
                  value={form.tagline}
                  onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Headline</label>
                <input
                  required
                  value={form.headline}
                  onChange={(e) => setForm({ ...form, headline: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value as 'draft' | 'published' | 'archived' })}
                  className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#080B16] px-3 py-2 text-sm"
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Accent Color</label>
                <input
                  type="color"
                  value={form.accentColor}
                  onChange={(e) => setForm({ ...form, accentColor: e.target.value })}
                  className="h-9 w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent p-1"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Short Description</label>
              <textarea
                rows={2}
                required
                value={form.shortDescription}
                onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Full Description</label>
              <textarea
                rows={3}
                required
                value={form.fullDescription}
                onChange={(e) => setForm({ ...form, fullDescription: e.target.value })}
                className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Features (one per line)</label>
              <textarea
                rows={4}
                value={form.featuresCsv}
                onChange={(e) => setForm({ ...form, featuresCsv: e.target.value })}
                className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-xs font-mono"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg border border-slate-200 dark:border-white/15 px-4 py-2 text-xs"
              >
                Cancel
              </button>
              <button type="submit" className="rounded-lg bg-[#635BFF] px-4 py-2 text-xs font-semibold text-white">
                Save Product
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(archiveTarget)}
        title="Archive Product"
        message={`Archive "${archiveTarget?.name}"? It will be hidden from public product listings.`}
        confirmLabel="Archive"
        onConfirm={() => void handleArchive()}
        onCancel={() => setArchiveTarget(null)}
      />
    </AdminShell>
  );
}
