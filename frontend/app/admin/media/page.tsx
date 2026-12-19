'use client';

import React, { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Copy, Trash2, Upload } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import ConfirmModal from '@/components/admin/ConfirmModal';
import { apiRequest, getApiBaseUrl } from '@/services/apiClient';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

interface MediaRow {
  _id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  url: string;
  altText: string;
  createdAt: string;
}

export default function AdminMediaPage() {
  const qc = useQueryClient();
  const { toast } = useAdminAuth();
  const [uploading, setUploading] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<MediaRow | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ['admin-media'],
    queryFn: () => apiRequest<{ items: MediaRow[] }>('/admin/media'),
  });

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('folder', 'general');
      fd.append('altText', file.name);
      await apiRequest('/admin/media', { method: 'POST', body: fd });
      toast('Media file uploaded.');
      await qc.invalidateQueries({ queryKey: ['admin-media'] });
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Upload failed', 'error');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <AdminShell
      title="Media Library"
      description="Upload and manage visual assets for products, blogs, and CMS pages."
      actions={
        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#635BFF] px-3.5 py-2 text-xs font-semibold text-white">
          <Upload className="h-4 w-4" />
          <span>{uploading ? 'Uploading…' : 'Upload Asset'}</span>
          <input type="file" accept="image/*,application/pdf" className="hidden" onChange={handleUpload} />
        </label>
      }
    >
      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-40 rounded-xl bg-slate-200/40 dark:bg-white/5 animate-pulse" />
          ))}
        </div>
      ) : (data?.items || []).length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 dark:border-white/15 p-12 text-center text-sm text-slate-500">
          No uploaded media assets yet. Click Upload Asset to add images or PDFs.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {(data?.items || []).map((item) => {
            const fullUrl = item.url.startsWith('/api')
              ? `${getApiBaseUrl().replace(/\/api$/, '')}${item.url}`
              : item.url;
            return (
              <div
                key={item._id}
                className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] overflow-hidden"
              >
                <div className="h-36 bg-slate-100 dark:bg-[#080B16] flex items-center justify-center overflow-hidden">
                  {item.mimeType.startsWith('image/') ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={fullUrl}
                      alt={item.altText || item.originalName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="font-tech text-xs text-slate-400">{item.mimeType}</span>
                  )}
                </div>
                <div className="p-3 space-y-2">
                  <p className="truncate text-xs font-medium">{item.originalName}</p>
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>{(item.size / 1024).toFixed(1)} KB</span>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          void navigator.clipboard.writeText(item.url);
                          toast('Asset URL copied.');
                        }}
                        className="p-1 hover:text-white"
                        title="Copy URL"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(item)}
                        className="p-1 text-rose-500"
                        title="Delete"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Media Asset"
        message={`Delete "${deleteTarget?.originalName}" from storage?`}
        onConfirm={async () => {
          if (!deleteTarget) return;
          await apiRequest(`/admin/media/${deleteTarget._id}`, { method: 'DELETE' });
          setDeleteTarget(null);
          toast('Asset deleted.');
          await qc.invalidateQueries({ queryKey: ['admin-media'] });
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminShell>
  );
}
