'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  accentHex?: string;
  children: React.ReactNode;
}

export function TiltCard({
  accentHex = '#5846E8',
  children,
  className,
  ...props
}: TiltCardProps) {
  const [glowPos, setGlowPos] = React.useState({ x: 50, y: 50, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    setGlowPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setGlowPos((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-[#E7E8EE] bg-white transition-colors duration-200 hover:border-[#D5D7E1] dark:border-[#242730] dark:bg-[#111318] dark:hover:border-[#323643]',
        className
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glowPos.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${glowPos.x}% ${glowPos.y}%, ${accentHex}12, transparent 62%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
