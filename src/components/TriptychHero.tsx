'use client';

import React, { useEffect, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { ArtworkGlowMode, ArtworkPanelId, TriptychArtwork } from '@/components/TriptychArtwork';

interface TriptychPanelConfig {
  id: ArtworkPanelId;
  title: string;
  accentRgb: string;
  orderClass: string;
}

const PANELS: TriptychPanelConfig[] = [
  {
    id: 'pro',
    title: 'Pro',
    accentRgb: '245, 158, 11',
    orderClass: 'order-2 md:order-1',
  },
  {
    id: 'beginner',
    title: 'Beginner',
    accentRgb: '56, 189, 248',
    orderClass: 'order-1 md:order-2',
  },
  {
    id: 'intermediate',
    title: 'Intermediate',
    accentRgb: '167, 139, 250',
    orderClass: 'order-3 md:order-3',
  },
];

function HeroCenterCopy({ compact = false }: { compact?: boolean }) {
  return (
    <div className="mx-auto max-w-4xl text-center">
      <h1
        className={`font-display-serif font-normal text-white tracking-tight drop-shadow-[0_6px_32px_rgba(0,0,0,0.95)] ${
          compact
            ? 'text-4xl leading-[1.04]'
            : 'text-5xl sm:text-6xl lg:text-[76px] leading-[0.98]'
        }`}
      >
        From Scratch to Skills
      </h1>

      <div className="flex items-center justify-center gap-3.5 my-4 sm:my-5">
        <span className="w-20 sm:w-28 h-px bg-white/45" />
        <BrandMark className="w-7 h-7 sm:w-8 sm:h-8 drop-shadow-[0_0_16px_rgba(255,255,255,0.45)]" />
        <span className="w-20 sm:w-28 h-px bg-white/45" />
      </div>

      <p className="text-xs sm:text-sm text-zinc-200/90 max-w-sm mx-auto leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
        Choose a path to start building real engineering skills.
      </p>
    </div>
  );
}

export function TriptychHero() {
  const [hoveredPanel, setHoveredPanel] = useState<ArtworkPanelId | null>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId: number | null = null;
    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        setScrollY(Math.min(500, window.scrollY));
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const titleShift = scrollY * 0.16;
  const titleOpacity = Math.max(0, 1 - scrollY / 380);
  const cueOpacity = Math.max(0, 0.7 - scrollY / 140);
  const labelShift = scrollY * 0.08;

  return (
    <section
      aria-label="Choose your engineering track"
      className="relative w-full min-h-[100svh] bg-[#050608] overflow-hidden flex flex-col"
    >
      {/* Mobile header above stacked panels (clears top-left logo) */}
      <div className="md:hidden pt-24 pb-6 px-5 bg-[#050608] border-b border-white/[0.08]">
        <HeroCenterCopy compact />
      </div>

      {/* Desktop floating upper-center title with smooth scroll parallax */}
      <div
        className="hidden md:block pointer-events-none absolute inset-x-0 top-[14%] z-20 px-6 will-change-transform"
        style={{
          transform: `translate3d(0, -${titleShift}px, 0)`,
          opacity: titleOpacity,
        }}
      >
        <HeroCenterCopy />
      </div>

      {/* Strictly Equal-Thirds 3-Column Grid */}
      <div
        onMouseLeave={() => setHoveredPanel(null)}
        className="flex-1 grid grid-cols-1 md:grid-cols-3 min-h-[70vh] md:min-h-[100svh]"
      >
        {PANELS.map((panel, idx) => {
          const glowMode: ArtworkGlowMode =
            hoveredPanel === null
              ? 'idle'
              : hoveredPanel === panel.id
              ? 'active'
              : 'soft';

          const isActive = glowMode === 'active';
          const isIdle = glowMode === 'idle';

          const artworkFilterClass = isActive
            ? 'grayscale-0 brightness-[1.22] contrast-105 scale-[1.03]'
            : isIdle
            ? 'grayscale-0 brightness-[1.08] contrast-105 scale-100'
            : 'grayscale-0 brightness-[0.88] contrast-100 scale-100';

          const overlayBackground = isActive
            ? `radial-gradient(ellipse 85% 75% at 50% 50%, rgba(${panel.accentRgb}, 0.42) 0%, rgba(5,6,8,0) 74%), linear-gradient(180deg, rgba(5,6,8,0.34) 0%, rgba(5,6,8,0.06) 50%, rgba(5,6,8,0.60) 100%)`
            : isIdle
            ? `radial-gradient(ellipse 80% 72% at 50% 50%, rgba(${panel.accentRgb}, 0.30) 0%, rgba(5,6,8,0) 74%), linear-gradient(180deg, rgba(5,6,8,0.40) 0%, rgba(5,6,8,0.10) 50%, rgba(5,6,8,0.64) 100%)`
            : `radial-gradient(ellipse 75% 68% at 50% 50%, rgba(${panel.accentRgb}, 0.20) 0%, rgba(5,6,8,0) 74%), linear-gradient(180deg, rgba(5,6,8,0.48) 0%, rgba(5,6,8,0.18) 50%, rgba(5,6,8,0.70) 100%)`;

          return (
            <button
              key={panel.id}
              type="button"
              onMouseEnter={() => setHoveredPanel(panel.id)}
              onFocus={() => setHoveredPanel(panel.id)}
              onBlur={() => setHoveredPanel(null)}
              onClick={() => setHoveredPanel(panel.id)}
              className={`group relative min-h-[240px] md:min-h-[100svh] overflow-hidden flex flex-col justify-end items-center text-center px-6 pb-12 sm:pb-16 md:pb-24 border-b md:border-b-0 cursor-pointer ${
                idx < PANELS.length - 1 ? 'md:border-r border-white/[0.08]' : ''
              } ${panel.orderClass}`}
            >
              {/* Continuous Animated Artwork */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 w-full h-full transition-all duration-700 ease-out will-change-transform ${artworkFilterClass}`}
              >
                <TriptychArtwork panelId={panel.id} mode={glowMode} />
              </div>

              {/* Atmospheric vignette + radial glow */}
              <div
                aria-hidden="true"
                className="absolute inset-0 transition-opacity duration-700"
                style={{ background: overlayBackground }}
              />

              {/* Label + Circular Arrow Button */}
              <div
                className="relative z-10 flex flex-col items-center will-change-transform"
                style={{ transform: `translate3d(0, -${labelShift}px, 0)` }}
              >
                <h2 className="font-display-serif text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-tight text-white drop-shadow-[0_3px_18px_rgba(0,0,0,0.9)]">
                  {panel.title}
                </h2>

                <span
                  className={`mt-4 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ease-out ${
                    isActive
                      ? 'bg-white border border-white text-[#050608] shadow-[0_0_20px_rgba(255,255,255,0.4)]'
                      : 'bg-transparent border border-white/65 text-white/90'
                  }`}
                >
                  <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Minimal editorial scroll cue */}
      <a
        href="#categories"
        aria-label="Scroll to Categories"
        className="hidden md:flex flex-col items-center gap-1.5 absolute bottom-4 left-1/2 -translate-x-1/2 z-20 transition-opacity hover:!opacity-100"
        style={{ opacity: cueOpacity }}
      >
        <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-zinc-300">
          Categories
        </span>
        <span className="w-px h-5 bg-gradient-to-b from-white/70 to-transparent" />
      </a>
    </section>
  );
}
