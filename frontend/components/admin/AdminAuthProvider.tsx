'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { apiRequest } from '@/services/apiClient';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  roleSlug: string;
  roleName: string;
  permissions: string[];
  twoFactorEnabled: boolean;
}

interface ToastItem {
  id: number;
  type: 'success' | 'error' | 'info';
  message: string;
}

interface AdminAuthContextValue {
  user: AdminUser | null;
  loading: boolean;
  refresh: (signal?: AbortSignal) => Promise<void>;
  logout: () => Promise<void>;
  hasPerm: (moduleName: string, action?: 'read' | 'write') => boolean;
  toast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

const AdminAuthContext = createContext<AdminAuthContextValue>({
  user: null,
  loading: true,
  refresh: async () => {},
  logout: async () => {},
  hasPerm: () => false,
  toast: () => {},
});

export function useAdminAuth() {
  return useContext(AdminAuthContext);
}

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const toast = useCallback((message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const refresh = useCallback(
    async (signal?: AbortSignal) => {
      try {
        const res = await apiRequest<{ user: AdminUser }>('/auth/me', { signal });
        if (signal?.aborted) return;
        setUser(res.user);
      } catch {
        if (signal?.aborted) return;
        setUser(null);
        if (pathname && pathname !== '/admin/login') {
          router.replace('/admin/login');
        }
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    [pathname, router]
  );

  useEffect(() => {
    if (pathname === '/admin/login') {
      return;
    }
    const controller = new AbortController();
    const t = setTimeout(() => {
      void refresh(controller.signal);
    }, 0);
    return () => {
      clearTimeout(t);
      controller.abort();
    };
  }, [pathname, refresh]);

  const effectiveLoading = pathname === '/admin/login' ? false : loading;

  const logout = useCallback(async () => {
    try {
      await apiRequest('/auth/logout', { method: 'POST' });
    } catch {
      // ignore
    }
    setUser(null);
    router.replace('/admin/login');
  }, [router]);

  const hasPerm = useCallback(
    (moduleName: string, action: 'read' | 'write' = 'read') => {
      if (!user) return false;
      const p = user.permissions || [];
      if (p.includes('*')) return true;
      if (p.includes(`${moduleName}:*`)) return true;
      if (p.includes(`${moduleName}:${action}`)) return true;
      if (action === 'read' && p.includes(`${moduleName}:write`)) return true;
      return false;
    },
    [user]
  );

  return (
    <AdminAuthContext.Provider value={{ user, loading: effectiveLoading, refresh, logout, hasPerm, toast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm">
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className={`rounded-xl border px-4 py-3 text-sm font-medium shadow-lg backdrop-blur-md ${
              t.type === 'error'
                ? 'border-rose-500/40 bg-rose-950/90 text-rose-100'
                : t.type === 'info'
                ? 'border-sky-500/40 bg-slate-900/95 text-sky-100'
                : 'border-emerald-500/40 bg-emerald-950/90 text-emerald-100'
            }`}
          >
            {t.message}
          </div>
        ))}
      </div>
    </AdminAuthContext.Provider>
  );
}
