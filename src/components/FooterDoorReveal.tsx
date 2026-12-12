'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';

interface FooterDoorRevealProps {
  /** Footer columns + description rendered in the footer space and acting as the top-to-bottom sliding curtain. */
  doorFace: React.ReactNode;
}

type DriftStyle = React.CSSProperties & {
  '--dx': string;
  '--dy': string;
};

/**
 * Footer-Scoped Top-to-Bottom Curtain Showcase:
 *  - Lives strictly inside the exact <footer> bounding box (leaving Practice
 *    and the rest of the page visible above, matching the footer footprint).
 *  - Scrollbar terminates naturally at the bottom of the footer.
 *  - Scrolling down past the bottom smoothly slides the foreground footer
 *    curtain downward from top to bottom (translateY 0% -> 100%) inside the
 *    footer container, revealing the calm CodexBase / Built by Kollabrix logo.
 *  - Scrolling upward slides the curtain back up over the footer links and
 *    locks the reveal for the rest of the page visit until refresh/revisit.
 */
export function FooterDoorReveal({ doorFace }: FooterDoorRevealProps) {
  const [isLogoOpen, setIsLogoOpen] = useState(false);
  const [hasOpenedOnce, setHasOpenedOnce] = useState(false);
  const [isEntranceActive, setIsEntranceActive] = useState(false);
  const [footerNudgePx, setFooterNudgePx] = useState(0);

  const isOpenRef = useRef(false);
  const hasConsumedRef = useRef(false);
  const entranceTimerRef = useRef<number | null>(null);
  const pullAccumRef = useRef(0);
  const upAccumRef = useRef(0);
  const lastToggleAtRef = useRef(0);
  const touchStartYRef = useRef<number | null>(null);
  const nudgeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    isOpenRef.current = isLogoOpen;
  }, [isLogoOpen]);

  const isAtPageBottom = useCallback(() => {
    const doc = document.documentElement;
    return window.innerHeight + window.scrollY >= doc.scrollHeight - 20;
  }, []);

  const openShowcase = useCallback(() => {
    const now = Date.now();
    // Strictly one reveal per visit/refresh
    if (isOpenRef.current || hasConsumedRef.current || now - lastToggleAtRef.current < 420) {
      return;
    }

    hasConsumedRef.current = true;
    lastToggleAtRef.current = now;
    pullAccumRef.current = 0;
    upAccumRef.current = 0;
    setFooterNudgePx(0);
    setHasOpenedOnce(true);
    setIsLogoOpen(true);
    setIsEntranceActive(true);

    if (entranceTimerRef.current !== null) {
      window.clearTimeout(entranceTimerRef.current);
    }
    entranceTimerRef.current = window.setTimeout(() => {
      setIsEntranceActive(false);
      entranceTimerRef.current = null;
    }, 1250);
  }, []);

  const closeShowcase = useCallback(() => {
    const now = Date.now();
    if (!isOpenRef.current || now - lastToggleAtRef.current < 420) return;
    lastToggleAtRef.current = now;
    pullAccumRef.current = 0;
    upAccumRef.current = 0;
    if (entranceTimerRef.current !== null) {
      window.clearTimeout(entranceTimerRef.current);
      entranceTimerRef.current = null;
    }
    setIsEntranceActive(false);
    setIsLogoOpen(false);
  }, []);

  useEffect(() => {
    return () => {
      if (entranceTimerRef.current !== null) {
        window.clearTimeout(entranceTimerRef.current);
      }
    };
  }, []);

  // Overscroll past bottom opens curtain inside footer; upward scroll closes curtain and locks until refresh
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      const now = Date.now();

      if (isOpenRef.current) {
        e.preventDefault();
        if (now - lastToggleAtRef.current < 420) return;

        if (e.deltaY < -8) {
          upAccumRef.current += Math.abs(e.deltaY);
          if (upAccumRef.current >= 22) {
            closeShowcase();
          }
        } else {
          upAccumRef.current = Math.max(0, upAccumRef.current - 6);
        }
        return;
      }

      if (!hasConsumedRef.current && isAtPageBottom() && e.deltaY > 0) {
        e.preventDefault();
        if (now - lastToggleAtRef.current < 420) return;

        pullAccumRef.current += e.deltaY;
        setFooterNudgePx(Math.min(10, Math.round(pullAccumRef.current * 0.28)));

        if (nudgeTimerRef.current !== null) window.clearTimeout(nudgeTimerRef.current);
        nudgeTimerRef.current = window.setTimeout(() => {
          pullAccumRef.current = 0;
          setFooterNudgePx(0);
        }, 240);

        if (pullAccumRef.current >= 28) {
          if (nudgeTimerRef.current !== null) window.clearTimeout(nudgeTimerRef.current);
          openShowcase();
        }
      } else if (e.deltaY < 0) {
        pullAccumRef.current = 0;
        setFooterNudgePx((prev) => (prev === 0 ? prev : 0));
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        touchStartYRef.current = e.touches[0].clientY;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (touchStartYRef.current === null || e.touches.length !== 1) return;
      const currentY = e.touches[0].clientY;
      const deltaSwipeUp = touchStartYRef.current - currentY;

      if (isOpenRef.current) {
        if (e.cancelable) e.preventDefault();
        if (deltaSwipeUp < -28) {
          touchStartYRef.current = null;
          closeShowcase();
        }
        return;
      }

      if (!hasConsumedRef.current && isAtPageBottom() && deltaSwipeUp > 8) {
        if (e.cancelable) e.preventDefault();
        setFooterNudgePx(Math.min(10, Math.round(deltaSwipeUp * 0.25)));
        if (deltaSwipeUp >= 30) {
          touchStartYRef.current = null;
          openShowcase();
        }
      }
    };

    const onTouchEnd = () => {
      touchStartYRef.current = null;
      setFooterNudgePx(0);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (isOpenRef.current) {
        if (e.key === 'Escape' || e.key === 'ArrowUp' || e.key === 'PageUp') {
          e.preventDefault();
          closeShowcase();
        }
        return;
      }

      if (
        !hasConsumedRef.current &&
        isAtPageBottom() &&
        (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ')
      ) {
        e.preventDefault();
        openShowcase();
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKeyDown);
      if (nudgeTimerRef.current !== null) window.clearTimeout(nudgeTimerRef.current);
    };
  }, [closeShowcase, isAtPageBottom, openShowcase]);

  return (
    <footer
      data-end-showcase={isLogoOpen ? 'open' : 'closed'}
      data-entrance={isEntranceActive ? 'playing' : 'settled'}
      className="relative z-10 overflow-hidden border-t border-white/[0.08] bg-[#040406]"
    >
      {/* Back Layer inside Footer Space ONLY: Ambient Brand Showcase */}
      <div
        aria-hidden={!isLogoOpen}
        className={`absolute inset-0 z-10 flex flex-col justify-between bg-[#040406] transition-opacity duration-500 ease-out select-none ${
          isLogoOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Soft breathing ambient gloss */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="absolute inset-0 animate-ambient-breathe"
            style={{
              background:
                'radial-gradient(ellipse 75% 65% at 50% 50%, rgba(255,255,255,0.09) 0%, rgba(190,196,208,0.03) 44%, rgba(4,4,6,0) 78%)',
            }}
          />
        </div>

        {/* Centered Logo Lockup scoped cleanly to the footer box dimensions */}
        <div className="relative z-10 flex-1 w-full flex items-center justify-center px-5 sm:px-8 lg:px-10 xl:px-12">
          {hasOpenedOnce && (
            <div
              className={`w-full flex items-center justify-center gap-[2.8vw] sm:gap-9 ${
                isEntranceActive ? 'animate-ambient-entrance' : ''
              }`}
            >
              {/* BrandMark with gentle ambient halo */}
              <div className="shrink-0 animate-ambient-halo">
                <svg
                  viewBox="0 0 36 36"
                  className="w-[clamp(52px,11.5vw,165px)] h-[clamp(52px,11.5vw,165px)] overflow-visible"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="6"
                    y="8"
                    width="18"
                    height="22"
                    rx="3"
                    stroke="#E2E8F0"
                    strokeWidth="2.2"
                    className={isEntranceActive ? 'animate-ambient-mark-drift' : ''}
                    style={
                      isEntranceActive
                        ? ({ '--dx': '-4px', '--dy': '3px' } as DriftStyle)
                        : undefined
                    }
                  />
                  <path
                    d="M14 5H27C28.6569 5 30 6.34315 30 8V25"
                    stroke="#38BDF8"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    className={isEntranceActive ? 'animate-ambient-mark-drift' : ''}
                    style={
                      isEntranceActive
                        ? ({ '--dx': '4px', '--dy': '-3px' } as DriftStyle)
                        : undefined
                    }
                  />
                </svg>
              </div>

              {/* Wordmark proportioned for the footer footprint */}
              <div className="flex flex-col leading-none min-w-0">
                <span className="text-[clamp(40px,10.5vw,148px)] leading-[0.88] font-bold tracking-[-0.035em] text-white whitespace-nowrap">
                  CodexBase
                </span>
                <span
                  className={`mt-2 sm:mt-4 text-[clamp(11px,2.3vw,32px)] font-mono tracking-[0.26em] text-zinc-400 whitespace-nowrap ${
                    isEntranceActive ? 'animate-ambient-mark-drift' : ''
                  }`}
                  style={
                    isEntranceActive
                      ? ({ '--dx': '0px', '--dy': '8px' } as DriftStyle)
                      : undefined
                  }
                >
                  Built by Kollabrix
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Subtle baseline copyright matching footer rhythm */}
        <div className="relative z-20 w-full px-5 sm:px-8 lg:px-10 xl:px-12 pb-6 sm:pb-8 flex items-center justify-between text-xs text-zinc-400 shrink-0">
          <span>© 2026 CodexBase · Built by Kollabrix</span>
        </div>
      </div>

      {/* Front Curtain Layer (z-20): Footer content slides smoothly TOP -> BOTTOM inside this footer box */}
      <div
        data-door-curtain={isLogoOpen ? 'down' : 'up'}
        className={`relative z-20 bg-[#040406] pt-12 pb-8 sm:pt-14 sm:pb-10 px-5 sm:px-8 lg:px-10 xl:px-12 will-change-transform transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isLogoOpen ? 'pointer-events-none' : 'pointer-events-auto'
        }`}
        style={{
          transform: isLogoOpen
            ? 'translate3d(0, 100%, 0)'
            : footerNudgePx > 0
            ? `translate3d(0, -${footerNudgePx}px, 0)`
            : 'translate3d(0, 0%, 0)',
        }}
      >
        {/* Whisper-soft blended top curtain lip visible as the curtain descends top-to-bottom */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-opacity duration-300 ${
            isLogoOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {doorFace}
      </div>
    </footer>
  );
}
