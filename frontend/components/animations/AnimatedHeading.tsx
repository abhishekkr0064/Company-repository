'use client';

import React from 'react';
import { motion } from 'motion/react';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';
import { cn } from '@/lib/utils';

export interface AnimatedHeadingProps {
  as?: 'h1' | 'h2' | 'h3' | 'h4';
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function AnimatedHeading({
  as = 'h2',
  children,
  className,
  delay = 0,
  immediate = false,
}: AnimatedHeadingProps) {
  const reducedMotion = usePrefersReducedMotion();
  const Component = motion[as];

  if (reducedMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  if (immediate) {
    return (
      <Component
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
        className={cn('text-balance', className)}
      >
        {children}
      </Component>
    );
  }

  return (
    <Component
      initial={{ opacity: 1, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className={cn('text-balance', className)}
    >
      {children}
    </Component>
  );
}

export default AnimatedHeading;
