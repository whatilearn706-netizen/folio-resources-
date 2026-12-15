'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { TechLogo } from '@/components/TechLogos';
import {
  COURSE_TRACKS,
  type CourseLanguageId,
  type CourseTrackMeta,
  getCourseModules,
} from '@/data/beginnerCurriculum';
import { getTrackAtmosphere, getTrackCssVars } from '@/lib/trackAccent';

interface AllStackCardsStageProps {
  completedCheckpoints: string[];
  onSelectLanguage: (lang: CourseLanguageId) => void;
}

interface MotionBlurSpringCardProps {
  track: CourseTrackMeta;
  index: number;
  replayToken: number;
  doneChapters: number;
  totalChapters: number;
  onSelect: (lang: CourseLanguageId) => void;
}

/**
 * Spring-driven card entrance with velocity-coupled horizontal directional
 * motion blur (SVG feGaussianBlur stdDeviation="dx 0"), reproducing a
 * Motion+ motionBlur spring shader without external dependencies.
 */
function MotionBlurSpringCard({
  track,
  index,
  replayToken,
  doneChapters,
  totalChapters,
  onSelect,
}: MotionBlurSpringCardProps) {
  const reactId = useId().replace(/:/g, '');
  const filterId = `mb-${track.id}-${reactId}`;
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const blurNodeRef = useRef<SVGFEGaussianBlurElement | null>(null);
  const [settled, setSettled] = useState(false);

  const atmosphere = getTrackAtmosphere(track.id);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      el.style.transform = 'translate3d(0px, 0px, 0px)';
      el.style.opacity = '1';
      el.style.filter = 'none';
      blurNodeRef.current?.setAttribute('stdDeviation', '0 0');
      setSettled(true);
      return;
    }

    setSettled(false);
    // Start offset horizontally (matching a spring x-axis sweep)
    let x = -240;
    let v = 0;
    const stiffness = 210;
    const damping = 21;
    const mass = 1;
    const delayMs = index * 55;

    el.style.opacity = '0';
    el.style.transform = `translate3d(${x}px, 0px, 0px)`;
    el.style.filter = `url(#${filterId})`;
    blurNodeRef.current?.setAttribute('stdDeviation', '10 0');

    let rafId = 0;
    let startAt: number | null = null;
    let lastTime = 0;

    const step = (now: number) => {
      if (startAt === null) {
        startAt = now;
        lastTime = now;
      }

      if (now - startAt < delayMs) {
        rafId = window.requestAnimationFrame(step);
        return;
      }

      const dt = Math.min(0.032, Math.max(0.004, (now - lastTime) / 1000));
      lastTime = now;

      // Hooke's law underdamped spring toward target x = 0
      const force = -stiffness * x - damping * v;
      const accel = force / mass;
      v += accel * dt;
      x += v * dt;

      const speed = Math.abs(v);
      const blurX = Math.min(18, speed * 0.014);
      const progressOpacity = Math.min(1, 1 - Math.abs(x) / 280);

      el.style.opacity = String(Math.max(0.15, progressOpacity));
      el.style.transform = `translate3d(${x.toFixed(2)}px, 0px, 0px)`;
      blurNodeRef.current?.setAttribute(
        'stdDeviation',
        `${blurX.toFixed(2)} 0`
      );

      if (Math.abs(x) < 0.35 && speed < 4) {
        el.style.transform = 'translate3d(0px, 0px, 0px)';
        el.style.opacity = '1';
        el.style.filter = 'none';
        blurNodeRef.current?.setAttribute('stdDeviation', '0 0');
        setSettled(true);
        return;
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [filterId, index, replayToken]);

  return (
    <div style={getTrackCssVars(atmosphere)} className="relative">
      <svg aria-hidden="true" className="absolute w-0 h-0 pointer-events-none">
        <defs>
          <filter
            id={filterId}
            x="-25%"
            y="-10%"
            width="150%"
            height="120%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur
              ref={blurNodeRef}
              in="SourceGraphic"
              stdDeviation="0 0"
            />
          </filter>
        </defs>
      </svg>

      <button
        ref={cardRef}
        type="button"
        onClick={() => onSelect(track.id)}
        className={`group w-full h-full text-left rounded-2xl bg-[rgb(var(--cb-card-rgb))] border border-[rgba(var(--cb-ink-rgb),0.1)] hover:border-[rgba(var(--cb-accent-bright-rgb),0.55)] hover:bg-[rgb(var(--cb-elevated-rgb))] p-5 flex flex-col justify-between gap-5 transition-colors cursor-pointer ${
          settled ? 'will-change-auto' : 'will-change-transform'
        }`}
      >
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="w-12 h-12 rounded-xl bg-[rgb(var(--cb-canvas-rgb))] border border-[rgba(var(--cb-ink-rgb),0.1)] p-2 flex items-center justify-center shrink-0">
              <TechLogo id={track.logo} className="w-full h-full" />
            </div>

            <span className="text-[11px] font-mono font-medium text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums pt-0.5">
              {doneChapters}/{totalChapters} ch
            </span>
          </div>

          <div className="space-y-1">
            <h2 className="text-base sm:text-lg font-bold tracking-tight text-[rgb(var(--cb-ink-rgb))]">
              {track.name}
            </h2>
            <p className="text-xs text-[rgb(var(--cb-ink-muted-rgb))] leading-relaxed">
              {track.subtitle}
            </p>
          </div>
        </div>

        <div className="pt-3 border-t border-[rgba(var(--cb-ink-rgb),0.08)] flex items-center justify-between text-xs font-semibold text-[rgb(var(--cb-ink2-rgb))] group-hover:text-[rgb(var(--cb-ink-rgb))] transition-colors">
          <span>Open {track.shortLabel}</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </div>
      </button>
    </div>
  );
}

export function AllStackCardsStage({
  completedCheckpoints,
  onSelectLanguage,
}: AllStackCardsStageProps) {
  const [replayToken, setReplayToken] = useState(0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[rgb(var(--cb-ink-muted-rgb))]">
            All Stack
          </p>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[rgb(var(--cb-ink-rgb))]">
            Choose a Language
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setReplayToken((t) => t + 1)}
          className="inline-flex items-center gap-1.5 rounded-full bg-[rgb(var(--cb-card-rgb))] hover:bg-[rgb(var(--cb-elevated-rgb))] border border-[rgba(var(--cb-ink-rgb),0.12)] px-3 py-1.5 text-xs font-medium text-[rgb(var(--cb-ink2-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Replay Motion</span>
        </button>
      </div>

      <div
        aria-label="All stack language cards"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch"
      >
        {COURSE_TRACKS.map((track, idx) => {
          const mods = getCourseModules(track.id);
          const doneChapters = mods.filter((m) =>
            m.videoCheckpoints.every((cp) => completedCheckpoints.includes(cp.id))
          ).length;

          return (
            <MotionBlurSpringCard
              key={track.id}
              track={track}
              index={idx}
              replayToken={replayToken}
              doneChapters={doneChapters}
              totalChapters={mods.length}
              onSelect={onSelectLanguage}
            />
          );
        })}
      </div>
    </div>
  );
}
