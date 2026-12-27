'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { ArtworkGlowMode, ArtworkPanelId, TriptychArtwork } from '@/components/TriptychArtwork';

interface TriptychPanelConfig {
  id: ArtworkPanelId;
  title: string;
  accentHex: string;
  accentRgb: string;
  orderClass: string;
}

const PANELS: TriptychPanelConfig[] = [
  {
    id: 'pro',
    title: 'Mastery',
    accentHex: '#F59E0B',
    accentRgb: '245, 158, 11',
    orderClass: 'order-3 md:order-1',
  },
  {
    id: 'beginner',
    title: 'Beginner',
    accentHex: '#38BDF8',
    accentRgb: '56, 189, 248',
    orderClass: 'order-1 md:order-2',
  },
  {
    id: 'intermediate',
    title: 'Intermediate',
    accentHex: '#A78BFA',
    accentRgb: '167, 139, 250',
    orderClass: 'order-2 md:order-3',
  },
];

export function TriptychHero() {
  const router = useRouter();
  const [hoveredPanel, setHoveredPanel] = useState<ArtworkPanelId | null>(null);
  const [selectedPanel, setSelectedPanel] = useState<ArtworkPanelId | null>(null);
  const [scrollY, setScrollY] = useState(0);
  const resetTimerRef = useRef<number | null>(null);
  const ignoreHoverUntilRef = useRef<number>(0);

  const triggerSelectedPanel = (id: ArtworkPanelId, durationMs = 1200) => {
    setSelectedPanel(id);
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setSelectedPanel(null);
      resetTimerRef.current = null;
    }, durationMs);
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId: number | null = null;
    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        const clamped = Math.min(500, Math.round(window.scrollY));
        setScrollY((prev) => (prev === clamped ? prev : clamped));
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const onFocusTrack = (event: Event) => {
      const custom = event as CustomEvent<{ id?: ArtworkPanelId }>;
      const id = custom.detail?.id;
      if (!id) return;

      // Protect selected track from stationary cursor hover events while smooth scrolling upward
      ignoreHoverUntilRef.current = Date.now() + 1000;
      setHoveredPanel(null);
      triggerSelectedPanel(id, 2600);

      const isMobile = window.innerWidth < 768;
      if (isMobile) {
        const panelEl = document.getElementById(`track-${id}`);
        panelEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        const section = document.getElementById('tracks');
        section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    window.addEventListener('codexbase-focus-track', onFocusTrack);
    return () => {
      window.removeEventListener('codexbase-focus-track', onFocusTrack);
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const activeTarget = hoveredPanel ?? selectedPanel;

  const titleShift = scrollY * 0.16;
  const titleOpacity = Math.max(0, 1 - scrollY / 380);
  const labelShift = scrollY * 0.08;

  return (
    <section
      id="tracks"
      aria-label="Choose your engineering track"
      className="relative w-full md:min-h-[100svh] cb-home-paper-bg overflow-hidden flex flex-col"
    >
      {/* Subtle warm cream fade under the top navbar matching the notebook paper look */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-24 sm:h-28 z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(255, 253, 245, 0.96) 0%, rgba(255, 253, 245, 0.7) 58%, rgba(255, 253, 245, 0) 100%)',
        }}
      />

      {/* Single H1 Header perched cleanly on the warm graph paper */}
      <div
        className="relative z-20 pt-20 sm:pt-24 lg:pt-28 pb-6 sm:pb-8 px-5 md:px-6 md:will-change-transform md:[transform:translate3d(0,var(--title-shift,0px),0)] md:[opacity:var(--title-opacity,1)]"
        style={
          {
            '--title-shift': scrollY > 0 ? `-${titleShift}px` : '0px',
            '--title-opacity': scrollY > 0 ? String(titleOpacity) : '1',
          } as React.CSSProperties
        }
      >
        <div className="mx-auto max-w-4xl text-center space-y-3">
          <h1 className="font-display-serif font-normal text-[#2C3848] tracking-tight text-4xl sm:text-6xl lg:text-[72px] leading-[1.02]">
            From Scratch to Skills
          </h1>
          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('codenapkin-start-owl-tour'))}
              className="inline-flex items-center gap-2 rounded-full bg-[#FAF4E6]/90 hover:bg-[#F3E7CC] border border-[#D4C3A3] px-4 py-1.5 text-xs font-semibold text-[#2C3848] shadow-[0_2px_10px_rgba(44,56,72,0.06)] transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#D88028]" />
              <span>Let the owl show you around</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile: Spaced App-Ready Cards (Beginner -> Intermediate -> Mastery)
          Desktop: Framed Equal-Thirds 3-Column Triptych floating cleanly on the graph paper */}
      <div
        onMouseLeave={() => {
          if (Date.now() < ignoreHoverUntilRef.current) return;
          setHoveredPanel(null);
          setSelectedPanel(null);
          if (resetTimerRef.current !== null) {
            window.clearTimeout(resetTimerRef.current);
            resetTimerRef.current = null;
          }
        }}
        className="relative z-20 px-4 pb-8 gap-3.5 md:px-8 lg:px-12 md:pb-12 md:gap-5 flex-1 grid grid-cols-1 md:grid-cols-3 md:min-h-[62svh]"
      >
        {PANELS.map((panel, idx) => {
          const glowMode: ArtworkGlowMode =
            activeTarget === null
              ? 'idle'
              : activeTarget === panel.id
              ? 'active'
              : 'soft';

          const isActive = glowMode === 'active';
          const isIdle = glowMode === 'idle';
          const isDimmed = glowMode === 'soft';

          const artworkFilterClass = isActive
            ? 'grayscale-0 brightness-[1.34] contrast-110 scale-[1.06]'
            : isIdle
            ? 'grayscale-0 brightness-[1.12] contrast-105 scale-100'
            : 'grayscale-0 brightness-[0.76] contrast-105 saturate-[0.95] scale-[0.992]';

          const overlayBackground = isActive
            ? `radial-gradient(ellipse 85% 75% at 50% 50%, rgba(${panel.accentRgb}, 0.48) 0%, rgba(5,6,8,0) 74%), linear-gradient(180deg, rgba(5,6,8,0.24) 0%, rgba(5,6,8,0.02) 50%, rgba(5,6,8,0.52) 100%)`
            : isIdle
            ? `radial-gradient(ellipse 80% 72% at 50% 50%, rgba(${panel.accentRgb}, 0.30) 0%, rgba(5,6,8,0) 74%), linear-gradient(180deg, rgba(5,6,8,0.38) 0%, rgba(5,6,8,0.08) 50%, rgba(5,6,8,0.62) 100%)`
            : `radial-gradient(ellipse 78% 70% at 50% 50%, rgba(${panel.accentRgb}, 0.20) 0%, rgba(5,6,8,0) 74%), linear-gradient(180deg, rgba(5,6,8,0.46) 0%, rgba(5,6,8,0.22) 50%, rgba(5,6,8,0.68) 100%)`;

          return (
            <button
              key={panel.id}
              id={`track-${panel.id}`}
              type="button"
              aria-pressed={selectedPanel === panel.id}
              onMouseEnter={() => {
                if (Date.now() < ignoreHoverUntilRef.current) return;
                setHoveredPanel(panel.id);
              }}
              onFocus={() => setHoveredPanel(panel.id)}
              onBlur={() => setHoveredPanel(null)}
              onClick={() => {
                triggerSelectedPanel(panel.id, 1400);
                if (panel.id === 'beginner') {
                  router.push('/beginner');
                }
              }}
              className={`group relative overflow-hidden rounded-2xl md:rounded-3xl bg-[#040406] min-h-[148px] sm:min-h-[164px] md:min-h-[58svh] px-6 py-6 md:px-4 lg:px-6 md:pb-12 lg:pb-14 md:pt-0 flex flex-row md:flex-col items-center md:justify-end justify-between text-left md:text-center border transition-all duration-300 ease-out shadow-[0_14px_34px_rgba(44,56,72,0.16)] ${
                isActive
                  ? 'z-20 border-[#2C3848]/45 md:-translate-y-1 shadow-[0_22px_46px_rgba(44,56,72,0.26)]'
                  : 'z-0 border-[#2C3848]/15'
              } cursor-pointer ${panel.orderClass}`}
            >
              {/* Subtle Motion Artwork */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 w-full h-full animate-ken-burns transition-all duration-500 ease-out ${artworkFilterClass}`}
                style={{ animationDelay: `${idx * -4.5}s` }}
              >
                <TriptychArtwork panelId={panel.id} mode={glowMode} />
              </div>

              {/* Clean directional scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 transition-opacity duration-500"
                style={{ background: overlayBackground }}
              />

              {/* Mobile-only left-focused scrim leaving focal art legible */}
              <div
                aria-hidden="true"
                className="md:hidden absolute inset-0 bg-gradient-to-r from-[#050608]/88 via-[#050608]/18 to-[#050608]/35"
              />

              {/* Label + Status / Arrow */}
              <div
                className={`relative z-10 w-full md:w-auto flex flex-row md:flex-col items-center justify-between md:justify-center gap-4 md:gap-0 transition-opacity duration-300 md:will-change-transform md:[transform:translate3d(0,var(--label-shift,0px),0)] ${
                  isDimmed ? 'opacity-80' : 'opacity-100'
                }`}
                style={
                  {
                    '--label-shift': scrollY > 0 ? `-${labelShift}px` : '0px',
                  } as React.CSSProperties
                }
              >
                <div
                  className={`flex items-center gap-3 min-w-0 md:flex-col md:gap-0 md:items-center transition-transform duration-300 ease-out ${
                    isActive ? 'md:-translate-y-1.5' : ''
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="md:hidden w-1 h-8 rounded-full shrink-0"
                    style={{ backgroundColor: panel.accentHex }}
                  />
                  <div className="flex flex-col items-start md:items-center min-w-0">
                    <h2 className="font-display-serif text-3xl sm:text-4xl md:text-3xl lg:text-[42px] font-normal tracking-tight text-white drop-shadow-[0_3px_18px_rgba(0,0,0,0.9)]">
                      {panel.title}
                    </h2>
                    {panel.id !== 'beginner' && selectedPanel === panel.id && (
                      <span className="inline-flex mt-1.5 md:mt-2 items-center px-2.5 py-0.5 rounded-full bg-black/75 border border-white/25 text-[11px] font-medium text-zinc-200 whitespace-nowrap">
                        Coming Soon
                      </span>
                    )}
                  </div>
                </div>

                <span
                  className={`md:mt-4 w-11 h-11 md:w-8 md:h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ease-out ${
                    isActive
                      ? 'bg-white border border-white text-[#050608]'
                      : 'bg-white/[0.06] md:bg-transparent border border-white/65 text-white/95'
                  }`}
                >
                  <ChevronRight className="w-5 h-5 md:w-4 md:h-4" />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
