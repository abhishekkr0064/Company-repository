'use client';

import React, { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowDown, ArrowUp, Copy, Edit3, Plus, Search, Trash2, X } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import { apiRequest } from '@/services/apiClient';

export type FieldType =
  | 'text'
  | 'textarea'
  | 'number'
  | 'checkbox'
  | 'select'
  | 'tags'
  | 'url'
  | 'date';

export interface CrudFieldConfig {
  key: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  options?: Array<{ label: string; value: string }>;
  defaultValue?: unknown;
  helperText?: string;
}

export interface CrudColumnConfig<T> {
  key: string;
  label: string;
  render?: (item: T) => React.ReactNode;
}

export interface CrudRowAction<T> {
  label: string;
  className?: string;
  visible?: (item: T) => boolean;
  onClick: (item: T, refresh: () => void) => Promise<void> | void;
}

interface CrudTableManagerProps<T extends { _id: string }> {
  title: string;
  description: string;
  endpoint: string;
  queryKey: string;
  fields: CrudFieldConfig[];
  columns: CrudColumnConfig<T>[];
  searchKeys?: string[];
  statusFilterKey?: string;
  statusFilterOptions?: Array<{ label: string; value: string }>;
  reorderEndpoint?: string;
  duplicateEndpoint?: (id: string) => string;
  allowCreate?: boolean;
  allowDelete?: boolean;
  headerActions?: React.ReactNode;
  rowActions?: CrudRowAction<T>[];
  emptyMessage?: string;
  createLabel?: string;
}

function getValue(obj: Record<string, unknown>, key: string): unknown {
  return obj[key];
}

