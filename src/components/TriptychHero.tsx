'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ChevronRight, Layers, Map, Terminal } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { ArtworkPanelId, TriptychArtwork } from '@/components/TriptychArtwork';
import { BEGINNER_LESSONS } from '@/data/curriculum';
import { useLearnerProgress } from '@/lib/progress';

interface TriptychPanelConfig {
  id: ArtworkPanelId;
  title: string;
  eyebrow: string;
  href: string;
  accentRgb: string;
  orderClass: string;
}

const PANELS: TriptychPanelConfig[] = [
  {
    id: 'pro',
    title: 'Pro',
    eyebrow: 'CS YEAR 4 → INDUSTRY',
    href: '/roadmap#pro',
    accentRgb: '245, 158, 11',
    orderClass: 'order-2 md:order-1',
  },
  {
    id: 'beginner',
    title: 'Beginner',
    eyebrow: 'CLASS 6+ · LIVE NOW',
    href: '/tracks/beginner',
    accentRgb: '56, 189, 248',
    orderClass: 'order-1 md:order-2',
  },
  {
    id: 'intermediate',
    title: 'Intermediate',
    eyebrow: 'CS YEARS 2–3',
    href: '/roadmap#intermediate',
    accentRgb: '167, 139, 250',
    orderClass: 'order-3 md:order-3',
  },
];

function HeroCenterCopy({ compact = false }: { compact?: boolean }) {
  return (
    <div className="mx-auto max-w-4xl text-center">
      <p
        className={`font-display-serif italic text-zinc-100/95 tracking-wide drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)] ${
          compact ? 'text-base' : 'text-xl sm:text-2xl'
        }`}
      >
        The journey of
      </p>

      <h1
        className={`font-display-serif font-normal text-white tracking-tight drop-shadow-[0_6px_32px_rgba(0,0,0,0.95)] mt-0.5 ${
          compact
            ? 'text-4xl leading-[1.02]'
            : 'text-5xl sm:text-6xl lg:text-[78px] leading-[0.96]'
        }`}
      >
        From Scratch to Skills
      </h1>

      <div className="flex items-center justify-center gap-3.5 my-4 sm:my-5">
        <span className="w-20 sm:w-28 h-px bg-white/45" />
        <BrandMark className="w-7 h-7 sm:w-8 sm:h-8 drop-shadow-[0_0_16px_rgba(255,255,255,0.45)]" />
        <span className="w-20 sm:w-28 h-px bg-white/45" />
      </div>

      <p className="text-xs sm:text-sm text-zinc-200/90 max-w-md mx-auto leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
        Select a stage to explore your coding journey,
        <br className="hidden sm:inline" /> from your very first line of code to
        <br className="hidden sm:inline" /> market-ready software engineering.
      </p>
    </div>
  );
}

export function TriptychHero() {
  const [hoveredPanel, setHoveredPanel] = useState<ArtworkPanelId | null>(null);
  const [spotPos, setSpotPos] = useState<{ x: number; y: number }>({ x: 50, y: 50 });
  const { progress, hydrated } = useLearnerProgress();

  const completedCount = progress.completedLessons.length;
  const totalLessons = BEGINNER_LESSONS.length;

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
      {/* Mobile header above stacked panels */}
      <div className="md:hidden pt-20 pb-6 px-5 bg-[#050608] border-b border-white/[0.08]">
        <HeroCenterCopy compact />
      </div>

      {/* Desktop floating upper-center overlay matching reference clip */}
      <div className="hidden md:block pointer-events-none absolute inset-x-0 top-[11%] z-20 px-6">
        <HeroCenterCopy />
      </div>

      {/* Strictly Equal-Thirds 3-Column Grid (matches 0s–23s clip) */}
      <div
        onMouseLeave={() => setHoveredPanel(null)}
        className="flex-1 grid grid-cols-1 md:grid-cols-3 min-h-[70vh] md:min-h-[100svh]"
      >
        {PANELS.map((panel, idx) => {
          const isHovered = hoveredPanel === panel.id;
          const isBeginner = panel.id === 'beginner';

          const eyebrowText =
            isBeginner && hydrated && completedCount > 0
              ? `${completedCount}/${totalLessons} DONE · ${progress.xp} XP`
              : panel.eyebrow;

          return (
            <Link
              key={panel.id}
              href={panel.href}
              onMouseEnter={() => setHoveredPanel(panel.id)}
              onMouseMove={handlePointerMove}
              onFocus={() => setHoveredPanel(panel.id)}
              onBlur={() => setHoveredPanel(null)}
              className={`group relative min-h-[260px] md:min-h-[100svh] overflow-hidden flex flex-col justify-end items-center text-center px-6 pb-14 sm:pb-20 md:pb-28 border-b md:border-b-0 ${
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

              {/* Centered Lower-Third Eyebrow -> Serif Title -> Circular Arrow Button */}
              <div className="relative z-10 flex flex-col items-center">
                <span
                  className={`text-[11px] font-sans tracking-[0.18em] uppercase transition-colors duration-500 ${
                    isHovered ? 'text-zinc-100' : 'text-zinc-300/80'
                  }`}
                >
                  {eyebrowText}
                </span>

                <h2 className="font-display-serif text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-tight text-white mt-1.5 drop-shadow-[0_3px_18px_rgba(0,0,0,0.9)]">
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

      {/* Bottom Corner Editorial Lockup & Quick Icons (matching reference clip bottom bar) */}
      <div className="hidden md:flex pointer-events-none absolute bottom-5 inset-x-0 z-20 px-6 items-center justify-between">
        <div className="flex items-center gap-2 text-xs tracking-widest uppercase text-zinc-300/80 font-medium">
          <BrandMark className="w-4 h-4" />
          <span>CodexBase · Kollabrix</span>
        </div>

        <a
          href="#explore-below"
          className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#050608]/55 hover:bg-[#050608]/85 border border-white/[0.12] text-[11px] font-mono text-zinc-200 transition-colors backdrop-blur-sm"
        >
          <span>Explore inside</span>
          <ArrowDown className="w-3 h-3" />
        </a>

        <div className="pointer-events-auto flex items-center gap-2">
          <Link
            href="/tracks/beginner"
            aria-label="Beginner Track"
            title="Beginner Track"
            className="w-7 h-7 rounded-full bg-white/90 hover:bg-white text-[#050608] flex items-center justify-center transition-colors"
          >
            <Layers className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/playground"
            aria-label="JS Playground"
            title="JS Playground"
            className="w-7 h-7 rounded-full bg-white/90 hover:bg-white text-[#050608] flex items-center justify-center transition-colors"
          >
            <Terminal className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/roadmap"
            aria-label="4-Year Roadmap"
            title="4-Year Roadmap"
            className="w-7 h-7 rounded-full bg-white/90 hover:bg-white text-[#050608] flex items-center justify-center transition-colors"
          >
            <Map className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
