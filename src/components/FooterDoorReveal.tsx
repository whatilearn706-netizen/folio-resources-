'use client';

import React, { useEffect, useRef, useState } from 'react';
import { BrandMark } from '@/components/BrandMark';

interface FooterDoorRevealProps {
  /** The foreground footer page ("CodexBase + description + TRACKS / CATEGORIES / PRACTICE / ECOSYSTEM") mounted on the vertical sliding door. */
  doorFace: React.ReactNode;
}

/**
 * Full-viewport (100dvh) vertical one-way door footer reveal.
 * Blends seamlessly into the #050608 canvas with minimal boundary styling:
 *  - At scroll entry (progress = 0), the footer page fills top-to-bottom.
 *  - Scrolling down slides the entire footer panel downward from top to bottom
 *    (translateY 0% -> 100%), uncovering the edge-to-edge monumental
 *    CodexBase / Built by Kollabrix logo spanning across the laptop viewport.
 *  - Scrolling back up slides the door smoothly back up so the footer copy
 *    and links return cleanly into view.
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

      // Complete full top-to-bottom opening around 84% of sticky scroll travel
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
  const logoOpacity = 0.15 + effectiveProgress * 0.85;
  const logoScale = 0.95 + effectiveProgress * 0.05;

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Tapping/clicking when open cycles the vertical door closed -> open again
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
      className="relative z-10 h-[185dvh] border-t border-white/[0.06] bg-[#050608]"
    >
      {/* Full-viewport sticky reveal stage: blends seamlessly with #050608 */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#050608]">
        {/* ================= BACK STAGE (z-10): EDGE-TO-EDGE MONUMENTAL LOGO ================= */}
        <div
          onClick={handleReplayCycle}
          className="relative z-10 h-full w-full flex flex-col justify-between bg-[#050608] select-none cursor-pointer"
        >
          {/* Ultra-soft blended ambient glow behind logo (zero hard box borders or grids) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 85% 58% at 50% 50%, rgba(56,189,248,0.08) 0%, rgba(14,165,233,0.025) 48%, rgba(5,6,8,0) 78%)',
              opacity: effectiveProgress,
              transition: 'opacity 300ms ease-out',
            }}
          />

          {/* Top balance spacer */}
          <div className="h-10 shrink-0" aria-hidden="true" />

          {/* Monumental Full-Width Logo spanning from left boundary to right boundary */}
          <div className="relative z-10 flex-1 w-full flex items-center justify-center px-4 sm:px-8 lg:px-10">
            <div
              className="w-full flex items-center justify-center gap-[3.5vw]"
              style={{
                opacity: logoOpacity,
                transform: `scale(${logoScale})`,
                transition: 'opacity 260ms ease-out, transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <BrandMark className="w-[16vw] h-[16vw] min-w-[56px] min-h-[56px] shrink-0" />

              <div className="flex flex-col leading-none min-w-0">
                <span className="text-[14.6vw] leading-[0.88] font-bold tracking-[-0.035em] text-white whitespace-nowrap">
                  CodexBase
                </span>
                <span className="mt-[1.4vw] text-[3.4vw] sm:text-[3.25vw] font-mono tracking-[0.26em] text-zinc-400 whitespace-nowrap">
                  Built by Kollabrix
                </span>
              </div>
            </div>
          </div>

          {/* Minimal blended bottom utility line */}
          <div className="relative z-20 px-5 sm:px-8 py-5 flex items-center justify-between text-xs text-zinc-500 shrink-0">
            <span>© 2026 CodexBase · Built by Kollabrix</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleBackToTop();
              }}
              className="text-zinc-400 hover:text-white font-mono py-1 transition-colors"
            >
              Back to top ↑
            </button>
          </div>
        </div>

        {/* ============ FOREGROUND VERTICAL ONE-WAY SLIDING DOOR (z-20) ============ */}
        {/* Slides downward from top to bottom (translateY 0% -> 100%) and glides back up on upward scroll */}
        <div
          data-door-panel="true"
          className={`absolute inset-0 z-20 flex flex-col bg-[#050608] will-change-transform ${
            isFullyOpen ? 'pointer-events-none' : 'pointer-events-auto'
          }`}
          style={{
            transform: `translate3d(0, ${effectiveProgress * 100}%, 0)`,
            transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Minimal blended top curtain lip (subtle gradient & hairline so it blends naturally with #050608) */}
          <div
            aria-hidden="true"
            className={`pointer-events-none w-full shrink-0 transition-opacity duration-300 ${
              isOpening ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/[0.12] to-transparent" />
            <div
              className="h-8 w-full -mt-8"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(5,6,8,0) 0%, rgba(5,6,8,0.88) 70%, rgba(5,6,8,1) 100%)',
              }}
            />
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
