'use client';

import React, { useState } from 'react';
import { Cloud, ShieldCheck, Database, Smartphone, Webhook, HardDriveDownload, Lock } from 'lucide-react';
import { SECURITY_CAPABILITIES } from '@/data/enterprise';
import { cn } from '@/lib/utils';

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Cloud,
  ShieldCheck,
  Database,
  Smartphone,
  Webhook,
  HardDriveDownload,
  Lock,
};

const SVG_LAYERS = [
  { id: 'mobile-access', label: 'Web & Mobile Apps', y: 42, color: '#2563EB' },
  { id: 'rbac', label: 'Role-Based Access', y: 102, color: '#5846E8' },
  { id: 'api-integration', label: 'REST APIs & Integrations', y: 162, color: '#059669' },
  { id: 'app-security', label: 'Application Security', y: 222, color: '#101828' },
  { id: 'data-management', label: 'Structured Data & Backups', y: 282, color: '#5846E8' },
];

export function TechnologyArchitectureVisual() {
  const [activeId, setActiveId] = useState<string>('rbac');

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-6">
        <div className="rounded-xl border border-[#E4E7EC] bg-[#F7F9FC] p-6 sm:p-8 dark:border-[#1F2937] dark:bg-[#111827]">
          <svg viewBox="0 0 520 352" className="h-auto w-full" role="img" aria-label="AVERIQO layered application architecture diagram">
            <line x1="92" y1="64" x2="92" y2="306" stroke="#5846E8" strokeOpacity="0.4" strokeWidth="2" strokeDasharray="4 4" />
            <line x1="428" y1="64" x2="428" y2="306" stroke="#059669" strokeOpacity="0.4" strokeWidth="2" strokeDasharray="4 4" />
            {SVG_LAYERS.map((layer, index) => {
              const isActive = activeId === layer.id || (activeId === 'cloud-access' && index === 0) || (activeId === 'backup-recovery' && index === 4);
              return (
                <g key={layer.id} className="cursor-pointer" onClick={() => setActiveId(layer.id)} onMouseEnter={() => setActiveId(layer.id)}>
                  <rect x="44" y={layer.y} width="432" height="46" rx="10" className={cn('transition-all duration-300', isActive ? 'fill-white dark:fill-[#1E293B]' : 'fill-white/80 dark:fill-[#151E31]')} stroke={isActive ? layer.color : '#CBD5E1'} strokeWidth={isActive ? 2 : 1} />
                  <rect x="60" y={layer.y + 15} width="16" height="16" rx="4" fill={layer.color} fillOpacity={isActive ? 1 : 0.3} />
                  <text x="88" y={layer.y + 28} fontSize="14" fontWeight={isActive ? 600 : 500} className="fill-[#101828] dark:fill-[#F8FAFC]">{layer.label}</text>
                  <text x="456" y={layer.y + 28} textAnchor="end" fontSize="11" className="fill-[#667085] dark:fill-[#94A3B8]">0{index + 1}</text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
        {SECURITY_CAPABILITIES.map((cap) => {
          const Icon = ICONS[cap.iconName] ?? ShieldCheck;
          const active = activeId === cap.id;
          return (
            <button key={cap.id} type="button" onClick={() => setActiveId(cap.id)} onMouseEnter={() => setActiveId(cap.id)} className={cn('flex cursor-pointer flex-col items-start rounded-xl border p-4 text-left transition-colors', active ? 'border-[#5846E8] bg-[#F7F9FC] dark:border-[#8979FF] dark:bg-[#151E31]' : 'border-[#E4E7EC] bg-white hover:border-[#D0D5DD] dark:border-[#1F2937] dark:bg-[#111827]')}>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#5846E8]/10 text-[#5846E8] dark:bg-[#8979FF]/15 dark:text-[#8979FF]"><Icon className="h-4 w-4" aria-hidden="true" /></span>
              <p className="mt-3 text-sm font-semibold text-[#101828] dark:text-[#F8FAFC]">{cap.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#475467] dark:text-[#94A3B8]">{cap.description}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default TechnologyArchitectureVisual;
