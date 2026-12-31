import React, { useId } from 'react';

type LashDef = {
  d: string;
  mx: string;
  my: string;
  bx: string;
  by: string;
};

const WM_LEFT_LASHES: LashDef[] = [
  { d: 'M-4.10 -13.09Q-5.61 -14.81 -7.83 -16.06Q-6.63 -14.39 -6.14 -12.26Z', mx: '-0.37px', my: '-11.59px', bx: '-0.74px', by: '-9.01px' },
  { d: 'M-8.56 -10.67Q-11.23 -12.13 -14.54 -12.65Q-12.13 -11.26 -10.36 -8.93Z', mx: '0.11px', my: '-13.32px', bx: '0.22px', by: '-7.56px' },
  { d: 'M-11.81 -6.98Q-14.29 -7.33 -17.01 -6.77Q-14.77 -6.34 -12.77 -5.00Z', mx: '0.40px', my: '-14.70px', bx: '0.79px', by: '-4.99px' },
];

const WM_RIGHT_LASHES: LashDef[] = [
  { d: 'M6.14 -12.26Q6.63 -14.39 7.83 -16.06Q5.61 -14.81 4.10 -13.09Z', mx: '0.37px', my: '-11.59px', bx: '0.74px', by: '-9.01px' },
  { d: 'M10.36 -8.93Q12.13 -11.26 14.54 -12.65Q11.23 -12.13 8.56 -10.67Z', mx: '-0.11px', my: '-13.32px', bx: '-0.22px', by: '-7.56px' },
  { d: 'M12.77 -5.00Q14.77 -6.34 17.01 -6.77Q14.29 -7.33 11.81 -6.98Z', mx: '-0.40px', my: '-14.70px', bx: '-0.79px', by: '-4.99px' },
];

const ICON_LEFT_LASHES: LashDef[] = [
  { d: 'M-10.19 -32.00Q-13.82 -36.23 -19.17 -39.32Q-16.17 -35.28 -14.90 -30.10Z', mx: '-0.49px', my: '-27.34px', bx: '-0.98px', by: '-23.07px' },
  { d: 'M-21.11 -26.01Q-27.57 -29.64 -35.61 -30.98Q-29.65 -27.64 -25.26 -22.00Z', mx: '0.93px', my: '-31.29px', bx: '1.86px', by: '-19.10px' },
  { d: 'M-28.99 -16.96Q-35.02 -17.87 -41.64 -16.57Q-36.14 -15.59 -31.21 -12.40Z', mx: '1.79px', my: '-34.03px', bx: '3.58px', by: '-12.45px' },
];

const ICON_RIGHT_LASHES: LashDef[] = [
  { d: 'M14.68 -29.67Q15.94 -34.77 18.90 -38.76Q13.62 -35.71 10.05 -31.54Z', mx: '0.58px', my: '-27.36px', bx: '1.15px', by: '-22.65px' },
  { d: 'M24.90 -21.69Q29.22 -27.24 35.10 -30.54Q27.17 -29.22 20.81 -25.64Z', mx: '-0.77px', my: '-31.25px', bx: '-1.53px', by: '-18.77px' },
  { d: 'M30.77 -12.22Q35.62 -15.37 41.04 -16.33Q34.52 -17.61 28.57 -16.72Z', mx: '-1.57px', my: '-34.05px', bx: '-3.15px', by: '-12.25px' },
];

function renderLashes(lashes: LashDef[]) {
  return lashes.map((lash, idx) => (
    <path
      key={idx}
      d={lash.d}
      fill="#162232"
      fillOpacity="0.98"
      className="cb-owl-lash"
      style={
        {
          '--mx': lash.mx,
          '--my': lash.my,
          '--bx': lash.bx,
          '--by': lash.by,
        } as React.CSSProperties
      }
    />
  ));
}

