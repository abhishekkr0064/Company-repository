'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Lock, ShieldCheck, KeyRound, Loader2 } from 'lucide-react';
import { AveriqoLogo } from '@/components/brand/AveriqoLogo';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';
import { apiRequest } from '@/services/apiClient';

function AdminLoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const resetToken = searchParams.get('resetToken');
  const { refresh } = useAdminAuth();

  const [checkingSetup, setCheckingSetup] = useState(true);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [mode, setMode] = useState<'login' | 'forgot' | 'reset'>(resetToken ? 'reset' : 'login');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [requires2FA, setRequires2FA] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    apiRequest<{ needsSetup: boolean }>('/auth/setup-status')
      .then((res) => setNeedsSetup(Boolean(res.needsSetup)))
      .catch(() => {})
      .finally(() => setCheckingSetup(false));
  }, []);

  const handleBootstrap = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await apiRequest('/auth/setup', {
        method: 'POST',
        body: { name, email, password },
      });
      await refresh();
      router.replace('/admin');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create administrator.');
    } finally {
      setBusy(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res = await apiRequest<{ requires2FA?: boolean }>('/auth/login', {
        method: 'POST',
        body: { email, password, totpCode: requires2FA ? totpCode : undefined },
      });
      if (res.requires2FA) {
        setRequires2FA(true);
        setBusy(false);
        return;
      }
      await refresh();
      router.replace('/admin');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid credentials.');
    } finally {
      setBusy(false);
    }
  };

  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res = await apiRequest<{ message: string }>('/auth/forgot-password', {
        method: 'POST',
        body: { email },
      });
      setNotice(res.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to process request.');
    } finally {
      setBusy(false);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res = await apiRequest<{ message: string }>('/auth/reset-password', {
        method: 'POST',
        body: { token: resetToken, password: newPassword },
      });
      setNotice(res.message);
      setMode('login');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reset password.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080B16] text-white flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#101426] p-8 shadow-2xl">
        <div className="mb-6 flex items-center justify-between">
          <AveriqoLogo />
          <span className="rounded-md bg-[#635BFF]/15 px-2.5 py-1 font-tech text-[11px] text-[#00D4FF]">
            Admin Console
          </span>
        </div>

        {checkingSetup ? (
          <div className="py-12 text-center">
            <Loader2 className="h-6 w-6 animate-spin mx-auto text-[#635BFF]" />
          </div>
        ) : needsSetup ? (
          <form onSubmit={handleBootstrap} className="space-y-4">
            <div className="rounded-xl border border-[#635BFF]/30 bg-[#635BFF]/10 p-3.5 text-xs text-slate-200">
              <p className="font-semibold text-white flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#00D4FF]" />
                Initial Super Admin Setup
              </p>
              <p className="mt-1 opacity-85">
                Claim this workspace by creating your primary Super Admin account. This one-time setup locks automatically once saved.
              </p>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Platform Administrator"
                className="w-full rounded-lg border border-white/15 bg-[#080B16] px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Admin Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@averiqo.com"
                className="w-full rounded-lg border border-white/15 bg-[#080B16] px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Password (min 10 characters)
              </label>
              <input
                type="password"
                required
                minLength={10}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-white/15 bg-[#080B16] px-3.5 py-2.5 text-sm"
              />
            </div>
            {error && <p className="text-xs text-rose-400">{error}</p>}
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-xl bg-[#635BFF] py-2.5 text-sm font-semibold text-white hover:bg-[#5249F5] disabled:opacity-60"
            >
              {busy ? 'Creating Super Admin…' : 'Create Super Admin Account'}
            </button>
          </form>
        ) : mode === 'forgot' ? (
          <form onSubmit={handleForgot} className="space-y-4">
            <h1 className="font-heading text-xl font-semibold">Reset Administrator Password</h1>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Registered Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-white/15 bg-[#080B16] px-3.5 py-2.5 text-sm"
              />
            </div>
            {error && <p className="text-xs text-rose-400">{error}</p>}
            {notice && <p className="text-xs text-emerald-400">{notice}</p>}
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-xl bg-[#635BFF] py-2.5 text-sm font-semibold text-white"
            >
              {busy ? 'Sending…' : 'Send Reset Link'}
            </button>
            <button
              type="button"
              onClick={() => setMode('login')}
              className="w-full text-xs text-slate-400 hover:text-white"
            >
              Back to Sign In
            </button>
          </form>
        ) : mode === 'reset' ? (
          <form onSubmit={handleReset} className="space-y-4">
            <h1 className="font-heading text-xl font-semibold">Choose New Password</h1>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">New Password (min 10 chars)</label>
              <input
                type="password"
                required
                minLength={10}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full rounded-lg border border-white/15 bg-[#080B16] px-3.5 py-2.5 text-sm"
              />
            </div>
            {error && <p className="text-xs text-rose-400">{error}</p>}
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-xl bg-[#635BFF] py-2.5 text-sm font-semibold text-white"
            >
              {busy ? 'Updating…' : 'Reset Password'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="flex items-center gap-2 text-slate-300">
              <Lock className="h-4 w-4 text-[#00D4FF]" />
              <h1 className="font-heading text-xl font-semibold text-white">Sign in to AVERIQO</h1>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@averiqo.com"
                className="w-full rounded-lg border border-white/15 bg-[#080B16] px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-white/15 bg-[#080B16] px-3.5 py-2.5 text-sm"
              />
            </div>
            {requires2FA && (
              <div>
                <label className="block text-xs font-medium text-[#00D4FF] mb-1 flex items-center gap-1">
                  <KeyRound className="h-3.5 w-3.5" />
                  6-Digit Authenticator Code
                </label>
                <input
                  type="text"
                  required
                  value={totpCode}
                  onChange={(e) => setTotpCode(e.target.value)}
                  placeholder="123456"
                  className="w-full rounded-lg border border-[#00D4FF]/40 bg-[#080B16] px-3.5 py-2.5 text-sm font-mono tracking-widest"
                />
              </div>
            )}
            {error && <p className="text-xs text-rose-400">{error}</p>}
            {notice && <p className="text-xs text-emerald-400">{notice}</p>}
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-xl bg-[#635BFF] py-2.5 text-sm font-semibold text-white hover:bg-[#5249F5] disabled:opacity-60"
            >
              {busy ? 'Authenticating…' : requires2FA ? 'Verify 2FA & Sign In' : 'Sign In'}
            </button>
            <div className="flex items-center justify-between pt-2 text-xs text-slate-400">
              <button type="button" onClick={() => setMode('forgot')} className="hover:text-white">
                Forgot password?
              </button>
              <Link href="/" className="hover:text-white">
                Back to Public Site
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#080B16]" />}>
      <AdminLoginContent />
    </Suspense>
  );
}
