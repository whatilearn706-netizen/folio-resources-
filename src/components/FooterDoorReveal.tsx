'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';

interface FooterDoorRevealProps {
  /** Footer columns + description rendered at the true bottom of the page scrollbar. */
  doorFace: React.ReactNode;
}

type DriftStyle = React.CSSProperties & {
  '--dx': string;
  '--dy': string;
};

/**
 * True End-of-Scrollbar Footer Showcase:
 *  - Scrollbar terminates naturally right at the normal footer.
 *  - Scrolling down past the bottom opens the calm full-viewport #050608
 *    CodexBase / Built by Kollabrix stage.
 *  - The simple, fluid entrance (soft float down + gentle cushion + SVG mark
 *    alignment) plays ONCE per page load; subsequent opens show the settled
 *    ambient state until the page is refreshed.
 *  - Gentle endless ambient lighting breathes softly behind the logo.
 */
export function FooterDoorReveal({ doorFace }: FooterDoorRevealProps) {
  const [isLogoOpen, setIsLogoOpen] = useState(false);
  const [hasOpenedOnce, setHasOpenedOnce] = useState(false);
  const [isEntranceActive, setIsEntranceActive] = useState(false);
  const [footerNudgePx, setFooterNudgePx] = useState(0);

  const isOpenRef = useRef(false);
  const hasPlayedIntroRef = useRef(false);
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
    if (isOpenRef.current || now - lastToggleAtRef.current < 420) return;
    lastToggleAtRef.current = now;
    pullAccumRef.current = 0;
    upAccumRef.current = 0;
    setFooterNudgePx(0);
    setHasOpenedOnce(true);
    setIsLogoOpen(true);

    // Play the entrance animation strictly ONCE per page load (refresh to replay)
    if (!hasPlayedIntroRef.current) {
      hasPlayedIntroRef.current = true;
      setIsEntranceActive(true);
      if (entranceTimerRef.current !== null) {
        window.clearTimeout(entranceTimerRef.current);
      }
      entranceTimerRef.current = window.setTimeout(() => {
        setIsEntranceActive(false);
        entranceTimerRef.current = null;
      }, 1250);
    }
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

  // Listen to custom button trigger from AppShell bottom bar
  useEffect(() => {
    const onOpenEvent = () => openShowcase();
    window.addEventListener('codexbase-open-end-logo', onOpenEvent);
    return () => window.removeEventListener('codexbase-open-end-logo', onOpenEvent);
  }, [openShowcase]);

  // Lock background page scroll while showcase is open
  useEffect(() => {
    if (!isLogoOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isLogoOpen]);

  // Overscroll past bottom opens showcase; scrolling up closes cleanly back to footer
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

      if (isAtPageBottom() && e.deltaY > 0) {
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
        if (footerNudgePx !== 0) setFooterNudgePx(0);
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

      if (isAtPageBottom() && deltaSwipeUp > 8) {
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
  }, [closeShowcase, footerNudgePx, isAtPageBottom, openShowcase]);

  const handleBackToTop = () => {
    closeShowcase();
    window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 60);
  };

  return (
    <>
      <footer
        className="relative z-10 border-t border-white/[0.06] bg-[#050608] pt-12 pb-8 sm:pt-14 sm:pb-10 px-5 sm:px-8 transition-transform duration-200 ease-out"
        style={{
          transform: footerNudgePx > 0 ? `translate3d(0, -${footerNudgePx}px, 0)` : undefined,
        }}
      >
        {doorFace}
      </footer>

      {/* Full-Viewport Calm Ambient Showcase Overlay */}
      <div
        data-end-showcase={isLogoOpen ? 'open' : 'closed'}
        data-entrance={isEntranceActive ? 'playing' : 'settled'}
        aria-hidden={!isLogoOpen}
        className={`fixed inset-0 z-50 bg-[#050608] flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isLogoOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-6 pointer-events-none'
        }`}
      >
        {/* Soft breathing ambient aurora glow behind the logo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="absolute inset-0 animate-ambient-breathe"
            style={{
              background:
                'radial-gradient(ellipse 72% 52% at 50% 49%, rgba(56,189,248,0.11) 0%, rgba(99,102,241,0.04) 42%, rgba(5,6,8,0) 76%)',
            }}
          />
        </div>

        {/* Minimal top cue */}
        <div className="relative z-20 px-5 sm:px-8 pt-6 flex items-center justify-between text-xs text-zinc-500 shrink-0">
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-zinc-500">
            CodexBase
          </span>
          <button
            type="button"
            onClick={closeShowcase}
            className="text-zinc-400 hover:text-white font-mono py-1 transition-colors"
          >
            Scroll up ↑
          </button>
        </div>

        {/* Center Brand Stage: Simple once-per-refresh float entrance + continuous ambient glow */}
        <div className="relative z-10 flex-1 w-full flex items-center justify-center px-4 sm:px-8 lg:px-10 select-none overflow-hidden">
          {hasOpenedOnce && (
            <div
              className={`w-full flex items-center justify-center gap-[3.5vw] ${
                isEntranceActive ? 'animate-ambient-entrance' : ''
              }`}
            >
              {/* BrandMark with gentle ambient cyan halo & smooth first-open alignment */}
              <div className="shrink-0 animate-ambient-halo">
                <svg
                  viewBox="0 0 36 36"
                  className="w-[16vw] h-[16vw] min-w-[56px] min-h-[56px] overflow-visible"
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

              {/* Clean unified edge-to-edge wordmark */}
              <div className="flex flex-col leading-none min-w-0">
                <span className="text-[14.6vw] leading-[0.88] font-bold tracking-[-0.035em] text-white whitespace-nowrap">
                  CodexBase
                </span>
                <span
                  className={`mt-[1.4vw] text-[3.4vw] sm:text-[3.25vw] font-mono tracking-[0.26em] text-zinc-400 whitespace-nowrap ${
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

        {/* Minimal bottom controls */}
        <div className="relative z-20 px-5 sm:px-8 pb-6 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs text-zinc-500 shrink-0">
          <span>© 2026 CodexBase · Built by Kollabrix</span>
          <div className="flex items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={closeShowcase}
              className="text-zinc-400 hover:text-white font-mono py-1 whitespace-nowrap transition-colors"
            >
              Back to footer
            </button>
            <button
              type="button"
              onClick={handleBackToTop}
              className="text-zinc-300 hover:text-white font-mono py-1 whitespace-nowrap transition-colors"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