export function BrandMark({
  className = 'h-9 w-auto',
  variant = 'full',
  owlAway = false,
  owlLevel = 1,
}: {
  className?: string;
  variant?: 'full' | 'icon';
  owlAway?: boolean;
  owlLevel?: 1 | 2 | 3 | 4 | 5 | 6;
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
                stroke="#162232"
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
                stroke="#162232"
                strokeWidth="7.0"
                strokeLinecap="round"
              />
            </g>
          </g>

          <g transform="translate(195 159)">{renderLashes(ICON_LEFT_LASHES)}</g>
          <g transform="translate(315.5 159)">{renderLashes(ICON_RIGHT_LASHES)}</g>

          {/* Evolved Owl overlays unlocked every 20-day streak (reflected on logo & dashboard) */}
          {owlLevel >= 2 && (
            <g pointerEvents="none">
              <circle
                cx="195"
                cy="159"
                r="42"
                fill="none"
                stroke={owlLevel >= 4 ? '#C99A4E' : '#1D2B3A'}
                strokeWidth="10"
              />
              <circle
                cx="315.5"
                cy="159"
                r="42"
                fill="none"
                stroke={owlLevel >= 4 ? '#C99A4E' : '#1D2B3A'}
                strokeWidth="10"
              />
              <line
                x1="237"
                y1="159"
                x2="273.5"
                y2="159"
                stroke={owlLevel >= 4 ? '#C99A4E' : '#1D2B3A'}
                strokeWidth="10"
              />
              {owlLevel >= 6 && (
                <path
                  d="M196 68 L182 14 L232 46 L256 6 L280 46 L330 14 L316 68 Z"
                  fill="#C99A4E"
                  stroke="#1D2B3A"
                  strokeWidth="8"
                  strokeLinejoin="round"
                />
              )}
            </g>
          )}
        </svg>
      </span>
    );
  }

  const owlMaskId = `cb-owl-cut-${uid}`;

  return (
    <span
      className={`relative inline-block shrink-0 align-middle leading-none aspect-[1270/349] ${className}`}
    >
      <svg
        viewBox="0 0 1270 349"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label="CodeNapkin"
        className="block h-full w-full select-none"
      >
        <defs>
          <mask id={owlMaskId}>
            <rect x="0" y="0" width="1270" height="349" fill="#FFFFFF" />
            <rect
              x="176"
              y="32"
              width="142"
              height="198"
              rx="22"
              fill={owlAway ? '#000000' : '#FFFFFF'}
              style={{ transition: 'fill 260ms cubic-bezier(0.22, 1, 0.36, 1)' }}
            />
          </mask>
          <clipPath id={leftClipId}>
            <circle cx="222.77" cy="92.5" r="14.31" />
          </clipPath>
          <clipPath id={rightClipId}>
            <circle cx="272.03" cy="92.5" r="14.31" />
          </clipPath>
        </defs>

        <image
          href="/brand/codenapkin-logo-transparent.png"
          x="0"
          y="0"
          width="1270"
          height="349"
          preserveAspectRatio="xMidYMid meet"
          mask={`url(#${owlMaskId})`}
        />

        {/* Leave the owl slot completely vacant while the owl is out on the journey */}
        {/* Owl blinking eyes & lashes (hidden while owl is away) */}
        <g
          style={{
            opacity: owlAway ? 0 : 1,
            transition: 'opacity 180ms ease-out',
          }}
        >
          <g clipPath={`url(#${leftClipId})`}>
            <g className="cb-owl-eyelid">
              <rect x="207" y="77" width="32" height="32" fill="#F1EAD6" />
              <path
                d="M211.5 93.2 Q222.77 99.6 234.04 93.2"
                fill="none"
                stroke="#162232"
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
                stroke="#162232"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </g>
          </g>

          <g transform="translate(222.77 92.5)">{renderLashes(WM_LEFT_LASHES)}</g>
          <g transform="translate(272.03 92.5)">{renderLashes(WM_RIGHT_LASHES)}</g>

          {/* Evolved Owl overlays unlocked every 20-day streak (reflected on header logo) */}
          {owlLevel >= 2 && (
            <g pointerEvents="none">
              <circle
                cx="222.77"
                cy="92.5"
                r="17.2"
                fill="none"
                stroke={owlLevel >= 4 ? '#C99A4E' : '#1D2B3A'}
                strokeWidth="3.6"
              />
              <circle
                cx="272.03"
                cy="92.5"
                r="17.2"
                fill="none"
                stroke={owlLevel >= 4 ? '#C99A4E' : '#1D2B3A'}
                strokeWidth="3.6"
              />
              <line
                x1="240"
                y1="92.5"
                x2="254.8"
                y2="92.5"
                stroke={owlLevel >= 4 ? '#C99A4E' : '#1D2B3A'}
                strokeWidth="3.6"
              />
              {owlLevel >= 6 && (
                <path
                  d="M225 46 L220 26 L238 38 L247 20 L256 38 L274 26 L269 46 Z"
                  fill="#C99A4E"
                  stroke="#1D2B3A"
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                />
              )}
            </g>
          )}
        </g>
      </svg>
    </span>
  );
}
