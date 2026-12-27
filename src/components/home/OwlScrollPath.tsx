'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { BrandMark } from '@/components/BrandMark';
import { TechLogo, type TechLogoId } from '@/components/TechLogos';

interface OwlStop {
  id: string;
  label: string;
  logo: TechLogoId;
  caption: string;
  side: 'left' | 'right';
  /** Percentage coordinates inside the 1000×1260 S-curve canvas */
  xPct: number;
  yPct: number;
  /** Scroll progress threshold (0..1) where the owl reaches this language */
  threshold: number;
}

const OWL_STOPS: OwlStop[] = [
  {
    id: 'java',
    label: 'java',
    logo: 'java',
    caption: 'Print your first line.',
    side: 'left',
    xPct: 16,
    yPct: 16,
    threshold: 0.14,
  },
  {
    id: 'python',
    label: 'python',
    logo: 'python',
    caption: 'Draw a spiral.',
    side: 'right',
    xPct: 84,
    yPct: 32,
    threshold: 0.32,
  },
  {
    id: 'html',
    label: 'html',
    logo: 'html',
    caption: 'Build a page.',
    side: 'left',
    xPct: 16,
    yPct: 48,
    threshold: 0.50,
  },
  {
    id: 'css',
    label: 'css',
    logo: 'css',
    caption: 'Add some color.',
    side: 'right',
    xPct: 84,
    yPct: 64,
    threshold: 0.68,
  },
  {
    id: 'mysql',
    label: 'mysql',
    logo: 'mysql',
    caption: 'Save a score.',
    side: 'left',
    xPct: 16,
    yPct: 80,
    threshold: 0.84,
  },
  {
    id: 'sql',
    label: 'sql',
    logo: 'sql',
    caption: 'Find the top score.',
    side: 'right',
    xPct: 84,
    yPct: 95,
    threshold: 0.96,
  },
];

// Winding hand-drawn S-curve matching the sketch (1000 × 1260 viewBox)
const FLIGHT_PATH_D = [
  'M 860 32',
  'C 640 32, 390 120, 160 202',
  'C 58 238, 120 318, 510 342',
  'C 760 356, 860 368, 840 404',
  'C 818 446, 260 472, 160 605',
  'C 100 684, 520 710, 840 806',
  'C 930 832, 560 890, 160 1008',
  'C 68 1036, 480 1126, 840 1196',
].join(' ');

interface OwlScrollPathProps {
  onOwlAwayChange: (away: boolean) => void;
}

