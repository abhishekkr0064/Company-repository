'use client';

import React from 'react';
import Image from 'next/image';
import type { CustomerLogoItem } from '@/types';

export function LogoSlider({
  heading = 'Trusted by Teams and Institutions',
  logos,
  speedSec = 34,
}: {
  heading?: string;
  logos: CustomerLogoItem[];
  speedSec?: number;
}) {
  const approved = logos.filter((l) => l.publicationStatus === 'published' && Boolean(l.logoUrl));
  if (approved.length === 0) return null;
  const track = approved.length < 5 ? [...approved, ...approved, ...approved] : [...approved, ...approved];

  return (
    <section
      aria-labelledby="trusted-customers-heading"
      className="border-b border-[#E4E7EC] bg-[#F7F9FC] py-12 dark:border-[#1F2937] dark:bg-[#0E1525]"
    >
      <div className="container-editorial">
        <h2 id="trusted-customers-heading" className="text-center text-sm font-medium text-[#475467] dark:text-[#94A3B8]">
          {heading}
        </h2>
      </div>
      <div className="relative mt-8 overflow-hidden">
        <div className="animate-logo-marquee flex w-max items-center gap-12 px-6" style={{ animationDuration: `${speedSec}s` }}>
          {track.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="flex h-12 w-36 shrink-0 items-center justify-center grayscale opacity-70 transition-all hover:grayscale-0 hover:opacity-100"
            >
              <Image src={item.logoUrl} alt={`${item.name} logo`} width={132} height={40} referrerPolicy="no-referrer" className="max-h-9 w-auto object-contain" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LogoSlider;
