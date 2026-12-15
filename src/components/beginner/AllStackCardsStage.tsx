'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { TechLogo } from '@/components/TechLogos';
import {
  COURSE_TRACKS,
  type CourseLanguageId,
  getCourseModules,
} from '@/data/beginnerCurriculum';

interface AllStackCardsStageProps {
  completedCheckpoints: string[];
  onSelectLanguage: (lang: CourseLanguageId) => void;
}

interface SphereCardPalette {
  bg: string;
  border: string;
  ink: string;
  muted: string;
  pillBg: string;
}

// High-contrast studio tile palettes modeled after crisp colorful Gallery: Sphere cards on obsidian dark ground
const SPHERE_CARD_PALETTES: Record<CourseLanguageId, SphereCardPalette> = {
  java: {
    bg: '#F3C3A8',
    border: 'rgba(255, 255, 255, 0.35)',
    ink: '#17110E',
    muted: '#573E32',
    pillBg: 'rgba(23, 17, 14, 0.1)',
  },
  python: {
    bg: '#B5D7EE',
    border: 'rgba(255, 255, 255, 0.4)',
    ink: '#0D1924',
    muted: '#334E68',
    pillBg: 'rgba(13, 25, 36, 0.1)',
  },
  html: {
    bg: '#F5D4BC',
    border: 'rgba(255, 255, 255, 0.35)',
    ink: '#1A110C',
    muted: '#5D3C2A',
    pillBg: 'rgba(26, 17, 12, 0.1)',
  },
  css: {
    bg: '#C5DCF6',
    border: 'rgba(255, 255, 255, 0.4)',
    ink: '#0E1729',
    muted: '#374B73',
    pillBg: 'rgba(14, 23, 41, 0.1)',
  },
  javascript: {
    bg: '#1D1B16',
    border: 'rgba(242, 220, 30, 0.38)',
    ink: '#FAF5DF',
    muted: '#C8BFA2',
    pillBg: 'rgba(242, 220, 30, 0.14)',
  },
  sql: {
    bg: '#B8E3D8',
    border: 'rgba(255, 255, 255, 0.4)',
    ink: '#0B1D19',
    muted: '#2C564D',
    pillBg: 'rgba(11, 29, 25, 0.1)',
  },
  mysql: {
    bg: '#DCEFF3',
    border: 'rgba(0, 155, 181, 0.42)',
    ink: '#0A2128',
    muted: '#2C5A68',
    pillBg: 'rgba(10, 33, 40, 0.1)',
  },
  excel: {
    bg: '#CEEBD8',
    border: 'rgba(33, 163, 102, 0.42)',
    ink: '#0B2315',
    muted: '#26593C',
    pillBg: 'rgba(11, 35, 21, 0.1)',
  },
  react: {
    bg: '#121E2B',
    border: 'rgba(97, 218, 251, 0.38)',
    ink: '#ECFAFE',
    muted: '#9BC8D9',
    pillBg: 'rgba(97, 218, 251, 0.14)',
  },
  cpp: {
    bg: '#D5D0F0',
    border: 'rgba(255, 255, 255, 0.4)',
    ink: '#141126',
    muted: '#453D6E',
    pillBg: 'rgba(20, 17, 38, 0.1)',
  },
  c: {
    bg: '#C9D9ED',
    border: 'rgba(255, 255, 255, 0.4)',
    ink: '#101726',
    muted: '#3B4D6E',
    pillBg: 'rgba(16, 23, 38, 0.1)',
  },
};

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

function buildSphereUnits(count: number) {
  return Array.from({ length: count }, (_, i) => {
    // Distribute evenly across mid-latitudes (avoid exact poles so cards stay well framed)
    const y0 = 0.72 - (i / Math.max(1, count - 1)) * 1.44;
    const radial = Math.sqrt(Math.max(0, 1 - y0 * y0));
    const theta0 = i * GOLDEN_ANGLE;
    return {
      x0: Math.cos(theta0) * radial,
      y0,
      z0: Math.sin(theta0) * radial,
    };
  });
}

