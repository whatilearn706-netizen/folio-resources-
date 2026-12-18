import React from 'react';

export type TechLogoId =
  | 'java'
  | 'web-dev'
  | 'html'
  | 'css'
  | 'javascript'
  | 'python'
  | 'cpp'
  | 'c'
  | 'sql'
  | 'mysql'
  | 'nodejs'
  | 'react'
  | 'excel';

// Authentic Java programming language emblem SVG path geometry (128x128 viewBox)
export const JAVA_LOGO_STEAM_PATHS = [
  'M67.2 14.5c7.2 8.2-8.8 14.4-3.7 24.8 3.5 7.2 12.2 10.2 6.8 19.7-1.4 2.3-3.9 4-3.9 4s8.3-4.1 9.5-12c1.4-9.9-8.3-14.6-6.8-23.2 1-5.8 5.8-10 5.8-10s-4.6-5.7-7.7-3.3Z',
  'M53.5 22.8c5.6 6.5-7.2 11.7-2.8 20.4 2.9 5.6 9.7 8.2 5.2 15.8-1.1 1.9-3.1 3.2-3.1 3.2s6.7-3.3 7.6-9.8c1.1-8.1-6.7-12-5.3-19 .9-4.6 4.6-7.9 4.6-7.9s-3.5-4.6-6.2-2.7Z',
] as const;

export const JAVA_LOGO_CUP_PATHS = [
  'M40.5 67.5h41.8c4 0 6.8 2.8 6.8 6.6 0 3.9-2.8 6.8-6.8 6.8h-5.4c-2.8 9.2-10.7 14.3-19.9 14.3-10.6 0-16.5-6.7-16.5-17.9v-9.8Zm41.8 4.4H77v4.5h5.3c1.5 0 2.6-.9 2.6-2.2s-1.1-2.3-2.6-2.3Z',
  'M27.5 96.4c-4.7 2.4 2.8 6.7 31 6.7 24.2 0 34.1-3.6 30.9-6.5-2-1.8-6.5-2.3-11.1-2.5 11.7 1.5 9.1 5.3-19.3 5.3-23.8 0-29.5-2.2-31.5-3Z',
  'M33.5 105.6c6.4 2.7 39.4 3.5 50.3-.2 3.5-1.2 5.4-2.8 3.6-4.1-6.1 2.7-23.2 4-36.3 3.5-8.3-.3-15.3-1.2-17.6.8Z',
] as const;

export const JAVA_LOGO_ACCENT_PATH =
  'M27 111.5c13.6 4.1 51.2 4.1 66.5-.8 2.4-.8 4.1-2.1 2.5-3.1-9.4 3.5-30.7 5.2-49.2 4.3-8.7-.4-16.6-1.5-19.8-.4Z';

export type PracticeEmblemId = 'challenges' | 'drills' | 'projects';

