'use client';

import React, { useEffect, useRef, useState } from 'react';
import { BrandMark } from '@/components/BrandMark';

interface FooterDoorRevealProps {
  upperCurtainRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Sticky end-of-page reveal chamber layered behind the upper footer columns.
 * As the user scrolls past TRACKS, CATEGORIES, PRACTICE, and ECOSYSTEM, the
 * automatic horizontal one-way grocery-style sliding door glides open from
 * left to right to reveal the monumental CodexBase / Built by Kollabrix logo.
 * Scrolling back up smoothly slides the door shut again as the footer copy returns.
 */
export function FooterDoorReveal({ upperCurtainRef }: FooterDoorRevealProps) {
  const chamberRef = useRef<HTMLDivElement>(null);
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
      const upperEl = upperCurtainRef.current;
      const chamberEl = chamberRef.current;
      if (!upperEl || !chamberEl) return;

      const upperRect = upperEl.getBoundingClientRect();
      const chamberHeight = chamberEl.offsetHeight || 340;
      const viewportHeight = window.innerHeight;

      // Positive once the bottom edge of the upper footer rises above the viewport bottom
      const uncoveredPx = Math.max(0, viewportHeight - upperRect.bottom);
      // Complete full opening slightly before 100% uncover so the logo settles cleanly
      const progress = Math.min(1, Math.max(0, uncoveredPx / (chamberHeight * 0.82)));

      if (prefersReducedMotion) {
        setDoorProgress(progress > 0.05 ? 1 : 0);
      } else {
        setDoorProgress(progress);
      }
    };

