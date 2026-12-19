'use client';

import React, { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowDown, ArrowUp, History, Save, UploadCloud } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import { apiRequest } from '@/services/apiClient';

interface HomepageRevision {
  savedAt: string;
  savedBy: string;
  note?: string;
}

interface HomepagePayload {
  status?: 'draft' | 'published';
  hero?: {
    eyebrow?: string;
    headingLine1?: string;
    headingLine2?: string;
    description?: string;
    primaryCtaLabel?: string;
    primaryCtaHref?: string;
    secondaryCtaLabel?: string;
    secondaryCtaHref?: string;
  };
  intro?: { heading?: string; description?: string };
  finalCta?: {
    heading?: string;
    description?: string;
    primaryCtaLabel?: string;
    primaryCtaHref?: string;
    secondaryCtaLabel?: string;
    secondaryCtaHref?: string;
  };
  sectionOrder?: string[];
  visibility?: Record<string, boolean>;
  mobileVisibility?: Record<string, boolean>;
  revisions?: HomepageRevision[];
}

const DEFAULT_SECTION_ORDER = [
  'hero',
  'trustedBy',
  'statistics',
  'aboutOverview',
  'productsShowcase',
  'productScreenshots',
  'services',
  'industries',
  'whyChooseUs',
  'implementationProcess',
  'technologyArchitecture',
  'caseStudies',
  'testimonials',
  'partners',
  'blogInsights',
  'faqs',
  'finalCta',
];

const SECTION_LABELS: Record<string, string> = {
  hero: 'Hero Slider Banner',
  trustedBy: 'Trusted Customer Logos',
  statistics: 'Verified Company Statistics',
  aboutOverview: 'About AVERIQO Overview',
  productsShowcase: 'Flagship Products Showcase',
  productScreenshots: 'Interactive Product Screenshots',
  services: 'Enterprise Services',
  industries: 'Industries We Serve',
  whyChooseUs: 'Why Choose AVERIQO',
  implementationProcess: 'Implementation Process',
  technologyArchitecture: 'Technology & Security Architecture',
  caseStudies: 'Approved Case Studies',
  testimonials: 'Verified Customer Reviews',
  partners: 'Partner Ecosystem',
  blogInsights: 'Latest Blog Insights',
  faqs: 'Frequently Asked Questions',
  finalCta: 'Final Call To Action',
};

