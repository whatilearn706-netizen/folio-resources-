'use client';

import React, { useState } from 'react';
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

  return (
    <section
      aria-label="Choose your engineering track"
      className="relative w-full min-h-[100svh] bg-[#050608] overflow-hidden flex flex-col"
    >
      {/* Mobile header above stacked panels (clears top-left logo) */}
      <div className="md:hidden pt-24 pb-6 px-5 bg-[#050608] border-b border-white/[0.08]">
        <HeroCenterCopy compact />
      </div>

      {/* Desktop floating upper-center title */}
      <div className="hidden md:block pointer-events-none absolute inset-x-0 top-[14%] z-30 px-6">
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

          // Idle: all 3 glow brightly and equally
          // Active: pops forward optically with brightest illumination
          // Soft (side panels): stay nicely lit, slightly under the selected one
          const artworkFilterClass = isActive
            ? 'grayscale-0 brightness-[1.18] contrast-105 scale-[1.06]'
            : isIdle
            ? 'grayscale-0 brightness-[1.02] contrast-100 scale-100'
            : 'grayscale-0 brightness-[0.84] contrast-100 scale-[0.985]';

          const overlayBackground = isActive
            ? `radial-gradient(ellipse 80% 72% at 50% 52%, rgba(${panel.accentRgb}, 0.34) 0%, rgba(5,6,8,0) 72%), linear-gradient(180deg, rgba(5,6,8,0.34) 0%, rgba(5,6,8,0.06) 50%, rgba(5,6,8,0.62) 100%)`
            : isIdle
            ? `radial-gradient(ellipse 75% 68% at 50% 52%, rgba(${panel.accentRgb}, 0.25) 0%, rgba(5,6,8,0) 72%), linear-gradient(180deg, rgba(5,6,8,0.42) 0%, rgba(5,6,8,0.12) 50%, rgba(5,6,8,0.68) 100%)`
            : `radial-gradient(ellipse 70% 64% at 50% 52%, rgba(${panel.accentRgb}, 0.16) 0%, rgba(5,6,8,0) 72%), linear-gradient(180deg, rgba(5,6,8,0.52) 0%, rgba(5,6,8,0.22) 50%, rgba(5,6,8,0.74) 100%)`;

          return (
            <button
              key={panel.id}
              type="button"
              onMouseEnter={() => setHoveredPanel(panel.id)}
              onFocus={() => setHoveredPanel(panel.id)}
              onBlur={() => setHoveredPanel(null)}
              onClick={() => setHoveredPanel(panel.id)}
              className={`group relative min-h-[240px] md:min-h-[100svh] overflow-hidden flex flex-col justify-end items-center text-center px-6 pb-12 sm:pb-16 md:pb-24 border-b md:border-b-0 cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                idx < PANELS.length - 1 ? 'md:border-r border-white/[0.1]' : ''
              } ${
                isActive
                  ? 'z-10 md:shadow-[-20px_0_50px_rgba(0,0,0,0.85),20px_0_50px_rgba(0,0,0,0.85)] ring-1 ring-inset ring-white/25'
                  : 'z-0'
              } ${panel.orderClass}`}
            >
              {/* Continuous Animated Artwork with Optical Scale Lift */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 w-full h-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${artworkFilterClass}`}
              >
                <TriptychArtwork panelId={panel.id} mode={glowMode} />
              </div>

              {/* Uniform Ambient Radial Glow + Vignette (No cursor torch) */}
              <div
                aria-hidden="true"
                className="absolute inset-0 transition-all duration-500"
                style={{ background: overlayBackground }}
              />

              {/* Subtle Top-Edge Light Catch on Selected Panel for 3D Pop Illusion */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 top-0 h-px transition-opacity duration-500 ${
                  isActive ? 'opacity-100 bg-gradient-to-r from-transparent via-white/60 to-transparent' : 'opacity-0'
                }`}
              />

              {/* Label + Circular Arrow Button (subtle lift on selected) */}
              <div
                className={`relative z-10 flex flex-col items-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive ? '-translate-y-2 scale-[1.05]' : 'translate-y-0 scale-100'
                }`}
              >
                <h2 className="font-display-serif text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]">
                  {panel.title}
                </h2>

                <span
                  className={`mt-4 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ease-out ${
                    isActive
                      ? 'bg-white border border-white text-[#050608] shadow-[0_0_24px_rgba(255,255,255,0.45)]'
                      : 'bg-transparent border border-white/70 text-white/95'
                  }`}
                >
                  <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
