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
  const [spotPos, setSpotPos] = useState<{ x: number; y: number }>({ x: 50, y: 50 });

  const handlePointerMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotPos({ x, y });
  };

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
      <div className="hidden md:block pointer-events-none absolute inset-x-0 top-[14%] z-20 px-6">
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
            ? 'grayscale-0 brightness-110 contrast-105 scale-[1.03]'
            : isIdle
            ? 'grayscale-0 brightness-[0.84] contrast-100 scale-100'
            : 'grayscale-[20%] brightness-[0.65] contrast-100 scale-100';

          const overlayBackground = isActive
            ? `radial-gradient(circle 360px at ${spotPos.x}% ${spotPos.y}%, rgba(${panel.accentRgb}, 0.28) 0%, rgba(5,6,8,0) 70%), linear-gradient(180deg, rgba(5,6,8,0.48) 0%, rgba(5,6,8,0.12) 50%, rgba(5,6,8,0.72) 100%)`
            : isIdle
            ? `radial-gradient(circle 340px at 50% 52%, rgba(${panel.accentRgb}, 0.16) 0%, rgba(5,6,8,0) 72%), linear-gradient(180deg, rgba(5,6,8,0.56) 0%, rgba(5,6,8,0.2) 50%, rgba(5,6,8,0.78) 100%)`
            : `radial-gradient(circle 320px at 50% 52%, rgba(${panel.accentRgb}, 0.10) 0%, rgba(5,6,8,0) 72%), linear-gradient(180deg, rgba(5,6,8,0.66) 0%, rgba(5,6,8,0.34) 50%, rgba(5,6,8,0.82) 100%)`;

          return (
            <button
              key={panel.id}
              type="button"
              onMouseEnter={() => setHoveredPanel(panel.id)}
              onMouseMove={handlePointerMove}
              onFocus={() => setHoveredPanel(panel.id)}
              onBlur={() => setHoveredPanel(null)}
              onClick={() => setHoveredPanel(panel.id)}
              className={`group relative min-h-[240px] md:min-h-[100svh] overflow-hidden flex flex-col justify-end items-center text-center px-6 pb-12 sm:pb-16 md:pb-24 border-b md:border-b-0 cursor-pointer ${
                idx < PANELS.length - 1 ? 'md:border-r border-white/[0.08]' : ''
              } ${panel.orderClass}`}
            >
              {/* Equal-Idle -> Active Spotlight / Soft Sibling Glow */}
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
              <div className="relative z-10 flex flex-col items-center">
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
    </section>
  );
}
