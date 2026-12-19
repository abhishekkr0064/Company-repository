'use client';

import React from 'react';
import Image from 'next/image';
import type { PartnerItem } from '@/types';

export function PartnerSlider({ partners }: { partners: PartnerItem[] }) {
  const approved = partners.filter((p) => p.publicationStatus === 'published' && Boolean(p.logoUrl));
  if (approved.length === 0) return null;
  const track = approved.length < 5 ? [...approved, ...approved, ...approved] : [...approved, ...approved];

  return (
    <div className="overflow-hidden py-4">
      <div className="animate-logo-marquee flex w-max items-center gap-12">
        {track.map((partner, idx) => (
          <div key={`${partner.id}-${idx}`} className="flex h-14 w-40 shrink-0 items-center justify-center rounded-lg border border-[#E4E7EC] bg-white px-4 grayscale opacity-80 transition-all hover:grayscale-0 hover:opacity-100 dark:border-[#1F2937] dark:bg-[#111827]">
            <Image src={partner.logoUrl} alt={`${partner.name} partner logo`} width={128} height={36} referrerPolicy="no-referrer" className="max-h-8 w-auto object-contain" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default PartnerSlider;
