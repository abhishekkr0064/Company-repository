'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Edit, Archive, ExternalLink } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import DataTable, { type ColumnDef } from '@/components/admin/DataTable';
import RichTextEditor from '@/components/admin/RichTextEditor';
import ConfirmModal from '@/components/admin/ConfirmModal';
import { apiRequest } from '@/services/apiClient';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

interface BlogRow {
  _id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readTime: string;
  contentHtml: string;
  status: 'draft' | 'published' | 'scheduled' | 'archived';
}

export default function AdminBlogPage() {
  const qc = useQueryClient();
  const { toast } = useAdminAuth();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<BlogRow | null>(null);
  const [archiveTarget, setArchiveTarget] = useState<BlogRow | null>(null);

  const [form, setForm] = useState({
    title: '',
    slug: '',
    excerpt: '',
    category: 'Architecture',
    publishedAt: new Date().toISOString().slice(0, 10),
    readTime: '5 min read',
    contentHtml: '<p>Write your article…</p>',
    status: 'published' as 'draft' | 'published' | 'scheduled' | 'archived',
  });

  const { data, isLoading } = useQuery({
    queryKey: ['admin-blog'],
    queryFn: () => apiRequest<{ items: BlogRow[] }>('/admin/blog'),
  });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      await apiRequest(`/admin/blog/${editing._id}`, { method: 'PUT', body: form });
      toast('Blog article updated.');
    } else {
      await apiRequest('/admin/blog', { method: 'POST', body: form });
      toast('Blog article created.');
    }
    setModalOpen(false);
    await qc.invalidateQueries({ queryKey: ['admin-blog'] });
  };

  const columns = useMemo<ColumnDef<BlogRow>[]>(
    () => [
      { header: 'Title', accessorKey: 'title' },
      { header: 'Category', accessorKey: 'category' },
      { header: 'Published', accessorKey: 'publishedAt' },
      {
        header: 'Status',
        accessorKey: 'status',
        cell: ({ row }) => (
          <span className="rounded bg-emerald-500/15 text-emerald-500 px-2 py-0.5 text-xs">
            {row.original.status}
          </span>
        ),
      },
      {
        header: 'Actions',
        id: 'actions',
        cell: ({ row }) => (
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => {
                const b = row.original;
                setEditing(b);
                setForm({
                  title: b.title,
                  slug: b.slug,
                  excerpt: b.excerpt,
                  category: b.category,
                  publishedAt: b.publishedAt,
                  readTime: b.readTime,
                  contentHtml: b.contentHtml || '<p></p>',
                  status: b.status,
                });
                setModalOpen(true);
              }}
              className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-white/10"
            >
              <Edit className="h-3.5 w-3.5" />
            </button>
            <Link
              href={`/blog/${row.original.slug}`}
              target="_blank"
              className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-white/10"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setArchiveTarget(row.original)}
              className="p-1.5 rounded text-rose-500 hover:bg-rose-500/10"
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
      title="Blog Management"
      description="Author engineering notes and product updates using the Rich Text Editor."
      actions={
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setForm({
              title: '',
              slug: '',
              excerpt: '',
              category: 'Architecture',
              publishedAt: new Date().toISOString().slice(0, 10),
              readTime: '5 min read',
              contentHtml: '<p></p>',
              status: 'published',
            });
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#635BFF] px-3.5 py-2 text-xs font-semibold text-white"
        >
          <Plus className="h-4 w-4" /> Write Article
        </button>
      }
    >
      <DataTable data={data?.items || []} columns={columns} loading={isLoading} />

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 overflow-y-auto">
          <form
            onSubmit={handleSave}
            className="w-full max-w-3xl rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-6 space-y-4 my-8"
          >
            <h2 className="font-heading text-lg font-semibold">{editing ? 'Edit Article' : 'New Article'}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                required
                placeholder="Article Title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Slug"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm font-mono"
              />
              <input
                placeholder="Category"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
              />
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value as 'draft' | 'published' | 'scheduled' | 'archived' })
                }
                className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#080B16] px-3 py-2 text-sm"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
                <option value="scheduled">Scheduled</option>
                <option value="archived">Archived</option>
              </select>
            </div>
            <textarea
              rows={2}
              required
              placeholder="Short excerpt"
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
            />
            <RichTextEditor value={form.contentHtml} onChange={(html) => setForm({ ...form, contentHtml: html })} />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 text-xs">
                Cancel
              </button>
              <button type="submit" className="rounded-lg bg-[#635BFF] px-4 py-2 text-xs font-semibold text-white">
                Save Article
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(archiveTarget)}
        title="Archive Blog Post"
        message={`Archive "${archiveTarget?.title}"?`}
        onConfirm={async () => {
          if (!archiveTarget) return;
          await apiRequest(`/admin/blog/${archiveTarget._id}`, { method: 'DELETE' });
          setArchiveTarget(null);
          toast('Blog post archived.');
          await qc.invalidateQueries({ queryKey: ['admin-blog'] });
        }}
        onCancel={() => setArchiveTarget(null)}
      />
    </AdminShell>
  );
}