export function AllStackCardsStage({
  completedCheckpoints,
  onSelectLanguage,
}: AllStackCardsStageProps) {
  const [hoveredId, setHoveredId] = useState<CourseLanguageId | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Continuous 3D sphere angles & inertia velocities
  const yawRef = useRef(0.35);
  const pitchRef = useRef(-0.12);
  const yawVelRef = useRef(0.28);
  const pitchVelRef = useRef(0);
  const hoveredRef = useRef<CourseLanguageId | null>(null);
  const draggingRef = useRef(false);
  const lastPointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragDistanceRef = useRef(0);

  useEffect(() => {
    hoveredRef.current = hoveredId;
  }, [hoveredId]);

  const sphereUnits = useMemo(
    () => buildSphereUnits(COURSE_TRACKS.length),
    []
  );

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

  // 60fps 3D Sphere Animation Loop (zero React state re-renders)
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
      const stageW = stage ? stage.clientWidth : 1100;
      const stageH = stage ? stage.clientHeight : 680;
      const isCompact = stageW < 640;

      if (!prefersReduced && !draggingRef.current) {
        const cruiseVel = hoveredRef.current ? 0.04 : 0.28;
        yawVelRef.current +=
          (cruiseVel - yawVelRef.current) * Math.min(1, dt * 2.4);
        pitchVelRef.current *= Math.pow(0.06, dt);

        yawRef.current += yawVelRef.current * dt;
        pitchRef.current = Math.max(
          -0.65,
          Math.min(0.65, pitchRef.current + pitchVelRef.current * dt)
        );
      }

      const cosYaw = Math.cos(yawRef.current);
      const sinYaw = Math.sin(yawRef.current);
      const cosPitch = Math.cos(pitchRef.current);
      const sinPitch = Math.sin(pitchRef.current);

      // Generous sphere radius sized cleanly to desktop canvas & 390px mobile
      const radius = isCompact
        ? Math.max(115, Math.min(142, stageW * 0.34, stageH * 0.25))
        : Math.max(210, Math.min(285, stageW * 0.24, stageH * 0.37));

      COURSE_TRACKS.forEach((track, i) => {
        const el = cardRefs.current[track.id];
        if (!el) return;

        const u = sphereUnits[i];

        // 1. Rotate unit normal around world Y (yaw)
        const x1 = u.x0 * cosYaw + u.z0 * sinYaw;
        const z1 = -u.x0 * sinYaw + u.z0 * cosYaw;
        const y1 = u.y0;

        // 2. Tilt unit normal around world X (pitch)
        const y2 = y1 * cosPitch - z1 * sinPitch;
        const z2 = y1 * sinPitch + z1 * cosPitch;
        const x2 = x1;

        // Position directly on the 3D sphere shell
        const xPx = x2 * radius;
        const yPx = y2 * radius;
        const zPx = z2 * radius;

        // Orient card radially outward from sphere center along normal (x2, y2, z2)
        const rotYDeg = (Math.atan2(x2, z2) * 180) / Math.PI;
        const rotXDeg = (-Math.asin(Math.max(-1, Math.min(1, y2))) * 180) / Math.PI;

        const depthNorm = (z2 + 1) / 2; // 0 (far back) -> 1 (front center)
        const isHovered = hoveredRef.current === track.id;

        const scale = isHovered ? 1.08 : 0.92 + depthNorm * 0.14;
        const brightness = isHovered ? 1.04 : 0.44 + depthNorm * 0.56;
        const opacity = isHovered ? 1 : 0.52 + depthNorm * 0.48;
        const blurPx =
          isHovered || prefersReduced || depthNorm > 0.45
            ? 0
            : (0.45 - depthNorm) * 4.5;

        el.style.transform = `perspective(1050px) translate3d(${xPx.toFixed(
          1
        )}px, ${yPx.toFixed(1)}px, ${zPx.toFixed(1)}px) rotateY(${rotYDeg.toFixed(
          1
        )}deg) rotateX(${rotXDeg.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.filter =
          blurPx > 0.15
            ? `brightness(${brightness.toFixed(2)}) blur(${blurPx.toFixed(2)}px)`
            : `brightness(${brightness.toFixed(2)})`;
        el.style.zIndex = isHovered
          ? '120'
          : String(Math.round(10 + depthNorm * 90));
      });

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [sphereUnits]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    dragDistanceRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastPointerRef.current.x;
    const dy = e.clientY - lastPointerRef.current.y;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    dragDistanceRef.current += Math.hypot(dx, dy);

    yawRef.current += dx * 0.0075;
    pitchRef.current = Math.max(
      -0.65,
      Math.min(0.65, pitchRef.current - dy * 0.0065)
    );
    yawVelRef.current = dx * 0.12;
    pitchVelRef.current = -dy * 0.1;
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const primary = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    yawRef.current += primary * 0.003;
    yawVelRef.current = primary * 0.015;
  };

  return (
    <div
      ref={stageRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onWheel={handleWheel}
      aria-label="3D Sphere stack selector"
      className="relative w-full h-[580px] sm:h-[660px] lg:h-[calc(100dvh-74px)] lg:min-h-[620px] flex items-center justify-center overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing"
    >
      <div className="relative w-full h-full flex items-center justify-center">
        {COURSE_TRACKS.map((track) => {
          const pal = SPHERE_CARD_PALETTES[track.id];
          const stats = chapterProgress[track.id] || { done: 0, total: 0 };

          return (
            <button
              key={track.id}
              ref={(el) => {
                cardRefs.current[track.id] = el;
              }}
              type="button"
              onMouseEnter={() => setHoveredId(track.id)}
              onMouseLeave={() =>
                setHoveredId((prev) => (prev === track.id ? null : prev))
              }
              onFocus={() => setHoveredId(track.id)}
              onBlur={() =>
                setHoveredId((prev) => (prev === track.id ? null : prev))
              }
              onClick={() => {
                if (dragDistanceRef.current > 6) return;
                onSelectLanguage(track.id);
              }}
              aria-label={`Open ${track.name}`}
              style={{
                backgroundColor: pal.bg,
                borderColor: pal.border,
                color: pal.ink,
                backfaceVisibility: 'visible',
              }}
              className="group absolute w-[134px] h-[174px] sm:w-[176px] sm:h-[228px] lg:w-[208px] lg:h-[270px] rounded-2xl border p-3.5 sm:p-5 flex flex-col justify-between text-left shadow-[0_22px_52px_rgba(0,0,0,0.68)] cursor-pointer will-change-transform"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-mono font-semibold tabular-nums"
                  style={{ backgroundColor: pal.pillBg, color: pal.ink }}
                >
                  {stats.done}/{stats.total} ch
                </span>
              </div>

              <div className="flex-1 flex items-center justify-center py-2">
                <div className="w-16 h-16 sm:w-22 sm:h-22 lg:w-28 lg:h-28 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                  <TechLogo id={track.logo} className="w-full h-full" />
                </div>
              </div>

              <div className="flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <h2
                    className="text-sm sm:text-base lg:text-lg font-bold tracking-tight truncate"
                    style={{ color: pal.ink }}
                  >
                    {track.name}
                  </h2>
                  <p
                    className="text-[10px] sm:text-[11px] font-medium truncate"
                    style={{ color: pal.muted }}
                  >
                    {track.shortLabel} Track
                  </p>
                </div>

                <ArrowRight
                  className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                  style={{ color: pal.ink }}
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
