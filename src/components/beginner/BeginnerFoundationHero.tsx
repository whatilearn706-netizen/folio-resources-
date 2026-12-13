'use client';

import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { TechLogo } from '@/components/TechLogos';
import { JavaCinematicBanner } from '@/components/beginner/JavaCinematicBanner';
import type {
  CourseLanguageId,
  CourseTrackMeta,
} from '@/data/beginnerCurriculum';

interface BeginnerFoundationHeroProps {
  meta: CourseTrackMeta;
}

// Unified Cadmium Orange Hue (#EF3900) × Roasted Chestnut (#926049) × Umber (#613D2F) across ALL tracks
export const TRACK_AMBIENT_GLOW: Record<CourseLanguageId, string> = {
  java: 'rgba(239, 57, 0, 0.2)',
  python: 'rgba(146, 96, 73, 0.22)',
  html: 'rgba(239, 57, 0, 0.18)',
  css: 'rgba(146, 96, 73, 0.2)',
  javascript: 'rgba(188, 108, 79, 0.2)',
  'sql-mysql': 'rgba(146, 96, 73, 0.2)',
  react: 'rgba(239, 57, 0, 0.17)',
  cpp: 'rgba(146, 96, 73, 0.2)',
  c: 'rgba(97, 61, 47, 0.24)',
};

export function BeginnerFoundationHero({ meta }: BeginnerFoundationHeroProps) {
  const ambientColor =
    TRACK_AMBIENT_GLOW[meta.id] || 'rgba(146, 96, 73, 0.2)';

  const bannerSectionRef = useRef<HTMLElement | null>(null);
  const logoSlotRef = useRef<HTMLDivElement | null>(null);
  const [introActive, setIntroActive] = useState(meta.id === 'java');
  const [introSettling, setIntroSettling] = useState(meta.id !== 'java');
  const [logoArrived, setLogoArrived] = useState(meta.id !== 'java');
  const [replayNonce, setReplayNonce] = useState(0);

  useEffect(() => {
    if (meta.id === 'java') {
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setIntroActive(!reduced);
      setIntroSettling(reduced);
      setLogoArrived(reduced);
    } else {
      setIntroActive(false);
      setIntroSettling(true);
      setLogoArrived(true);
    }
  }, [meta.id]);

  const handleReplayIntro = () => {
    if (meta.id !== 'java') return;
    setIntroSettling(false);
    setLogoArrived(false);
    setIntroActive(true);
    setReplayNonce((n) => n + 1);
  };

  const textVisible = meta.id !== 'java' || introSettling || !introActive;

  return (
    <ScrollReveal key={meta.id} distancePx={meta.id === 'java' ? 0 : 12}>
      <section
        ref={bannerSectionRef}
        aria-label={`${meta.name} Foundation overview`}
        className="relative w-full bg-transparent"
      >
        {/* Banner-scoped Cinematic Java Intro */}
        {meta.id === 'java' && introActive && (
          <JavaCinematicBanner
            key={replayNonce}
            bannerRef={bannerSectionRef}
            targetSlotRef={logoSlotRef}
            onSettling={(s) => setIntroSettling(s)}
            onLogoArrived={() => setLogoArrived(true)}
            onComplete={() => {
              setIntroSettling(true);
              setLogoArrived(true);
              setIntroActive(false);
            }}
          />
        )}

        <div className="relative z-10 px-2 sm:px-4 lg:px-5 pt-2 sm:pt-3 pb-6 sm:pb-8 space-y-6">
          {/* Editorial Serif Headline + Discreet Replay Control */}
          <div className="flex items-start justify-between gap-4">
            <h1
              className={`font-display-serif text-4xl sm:text-5xl lg:text-[62px] font-normal tracking-[-0.015em] text-[#EFD9CA] leading-[1.04] text-balance transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                textVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-2'
              }`}
            >
              {meta.name} Foundation
            </h1>

            {meta.id === 'java' && !introActive && (
              <button
                type="button"
                onClick={handleReplayIntro}
                title="Replay intro animation"
                aria-label="Replay intro animation"
                className="mt-2 w-8 h-8 rounded-full border border-[#926049]/35 bg-[#1C150F] hover:bg-[#241C0F] hover:border-[#EFD9CA]/45 text-[#A68975] hover:text-[#EFD9CA] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Large Borderless Emblem (left slot) + Full-Width Narrative */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-11">
            <div className="group relative w-40 h-40 sm:w-48 sm:h-48 lg:w-56 lg:h-56 shrink-0 flex items-center justify-center">
              {/* Breathing Warm Cadmium-Chestnut Halo */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-2 rounded-full blur-2xl animate-ambient-breathe transition-opacity duration-700 ${
                  textVisible ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  background: `radial-gradient(circle, ${ambientColor} 0%, rgba(97, 61, 47, 0.14) 48%, rgba(14, 11, 4, 0) 74%)`,
                }}
              />

              {/* Settled Left Emblem Slot */}
              <div
                ref={logoSlotRef}
                className={`relative z-10 w-[76%] h-[76%] transition-all duration-300 group-hover:scale-[1.05] ${
                  meta.id === 'java' ? '' : 'animate-hero-float'
                } ${
                  meta.id === 'java' && !logoArrived
                    ? 'opacity-0'
                    : 'opacity-100'
                }`}
              >
                <TechLogo
                  id={meta.logo}
                  animated
                  className="w-full h-full drop-shadow-[0_18px_38px_rgba(14,11,4,0.85)]"
                />
              </div>
            </div>

            <div
              className={`min-w-0 flex-1 transition-all duration-700 delay-150 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                textVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-2'
              }`}
            >
              <p className="font-display-serif text-[16px] sm:text-[19px] lg:text-[20px] leading-[1.72] text-[#D7BAA6] max-w-3xl">
                {meta.history}
              </p>
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
