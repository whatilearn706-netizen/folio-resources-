import React, { useId } from 'react';

export function BrandMark({ className = 'w-8 h-8' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const bgId = `cb-bg-${uid}`;
  const glowId = `cb-glow-${uid}`;
  const backStrokeId = `cb-back-${uid}`;
  const frontFillId = `cb-front-fill-${uid}`;
  const frontStrokeId = `cb-front-stroke-${uid}`;

  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={bgId}
          x1="4"
          y1="2"
          x2="36"
          y2="38"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#172334" />
          <stop offset="100%" stopColor="#090D14" />
        </linearGradient>
        <radialGradient
          id={glowId}
          cx="72%"
          cy="24%"
          r="62%"
          gradientUnits="objectBoundingBox"
        >
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </radialGradient>
        <linearGradient
          id={backStrokeId}
          x1="16"
          y1="7"
          x2="32"
          y2="27"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient
          id={frontFillId}
          x1="8"
          y1="11"
          x2="26"
          y2="33"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#182436" />
          <stop offset="100%" stopColor="#0B111B" />
        </linearGradient>
        <linearGradient
          id={frontStrokeId}
          x1="8"
          y1="11"
          x2="26"
          y2="33"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
      </defs>

      {/* Depth-framed obsidian badge */}
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="10"
        fill={`url(#${bgId})`}
        stroke="#FFFFFF"
        strokeOpacity="0.14"
        strokeWidth="1.2"
      />
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="10"
        fill={`url(#${glowId})`}
      />

      {/* Offset back codex sheet with sky-cyan bevel */}
      <rect
        x="14.5"
        y="7"
        width="17.5"
        height="21.5"
        rx="3.2"
        fill="#38BDF8"
        fillOpacity="0.1"
      />
      <path
        d="M15.5 7H29C30.6569 7 32 8.34315 32 10V26.5"
        stroke={`url(#${backStrokeId})`}
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Foreground codex sheet */}
      <rect
        x="8"
        y="11"
        width="18.5"
        height="22"
        rx="3.5"
        fill={`url(#${frontFillId})`}
        stroke={`url(#${frontStrokeId})`}
        strokeWidth="2.1"
      />

      {/* Crisp internal codex lines */}
      <rect x="12" y="16.2" width="6.5" height="2.2" rx="1.1" fill="#38BDF8" />
      <rect
        x="12"
        y="21"
        width="10"
        height="2"
        rx="1"
        fill="#E2E8F0"
        fillOpacity="0.88"
      />
      <rect
        x="12"
        y="25.5"
        width="7.5"
        height="2"
        rx="1"
        fill="#94A3B8"
        fillOpacity="0.72"
      />
    </svg>
  );
}
