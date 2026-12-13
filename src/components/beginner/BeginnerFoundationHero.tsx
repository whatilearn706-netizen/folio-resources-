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

export const TRACK_AMBIENT_GLOW: Record<CourseLanguageId, string> = {
  // Pantone 187 Ruby Crimson & 7524 Terracotta Roasted Clay blend for Java
  java: 'rgba(175, 30, 45, 0.22)',
  python: 'rgba(56, 189, 248, 0.16)',
  html: 'rgba(249, 115, 22, 0.17)',
  css: 'rgba(59, 130, 246, 0.17)',
  javascript: 'rgba(234, 179, 8, 0.15)',
  'sql-mysql': 'rgba(16, 185, 129, 0.16)',
  react: 'rgba(6, 182, 212, 0.17)',
  cpp: 'rgba(99, 102, 241, 0.17)',
  c: 'rgba(148, 163, 184, 0.16)',
};

export function BeginnerFoundationHero({ meta }: BeginnerFoundationHeroProps) {
  const ambientColor =
    TRACK_AMBIENT_GLOW[meta.id] || 'rgba(16, 185, 129, 0.15)';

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
        {/* Banner-scoped Cinematic Java Intro (Image 2 region only, zero full-page blocker) */}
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
              className={`font-display-serif text-4xl sm:text-5xl lg:text-[62px] font-normal tracking-[-0.015em] leading-[1.04] text-balance transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                meta.id === 'java' ? 'text-[#EDE6DD]' : 'text-white'
              } ${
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
                className="mt-2 w-8 h-8 rounded-full border border-[#BC6C4F]/25 bg-[#441E1C]/25 hover:bg-[#AF1E2D]/25 hover:border-[#BC6C4F]/50 text-[#99897C] hover:text-[#FEF0D8] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Large Borderless Emblem (left slot) + Full-Width Narrative */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-11">
            <div className="group relative w-40 h-40 sm:w-48 sm:h-48 lg:w-56 lg:h-56 shrink-0 flex items-center justify-center">
              {/* Breathing Per-Track Ambient Halo */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-2 rounded-full blur-2xl animate-ambient-breathe transition-opacity duration-700 ${
                  textVisible ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  background:
                    meta.id === 'java'
                      ? 'radial-gradient(circle, rgba(175, 30, 45, 0.24) 0%, rgba(188, 108, 79, 0.12) 45%, rgba(0, 0, 0, 0) 72%)'
                      : `radial-gradient(circle, ${ambientColor} 0%, rgba(0, 0, 0, 0) 70%)`,
                }}
              />

              {/* Settled Left Emblem Slot (exact bounding target for flip-left glide) */}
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
                  className="w-full h-full drop-shadow-[0_18px_38px_rgba(0,0,0,0.8)]"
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
              <p
                className={`font-display-serif text-[16px] sm:text-[19px] lg:text-[20px] leading-[1.72] max-w-3xl ${
                  meta.id === 'java' ? 'text-[#D6CCC0]' : 'text-[#D4D8DF]'
                }`}
              >
                {meta.history}
              </p>
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
