'use client';

import React, { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Save } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import { apiRequest } from '@/services/apiClient';

interface AnimationConfig {
  enabled: boolean;
  heroAutoplay: boolean;
  heroSlideDuration: number;
  heroTransitionDuration: number;
  heroTransitionType: 'fade' | 'crossfade' | 'slide-left' | 'slide-right' | 'subtle-zoom';
  logoSliderSpeed: number;
  partnerSliderSpeed: number;
  testimonialSliderSpeed: number;
  productSliderSpeed: number;
  caseStudySliderSpeed: number;
  counterDuration: number;
  scrollReveal: boolean;
  mobileAnimations: boolean;
  pauseOnHover: boolean;
  showArrows: boolean;
  showPagination: boolean;
}

const DEFAULTS: AnimationConfig = {
  enabled: true,
  heroAutoplay: true,
  heroSlideDuration: 6000,
  heroTransitionDuration: 550,
  heroTransitionType: 'fade',
  logoSliderSpeed: 34,
  partnerSliderSpeed: 36,
  testimonialSliderSpeed: 6500,
  productSliderSpeed: 6000,
  caseStudySliderSpeed: 7000,
  counterDuration: 950,
  scrollReveal: true,
  mobileAnimations: true,
  pauseOnHover: true,
  showArrows: true,
  showPagination: true,
};

export default function AdminAnimationSettingsPage() {
  const queryClient = useQueryClient();
  const [draft, setDraft] = useState<Partial<AnimationConfig>>({});
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const { data } = useQuery({
    queryKey: ['admin-animation-settings'],
    queryFn: () => apiRequest<Partial<AnimationConfig>>('/admin/animation-settings'),
  });

  const form: AnimationConfig = useMemo(
    () => ({ ...DEFAULTS, ...(data ?? {}), ...draft }),
    [data, draft]
  );

  function updateField<K extends keyof AnimationConfig>(key: K, value: AnimationConfig[K]) {
    setDraft((prev) => ({ ...prev, [key]: value }));
  }

  const save = useMutation({
    mutationFn: () => apiRequest('/admin/animation-settings', { method: 'PUT', body: form }),
    onSuccess: () => {
      setDraft({});
      setMsg({ type: 'ok', text: 'Animation and slider settings saved.' });
      void queryClient.invalidateQueries({ queryKey: ['admin-animation-settings'] });
    },
    onError: (e) => setMsg({ type: 'err', text: e instanceof Error ? e.message : 'Save failed.' }),
  });

  return (
    <AdminShell
      title="Animation & Slider Settings"
      description="Configure global 2D motion, carousel timing, marquee speeds, and autoplay controls. Reduced-motion accessibility is always respected."
      actions={
        <button
          type="button"
          onClick={() => save.mutate()}
          disabled={save.isPending}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#635BFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5249F5] cursor-pointer"
        >
          <Save className="h-3.5 w-3.5" /> {save.isPending ? 'Saving…' : 'Save Settings'}
        </button>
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-5 space-y-4 text-xs">
          <h2 className="font-heading text-sm font-semibold">Hero & Carousel Timing</h2>
          <div>
            <label className="block font-medium mb-1">Hero Slide Duration (ms)</label>
            <input
              type="number"
              min={2000}
              max={20000}
              value={form.heroSlideDuration}
              onChange={(e) => updateField('heroSlideDuration', Number(e.target.value))}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0C1020] px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-medium mb-1">Hero Transition Duration (ms)</label>
            <input
              type="number"
              min={150}
              max={2000}
              value={form.heroTransitionDuration}
              onChange={(e) => updateField('heroTransitionDuration', Number(e.target.value))}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0C1020] px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-medium mb-1">Hero Transition Style</label>
            <select
              value={form.heroTransitionType}
              onChange={(e) =>
                updateField(
                  'heroTransitionType',
                  e.target.value as AnimationConfig['heroTransitionType']
                )
              }
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0C1020] px-3 py-2"
            >
              <option value="fade">Fade</option>
              <option value="crossfade">Crossfade</option>
              <option value="slide-left">Slide Left</option>
              <option value="slide-right">Slide Right</option>
              <option value="subtle-zoom">Subtle Zoom</option>
            </select>
          </div>
          <div>
            <label className="block font-medium mb-1">Customer Logo Marquee Speed (sec)</label>
            <input
              type="number"
              min={10}
              max={120}
              value={form.logoSliderSpeed}
              onChange={(e) => updateField('logoSliderSpeed', Number(e.target.value))}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0C1020] px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-medium mb-1">Partner Marquee Speed (sec)</label>
            <input
              type="number"
              min={10}
              max={120}
              value={form.partnerSliderSpeed}
              onChange={(e) => updateField('partnerSliderSpeed', Number(e.target.value))}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0C1020] px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-medium mb-1">Animated Counter Duration (ms)</label>
            <input
              type="number"
              min={200}
              max={4000}
              value={form.counterDuration}
              onChange={(e) => updateField('counterDuration', Number(e.target.value))}
              className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#0C1020] px-3 py-2"
            />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-5 space-y-3 text-xs h-fit">
          <h2 className="font-heading text-sm font-semibold mb-2">Playback & Motion Controls</h2>
          {(
            [
              ['enabled', 'Enable global animations'],
              ['heroAutoplay', 'Autoplay hero slider'],
              ['pauseOnHover', 'Pause sliders on hover'],
              ['scrollReveal', 'Enable scroll reveal transitions'],
              ['mobileAnimations', 'Enable animations on mobile devices'],
              ['showArrows', 'Show navigation arrows on sliders'],
              ['showPagination', 'Show pagination dots on sliders'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="flex items-center gap-2.5 py-1 cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(form[key])}
                onChange={(e) => updateField(key, e.target.checked)}
                className="h-4 w-4 rounded border-slate-300"
              />
              <span>{label}</span>
            </label>
          ))}
          <p className="pt-2 text-[11px] text-slate-500">
            Users with system-level prefers-reduced-motion enabled always receive reduced or static motion automatically.
          </p>
        </div>
      </div>
    </AdminShell>
  );
}
