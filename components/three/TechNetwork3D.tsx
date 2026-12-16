'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { ASSETS } from '@/lib/assets';
import { useIsHydrated, usePrefersReducedMotion } from '@/lib/hooks/useMediaQuery';

const TechNetworkScene = dynamic(() => import('./TechNetworkScene'), { ssr: false });

export default function TechNetwork3D() {
  const hydrated = useIsHydrated();
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div className="relative h-[340px] lg:h-[400px] w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-[#080B16]">
      {hydrated && !reducedMotion ? (
        <TechNetworkScene />
      ) : (
        <Image
          src={ASSETS.technologyCloud}
          alt="AVERIQO multi-tenant cloud architecture"
          fill
          referrerPolicy="no-referrer"
          className="object-cover"
        />
      )}
    </div>
  );
}
