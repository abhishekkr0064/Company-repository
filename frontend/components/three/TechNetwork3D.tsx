'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { useTheme } from '@/components/providers/AppProviders';
import { useIsHydrated, usePrefersReducedMotion } from '@/hooks/useMediaQuery';
import { settingsService } from '@/services/settingsService';
import { HOME_COPY } from '@/data/site';
import { cn } from '@/lib/utils';

const TechNetworkScene = dynamic(() => import('./TechNetworkScene'), { ssr: false });

function StaticArchitectureFallback({ activeLayerId }: { activeLayerId: string }) {
  const layers = HOME_COPY.technologyLayers;
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-2.5">
        {layers.map((layer) => {
          const isActive = layer.id === activeLayerId;
          return (
            <div
              key={layer.id}
              className={cn(
                'flex items-center justify-between rounded-lg border px-4 py-3 transition-colors',
                isActive
                  ? 'bg-white dark:bg-[#161922]'
                  : 'border-[#E7E8EE] bg-white/60 dark:border-[#242730] dark:bg-[#111318]/60'
              )}
              style={isActive ? { borderColor: layer.color } : undefined}
            >
              <span className="text-xs font-medium text-[#101114] dark:text-[#F5F6F8]">
                {layer.label}
              </span>
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: layer.color }}
                aria-hidden="true"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function TechNetwork3D() {
  const hydrated = useIsHydrated();
  const reducedMotion = usePrefersReducedMotion();
  const { theme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);

  const [enabled, setEnabled] = useState(true);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [activeLayerId, setActiveLayerId] = useState<string>(
    HOME_COPY.technologyLayers[1]?.id || 'application'
  );

  useEffect(() => {
    let active = true;
    settingsService.getSiteConfig().then((cfg) => {
      if (active && cfg?.threeSettings && cfg.threeSettings.enabled === false) {
        setEnabled(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onVis = () => setTabVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  const activeLayer =
    HOME_COPY.technologyLayers.find((l) => l.id === activeLayerId) ??
    HOME_COPY.technologyLayers[0];
  const activeTheme: 'light' | 'dark' = theme === 'dark' ? 'dark' : 'light';

  return (
    <div ref={containerRef} className="w-full space-y-5">
      <div className="relative h-[340px] w-full sm:h-[400px] lg:h-[440px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background: `radial-gradient(58% 54% at 50% 50%, ${activeLayer.color}1C, transparent 74%)`,
          }}
        />
        {hydrated && enabled && !reducedMotion ? (
          <TechNetworkScene
            activeLayerId={activeLayerId}
            theme={activeTheme}
            paused={!inView || !tabVisible}
          />
        ) : (
          <StaticArchitectureFallback activeLayerId={activeLayerId} />
        )}
      </div>

      <div className="space-y-3 border-t border-[#E7E8EE] pt-4 dark:border-[#242730]">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label="Software architecture layers"
        >
          {HOME_COPY.technologyLayers.map((layer) => {
            const active = layer.id === activeLayerId;
            return (
              <button
                key={layer.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveLayerId(layer.id)}
                onMouseEnter={() => setActiveLayerId(layer.id)}
                className={cn(
                  'inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap',
                  active
                    ? 'border-transparent bg-[#101114] text-white dark:bg-[#F5F6F8] dark:text-[#08090D]'
                    : 'border-[#E7E8EE] bg-transparent text-[#626875] hover:border-[#D5D7E1] hover:text-[#101114] dark:border-[#242730] dark:text-[#9CA3AF] dark:hover:border-[#323643] dark:hover:text-[#F5F6F8]'
                )}
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: layer.color }}
                />
                <span>{layer.label.replace(' Layer', '')}</span>
              </button>
            );
          })}
        </div>

        <div className="min-h-[52px]">
          <p className="text-sm font-medium text-[#101114] dark:text-[#F5F6F8]">
            {activeLayer.title}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#626875] dark:text-[#9CA3AF]">
            {activeLayer.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default TechNetwork3D;
