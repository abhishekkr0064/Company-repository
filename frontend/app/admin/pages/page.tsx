'use client';

import React, { useCallback, useMemo, useState } from 'react';
import Link from 'next/link';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Copy, Blocks, Archive, ExternalLink, Edit } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import DataTable, { type ColumnDef } from '@/components/admin/DataTable';
import ConfirmModal from '@/components/admin/ConfirmModal';
import { apiRequest } from '@/services/apiClient';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

interface PageRow {
  _id: string;
  title: string;
  slug: string;
  status: 'draft' | 'published' | 'archived';
  template: string;
  description?: string;
  updatedAt: string;
}

export default function WebsiteManagementPage() {
  const qc = useQueryClient();
  const { toast } = useAdminAuth();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<PageRow | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<PageRow | null>(null);

  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [status, setStatus] = useState<'draft' | 'published' | 'archived'>('draft');
  const [description, setDescription] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['admin-pages'],
    queryFn: () => apiRequest<{ items: PageRow[] }>('/admin/pages'),
  });

  const openNew = () => {
    setEditing(null);
    setTitle('');
    setSlug('');
    setStatus('draft');
    setDescription('');
    setModalOpen(true);
  };

  const openEdit = (row: PageRow) => {
    setEditing(row);
    setTitle(row.title);
    setSlug(row.slug);
    setStatus(row.status);
    setDescription(row.description || '');
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editing) {
        await apiRequest(`/admin/pages/${editing._id}`, {
          method: 'PUT',
          body: { title, slug, status, description },
        });
        toast('Page updated successfully.');
      } else {
        await apiRequest('/admin/pages', {
          method: 'POST',
          body: { title, slug, status, description, template: 'builder' },
        });
        toast('New page created.');
      }
      setModalOpen(false);
      await qc.invalidateQueries({ queryKey: ['admin-pages'] });
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Save failed', 'error');
    }
  };

  const handleDuplicate = useCallback(
    async (row: PageRow) => {
      await apiRequest(`/admin/pages/${row._id}/duplicate`, { method: 'POST' });
      toast('Page duplicated as draft.');
      await qc.invalidateQueries({ queryKey: ['admin-pages'] });
    },
    [qc, toast]
  );

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await apiRequest(`/admin/pages/${deleteTarget._id}`, { method: 'DELETE' });
    setDeleteTarget(null);
    toast('Page deleted.');
    await qc.invalidateQueries({ queryKey: ['admin-pages'] });
  };

  const columns = useMemo<ColumnDef<PageRow>[]>(
    () => [
      { header: 'Page Title', accessorKey: 'title' },
      {
        header: 'URL Path',
        accessorKey: 'slug',
        cell: ({ row }) => <span className="font-mono text-xs">/p/{row.original.slug}</span>,
      },
      {
        header: 'Status',
        accessorKey: 'status',
        cell: ({ row }) => (
          <span
            className={`rounded-md px-2 py-0.5 text-xs font-medium ${
              row.original.status === 'published'
                ? 'bg-emerald-500/15 text-emerald-500'
                : row.original.status === 'archived'
                ? 'bg-slate-500/15 text-slate-400'
                : 'bg-amber-500/15 text-amber-500'
            }`}
          >
            {row.original.status}
          </span>
        ),
      },
      { header: 'Template', accessorKey: 'template' },
      {
        header: 'Actions',
        id: 'actions',
        cell: ({ row }) => (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => openEdit(row.original)}
              className="rounded p-1.5 hover:bg-slate-100 dark:hover:bg-white/10"
              title="Edit metadata"
            >
              <Edit className="h-3.5 w-3.5" />
            </button>
            <Link
              href={`/admin/page-builder?slug=${row.original.slug}`}
              className="rounded p-1.5 hover:bg-slate-100 dark:hover:bg-white/10"
              title="Open in Page Builder"
            >
              <Blocks className="h-3.5 w-3.5 text-[#635BFF]" />
            </Link>
            <button
              type="button"
              onClick={() => void handleDuplicate(row.original)}
              className="rounded p-1.5 hover:bg-slate-100 dark:hover:bg-white/10"
              title="Duplicate page"
            >
              <Copy className="h-3.5 w-3.5" />
            </button>
            <Link
              href={`/p/${row.original.slug}`}
              target="_blank"
              className="rounded p-1.5 hover:bg-slate-100 dark:hover:bg-white/10"
              title="Preview live page"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setDeleteTarget(row.original)}
              className="rounded p-1.5 text-rose-500 hover:bg-rose-500/10"
              title="Delete page"
            >
              <Archive className="h-3.5 w-3.5" />
            </button>
          </div>
        ),
      },
    ],
    [handleDuplicate]
  );

  return (
    <AdminShell
      title="Website Management"
      description="Create, edit, publish, duplicate, and manage CMS pages rendered across AVERIQO."
      actions={
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#635BFF] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#5249F5]"
        >
          <Plus className="h-4 w-4" /> New CMS Page
        </button>
      }
    >
      <DataTable data={data?.items || []} columns={columns} loading={isLoading} searchPlaceholder="Search pages..." />

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <form
            onSubmit={handleSave}
            className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-6 space-y-4"
          >
            <h2 className="font-heading text-lg font-semibold">
              {editing ? 'Edit CMS Page' : 'Create CMS Page'}
            </h2>
            <div>
              <label className="block text-xs font-medium mb-1">Page Title</label>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1">Slug</label>
                <input
                  required
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="enterprise-security"
                  className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as 'draft' | 'published' | 'archived')}
                  className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#080B16] px-3 py-2 text-sm"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Description</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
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
                Save Page
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete CMS Page"
        message={`Delete "${deleteTarget?.title}"? This removes the page from Website Management.`}
        confirmLabel="Delete Page"
        onConfirm={() => void handleDelete()}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminShell>
  );
}