export default function AdminHomepagePage() {
  const queryClient = useQueryClient();
  const [draft, setDraft] = useState<HomepagePayload | null>(null);
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const { data, isLoading } = useQuery({
    queryKey: ['admin-homepage'],
    queryFn: () => apiRequest<HomepagePayload>('/admin/homepage'),
  });

  const form: HomepagePayload = useMemo(() => {
    const base = data ?? {};
    const mergedOrder =
      Array.isArray(base.sectionOrder) && base.sectionOrder.length > 0
        ? Array.from(new Set([...base.sectionOrder, ...DEFAULT_SECTION_ORDER]))
        : DEFAULT_SECTION_ORDER;

    const normalizedBase: HomepagePayload = {
      ...base,
      sectionOrder: mergedOrder,
      visibility: base.visibility ?? {},
      mobileVisibility: base.mobileVisibility ?? {},
    };

    if (!draft) return normalizedBase;
    return {
      ...normalizedBase,
      ...draft,
      sectionOrder: draft.sectionOrder ?? normalizedBase.sectionOrder,
      visibility: { ...(normalizedBase.visibility ?? {}), ...(draft.visibility ?? {}) },
      mobileVisibility: {
        ...(normalizedBase.mobileVisibility ?? {}),
        ...(draft.mobileVisibility ?? {}),
      },
      intro: { ...(normalizedBase.intro ?? {}), ...(draft.intro ?? {}) },
      finalCta: { ...(normalizedBase.finalCta ?? {}), ...(draft.finalCta ?? {}) },
    };
  }, [data, draft]);

  function updateDraft(updater: (current: HomepagePayload) => HomepagePayload) {
    setDraft((prev) => updater(prev ?? form));
  }

  const saveDraft = useMutation({
    mutationFn: () => apiRequest('/admin/homepage', { method: 'PUT', body: form }),
    onSuccess: () => {
      setDraft(null);
      setMsg({ type: 'ok', text: 'Homepage configuration saved.' });
      void queryClient.invalidateQueries({ queryKey: ['admin-homepage'] });
    },
    onError: (e) => setMsg({ type: 'err', text: e instanceof Error ? e.message : 'Save failed.' }),
  });

  const publishLive = useMutation({
    mutationFn: () =>
      apiRequest('/admin/homepage/publish', {
        method: 'POST',
        body: { ...form, note: 'Published from Homepage Manager' },
      }),
    onSuccess: () => {
      setDraft(null);
      setMsg({ type: 'ok', text: 'Homepage published live with revision snapshot.' });
      void queryClient.invalidateQueries({ queryKey: ['admin-homepage'] });
    },
    onError: (e) => setMsg({ type: 'err', text: e instanceof Error ? e.message : 'Publish failed.' }),
  });

  const restoreRevision = useMutation({
    mutationFn: (revisionIndex: number) =>
      apiRequest('/admin/homepage/restore', { method: 'POST', body: { revisionIndex } }),
    onSuccess: () => {
      setDraft(null);
      setMsg({ type: 'ok', text: 'Revision restored.' });
      void queryClient.invalidateQueries({ queryKey: ['admin-homepage'] });
    },
    onError: (e) => setMsg({ type: 'err', text: e instanceof Error ? e.message : 'Restore failed.' }),
  });

  function moveSection(index: number, delta: -1 | 1) {
    const order = [...(form.sectionOrder || DEFAULT_SECTION_ORDER)];
    const target = index + delta;
    if (target < 0 || target >= order.length) return;
    const [moved] = order.splice(index, 1);
    order.splice(target, 0, moved);
    updateDraft((prev) => ({ ...prev, sectionOrder: order }));
  }

  return (
    <AdminShell
      title="Homepage Sections"
      description="Control section ordering, desktop/mobile visibility, inline copy, live publishing, and revision history."
      actions={
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => saveDraft.mutate()}
            disabled={saveDraft.isPending}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/15 px-3.5 py-2 text-xs font-medium cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" /> Save Draft
          </button>
          <button
            type="button"
            onClick={() => publishLive.mutate()}
            disabled={publishLive.isPending}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#635BFF] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#5249F5] cursor-pointer"
          >
            <UploadCloud className="h-3.5 w-3.5" /> Publish Live
          </button>
        </div>
      }
    >
      {msg && (
        <div
          className={`mb-4 rounded-lg border px-3.5 py-2.5 text-xs ${
            msg.type === 'ok'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-950/30 dark:text-emerald-200'
              : 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-500/30 dark:bg-rose-950/30 dark:text-rose-200'
          }`}
        >
          {msg.text}
        </div>
      )}

      {isLoading ? (
        <p className="text-xs text-slate-500">Loading homepage configuration…</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-5">
              <h2 className="font-heading text-sm font-semibold mb-3">Section Order & Visibility</h2>
              <div className="divide-y divide-slate-100 dark:divide-white/5">
                {(form.sectionOrder || DEFAULT_SECTION_ORDER).map((key, idx) => {
                  const desktopVisible = form.visibility?.[key] !== false;
                  const mobileVisible = form.mobileVisibility?.[key] !== false;
                  return (
                    <div key={key} className="flex flex-wrap items-center justify-between gap-3 py-2.5 text-xs">
                      <div className="flex items-center gap-2.5">
                        <span className="font-tech text-[10px] text-slate-400 w-5">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-medium">{SECTION_LABELS[key] || key}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <label className="inline-flex items-center gap-1.5 text-[11px] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={desktopVisible}
                            onChange={(e) =>
                              updateDraft((prev) => ({
                                ...prev,
                                visibility: { ...(prev.visibility || {}), [key]: e.target.checked },
                              }))
                            }
                          />
                          Desktop
                        </label>
                        <label className="inline-flex items-center gap-1.5 text-[11px] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={mobileVisible}
                            onChange={(e) =>
                              updateDraft((prev) => ({
                                ...prev,
                                mobileVisibility: {
                                  ...(prev.mobileVisibility || {}),
                                  [key]: e.target.checked,
                                },
                              }))
                            }
                          />
                          Mobile
                        </label>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => moveSection(idx, -1)}
                            disabled={idx === 0}
                            className="rounded border border-slate-200 dark:border-white/10 p-1 disabled:opacity-30 cursor-pointer"
                            aria-label="Move section up"
                          >
                            <ArrowUp className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveSection(idx, 1)}
                            disabled={idx === (form.sectionOrder || DEFAULT_SECTION_ORDER).length - 1}
                            className="rounded border border-slate-200 dark:border-white/10 p-1 disabled:opacity-30 cursor-pointer"
                            aria-label="Move section down"
                          >
                            <ArrowDown className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-5 space-y-4">
              <h2 className="font-heading text-sm font-semibold">Intro & Final CTA Copy</h2>
              <div className="grid grid-cols-1 gap-3 text-xs">
                <div>
                  <label className="block font-medium mb-1">Intro Heading</label>
                  <input
                    value={form.intro?.heading || ''}
                    onChange={(e) =>
                      updateDraft((prev) => ({
                        ...prev,
                        intro: { ...(prev.intro || {}), heading: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0C1020] px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">Intro Description</label>
                  <textarea
                    rows={2}
                    value={form.intro?.description || ''}
                    onChange={(e) =>
                      updateDraft((prev) => ({
                        ...prev,
                        intro: { ...(prev.intro || {}), description: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0C1020] px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">Final CTA Heading</label>
                  <input
                    value={form.finalCta?.heading || ''}
                    onChange={(e) =>
                      updateDraft((prev) => ({
                        ...prev,
                        finalCta: { ...(prev.finalCta || {}), heading: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0C1020] px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">Final CTA Description</label>
                  <textarea
                    rows={2}
                    value={form.finalCta?.description || ''}
                    onChange={(e) =>
                      updateDraft((prev) => ({
                        ...prev,
                        finalCta: { ...(prev.finalCta || {}), description: e.target.value },
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0C1020] px-3 py-2"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-5 h-fit">
            <div className="flex items-center gap-2 mb-3">
              <History className="h-4 w-4 text-[#635BFF]" />
              <h2 className="font-heading text-sm font-semibold">Revision History</h2>
            </div>
            <div className="space-y-2.5 text-xs">
              {(form.revisions || []).map((rev, idx) => (
                <div
                  key={`${rev.savedAt}-${idx}`}
                  className="rounded-lg border border-slate-100 dark:border-white/10 p-3 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="font-medium truncate">{rev.note || 'Snapshot'}</p>
                    <p className="text-[10px] text-slate-500">
                      {rev.savedBy} · {new Date(rev.savedAt).toLocaleString()}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => restoreRevision.mutate(idx)}
                    className="shrink-0 rounded border border-slate-200 dark:border-white/15 px-2 py-1 text-[10px] font-medium hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
                  >
                    Restore
                  </button>
                </div>
              ))}
              {(form.revisions || []).length === 0 && (
                <p className="text-slate-500 py-4 text-center">No published revisions yet.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
