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

const TRACK_AMBIENT_GLOW: Record<CourseLanguageId, string> = {
  java: 'rgba(234, 88, 12, 0.14)',
  python: 'rgba(56, 189, 248, 0.13)',
  html: 'rgba(249, 115, 22, 0.14)',
  css: 'rgba(59, 130, 246, 0.14)',
  javascript: 'rgba(234, 179, 8, 0.13)',
  'sql-mysql': 'rgba(16, 185, 129, 0.14)',
  react: 'rgba(6, 182, 212, 0.14)',
  cpp: 'rgba(99, 102, 241, 0.14)',
  c: 'rgba(148, 163, 184, 0.14)',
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
    TRACK_AMBIENT_GLOW[meta.id] || 'rgba(16, 185, 129, 0.13)';

  return (
    <ScrollReveal distancePx={12}>
      <section
        aria-label={`${meta.name} Foundation overview`}
        className="relative w-full rounded-[24px] bg-[#0A0A0E] border border-white/[0.1] shadow-[0_24px_60px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.09)] overflow-hidden"
      >
        {/* Subtle Per-Track Editorial Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-16 w-[480px] h-[360px] rounded-full blur-3xl opacity-80"
          style={{
            background: `radial-gradient(circle, ${ambientColor} 0%, rgba(10, 10, 14, 0) 72%)`,
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-8 w-[380px] h-[260px] rounded-full blur-3xl opacity-55"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 255, 255, 0.06) 0%, rgba(10, 10, 14, 0) 70%)',
          }}
        />

        <div className="relative z-10 p-7 sm:p-9 lg:p-11 space-y-6">
          {/* Headline Row + Live Track Progress */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <h1 className="font-display-serif text-4xl sm:text-5xl lg:text-[60px] font-normal tracking-[-0.015em] text-white leading-[1.04] text-balance">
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
                  className="h-full rounded-full bg-gradient-to-r from-[#C8CCD4] to-white transition-all duration-500"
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

          {/* Signature Emblem Frame + Full-Width Narrative */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-9">
            <div className="w-28 h-28 sm:w-36 sm:h-36 lg:w-40 lg:h-40 rounded-2xl bg-[#040406] border border-white/[0.1] shadow-[0_18px_40px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.08)] shrink-0 flex items-center justify-center p-5 sm:p-6">
              <TechLogo id={meta.logo} className="w-full h-full" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="font-display-serif text-[16px] sm:text-[19px] lg:text-[20px] leading-[1.7] text-[#D4D8DF] max-w-3xl">
                {meta.history}
              </p>
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
