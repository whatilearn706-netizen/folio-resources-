'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ChevronRight } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { ArtworkPanelId, TriptychArtwork } from '@/components/TriptychArtwork';
import { BEGINNER_LESSONS } from '@/data/curriculum';
import { useLearnerProgress } from '@/lib/progress';

interface TriptychPanelConfig {
  id: ArtworkPanelId;
  title: string;
  eyebrow: string;
  hoverCaption: string;
  href: string;
  accentRgb: string;
  orderClass: string;
}

const PANELS: TriptychPanelConfig[] = [
  {
    id: 'pro',
    title: 'Pro',
    eyebrow: 'CS YEAR 4 → INDUSTRY',
    hoverCaption: 'System design, cloud & market-ready craft',
    href: '/roadmap#pro',
    accentRgb: '245, 158, 11',
    orderClass: 'order-2 md:order-1',
  },
  {
    id: 'beginner',
    title: 'Beginner',
    eyebrow: 'CLASS 6+ · LIVE NOW',
    hoverCaption: '15 interactive lessons · Live JS sandbox',
    href: '/tracks/beginner',
    accentRgb: '56, 189, 248',
    orderClass: 'order-1 md:order-2',
  },
  {
    id: 'intermediate',
    title: 'Intermediate',
    eyebrow: 'CS YEARS 2–3',
    hoverCaption: 'Data structures, SQL, APIs & full-stack',
    href: '/roadmap#intermediate',
    accentRgb: '167, 139, 250',
    orderClass: 'order-3 md:order-3',
  },
];

function HeroCenterCopy({ compact = false }: { compact?: boolean }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p
        className={`font-display-serif italic text-zinc-200/95 tracking-wide drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] ${
          compact ? 'text-base' : 'text-lg sm:text-2xl'
        }`}
      >
        CodexBase · The Journey
      </p>

      <h1
        className={`font-display-serif font-normal text-white tracking-tight drop-shadow-[0_6px_30px_rgba(0,0,0,0.92)] mt-1 ${
          compact
            ? 'text-4xl leading-[1.02]'
            : 'text-5xl sm:text-6xl lg:text-[74px] leading-[0.98]'
        }`}
      >
        From Scratch to Skills
      </h1>

      <div className="flex items-center justify-center gap-3 my-4">
        <span className="w-16 sm:w-24 h-px bg-white/40" />
        <BrandMark className="w-7 h-7 sm:w-8 sm:h-8 drop-shadow-[0_0_16px_rgba(56,189,248,0.65)] animate-pulse-float" />
        <span className="w-16 sm:w-24 h-px bg-white/40" />
      </div>

      <p className="text-xs sm:text-sm text-zinc-200/90 max-w-md mx-auto leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
        Select a level to explore your coding journey, from your first line of code to
        market-ready software engineering.
      </p>
    </div>
  );
}

