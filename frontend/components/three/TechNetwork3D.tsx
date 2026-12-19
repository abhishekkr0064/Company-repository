'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { ASSETS } from '@/constants/assets';
import { useIsHydrated, usePrefersReducedMotion } from '@/hooks/useMediaQuery';
import { settingsService } from '@/services/settingsService';

const TechNetworkScene = dynamic(() => import('./TechNetworkScene'), { ssr: false });

export function TechNetwork3D() {
  const hydrated = useIsHydrated();
  const reducedMotion = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(true);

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

  return (
    <div className="relative h-[340px] lg:h-[400px] w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-[#080B16]">
      {hydrated && enabled && !reducedMotion ? (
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

export default TechNetwork3D;
