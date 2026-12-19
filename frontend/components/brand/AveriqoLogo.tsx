import React from 'react';

export function AveriqoLogo({
  className = '',
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M5.5 27L13.6 5.5H18.4L26.5 27H21.6L16 11.4L10.4 27H5.5Z"
          className="fill-[#101114] dark:fill-[#F5F6F8]"
        />
        <path
          d="M11.6 19.4H20.4L19.4 22.4H12.6L11.6 19.4Z"
          className="fill-[#5846E8] dark:fill-[#8979FF]"
        />
      </svg>
      {!compact && (
        <span className="font-heading text-[15px] font-semibold tracking-[0.06em] text-[#101114] dark:text-[#F5F6F8]">
          AVERIQO
        </span>
      )}
    </span>
  );
}

export default AveriqoLogo;
