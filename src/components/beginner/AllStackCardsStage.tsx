'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { TechLogo } from '@/components/TechLogos';
import {
  COURSE_TRACKS,
  type CourseLanguageId,
  type CourseTrackMeta,
  getCourseModules,
} from '@/data/beginnerCurriculum';

interface AllStackCardsStageProps {
  completedCheckpoints: string[];
  onSelectLanguage: (lang: CourseLanguageId) => void;
}

interface OrbitPalette {
  bgGradient: string;
  borderRgba: string;
  glowRgb: string;
  pillBg: string;
  inkClass: string;
  mutedClass: string;
}

const ORBIT_CARD_PALETTES: Record<CourseLanguageId, OrbitPalette> = {
  java: {
    bgGradient: 'linear-gradient(155deg, #2C1512 0%, #170C0B 100%)',
    borderRgba: 'rgba(248, 152, 32, 0.42)',
    glowRgb: '248, 152, 32',
    pillBg: 'rgba(248, 152, 32, 0.16)',
    inkClass: 'text-[#FDF4EE]',
    mutedClass: 'text-[#E3B8A8]',
  },
  python: {
    bgGradient: 'linear-gradient(155deg, #101E2E 0%, #0A111A 100%)',
    borderRgba: 'rgba(90, 159, 212, 0.45)',
    glowRgb: '90, 159, 212',
    pillBg: 'rgba(90, 159, 212, 0.18)',
    inkClass: 'text-[#EEF5FC]',
    mutedClass: 'text-[#9CC2E4]',
  },
  html: {
    bgGradient: 'linear-gradient(155deg, #2A160E 0%, #160C08 100%)',
    borderRgba: 'rgba(239, 101, 42, 0.45)',
    glowRgb: '239, 101, 42',
    pillBg: 'rgba(239, 101, 42, 0.16)',
    inkClass: 'text-[#FEF3EE]',
    mutedClass: 'text-[#E2B099]',
  },
  css: {
    bgGradient: 'linear-gradient(155deg, #121B32 0%, #0B101E 100%)',
    borderRgba: 'rgba(86, 126, 212, 0.45)',
    glowRgb: '86, 126, 212',
    pillBg: 'rgba(86, 126, 212, 0.18)',
    inkClass: 'text-[#F0F4FE]',
    mutedClass: 'text-[#A2B8EC]',
  },
  javascript: {
    bgGradient: 'linear-gradient(155deg, #27210E 0%, #151208 100%)',
    borderRgba: 'rgba(234, 192, 68, 0.45)',
    glowRgb: '234, 192, 68',
    pillBg: 'rgba(234, 192, 68, 0.16)',
    inkClass: 'text-[#FCF8EA]',
    mutedClass: 'text-[#DACA8A]',
  },
  'sql-mysql': {
    bgGradient: 'linear-gradient(155deg, #0E2320 0%, #081312 100%)',
    borderRgba: 'rgba(56, 189, 174, 0.45)',
    glowRgb: '56, 189, 174',
    pillBg: 'rgba(56, 189, 174, 0.16)',
    inkClass: 'text-[#ECFAF8]',
    mutedClass: 'text-[#8FD1C7]',
  },
  react: {
    bgGradient: 'linear-gradient(155deg, #10202C 0%, #0A131A 100%)',
    borderRgba: 'rgba(72, 188, 224, 0.45)',
    glowRgb: '72, 188, 224',
    pillBg: 'rgba(72, 188, 224, 0.18)',
    inkClass: 'text-[#EDF9FD]',
    mutedClass: 'text-[#97CFE0]',
  },
  cpp: {
    bgGradient: 'linear-gradient(155deg, #1C1630 0%, #100C1C 100%)',
    borderRgba: 'rgba(148, 118, 232, 0.45)',
    glowRgb: '148, 118, 232',
    pillBg: 'rgba(148, 118, 232, 0.18)',
    inkClass: 'text-[#F3F0FE]',
    mutedClass: 'text-[#B8A6E8]',
  },
  c: {
    bgGradient: 'linear-gradient(155deg, #141D2A 0%, #0B1018 100%)',
    borderRgba: 'rgba(116, 152, 206, 0.45)',
    glowRgb: '116, 152, 206',
    pillBg: 'rgba(116, 152, 206, 0.18)',
    inkClass: 'text-[#EFF4FB]',
    mutedClass: 'text-[#9FB6DA]',
  },
};

