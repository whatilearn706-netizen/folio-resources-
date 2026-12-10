'use client';

import React, { useEffect, useRef, useState } from 'react';
import { BrandMark } from '@/components/BrandMark';

interface FooterDoorRevealProps {
  /** The foreground footer page ("CodexBase + description + TRACKS / CATEGORIES / PRACTICE / ECOSYSTEM") mounted on the horizontal sliding door itself. */
  doorFace: React.ReactNode;
}

/**
 * Full-viewport (100dvh) horizontal one-way grocery-door footer reveal.
 * Spanning from the top hairline of the footer all the way to the bottom of
 * the viewport:
 *  - At scroll entry (progress = 0), the door is closed and shows the footer page
 *    (brand description + TRACKS / CATEGORIES / PRACTICE / ECOSYSTEM).
 *  - Scrolling further down glides that entire footer door horizontally to the
 *    right along an overhead aluminum rail, uncovering the monumental
 *    CodexBase / Built by Kollabrix logo behind it.
 *  - Scrolling back up slides the door smoothly shut so the footer description
 *    and columns return cleanly in full view.
 */
export function FooterDoorReveal({ doorFace }: FooterDoorRevealProps) {
  const runwayRef = useRef<HTMLElement>(null);
  const replayTimeoutRef = useRef<number | null>(null);
  const [doorProgress, setDoorProgress] = useState(0);
  const [manualOverride, setManualOverride] = useState<number | null>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;

    const measure = () => {
      rafId = 0;
      const runwayEl = runwayRef.current;
      if (!runwayEl) return;

      const rect = runwayEl.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;
      const scrollable = Math.max(1, runwayEl.offsetHeight - viewportH);

      // Reach 100% open at ~84% of sticky travel so the opened logo sits cleanly at the bottom
      const raw = Math.min(1, Math.max(0, -rect.top / (scrollable * 0.84)));

      if (prefersReducedMotion) {
        setDoorProgress(raw > 0.15 ? 1 : 0);
      } else {
        setDoorProgress(raw);
      }
    };

    const scheduleMeasure = () => {
      setManualOverride(null);
      if (replayTimeoutRef.current !== null) {
        window.clearTimeout(replayTimeoutRef.current);
        replayTimeoutRef.current = null;
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(measure);
      }
    };

    measure();
    window.addEventListener('scroll', scheduleMeasure, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleMeasure);
      window.removeEventListener('resize', scheduleMeasure);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (replayTimeoutRef.current !== null) {
        window.clearTimeout(replayTimeoutRef.current);
      }
    };
  }, []);

  const effectiveProgress = manualOverride !== null ? manualOverride : doorProgress;
  const isOpening = effectiveProgress > 0.01;
  const isFullyOpen = effectiveProgress >= 0.96;
  const logoOpacity = 0.2 + effectiveProgress * 0.8;
  const logoScale = 0.92 + effectiveProgress * 0.08;

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Optional tap/click on the opened interior wall replays the horizontal close -> open door cycle
  const handleReplayCycle = () => {
    if (replayTimeoutRef.current !== null) {
      window.clearTimeout(replayTimeoutRef.current);
      replayTimeoutRef.current = null;
    }

    if (effectiveProgress > 0.5) {
      setManualOverride(0);
      replayTimeoutRef.current = window.setTimeout(() => {
        setManualOverride(1);
        replayTimeoutRef.current = window.setTimeout(() => {
          setManualOverride(null);
          replayTimeoutRef.current = null;
        }, 950);
      }, 850);
    }
  };

  return (
    <footer
      ref={runwayRef}
      className="relative z-10 h-[185dvh] border-t border-white/[0.08] bg-[#050608]"
    >
      {/* Full-viewport sticky chamber: from top hairline of footer down to end of viewport */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#030406]">
        {/* ================= BACK STAGE (z-10): MONUMENTAL CODEXBASE LOGO ================= */}
        <div
          onClick={handleReplayCycle}
          className="relative z-10 h-full w-full flex flex-col justify-between select-none cursor-pointer"
        >
          {/* Interior backdrop: radial sky-blue glow + subtle architectural grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 68% 62% at 50% 50%, rgba(56,189,248,0.18) 0%, rgba(14,165,233,0.05) 45%, rgba(3,4,6,0) 78%), linear-gradient(to right, rgba(255,255,255,0.024) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.024) 1px, transparent 1px)',
              backgroundSize: '100% 100%, 64px 64px, 64px 64px',
              opacity: 0.35 + effectiveProgress * 0.65,
              transition: 'opacity 280ms ease-out',
            }}
          />

          {/* Overhead Aluminum Grocery-Door Track Rail & Sensor Header */}
          <div className="relative z-20 h-9 sm:h-11 w-full border-b border-white/15 bg-gradient-to-b from-[#171b24] via-[#0e1118] to-[#080a0f] flex items-center justify-between px-4 sm:px-8 shrink-0">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" />
              <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
                Overhead Rail
              </span>
            </div>

            <div className="flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-black/70 border border-white/10">
              <span
                className={`h-2 w-2 rounded-full transition-all duration-300 ${
                  isOpening
                    ? 'bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.95)]'
                    : 'bg-zinc-600'
                }`}
              />
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-300">
                {isOpening ? 'Open' : 'Closed'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                {Math.round(effectiveProgress * 100)}%
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" />
            </div>

            {/* Downward sky-blue sensor cone */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-full w-64 sm:w-96 h-24 transition-opacity duration-300"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 0%, rgba(56,189,248,0.22) 0%, rgba(56,189,248,0) 75%)',
                opacity: isOpening ? 0.9 : 0.1,
              }}
            />
          </div>

          {/* Center Monumental Logo & Name Stage */}
          <div className="relative z-10 flex-1 flex items-center justify-center px-6">
            <div
              className="flex items-center justify-center gap-5 sm:gap-9 md:gap-12"
              style={{
                opacity: logoOpacity,
                transform: `scale(${logoScale})`,
                transition: 'opacity 240ms ease-out, transform 300ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <BrandMark className="w-16 h-16 sm:w-28 sm:h-28 md:w-36 md:h-36 shrink-0 drop-shadow-[0_0_32px_rgba(56,189,248,0.3)]" />

              <div className="flex flex-col leading-none">
                <span className="text-4xl sm:text-6xl md:text-[5.75rem] font-bold tracking-tight text-white drop-shadow-[0_8px_36px_rgba(0,0,0,0.95)]">
                  CodexBase
                </span>
                <span className="mt-2 sm:mt-3.5 text-sm sm:text-xl md:text-2xl font-mono tracking-[0.22em] text-zinc-400">
                  Built by Kollabrix
                </span>
              </div>
            </div>
          </div>

          {/* Floor Threshold Sill inside opened doorway */}
          <div className="relative z-20 border-t border-white/15 bg-gradient-to-t from-[#090c12] to-[#050608]/90 px-5 sm:px-8 py-4 flex items-center justify-between text-xs text-zinc-400 shrink-0">
            <span>© 2026 CodexBase · Built by Kollabrix</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleBackToTop();
              }}
              className="text-zinc-300 hover:text-white font-mono py-1 transition-colors"
            >
              Back to top ↑
            </button>
          </div>

          {/* Side doorway frame jambs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-2 sm:w-3 bg-gradient-to-r from-[#171a24] to-transparent border-r border-white/10 z-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-2 sm:w-3 bg-gradient-to-l from-[#171a24] to-transparent border-l border-white/10 z-20"
          />
        </div>

        {/* ============ FOREGROUND HORIZONTAL ONE-WAY SLIDING DOOR (z-20) ============ */}
        {/* Carries the complete "This is a page" footer (description + columns) across the full viewport height */}
        <div
          data-door-panel="true"
          className={`absolute inset-0 z-20 flex bg-[#050608] will-change-transform shadow-[-24px_0_70px_rgba(0,0,0,0.95)] ${
            isFullyOpen ? 'pointer-events-none' : 'pointer-events-auto'
          }`}
          style={{
            transform: `translate3d(${effectiveProgress * 100}%, 0, 0)`,
            transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Left Leading Sliding-Door Metallic Stile + Sky-Blue Sensor Gasket */}
          <div
            aria-hidden="true"
            className={`relative h-full shrink-0 transition-all duration-300 flex items-center ${
              isOpening ? 'w-3 sm:w-5' : 'w-0 overflow-hidden'
            } bg-gradient-to-r from-[#282e3c] via-[#171b25] to-[#0a0c12] border-r border-white/15`}
          >
            <span className="absolute inset-y-6 left-0 w-[2px] bg-gradient-to-b from-sky-400/20 via-sky-400 to-sky-400/20 shadow-[0_0_14px_rgba(56,189,248,0.85)]" />
          </div>

          {/* Vertical Storefront Push/Pull Bar visible along leading edge while sliding */}
          <div
            aria-hidden="true"
            className={`hidden sm:flex items-center shrink-0 transition-opacity duration-300 ${
              isOpening ? 'opacity-100 pl-3' : 'opacity-0 w-0 overflow-hidden'
            }`}
          >
            <div className="h-36 w-1.5 rounded-full bg-gradient-to-b from-zinc-300 via-zinc-500 to-zinc-700 ring-1 ring-white/25 shadow-[0_0_20px_rgba(0,0,0,0.9)]" />
          </div>

          {/* The Footer Page Content ("This is a page") */}
          <div className="flex-1 h-full flex flex-col justify-between py-7 sm:py-14 px-5 sm:px-8 overflow-y-auto no-scrollbar">
            {doorFace}
          </div>
        </div>
      </div>
    </footer>
  );
}
