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
          srcSet="/brand/codenapkin-owl-note.png 1x, /brand/codenapkin-owl-note@2x.png 2x, /brand/codenapkin-owl-note@3x.png 3x"
          alt="CodeNapkin"
          width={96}
          height={96}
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
              <ellipse cx="195" cy="159" rx="35" ry="35" />
            </clipPath>
            <clipPath id={noteRightClipId}>
              <ellipse cx="315.5" cy="159" rx="34.5" ry="35" />
            </clipPath>
          </defs>

          <g clipPath={`url(#${noteLeftClipId})`}>
            <g className="cb-owl-scarf-eyelid">
              <rect x="158" y="122" width="74" height="74" fill="#F1EAD6" />
              <path
                d="M169 160.5 Q195 174 221 160.5"
                fill="none"
                stroke="#233745"
                strokeWidth="7.0"
                strokeLinecap="round"
              />
            </g>
          </g>

          <g clipPath={`url(#${noteRightClipId})`}>
            <g className="cb-owl-scarf-eyelid">
              <rect x="279" y="122" width="73" height="74" fill="#F1EAD6" />
              <path
                d="M289.5 160.5 Q315.5 174 341.5 160.5"
                fill="none"
                stroke="#233745"
                strokeWidth="7.0"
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
      className={`relative inline-block shrink-0 align-middle leading-none aspect-[1270/349] ${className}`}
    >
      <img
        src="/brand/codenapkin-logo-transparent.png"
        alt="CodeNapkin"
        width={2540}
        height={698}
        className="block h-full w-full object-contain select-none"
      />
      <svg
        viewBox="0 0 1270 349"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <clipPath id={leftClipId}>
            <circle cx="222.77" cy="92.5" r="14.31" />
          </clipPath>
          <clipPath id={rightClipId}>
            <circle cx="272.03" cy="92.5" r="14.31" />
          </clipPath>
        </defs>

        <g clipPath={`url(#${leftClipId})`}>
          <g className="cb-owl-eyelid">
            <rect x="207" y="77" width="32" height="32" fill="#F1EAD6" />
            <path
              d="M211.5 93.2 Q222.77 99.6 234.04 93.2"
              fill="none"
              stroke="#233745"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </g>
        </g>

        <g clipPath={`url(#${rightClipId})`}>
          <g className="cb-owl-eyelid">
            <rect x="256" y="77" width="32" height="32" fill="#F1EAD6" />
            <path
              d="M260.76 93.2 Q272.03 99.6 283.3 93.2"
              fill="none"
              stroke="#233745"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    </span>
  );
}
