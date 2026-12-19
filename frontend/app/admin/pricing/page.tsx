'use client';

import React, { useMemo, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Edit, Trash2 } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import DataTable, { type ColumnDef } from '@/components/admin/DataTable';
import ConfirmModal from '@/components/admin/ConfirmModal';
import { apiRequest } from '@/services/apiClient';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

interface PricingRow {
  _id: string;
  productSlug: string;
  name: string;
  badge: string;
  billingModel: string;
  priceLabel: string;
  features: string[];
  status: 'draft' | 'published';
}

export default function ProductPricingPage() {
  const qc = useQueryClient();
  const { toast } = useAdminAuth();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<PricingRow | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<PricingRow | null>(null);

  const [form, setForm] = useState({
    productSlug: 'scholastica-erp',
    name: '',
    badge: '',
    billingModel: 'Annual Per-Seat Licensing',
    priceLabel: 'Custom Quote',
    featuresCsv: '',
    status: 'published' as 'draft' | 'published',
  });

  const { data, isLoading } = useQuery({
    queryKey: ['admin-pricing'],
    queryFn: () => apiRequest<{ items: PricingRow[] }>('/admin/pricing'),
  });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const body = {
      ...form,
      features: form.featuresCsv.split('\n').map((s) => s.trim()).filter(Boolean),
    };
    if (editing) {
      await apiRequest(`/admin/pricing/${editing._id}`, { method: 'PUT', body });
      toast('Pricing plan updated.');
    } else {
      await apiRequest('/admin/pricing', { method: 'POST', body });
      toast('Pricing plan created.');
    }
    setModalOpen(false);
    await qc.invalidateQueries({ queryKey: ['admin-pricing'] });
  };

  const columns = useMemo<ColumnDef<PricingRow>[]>(
    () => [
      { header: 'Plan Name', accessorKey: 'name' },
      { header: 'Product', accessorKey: 'productSlug' },
      { header: 'Billing Model', accessorKey: 'billingModel' },
      { header: 'Price Label', accessorKey: 'priceLabel' },
      { header: 'Status', accessorKey: 'status' },
      {
        header: 'Actions',
        id: 'actions',
        cell: ({ row }) => (
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => {
                const p = row.original;
                setEditing(p);
                setForm({
                  productSlug: p.productSlug,
                  name: p.name,
                  badge: p.badge || '',
                  billingModel: p.billingModel,
                  priceLabel: p.priceLabel,
                  featuresCsv: (p.features || []).join('\n'),
                  status: p.status,
                });
                setModalOpen(true);
              }}
              className="p-1.5 rounded hover:bg-slate-100 dark:hover:bg-white/10"
            >
              <Edit className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setDeleteTarget(row.original)}
              className="p-1.5 rounded text-rose-500 hover:bg-rose-500/10"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ),
      },
    ],
    []
  );

  return (
    <AdminShell
      title="Product Pricing"
      description="Configure enterprise & institutional licensing tiers for AVERIQO products."
      actions={
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setForm({
              productSlug: 'scholastica-erp',
              name: '',
              badge: '',
              billingModel: 'Annual Per-Seat Licensing',
              priceLabel: 'Custom Quote',
              featuresCsv: '',
              status: 'published',
            });
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#635BFF] px-3.5 py-2 text-xs font-semibold text-white"
        >
          <Plus className="h-4 w-4" /> Add Pricing Tier
        </button>
      }
    >
      <DataTable data={data?.items || []} columns={columns} loading={isLoading} />

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <form
            onSubmit={handleSave}
            className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-6 space-y-3"
          >
            <h2 className="font-heading text-lg font-semibold">{editing ? 'Edit Plan' : 'New Pricing Plan'}</h2>
            <select
              value={form.productSlug}
              onChange={(e) => setForm({ ...form, productSlug: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#080B16] px-3 py-2 text-sm"
            >
              <option value="scholastica-erp">Scholastica ERP</option>
              <option value="workventory">Workventory</option>
            </select>
            <input
              required
              placeholder="Tier Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
            />
            <input
              placeholder="Billing Model"
              value={form.billingModel}
              onChange={(e) => setForm({ ...form, billingModel: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
            />
            <input
              placeholder="Price Label"
              value={form.priceLabel}
              onChange={(e) => setForm({ ...form, priceLabel: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
            />
            <textarea
              rows={4}
              placeholder="Included capabilities (one per line)"
              value={form.featuresCsv}
              onChange={(e) => setForm({ ...form, featuresCsv: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-xs"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 text-xs">
                Cancel
              </button>
              <button type="submit" className="rounded-lg bg-[#635BFF] px-4 py-2 text-xs font-semibold text-white">
                Save Tier
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Pricing Tier"
        message={`Delete "${deleteTarget?.name}"?`}
        onConfirm={async () => {
          if (!deleteTarget) return;
          await apiRequest(`/admin/pricing/${deleteTarget._id}`, { method: 'DELETE' });
          setDeleteTarget(null);
          toast('Pricing tier deleted.');
          await qc.invalidateQueries({ queryKey: ['admin-pricing'] });
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </AdminShell>
  );
}
