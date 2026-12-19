'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { ASSETS } from '@/constants/assets';
import { useIsHydrated, useIsMobile, usePrefersReducedMotion } from '@/hooks/useMediaQuery';
import { settingsService } from '@/services/settingsService';
import type { ProductData } from '@/types';
import type { EcosystemAnimationConfig, EcosystemProductNode } from './HeroEcosystemScene';

const HeroEcosystemScene = dynamic(() => import('./HeroEcosystemScene'), {
  ssr: false,
});

export interface HeroEcosystemProps {
  products: Array<ProductData | EcosystemProductNode>;
  animationSettings?: (EcosystemAnimationConfig & {
    enabled?: boolean;
    mobileAnimation?: boolean;
    staticFallbackUrl?: string;
  }) | null;
}

export function HeroEcosystem3D({ products, animationSettings }: HeroEcosystemProps) {
  const hydrated = useIsHydrated();
  const isMobile = useIsMobile();
  const reducedMotion = usePrefersReducedMotion();
  const [contextLost, setContextLost] = useState(false);
  const [dynamicThree, setDynamicThree] = useState<{
    enabled?: boolean;
    heroOrbSpeed?: number;
    particleDensity?: number;
    respectReducedMotion?: boolean;
    mobileFallbackMode?: 'auto' | '3d' | 'image';
  } | null>(null);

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

  const normalizedProducts: EcosystemProductNode[] = (products || []).map((p) => ({
    slug: p.slug,
    shortName: p.shortName,
    nodeColor: 'nodeColor' in p ? p.nodeColor : p.accentColor || '#635BFF',
    nodePositionSeed: p.nodePositionSeed,
  }));

  const mergedConfig: EcosystemAnimationConfig = {
    animationSpeed: animationSettings?.animationSpeed ?? dynamicThree?.heroOrbSpeed ?? 1,
    rotationSpeed: animationSettings?.rotationSpeed ?? dynamicThree?.heroOrbSpeed ?? 1,
    particleDensity: animationSettings?.particleDensity ?? dynamicThree?.particleDensity ?? 160,
    ...(animationSettings || {}),
  };

  const enabled = animationSettings ? animationSettings.enabled !== false : dynamicThree?.enabled !== false;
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

  return (
    <div className="relative h-full w-full min-h-[340px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-slate-200/70 dark:border-slate-800/80 bg-[#080B16]">
      {shouldRender3D ? (
        <HeroEcosystemScene
          products={normalizedProducts}
          config={mergedConfig}
          onContextLost={() => setContextLost(true)}
        />
      ) : (
        <div className="relative h-full w-full min-h-[340px] lg:min-h-[460px]">
          <Image
            src={animationSettings?.staticFallbackUrl || ASSETS.heroEcosystem}
            alt="AVERIQO TECHNOLOGIES interconnected enterprise software ecosystem"
            fill
            priority
            referrerPolicy="no-referrer"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080B16]/70 via-transparent to-transparent" />
        </div>
      )}
    </div>
  );
}

export default HeroEcosystem3D;
