'use client';

import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Save } from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import { apiRequest } from '@/services/apiClient';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';

interface ThreeSettings {
  enabled: boolean;
  heroOrbSpeed: number;
  networkRotationSpeed: number;
  particleDensity: number;
  enableBloom: boolean;
  respectReducedMotion: boolean;
  mobileFallbackMode: 'auto' | 'always_static' | 'always_3d';
}

const DEFAULT_THREE_SETTINGS: ThreeSettings = {
  enabled: true,
  heroOrbSpeed: 1.0,
  networkRotationSpeed: 1.0,
  particleDensity: 100,
  enableBloom: true,
  respectReducedMotion: true,
  mobileFallbackMode: 'auto',
};

export default function AdminThreeJsPage() {
  const { toast } = useAdminAuth();
  const { data } = useQuery({
    queryKey: ['admin-settings'],
    queryFn: () => apiRequest<{ threeSettings?: ThreeSettings }>('/admin/settings'),
  });

  const [draft, setForm] = useState<ThreeSettings | null>(null);
  const form = draft ?? data?.threeSettings ?? DEFAULT_THREE_SETTINGS;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiRequest('/admin/settings', { method: 'PUT', body: { threeSettings: form } });
    toast('Three.js scene parameters saved.');
  };

  return (
    <AdminShell
      title="Three.js Scene Settings"
      description="Tune Hero Ecosystem and Tech Network WebGL performance, animation speeds, and mobile fallback modes."
    >
      <form
        onSubmit={handleSave}
        className="max-w-2xl rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#101426] p-6 space-y-5"
      >
        <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
          <input
            type="checkbox"
            checked={form.enabled}
            onChange={(e) => setForm({ ...form, enabled: e.target.checked })}
          />
          <span>Enable Interactive Three.js WebGL Scenes</span>
        </label>

        <div>
          <label className="flex justify-between text-xs font-medium mb-1">
            <span>Hero Ecosystem Orbit Speed</span>
            <span className="font-mono">{form.heroOrbSpeed.toFixed(1)}x</span>
          </label>
          <input
            type="range"
            min="0.2"
            max="2.5"
            step="0.1"
            value={form.heroOrbSpeed}
            onChange={(e) => setForm({ ...form, heroOrbSpeed: Number(e.target.value) })}
            className="w-full accent-[#635BFF]"
          />
        </div>

        <div>
          <label className="flex justify-between text-xs font-medium mb-1">
            <span>Technology Network Rotation Speed</span>
            <span className="font-mono">{form.networkRotationSpeed.toFixed(1)}x</span>
          </label>
          <input
            type="range"
            min="0.2"
            max="2.5"
            step="0.1"
            value={form.networkRotationSpeed}
            onChange={(e) => setForm({ ...form, networkRotationSpeed: Number(e.target.value) })}
            className="w-full accent-[#635BFF]"
          />
        </div>

        <div>
          <label className="flex justify-between text-xs font-medium mb-1">
            <span>Particle Density (%)</span>
            <span className="font-mono">{form.particleDensity}%</span>
          </label>
          <input
            type="range"
            min="20"
            max="150"
            step="10"
            value={form.particleDensity}
            onChange={(e) => setForm({ ...form, particleDensity: Number(e.target.value) })}
            className="w-full accent-[#635BFF]"
          />
        </div>

        <div>
          <label className="block text-xs font-medium mb-1">Mobile Device Fallback Mode</label>
          <select
            value={form.mobileFallbackMode}
            onChange={(e) =>
              setForm({
                ...form,
                mobileFallbackMode: e.target.value as 'auto' | 'always_static' | 'always_3d',
              })
            }
            className="w-full rounded-lg border border-slate-200 dark:border-white/15 bg-white dark:bg-[#080B16] px-3 py-2 text-sm"
          >
            <option value="auto">Auto (GPU & prefers-reduced-motion)</option>
            <option value="always_static">Always Static Visual on Mobile</option>
            <option value="always_3d">Always 3D Canvas</option>
          </select>
        </div>

        <label className="flex items-center gap-2 text-xs font-medium cursor-pointer">
          <input
            type="checkbox"
            checked={form.respectReducedMotion}
            onChange={(e) => setForm({ ...form, respectReducedMotion: e.target.checked })}
          />
          <span>Respect OS prefers-reduced-motion accessibility flag</span>
        </label>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-[#635BFF] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <Save className="h-4 w-4" /> Save Three.js Configuration
        </button>
      </form>
    </AdminShell>
  );
}
