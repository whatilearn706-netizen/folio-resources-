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
  className = 'w-16 h-16',
}: {
  id: TechLogoId;
  className?: string;
}) {
  switch (id) {
    case 'java':
      return (
        <svg viewBox="0 0 128 128" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="java-steam" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F89820" />
              <stop offset="100%" stopColor="#EA2D2E" />
            </linearGradient>
            <linearGradient id="java-blue" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#74A8CA" />
              <stop offset="100%" stopColor="#3B6E94" />
            </linearGradient>
          </defs>
          {/* Rising steam ribbons */}
          <path
            d="M66.5 14c7.2 8.4-9 14.8-3.8 25.5 3.6 7.5 12.6 10.6 7 20.5-1.4 2.4-4 4.2-4 4.2s8.5-4.3 9.7-12.5c1.5-10.3-8.6-15.1-7-24.1 1.1-6 6-10.4 6-10.4S69.7 11.4 66.5 14Z"
            fill="url(#java-steam)"
          />
          <path
            d="M52.8 22.5c5.8 6.8-7.4 12.1-2.8 21.1 3 5.8 10 8.5 5.4 16.4-1.2 2-3.2 3.3-3.2 3.3s6.9-3.4 7.8-10.2c1.2-8.4-6.9-12.4-5.5-19.6 1-4.8 4.8-8.2 4.8-8.2s-3.7-4.8-6.5-2.8Z"
            fill="url(#java-steam)"
          />
          {/* Cup & handle */}
          <path
            d="M41.5 68.5h41.2c3.8 0 6.5 2.7 6.5 6.4 0 3.7-2.7 6.6-6.5 6.6h-5.6c-2.8 9.2-10.6 14.5-19.6 14.5-10.4 0-16-6.8-16-18v-9.5Zm41.2 4.4h-5.1v4.4h5.1c1.4 0 2.4-.9 2.4-2.2s-1-2.2-2.4-2.2Z"
            fill="url(#java-blue)"
          />
          {/* Saucer ellipses */}
          <path
            d="M28 97.2c-4.8 2.4 2.8 6.8 31.2 6.8 24.4 0 34.4-3.7 31.2-6.6-2-1.8-6.6-2.3-11.2-2.5 11.8 1.5 9.2 5.4-19.5 5.4-24 0-29.8-2.3-31.7-3.1Z"
            fill="url(#java-blue)"
          />
          <path
            d="M34 106.5c6.5 2.8 39.8 3.6 50.8-.2 3.5-1.2 5.5-2.9 3.7-4.2-6.2 2.8-23.4 4.1-36.7 3.6-8.4-.3-15.4-1.3-17.8.8Z"
            fill="url(#java-blue)"
          />
          <path
            d="M27.5 112.5c13.8 4.2 51.8 4.2 67.2-.8 2.4-.8 4.1-2.1 2.5-3.2-9.5 3.6-31 5.3-49.7 4.4-8.8-.4-16.8-1.5-20-.4Z"
            fill="url(#java-steam)"
          />
        </svg>
      );

    case 'web-dev':
      // Official HTML5 Shield
      return (
        <svg viewBox="0 0 128 128" className={className} fill="none" aria-hidden="true">
          <path d="M22 14h84l-7.6 85.4L64 114l-34.4-14.6L22 14Z" fill="#E34F26" />
          <path d="M64 21.5v84.8l27.8-7.7L98 21.5H64Z" fill="#EF652A" />
          <path
            d="M64 52.8H48.2l-1.1-12.6H64V28H35.3l.3 3.4 2.8 31.6H64V52.8Zm0 31.8h-.1l-11.9-3.2-.8-8.5H39.1l1.4 16.5L63.9 96h.1V84.6Z"
            fill="#EBEBEB"
          />
          <path
            d="M63.9 52.8v10.2h14.4l-1.4 15.2-13 3.5V94.5l23.5-6.5.2-2 2.7-30.2.3-3H63.9Zm0-24.8v12.2h27.5l.2-2.6.5-5.7.3-3.9H63.9Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'javascript':
      // Official JavaScript Badge
      return (
        <svg viewBox="0 0 128 128" className={className} fill="none" aria-hidden="true">
          <rect x="14" y="14" width="100" height="100" rx="14" fill="#F7DF1E" />
          <path
            d="M62.6 89.2c0 9.8-5.7 14.3-14.1 14.3-7.6 0-12-3.9-14.2-8.7l7.7-4.7c1.5 2.6 2.8 4.9 6.1 4.9 3.1 0 5-1.2 5-6V56.4h9.5v32.8Zm39.1.4c0 8.5-6.6 13.9-16.4 13.9-8.8 0-14.5-4.2-17.3-9.7l7.7-4.5c2 3.3 4.6 5.8 9.2 5.8 3.9 0 6.4-2 6.4-4.7 0-3.3-2.6-4.4-6.9-6.3l-2.4-1c-6.9-2.9-11.5-6.6-11.5-14.3 0-7.1 5.4-12.5 13.9-12.5 6 0 10.4 2.1 13.5 7.6l-7.4 4.7c-1.6-2.9-3.4-4-6.1-4-2.8 0-4.5 1.8-4.5 4 0 2.8 1.8 4 5.9 5.8l2.4 1c8.1 3.5 13.5 7 13.5 14.1Z"
            fill="#111111"
          />
        </svg>
      );

    case 'python':
      // Official Python Two-Snake Emblem with gradients
      return (
        <svg viewBox="0 0 128 128" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="py-blue" x1="16" y1="16" x2="80" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#5A9FD4" />
              <stop offset="100%" stopColor="#306998" />
            </linearGradient>
            <linearGradient id="py-yellow" x1="48" y1="48" x2="112" y2="112" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFD43B" />
              <stop offset="100%" stopColor="#FFE873" />
            </linearGradient>
          </defs>
          <path
            d="M63.4 16c-22.2 0-20.8 9.6-20.8 9.6v10h21.2v3H34.2S20 36.9 20 59.3c0 22.4 12.4 21.6 12.4 21.6h7.4V70.4s-.4-12.4 12.2-12.4h21s11.8.2 11.8-11.4V27.5S86.6 16 63.4 16ZM51.6 22.6a3.8 3.8 0 1 1 0 7.6 3.8 3.8 0 0 1 0-7.6Z"
            fill="url(#py-blue)"
          />
          <path
            d="M64.6 112c22.2 0 20.8-9.6 20.8-9.6v-10H64.2v-3h29.6S108 91.1 108 68.7c0-22.4-12.4-21.6-12.4-21.6h-7.4v10.5s.4 12.4-12.2 12.4H55s-11.8-.2-11.8 11.4v19.1S41.4 112 64.6 112Zm11.8-6.6a3.8 3.8 0 1 1 0-7.6 3.8 3.8 0 0 1 0 7.6Z"
            fill="url(#py-yellow)"
          />
        </svg>
      );

    case 'cpp':
      // Official Three-Plane Faceted C++ Hexagon
      return (
        <svg viewBox="0 0 128 128" className={className} fill="none" aria-hidden="true">
          <polygon points="64,12 109,38 109,90 64,116 19,90 19,38" fill="#00599C" />
          <polygon points="64,64 109,38 109,90 64,116" fill="#004482" />
          <polygon points="19,90 64,64 109,90 64,116" fill="#659AD2" fillOpacity="0.45" />
          <path
            d="M71.5 76.2a19.5 19.5 0 1 1 0-24.4l-9.2 6.8a8.4 8.4 0 1 0 0 10.8l9.2 6.8Z"
            fill="#FFFFFF"
          />
          <path d="M77 61.5h4.2v-4.2h3.6v4.2H89v3.6h-4.2v4.2h-3.6v-4.2H77v-3.6Z" fill="#FFFFFF" />
          <path d="M92 61.5h4.2v-4.2h3.6v4.2h4.2v3.6h-4.2v4.2h-3.6v-4.2H92v-3.6Z" fill="#FFFFFF" />
        </svg>
      );

    case 'c':
      // Classic Three-Plane Faceted C Hexagon
      return (
        <svg viewBox="0 0 128 128" className={className} fill="none" aria-hidden="true">
          <polygon points="64,12 109,38 109,90 64,116 19,90 19,38" fill="#3949AB" />
          <polygon points="64,64 109,38 109,90 64,116" fill="#283593" />
          <polygon points="19,90 64,64 109,90 64,116" fill="#7986CB" fillOpacity="0.4" />
          <path
            d="M84 80.5a26 26 0 1 1 0-33l-11.5 8.5a12 12 0 1 0 0 16L84 80.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'sql':
      // Sleek 3D Relational Database Cylinder
      return (
        <svg viewBox="0 0 128 128" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="sql-body" x1="26" y1="30" x2="102" y2="108" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0369A1" />
            </linearGradient>
          </defs>
          <path
            d="M26 76v22c0 8.8 17 16 38 16s38-7.2 38-16V76"
            fill="#075985"
            stroke="#38BDF8"
            strokeWidth="3.5"
          />
          <path
            d="M26 54v22c0 8.8 17 16 38 16s38-7.2 38-16V54"
            fill="#0369A1"
            stroke="#38BDF8"
            strokeWidth="3.5"
          />
          <path
            d="M26 32v22c0 8.8 17 16 38 16s38-7.2 38-16V32"
            fill="#0284C7"
            stroke="#7DD3FC"
            strokeWidth="3.5"
          />
          <ellipse cx="64" cy="32" rx="38" ry="15" fill="url(#sql-body)" stroke="#BAE6FD" strokeWidth="3.5" />
          <ellipse cx="64" cy="32" rx="22" ry="7" fill="#E0F2FE" fillOpacity="0.28" />
        </svg>
      );

    case 'mysql':
      // Official-style MySQL Dolphin Emblem
      return (
        <svg viewBox="0 0 128 128" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="mysql-teal" x1="18" y1="22" x2="108" y2="96" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0097B2" />
              <stop offset="100%" stopColor="#005F75" />
            </linearGradient>
          </defs>
          <path
            d="M107 89.5c-11.5-3.8-18.8-11.2-24-22.2-5.4-11.4-9.2-25.6-21.8-33.8-6.8-4.4-16.4-5.5-25.2-2.2-7.2 2.7-12.7 8.4-15.4 15.6-1 2.7.2 4.6 2.5 4.2 5-.9 9.8-.1 14 2.8-2.8-5.2.9-10.8 7.8-11.5 6.8-.7 12.6 3.2 16.4 9.2 4.8 7.5 7.4 17.8 13.1 26.2 5.9 8.6 13.6 14.3 23.8 17.2 3.8 1 7.6 1.4 11 .8 2.6-.5 2.2-4-2.2-3.3Z"
            fill="url(#mysql-teal)"
          />
          {/* Dorsal fin */}
          <path
            d="M55.5 32.5c3.8-5.4 10-8.4 16.2-7.2-3.2 2.9-5.3 6.2-6.1 10.1"
            stroke="#F29111"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Tail fluke accent */}
          <path
            d="M22 100.5h82"
            stroke="#F29111"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <circle cx="38" cy="42" r="2.2" fill="#E0F2FE" />
        </svg>
      );

    case 'nodejs':
      // Official Node.js Green Gradient Hexagon
      return (
        <svg viewBox="0 0 128 128" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="node-grad" x1="20" y1="18" x2="108" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#83CD29" />
              <stop offset="100%" stopColor="#3F873F" />
            </linearGradient>
          </defs>
          <polygon
            points="64,12 109,38 109,90 64,116 19,90 19,38"
            fill="url(#node-grad)"
          />
          <polygon
            points="64,23 99,43 99,85 64,105 29,85 29,43"
            fill="#1D221D"
            fillOpacity="0.35"
          />
          <text
            x="64"
            y="74"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="30"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
            letterSpacing="-1"
          >
            JS
          </text>
        </svg>
      );

    case 'react':
      // Official React Cyan Atom with subtle core glow
      return (
        <svg viewBox="0 0 128 128" className={className} fill="none" aria-hidden="true">
          <circle cx="64" cy="64" r="18" fill="#61DAFB" fillOpacity="0.16" />
          <circle cx="64" cy="64" r="9.5" fill="#61DAFB" />
          <ellipse cx="64" cy="64" rx="46" ry="17.5" stroke="#61DAFB" strokeWidth="5" />
          <ellipse
            cx="64"
            cy="64"
            rx="46"
            ry="17.5"
            stroke="#61DAFB"
            strokeWidth="5"
            transform="rotate(60 64 64)"
          />
          <ellipse
            cx="64"
            cy="64"
            rx="46"
            ry="17.5"
            stroke="#61DAFB"
            strokeWidth="5"
            transform="rotate(120 64 64)"
          />
        </svg>
      );
  }
}
