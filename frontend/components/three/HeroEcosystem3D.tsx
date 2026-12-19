'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowRight, GraduationCap, Users } from 'lucide-react';
import { useTheme } from '@/components/providers/AppProviders';
import { useIsHydrated, useIsMobile, usePrefersReducedMotion } from '@/hooks/useMediaQuery';
import { settingsService } from '@/services/settingsService';
import { cn } from '@/lib/utils';
import type { ProductData } from '@/types';
import type { EcosystemAnimationConfig, EcosystemProductNode } from './HeroEcosystemScene';

const HeroEcosystemScene = dynamic(() => import('./HeroEcosystemScene'), {
  ssr: false,
});

export interface HeroEcosystemProps {
  products: Array<ProductData | EcosystemProductNode>;
  activeProductSlug?: string | null;
  onActiveProductChange?: (slug: string | null) => void;
  animationSettings?:
    | (EcosystemAnimationConfig & {
        enabled?: boolean;
        mobileAnimation?: boolean;
        staticFallbackUrl?: string;
      })
    | null;
}

function StaticArchitecturalAFallback({
  activeProductSlug,
}: {
  activeProductSlug: string | null;
}) {
  const accent =
    activeProductSlug === 'scholastica-erp'
      ? '#407BFF'
      : activeProductSlug === 'workventory'
        ? '#10B981'
        : '#5846E8';

  return (
    <div className="flex h-full w-full items-center justify-center p-8">
      <svg
        viewBox="0 0 360 360"
        className="h-auto w-[min(78%,340px)]"
        aria-label="AVERIQO architectural brand sculpture"
        role="img"
      >
        <defs>
          <linearGradient id="archLeg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.92" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.58" />
          </linearGradient>
          <linearGradient id="archGlass" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.28" />
            <stop offset="50%" stopColor={accent} stopOpacity="0.6" />
            <stop offset="100%" stopColor={accent} stopOpacity="0.28" />
          </linearGradient>
        </defs>
        <ellipse
          cx="180"
          cy="190"
          rx="148"
          ry="58"
          fill="none"
          stroke="#407BFF"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          transform="rotate(-18 180 190)"
        />
        <ellipse
          cx="180"
          cy="190"
          rx="156"
          ry="62"
          fill="none"
          stroke="#10B981"
          strokeOpacity="0.4"
          strokeWidth="1.5"
          transform="rotate(20 180 190)"
        />
        <g className="text-slate-900 dark:text-slate-100">
          <path d="M84 294 L164 62 L196 62 L276 294 L228 294 L180 132 L132 294 Z" fill="url(#archLeg)" />
          <path d="M116 202 L244 202 L232 238 L128 238 Z" fill="url(#archGlass)" stroke={accent} strokeOpacity="0.65" strokeWidth="1" />
          <polygon points="180,108 194,148 180,188 166,148" fill={accent} fillOpacity="0.88" />
        </g>
      </svg>
    </div>
  );
}

