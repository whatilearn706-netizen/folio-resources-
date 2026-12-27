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
  xPct: number;
  yPct: number;
  /** S-curve progress (0..1) where the owl arrives at this language */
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
    threshold: 0.5,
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

// Winding hand-drawn S-curve (1000 × 1260 viewBox)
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

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function quadBezier(
  p0: { x: number; y: number },
  p1: { x: number; y: number },
  p2: { x: number; y: number },
  t: number
) {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
    y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
  };
}

interface OwlScrollPathProps {
  isHeroOwlSlide: boolean;
  onOwlAwayChange: (away: boolean) => void;
  onHeroOwlHiddenChange: (hidden: boolean) => void;
}

export function OwlScrollPath({
  isHeroOwlSlide,
  onOwlAwayChange,
  onHeroOwlHiddenChange,
}: OwlScrollPathProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const maskPathRef = useRef<SVGPathElement | null>(null);
  const actorRef = useRef<HTMLDivElement | null>(null);
  const uid = useId().replace(/:/g, '');
  const maskId = `cn-scroll-dash-mask-${uid}`;

  const [pathProgress, setPathProgress] = useState(0);
  const isHeroOwlSlideRef = useRef(isHeroOwlSlide);
  isHeroOwlSlideRef.current = isHeroOwlSlide;

  const lastAwayRef = useRef<boolean | null>(null);
  const lastHeroHiddenRef = useRef<boolean | null>(null);
  const completedRef = useRef(false);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId: number | null = null;
    let totalLen = 0;

    const getLogoOwlBox = () => {
      const el = document.getElementById('cn-hero-brandmark');
      if (!el) return { cx: 92, cy: 44, size: 32 };
      const r = el.getBoundingClientRect();
      return {
        cx: r.left + r.width * (247.25 / 1270),
        cy: r.top + r.height * (128 / 349),
        size: Math.max(24, r.height * 0.56),
      };
    };

    const getPathViewportPoint = (len: number) => {
      const pEl = pathRef.current;
      const svgEl = svgRef.current;
      if (!pEl || !svgEl) return { x: 400, y: 400 };
      const pt = pEl.getPointAtLength(len);
      const sr = svgEl.getBoundingClientRect();
      return {
        x: sr.left + (pt.x / 1000) * sr.width,
        y: sr.top + (pt.y / 1260) * sr.height,
      };
    };

    const update = () => {
      rafId = null;
      const sec = sectionRef.current;
      const pEl = pathRef.current;
      const mEl = maskPathRef.current;
      const actor = actorRef.current;
      if (!sec || !pEl || !mEl || !actor) return;

      if (totalLen === 0) {
        totalLen = pEl.getTotalLength();
        mEl.style.strokeDasharray = `${totalLen}`;
      }

      if (reduced) {
        mEl.style.strokeDashoffset = '0';
        actor.style.opacity = '0';
        setPathProgress(1);
        if (lastAwayRef.current !== false) {
          lastAwayRef.current = false;
          onOwlAwayChange(false);
        }
        if (lastHeroHiddenRef.current !== false) {
          lastHeroHiddenRef.current = false;
          onHeroOwlHiddenChange(false);
        }
        return;
      }

      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const overall = Math.max(0, Math.min(1, scrollY / maxScroll));

      // Once the owl completes the journey and sits in the logo "O", keep it seated there
      // even when the user scrolls back up (never replay the flight automatically).
      if (overall >= 0.992) {
        completedRef.current = true;
      }

      if (completedRef.current) {
        mEl.style.strokeDashoffset = '0';
        actor.style.opacity = '0';
        setPathProgress(1);
        if (lastAwayRef.current !== false) {
          lastAwayRef.current = false;
          onOwlAwayChange(false);
        }
        if (lastHeroHiddenRef.current !== true) {
          lastHeroHiddenRef.current = true;
          onHeroOwlHiddenChange(true);
        }
        return;
      }

      // Three clean scroll phases driven 100% by scroll position:
      // 0.00 -> 0.16 : Hero Owl lifts off orbital ring -> glides to start of S-curve
      // 0.16 -> 0.86 : Owl travels strictly along S-curve (Java -> Python -> HTML -> CSS -> MySQL -> SQL)
      // 0.86 -> 1.00 : Owl flies from SQL up into the top-left CODE NAPKIN "O" slot and sits there!
      const pStart = 0.16;
      const pEnd = 0.86;
      const curveT = Math.max(0, Math.min(1, (overall - pStart) / (pEnd - pStart)));
      const dockedInLogo = false;
      const atTopOfHero = scrollY < 10;
      const restingInHero = atTopOfHero && isHeroOwlSlideRef.current;

      // Update dashed trail reveal
      mEl.style.strokeDashoffset = `${totalLen * (1 - curveT)}`;
      setPathProgress((prev) => (Math.abs(prev - curveT) < 0.006 ? prev : curveT));

      // Sync logo "O" vs owl:
      // Show "O" while owl is in hero (slide 01) or flying; show owl in logo when docked OR resting on slides 02-04
      const shouldLogoBeO = !dockedInLogo && !(atTopOfHero && !isHeroOwlSlideRef.current);
      if (shouldLogoBeO !== lastAwayRef.current) {
        lastAwayRef.current = shouldLogoBeO;
        onOwlAwayChange(shouldLogoBeO);
      }

      // Hide static hero owl the moment our single flying owl takes over
      const shouldHideHeroOwl = !restingInHero;
      if (shouldHideHeroOwl !== lastHeroHiddenRef.current) {
        lastHeroHiddenRef.current = shouldHideHeroOwl;
        onHeroOwlHiddenChange(shouldHideHeroOwl);
      }

      // Hide fixed actor when at top of hero (any slide!) OR docked in logo "O"
      if (atTopOfHero || dockedInLogo) {
        actor.style.opacity = '0';
        return;
      }

      actor.style.opacity = '1';

      const pathStartPt = getPathViewportPoint(0);
      const pathEndPt = getPathViewportPoint(totalLen);
      const pathOwlSize = window.innerWidth < 640 ? 78 : window.innerWidth < 1024 ? 94 : 106;

      let cx = pathStartPt.x;
      let cy = pathStartPt.y;
      let size = pathOwlSize;
      let tilt = 0;

      if (overall < pStart) {
        // Phase 1: Lift off from hero owl (slide 01) OR logo "O" (slides 02-04) -> start of S-curve
        const rawT = Math.max(0, Math.min(1, overall / pStart));
        const t = easeInOutCubic(rawT);

        const heroEl = isHeroOwlSlideRef.current
          ? document.getElementById('bn-hero-owl-slot')
          : null;
        const startBox = heroEl
          ? (() => {
              const hr = heroEl.getBoundingClientRect();
              return {
                x: hr.left + hr.width / 2,
                y: hr.top + hr.height / 2,
                size: Math.min(hr.width, hr.height) || 300,
              };
            })()
          : (() => {
              const lb = getLogoOwlBox();
              return { x: lb.cx, y: lb.cy, size: lb.size };
            })();

        const ctrl = {
          x: Math.max(startBox.x, pathStartPt.x) + 72,
          y: (startBox.y + pathStartPt.y) * 0.52,
        };

        const pt = quadBezier({ x: startBox.x, y: startBox.y }, ctrl, pathStartPt, t);
        cx = pt.x;
        cy = pt.y;
        size = startBox.size + (pathOwlSize - startBox.size) * t;
        tilt = Math.sin(t * Math.PI) * 14;
      } else if (overall <= pEnd) {
        // Phase 2: Strictly follow the winding dashed ink S-curve
        const len = curveT * totalLen;
        const pt = getPathViewportPoint(len);
        const ptPrev = getPathViewportPoint(Math.max(0, len - 4));
        const ptNext = getPathViewportPoint(Math.min(totalLen, len + 4));
        cx = pt.x;
        cy = pt.y;
        size = pathOwlSize;
        tilt = Math.max(-11, Math.min(11, (ptNext.x - ptPrev.x) * 1.1));
      } else {
        // Phase 3: End of S-curve (SQL) -> fly smoothly up to the top-left CODE NAPKIN "O" slot
        const rawT = Math.max(0, Math.min(1, (overall - pEnd) / (0.992 - pEnd)));
        const t = easeInOutCubic(rawT);
        const logoBox = getLogoOwlBox();
        const ctrl = {
          x: pathEndPt.x * 0.35 + logoBox.cx * 0.65,
          y: pathEndPt.y * 0.25 + logoBox.cy * 0.75 + 80,
        };
        const pt = quadBezier(pathEndPt, ctrl, { x: logoBox.cx, y: logoBox.cy }, t);
        cx = pt.x;
        cy = pt.y;
        size = pathOwlSize + (logoBox.size - pathOwlSize) * t;
        tilt = Math.sin(t * Math.PI) * -14;
      }

      actor.style.width = `${size}px`;
      actor.style.height = `${size}px`;
      actor.style.transform = `translate3d(${cx - size / 2}px, ${cy - size / 2}px, 0) rotate(${tilt.toFixed(1)}deg)`;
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
      onHeroOwlHiddenChange(false);
    };
  }, [onHeroOwlHiddenChange, onOwlAwayChange]);

  return (
    <>
      {/* Single continuous scroll-driven Owl actor */}
      <div
        ref={actorRef}
        aria-hidden="true"
        style={{ opacity: 0, width: 106, height: 106 }}
        className="pointer-events-none fixed top-0 left-0 z-40 will-change-transform drop-shadow-[0_18px_28px_rgba(29,43,58,0.2)]"
      >
        <BrandMark variant="icon" className="w-full h-full" />
      </div>

      {/* Scroll-driven S-curve journey section */}
      <section
        ref={sectionRef}
        id="owl-journey"
        aria-label="Scroll-guided CodeNapkin language journey"
        className="relative w-full max-w-[1180px] mx-auto px-6 sm:px-10 lg:px-14 pt-20 pb-52 sm:pb-64"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute left-6 lg:left-10 top-20 font-display-serif italic text-xl text-[#411E04]/55 select-none"
        >
          Page 1
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute left-6 lg:left-10 top-[26%] font-display-serif italic text-xl text-[#411E04]/55 select-none"
        >
          Page 2
        </span>

        <div className="relative mx-auto w-full max-w-[960px] aspect-[1000/1260]">
          <svg
            ref={svgRef}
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

            <path
              d={FLIGHT_PATH_D}
              fill="none"
              stroke="#411E04"
              strokeOpacity="0.12"
              strokeWidth="2.2"
              strokeDasharray="9 11"
              strokeLinecap="round"
            />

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

          {OWL_STOPS.map((stop) => {
            const reached = pathProgress >= stop.threshold - 0.04;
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
                      reached ? 'opacity-100 scale-100' : 'opacity-45 scale-[0.94]'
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
        </div>
      </section>
    </>
  );
}
