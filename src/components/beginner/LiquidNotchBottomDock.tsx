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

const BAR_HEIGHT = 76;
const BAR_RADIUS = 10;
const NOTCH_HALF_WIDTH = 60;
const NOTCH_DEPTH = 54;

// macOS Dock magnification constants
const BASE_SLOT_PX = 66;
const ACTIVE_SLOT_PX = 84;
const MAX_SLOT_PX = 104;
const EFFECT_RADIUS_PX = 165;
const MAX_MAGNIFY_SCALE = 1.6;
const HOVER_LIFT_PX = 13;
const ACTIVE_LIFT_PX = 11;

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
      `L ${w} ${h}`,
      `L 0 ${h}`,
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
    `C ${(cx - 25).toFixed(1)} 0, ${(cx - 27).toFixed(1)} ${NOTCH_DEPTH}, ${cx.toFixed(1)} ${NOTCH_DEPTH}`,
    `C ${(cx + 27).toFixed(1)} ${NOTCH_DEPTH}, ${(cx + 25).toFixed(1)} 0, ${rightEdge.toFixed(1)} 0`,
    `L ${w - r} 0`,
    `A ${r} ${r} 0 0 1 ${w} ${r}`,
    `L ${w} ${h}`,
    `L 0 ${h}`,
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
  const svgRef = useRef<SVGSVGElement | null>(null);
  const svgPathRef = useRef<SVGPathElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const iconWrapRefs = useRef<Record<string, HTMLSpanElement | null>>({});

  // Dock wave & notch animation refs (120fps DOM-driven, zero react re-renders on pointer move)
  const pointerClientXRef = useRef<number | null>(null);
  const weightsRef = useRef<Record<string, number>>({});
  const restCentersRef = useRef<Record<string, number>>({});
  const notchXRef = useRef<number | null>(null);
  const barWidthRef = useRef<number>(1280);
  const clickPulseRef = useRef<Record<string, number>>({});
  const rafRef = useRef<number | null>(null);

  const activeKey = !selectedLanguage
    ? 'home'
    : isDashboardActive
    ? 'planner'
    : selectedLanguage;
  const activeKeyRef = useRef<string>(activeKey);
  activeKeyRef.current = activeKey;

  const [initialSvgWidth, setInitialSvgWidth] = useState(1280);
  const [initialNotchX, setInitialNotchX] = useState<number | null>(null);

  const dockKeys = [
    'home',
    ...COURSE_TRACKS.map((t) => t.id),
    'planner',
    'collapse',
  ];

  // Capture each button's unscaled resting center X inside the viewport
  const captureRestLayout = () => {
    const nav = navRef.current;
    if (!nav) return;
    barWidthRef.current = nav.offsetWidth || 1280;
    const prevStyles: Array<[HTMLButtonElement, string]> = [];
    for (const key of dockKeys) {
      const btn = itemRefs.current[key];
      if (btn) {
        prevStyles.push([btn, btn.style.width]);
        btn.style.width = `${
          key === activeKeyRef.current ? ACTIVE_SLOT_PX : BASE_SLOT_PX
        }px`;
      }
    }
    const navRect = nav.getBoundingClientRect();
    const nextCenters: Record<string, number> = {};
    for (const key of dockKeys) {
      const btn = itemRefs.current[key];
      if (btn) {
        nextCenters[key] = btn.offsetLeft + btn.offsetWidth / 2 + navRect.left;
      }
    }
    restCentersRef.current = nextCenters;
    for (const [btn, prevW] of prevStyles) {
      btn.style.width = prevW;
    }
  };

  const startAnimationLoop = () => {
    if (rafRef.current !== null) return;
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const tick = () => {
      const nav = navRef.current;
      if (!nav || !bottomDockOpen) {
        rafRef.current = null;
        return;
      }

      const pointerX = pointerClientXRef.current;
      let anyMoving = false;
      const lerp = reducedMotion ? 1 : 0.24;

      // 1. Update each button's horizontal slot width and icon scale/lift
      for (const key of dockKeys) {
        const btn = itemRefs.current[key];
        const wrap = iconWrapRefs.current[key];
        if (!btn || !wrap) continue;

        let targetWeight = 0;
        if (pointerX !== null && !reducedMotion) {
          const restCenter = restCentersRef.current[key];
          if (restCenter !== undefined) {
            const dist = Math.abs(pointerX - restCenter);
            if (dist < EFFECT_RADIUS_PX) {
              targetWeight =
                0.5 * (1 + Math.cos((Math.PI * dist) / EFFECT_RADIUS_PX));
            }
          }
        }

        const curWeight = weightsRef.current[key] ?? 0;
        let nextWeight = curWeight + (targetWeight - curWeight) * lerp;
        if (Math.abs(targetWeight - nextWeight) < 0.002) {
          nextWeight = targetWeight;
        } else {
          anyMoving = true;
        }
        weightsRef.current[key] = nextWeight;

        // Click bounce decay
        let pulse = clickPulseRef.current[key] ?? 0;
        if (pulse > 0.002) {
          pulse *= 0.82;
          anyMoving = true;
        } else {
          pulse = 0;
        }
        clickPulseRef.current[key] = pulse;

        const isActive = key === activeKeyRef.current;
        const baseSlot = isActive ? ACTIVE_SLOT_PX : BASE_SLOT_PX;
        const slotWidth = baseSlot + nextWeight * (MAX_SLOT_PX - baseSlot);
        btn.style.width = `${slotWidth.toFixed(2)}px`;

        const activeRestScale = isActive ? 1.32 : 1;
        const hoverBoost = nextWeight * (MAX_MAGNIFY_SCALE - 1);
        const clickBoost = Math.sin(pulse * Math.PI) * 0.12;
        const finalScale = Math.max(
          activeRestScale,
          activeRestScale + hoverBoost * (isActive ? 0.45 : 1) + clickBoost
        );
        const liftY =
          (isActive ? -ACTIVE_LIFT_PX : 0) -
          nextWeight * (isActive ? HOVER_LIFT_PX * 0.45 : HOVER_LIFT_PX) -
          clickBoost * 16;

        wrap.style.transform = `translate3d(0, ${liftY.toFixed(
          2
        )}px, 0) scale(${finalScale.toFixed(4)})`;
      }

      // 2. Keep SVG width and concave notch smoothly tracking the active button
      const navWidth = nav.offsetWidth || barWidthRef.current;
      barWidthRef.current = navWidth;
      if (svgRef.current) {
        svgRef.current.setAttribute('viewBox', `0 0 ${navWidth} ${BAR_HEIGHT}`);
      }

      const activeBtn = itemRefs.current[activeKeyRef.current];
      if (activeBtn && svgPathRef.current) {
        const targetNotchX = activeBtn.offsetLeft + activeBtn.offsetWidth / 2;
        const curNotchX = notchXRef.current ?? targetNotchX;
        let nextNotchX = curNotchX + (targetNotchX - curNotchX) * 0.28;
        if (Math.abs(targetNotchX - nextNotchX) < 0.25 || reducedMotion) {
          nextNotchX = targetNotchX;
        } else {
          anyMoving = true;
        }
        notchXRef.current = nextNotchX;
        svgPathRef.current.setAttribute(
          'd',
          buildNotchedBarPath(navWidth, nextNotchX)
        );
      }

      if (anyMoving || pointerX !== null) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  };

  useLayoutEffect(() => {
    if (!bottomDockOpen) return;
    captureRestLayout();
    const nav = navRef.current;
    const activeBtn = itemRefs.current[activeKey];
    if (nav) {
      setInitialSvgWidth(nav.offsetWidth || 1280);
    }
    if (activeBtn) {
      const target = activeBtn.offsetLeft + activeBtn.offsetWidth / 2;
      if (notchXRef.current === null) {
        notchXRef.current = target;
      }
      setInitialNotchX(notchXRef.current);
      startAnimationLoop();
    }

    const onResize = () => {
      captureRestLayout();
      startAnimationLoop();
    };
    const ro =
      typeof ResizeObserver !== 'undefined' && nav
        ? new ResizeObserver(onResize)
        : null;
    if (ro && nav) ro.observe(nav);
    window.addEventListener('resize', onResize);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeKey, bottomDockOpen]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, []);

  const initialSvgPath = buildNotchedBarPath(initialSvgWidth, initialNotchX);

  return (
    <div
      className={`hidden lg:flex shrink-0 items-center justify-center z-30 w-full relative bg-transparent transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        bottomDockOpen ? 'h-[76px] overflow-visible' : 'h-8 overflow-hidden'
      }`}
    >
      {/* Collapsed Restore Strip (slides/fades in smoothly when scrolled) */}
      <div
        className={`absolute inset-0 flex items-center justify-center rounded-t-[10px] bg-[#411E04] hover:bg-[#522708] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          bottomDockOpen
            ? 'opacity-0 translate-y-2 pointer-events-none'
            : 'opacity-100 translate-y-0 pointer-events-auto'
        }`}
      >
        <button
          type="button"
          onClick={() => onSetBottomDockOpen(true)}
          title="Show language bar"
          aria-label="Show language bar"
          className="w-full h-full flex items-center justify-center text-[#EBC99D]/75 hover:text-[#FFF8EF] transition-colors cursor-pointer"
        >
          <ChevronDown className="w-4 h-4 rotate-180" />
        </button>
      </div>

      <nav
        ref={navRef}
        aria-label="Home and programming languages"
        aria-hidden={!bottomDockOpen}
        onMouseMove={(e) => {
          if (!bottomDockOpen) return;
          if (pointerClientXRef.current === null) {
            captureRestLayout();
          }
          pointerClientXRef.current = e.clientX;
          startAnimationLoop();
        }}
        onMouseLeave={() => {
          pointerClientXRef.current = null;
          startAnimationLoop();
        }}
        className={`relative w-full flex items-center justify-center gap-1 px-4 h-[76px] select-none overflow-visible transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          bottomDockOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-5 pointer-events-none'
        }`}
      >
        {/* Full-Width Rounded Card Bottom Bar (Spotify-style 8px pure-black gap) */}
        <svg
          ref={svgRef}
          aria-hidden="true"
          viewBox={`0 0 ${initialSvgWidth} ${BAR_HEIGHT}`}
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full"
        >
          <path
            ref={svgPathRef}
            d={initialSvgPath}
            fill="#411E04"
          />
        </svg>

        {/* Home */}
        <button
          ref={(el) => {
            itemRefs.current.home = el;
          }}
          type="button"
          onClick={() => {
            clickPulseRef.current.home = 1;
            startAnimationLoop();
            onBackToOverview();
          }}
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
          style={{
            width: `${!selectedLanguage ? ACTIVE_SLOT_PX : BASE_SLOT_PX}px`,
          }}
          className={`relative z-10 h-12 flex items-center justify-center rounded-full cursor-pointer shrink-0 bg-transparent ${
            !selectedLanguage ? 'text-[#FFF8EF]' : 'text-[#EBC99D]/70 hover:text-[#FFF8EF]'
          }`}
        >
          <span
            ref={(el) => {
              iconWrapRefs.current.home = el;
            }}
            className="inline-flex items-center justify-center will-change-transform origin-center"
          >
            <Home
              className={
                !selectedLanguage
                  ? 'w-9 h-9 text-current'
                  : 'w-8 h-8 text-current'
              }
            />
          </span>
        </button>

        {/* Language Tracks (macOS Dock wave magnification + larger emblems) */}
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
              onClick={() => {
                clickPulseRef.current[item.id] = 1;
                startAnimationLoop();
                onSelectLanguage(
                  item.id,
                  activeSection === 'planner' ? 'chapters' : activeSection
                );
              }}
              onMouseEnter={(e) =>
                showRailTooltip(e, item.name, progressLabel)
              }
              onMouseLeave={hideRailTooltip}
              onFocus={(e) => showRailTooltip(e, item.name, progressLabel)}
              onBlur={hideRailTooltip}
              aria-label={item.name}
              aria-current={isSelected ? 'page' : undefined}
              style={{
                width: `${isSelected ? ACTIVE_SLOT_PX : BASE_SLOT_PX}px`,
              }}
              className={`relative z-10 h-12 flex items-center justify-center rounded-full cursor-pointer shrink-0 bg-transparent transition-opacity duration-150 ${
                isSelected ? 'opacity-100' : 'opacity-90 hover:opacity-100'
              }`}
            >
              <span
                ref={(el) => {
                  iconWrapRefs.current[item.id] = el;
                }}
                className="inline-flex items-center justify-center will-change-transform origin-center"
              >
                <TechLogo
                  id={item.logo}
                  className={isSelected ? 'w-[54px] h-[54px]' : 'w-[44px] h-[44px]'}
                />
              </span>
            </button>
          );
        })}

        {/* Planner */}
        <button
          ref={(el) => {
            itemRefs.current.planner = el;
          }}
          type="button"
          onClick={() => {
            clickPulseRef.current.planner = 1;
            startAnimationLoop();
            onOpenPlanner();
          }}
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
          style={{
            width: `${isDashboardActive ? ACTIVE_SLOT_PX : BASE_SLOT_PX}px`,
          }}
          className={`relative z-10 h-12 flex items-center justify-center rounded-full cursor-pointer shrink-0 bg-transparent ${
            isDashboardActive
              ? 'text-[#FFF8EF]'
              : 'text-[#EBC99D]/70 hover:text-[#FFF8EF]'
          }`}
        >
          <span
            ref={(el) => {
              iconWrapRefs.current.planner = el;
            }}
            className="inline-flex items-center justify-center will-change-transform origin-center"
          >
            <CalendarClock
              className={
                isDashboardActive ? 'w-9 h-9' : 'w-8 h-8'
              }
            />
          </span>
        </button>

        {/* Hide Language Bar Chevron (participates smoothly in dock wave) */}
        <button
          ref={(el) => {
            itemRefs.current.collapse = el;
          }}
          type="button"
          onClick={() => {
            hideRailTooltip();
            onSetBottomDockOpen(false);
          }}
          onMouseEnter={(e) => showRailTooltip(e, 'Hide Language Bar')}
          onMouseLeave={hideRailTooltip}
          aria-label="Hide language bar"
          style={{ width: `${BASE_SLOT_PX}px` }}
          className="relative z-10 h-12 rounded-full bg-transparent text-[#EBC99D]/70 hover:text-[#FFF8EF] flex items-center justify-center transition-colors cursor-pointer shrink-0"
        >
          <span
            ref={(el) => {
              iconWrapRefs.current.collapse = el;
            }}
            className="inline-flex items-center justify-center will-change-transform origin-center"
          >
            <ChevronDown className="w-5 h-5" />
          </span>
        </button>
      </nav>
    </div>
  );
}
