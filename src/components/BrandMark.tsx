import React, { useId } from 'react';

export function BrandMark({
  className = 'h-9 w-auto',
}: {
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const leftClipId = `cb-owl-eye-l-${uid}`;
  const rightClipId = `cb-owl-eye-r-${uid}`;

  return (
    <span
      className={`relative inline-block shrink-0 align-middle leading-none aspect-[1083/269] ${className}`}
    >
      <img
        src="/brand/codenapkin-logo-transparent.png"
        alt="CodeNapkin"
        width={1083}
        height={269}
        className="block h-full w-full object-contain select-none"
      />
      <svg
        viewBox="0 0 1083 269"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <clipPath id={leftClipId}>
            <circle cx="175.8" cy="85.2" r="10.6" />
          </clipPath>
          <clipPath id={rightClipId}>
            <circle cx="204.7" cy="85.2" r="10.6" />
          </clipPath>
        </defs>

        <g clipPath={`url(#${leftClipId})`}>
          <g className="cb-owl-eyelid">
            <rect x="164" y="73" width="24" height="25" fill="#1E3243" />
            <path
              d="M168.4 85.8 Q175.8 90.2 183.2 85.8"
              fill="none"
              stroke="#0F1B26"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          </g>
        </g>

        <g clipPath={`url(#${rightClipId})`}>
          <g className="cb-owl-eyelid">
            <rect x="193" y="73" width="24" height="25" fill="#1E3243" />
            <path
              d="M197.3 85.8 Q204.7 90.2 212.1 85.8"
              fill="none"
              stroke="#0F1B26"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    </span>
  );
}
