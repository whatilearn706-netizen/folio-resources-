import React from 'react';

export function BrandMark({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} fill="none" aria-hidden="true">
      <rect x="6" y="8" width="18" height="22" rx="3" stroke="#E2E8F0" strokeWidth="2.2" />
      <path d="M14 5H27C28.6569 5 30 6.34315 30 8V25" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
