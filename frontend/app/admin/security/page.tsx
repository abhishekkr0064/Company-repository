'use client';

import React, { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { KeyRound, ShieldCheck, Trash2, Save } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import { apiRequest } from '@/services/apiClient';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

interface SessionRow {
  _id: string;
  ipAddress: string;
  userAgent: string;
  createdAt: string;
  isCurrent: boolean;
}

export default function AdminSecurityPage() {
  const qc = useQueryClient();
  const { user, refresh, toast } = useAdminAuth();
  const [qrUrl, setQrUrl] = useState<string | null>(null);
  const [secret, setSecret] = useState('');
  const [totpCode, setTotpCode] = useState('');

  const { data: sessionsData } = useQuery({
    queryKey: ['admin-sessions'],
    queryFn: () => apiRequest<{ sessions: SessionRow[] }>('/auth/sessions'),
  });

  const { data: settingsData } = useQuery({
    queryKey: ['admin-settings'],
    queryFn: () =>
      apiRequest<{
        turnstile?: { enabled: boolean; siteKey: string; secretKey: string };
        security?: { sessionTimeoutHours: number; maxLoginAttempts: number };
      }>('/admin/settings'),
  });

  const [turnstileDraft, setTurnstile] = useState<{ enabled: boolean; siteKey: string; secretKey: string } | null>(null);
  const [timeoutDraft, setTimeoutHours] = useState<number | null>(null);

  const turnstile = turnstileDraft ?? settingsData?.turnstile ?? { enabled: false, siteKey: '', secretKey: '' };
  const timeoutHours = timeoutDraft ?? settingsData?.security?.sessionTimeoutHours ?? 24;

  const start2FA = async () => {
    const res = await apiRequest<{ qrDataUrl: string; secret: string }>('/auth/2fa/setup', {
      method: 'POST',
    });
    setQrUrl(res.qrDataUrl);
    setSecret(res.secret);
  };

  const enable2FA = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiRequest('/auth/2fa/enable', { method: 'POST', body: { code: totpCode } });
      setQrUrl(null);
      setTotpCode('');
      await refresh();
      toast('Two-Factor Authentication enabled.');
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Invalid TOTP code', 'error');
    }
  };

  const disable2FA = async () => {
    await apiRequest('/auth/2fa/disable', { method: 'POST' });
    await refresh();
    toast('Two-Factor Authentication disabled.');
  };

  const saveSecurity = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiRequest('/admin/settings', {
      method: 'PUT',
      body: {
        turnstile,
        security: { sessionTimeoutHours: timeoutHours },
      },
    });
    toast('Security & Turnstile settings saved.');
  };

  return (
    <AdminShell
      title="Security Settings"
      description="Configure TOTP Two-Factor Authentication, Cloudflare Turnstile bot defense, and active sessions."
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* TOTP 2FA */}
        <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-base font-semibold flex items-center gap-2">
              <KeyRound className="h-4 w-4 text-[#00D4FF]" /> Two-Factor Authentication (TOTP)
            </h2>
            <span
              className={`rounded px-2 py-0.5 text-xs ${
                user?.twoFactorEnabled ? 'bg-emerald-500/15 text-emerald-500' : 'bg-slate-500/15 text-slate-400'
              }`}
            >
              {user?.twoFactorEnabled ? 'Enabled' : 'Disabled'}
            </span>
          </div>

          {user?.twoFactorEnabled ? (
            <button
              type="button"
              onClick={() => void disable2FA()}
              className="rounded-lg border border-rose-500/40 px-4 py-2 text-xs font-semibold text-rose-500"
            >
              Disable 2FA
            </button>
          ) : qrUrl ? (
            <form onSubmit={enable2FA} className="space-y-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={qrUrl} alt="TOTP QR Code" className="rounded-lg bg-white p-2 w-44 h-44" />
              <p className="font-mono text-xs text-slate-500">Manual key: {secret}</p>
              <div className="flex gap-2">
                <input
                  required
                  placeholder="Enter 6-digit code"
                  value={totpCode}
                  onChange={(e) => setTotpCode(e.target.value)}
                  className="rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm font-mono"
                />
                <button type="submit" className="rounded-lg bg-[#635BFF] px-4 py-2 text-xs font-semibold text-white">
                  Verify & Enable
                </button>
              </div>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => void start2FA()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#635BFF] px-4 py-2 text-xs font-semibold text-white"
            >
              <ShieldCheck className="h-4 w-4" /> Set Up Authenticator App
            </button>
          )}
        </div>

        {/* Turnstile & Sessions Policy */}
        <form
          onSubmit={saveSecurity}
          className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-6 space-y-4"
        >
          <h2 className="font-heading text-base font-semibold">Bot Protection & Session Policy</h2>
          <label className="flex items-center gap-2 text-xs font-medium cursor-pointer">
            <input
              type="checkbox"
              checked={turnstile.enabled}
              onChange={(e) => setTurnstile({ ...turnstile, enabled: e.target.checked })}
            />
            <span>Enforce Cloudflare Turnstile on Public Forms</span>
          </label>
          <input
            placeholder="Turnstile Site Key"
            value={turnstile.siteKey}
            onChange={(e) => setTurnstile({ ...turnstile, siteKey: e.target.value })}
            className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm font-mono"
          />
          <input
            type="password"
            placeholder="Turnstile Secret Key"
            value={turnstile.secretKey}
            onChange={(e) => setTurnstile({ ...turnstile, secretKey: e.target.value })}
            className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm font-mono"
          />
          <div>
            <label className="block text-xs font-medium mb-1">Session Lifetime (Hours)</label>
            <input
              type="number"
              min={1}
              max={168}
              value={timeoutHours}
              onChange={(e) => setTimeoutHours(Number(e.target.value))}
              className="w-32 rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#635BFF] px-4 py-2 text-xs font-semibold text-white"
          >
            <Save className="h-3.5 w-3.5" /> Save Security Policy
          </button>
        </form>
      </div>

      {/* Active Sessions */}
      <div className="mt-6 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-6">
        <h2 className="font-heading text-base font-semibold mb-3">Active Administrator Sessions</h2>
        <div className="space-y-2 text-xs">
          {(sessionsData?.sessions || []).map((s) => (
            <div
              key={s._id}
              className="flex items-center justify-between rounded-lg border border-slate-100 dark:border-white/5 p-3"
            >
              <div>
                <p className="font-medium">
                  {s.isCurrent ? 'Current Session' : 'Session'} · {s.ipAddress || 'localhost'}
                </p>
                <p className="text-slate-500 truncate max-w-xl">{s.userAgent}</p>
              </div>
              {!s.isCurrent && (
                <button
                  type="button"
                  onClick={async () => {
                    await apiRequest(`/auth/sessions/${s._id}`, { method: 'DELETE' });
                    toast('Session revoked.');
                    await qc.invalidateQueries({ queryKey: ['admin-sessions'] });
                  }}
                  className="inline-flex items-center gap-1 text-rose-500"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Revoke
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
