'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';

interface FooterDoorRevealProps {
  /** Footer columns + description rendered at the true bottom of the page scrollbar. */
  doorFace: React.ReactNode;
}

const WORD_LETTERS: Array<{
  char: string;
  sx: string;
  sy: string;
  sr: string;
}> = [
  { char: 'C', sx: '-2.2vw', sy: '-1.8vw', sr: '-6deg' },
  { char: 'o', sx: '-1.5vw', sy: '1.4vw', sr: '5deg' },
  { char: 'd', sx: '-0.9vw', sy: '-2.1vw', sr: '-4deg' },
  { char: 'e', sx: '-0.4vw', sy: '1.2vw', sr: '6deg' },
  { char: 'x', sx: '0vw', sy: '-1.6vw', sr: '-5deg' },
  { char: 'B', sx: '0.5vw', sy: '1.5vw', sr: '5deg' },
  { char: 'a', sx: '1.0vw', sy: '-1.9vw', sr: '-6deg' },
  { char: 's', sx: '1.6vw', sy: '1.3vw', sr: '4deg' },
  { char: 'e', sx: '2.2vw', sy: '-1.5vw', sr: '7deg' },
];

type SeparateStyle = React.CSSProperties & {
  '--sx': string;
  '--sy': string;
  '--sr': string;
  '--ss'?: string;
};

/**
 * True End-of-Scrollbar Footer Showcase:
 *  - The document scrollbar terminates naturally right at the bottom of the
 *    normal footer (description + TRACKS / CATEGORIES / PRACTICE / ECOSYSTEM).
 *  - Scrolling further down once the scrollbar has already hit the bottom
 *    triggers a full-viewport #050608 curtain reveal without extending page scroll.
 *  - Inside the reveal, the CodexBase / Built by Kollabrix logo drops under
 *    gravity, squashes on impact with a subtle cyan shockwave, separates cleanly
 *    into its white card, sky-blue accent, and letters, then magnetically snaps
 *    back into one unified edge-to-edge mark.
 *  - Scrolling up returns cleanly to the footer links right at the end of the page.
 */
