'use client';

import * as React from 'react';
import { useIsClient, useMediaQuery } from '@/lib/hooks/useMediaQuery';

export function CustomCursor() {
  const cursorRef = React.useRef<HTMLDivElement>(null);
  const isClient = useIsClient();
  const finePointer = useMediaQuery('(pointer: fine)', false);
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)', false);
  const enabled = isClient && finePointer && !reducedMotion;

  React.useEffect(() => {
    if (!enabled) return;

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX - 14}px, ${currentY - 14}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 hidden h-7 w-7 rounded-full border border-[#00D4FF]/45 bg-[#635BFF]/10 transition-opacity duration-200 lg:block"
      style={{ willChange: 'transform' }}
    />
  );
}
