import React, { useId } from 'react';

export function BrandMark({
  className = 'h-9 w-auto',
  variant = 'full',
}: {
  className?: string;
  variant?: 'full' | 'icon';
}) {
  const uid = useId().replace(/:/g, '');
  const leftClipId = `cb-owl-eye-l-${uid}`;
  const rightClipId = `cb-owl-eye-r-${uid}`;

  if (variant === 'icon') {
    const noteLeftClipId = `cb-note-eye-l-${uid}`;
    const noteRightClipId = `cb-note-eye-r-${uid}`;

    return (
      <span
        className={`relative inline-block shrink-0 align-middle leading-none aspect-square ${className}`}
      >
        <img
          src="/brand/codenapkin-owl-note.png"
          alt="CodeNapkin"
          width={512}
          height={512}
          className="block h-full w-full object-contain select-none"
        />
        <svg
          viewBox="0 0 512 512"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <clipPath id={noteLeftClipId}>
              <ellipse cx="196.5" cy="145.5" rx="33.8" ry="35.6" />
            </clipPath>
            <clipPath id={noteRightClipId}>
              <ellipse cx="314.5" cy="145.5" rx="33.8" ry="35.6" />
            </clipPath>
          </defs>

          <g clipPath={`url(#${noteLeftClipId})`}>
            <g className="cb-owl-scarf-eyelid">
              <rect x="160" y="108" width="74" height="76" fill="#3E4854" />
              <path
                d="M174.5 148.5 Q196.5 161.5 218.5 148.5"
                fill="none"
                stroke="#1F2833"
                strokeWidth="7.2"
                strokeLinecap="round"
              />
            </g>
          </g>

          <g clipPath={`url(#${noteRightClipId})`}>
            <g className="cb-owl-scarf-eyelid">
              <rect x="278" y="108" width="74" height="76" fill="#3E4854" />
              <path
                d="M292.5 148.5 Q314.5 161.5 336.5 148.5"
                fill="none"
                stroke="#1F2833"
                strokeWidth="7.2"
                strokeLinecap="round"
              />
            </g>
          </g>
        </svg>
      </span>
    );
  }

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
            <rect x="164" y="73" width="24" height="25" fill="#2C3848" />
            <path
              d="M168.4 85.8 Q175.8 90.2 183.2 85.8"
              fill="none"
              stroke="#19232E"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          </g>
        </g>

        <g clipPath={`url(#${rightClipId})`}>
          <g className="cb-owl-eyelid">
            <rect x="193" y="73" width="24" height="25" fill="#2C3848" />
            <path
              d="M197.3 85.8 Q204.7 90.2 212.1 85.8"
              fill="none"
              stroke="#19232E"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    </span>
  );
}
