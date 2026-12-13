'use client';

import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { TechLogo } from '@/components/TechLogos';
import { JavaCinematicBanner } from '@/components/beginner/JavaCinematicBanner';
import { getTrackAtmosphere } from '@/lib/trackAccent';
import type {
  CourseLanguageId,
  CourseTrackMeta,
} from '@/data/beginnerCurriculum';

interface BeginnerFoundationHeroProps {
  meta: CourseTrackMeta;
}

export const TRACK_AMBIENT_GLOW: Record<CourseLanguageId, string> = {
  java: 'rgba(222, 54, 34, 0.28)',
  python: 'rgba(48, 126, 212, 0.28)',
  html: 'rgba(224, 96, 42, 0.26)',
  css: 'rgba(68, 114, 232, 0.28)',
  javascript: 'rgba(214, 158, 42, 0.24)',
  'sql-mysql': 'rgba(28, 158, 144, 0.26)',
  react: 'rgba(44, 178, 220, 0.26)',
  cpp: 'rgba(134, 88, 224, 0.28)',
  c: 'rgba(82, 132, 196, 0.26)',
};

export function BeginnerFoundationHero({ meta }: BeginnerFoundationHeroProps) {
  const atmosphere = getTrackAtmosphere(meta.id);
  const ambientColor =
    TRACK_AMBIENT_GLOW[meta.id] || `rgba(${atmosphere.orb1Rgb}, 0.26)`;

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
              className={`font-display-serif text-4xl sm:text-5xl lg:text-[62px] font-normal tracking-[-0.015em] text-[rgb(var(--cb-ink-rgb))] leading-[1.04] text-balance transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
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
                className="mt-2 w-8 h-8 rounded-full border border-[rgba(var(--cb-accent-rgb),0.3)] bg-[rgb(var(--cb-card-rgb))] hover:bg-[rgb(var(--cb-elevated-rgb))] hover:border-[rgba(var(--cb-ink-rgb),0.4)] text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Large Borderless Emblem (left slot) + Full-Width Narrative */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-11">
            <div className="group relative w-40 h-40 sm:w-48 sm:h-48 lg:w-56 lg:h-56 shrink-0 flex items-center justify-center">
              {/* Breathing Dual-Harmonic Silk Halo */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-1 rounded-full blur-2xl animate-ambient-breathe transition-opacity duration-700 ${
                  textVisible ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  background: `radial-gradient(circle at 42% 42%, ${ambientColor} 0%, rgba(${atmosphere.orb2Rgb}, 0.16) 46%, rgba(${atmosphere.surfaceRgb}, 0) 74%)`,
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
                  className="w-full h-full drop-shadow-[0_18px_38px_rgba(0,0,0,0.68)]"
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
              <p className="font-display-serif text-[16px] sm:text-[19px] lg:text-[20px] leading-[1.72] text-[rgb(var(--cb-ink2-rgb))] max-w-3xl">
                {meta.history}
              </p>
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
