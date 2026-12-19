'use client';

import React, { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Trash2 } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import { apiRequest } from '@/services/apiClient';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

interface FeatureItem {
  _id: string;
  productSlug: string;
  title: string;
  description: string;
  category: string;
}

export default function ProductFeaturesPage() {
  const qc = useQueryClient();
  const { toast } = useAdminAuth();
  const [filterSlug, setFilterSlug] = useState('all');
  const [productSlug, setProductSlug] = useState('scholastica-erp');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Core Platform');
  const [description, setDescription] = useState('');

  const { data } = useQuery({
    queryKey: ['admin-product-features'],
    queryFn: () => apiRequest<{ items: FeatureItem[] }>('/admin/product-features'),
  });

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiRequest('/admin/product-features', {
      method: 'POST',
      body: { productSlug, title, category, description },
    });
    setTitle('');
    setDescription('');
    toast('Feature added.');
    await qc.invalidateQueries({ queryKey: ['admin-product-features'] });
  };

  const handleDelete = async (id: string) => {
    await apiRequest(`/admin/product-features/${id}`, { method: 'DELETE' });
    toast('Feature removed.');
    await qc.invalidateQueries({ queryKey: ['admin-product-features'] });
  };

  const filtered = (data?.items || []).filter(
    (f) => filterSlug === 'all' || f.productSlug === filterSlug
  );

  return (
    <AdminShell
      title="Product Features"
      description="Manage granular module capability lists across Scholastica ERP, Workventory, and future platforms."
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={handleAdd}
          className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-5 space-y-3 h-fit"
        >
          <h2 className="font-heading text-base font-semibold">Add Product Feature</h2>
          <select
            value={productSlug}
            onChange={(e) => setProductSlug(e.target.value)}
            className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#080B16] px-3 py-2 text-sm"
          >
            <option value="scholastica-erp">Scholastica ERP</option>
            <option value="workventory">Workventory</option>
          </select>
          <input
            required
            placeholder="Feature title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
          />
          <input
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
          />
          <textarea
            rows={3}
            placeholder="Short capability description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#635BFF] py-2 text-xs font-semibold text-white"
          >
            <Plus className="h-4 w-4" /> Add Feature
          </button>
        </form>

        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <select
              value={filterSlug}
              onChange={(e) => setFilterSlug(e.target.value)}
              className="rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#101426] px-3 py-2 text-xs"
            >
              <option value="all">All Products</option>
              <option value="scholastica-erp">Scholastica ERP</option>
              <option value="workventory">Workventory</option>
            </select>
            <span className="text-xs text-slate-500">{filtered.length} features</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filtered.map((item) => (
              <div
                key={item._id}
                className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-4 flex items-start justify-between gap-3"
              >
                <div>
                  <span className="text-[10px] font-tech uppercase text-[#635BFF] dark:text-[#00D4FF]">
                    {item.productSlug} · {item.category}
                  </span>
                  <h3 className="mt-1 font-heading text-sm font-semibold">{item.title}</h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-[#A1ABC3]">{item.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => void handleDelete(item._id)}
                  className="text-rose-500 hover:bg-rose-500/10 p-1 rounded"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