export function CrudTableManager<T extends { _id: string }>({
  title,
  description,
  endpoint,
  queryKey,
  fields,
  columns,
  searchKeys = [],
  statusFilterKey,
  statusFilterOptions = [],
  reorderEndpoint,
  duplicateEndpoint,
  allowCreate = true,
  allowDelete = true,
  headerActions,
  rowActions = [],
  emptyMessage = 'No records yet.',
  createLabel = 'Add New',
}: CrudTableManagerProps<T>) {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<T | null>(null);
  const [formState, setFormState] = useState<Record<string, unknown>>({});
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const { data, isLoading, refetch } = useQuery({
    queryKey: [queryKey],
    queryFn: () => apiRequest<T[] | { items?: T[] }>(endpoint),
  });

  const rows: T[] = useMemo(() => {
    if (Array.isArray(data)) return data;
    if (data && Array.isArray((data as { items?: T[] }).items)) {
      return (data as { items: T[] }).items;
    }
    return [];
  }, [data]);

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rows.filter((row) => {
      const rec = row as unknown as Record<string, unknown>;
      if (statusFilterKey && statusFilter !== 'all') {
        if (String(rec[statusFilterKey] ?? '') !== statusFilter) return false;
      }
      if (!q) return true;
      const keysToCheck = searchKeys.length > 0 ? searchKeys : Object.keys(rec);
      return keysToCheck.some((k) => String(rec[k] ?? '').toLowerCase().includes(q));
    });
  }, [rows, search, searchKeys, statusFilter, statusFilterKey]);

  const invalidate = () => {
    void queryClient.invalidateQueries({ queryKey: [queryKey] });
  };

  function openCreate() {
    const defaults: Record<string, unknown> = {};
    for (const field of fields) {
      if (field.defaultValue !== undefined) {
        defaults[field.key] = field.defaultValue;
      } else if (field.type === 'checkbox') {
        defaults[field.key] = false;
      } else if (field.type === 'tags') {
        defaults[field.key] = '';
      } else if (field.type === 'number') {
        defaults[field.key] = 0;
      } else {
        defaults[field.key] = '';
      }
    }
    setEditingItem(null);
    setFormState(defaults);
    setFeedback(null);
    setModalOpen(true);
  }

  function openEdit(item: T) {
    const rec = item as unknown as Record<string, unknown>;
    const initial: Record<string, unknown> = {};
    for (const field of fields) {
      const raw = getValue(rec, field.key);
      if (field.type === 'tags') {
        initial[field.key] = Array.isArray(raw) ? raw.join(', ') : String(raw ?? '');
      } else if (field.type === 'checkbox') {
        initial[field.key] = Boolean(raw);
      } else if (field.type === 'date' && raw) {
        initial[field.key] = String(raw).slice(0, 10);
      } else {
        initial[field.key] = raw ?? '';
      }
    }
    setEditingItem(item);
    setFormState(initial);
    setFeedback(null);
    setModalOpen(true);
  }

  const saveMutation = useMutation({
    mutationFn: async () => {
      const payload: Record<string, unknown> = {};
      for (const field of fields) {
        const val = formState[field.key];
        if (field.type === 'tags') {
          payload[field.key] = String(val ?? '')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);
        } else if (field.type === 'number') {
          payload[field.key] = val === '' || val === null ? 0 : Number(val);
        } else if (field.type === 'checkbox') {
          payload[field.key] = Boolean(val);
        } else {
          payload[field.key] = val === '' && field.type === 'date' ? null : val;
        }
      }
      if (editingItem) {
        return apiRequest(`${endpoint}/${editingItem._id}`, {
          method: 'PUT',
          body: payload,
        });
      }
      return apiRequest(endpoint, { method: 'POST', body: payload });
    },
    onSuccess: () => {
      setModalOpen(false);
      setFeedback({ type: 'ok', text: editingItem ? 'Updated successfully.' : 'Created successfully.' });
      invalidate();
    },
    onError: (err) => {
      setFeedback({ type: 'err', text: err instanceof Error ? err.message : 'Save failed.' });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest(`${endpoint}/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      setFeedback({ type: 'ok', text: 'Deleted successfully.' });
      invalidate();
    },
    onError: (err) => {
      setFeedback({ type: 'err', text: err instanceof Error ? err.message : 'Delete failed.' });
    },
  });

  const duplicateMutation = useMutation({
    mutationFn: (id: string) => {
      if (!duplicateEndpoint) throw new Error('Duplicate unsupported');
      return apiRequest(duplicateEndpoint(id), { method: 'POST' });
    },
    onSuccess: () => {
      setFeedback({ type: 'ok', text: 'Duplicated as draft.' });
      invalidate();
    },
    onError: (err) => {
      setFeedback({ type: 'err', text: err instanceof Error ? err.message : 'Duplicate failed.' });
    },
  });

  async function moveRow(index: number, direction: -1 | 1) {
    if (!reorderEndpoint) return;
    const target = index + direction;
    if (target < 0 || target >= rows.length) return;
    const next = [...rows];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    try {
      await apiRequest(reorderEndpoint, {
        method: 'POST',
        body: { orderedIds: next.map((r) => r._id) },
      });
      invalidate();
    } catch (err) {
      setFeedback({ type: 'err', text: err instanceof Error ? err.message : 'Reorder failed.' });
    }
  }

  return (
    <AdminShell
      title={title}
      description={description}
      actions={
        <div className="flex flex-wrap items-center gap-2">
          {headerActions}
          {allowCreate && (
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#635BFF] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#5249F5] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              {createLabel}
            </button>
          )}
        </div>
      }
    >
      {feedback && (
        <div
          className={`mb-4 rounded-lg border px-3.5 py-2.5 text-xs ${
            feedback.type === 'ok'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-950/30 dark:text-emerald-200'
              : 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-500/30 dark:bg-rose-950/30 dark:text-rose-200'
          }`}
        >
          {feedback.text}
        </div>
      )}

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search records…"
            className="w-full rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] pl-8 pr-3 py-2 text-xs"
          />
        </div>
        {statusFilterKey && statusFilterOptions.length > 0 && (
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] px-3 py-2 text-xs"
          >
            <option value="all">All statuses</option>
            {statusFilterOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        )}
        <span className="text-xs text-slate-500 tabular-nums">
          {filteredRows.length} record{filteredRows.length === 1 ? '' : 's'}
        </span>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426]">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-[#0C1020] text-[11px] uppercase tracking-wider text-slate-500">
            <tr>
              {reorderEndpoint && <th className="px-3 py-3 w-16">Order</th>}
              {columns.map((col) => (
                <th key={col.key} className="px-4 py-3 font-semibold">
                  {col.label}
                </th>
              ))}
              <th className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/5">
            {isLoading && (
              <tr>
                <td colSpan={columns.length + (reorderEndpoint ? 2 : 1)} className="px-4 py-8 text-center text-slate-500">
                  Loading records…
                </td>
              </tr>
            )}
            {!isLoading && filteredRows.length === 0 && (
              <tr>
                <td colSpan={columns.length + (reorderEndpoint ? 2 : 1)} className="px-4 py-10 text-center text-slate-500">
                  {emptyMessage}
                </td>
              </tr>
            )}
            {filteredRows.map((item) => {
              const originalIndex = rows.findIndex((r) => r._id === item._id);
              const rec = item as unknown as Record<string, unknown>;
              return (
                <tr key={item._id} className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02]">
                  {reorderEndpoint && (
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => void moveRow(originalIndex, -1)}
                          disabled={originalIndex <= 0}
                          aria-label="Move up"
                          className="rounded p-1 hover:bg-slate-100 dark:hover:bg-white/10 disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => void moveRow(originalIndex, 1)}
                          disabled={originalIndex >= rows.length - 1}
                          aria-label="Move down"
                          className="rounded p-1 hover:bg-slate-100 dark:hover:bg-white/10 disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  )}
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-3 align-top">
                      {col.render ? col.render(item) : String(rec[col.key] ?? '—')}
                    </td>
                  ))}
                  <td className="px-4 py-3 text-right align-top">
                    <div className="inline-flex flex-wrap items-center justify-end gap-1.5">
                      {rowActions
                        .filter((action) => (action.visible ? action.visible(item) : true))
                        .map((action) => (
                          <button
                            key={action.label}
                            type="button"
                            onClick={() => void action.onClick(item, () => void refetch())}
                            className={
                              action.className ||
                              'rounded border border-slate-200 dark:border-white/15 px-2 py-1 text-[11px] font-medium hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer'
                            }
                          >
                            {action.label}
                          </button>
                        ))}
                      {duplicateEndpoint && (
                        <button
                          type="button"
                          onClick={() => duplicateMutation.mutate(item._id)}
                          aria-label="Duplicate"
                          className="rounded border border-slate-200 dark:border-white/15 p-1.5 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
                        >
                          <Copy className="h-3.5 w-3.5" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => openEdit(item)}
                        aria-label="Edit"
                        className="rounded border border-slate-200 dark:border-white/15 p-1.5 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      {allowDelete && (
                        <button
                          type="button"
                          onClick={() => {
                            if (confirm('Delete this record permanently?')) {
                              deleteMutation.mutate(item._id);
                            }
                          }}
                          aria-label="Delete"
                          className="rounded border border-rose-200 dark:border-rose-500/30 p-1.5 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#0C1020] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3 mb-4">
              <h2 className="font-heading text-base font-semibold">
                {editingItem ? `Edit ${title}` : `Create ${title}`}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                saveMutation.mutate();
              }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {fields.map((field) => {
                const isWide = field.type === 'textarea' || field.type === 'tags';
                return (
                  <div key={field.key} className={isWide ? 'sm:col-span-2' : ''}>
                    {field.type === 'checkbox' ? (
                      <label className="flex items-center gap-2 text-xs font-medium pt-5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(formState[field.key])}
                          onChange={(e) =>
                            setFormState((prev) => ({ ...prev, [field.key]: e.target.checked }))
                          }
                          className="h-4 w-4 rounded border-slate-300"
                        />
                        <span>{field.label}</span>
                      </label>
                    ) : (
                      <>
                        <label className="block text-xs font-medium mb-1">
                          {field.label}
                          {field.required ? ' *' : ''}
                        </label>
                        {field.type === 'textarea' ? (
                          <textarea
                            rows={3}
                            required={field.required}
                            placeholder={field.placeholder}
                            value={String(formState[field.key] ?? '')}
                            onChange={(e) =>
                              setFormState((prev) => ({ ...prev, [field.key]: e.target.value }))
                            }
                            className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#101426] px-3 py-2 text-xs"
                          />
                        ) : field.type === 'select' ? (
                          <select
                            required={field.required}
                            value={String(formState[field.key] ?? '')}
                            onChange={(e) =>
                              setFormState((prev) => ({ ...prev, [field.key]: e.target.value }))
                            }
                            className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#101426] px-3 py-2 text-xs"
                          >
                            {(field.options || []).map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            type={field.type === 'tags' ? 'text' : field.type}
                            required={field.required}
                            placeholder={
                              field.placeholder ||
                              (field.type === 'tags' ? 'Comma-separated values' : undefined)
                            }
                            value={String(formState[field.key] ?? '')}
                            onChange={(e) =>
                              setFormState((prev) => ({ ...prev, [field.key]: e.target.value }))
                            }
                            className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#101426] px-3 py-2 text-xs"
                          />
                        )}
                      </>
                    )}
                    {field.helperText && (
                      <p className="mt-1 text-[10px] text-slate-400">{field.helperText}</p>
                    )}
                  </div>
                );
              })}

              <div className="sm:col-span-2 flex items-center justify-end gap-2 pt-3 border-t border-slate-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-lg border border-slate-200 dark:border-white/15 px-4 py-2 text-xs font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saveMutation.isPending}
                  className="rounded-lg bg-[#635BFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5249F5] disabled:opacity-60 cursor-pointer"
                >
                  {saveMutation.isPending ? 'Saving…' : editingItem ? 'Save Changes' : 'Create Record'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminShell>
  );
}

export default CrudTableManager;