export function FooterDoorReveal({ doorFace }: FooterDoorRevealProps) {
  const [isLogoOpen, setIsLogoOpen] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const [footerNudgePx, setFooterNudgePx] = useState(0);

  const isOpenRef = useRef(false);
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
    setIsLogoOpen(true);
    setAnimKey((prev) => prev + 1);
  }, []);

  const closeShowcase = useCallback(() => {
    const now = Date.now();
    if (!isOpenRef.current || now - lastToggleAtRef.current < 420) return;
    lastToggleAtRef.current = now;
    pullAccumRef.current = 0;
    upAccumRef.current = 0;
    setIsLogoOpen(false);
  }, []);

  // Expose custom event so AppShell bottom bar can trigger open cleanly without prop bloat
  useEffect(() => {
    const onOpenEvent = () => openShowcase();
    window.addEventListener('codexbase-open-end-logo', onOpenEvent);
    return () => window.removeEventListener('codexbase-open-end-logo', onOpenEvent);
  }, [openShowcase]);

  // Lock page scroll smoothly while the end-of-page showcase overlay is open
  useEffect(() => {
    if (!isLogoOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isLogoOpen]);

  // Listen for downward overscroll past the end of the scrollbar, and upward scroll to return
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      const now = Date.now();

      if (isOpenRef.current) {
        e.preventDefault();
        // Swallow leftover downward inertia right after opening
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
        const previewPull = Math.min(12, Math.round(pullAccumRef.current * 0.3));
        setFooterNudgePx(previewPull);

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
      const deltaSwipeUp = touchStartYRef.current - currentY; // positive = finger moving up (scroll down)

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
        setFooterNudgePx(Math.min(12, Math.round(deltaSwipeUp * 0.25)));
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

      {/* Full-Viewport End Showcase Overlay triggered ONLY after the scrollbar reaches the bottom */}
      <div
        data-end-showcase={isLogoOpen ? 'open' : 'closed'}
        aria-hidden={!isLogoOpen}
        className={`fixed inset-0 z-50 bg-[#050608] flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isLogoOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-8 pointer-events-none'
        }`}
      >
        {/* Soft obsidian atmospheric backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 85% 58% at 50% 50%, rgba(56,189,248,0.09) 0%, rgba(14,165,233,0.025) 48%, rgba(5,6,8,0) 78%)',
          }}
        />

        {/* Top subtle return cue */}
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

        {/* Center Stage: Drop -> Squash -> Separate -> Magnetic Attach Logo */}
        <div
          onClick={() => setAnimKey((prev) => prev + 1)}
          role="button"
          tabIndex={isLogoOpen ? 0 : -1}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setAnimKey((prev) => prev + 1);
            }
          }}
          aria-label="Replay CodexBase Built by Kollabrix logo animation"
          className="relative z-10 flex-1 w-full flex items-center justify-center px-4 sm:px-8 lg:px-10 select-none cursor-pointer overflow-hidden focus:outline-none"
        >
          {animKey > 0 && (
            <div key={animKey} className="relative w-full flex items-center justify-center">
              {/* Impact Shockwave Ripple synced with the 29% Squash Beat */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-[78vw] h-[22vw] max-h-[260px] rounded-full border border-sky-400/35 animate-logo-impact-wave"
              />

              {/* Primary Gravity Drop & Squash Container */}
              <div className="w-full flex items-center justify-center gap-[3.5vw] animate-logo-drop-squash">
                {/* BrandMark group: separates slightly left, and its 2 layers split apart + re-attach */}
                <div
                  className="shrink-0 animate-logo-part-separate"
                  style={
                    {
                      '--sx': '-2.6vw',
                      '--sy': '-1.1vw',
                      '--sr': '-5deg',
                      '--ss': '1.04',
                    } as SeparateStyle
                  }
                >
                  <div className="animate-logo-attach-flash">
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
                        className="animate-logo-part-separate"
                        style={
                          {
                            transformOrigin: '15px 19px',
                            '--sx': '-3.2px',
                            '--sy': '2.4px',
                            '--sr': '-10deg',
                            '--ss': '0.96',
                          } as SeparateStyle
                        }
                      />
                      <path
                        d="M14 5H27C28.6569 5 30 6.34315 30 8V25"
                        stroke="#38BDF8"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        className="animate-logo-part-separate"
                        style={
                          {
                            transformOrigin: '22px 15px',
                            '--sx': '3.8px',
                            '--sy': '-3.4px',
                            '--sr': '12deg',
                            '--ss': '1.06',
                          } as SeparateStyle
                        }
                      />
                    </svg>
                  </div>
                </div>

                {/* Edge-to-Edge Wordmark + Subline */}
                <div className="flex flex-col leading-none min-w-0">
                  <div
                    aria-label="CodexBase"
                    className="flex items-baseline text-[14.6vw] leading-[0.88] font-bold tracking-[-0.035em] text-white whitespace-nowrap"
                  >
                    {WORD_LETTERS.map((item, idx) => (
                      <span
                        key={`${idx}-${item.char}`}
                        className="inline-block animate-logo-part-separate will-change-transform"
                        style={
                          {
                            '--sx': item.sx,
                            '--sy': item.sy,
                            '--sr': item.sr,
                            '--ss': '1.02',
                          } as SeparateStyle
                        }
                      >
                        {item.char}
                      </span>
                    ))}
                  </div>

                  <span
                    className="mt-[1.4vw] text-[3.4vw] sm:text-[3.25vw] font-mono tracking-[0.26em] text-zinc-400 whitespace-nowrap inline-block animate-logo-part-separate will-change-transform"
                    style={
                      {
                        '--sx': '0vw',
                        '--sy': '2.8vw',
                        '--sr': '0deg',
                        '--ss': '0.98',
                      } as SeparateStyle
                    }
                  >
                    Built by Kollabrix
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom minimal navigation */}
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
