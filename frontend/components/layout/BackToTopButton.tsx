'use client';

import React from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTopButton() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E4E7EC] bg-white px-3 py-1.5 text-xs font-medium text-[#344054] transition-colors hover:border-[#D0D5DD] hover:text-[#101828] dark:border-[#334155] dark:bg-[#111827] dark:text-[#CBD5E1] dark:hover:text-white"
    >
      <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
      <span>Back to top</span>
    </button>
  );
}

export default BackToTopButton;