    const scheduleMeasure = () => {
      // Any scroll cancels a temporary click replay so scroll direction stays authoritative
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
  }, [upperCurtainRef]);

  const effectiveProgress = manualOverride !== null ? manualOverride : doorProgress;
  const sensorActive = effectiveProgress > 0.06;
  const logoOpacity = 0.18 + effectiveProgress * 0.82;
  const logoScale = 0.94 + effectiveProgress * 0.06;

  // Clicking/tapping the open chamber lets visitors replay the horizontal close -> open cycle in place
  const handleReplayCycle = () => {
    if (replayTimeoutRef.current !== null) {
      window.clearTimeout(replayTimeoutRef.current);
      replayTimeoutRef.current = null;
    }

    if (effectiveProgress > 0.4) {
      setManualOverride(0);
      replayTimeoutRef.current = window.setTimeout(() => {
        setManualOverride(1);
        replayTimeoutRef.current = window.setTimeout(() => {
          setManualOverride(null);
          replayTimeoutRef.current = null;
        }, 950);
      }, 850);
    } else {
      setManualOverride(1);
      replayTimeoutRef.current = window.setTimeout(() => {
        setManualOverride(null);
        replayTimeoutRef.current = null;
      }, 950);
    }
  };

  return (
    <div
      ref={chamberRef}
      onClick={handleReplayCycle}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleReplayCycle();
        }
      }}
      aria-label="CodexBase Built by Kollabrix showcase doorway — scroll or activate to slide the horizontal door"
      className="sticky bottom-0 z-10 h-[270px] sm:h-[340px] md:h-[380px] w-full overflow-x-clip bg-[#030406] select-none cursor-pointer group focus:outline-none"
    >
      {/* Interior backdrop: subtle depth grid & ambient cyan aura behind the logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 65% 70% at 50% 52%, rgba(56,189,248,0.16) 0%, rgba(14,165,233,0.05) 45%, rgba(3,4,6,0) 78%), linear-gradient(to right, rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.025) 1px, transparent 1px)',
          backgroundSize: '100% 100%, 56px 56px, 56px 56px',
          opacity: 0.35 + effectiveProgress * 0.65,
          transition: 'opacity 320ms ease-out',
        }}
      />

      {/* Overhead Grocery-Style Sliding Door Track & Motion Sensor Header */}
      <div className="relative z-30 h-8 sm:h-10 w-full border-b border-white/15 bg-gradient-to-b from-[#161922] via-[#0e1118] to-[#080a0f] flex items-center justify-between px-4 sm:px-8">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" />
          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
            Track Rail
          </span>
        </div>

        {/* Center Automatic Door Sensor Module */}
        <div className="flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-black/70 border border-white/10 shadow-inner">
          <span
            className={`h-2 w-2 rounded-full transition-all duration-300 ${
              sensorActive
                ? 'bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.95)]'
                : 'bg-zinc-600'
            }`}
          />
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400">
            {sensorActive ? 'Open' : 'Closed'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
            {Math.round(effectiveProgress * 100)}%
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" />
        </div>

        {/* Soft downward sensor beam inside doorway */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-full w-48 sm:w-80 h-16 transition-opacity duration-300"
          style={{
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(56,189,248,0.22) 0%, rgba(56,189,248,0) 75%)',
            opacity: sensorActive ? 0.9 : 0.12,
          }}
        />
      </div>

      {/* Doorway Interior Stage + Monumental Logo (matching uploaded CodexBase / Built by Kollabrix mark) */}
      <div className="relative h-[calc(100%-2rem)] sm:h-[calc(100%-2.5rem)] w-full flex items-center justify-center overflow-hidden">
        {/* Side Door Frame Jambs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-2 sm:w-3.5 bg-gradient-to-r from-[#171a24] to-transparent border-r border-white/10 z-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-2 sm:w-3.5 bg-gradient-to-l from-[#171a24] to-transparent border-l border-white/10 z-20"
        />

        {/* Monumental Logo */}
        <div
          className="relative z-10 flex items-center justify-center gap-5 sm:gap-9 md:gap-11 px-6"
          style={{
            opacity: logoOpacity,
            transform: `scale(${logoScale})`,
            transition: 'opacity 260ms ease-out, transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <BrandMark className="w-16 h-16 sm:w-28 sm:h-28 md:w-32 md:h-32 shrink-0 drop-shadow-[0_0_28px_rgba(56,189,248,0.28)]" />

          <div className="flex flex-col leading-none">
            <span className="text-4xl sm:text-6xl md:text-[5.25rem] font-bold tracking-tight text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.9)]">
              CodexBase
            </span>
            <span className="mt-2 sm:mt-3.5 text-sm sm:text-xl md:text-2xl font-mono tracking-[0.22em] text-zinc-400">
              Built by Kollabrix
            </span>
          </div>
        </div>

        {/* BIG HORIZONTAL ONE-WAY SLIDING GROCERY-STYLE DOOR PANEL */}
        <div
          aria-hidden="true"
          data-door-panel="true"
          className="pointer-events-none absolute inset-0 z-20 will-change-transform flex items-center"
          style={{
            transform: `translate3d(${effectiveProgress * 100}%, 0, 0)`,
            transition: 'transform 340ms cubic-bezier(0.22, 1, 0.36, 1)',
            background:
              'linear-gradient(135deg, rgba(13,17,25,0.97) 0%, rgba(7,9,14,0.98) 52%, rgba(12,16,24,0.97) 100%)',
            backdropFilter: 'blur(10px)',
          }}
        >
          {/* Left Leading Aluminum Stile & Sky-Blue Edge Laser Seal */}
          <div className="h-full w-3.5 sm:w-5 bg-gradient-to-r from-[#262b38] via-[#181c26] to-[#0d1017] border-r border-white/15 relative shrink-0 flex items-center justify-center">
            <span className="absolute inset-y-4 left-0 w-[2px] bg-gradient-to-b from-sky-400/20 via-sky-400/90 to-sky-400/20 shadow-[0_0_12px_rgba(56,189,248,0.65)]" />
          </div>

          {/* Vertical Metallic Push/Pull Storefront Door Handle Bar */}
          <div className="ml-4 sm:ml-7 h-24 sm:h-32 w-1.5 sm:w-2 rounded-full bg-gradient-to-b from-zinc-300 via-zinc-500 to-zinc-700 shadow-[0_0_18px_rgba(0,0,0,0.9)] ring-1 ring-white/25 shrink-0" />

          {/* Storefront Horizontal Mid-Rail Glass Mullion & Architectural Stripes */}
          <div className="flex-1 h-full relative overflow-hidden flex flex-col justify-center">
            {/* Diagonal smoked-glass light sheen */}
            <div
              className="absolute inset-y-0 left-1/4 w-48 -skew-x-12 opacity-60"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.045) 50%, transparent 100%)',
              }}
            />
            <div
              className="absolute inset-y-0 right-1/4 w-32 -skew-x-12 opacity-40"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(56,189,248,0.05) 50%, transparent 100%)',
              }}
            />

            {/* Classic glass door safety horizontal bar */}
            <div className="w-full border-y border-white/[0.09] bg-white/[0.025] py-2 sm:py-2.5 px-6 sm:px-10 flex items-center justify-between">
              <span className="font-mono text-[10px] sm:text-xs tracking-[0.28em] uppercase text-zinc-500">
                CodexBase · Entrance
              </span>
              <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-sky-400/70 hidden sm:inline">
                Scroll to Open →
              </span>
            </div>
          </div>

          {/* Right Trailing Door Frame Edge */}
          <div className="h-full w-3 sm:w-4 bg-gradient-to-l from-[#1b1f2a] to-transparent border-l border-white/10 shrink-0" />
        </div>

        {/* Floor Threshold Metal Sill */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-[#131720] via-[#272e3f] to-[#131720] border-t border-white/15 z-30"
        />
      </div>
    </div>
  );
}
