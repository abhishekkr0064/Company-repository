'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { ASSETS } from '@/lib/assets';
import { useIsHydrated, useIsMobile, usePrefersReducedMotion } from '@/lib/hooks/useMediaQuery';
import type { EcosystemAnimationConfig, EcosystemProductNode } from './HeroEcosystemScene';

const HeroEcosystemScene = dynamic(() => import('./HeroEcosystemScene'), {
  ssr: false,
});

export interface HeroEcosystemProps {
  products: EcosystemProductNode[];
  animationSettings?: (EcosystemAnimationConfig & {
    enabled?: boolean;
    mobileAnimation?: boolean;
    staticFallbackUrl?: string;
  }) | null;
}

export default function HeroEcosystem3D({ products, animationSettings }: HeroEcosystemProps) {
  const hydrated = useIsHydrated();
  const isMobile = useIsMobile();
  const reducedMotion = usePrefersReducedMotion();
  const [contextLost, setContextLost] = useState(false);

  const enabled = animationSettings?.enabled !== false;
  const allowMobile = animationSettings?.mobileAnimation !== false;
  const shouldRender3D = hydrated && enabled && !reducedMotion && !contextLost && (!isMobile || allowMobile);

  return (
    <div className="relative h-full w-full min-h-[340px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-slate-200/70 dark:border-slate-800/80 bg-[#080B16]">
      {shouldRender3D ? (
        <HeroEcosystemScene
          products={products}
          config={animationSettings || {}}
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