export function PracticeEmblem({
  id,
  className = 'w-20 h-20',
}: {
  id: PracticeEmblemId;
  className?: string;
}) {
  switch (id) {
    case 'drills':
      // Crisp orange flame outline emblem
      return (
        <svg viewBox="0 0 128 128" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="drill-flame" x1="36" y1="22" x2="92" y2="106" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFB020" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
          </defs>
          <rect width="128" height="128" rx="22" fill="#0B1017" />
          <path
            d="M66.5 22c2 14.5-10.5 21.5-10.5 34.5 0 6.5 4.2 11 9.5 11 6.2 0 10.5-5.2 10.5-12.5 0-3.5-.8-6.8-2-9.5 11.5 6.8 19.5 19.2 19.5 32.8 0 17.5-13.8 30.7-30.5 30.7-17.2 0-30.5-13.2-30.5-30.5 0-11.2 5.2-21.5 13.8-27.8-1 5.2.5 9.8 4.2 12.2"
            stroke="url(#drill-flame)"
            strokeWidth="8.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'challenges':
      // Crisp violet isometric stacked layers emblem
      return (
        <svg viewBox="0 0 128 128" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="chal-violet" x1="24" y1="24" x2="104" y2="104" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#C4B5FD" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <rect width="128" height="128" rx="22" fill="#0B1017" />
          <polygon
            points="64,25 102,44 64,63 26,44"
            stroke="url(#chal-violet)"
            strokeWidth="7.5"
            strokeLinejoin="round"
          />
          <polyline
            points="26,64 64,83 102,64"
            stroke="url(#chal-violet)"
            strokeWidth="7.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="26,84 64,103 102,84"
            stroke="url(#chal-violet)"
            strokeWidth="7.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'projects':
      // Crisp cyan </> code brackets emblem
      return (
        <svg viewBox="0 0 128 128" className={className} fill="none" aria-hidden="true">
          <rect width="128" height="128" rx="22" fill="#0B1017" />
          <polyline
            points="43,46 25,64 43,82"
            stroke="#38BDF8"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="85,46 103,64 85,82"
            stroke="#38BDF8"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="72"
            y1="38"
            x2="56"
            y2="90"
            stroke="#38BDF8"
            strokeWidth="9"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export function TechLogo({
  id,
  className = 'w-16 h-16',
  animated = false,
}: {
  id: TechLogoId;
  className?: string;
  variant?: '3d' | 'vector';
  animated?: boolean;
}) {
  switch (id) {
    case 'java':
      // High-contrast steel-blue Java cup & living fire tongues on transparent ground
      return (
        <svg viewBox="0 0 128 128" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="java-steam" x1="48" y1="14" x2="78" y2="62" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#926049" />
              <stop offset="45%" stopColor="#EF3900" />
              <stop offset="100%" stopColor="#613D2F" />
            </linearGradient>
            <linearGradient id="java-flame-core" x1="56" y1="22" x2="72" y2="60" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EFD9CA" />
              <stop offset="55%" stopColor="#EF3900" />
              <stop offset="100%" stopColor="#613D2F" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="java-fire-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#EF3900" stopOpacity="0.38" />
              <stop offset="60%" stopColor="#926049" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#613D2F" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="java-cup" x1="32" y1="64" x2="94" y2="108" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6597BD" />
              <stop offset="100%" stopColor="#3B6B91" />
            </linearGradient>
          </defs>

          {animated && (
            <ellipse
              cx="63"
              cy="44"
              rx="22"
              ry="20"
              fill="url(#java-fire-halo)"
              className="animate-fire-glow"
            />
          )}

          {/* Outer licking flames */}
          <path
            d="M67.2 14.5c7.2 8.2-8.8 14.4-3.7 24.8 3.5 7.2 12.2 10.2 6.8 19.7-1.4 2.3-3.9 4-3.9 4s8.3-4.1 9.5-12c1.4-9.9-8.3-14.6-6.8-23.2 1-5.8 5.8-10 5.8-10s-4.6-5.7-7.7-3.3Z"
            fill="url(#java-steam)"
          >
            {animated && (
              <animate
                attributeName="d"
                dur="1.45s"
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;0.33;0.66;1"
                keySplines="0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1"
                values="
                  M67.2 14.5c7.2 8.2-8.8 14.4-3.7 24.8 3.5 7.2 12.2 10.2 6.8 19.7-1.4 2.3-3.9 4-3.9 4s8.3-4.1 9.5-12c1.4-9.9-8.3-14.6-6.8-23.2 1-5.8 5.8-10 5.8-10s-4.6-5.7-7.7-3.3Z;
                  M69.4 11.2c4.5 9.1-10.2 15.8-4.5 26.8 3.8 7.3 10.8 10.4 5.9 19.4-1.3 2.4-4.2 5.4-4.2 5.4s8.9-4.5 10.1-13c1.5-10.2-7.1-15.4-5.9-24.2.8-6 3.9-11.2 3.9-11.2s-2.4-6.1-5.3-3.2Z;
                  M65.8 16.4c8.4 7.4-6.9 13.6-2.4 23.6 3.1 6.9 12.8 9.6 7.4 19-1.5 2.4-4.1 3.8-4.1 3.8s8.1-4.3 9.2-11.8c1.3-9.5-9.2-13.9-7.8-22.2.9-5.4 7.2-9.2 7.2-9.2s-6.1-5.8-9.5-3.2Z;
                  M67.2 14.5c7.2 8.2-8.8 14.4-3.7 24.8 3.5 7.2 12.2 10.2 6.8 19.7-1.4 2.3-3.9 4-3.9 4s8.3-4.1 9.5-12c1.4-9.9-8.3-14.6-6.8-23.2 1-5.8 5.8-10 5.8-10s-4.6-5.7-7.7-3.3Z
                "
              />
            )}
          </path>

          <path
            d="M53.5 22.8c5.6 6.5-7.2 11.7-2.8 20.4 2.9 5.6 9.7 8.2 5.2 15.8-1.1 1.9-3.1 3.2-3.1 3.2s6.7-3.3 7.6-9.8c1.1-8.1-6.7-12-5.3-19 .9-4.6 4.6-7.9 4.6-7.9s-3.5-4.6-6.2-2.7Z"
            fill="url(#java-steam)"
          >
            {animated && (
              <animate
                attributeName="d"
                dur="1.25s"
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;0.33;0.66;1"
                keySplines="0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1"
                values="
                  M53.5 22.8c5.6 6.5-7.2 11.7-2.8 20.4 2.9 5.6 9.7 8.2 5.2 15.8-1.1 1.9-3.1 3.2-3.1 3.2s6.7-3.3 7.6-9.8c1.1-8.1-6.7-12-5.3-19 .9-4.6 4.6-7.9 4.6-7.9s-3.5-4.6-6.2-2.7Z;
                  M51.8 20.2c7.2 6.8-5.4 12.6-1.4 21.8 2.6 5.9 10.1 8.4 5.5 16.2-1.1 1.9-3.3 3.9-3.3 3.9s6.9-3.7 7.8-10.5c1.1-8.3-7.6-12.5-6.2-19.8.9-4.7 6.1-8.4 6.1-8.4s-5.3-5.3-8.5-3.2Z;
                  M55.2 24.4c4.3 6.2-8.4 11.2-3.9 19.6 3.1 5.7 9.1 7.9 4.9 15.2-1 1.8-2.9 3-2.9 3s6.5-3.2 7.4-9.5c1.1-7.8-5.9-11.6-4.7-18.3.8-4.5 3.6-7.5 3.6-7.5s-2.1-4.3-4.4-2.5Z;
                  M53.5 22.8c5.6 6.5-7.2 11.7-2.8 20.4 2.9 5.6 9.7 8.2 5.2 15.8-1.1 1.9-3.1 3.2-3.1 3.2s6.7-3.3 7.6-9.8c1.1-8.1-6.7-12-5.3-19 .9-4.6 4.6-7.9 4.6-7.9s-3.5-4.6-6.2-2.7Z
                "
              />
            )}
          </path>

          {/* Bright hot inner flame cores & rising glowing embers */}
          {animated && (
            <>
              <path
                d="M68.5 34c2.4 4.8-1.8 8.6.4 13.8 1.5 3.6 3.1 6.2.4 10.2 2.4-2.5 4.2-6.1 3.4-10.4-.9-4.8-3.5-8.4-4.2-13.6Z"
                fill="url(#java-flame-core)"
                opacity="0.88"
              >
                <animate
                  attributeName="opacity"
                  dur="0.7s"
                  repeatCount="indefinite"
                  values="0.92;0.58;0.96;0.68;0.92"
                />
              </path>
              <path
                d="M54.8 39c1.9 3.9-1.4 6.9.4 11.2 1.2 2.9 2.3 5 .2 8.1 1.9-2 3.3-4.9 2.7-8.4-.8-3.8-2.7-6.7-3.3-10.9Z"
                fill="url(#java-flame-core)"
                opacity="0.8"
              >
                <animate
                  attributeName="opacity"
                  dur="0.62s"
                  repeatCount="indefinite"
                  values="0.62;0.94;0.55;0.88;0.62"
                />
              </path>
            </>
          )}
          {/* Cup & right handle */}
          <path
            d="M40.5 67.5h41.8c4 0 6.8 2.8 6.8 6.6 0 3.9-2.8 6.8-6.8 6.8h-5.4c-2.8 9.2-10.7 14.3-19.9 14.3-10.6 0-16.5-6.7-16.5-17.9v-9.8Zm41.8 4.4H77v4.5h5.3c1.5 0 2.6-.9 2.6-2.2s-1.1-2.3-2.6-2.3Z"
            fill="url(#java-cup)"
          />
          {/* Classic sweeping saucer ribbons */}
          <path
            d="M27.5 96.4c-4.7 2.4 2.8 6.7 31 6.7 24.2 0 34.1-3.6 30.9-6.5-2-1.8-6.5-2.3-11.1-2.5 11.7 1.5 9.1 5.3-19.3 5.3-23.8 0-29.5-2.2-31.5-3Z"
            fill="url(#java-cup)"
          />
          <path
            d="M33.5 105.6c6.4 2.7 39.4 3.5 50.3-.2 3.5-1.2 5.4-2.8 3.6-4.1-6.1 2.7-23.2 4-36.3 3.5-8.3-.3-15.3-1.2-17.6.8Z"
            fill="url(#java-cup)"
          />
          <path
            d="M27 111.5c13.6 4.1 51.2 4.1 66.5-.8 2.4-.8 4.1-2.1 2.5-3.1-9.4 3.5-30.7 5.2-49.2 4.3-8.7-.4-16.6-1.5-19.8-.4Z"
            fill="url(#java-steam)"
          />
        </svg>
      );

    case 'python':
      // High-resolution Python dual-serpent vector emblem on transparent ground
      return (
        <svg viewBox="0 0 128 128" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="py-blue" x1="20" y1="18" x2="78" y2="78" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#5294CC" />
              <stop offset="100%" stopColor="#356C9A" />
            </linearGradient>
            <linearGradient id="py-yellow" x1="50" y1="50" x2="108" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFE15A" />
              <stop offset="100%" stopColor="#F5C936" />
            </linearGradient>
          </defs>
          <path
            d="M63.4 18c-21.2 0-19.9 9.2-19.9 9.2v9.6h20.3v2.9H35.5S22 38.1 22 59.4c0 21.4 11.9 20.6 11.9 20.6h7.1V70s-.4-11.9 11.7-11.9h20.1s11.3.2 11.3-10.9V29S85.6 18 63.4 18ZM52.1 24.3a3.6 3.6 0 1 1 0 7.2 3.6 3.6 0 0 1 0-7.2Z"
            fill="url(#py-blue)"
          />
          <path
            d="M64.6 110c21.2 0 19.9-9.2 19.9-9.2v-9.6H64.2v-2.9h28.3S106 89.9 106 68.6c0-21.4-11.9-20.6-11.9-20.6h-7.1V58s.4 11.9-11.7 11.9H55.2s-11.3-.2-11.3 10.9V99S42.4 110 64.6 110Zm11.3-6.3a3.6 3.6 0 1 1 0-7.2 3.6 3.6 0 0 1 0 7.2Z"
            fill="url(#py-yellow)"
          />
        </svg>
      );

    case 'html':
      // Crisp HTML5 flat/faceted shield emblem
      return (
        <svg viewBox="0 0 128 128" className={className} fill="none" aria-hidden="true">
          <path d="M24 18h80l-7.2 81.4L64 113l-32.8-13.6L24 18Z" fill="#E34F26" />
          <path d="M64 25v80.8l26.5-7.4L96.4 25H64Z" fill="#EF652A" />
          <path
            d="M64 54.8H49l-1-11.8h16V31.5H36.6l.3 3.2 2.7 30.1H64V54.8Zm0 30.2h-.1l-11.3-3-.7-8.1H40.3l1.3 15.7 22.3 6.2h.1V85Z"
            fill="#EBEBEB"
          />
          <path
            d="M63.9 54.8v9.8h13.7l-1.3 14.5-12.4 3.4v12.1l22.4-6.2.2-1.9 2.6-28.8.2-2.9H63.9Zm0-23.3V43h26.2l.2-2.5.5-5.4.3-3.6H63.9Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'css':
      // Crisp CSS3 flat/faceted shield emblem
      return (
        <svg viewBox="0 0 128 128" className={className} fill="none" aria-hidden="true">
          <path d="M24 18h80l-7.2 81.4L64 113l-32.8-13.6L24 18Z" fill="#1572B6" />
          <path d="M64 25v80.8l26.5-7.4L96.4 25H64Z" fill="#33A9DC" />
          <path
            d="M64 54.8H49.4l-1-11.8H64V31.5H36.6l.3 3.2 2.7 30.1H64V54.8Zm0 30.2h-.1l-11.3-3-.7-8.1H40.3l1.3 15.7 22.3 6.2h.1V85Z"
            fill="#EBEBEB"
          />
          <path
            d="M63.9 54.8v9.8h13.7l-1.3 14.5-12.4 3.4v12.1l22.4-6.2.2-1.9 2.6-28.8.2-2.9H63.9Zm0-23.3V43h26.2l.2-2.5.5-5.4.3-3.6H63.9Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'javascript':
      // Crisp yellow rounded-square JS badge on transparent ground
      return (
        <svg viewBox="0 0 128 128" className={className} fill="none" aria-hidden="true">
          <rect x="18" y="18" width="92" height="92" rx="16" fill="#F2DC1E" />
          <path
            d="M62.8 87.2c0 8.9-5.2 13.1-12.9 13.1-7 0-11-3.6-13-8l7.1-4.3c1.3 2.4 2.5 4.5 5.6 4.5 2.8 0 4.6-1.1 4.6-5.5V57.2h8.6v30Zm35.9.4c0 7.8-6.1 12.7-15.1 12.7-8.1 0-13.3-3.9-15.9-8.9l7.1-4.1c1.8 3 4.2 5.3 8.4 5.3 3.6 0 5.9-1.8 5.9-4.3 0-3-2.4-4-6.3-5.8l-2.2-.9c-6.3-2.7-10.6-6-10.6-13.1 0-6.5 5-11.5 12.8-11.5 5.5 0 9.6 1.9 12.4 7l-6.8 4.3c-1.5-2.7-3.1-3.7-5.6-3.7-2.6 0-4.1 1.6-4.1 3.7 0 2.6 1.6 3.7 5.4 5.3l2.2.9c7.4 3.2 12.4 6.4 12.4 13Z"
            fill="#111111"
          />
        </svg>
      );

    case 'cpp':
      // Crisp three-plane cobalt C++ hexagon on transparent ground
      return (
        <svg viewBox="0 0 128 128" className={className} fill="none" aria-hidden="true">
          <polygon points="64,17 104,40 104,88 64,111 24,88 24,40" fill="#00599C" />
          <polygon points="64,64 104,40 104,88 64,111" fill="#004482" />
          <polygon points="24,88 64,64 104,88 64,111" fill="#659AD2" fillOpacity="0.45" />
          <path
            d="M70.5 75.5a18 18 0 1 1 0-23l-8.5 6.3a7.8 7.8 0 1 0 0 10.4l8.5 6.3Z"
            fill="#FFFFFF"
          />
          <path d="M75.5 61.8h3.8V58h3.3v3.8h3.8v3.3h-3.8v3.8h-3.3v-3.8h-3.8v-3.3Z" fill="#FFFFFF" />
          <path d="M89.2 61.8H93V58h3.3v3.8h3.8v3.3h-3.8v3.8H93v-3.8h-3.8v-3.3Z" fill="#FFFFFF" />
        </svg>
      );

    case 'c':
      // Crisp three-plane indigo C hexagon on transparent ground
      return (
        <svg viewBox="0 0 128 128" className={className} fill="none" aria-hidden="true">
          <polygon points="64,17 104,40 104,88 64,111 24,88 24,40" fill="#3949AB" />
          <polygon points="64,64 104,40 104,88 64,111" fill="#283593" />
          <polygon points="24,88 64,64 104,88 64,111" fill="#7986CB" fillOpacity="0.4" />
          <path
            d="M82 79a23.8 23.8 0 1 1 0-30l-10.5 7.8a11 11 0 1 0 0 14.4L82 79Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'sql':
      // Crisp stacked relational database cylinder
      return (
        <svg viewBox="0 0 128 128" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="sql-body" x1="28" y1="30" x2="100" y2="104" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0369A1" />
            </linearGradient>
          </defs>
          <path
            d="M28 76v20c0 8.2 16.1 14.8 36 14.8S100 104.2 100 96V76"
            fill="#075985"
            stroke="#38BDF8"
            strokeWidth="3.8"
          />
          <path
            d="M28 55v21c0 8.2 16.1 14.8 36 14.8S100 84.2 100 76V55"
            fill="#0369A1"
            stroke="#38BDF8"
            strokeWidth="3.8"
          />
          <path
            d="M28 34v21c0 8.2 16.1 14.8 36 14.8S100 63.2 100 55V34"
            fill="#0284C7"
            stroke="#7DD3FC"
            strokeWidth="3.8"
          />
          <ellipse cx="64" cy="34" rx="36" ry="14" fill="url(#sql-body)" stroke="#BAE6FD" strokeWidth="3.8" />
          <ellipse cx="64" cy="34" rx="20" ry="6.5" fill="#E0F2FE" fillOpacity="0.28" />
        </svg>
      );

    case 'mysql':
      // Crisp leaping teal MySQL dolphin with amber dorsal accent & baseline
      return (
        <svg viewBox="0 0 128 128" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="mysql-teal" x1="20" y1="24" x2="104" y2="94" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#009BB5" />
              <stop offset="100%" stopColor="#006077" />
            </linearGradient>
          </defs>
          <path
            d="M104 88c-11.2-3.7-18.3-10.9-23.4-21.6-5.2-11-9-24.8-21.2-32.8-6.6-4.3-15.9-5.3-24.5-2.1-7 2.6-12.3 8.1-15 15.1-1 2.6.2 4.5 2.4 4.1 4.9-.9 9.5-.1 13.6 2.7-2.7-5 .9-10.5 7.6-11.2 6.6-.7 12.2 3.1 15.9 8.9 4.7 7.3 7.2 17.3 12.7 25.4 5.7 8.4 13.2 13.9 23.1 16.7 3.7 1 7.4 1.4 10.7.8 2.5-.5 2.1-3.9-2-3.2Z"
            fill="url(#mysql-teal)"
          />
          <path
            d="M54.5 33.5c3.7-5.2 9.7-8.1 15.7-7-3.1 2.8-5.1 6-5.9 9.8"
            stroke="#F29111"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M24 98.5h80"
            stroke="#F29111"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <circle cx="38" cy="43" r="2.4" fill="#E0F2FE" />
        </svg>
      );

    case 'nodejs':
      // Crisp bright-green Node.js hexagon with inner dark facet & white JS
      return (
        <svg viewBox="0 0 128 128" className={className} fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="node-grad" x1="24" y1="20" x2="104" y2="108" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#83CD29" />
              <stop offset="100%" stopColor="#3F873F" />
            </linearGradient>
          </defs>
          <polygon points="64,17 104,40 104,88 64,111 24,88 24,40" fill="url(#node-grad)" />
          <polygon points="64,27 95,45 95,83 64,101 33,83 33,45" fill="#1D261D" fillOpacity="0.45" />
          <text
            x="64"
            y="74"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="28"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
            letterSpacing="-1"
          >
            JS
          </text>
        </svg>
      );

    case 'react':
      // Crisp cyan React atom with subtle hexagonal core
      return (
        <svg viewBox="0 0 128 128" className={className} fill="none" aria-hidden="true">
          <polygon points="64,45 81,55 81,73 64,83 47,73 47,55" fill="#61DAFB" fillOpacity="0.18" />
          <circle cx="64" cy="64" r="8.5" fill="#61DAFB" />
          <ellipse cx="64" cy="64" rx="44" ry="17" stroke="#61DAFB" strokeWidth="5.2" />
          <ellipse
            cx="64"
            cy="64"
            rx="44"
            ry="17"
            stroke="#61DAFB"
            strokeWidth="5.2"
            transform="rotate(60 64 64)"
          />
          <ellipse
            cx="64"
            cy="64"
            rx="44"
            ry="17"
            stroke="#61DAFB"
            strokeWidth="5.2"
            transform="rotate(120 64 64)"
          />
        </svg>
      );

    case 'excel':
      // Crisp Microsoft Excel spreadsheet badge with bold X tile on transparent ground
      return (
        <svg viewBox="0 0 128 128" className={className} fill="none" aria-hidden="true">
          <rect x="40" y="20" width="66" height="88" rx="10" fill="#185C37" />
          <path d="M40 20h33v22H40V20Z" fill="#21A366" />
          <path d="M73 20h33v22H73V20Z" fill="#33C481" />
          <path d="M40 42h33v22H40V42Z" fill="#107C41" />
          <path d="M73 42h33v22H73V42Z" fill="#21A366" />
          <path d="M40 64h33v22H40V64Z" fill="#185C37" />
          <path d="M73 64h33v22H73V64Z" fill="#107C41" />
          <path d="M40 86h66v12a10 10 0 0 1-10 10H40V86Z" fill="#0E4728" />
          <rect x="18" y="36" width="54" height="56" rx="10" fill="#107C41" />
          <rect x="18.75" y="36.75" width="52.5" height="54.5" rx="9.25" stroke="#33C481" strokeOpacity="0.45" strokeWidth="1.5" />
          <path
            d="M34.5 50.5 45 63.8l-10.5 13.7h7.3l6.8-9.2 6.8 9.2h7.3L52.2 63.8l10.5-13.3h-7.2L48.7 59.3l-6.8-8.8h-7.4Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'web-dev':
      // Crisp cyan </> brackets matching Web Dev card
      return (
        <svg viewBox="0 0 128 128" className={className} fill="none" aria-hidden="true">
          <polyline
            points="43,46 25,64 43,82"
            stroke="#38BDF8"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="85,46 103,64 85,82"
            stroke="#38BDF8"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="72"
            y1="38"
            x2="56"
            y2="90"
            stroke="#38BDF8"
            strokeWidth="9"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
