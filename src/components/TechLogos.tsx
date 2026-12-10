import React from 'react';

export type TechLogoId =
  | 'java'
  | 'web-dev'
  | 'javascript'
  | 'python'
  | 'cpp'
  | 'c'
  | 'sql'
  | 'mysql'
  | 'nodejs'
  | 'react';

export function TechLogo({
  id,
  className = 'w-11 h-11',
}: {
  id: TechLogoId;
  className?: string;
}) {
  switch (id) {
    case 'java':
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          {/* Steam wisps (Java Orange) */}
          <path
            d="M27 10c3 4-4 7-1 12 1.5 2.4 5 4 2 8"
            stroke="#EA2D2E"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M35 8c3.5 4.5-3.5 8-.5 13 1.5 2.3 4.5 3.8 1.5 7.5"
            stroke="#EA2D2E"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          {/* Cup body (Java Blue) */}
          <path
            d="M19 33h22v7c0 6.5-4.9 11-11 11s-11-4.5-11-11v-7Z"
            fill="#5382A1"
            fillOpacity="0.22"
            stroke="#5382A1"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          {/* Cup handle */}
          <path
            d="M41 35h3.5a4.5 4.5 0 0 1 0 9H41"
            stroke="#5382A1"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* Saucer rings */}
          <path
            d="M15 53c5.5 2.8 25.5 2.8 31 0"
            stroke="#EA2D2E"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M19 57.5c4.5 2 18.5 2 23 0"
            stroke="#5382A1"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'web-dev':
      // Official HTML5 Shield
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <path d="M12 8h40l-3.6 41L32 54l-16.4-5L12 8Z" fill="#E34F26" />
          <path d="M32 11.5v39l13.2-4 3-35H32Z" fill="#EF652A" />
          <path
            d="M20 18h24l-.6 6H26l.6 6h16.2l-1.3 14.5L32 47.5l-9.5-3-.6-7h6l.3 3.3 3.8 1.2 3.8-1.2.5-5.3H21.2L20 18Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'javascript':
      // Classic JS Yellow Square Badge
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <rect x="8" y="8" width="48" height="48" rx="6" fill="#F7DF1E" />
          {/* J */}
          <path
            d="M27.5 32v14.2c0 3.2-1.8 4.8-4.8 4.8-2.4 0-4-.9-5.1-2.5l3.7-2.3c.6 1 1.2 1.4 2.1 1.4 1 0 1.6-.5 1.6-2V32h2.5Z"
            fill="#111111"
            stroke="#111111"
            strokeWidth="1.2"
          />
          {/* S */}
          <path
            d="M47.8 35.8c-1-1.7-2.6-2.5-4.7-2.5-2.6 0-4.2 1.2-4.2 3 0 1.9 1.4 2.7 4 3.5l1.5.5c4.2 1.3 6.2 3.1 6.2 6.5 0 3.9-3.1 6.3-7.6 6.3-3.9 0-6.7-1.6-8.2-4.5l4-2.3c.9 1.7 2.2 2.6 4.2 2.6 2 0 3.1-.8 3.1-2.1 0-1.4-1-2.1-3.5-2.9l-1.5-.5c-3.9-1.2-6.1-3-6.1-6.5 0-3.7 3-6.2 7.4-6.2 3.3 0 5.7 1.2 7.2 3.7l-3.8 2.4Z"
            fill="#111111"
          />
        </svg>
      );

    case 'python':
      // Official Blue & Yellow Interlocking Python Snakes
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <path
            d="M31.6 10c-10.4 0-9.7 4.5-9.7 4.5v4.7h9.9v1.4H18.1S11.5 19.8 11.5 30.3c0 10.5 5.8 10.1 5.8 10.1h3.5v-4.9s-.2-5.8 5.7-5.8h9.8s5.5.1 5.5-5.3V15.4S42.6 10 31.6 10Zm-5.5 3.1a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6Z"
            fill="#3776AB"
          />
          <path
            d="M32.4 54c10.4 0 9.7-4.5 9.7-4.5v-4.7h-9.9v-1.4h13.7s6.6.8 6.6-9.7c0-10.5-5.8-10.1-5.8-10.1h-3.5v4.9s.2 5.8-5.7 5.8h-9.8s-5.5-.1-5.5 5.3v9s-.8 5.4 10.2 5.4Zm5.5-3.1a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'cpp':
      // Official C++ Blue Hexagon
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <polygon points="32,7 54,19.5 54,44.5 32,57 10,44.5 10,19.5" fill="#00599C" />
          <polygon points="32,7 54,19.5 54,44.5 32,32" fill="#004482" />
          <polygon points="32,32 54,44.5 32,57 10,44.5" fill="#659AD2" fillOpacity="0.35" />
          <path
            d="M35.6 38.2a9 9 0 1 1 0-12.4l-4.2 3.2a4 4 0 1 0 0 6l4.2 3.2Z"
            fill="#FFFFFF"
          />
          <path d="M40 29.5h2v-2h1.8v2h2v1.8h-2v2H42v-2h-2v-1.8Z" fill="#FFFFFF" />
          <path d="M47.5 29.5h2v-2h1.8v2h2v1.8h-2v2h-1.8v-2h-2v-1.8Z" fill="#FFFFFF" />
        </svg>
      );

    case 'c':
      // Classic C Blue Hexagon
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <polygon points="32,7 54,19.5 54,44.5 32,57 10,44.5 10,19.5" fill="#283593" />
          <polygon points="32,32 54,44.5 32,57 10,44.5" fill="#5C6BC0" fillOpacity="0.45" />
          <path
            d="M41.5 40.2a12.5 12.5 0 1 1 0-16.4l-5.6 4.2a5.8 5.8 0 1 0 0 8l5.6 4.2Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'sql':
      // Relational Database Cylinder + SQL Badge
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <ellipse cx="32" cy="17" rx="18" ry="6.5" fill="#0284C7" />
          <path
            d="M14 17v10c0 3.6 8.1 6.5 18 6.5s18-2.9 18-6.5V17"
            fill="#0369A1"
            stroke="#38BDF8"
            strokeWidth="2"
          />
          <path
            d="M14 27v10c0 3.6 8.1 6.5 18 6.5s18-2.9 18-6.5V27"
            fill="#075985"
            stroke="#38BDF8"
            strokeWidth="2"
          />
          <path
            d="M14 37v10c0 3.6 8.1 6.5 18 6.5s18-2.9 18-6.5V37"
            fill="#0C4A6E"
            stroke="#38BDF8"
            strokeWidth="2"
          />
          <ellipse cx="32" cy="17" rx="18" ry="6.5" fill="#38BDF8" fillOpacity="0.4" stroke="#7DD3FC" strokeWidth="2" />
        </svg>
      );

    case 'mysql':
      // MySQL Dolphin Silhouette
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <path
            d="M52 46c-5.5-2-9-6-11.5-11.5-2.6-5.8-4.5-12.5-10.5-16.5-3.2-2.1-7.8-2.7-12-1.2-3.5 1.3-6.2 4-7.5 7.4-.5 1.3 0 2.2 1.1 2 2.4-.5 4.8-.1 6.8 1.3-1.4-2.5.4-5.2 3.8-5.5 3.2-.3 6 1.6 7.8 4.4 2.3 3.6 3.5 8.6 6.2 12.6 2.8 4 6.5 6.8 11.4 8.2 1.8.5 3.6.7 5.2.4 1.3-.3 1.1-1.9-.8-1.6Z"
            fill="#00758F"
          />
          <path
            d="M27.5 16.5c1.8-2.6 4.8-4 7.7-3.4-1.5 1.4-2.5 3-2.9 4.8"
            stroke="#F29111"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M13 51h38"
            stroke="#F29111"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'nodejs':
      // Official Node.js Green Hexagon
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <polygon
            points="32,7 54,19.5 54,44.5 32,57 10,44.5 10,19.5"
            fill="#3C873A"
            stroke="#68A063"
            strokeWidth="2"
          />
          <path
            d="M22 39V25l10-5.8 10 5.8v14l-10 5.8-10-5.8Z"
            fill="#303030"
            fillOpacity="0.45"
          />
          <text
            x="32"
            y="36"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="13"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            JS
          </text>
        </svg>
      );

    case 'react':
      // Official React Cyan Atom
      return (
        <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="4.8" fill="#61DAFB" />
          <ellipse
            cx="32"
            cy="32"
            rx="23"
            ry="8.8"
            stroke="#61DAFB"
            strokeWidth="2.6"
          />
          <ellipse
            cx="32"
            cy="32"
            rx="23"
            ry="8.8"
            stroke="#61DAFB"
            strokeWidth="2.6"
            transform="rotate(60 32 32)"
          />
          <ellipse
            cx="32"
            cy="32"
            rx="23"
            ry="8.8"
            stroke="#61DAFB"
            strokeWidth="2.6"
            transform="rotate(120 32 32)"
          />
        </svg>
      );
  }
}
