'use client';

import React, { useEffect, useRef, useState } from 'react';
import { BrandMark } from '@/components/BrandMark';

interface FooterDoorRevealProps {
  /** Footer columns + description rendered on the foreground layer over the sticky brand reveal. */
  doorFace: React.ReactNode;
}

/**
 * Coddy-style sticky behind-the-footer brand reveal:
 *  - The foreground footer (description, TRACKS, CATEGORIES, PRACTICE, ECOSYSTEM,
 *    and copyright bar) scrolls normally on z-20 with solid #050608 fill.
 *  - Pinned behind it at the bottom (sticky bottom-0 z-0) waits the full-width
 *    CodexBase / Built by Kollabrix logo.
 *  - As you scroll down past the footer bar, the bottom curtain smoothly lifts
 *    top-to-bottom to uncover the edge-to-edge logo, which lands with a gentle
 *    elastic spring jump and settles cleanly beneath the footer hairline.
 *  - Scrolling back up glides the footer seamlessly back down over the logo.
 */
export function FooterDoorReveal({ doorFace }: FooterDoorRevealProps) {
  const upperCurtainRef = useRef<HTMLDivElement>(null);
  const chamberRef = useRef<HTMLDivElement>(null);
  const armedRef = useRef(true);

  const [revealProgress, setRevealProgress] = useState(0);
  const [jumpKey, setJumpKey] = useState(0);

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
      const chamberHeight = chamberEl.offsetHeight || 360;
      const viewportHeight = window.innerHeight || 800;

      // Positive once the bottom edge of the upper footer rises above the viewport bottom
      const uncoveredPx = Math.max(0, viewportHeight - upperRect.bottom);
      const progress = Math.min(1, Math.max(0, uncoveredPx / (chamberHeight * 0.92)));

      setRevealProgress(progress);

      if (!prefersReducedMotion) {
        if (progress < 0.18) {
          armedRef.current = true;
        } else if (progress >= 0.58 && armedRef.current) {
          armedRef.current = false;
          setJumpKey((prev) => prev + 1);
        }
      }
    };

    const scheduleMeasure = () => {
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
    };
  }, []);

  const riseOffsetPx = Math.round((1 - revealProgress) * 26);

  return (
    <footer className="relative z-10 bg-[#050608]">
      {/* Foreground footer curtain (z-20): scrolls smoothly up/down over the logo chamber */}
      <div
        ref={upperCurtainRef}
        className="relative z-20 border-t border-b border-white/[0.06] bg-[#050608] pt-12 pb-8 sm:pt-14 sm:pb-10 px-5 sm:px-8"
      >
        {doorFace}
      </div>

      {/* Behind-footer sticky edge-to-edge logo stage (z-0) */}
      <div
        ref={chamberRef}
        data-door-panel="true"
        onClick={() => setJumpKey((prev) => prev + 1)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setJumpKey((prev) => prev + 1);
          }
        }}
        aria-label="CodexBase Built by Kollabrix — scroll to reveal or activate for spring jump"
        className="sticky bottom-0 z-0 h-[210px] sm:h-[310px] md:h-[380px] w-full bg-[#050608] overflow-hidden flex items-center justify-center px-4 sm:px-8 lg:px-10 select-none cursor-pointer focus:outline-none"
      >
        {/* Ultra-subtle blended ambient glow behind logo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 85% 65% at 50% 55%, rgba(56,189,248,0.08) 0%, rgba(14,165,233,0.025) 48%, rgba(5,6,8,0) 78%)',
            opacity: revealProgress,
            transition: 'opacity 260ms ease-out',
          }}
        />

        {/* Smooth scroll rise + elastic spring jump wrapper */}
        <div
          className="relative z-10 w-full transition-transform duration-300 ease-out"
          style={{
            opacity: 0.25 + revealProgress * 0.75,
            transform: `translate3d(0, ${riseOffsetPx}px, 0)`,
          }}
        >
          <div
            key={jumpKey}
            className={`w-full flex items-center justify-center gap-[3.5vw] ${
              jumpKey > 0 ? 'animate-footer-logo-jump' : ''
            }`}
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
      </div>
    </footer>
  );
}
