'use client';

import React from 'react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { TechLogo } from '@/components/TechLogos';
import type {
  CourseLanguageId,
  CourseTrackMeta,
} from '@/data/beginnerCurriculum';

interface BeginnerFoundationHeroProps {
  meta: CourseTrackMeta;
  totalChapters: number;
  completedChapters: number;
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

export function BeginnerFoundationHero({
  meta,
  totalChapters,
  completedChapters,
}: BeginnerFoundationHeroProps) {
  const trackPct =
    totalChapters > 0
      ? Math.round((completedChapters / totalChapters) * 100)
      : 0;

  const ambientColor =
    TRACK_AMBIENT_GLOW[meta.id] || 'rgba(16, 185, 129, 0.15)';

  return (
    <ScrollReveal distancePx={12}>
      <section
        aria-label={`${meta.name} Foundation overview`}
        className="relative w-full bg-transparent"
      >
        {/* Subtle Architectural Dot-Grid Constellation across Right Banner Canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
            backgroundSize: '26px 26px',
            maskImage:
              'radial-gradient(ellipse 68% 85% at 72% 48%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0) 78%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 68% 85% at 72% 48%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0) 78%)',
          }}
        />

        {/* Secondary Breathing Ambient Drift on Right */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 right-4 w-[420px] h-[260px] rounded-full blur-3xl animate-ambient-breathe"
          style={{
            background: `radial-gradient(circle, ${ambientColor} 0%, rgba(0, 0, 0, 0) 72%)`,
          }}
        />

        <div className="relative z-10 px-2 sm:px-4 lg:px-5 pt-2 sm:pt-3 pb-6 sm:pb-8 space-y-6">
          {/* Headline Row + Live Track Progress */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <h1 className="font-display-serif text-4xl sm:text-5xl lg:text-[62px] font-normal tracking-[-0.015em] text-white leading-[1.04] text-balance">
              {meta.name} Foundation
            </h1>

            <div className="flex items-center gap-3 shrink-0 pt-2">
              <span className="text-xs font-medium text-[#9DA3AE] tabular-nums">
                <strong className="text-white font-semibold">
                  {completedChapters}/{totalChapters}
                </strong>{' '}
                done
              </span>
              <div className="w-24 h-1.5 rounded-full bg-white/[0.1] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#C8CCD4] via-white to-[#E2E6EE] transition-all duration-500 shadow-[0_0_12px_rgba(255,255,255,0.45)]"
                  style={{
                    width: `${Math.max(trackPct, completedChapters > 0 ? 8 : 0)}%`,
                  }}
                />
              </div>
              <span className="text-xs font-mono font-semibold text-white tabular-nums">
                {trackPct}%
              </span>
            </div>
          </div>

          {/* Large Borderless Animated Orbital Logo + Full-Width Narrative */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-11">
            <div className="group relative w-40 h-40 sm:w-48 sm:h-48 lg:w-56 lg:h-56 shrink-0 flex items-center justify-center">
              {/* Breathing Per-Track Ambient Halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 rounded-full blur-2xl animate-ambient-breathe group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle, ${ambientColor} 0%, rgba(0, 0, 0, 0) 70%)`,
                }}
              />

              {/* Outer Counter-Rotating Orbital Ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-1 rounded-full border border-dashed border-white/[0.09] animate-hero-orbit-reverse"
              >
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white/45 shadow-[0_0_8px_rgba(255,255,255,0.65)]" />
              </div>

              {/* Inner Rotating Orbital Ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-5 rounded-full border border-white/[0.08] animate-hero-orbit"
              >
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white/60 shadow-[0_0_10px_rgba(255,255,255,0.7)]" />
              </div>

              {/* Floating High-Resolution Borderless Emblem */}
              <div className="relative z-10 w-[72%] h-[72%] animate-hero-float transition-transform duration-300 group-hover:scale-[1.06]">
                <TechLogo
                  id={meta.logo}
                  className="w-full h-full drop-shadow-[0_18px_38px_rgba(0,0,0,0.8)]"
                />
              </div>
            </div>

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
