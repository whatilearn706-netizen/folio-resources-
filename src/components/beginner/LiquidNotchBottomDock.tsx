'use client';

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { CalendarClock, ChevronDown, Home } from 'lucide-react';
import { TechLogo } from '@/components/TechLogos';
import { COURSE_TRACKS, type CourseLanguageId } from '@/data/beginnerCurriculum';
import type { LanguageEntrySection } from '@/components/beginner/LanguagePickerStage';

interface LiquidNotchBottomDockProps {
  selectedLanguage: CourseLanguageId | null;
  isDashboardActive: boolean;
  activeSection: LanguageEntrySection;
  bottomDockOpen: boolean;
  onSetBottomDockOpen: (open: boolean) => void;
  onBackToOverview: () => void;
  onSelectLanguage: (
    lang: CourseLanguageId,
    section: LanguageEntrySection
  ) => void;
  onOpenPlanner: () => void;
  trackProgressMap: Record<string, { done: number; total: number }>;
  overallStrength: { done: number; total: number };
  currentStreak: number;
  showRailTooltip: (
    e: React.MouseEvent<HTMLElement> | React.FocusEvent<HTMLElement>,
    label: string,
    meta?: string
  ) => void;
  hideRailTooltip: () => void;
}

const BAR_HEIGHT = 54;
const PILL_RADIUS = 27;
const NOTCH_HALF_WIDTH = 38;
const NOTCH_DEPTH = 26;

function buildNotchedPillPath(width: number, notchX: number | null): string {
  const w = Math.max(width, PILL_RADIUS * 2 + 20);
  const h = BAR_HEIGHT;
  const r = PILL_RADIUS;

  if (notchX === null || notchX < r + 10 || notchX > w - r - 10) {
    return [
      `M ${r} 0`,
      `L ${w - r} 0`,
      `A ${r} ${r} 0 0 1 ${w} ${r}`,
      `L ${w} ${h - r}`,
      `A ${r} ${r} 0 0 1 ${w - r} ${h}`,
      `L ${r} ${h}`,
      `A ${r} ${r} 0 0 1 0 ${h - r}`,
      `L 0 ${r}`,
      `A ${r} ${r} 0 0 1 ${r} 0`,
      'Z',
    ].join(' ');
  }

  const cx = Math.max(
    r + NOTCH_HALF_WIDTH,
    Math.min(w - r - NOTCH_HALF_WIDTH, notchX)
  );
  const leftEdge = cx - NOTCH_HALF_WIDTH;
  const rightEdge = cx + NOTCH_HALF_WIDTH;

  return [
    `M ${r} 0`,
    `L ${leftEdge.toFixed(1)} 0`,
    `C ${(cx - 21).toFixed(1)} 0, ${(cx - 22).toFixed(1)} ${NOTCH_DEPTH}, ${cx.toFixed(1)} ${NOTCH_DEPTH}`,
    `C ${(cx + 22).toFixed(1)} ${NOTCH_DEPTH}, ${(cx + 21).toFixed(1)} 0, ${rightEdge.toFixed(1)} 0`,
    `L ${w - r} 0`,
    `A ${r} ${r} 0 0 1 ${w} ${r}`,
    `L ${w} ${h - r}`,
    `A ${r} ${r} 0 0 1 ${w - r} ${h}`,
    `L ${r} ${h}`,
    `A ${r} ${r} 0 0 1 0 ${h - r}`,
    `L 0 ${r}`,
    `A ${r} ${r} 0 0 1 ${r} 0`,
    'Z',
  ].join(' ');
}

