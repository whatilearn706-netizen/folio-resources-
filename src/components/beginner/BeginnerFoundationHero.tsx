'use client';

import React from 'react';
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
  java: 'rgba(234, 88, 12, 0.17)',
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

  return (
    <ScrollReveal key={meta.id} distancePx={12}>
      <section
        aria-label={`${meta.name} Foundation overview`}
        className="relative w-full bg-transparent"
      >
        <div className="relative z-10 px-2 sm:px-4 lg:px-5 pt-2 sm:pt-3 pb-6 sm:pb-8 space-y-6">
          {/* Editorial Serif Headline */}
          <h1 className="font-display-serif text-4xl sm:text-5xl lg:text-[62px] font-normal tracking-[-0.015em] text-white leading-[1.04] text-balance">
            {meta.name} Foundation
          </h1>

          {/* Large Borderless Emblem / Cinematic Java Stage + Full-Width Narrative */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10">
            {meta.id === 'java' ? (
              <JavaCinematicBanner />
            ) : (
              <div className="group relative w-40 h-40 sm:w-48 sm:h-48 lg:w-56 lg:h-56 shrink-0 flex items-center justify-center">
                {/* Breathing Per-Track Ambient Halo */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2 rounded-full blur-2xl animate-ambient-breathe group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle, ${ambientColor} 0%, rgba(0, 0, 0, 0) 70%)`,
                  }}
                />

                {/* High-Resolution Borderless Emblem */}
                <div className="relative z-10 w-[76%] h-[76%] transition-transform duration-300 group-hover:scale-[1.05] animate-hero-float">
                  <TechLogo
                    id={meta.logo}
                    animated
                    className="w-full h-full drop-shadow-[0_18px_38px_rgba(0,0,0,0.8)]"
                  />
                </div>
              </div>
            )}

            <div className="min-w-0 flex-1">
              <p className="font-display-serif text-[16px] sm:text-[19px] lg:text-[20px] leading-[1.72] text-[#D4D8DF] max-w-3xl">
                {meta.history}
              </p>
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
