'use client';

import React, { useCallback, useMemo, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Download, Kanban, Table2, Plus, MessageSquarePlus, Archive } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import DataTable, { type ColumnDef } from '@/components/admin/DataTable';
import { apiRequest, getApiBaseUrl } from '@/services/apiClient';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

const LEAD_STATUSES = [
  'New',
  'Contacted',
  'Qualified',
  'Demo Scheduled',
  'Demo Completed',
  'Proposal Sent',
  'Converted',
  'Lost',
];

interface LeadRow {
  _id: string;
  referenceId: string;
  fullName: string;
  email: string;
  organizationName: string;
  productInterest: string;
  source: string;
  status: string;
  priority: string;
  notes?: Array<{ authorName: string; note: string; createdAt: string }>;
}

export default function AdminLeadsPage() {
  const qc = useQueryClient();
  const { toast } = useAdminAuth();
  const [view, setView] = useState<'table' | 'kanban'>('table');
  const [selectedLead, setSelectedLead] = useState<LeadRow | null>(null);
  const [noteText, setNoteText] = useState('');
  const [newOpen, setNewOpen] = useState(false);
  const [newForm, setNewForm] = useState({
    fullName: '',
    email: '',
    organizationName: '',
    productInterest: 'scholastica-erp',
    priority: 'Medium',
  });

  const { data, isLoading } = useQuery({
    queryKey: ['admin-leads'],
    queryFn: () => apiRequest<{ items: LeadRow[] }>('/admin/leads'),
  });

  const updateLead = useCallback(
    async (id: string, body: Record<string, unknown>) => {
      await apiRequest(`/admin/leads/${id}`, { method: 'PUT', body });
      toast('Lead updated.');
      await qc.invalidateQueries({ queryKey: ['admin-leads'] });
    },
    [qc, toast]
  );

  const addNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead || !noteText.trim()) return;
    const updated = await apiRequest<LeadRow>(`/admin/leads/${selectedLead._id}/notes`, {
      method: 'POST',
      body: { note: noteText },
    });
    setSelectedLead(updated);
    setNoteText('');
    toast('Follow-up note added.');
    await qc.invalidateQueries({ queryKey: ['admin-leads'] });
  };

  const createLead = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiRequest('/admin/leads', { method: 'POST', body: newForm });
    setNewOpen(false);
    toast('Lead added.');
    await qc.invalidateQueries({ queryKey: ['admin-leads'] });
  };

  const columns = useMemo<ColumnDef<LeadRow>[]>(
    () => [
      { header: 'Ref', accessorKey: 'referenceId' },
      {
        header: 'Lead',
        accessorKey: 'fullName',
        cell: ({ row }) => (
          <div>
            <p className="font-semibold">{row.original.fullName}</p>
            <p className="text-xs text-slate-500">{row.original.email}</p>
          </div>
        ),
      },
      { header: 'Organization', accessorKey: 'organizationName' },
      { header: 'Product', accessorKey: 'productInterest' },
      {
        header: 'Stage',
        accessorKey: 'status',
        cell: ({ row }) => (
          <select
            value={row.original.status}
            onChange={(e) => void updateLead(row.original._id, { status: e.target.value })}
            className="rounded border border-slate-200 dark:border-white/15 bg-white dark:bg-[#080B16] px-2 py-1 text-xs"
          >
            {LEAD_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        ),
      },
      { header: 'Priority', accessorKey: 'priority' },
      {
        header: 'Actions',
        id: 'actions',
        cell: ({ row }) => (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedLead(row.original)}
              className="rounded p-1.5 hover:bg-slate-100 dark:hover:bg-white/10"
              title="Notes & Timeline"
            >
              <MessageSquarePlus className="h-3.5 w-3.5 text-[#635BFF]" />
            </button>
            <button
              type="button"
              onClick={async () => {
                await apiRequest(`/admin/leads/${row.original._id}`, { method: 'DELETE' });
                toast('Lead archived.');
                await qc.invalidateQueries({ queryKey: ['admin-leads'] });
              }}
              className="rounded p-1.5 text-rose-500 hover:bg-rose-500/10"
              title="Archive"
            >
              <Archive className="h-3.5 w-3.5" />
            </button>
          </div>
        ),
      },
    ],
    [qc, toast, updateLead]
  );

  const exportBase = `${getApiBaseUrl()}/admin/leads/export`;

  return (
    <AdminShell
      title="Lead Management CRM"
      description="Manage lead pipelines in Table or Kanban views, log follow-up notes, and export CSV/Excel spreadsheets."
      actions={
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 dark:border-white/15 p-0.5">
            <button
              type="button"
              onClick={() => setView('table')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs ${
                view === 'table' ? 'bg-[#635BFF] text-white' : ''
              }`}
            >
              <Table2 className="h-3.5 w-3.5" /> Table
            </button>
            <button
              type="button"
              onClick={() => setView('kanban')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs ${
                view === 'kanban' ? 'bg-[#635BFF] text-white' : ''
              }`}
            >
              <Kanban className="h-3.5 w-3.5" /> Kanban
            </button>
          </div>
          <a
            href={`${exportBase}?format=csv`}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-white/15 px-3 py-2 text-xs font-medium"
          >
            <Download className="h-3.5 w-3.5" /> CSV
          </a>
          <a
            href={`${exportBase}?format=xls`}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-white/15 px-3 py-2 text-xs font-medium"
          >
            <Download className="h-3.5 w-3.5" /> Excel
          </a>
          <button
            type="button"
            onClick={() => setNewOpen(true)}
            className="inline-flex items-center gap-1 rounded-lg bg-[#635BFF] px-3.5 py-2 text-xs font-semibold text-white"
          >
            <Plus className="h-3.5 w-3.5" /> Add Lead
          </button>
        </div>
      }
    >
      {view === 'table' ? (
        <DataTable data={data?.items || []} columns={columns} loading={isLoading} searchPlaceholder="Filter leads..." />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 overflow-x-auto">
          {LEAD_STATUSES.slice(0, 6).map((stage) => {
            const stageLeads = (data?.items || []).filter((l) => l.status === stage);
            return (
              <div
                key={stage}
                className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-3.5 space-y-2.5"
              >
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-2">
                  <span className="font-heading text-xs font-semibold">{stage}</span>
                  <span className="rounded bg-slate-100 dark:bg-white/10 px-1.5 py-0.5 text-[10px]">
                    {stageLeads.length}
                  </span>
                </div>
                {stageLeads.map((lead) => (
                  <div
                    key={lead._id}
                    onClick={() => setSelectedLead(lead)}
                    className="rounded-lg border border-slate-200/80 dark:border-white/10 bg-slate-50 dark:bg-[#080B16] p-3 cursor-pointer hover:border-[#635BFF]"
                  >
                    <p className="text-xs font-semibold">{lead.fullName}</p>
                    <p className="text-[11px] text-slate-500">{lead.organizationName}</p>
                    <p className="mt-1 text-[10px] font-tech text-[#00D4FF]">{lead.productInterest || 'General'}</p>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      )}

      {selectedLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-6 space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="font-heading text-lg font-semibold">{selectedLead.fullName}</h2>
                <p className="text-xs text-slate-500">
                  {selectedLead.organizationName} · {selectedLead.email}
                </p>
              </div>
              <button type="button" onClick={() => setSelectedLead(null)} className="text-xs">
                Close
              </button>
            </div>

            <form onSubmit={addNote} className="flex gap-2">
              <input
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Add follow-up note…"
                className="flex-1 rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
              />
              <button type="submit" className="rounded-lg bg-[#635BFF] px-3.5 py-2 text-xs font-semibold text-white">
                Add Note
              </button>
            </form>

            <div className="max-h-60 overflow-y-auto space-y-2">
              {(selectedLead.notes || []).map((n, i) => (
                <div key={i} className="rounded-lg border border-slate-100 dark:border-white/5 p-3 text-xs">
                  <p>{n.note}</p>
                  <p className="mt-1 text-[10px] text-slate-500">
                    {n.authorName} · {new Date(n.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
              {(selectedLead.notes || []).length === 0 && (
                <p className="text-xs text-slate-500">No notes yet.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {newOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <form
            onSubmit={createLead}
            className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-6 space-y-3"
          >
            <h2 className="font-heading text-lg font-semibold">Add Manual Lead</h2>
            <input
              required
              placeholder="Full Name"
              value={newForm.fullName}
              onChange={(e) => setNewForm({ ...newForm, fullName: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
            />
            <input
              required
              type="email"
              placeholder="Email"
              value={newForm.email}
              onChange={(e) => setNewForm({ ...newForm, email: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
            />
            <input
              placeholder="Organization"
              value={newForm.organizationName}
              onChange={(e) => setNewForm({ ...newForm, organizationName: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setNewOpen(false)} className="px-4 py-2 text-xs">
                Cancel
              </button>
              <button type="submit" className="rounded-lg bg-[#635BFF] px-4 py-2 text-xs font-semibold text-white">
                Create Lead
              </button>
            </div>
          </form>
        </div>
      )}
    </AdminShell>
  );
}