export function LiquidNotchBottomDock({
  selectedLanguage,
  isDashboardActive,
  activeSection,
  bottomDockOpen,
  onSetBottomDockOpen,
  onBackToOverview,
  onSelectLanguage,
  onOpenPlanner,
  trackProgressMap,
  overallStrength,
  currentStreak,
  showRailTooltip,
  hideRailTooltip,
}: LiquidNotchBottomDockProps) {
  const navRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const activeKey = !selectedLanguage
    ? 'home'
    : isDashboardActive
    ? 'planner'
    : selectedLanguage;

  const [barWidth, setBarWidth] = useState(640);
  const [targetNotchX, setTargetNotchX] = useState<number | null>(null);
  const [renderedNotchX, setRenderedNotchX] = useState<number | null>(null);
  const animNotchRef = useRef<number | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const nav = navRef.current;
      const btn = itemRefs.current[activeKey];
      if (!nav) return;
      setBarWidth(nav.offsetWidth || 640);
      if (btn) {
        setTargetNotchX(btn.offsetLeft + btn.offsetWidth / 2);
      }
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [activeKey, bottomDockOpen]);

  // Glide the curved notch smoothly whenever active track changes
  useEffect(() => {
    if (targetNotchX === null) return;
    if (animNotchRef.current === null) {
      animNotchRef.current = targetNotchX;
      setRenderedNotchX(targetNotchX);
      return;
    }

    let rafId = 0;
    const step = () => {
      const cur = animNotchRef.current ?? targetNotchX;
      const diff = targetNotchX - cur;
      if (Math.abs(diff) < 0.4) {
        animNotchRef.current = targetNotchX;
        setRenderedNotchX(targetNotchX);
        return;
      }
      const next = cur + diff * 0.24;
      animNotchRef.current = next;
      setRenderedNotchX(next);
      rafId = window.requestAnimationFrame(step);
    };
    rafId = window.requestAnimationFrame(step);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [targetNotchX]);

  if (!bottomDockOpen) {
    return (
      <div className="hidden lg:flex shrink-0 items-center justify-center z-30 h-9 w-full bg-[rgb(var(--cb-canvas-rgb))] hover:bg-[rgb(var(--cb-card-rgb))] transition-colors">
        <button
          type="button"
          onClick={() => onSetBottomDockOpen(true)}
          title="Show language bar"
          aria-label="Show language bar"
          className="w-full h-full flex items-center justify-center text-[rgb(var(--cb-ink2-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] transition-colors cursor-pointer"
        >
          <ChevronDown className="w-4 h-4 rotate-180" />
        </button>
      </div>
    );
  }

  const svgPath = buildNotchedPillPath(barWidth, renderedNotchX);

  return (
    <div className="hidden lg:flex shrink-0 items-center justify-center z-30 pt-5 pb-2 px-4 bg-[rgb(var(--cb-canvas-rgb))]">
      <nav
        ref={navRef}
        aria-label="Home and programming languages"
        className="relative flex items-center gap-1.5 px-3.5 h-[54px] select-none"
      >
        {/* Seamless Pure-Black Liquid-Notch Bar Shape (Zero borders, zero divider lines) */}
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${barWidth} ${BAR_HEIGHT}`}
          width={barWidth}
          height={BAR_HEIGHT}
          className="pointer-events-none absolute inset-0 w-full h-full drop-shadow-[0_12px_28px_rgba(0,0,0,0.85)]"
        >
          <path d={svgPath} fill="#000000" />
        </svg>

        {/* Home */}
        <button
          ref={(el) => {
            itemRefs.current.home = el;
          }}
          type="button"
          onClick={onBackToOverview}
          onMouseEnter={(e) =>
            showRailTooltip(
              e,
              'Home',
              `${overallStrength.done}/${overallStrength.total}`
            )
          }
          onMouseLeave={hideRailTooltip}
          onFocus={(e) =>
            showRailTooltip(
              e,
              'Home',
              `${overallStrength.done}/${overallStrength.total}`
            )
          }
          onBlur={hideRailTooltip}
          aria-label="Home"
          aria-current={!selectedLanguage ? 'page' : undefined}
          className={`relative z-10 w-10 h-10 flex items-center justify-center rounded-full cursor-pointer shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
            !selectedLanguage
              ? '-translate-y-4 bg-[#000000] text-white scale-105'
              : 'bg-transparent text-zinc-400 hover:text-white hover:-translate-y-0.5'
          }`}
        >
          <Home className="w-[18px] h-[18px] text-current" />
        </button>

        {/* Language Tracks (zero divider lines, zero boundaries) */}
        {COURSE_TRACKS.map((item) => {
          const isSelected =
            selectedLanguage === item.id && !isDashboardActive;
          const progress = trackProgressMap[item.id];
          const progressLabel = progress
            ? `${progress.done}/${progress.total}`
            : undefined;

          return (
            <button
              key={item.id}
              ref={(el) => {
                itemRefs.current[item.id] = el;
              }}
              type="button"
              onClick={() =>
                onSelectLanguage(
                  item.id,
                  activeSection === 'planner' ? 'chapters' : activeSection
                )
              }
              onMouseEnter={(e) =>
                showRailTooltip(e, item.name, progressLabel)
              }
              onMouseLeave={hideRailTooltip}
              onFocus={(e) => showRailTooltip(e, item.name, progressLabel)}
              onBlur={hideRailTooltip}
              aria-label={item.name}
              aria-current={isSelected ? 'page' : undefined}
              className={`relative z-10 w-10 h-10 flex items-center justify-center rounded-full cursor-pointer shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                isSelected
                  ? '-translate-y-4 bg-[#000000] scale-110'
                  : 'bg-transparent opacity-85 hover:opacity-100 hover:-translate-y-0.5'
              }`}
            >
              <TechLogo
                id={item.logo}
                className={isSelected ? 'w-[22px] h-[22px]' : 'w-5 h-5'}
              />
            </button>
          );
        })}

        {/* Planner */}
        <button
          ref={(el) => {
            itemRefs.current.planner = el;
          }}
          type="button"
          onClick={onOpenPlanner}
          onMouseEnter={(e) =>
            showRailTooltip(e, 'Planner & Growth', `${currentStreak}d`)
          }
          onMouseLeave={hideRailTooltip}
          onFocus={(e) =>
            showRailTooltip(e, 'Planner & Growth', `${currentStreak}d`)
          }
          onBlur={hideRailTooltip}
          aria-label="Growth and Planner"
          aria-current={isDashboardActive ? 'page' : undefined}
          className={`relative z-10 w-10 h-10 flex items-center justify-center rounded-full cursor-pointer shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
            isDashboardActive
              ? '-translate-y-4 bg-[#000000] text-white scale-105'
              : 'bg-transparent text-zinc-400 hover:text-white hover:-translate-y-0.5'
          }`}
        >
          <CalendarClock className="w-[18px] h-[18px]" />
        </button>

        {/* Hide Language Bar Chevron (no borders or divider line) */}
        <button
          type="button"
          onClick={() => {
            hideRailTooltip();
            onSetBottomDockOpen(false);
          }}
          onMouseEnter={(e) => showRailTooltip(e, 'Hide Language Bar')}
          onMouseLeave={hideRailTooltip}
          aria-label="Hide language bar"
          className="relative z-10 w-9 h-9 rounded-full bg-transparent hover:bg-white/[0.08] text-zinc-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
        >
          <ChevronDown className="w-4 h-4" />
        </button>
      </nav>
    </div>
  );
}
