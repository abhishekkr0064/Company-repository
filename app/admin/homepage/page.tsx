'use client';

import React, { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Save } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import { apiRequest } from '@/lib/api/client';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

interface HomepageConfig {
  hero: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
  };
  intro: {
    heading: string;
    description: string;
  };
  visibility: Record<string, boolean>;
  finalCta: {
    heading: string;
    description: string;
    primaryLabel: string;
    primaryHref: string;
  };
}

export default function HomepageManagementPage() {
  const { toast } = useAdminAuth();
  const { data } = useQuery({
    queryKey: ['admin-homepage'],
    queryFn: () => apiRequest<HomepageConfig>('/admin/homepage'),
  });

  const [form, setForm] = useState<HomepageConfig | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (data) setForm(data);
  }, [data]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    try {
      await apiRequest('/admin/homepage', { method: 'PUT', body: form });
      toast('Homepage configuration saved.');
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Save failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminShell
      title="Homepage Management"
      description="Control hero headlines, section visibility, introduction copy, and primary call-to-actions."
    >
      {!form ? (
        <div className="h-48 rounded-xl bg-slate-200/40 dark:bg-white/5 animate-pulse" />
      ) : (
        <form onSubmit={handleSave} className="space-y-6 max-w-4xl">
          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-6 space-y-4">
            <h2 className="font-heading text-base font-semibold">Hero Banner Content</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1">Eyebrow Label</label>
                <input
                  value={form.hero.eyebrow}
                  onChange={(e) => setForm({ ...form, hero: { ...form.hero, eyebrow: e.target.value } })}
                  className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Heading Line 1</label>
                <input
                  value={form.hero.headingLine1}
                  onChange={(e) =>
                    setForm({ ...form, hero: { ...form.hero, headingLine1: e.target.value } })
                  }
                  className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Heading Line 2 (Gradient)</label>
                <input
                  value={form.hero.headingLine2}
                  onChange={(e) =>
                    setForm({ ...form, hero: { ...form.hero, headingLine2: e.target.value } })
                  }
                  className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Primary CTA Label</label>
                <input
                  value={form.hero.primaryCtaLabel}
                  onChange={(e) =>
                    setForm({ ...form, hero: { ...form.hero, primaryCtaLabel: e.target.value } })
                  }
                  className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">Hero Description</label>
              <textarea
                rows={3}
                value={form.hero.description}
                onChange={(e) =>
                  setForm({ ...form, hero: { ...form.hero, description: e.target.value } })
                }
                className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-6 space-y-4">
            <h2 className="font-heading text-base font-semibold">Homepage Section Visibility</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {Object.entries(form.visibility || {}).map(([key, enabled]) => (
                <label
                  key={key}
                  className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 px-3 py-2 text-xs font-medium cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={Boolean(enabled)}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        visibility: { ...form.visibility, [key]: e.target.checked },
                      })
                    }
                    className="accent-[#635BFF]"
                  />
                  <span className="capitalize">{key}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-6 space-y-4">
            <h2 className="font-heading text-base font-semibold">Final CTA Band</h2>
            <div>
              <label className="block text-xs font-medium mb-1">CTA Heading</label>
              <input
                value={form.finalCta?.heading || ''}
                onChange={(e) =>
                  setForm({ ...form, finalCta: { ...form.finalCta, heading: e.target.value } })
                }
                className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">CTA Description</label>
              <textarea
                rows={2}
                value={form.finalCta?.description || ''}
                onChange={(e) =>
                  setForm({ ...form, finalCta: { ...form.finalCta, description: e.target.value } })
                }
                className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-transparent px-3 py-2 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-[#635BFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5249F5]"
          >
            <Save className="h-4 w-4" /> {saving ? 'Saving…' : 'Save Homepage Settings'}
          </button>
        </form>
      )}
    </AdminShell>
  );
}
