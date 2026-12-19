'use client';

import React, { useMemo, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Shield, UserPlus } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import DataTable, { type ColumnDef } from '@/components/admin/DataTable';
import { apiRequest } from '@/services/apiClient';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

const MODULES = [
  'dashboard',
  'pages',
  'products',
  'solutions',
  'crm',
  'content',
  'careers',
  'media',
  'seo',
  'analytics',
  'settings',
  'users',
];

interface UserRow {
  _id: string;
  name: string;
  email: string;
  roleSlug: string;
  isActive: boolean;
  twoFactorEnabled?: boolean;
  lastLoginAt?: string;
}

interface RoleRow {
  _id: string;
  name: string;
  slug: string;
  description: string;
  permissions: string[];
}

export default function AdminUsersPage() {
  const qc = useQueryClient();
  const { toast } = useAdminAuth();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<RoleRow | null>(null);
  const [form, setForm] = useState({ name: '', email: '', password: '', roleSlug: 'editor' });

  const { data: usersData, isLoading } = useQuery({
    queryKey: ['admin-users'],
    queryFn: () => apiRequest<{ items: UserRow[] }>('/admin/users'),
  });

  const { data: rolesData } = useQuery({
    queryKey: ['admin-roles'],
    queryFn: () => apiRequest<{ items: RoleRow[] }>('/admin/roles'),
  });

  const createUser = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiRequest('/admin/users', { method: 'POST', body: form });
      setModalOpen(false);
      setForm({ name: '', email: '', password: '', roleSlug: 'editor' });
      toast('User created with Argon2id password hash.');
      await qc.invalidateQueries({ queryKey: ['admin-users'] });
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Unable to create user', 'error');
    }
  };

  const toggleRolePerm = (perm: string) => {
    if (!selectedRole) return;
    const exists = selectedRole.permissions.includes(perm);
    const next = exists
      ? selectedRole.permissions.filter((p) => p !== perm)
      : [...selectedRole.permissions, perm];
    setSelectedRole({ ...selectedRole, permissions: next });
  };

  const saveRole = async () => {
    if (!selectedRole) return;
    await apiRequest(`/admin/roles/${selectedRole._id}`, {
      method: 'PUT',
      body: { description: selectedRole.description, permissions: selectedRole.permissions },
    });
    setSelectedRole(null);
    toast('Role permissions updated.');
    await qc.invalidateQueries({ queryKey: ['admin-roles'] });
  };

  const columns = useMemo<ColumnDef<UserRow>[]>(
    () => [
      { header: 'Name', accessorKey: 'name' },
      { header: 'Email', accessorKey: 'email' },
      {
        header: 'Role',
        accessorKey: 'roleSlug',
        cell: ({ row }) => (
          <select
            value={row.original.roleSlug}
            onChange={async (e) => {
              await apiRequest(`/admin/users/${row.original._id}`, {
                method: 'PUT',
                body: { roleSlug: e.target.value },
              });
              toast('Role updated.');
              await qc.invalidateQueries({ queryKey: ['admin-users'] });
            }}
            className="rounded border border-slate-200 dark:border-white/15 bg-white dark:bg-[#080B16] px-2 py-1 text-xs"
          >
            {(rolesData?.items || []).map((r) => (
              <option key={r.slug} value={r.slug}>
                {r.name}
              </option>
            ))}
          </select>
        ),
      },
      {
        header: 'Status',
        accessorKey: 'isActive',
        cell: ({ row }) => (
          <button
            type="button"
            onClick={async () => {
              try {
                await apiRequest(`/admin/users/${row.original._id}`, {
                  method: 'PUT',
                  body: { isActive: !row.original.isActive },
                });
                toast('Status updated.');
                await qc.invalidateQueries({ queryKey: ['admin-users'] });
              } catch (err) {
                toast(err instanceof Error ? err.message : 'Action blocked', 'error');
              }
            }}
            className={`rounded px-2 py-0.5 text-xs ${
              row.original.isActive
                ? 'bg-emerald-500/15 text-emerald-500'
                : 'bg-rose-500/15 text-rose-500'
            }`}
          >
            {row.original.isActive ? 'Active' : 'Disabled'}
          </button>
        ),
      },
    ],
    [qc, rolesData, toast]
  );

  return (
    <AdminShell
      title="Users and Roles"
      description="Manage administrator accounts, Argon2id credentials, and Role-Based Access Control permissions."
      actions={
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#635BFF] px-3.5 py-2 text-xs font-semibold text-white"
        >
          <UserPlus className="h-4 w-4" /> Invite Admin User
        </button>
      }
    >
      <div className="space-y-8">
        <DataTable data={usersData?.items || []} columns={columns} loading={isLoading} />

        <div>
          <h2 className="font-heading text-lg font-semibold mb-3 flex items-center gap-2">
            <Shield className="h-4 w-4 text-[#00D4FF]" /> RBAC Role Matrix
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {(rolesData?.items || []).map((r) => (
              <div
                key={r._id}
                className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-4 flex flex-col justify-between"
              >
                <div>
                  <p className="font-heading text-sm font-semibold">{r.name}</p>
                  <p className="mt-1 text-xs text-slate-500">{r.description}</p>
                  <p className="mt-2 font-mono text-[11px] text-[#635BFF] dark:text-[#00D4FF]">
                    {r.permissions.join(', ')}
                  </p>
                </div>
                {r.slug !== 'super_admin' && (
                  <button
                    type="button"
                    onClick={() => setSelectedRole(r)}
                    className="mt-3 self-start rounded border border-slate-200 dark:border-white/15 px-2.5 py-1 text-xs hover:border-[#635BFF]"
                  >
                    Configure Permissions
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <form
            onSubmit={createUser}
            className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-6 space-y-3"
          >
            <h2 className="font-heading text-lg font-semibold">Create Admin Account</h2>
            <input
              required
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
            />
            <input
              required
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
            />
            <input
              required
              type="password"
              minLength={10}
              placeholder="Password (min 10 chars)"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
            />
            <select
              value={form.roleSlug}
              onChange={(e) => setForm({ ...form, roleSlug: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#080B16] px-3 py-2 text-sm"
            >
              {(rolesData?.items || []).map((r) => (
                <option key={r.slug} value={r.slug}>
                  {r.name}
                </option>
              ))}
            </select>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 text-xs">
                Cancel
              </button>
              <button type="submit" className="rounded-lg bg-[#635BFF] px-4 py-2 text-xs font-semibold text-white">
                Create User
              </button>
            </div>
          </form>
        </div>
      )}

      {selectedRole && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-6 space-y-4">
            <h2 className="font-heading text-lg font-semibold">Edit Permissions — {selectedRole.name}</h2>
            <div className="grid grid-cols-2 gap-2 max-h-72 overflow-y-auto text-xs">
              {MODULES.map((m) => (
                <div key={m} className="rounded-lg border border-slate-200 dark:border-white/10 p-2.5 space-y-1">
                  <p className="font-semibold capitalize">{m}</p>
                  <div className="flex gap-3">
                    {(['read', 'write'] as const).map((act) => {
                      const p = `${m}:${act}`;
                      return (
                        <label key={p} className="flex items-center gap-1 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={
                              selectedRole.permissions.includes(p) ||
                              selectedRole.permissions.includes(`${m}:*`)
                            }
                            onChange={() => toggleRolePerm(p)}
                          />
                          <span>{act}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setSelectedRole(null)} className="px-4 py-2 text-xs">
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void saveRole()}
                className="rounded-lg bg-[#635BFF] px-4 py-2 text-xs font-semibold text-white"
              >
                Save Role
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