export function OwlScrollPath({ onOwlAwayChange }: OwlScrollPathProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const maskPathRef = useRef<SVGPathElement | null>(null);
  const owlRef = useRef<HTMLDivElement | null>(null);
  const uid = useId().replace(/:/g, '');
  const maskId = `cn-scroll-dash-mask-${uid}`;

  const [progress, setProgress] = useState(0);
  const lastAwayRef = useRef(false);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId: number | null = null;
    let totalLen = 0;

    const update = () => {
      rafId = null;
      const sec = sectionRef.current;
      const pEl = pathRef.current;
      const mEl = maskPathRef.current;
      const oEl = owlRef.current;
      if (!sec || !pEl || !mEl || !oEl) return;

      if (totalLen === 0) {
        totalLen = pEl.getTotalLength();
        mEl.style.strokeDasharray = `${totalLen}`;
      }

      const rect = sec.getBoundingClientRect();
      const vh = window.innerHeight;

      // Progress 0 when section top enters ~75% down viewport -> 1 when bottom reaches ~80%
      const startY = vh * 0.72;
      const endY = rect.height - vh * 0.35;
      const raw = (startY - rect.top) / Math.max(1, endY);
      const clamped = Math.max(0, Math.min(1, raw));

      // Swap logo "O" whenever user has scrolled into the flight section
      const away = rect.top < vh * 0.74;
      if (away !== lastAwayRef.current) {
        lastAwayRef.current = away;
        onOwlAwayChange(away);
      }

      const drawProgress = reduced ? 1 : clamped;
      mEl.style.strokeDashoffset = `${totalLen * (1 - drawProgress)}`;

      // Place standalone owl strictly on the S-curve using exact path geometry
      const len = drawProgress * totalLen;
      const pt = pEl.getPointAtLength(len);
      const ptPrev = pEl.getPointAtLength(Math.max(0, len - 3));
      const ptNext = pEl.getPointAtLength(Math.min(totalLen, len + 3));
      const dx = ptNext.x - ptPrev.x;
      const tilt = reduced ? 0 : Math.max(-10, Math.min(10, dx * 2.2));

      oEl.style.left = `${(pt.x / 1000) * 100}%`;
      oEl.style.top = `${(pt.y / 1260) * 100}%`;
      oEl.style.transform = `translate(-50%, -62%) rotate(${tilt.toFixed(1)}deg)`;

      setProgress((prev) => (Math.abs(prev - drawProgress) < 0.008 ? prev : drawProgress));
    };

    const onScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      onOwlAwayChange(false);
    };
  }, [onOwlAwayChange]);

  return (
    <section
      ref={sectionRef}
      id="owl-journey"
      aria-label="Scroll-guided CodeNapkin language journey"
      className="relative w-full max-w-[1180px] mx-auto px-6 sm:px-10 lg:px-14 pt-12 pb-28 sm:pb-36"
    >
      {/* Subtle handwritten margin markers inspired by the sketch */}
      <span
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute left-6 lg:left-10 top-12 font-display-serif italic text-xl text-[#411E04]/55 select-none"
      >
        Page 1
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute left-6 lg:left-10 top-[26%] font-display-serif italic text-xl text-[#411E04]/55 select-none"
      >
        Page 2
      </span>

      {/* Exact aspect-ratio S-curve flight canvas */}
      <div className="relative mx-auto w-full max-w-[960px] aspect-[1000/1260]">
        {/* Winding dashed ink path that draws strictly as you scroll */}
        <svg
          viewBox="0 0 1000 1260"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
        >
          <defs>
            <mask id={maskId}>
              <path
                ref={maskPathRef}
                d={FLIGHT_PATH_D}
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="14"
                strokeLinecap="round"
              />
            </mask>
          </defs>

          {/* Very faint ghost guide showing the gentle path ahead */}
          <path
            d={FLIGHT_PATH_D}
            fill="none"
            stroke="#411E04"
            strokeOpacity="0.12"
            strokeWidth="2.2"
            strokeDasharray="9 11"
            strokeLinecap="round"
          />

          {/* Active dark ink dashed trail drawn by scroll progress */}
          <path
            ref={pathRef}
            d={FLIGHT_PATH_D}
            fill="none"
            stroke="#1D2B3A"
            strokeWidth="2.6"
            strokeDasharray="10 11"
            strokeLinecap="round"
            mask={`url(#${maskId})`}
          />
        </svg>

        {/* Language Stops along the S-curve */}
        {OWL_STOPS.map((stop) => {
          const reached = progress >= stop.threshold - 0.04;
          const isLeft = stop.side === 'left';

          return (
            <div
              key={stop.id}
              style={{
                left: `${stop.xPct}%`,
                top: `${stop.yPct}%`,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
            >
              <div
                className={`relative flex items-center gap-4 sm:gap-6 ${
                  isLeft ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                <Link
                  href={`/beginner?lang=${stop.id}`}
                  aria-label={`Open ${stop.label} track`}
                  className={`group flex flex-col items-center gap-1.5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    reached
                      ? 'opacity-100 scale-100'
                      : 'opacity-45 scale-[0.94]'
                  }`}
                >
                  <span
                    className={`w-14 h-14 sm:w-16 sm:h-16 lg:w-[74px] lg:h-[74px] rounded-2xl bg-[#FFFDF6] border p-2.5 sm:p-3 flex items-center justify-center transition-all duration-300 group-hover:-translate-y-1 ${
                      reached
                        ? 'border-[#1D2B3A]/45 shadow-[0_14px_28px_-14px_rgba(29,43,58,0.28)]'
                        : 'border-[#D9C7A8]'
                    }`}
                  >
                    <TechLogo id={stop.logo} className="w-full h-full" />
                  </span>
                  <span className="font-display-serif text-sm sm:text-base text-[#1D2B3A] leading-none">
                    {stop.label}
                  </span>
                </Link>

                <span
                  className={`hidden sm:inline-block whitespace-nowrap font-display-serif italic text-lg lg:text-2xl text-[#2E3A4A] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    reached
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-30 translate-y-1.5'
                  }`}
                >
                  {stop.caption}
                </span>
              </div>
            </div>
          );
        })}

        {/* Standalone CodeNapkin Owl riding strictly along the S-curve via scroll */}
        <div
          ref={owlRef}
          style={{
            left: '86%',
            top: '2.5%',
            transform: 'translate(-50%, -62%)',
          }}
          className="pointer-events-none absolute z-20 will-change-transform drop-shadow-[0_18px_24px_rgba(29,43,58,0.2)]"
        >
          <BrandMark
            variant="icon"
            className="w-[78px] h-[78px] sm:w-[96px] sm:h-[96px] lg:w-[112px] lg:h-[112px]"
          />
        </div>
      </div>
    </section>
  );
}