export function HeroEcosystem3D({
  products,
  activeProductSlug = null,
  onActiveProductChange,
  animationSettings,
}: HeroEcosystemProps) {
  const hydrated = useIsHydrated();
  const isMobile = useIsMobile();
  const reducedMotion = usePrefersReducedMotion();
  const { theme } = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);

  const [contextLost, setContextLost] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const [localActiveSlug, setLocalActiveSlug] = useState<string | null>(null);
  const [dynamicThree, setDynamicThree] = useState<{
    enabled?: boolean;
    heroOrbSpeed?: number;
    particleDensity?: number;
    respectReducedMotion?: boolean;
    mobileFallbackMode?: 'auto' | '3d' | 'image';
  } | null>(null);

  const effectiveActive = activeProductSlug ?? localActiveSlug;

  const setActive = (slug: string | null) => {
    setLocalActiveSlug(slug);
    onActiveProductChange?.(slug);
  };

  useEffect(() => {
    if (animationSettings) return;
    let active = true;
    settingsService.getSiteConfig().then((cfg) => {
      if (active && cfg?.threeSettings) {
        setDynamicThree(cfg.threeSettings);
      }
    });
    return () => {
      active = false;
    };
  }, [animationSettings]);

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

  const normalizedProducts: EcosystemProductNode[] = (products || []).map((p) => ({
    slug: p.slug,
    shortName: p.shortName,
    nodeColor: 'nodeColor' in p ? p.nodeColor : p.accentColor || '#5846E8',
    nodePositionSeed: p.nodePositionSeed,
  }));

  const mergedConfig: EcosystemAnimationConfig = {
    animationSpeed: animationSettings?.animationSpeed ?? dynamicThree?.heroOrbSpeed ?? 1,
    rotationSpeed: animationSettings?.rotationSpeed ?? dynamicThree?.heroOrbSpeed ?? 1,
    particleDensity: animationSettings?.particleDensity ?? dynamicThree?.particleDensity ?? 100,
    ...(animationSettings || {}),
  };

  const enabled = animationSettings
    ? animationSettings.enabled !== false
    : dynamicThree?.enabled !== false;
  const mobileMode = dynamicThree?.mobileFallbackMode ?? 'auto';
  const allowMobile = animationSettings
    ? animationSettings.mobileAnimation !== false
    : mobileMode !== 'image';
  const respectReduced = dynamicThree?.respectReducedMotion ?? true;

  const shouldRender3D =
    hydrated &&
    enabled &&
    (!respectReduced || !reducedMotion) &&
    !contextLost &&
    (!isMobile || allowMobile);

  const scholastica = (products || []).find((p) => p.slug === 'scholastica-erp') as
    | ProductData
    | undefined;
  const workventory = (products || []).find((p) => p.slug === 'workventory') as
    | ProductData
    | undefined;

  const activeTheme: 'light' | 'dark' = theme === 'dark' ? 'dark' : 'light';

  return (
    <div
      ref={containerRef}
      className="relative flex h-full w-full min-h-[340px] flex-col items-center justify-center sm:min-h-[420px] lg:min-h-[540px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-700"
        style={{
          background:
            effectiveActive === 'scholastica-erp'
              ? 'radial-gradient(56% 52% at 50% 48%, rgba(64,123,255,0.20), rgba(64,123,255,0.04) 55%, transparent 78%)'
              : effectiveActive === 'workventory'
                ? 'radial-gradient(56% 52% at 50% 48%, rgba(16,185,129,0.18), rgba(16,185,129,0.04) 55%, transparent 78%)'
                : activeTheme === 'dark'
                  ? 'radial-gradient(54% 52% at 50% 48%, rgba(137,121,255,0.22), rgba(64,123,255,0.06) 52%, transparent 78%)'
                  : 'radial-gradient(54% 52% at 50% 48%, rgba(88,70,232,0.12), rgba(64,123,255,0.04) 52%, transparent 78%)',
        }}
      />

      <div className="relative h-[340px] w-full sm:h-[420px] lg:h-[540px] xl:h-[590px]">
        {shouldRender3D ? (
          <HeroEcosystemScene
            products={normalizedProducts}
            activeProductSlug={effectiveActive}
            theme={activeTheme}
            config={mergedConfig}
            isMobileViewport={isMobile}
            paused={!inView || !tabVisible}
            onContextLost={() => setContextLost(true)}
          />
        ) : (
          <StaticArchitecturalAFallback activeProductSlug={effectiveActive} />
        )}

        {scholastica && (
          <div
            onMouseEnter={() => setActive('scholastica-erp')}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive('scholastica-erp')}
            onBlur={() => setActive(null)}
            className={cn(
              'hidden sm:block absolute top-[12%] left-[2%] z-10 w-[196px] rounded-xl border bg-white/95 p-3.5 shadow-[0_8px_28px_-12px_rgba(16,17,20,0.12)] transition-all duration-300 dark:bg-[#111318]/95 dark:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.6)]',
              effectiveActive === 'scholastica-erp'
                ? 'border-[#407BFF] translate-y-[-2px]'
                : 'border-[#E7E8EE] dark:border-[#242730] hover:border-[#407BFF]/70'
            )}
          >
            <div className="flex items-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#407BFF]/12 text-[#407BFF]">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold tracking-tight text-[#101114] dark:text-[#F5F6F8]">
                {scholastica.shortName || scholastica.name}
              </span>
            </div>
            <p className="mt-1.5 text-[11px] leading-snug text-[#626875] dark:text-[#9CA3AF]">
              Attendance, exams &amp; fees
            </p>
            <Link
              href={`/products/${scholastica.slug}`}
              className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-[#407BFF] hover:underline"
            >
              <span>Explore Product</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>
        )}

        {workventory && (
          <div
            onMouseEnter={() => setActive('workventory')}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive('workventory')}
            onBlur={() => setActive(null)}
            className={cn(
              'hidden sm:block absolute bottom-[11%] right-[2%] z-10 w-[196px] rounded-xl border bg-white/95 p-3.5 shadow-[0_8px_28px_-12px_rgba(16,17,20,0.12)] transition-all duration-300 dark:bg-[#111318]/95 dark:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.6)]',
              effectiveActive === 'workventory'
                ? 'border-[#10B981] translate-y-[-2px]'
                : 'border-[#E7E8EE] dark:border-[#242730] hover:border-[#10B981]/70'
            )}
          >
            <div className="flex items-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#10B981]/12 text-[#059669] dark:text-[#34D399]">
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold tracking-tight text-[#101114] dark:text-[#F5F6F8]">
                {workventory.shortName || workventory.name}
              </span>
            </div>
            <p className="mt-1.5 text-[11px] leading-snug text-[#626875] dark:text-[#9CA3AF]">
              Workforce, leave &amp; payroll
            </p>
            <Link
              href={`/products/${workventory.slug}`}
              className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-[#059669] hover:underline dark:text-[#34D399]"
            >
              <span>Explore Product</span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default HeroEcosystem3D;
