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

const BAR_HEIGHT = 56;
const BAR_RADIUS = 10;
const NOTCH_HALF_WIDTH = 42;
const NOTCH_DEPTH = 28;

function buildNotchedBarPath(width: number, notchX: number | null): string {
  const w = Math.max(width, NOTCH_HALF_WIDTH * 2 + BAR_RADIUS * 2 + 20);
  const h = BAR_HEIGHT;
  const r = BAR_RADIUS;

  if (
    notchX === null ||
    notchX < r + NOTCH_HALF_WIDTH ||
    notchX > w - r - NOTCH_HALF_WIDTH
  ) {
    return [
      `M 0 ${r}`,
      `A ${r} ${r} 0 0 1 ${r} 0`,
      `L ${w - r} 0`,
      `A ${r} ${r} 0 0 1 ${w} ${r}`,
      `L ${w} ${h - r}`,
      `A ${r} ${r} 0 0 1 ${w - r} ${h}`,
      `L ${r} ${h}`,
      `A ${r} ${r} 0 0 1 0 ${h - r}`,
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
    `M 0 ${r}`,
    `A ${r} ${r} 0 0 1 ${r} 0`,
    `L ${leftEdge.toFixed(1)} 0`,
    `C ${(cx - 22).toFixed(1)} 0, ${(cx - 24).toFixed(1)} ${NOTCH_DEPTH}, ${cx.toFixed(1)} ${NOTCH_DEPTH}`,
    `C ${(cx + 24).toFixed(1)} ${NOTCH_DEPTH}, ${(cx + 22).toFixed(1)} 0, ${rightEdge.toFixed(1)} 0`,
    `L ${w - r} 0`,
    `A ${r} ${r} 0 0 1 ${w} ${r}`,
    `L ${w} ${h - r}`,
    `A ${r} ${r} 0 0 1 ${w - r} ${h}`,
    `L ${r} ${h}`,
    `A ${r} ${r} 0 0 1 0 ${h - r}`,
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

  const [barWidth, setBarWidth] = useState(1280);
  const [targetNotchX, setTargetNotchX] = useState<number | null>(null);
  const [renderedNotchX, setRenderedNotchX] = useState<number | null>(null);
  const animNotchRef = useRef<number | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const nav = navRef.current;
      const btn = itemRefs.current[activeKey];
      if (!nav) return;
      setBarWidth(nav.offsetWidth || 1280);
      if (btn) {
        setTargetNotchX(btn.offsetLeft + btn.offsetWidth / 2);
      }
    };
    measure();
    const nav = navRef.current;
    const ro =
      typeof ResizeObserver !== 'undefined' && nav
        ? new ResizeObserver(measure)
        : null;
    if (ro && nav) ro.observe(nav);
    window.addEventListener('resize', measure);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', measure);
    };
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
      <div className="hidden lg:flex shrink-0 items-center justify-center z-30 h-9 w-full rounded-[10px] bg-[rgb(var(--cb-surface-rgb))] hover:bg-[rgb(var(--cb-card-rgb))] transition-colors">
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

  const svgPath = buildNotchedBarPath(barWidth, renderedNotchX);

  return (
    <div className="hidden lg:flex shrink-0 items-center justify-center z-30 w-full bg-transparent overflow-visible">
      <nav
        ref={navRef}
        aria-label="Home and programming languages"
        className="relative w-full flex items-center justify-center gap-2 px-4 h-[56px] select-none"
      >
        {/* Full-Width Rounded Card Bottom Bar (Spotify-style 8px pure-black gap) */}
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${barWidth} ${BAR_HEIGHT}`}
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full"
        >
          <path d={svgPath} fill="rgb(var(--cb-surface-rgb))" />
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
          className={`relative z-10 w-10 h-10 flex items-center justify-center rounded-full cursor-pointer shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] bg-transparent ${
            !selectedLanguage
              ? '-translate-y-2.5 text-white scale-105'
              : 'text-zinc-400 hover:text-white hover:-translate-y-0.5'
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
              className={`relative z-10 w-10 h-10 flex items-center justify-center rounded-full cursor-pointer shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] bg-transparent ${
                isSelected
                  ? '-translate-y-2.5 scale-110'
                  : 'opacity-85 hover:opacity-100 hover:-translate-y-0.5'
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
          className={`relative z-10 w-10 h-10 flex items-center justify-center rounded-full cursor-pointer shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] bg-transparent ${
            isDashboardActive
              ? '-translate-y-2.5 text-white scale-105'
              : 'text-zinc-400 hover:text-white hover:-translate-y-0.5'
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
