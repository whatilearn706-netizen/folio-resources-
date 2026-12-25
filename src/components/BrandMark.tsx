import React from 'react';

export function BrandMark({
  className = 'h-9 w-auto',
}: {
  className?: string;
}) {
  return (
    <img
      src="/brand/codenapkin-logo-transparent.png"
      alt="CodeNapkin"
      width={1083}
      height={269}
      className={`object-contain select-none ${className}`}
    />
  );
}