// Base spherical coordinates for the 8 peripheral cards orbiting around the center hero card
const ORBIT_SLOTS = [
  { baseAngle: 0.25, elev: 0.72 },
  { baseAngle: 1.05, elev: -0.68 },
  { baseAngle: 1.82, elev: 0.48 },
  { baseAngle: 2.62, elev: -0.78 },
  { baseAngle: 3.38, elev: 0.76 },
  { baseAngle: 4.18, elev: -0.52 },
  { baseAngle: 4.95, elev: 0.65 },
  { baseAngle: 5.75, elev: -0.72 },
];

export function AllStackCardsStage({
  completedCheckpoints,
  onSelectLanguage,
}: AllStackCardsStageProps) {
  const [centerIndex, setCenterIndex] = useState(0);
  const [hoveredId, setHoveredId] = useState<CourseLanguageId | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const orbitNodeRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Continuous spherical orbit state (zero React re-renders per frame)
  const yawRef = useRef(0);
  const yawVelRef = useRef(0.32); // Smooth continuous angular speed (rad/sec)
  const hoveredRef = useRef<CourseLanguageId | null>(null);
  const draggingRef = useRef(false);
  const lastPointerXRef = useRef(0);
  const dragDistanceRef = useRef(0);

  useEffect(() => {
    hoveredRef.current = hoveredId;
  }, [hoveredId]);

  const chapterProgress = useMemo(() => {
    const map: Record<string, { done: number; total: number }> = {};
    COURSE_TRACKS.forEach((t) => {
      const mods = getCourseModules(t.id);
      const done = mods.filter((m) =>
        m.videoCheckpoints.every((cp) => completedCheckpoints.includes(cp.id))
      ).length;
      map[t.id] = { done, total: mods.length };
    });
    return map;
  }, [completedCheckpoints]);

  const centerTrack: CourseTrackMeta = COURSE_TRACKS[centerIndex] || COURSE_TRACKS[0];
  const orbitingTracks = useMemo(
    () => COURSE_TRACKS.filter((_, idx) => idx !== centerIndex),
    [centerIndex]
  );

  // Subtle periodic spotlight rotation when idle (paused while hovering/dragging)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      if (!hoveredRef.current && !draggingRef.current) {
        setCenterIndex((prev) => (prev + 1) % COURSE_TRACKS.length);
      }
    }, 5200);

    return () => window.clearInterval(timer);
  }, []);

  // 60fps 3D Spherical Orbit Loop (inspired by the abcde recording)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let lastNow = performance.now();

    const frame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.004, (now - lastNow) / 1000));
      lastNow = now;

      const stage = stageRef.current;
      const stageW = stage ? stage.clientWidth : 1000;
      const stageH = stage ? stage.clientHeight : 600;

      // Gently cruise or damp back toward natural ambient speed
      if (!prefersReduced && !draggingRef.current) {
        const targetVel = hoveredRef.current ? 0.04 : 0.34;
        yawVelRef.current += (targetVel - yawVelRef.current) * Math.min(1, dt * 4);
        yawRef.current += yawVelRef.current * dt;
      }

      const yaw = yawRef.current;
      const tiltPitch = Math.sin(yaw * 0.45) * 0.16;

      // Responsive orbital radii sized generously for desktop canvas & clean mobile fit
      const isCompact = stageW < 640;
      const radiusX = isCompact
        ? Math.max(120, Math.min(155, stageW * 0.34))
        : Math.max(290, Math.min(480, stageW * 0.36));
      const radiusY = isCompact
        ? Math.max(170, Math.min(220, stageH * 0.34))
        : Math.max(210, Math.min(285, stageH * 0.36));

      orbitingTracks.forEach((track, i) => {
        const el = orbitNodeRefs.current[track.id];
        if (!el) return;

        const slot = ORBIT_SLOTS[i % ORBIT_SLOTS.length];
        const theta = slot.baseAngle + yaw;
        const elev = slot.elev + tiltPitch;

        const cosElev = Math.cos(elev);
        const rawX = Math.sin(theta) * cosElev;
        const rawZ = Math.cos(theta) * cosElev; // -1 (back) to +1 (front)
        const rawY = Math.sin(elev);

        const xPx = rawX * radiusX;
        const yPx = rawY * radiusY;

        const depthNorm = (rawZ + 1) / 2; // 0 (back) -> 1 (front)
        const isCardHovered = hoveredRef.current === track.id;

        const baseScale = 0.72 + depthNorm * 0.28;
        const scale = isCardHovered ? Math.max(baseScale, 1.04) : baseScale;
        const blurPx = isCardHovered || prefersReduced ? 0 : Math.max(0, (1 - depthNorm) * 4.5);
        const opacity = isCardHovered ? 1 : 0.42 + depthNorm * 0.52;

        // Perspective tilt tangentially along sphere curvature
        const rotYDeg = -rawX * 36;
        const rotXDeg = rawY * 24;

        el.style.transform = `translate3d(${xPx.toFixed(1)}px, ${yPx.toFixed(1)}px, 0px) perspective(1100px) rotateY(${rotYDeg.toFixed(1)}deg) rotateX(${rotXDeg.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        el.style.filter = blurPx > 0.15 ? `blur(${blurPx.toFixed(2)}px)` : 'none';
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = isCardHovered
          ? '45'
          : String(Math.round(8 + depthNorm * 16));
      });

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [orbitingTracks]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    draggingRef.current = true;
    lastPointerXRef.current = e.clientX;
    dragDistanceRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastPointerXRef.current;
    lastPointerXRef.current = e.clientX;
    dragDistanceRef.current += Math.abs(dx);
    yawRef.current += dx * 0.008;
    yawVelRef.current = dx * 0.08;
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    yawRef.current += delta * 0.0025;
  };

  const centerPalette = ORBIT_CARD_PALETTES[centerTrack.id];
  const centerStats = chapterProgress[centerTrack.id] || { done: 0, total: 0 };

  return (
    <div
      ref={stageRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onWheel={handleWheel}
      aria-label="All stack interactive 3D language showcase"
      className="relative w-full h-[580px] sm:h-[660px] lg:h-[calc(100dvh-74px)] lg:min-h-[620px] flex items-center justify-center overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing"
    >
      {/* Subtle Radial Focus Glow Behind Center Hero Card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[320px] h-[320px] sm:w-[440px] sm:h-[440px] rounded-full transition-colors duration-700"
        style={{
          background: `radial-gradient(circle, rgba(${centerPalette.glowRgb}, 0.22) 0%, rgba(13,13,15,0) 70%)`,
        }}
      />

      {/* ORBITING PERIPHERAL CARDS (8 Tracks Floating on 3D Spherical Halo) */}
      {orbitingTracks.map((track) => {
        const pal = ORBIT_CARD_PALETTES[track.id];
        const stats = chapterProgress[track.id] || { done: 0, total: 0 };

        return (
          <button
            key={track.id}
            ref={(el) => {
              orbitNodeRefs.current[track.id] = el;
            }}
            type="button"
            onMouseEnter={() => setHoveredId(track.id)}
            onMouseLeave={() => setHoveredId((prev) => (prev === track.id ? null : prev))}
            onFocus={() => setHoveredId(track.id)}
            onBlur={() => setHoveredId((prev) => (prev === track.id ? null : prev))}
            onClick={() => {
              if (dragDistanceRef.current > 8) return;
              onSelectLanguage(track.id);
            }}
            aria-label={`Open ${track.name}`}
            style={{
              background: pal.bgGradient,
              borderColor: pal.borderRgba,
            }}
            className="absolute w-32 h-44 sm:w-40 sm:h-52 lg:w-44 lg:h-56 rounded-2xl border p-4 flex flex-col justify-between text-left shadow-[0_18px_40px_rgba(0,0,0,0.65)] transition-[border-color,box-shadow] duration-200 cursor-pointer will-change-transform"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold tabular-nums"
                style={{ backgroundColor: pal.pillBg }}
              >
                <span className={pal.inkClass}>
                  {stats.done}/{stats.total}
                </span>
              </span>
            </div>

            <div className="flex-1 flex items-center justify-center py-2">
              <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center">
                <TechLogo id={track.logo} className="w-full h-full" />
              </div>
            </div>

            <div className="space-y-0.5">
              <p className={`text-sm sm:text-base font-bold tracking-tight truncate ${pal.inkClass}`}>
                {track.name}
              </p>
              <p className={`text-[10px] sm:text-[11px] font-medium truncate ${pal.mutedClass}`}>
                Open →
              </p>
            </div>
          </button>
        );
      })}

      {/* CENTER SPOTLIGHT HERO CARD (Sharp Foreground Focal Card) */}
      <button
        key={centerTrack.id}
        type="button"
        onClick={() => {
          if (dragDistanceRef.current > 8) return;
          onSelectLanguage(centerTrack.id);
        }}
        aria-label={`Open ${centerTrack.name} track`}
        style={{
          background: centerPalette.bgGradient,
          borderColor: centerPalette.borderRgba,
        }}
        className="group relative z-30 w-56 h-[300px] sm:w-64 sm:h-[348px] lg:w-[290px] lg:h-[388px] rounded-3xl border p-6 sm:p-7 flex flex-col justify-between text-left shadow-[0_28px_72px_rgba(0,0,0,0.85)] transition-transform duration-300 ease-out hover:scale-[1.03] cursor-pointer"
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold tabular-nums ${centerPalette.inkClass}`}
            style={{ backgroundColor: centerPalette.pillBg }}
          >
            {centerStats.done}/{centerStats.total} ch
          </span>

          <span
            className={`text-[11px] font-medium ${centerPalette.mutedClass}`}
          >
            All Stack
          </span>
        </div>

        <div className="flex-1 flex items-center justify-center py-4">
          <div className="w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36 flex items-center justify-center transition-transform duration-300 ease-out group-hover:scale-105">
            <TechLogo id={centerTrack.logo} className="w-full h-full" />
          </div>
        </div>

        <div className="space-y-2">
          <div>
            <h2
              className={`text-xl sm:text-2xl font-bold tracking-tight ${centerPalette.inkClass}`}
            >
              {centerTrack.name}
            </h2>
            <p
              className={`text-xs sm:text-[13px] mt-0.5 line-clamp-2 leading-snug ${centerPalette.mutedClass}`}
            >
              {centerTrack.subtitle}
            </p>
          </div>

          <div
            className={`pt-2.5 border-t border-white/[0.1] flex items-center justify-between text-xs font-semibold ${centerPalette.inkClass}`}
          >
            <span>Open {centerTrack.shortLabel}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </div>
        </div>
      </button>

      {/* Subtle Bottom Orbital Controls (< Cycle Spotlight >) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 rounded-full bg-[rgba(var(--cb-card-rgb),0.82)] backdrop-blur-md border border-[rgba(var(--cb-ink-rgb),0.12)] px-2 py-1">
        <button
          type="button"
          onClick={() => {
            yawRef.current -= 0.7;
            setCenterIndex(
              (prev) => (prev - 1 + COURSE_TRACKS.length) % COURSE_TRACKS.length
            );
          }}
          aria-label="Previous language card"
          className="w-7 h-7 rounded-full hover:bg-[rgba(var(--cb-ink-rgb),0.1)] text-[rgb(var(--cb-ink2-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <span className="px-2 text-[11px] font-mono text-[rgb(var(--cb-ink2-rgb))] tabular-nums">
          {centerIndex + 1} / {COURSE_TRACKS.length}
        </span>

        <button
          type="button"
          onClick={() => {
            yawRef.current += 0.7;
            setCenterIndex((prev) => (prev + 1) % COURSE_TRACKS.length);
          }}
          aria-label="Next language card"
          className="w-7 h-7 rounded-full hover:bg-[rgba(var(--cb-ink-rgb),0.1)] text-[rgb(var(--cb-ink2-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