export function TriptychHero() {
  const [activePanel, setActivePanel] = useState<ArtworkPanelId>('beginner');
  const { progress, hydrated } = useLearnerProgress();

  const completedCount = progress.completedLessons.length;
  const totalLessons = BEGINNER_LESSONS.length;

  return (
    <section
      aria-label="Choose your engineering track"
      className="relative w-full min-h-[100svh] bg-[#050608] overflow-hidden flex flex-col"
    >
      {/* Mobile-only top header above stacked panels */}
      <div className="md:hidden pt-20 pb-6 px-5 bg-gradient-to-b from-[#050608] via-[#050608] to-[#050608]/95 border-b border-white/[0.08]">
        <HeroCenterCopy compact />
      </div>

      {/* Desktop floating upper-center title overlay */}
      <div className="hidden md:block pointer-events-none absolute inset-x-0 top-[13%] z-20 px-6">
        <HeroCenterCopy />
      </div>

      {/* 3-Column Interactive Triptych */}
      <div className="flex-1 flex flex-col md:flex-row min-h-[70vh] md:min-h-[100svh]">
        {PANELS.map((panel, idx) => {
          const isActive = activePanel === panel.id;
          const isBeginner = panel.id === 'beginner';

          const captionText =
            isBeginner && hydrated && completedCount > 0
              ? `${completedCount}/${totalLessons} lessons done · ${progress.xp} XP`
              : panel.hoverCaption;

          return (
            <Link
              key={panel.id}
              href={panel.href}
              onMouseEnter={() => setActivePanel(panel.id)}
              onFocus={() => setActivePanel(panel.id)}
              onClick={() => setActivePanel(panel.id)}
              aria-current={isActive ? 'true' : undefined}
              className={`group relative flex-1 min-h-[260px] md:min-h-[100svh] overflow-hidden flex flex-col justify-end items-center text-center px-6 pb-12 sm:pb-16 md:pb-24 border-b md:border-b-0 ${
                idx < PANELS.length - 1 ? 'md:border-r border-white/[0.08]' : 'border-white/[0.08]'
              } md:transition-[flex-grow] md:duration-700 md:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive ? 'md:flex-[1.24]' : 'md:flex-[0.88]'
              } ${panel.orderClass}`}
            >
              {/* Handcrafted dark editorial architectural SVG artwork */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 w-full h-full transition-all duration-700 ease-out will-change-transform ${
                  isActive
                    ? 'grayscale-0 brightness-100 contrast-100 scale-[1.06] animate-ken-burns'
                    : 'grayscale brightness-[0.34] contrast-110 scale-100'
                }`}
              >
                <TriptychArtwork panelId={panel.id} isActive={isActive} />
              </div>

              {/* Dark atmospheric vignette + accent glow */}
              <div
                aria-hidden="true"
                className="absolute inset-0 transition-opacity duration-700"
                style={{
                  background: isActive
                    ? `linear-gradient(180deg, rgba(5,6,8,0.68) 0%, rgba(5,6,8,0.22) 48%, rgba(5,6,8,0.88) 100%), radial-gradient(circle at 50% 62%, rgba(${panel.accentRgb}, 0.22) 0%, rgba(5,6,8,0) 65%)`
                    : 'linear-gradient(180deg, rgba(5,6,8,0.78) 0%, rgba(5,6,8,0.48) 50%, rgba(5,6,8,0.92) 100%)',
                }}
              />

              {/* Fine grid & sheen animation when panel activates */}
              {isActive && (
                <>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
                      backgroundSize: '48px 48px',
                    }}
                  />
                  <div
                    key={`sheen-${activePanel}`}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent animate-sheen-sweep"
                  />
                </>
              )}

              {/* Bottom-third typography & arrow button */}
              <div className="relative z-10 flex flex-col items-center max-w-xs">
                <span
                  className={`text-[11px] font-mono tracking-[0.22em] uppercase transition-colors duration-500 ${
                    isActive ? 'text-zinc-200' : 'text-zinc-400/75'
                  }`}
                >
                  {panel.eyebrow}
                </span>

                <h2
                  className={`font-display-serif text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-tight text-white mt-1.5 transition-transform duration-500 ease-out drop-shadow-[0_3px_16px_rgba(0,0,0,0.85)] ${
                    isActive ? '-translate-y-1.5' : 'translate-y-0'
                  }`}
                >
                  {panel.title}
                </h2>

                <p
                  className={`text-xs text-zinc-200/90 leading-relaxed transition-all duration-500 overflow-hidden ${
                    isActive ? 'max-h-12 opacity-90 mt-1 mb-3' : 'max-h-0 opacity-0 mt-0 mb-2'
                  }`}
                >
                  {captionText}
                </p>

                <span
                  className={`mt-2 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isActive
                      ? 'bg-white border border-white text-[#050608] scale-110 shadow-[0_0_24px_rgba(255,255,255,0.45)]'
                      : 'bg-transparent border border-white/55 text-white/90 group-hover:border-white/80'
                  }`}
                >
                  <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Subtle scroll cue */}
      <a
        href="#explore-below"
        className="hidden md:inline-flex items-center gap-1.5 absolute bottom-5 left-1/2 -translate-x-1/2 z-20 px-3 py-1 rounded-full bg-[#050608]/60 hover:bg-[#050608]/85 border border-white/[0.1] text-[11px] font-mono text-zinc-300 transition-colors backdrop-blur-sm"
      >
        <span>Explore inside</span>
        <ArrowDown className="w-3 h-3" />
      </a>
    </section>
  );
}
