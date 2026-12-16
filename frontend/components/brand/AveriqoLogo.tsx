import React from 'react';

export function AveriqoLogo({
  className = '',
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}>
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#635BFF] via-[#4F46E5] to-[#00D4FF] text-white font-display text-sm font-bold tracking-tight shadow-sm">
        A
      </span>
      {!compact && (
        <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
          AVERIQO
        </span>
      )}
    </span>
  );
}

export default AveriqoLogo;
