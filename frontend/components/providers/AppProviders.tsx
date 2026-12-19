'use client';

import React, { createContext, useCallback, useContext, useState, useSyncExternalStore } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

type Theme = 'dark' | 'light';

interface ToastItem {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  description?: string;
}

interface AppContextValue {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (next: Theme) => void;
  notify: (toast: Omit<ToastItem, 'id'>) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used inside AppProviders');
  return ctx;
}

export const useTheme = useAppContext;

const themeListeners = new Set<() => void>();

function subscribeTheme(onChange: () => void) {
  themeListeners.add(onChange);
  const onStorage = (e: StorageEvent) => {
    if (e.key === 'averiqo-theme') onChange();
  };
  if (typeof window !== 'undefined') window.addEventListener('storage', onStorage);
  return () => {
    themeListeners.delete(onChange);
    if (typeof window !== 'undefined') window.removeEventListener('storage', onStorage);
  };
}

function getClientTheme(defaultTheme: Theme): Theme {
  if (typeof window === 'undefined') return defaultTheme;
  try {
    const saved = window.localStorage.getItem('averiqo-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return document.documentElement.classList.contains('dark') ? 'dark' : defaultTheme;
  } catch {
    return defaultTheme;
  }
}

export function AppProviders({
  children,
  defaultTheme = 'light',
}: {
  children: React.ReactNode;
  defaultTheme?: Theme;
}) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: { queries: { staleTime: 30_000, retry: 1 } },
      })
  );

  const theme = useSyncExternalStore(
    subscribeTheme,
    () => getClientTheme(defaultTheme),
    () => defaultTheme
  );
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const applyTheme = useCallback((next: Theme) => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem('averiqo-theme', next);
      } catch {
        // Ignore restricted storage.
      }
      document.documentElement.classList.toggle('dark', next === 'dark');
    }
    themeListeners.forEach((listener) => listener());
  }, []);

  const toggleTheme = useCallback(() => {
    applyTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme, applyTheme]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback((toast: Omit<ToastItem, 'id'>) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AppContext.Provider value={{ theme, toggleTheme, setTheme: applyTheme, notify }}>
        {children}
        {toasts.length > 0 && (
          <div
            aria-live="polite"
            className="fixed bottom-5 right-5 z-[100] flex w-full max-w-sm flex-col gap-2 px-4 pointer-events-none sm:px-0"
          >
            {toasts.map((t) => (
              <div
                key={t.id}
                className="pointer-events-auto flex items-start gap-3 rounded-xl border border-[#E4E7EC] bg-white p-3.5 text-[#101828] shadow-lg dark:border-[#1F2937] dark:bg-[#111827] dark:text-[#F8FAFC]"
              >
                {t.type === 'success' && <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]" />}
                {t.type === 'error' && <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />}
                {t.type === 'info' && <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#5846E8]" />}
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold leading-snug">{t.title}</p>
                  {t.description && (
                    <p className="mt-0.5 text-xs text-[#475467] dark:text-[#94A3B8]">{t.description}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => dismissToast(t.id)}
                  className="p-0.5 text-[#667085] hover:text-[#101828] dark:hover:text-white"
                  aria-label="Dismiss notification"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </AppContext.Provider>
    </QueryClientProvider>
  );
}

export default AppProviders;
