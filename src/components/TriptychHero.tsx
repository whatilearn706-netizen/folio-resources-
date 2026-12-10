'use client';

import React, { useEffect, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { ArtworkGlowMode, ArtworkPanelId, TriptychArtwork } from '@/components/TriptychArtwork';

interface TriptychPanelConfig {
  id: ArtworkPanelId;
  title: string;
  accentHex: string;
  accentRgb: string;
  orderClass: string;
}

const PANELS: TriptychPanelConfig[] = [
  {
    id: 'pro',
    title: 'Pro',
    accentHex: '#F59E0B',
    accentRgb: '245, 158, 11',
    orderClass: 'order-3 md:order-1',
  },
  {
    id: 'beginner',
    title: 'Beginner',
    accentHex: '#38BDF8',
    accentRgb: '56, 189, 248',
    orderClass: 'order-1 md:order-2',
  },
  {
    id: 'intermediate',
    title: 'Intermediate',
    accentHex: '#A78BFA',
    accentRgb: '167, 139, 250',
    orderClass: 'order-2 md:order-3',
  },
];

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
      id="tracks"
      aria-label="Choose your engineering track"
      className="relative w-full md:min-h-[100svh] bg-[#050608] overflow-hidden flex flex-col"
    >
      {/* Single H1 Header: stacked cleanly on mobile, floating upper-center on desktop */}
      <div
        className="pt-20 pb-6 px-5 md:p-0 md:pointer-events-none md:absolute md:inset-x-0 md:top-[14%] z-20 md:px-6 md:will-change-transform md:[transform:translate3d(0,var(--title-shift,0px),0)] md:[opacity:var(--title-opacity,1)]"
        style={
          {
            '--title-shift': scrollY > 0 ? `-${titleShift}px` : '0px',
            '--title-opacity': scrollY > 0 ? String(titleOpacity) : '1',
          } as React.CSSProperties
        }
      >
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="font-display-serif font-normal text-white tracking-tight drop-shadow-[0_6px_32px_rgba(0,0,0,0.95)] text-4xl sm:text-6xl lg:text-[76px] leading-[1.02] md:leading-[0.98]">
            From Scratch to Skills
          </h1>

          <div className="flex items-center justify-center gap-3.5 my-4 sm:my-5">
            <span className="w-16 sm:w-28 h-px bg-white/45" />
            <BrandMark className="w-7 h-7 sm:w-8 sm:h-8 drop-shadow-[0_0_16px_rgba(255,255,255,0.45)]" />
            <span className="w-16 sm:w-28 h-px bg-white/45" />
          </div>

          <p className="text-xs sm:text-sm text-zinc-200/90 max-w-sm mx-auto leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
            Choose a path to start building real engineering skills.
          </p>
        </div>
      </div>

      {/* Mobile: Spaced App-Ready Cards (Beginner -> Intermediate -> Pro)
          Desktop: Strictly Equal-Thirds 3-Column Triptych (Pro | Beginner | Intermediate) */}
      <div
        onMouseLeave={() => setHoveredPanel(null)}
        className="px-4 pb-8 gap-3.5 md:p-0 md:gap-0 flex-1 grid grid-cols-1 md:grid-cols-3 md:min-h-[100svh]"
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
              className={`group relative overflow-hidden rounded-2xl md:rounded-none min-h-[144px] sm:min-h-[164px] md:min-h-[100svh] px-6 py-6 md:px-6 md:pb-24 md:pt-0 flex flex-row md:flex-col items-center md:justify-end justify-between text-left md:text-center border border-white/[0.12] md:border-0 ${
                idx < PANELS.length - 1 ? 'md:border-r md:border-white/[0.08]' : ''
              } cursor-pointer ${panel.orderClass}`}
            >
              {/* Continuous Animated Artwork */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 w-full h-full animate-ken-burns transition-all duration-700 ease-out ${artworkFilterClass}`}
                style={{ animationDelay: `${idx * -4.5}s` }}
              >
                <TriptychArtwork panelId={panel.id} mode={glowMode} />
              </div>

              {/* Atmospheric vignette + radial glow */}
              <div
                aria-hidden="true"
                className="absolute inset-0 transition-opacity duration-700"
                style={{ background: overlayBackground }}
              />

              {/* Continuous breathing accent aura orb (runs on mobile & desktop) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 md:right-auto md:left-1/2 md:-translate-x-1/2 top-1/2 -translate-y-1/2 w-56 h-56 md:w-72 md:h-72 rounded-full blur-3xl animate-aura-breathe"
                style={{
                  backgroundColor: `rgba(${panel.accentRgb}, ${isActive ? 0.34 : 0.22})`,
                  animationDelay: `${idx * 1.1}s`,
                }}
              />

              {/* Mobile-only left-to-right scrim so title never collides with centered SVG lines */}
              <div
                aria-hidden="true"
                className="md:hidden absolute inset-0 bg-gradient-to-r from-[#050608]/90 via-[#050608]/45 to-transparent"
              />

              {/* Continuous gentle light sweep across mobile cards */}
              <div
                aria-hidden="true"
                className="md:hidden pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent animate-mobile-shimmer"
                style={{ animationDelay: `${idx * 1.2}s` }}
              />

              {/* Label + Circular Arrow Button */}
              <div
                className="relative z-10 w-full md:w-auto flex flex-row md:flex-col items-center justify-between md:justify-center gap-4 md:gap-0 md:will-change-transform md:[transform:translate3d(0,var(--label-shift,0px),0)]"
                style={
                  {
                    '--label-shift': scrollY > 0 ? `-${labelShift}px` : '0px',
                  } as React.CSSProperties
                }
              >
                <div className="flex items-center gap-3 md:block">
                  <span
                    aria-hidden="true"
                    className="md:hidden w-1 h-8 rounded-full shrink-0"
                    style={{ backgroundColor: panel.accentHex }}
                  />
                  <h2 className="font-display-serif text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-tight text-white drop-shadow-[0_3px_18px_rgba(0,0,0,0.9)]">
                    {panel.title}
                  </h2>
                </div>

                <span
                  className={`md:mt-4 w-11 h-11 md:w-8 md:h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-500 ease-out ${
                    isActive
                      ? 'bg-white border border-white text-[#050608] shadow-[0_0_20px_rgba(255,255,255,0.4)]'
                      : 'bg-white/[0.06] md:bg-transparent border border-white/65 text-white/95'
                  }`}
                >
                  <ChevronRight className="w-5 h-5 md:w-4 md:h-4" />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Minimal editorial scroll cue (desktop) */}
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
