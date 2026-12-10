'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { ArtworkPanelId, TriptychArtwork } from '@/components/TriptychArtwork';

interface TriptychPanelConfig {
  id: ArtworkPanelId;
  title: string;
  href: string;
  accentRgb: string;
  orderClass: string;
}

const PANELS: TriptychPanelConfig[] = [
  {
    id: 'pro',
    title: 'Pro',
    href: '/roadmap#pro',
    accentRgb: '245, 158, 11',
    orderClass: 'order-2 md:order-1',
  },
  {
    id: 'beginner',
    title: 'Beginner',
    href: '/tracks/beginner',
    accentRgb: '56, 189, 248',
    orderClass: 'order-1 md:order-2',
  },
  {
    id: 'intermediate',
    title: 'Intermediate',
    href: '/roadmap#intermediate',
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

  const handlePointerMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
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
          const isHovered = hoveredPanel === panel.id;

          return (
            <Link
              key={panel.id}
              href={panel.href}
              onMouseEnter={() => setHoveredPanel(panel.id)}
              onMouseMove={handlePointerMove}
              onFocus={() => setHoveredPanel(panel.id)}
              onBlur={() => setHoveredPanel(null)}
              className={`group relative min-h-[240px] md:min-h-[100svh] overflow-hidden flex flex-col justify-end items-center text-center px-6 pb-12 sm:pb-16 md:pb-24 border-b md:border-b-0 ${
                idx < PANELS.length - 1 ? 'md:border-r border-white/[0.08]' : ''
              } ${panel.orderClass}`}
            >
              {/* Monochrome-to-Color Crossfade + Gentle Ambient Motion */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 w-full h-full transition-all duration-700 ease-out will-change-transform ${
                  isHovered
                    ? 'grayscale-0 brightness-100 contrast-100 scale-[1.03]'
                    : 'grayscale brightness-[0.34] contrast-110 scale-100'
                }`}
              >
                <TriptychArtwork panelId={panel.id} isActive={isHovered} />
              </div>

              {/* Atmospheric dark gradient veil + cursor spotlight when hovered */}
              <div
                aria-hidden="true"
                className="absolute inset-0 transition-opacity duration-700"
                style={{
                  background: isHovered
                    ? `radial-gradient(circle 340px at ${spotPos.x}% ${spotPos.y}%, rgba(${panel.accentRgb}, 0.2) 0%, rgba(5,6,8,0) 70%), linear-gradient(180deg, rgba(5,6,8,0.58) 0%, rgba(5,6,8,0.18) 50%, rgba(5,6,8,0.78) 100%)`
                    : 'linear-gradient(180deg, rgba(5,6,8,0.76) 0%, rgba(5,6,8,0.44) 50%, rgba(5,6,8,0.88) 100%)',
                }}
              />

              {/* Minimal Label + Circular Arrow Button */}
              <div className="relative z-10 flex flex-col items-center">
                <h2 className="font-display-serif text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-tight text-white drop-shadow-[0_3px_18px_rgba(0,0,0,0.9)]">
                  {panel.title}
                </h2>

                <span
                  className={`mt-4 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ease-out ${
                    isHovered
                      ? 'bg-white border border-white text-[#050608] shadow-[0_0_20px_rgba(255,255,255,0.35)]'
                      : 'bg-transparent border border-white/60 text-white/90'
                  }`}
                >
                  <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
