'use client';

import React, { useEffect, useRef } from 'react';
import { Check, X } from 'lucide-react';
import { ElasticThread } from '@/components/home/ElasticThread';

interface ComparisonRow {
  others: string;
  codenapkin: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    others: 'Random tutorials and scattered playlists',
    codenapkin: 'Structured, beginner-friendly roadmaps',
  },
  {
    others: 'Search across multiple websites',
    codenapkin: 'Chapters and videos in one place',
  },
  {
    others: 'Long, overwhelming explanations',
    codenapkin: 'Simple, concise Napkin Notes',
  },
  {
    others: 'Find separate coding exercises',
    codenapkin: 'Practice alongside every learning chapter',
  },
  {
    others: 'Install IDEs and configure environments',
    codenapkin: 'Code directly in your browser',
  },
  {
    others: 'Jump between forums and search results',
    codenapkin: 'Learn through a connected learning experience',
  },
  {
    others: 'Track progress manually',
    codenapkin: 'Track your learning journey',
  },
  {
    others: 'Easy to lose motivation',
    codenapkin: 'Streaks, coins and rewards',
  },
  {
    others: 'Multiple tabs and distractions',
    codenapkin: 'One focused learning workspace',
  },
  {
    others: 'Learn from disconnected resources',
    codenapkin: 'Learn, understand, practise and execute together',
  },
];

function clamp(n: number, min: number, max: number): number {
  return n < min ? min : n > max ? max : n;
}

export function WhyDifferentSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const displayRef = useRef<HTMLDivElement | null>(null);
  const desktopRowRefs = useRef<Array<HTMLDivElement | null>>([]);
  const mobileRowRefs = useRef<Array<HTMLDivElement | null>>([]);

  // GPU-composited scroll-linked zoom:
  // 1) Full-page 2-column comparison board smoothly zooms in from 0.93 -> 1.00 as it enters view
  // 2) Active row near viewport center gently zooms up (1.0 -> 1.016) for a crisp reading spotlight
  // Zero React re-renders, zero getBoundingClientRect() during scroll, paused offscreen.
  useEffect(() => {
    const sec = sectionRef.current;
    const display = displayRef.current;
    if (!sec || !display) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduced = mq.matches;
    const resetTransforms = () => {
      display.style.transform = '';
      display.style.opacity = '';
      for (const row of desktopRowRefs.current) {
        if (!row) continue;
        row.style.transform = '';
        row.style.zIndex = '';
        row.style.boxShadow = '';
        row.style.backgroundColor = '';
      }
      for (const row of mobileRowRefs.current) {
        if (!row) continue;
        row.style.transform = '';
        row.style.opacity = '';
      }
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reduced = e.matches;
      if (reduced) resetTransforms();
    };
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onMotionChange);
    }

    if (reduced) {
      return () => {
        if (typeof mq.removeEventListener === 'function') {
          mq.removeEventListener('change', onMotionChange);
        }
      };
    }

    let inView = typeof IntersectionObserver === 'undefined';
    let rafId = 0;
    let displayTopDoc = 0;
    let displayHeight = 0;
    let isDesktop = window.innerWidth >= 768;
    let desktopCentersDoc: number[] = [];
    let mobileCentersDoc: number[] = [];

    const measure = () => {
      const sy = window.scrollY;
      isDesktop = window.innerWidth >= 768;
      const dr = display.getBoundingClientRect();
      displayTopDoc = dr.top + sy;
      displayHeight = dr.height;

      desktopCentersDoc = desktopRowRefs.current.map((el) => {
        if (!el) return 0;
        const r = el.getBoundingClientRect();
        return r.top + sy + r.height / 2;
      });
      mobileCentersDoc = mobileRowRefs.current.map((el) => {
        if (!el) return 0;
        const r = el.getBoundingClientRect();
        return r.top + sy + r.height / 2;
      });
    };

    const paint = () => {
      rafId = 0;
      if (reduced || !inView) return;

      const sy = window.scrollY;
      const vh = window.innerHeight;
      const displayTop = displayTopDoc - sy;

      // 1) Whole display frame zoom-in: enters from bottom of viewport -> hits crisp 1.00
      const enterProgress = clamp((vh - displayTop) / (vh * 0.65), 0, 1);
      const eased = 1 - Math.pow(1 - enterProgress, 3);

      const minScale = isDesktop ? 0.93 : 0.96;
      const frameScale = minScale + (1 - minScale) * eased;
      const frameOpacity = 0.78 + 0.22 * eased;
      const liftY = (1 - eased) * (isDesktop ? 22 : 12);

      display.style.transform = `translate3d(0, ${liftY.toFixed(1)}px, 0) scale(${frameScale.toFixed(4)})`;
      display.style.opacity = frameOpacity.toFixed(3);

      // 2) Per-row reading spotlight zoom near viewport vertical center
      const focusY = vh * 0.5;
      if (isDesktop) {
        for (let i = 0; i < desktopRowRefs.current.length; i++) {
          const row = desktopRowRefs.current[i];
          if (!row || displayHeight <= 0) continue;
          const rowCenter = desktopCentersDoc[i] - sy;
          const dist = Math.abs(rowCenter - focusY);
          const span = Math.max(180, vh * 0.26);
          const t = clamp(1 - dist / span, 0, 1);
          const focus = t * t * (3 - 2 * t);

          if (focus > 0.02) {
            const s = 1 + 0.016 * focus;
            row.style.transform = `scale(${s.toFixed(4)})`;
            row.style.zIndex = '5';
            row.style.backgroundColor = `rgba(255, 253, 246, ${(0.92 + 0.08 * focus).toFixed(2)})`;
            row.style.boxShadow = `0 ${Math.round(8 * focus)}px ${Math.round(24 * focus)}px -12px rgba(29,43,58,${(0.18 * focus).toFixed(3)})`;
          } else {
            row.style.transform = '';
            row.style.zIndex = '';
            row.style.backgroundColor = '';
            row.style.boxShadow = '';
          }
        }
      } else {
        for (let i = 0; i < mobileRowRefs.current.length; i++) {
          const row = mobileRowRefs.current[i];
          if (!row) continue;
          const rowCenter = mobileCentersDoc[i] - sy;
          const dist = Math.abs(rowCenter - focusY);
          const span = Math.max(190, vh * 0.34);
          const t = clamp(1 - dist / span, 0, 1);
          const focus = t * t * (3 - 2 * t);
          const s = 0.96 + 0.04 * focus;
          const op = 0.74 + 0.26 * focus;
          row.style.transform = `scale(${s.toFixed(4)})`;
          row.style.opacity = op.toFixed(3);
        }
      }
    };

    const schedulePaint = () => {
      if (rafId !== 0 || reduced || !inView) return;
      rafId = window.requestAnimationFrame(paint);
    };

    const onResize = () => {
      measure();
      schedulePaint();
    };

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              inView = entries.some((e) => e.isIntersecting);
              if (inView) {
                measure();
                schedulePaint();
              }
            },
            { rootMargin: '160px 0px' }
          )
        : null;
    io?.observe(sec);

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
    ro?.observe(display);

    measure();
    paint();

    window.addEventListener('scroll', schedulePaint, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      io?.disconnect();
      ro?.disconnect();
      if (typeof mq.removeEventListener === 'function') {
        mq.removeEventListener('change', onMotionChange);
      }
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedulePaint);
      window.removeEventListener('resize', onResize);
      resetTransforms();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="why-different"
      aria-label="Why We? comparison"
      className="relative w-full min-h-[100dvh] flex flex-col bg-[#FFFDF6] border-t border-[#1D2B3A]/14 text-[#1D2B3A] overflow-x-clip"
    >
      {/* Minimal Headline pinned cleanly at the top */}
      <div className="w-full px-6 sm:px-10 lg:px-16 pt-8 sm:pt-10 pb-6 sm:pb-7 shrink-0">
        <h2 className="font-sans font-extrabold uppercase text-[32px] sm:text-[42px] lg:text-[48px] leading-[0.98] tracking-[-0.035em] text-[#1D2B3A]">
          Why We?
        </h2>
      </div>

      {/* Full-viewport edge-to-edge 2-column comparison board stretching to the bottom */}
      <div
        ref={displayRef}
        className="relative flex-1 flex flex-col w-full origin-top bg-[#FFFDF6] border-t border-[#1D2B3A]/14 will-change-transform"
      >
        {/* Elastic top rule matching Chapters & Rewards */}
        <ElasticThread
          orientation="horizontal"
          color="rgba(29,43,58,0.16)"
          strokeWidth={1}
          maxDeflection={18}
          className="z-10 shrink-0"
        />

        {/* Desktop & Tablet Full-Height, Full-Width 50/50 Ledger */}
        <div className="hidden md:flex md:flex-col md:flex-1 w-full">
          {/* Column Header Row */}
          <div className="grid grid-cols-2 items-stretch border-b border-[#1D2B3A]/18 bg-[#FFFDF6] shrink-0">
            <div className="py-5 px-8 lg:px-16 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E777F]">
              <X className="w-3.5 h-3.5 text-[#B85D43]/80" strokeWidth={2.2} />
              <span>Everyone</span>
            </div>
            <div className="py-5 px-8 lg:px-16 flex items-center gap-2.5 border-l border-[#344E4C]/25 bg-[#F6F1E6]/85 border-t-2 border-t-[#344E4C] -mt-[1px] font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#344E4C]">
              <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#344E4C] text-[#FFFDF6]">
                <Check className="w-2.5 h-2.5" strokeWidth={3} />
              </span>
              <span>CodeNapkin</span>
            </div>
          </div>

          {/* 10 Rows stretching evenly from top header down to the bottom edge */}
          <div className="flex-1 flex flex-col">
            {COMPARISON_ROWS.map((row, idx) => (
              <div
                key={row.codenapkin}
                ref={(el) => {
                  desktopRowRefs.current[idx] = el;
                }}
                className={`relative flex-1 min-h-[60px] group grid grid-cols-2 items-stretch origin-center transition-colors duration-200 hover:bg-[#F6F1E6]/35 ${
                  idx < COMPARISON_ROWS.length - 1 ? 'border-b border-[#1D2B3A]/10' : ''
                }`}
              >
                <div className="py-4 px-8 lg:px-16 flex items-center gap-3.5 text-[15.5px] lg:text-[17px] leading-[1.45] text-[#6E777F]">
                  <X
                    className="w-4 h-4 text-[#B85D43]/70 shrink-0"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{row.others}</span>
                </div>

                <div className="py-4 px-8 lg:px-16 flex items-center gap-3.5 border-l border-[#344E4C]/18 bg-[#F6F1E6]/55 group-hover:bg-[#EFE8D8]/75 transition-colors text-[15.5px] lg:text-[17px] leading-[1.45] font-medium text-[#1D2B3A]">
                  <Check
                    className="w-4 h-4 text-[#344E4C] shrink-0"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                  <span>{row.codenapkin}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Full-Height Stacked Comparison Rows */}
        <div className="md:hidden flex-1 flex flex-col divide-y divide-[#1D2B3A]/12 px-5">
          {COMPARISON_ROWS.map((row, idx) => (
            <div
              key={row.codenapkin}
              ref={(el) => {
                mobileRowRefs.current[idx] = el;
              }}
              className="flex-1 flex flex-col justify-center py-3.5 space-y-2 origin-center"
            >
              <div className="flex items-start gap-2.5 text-[13.5px] leading-[1.45] text-[#6E777F] pl-0.5">
                <X
                  className="w-3.5 h-3.5 mt-0.5 text-[#B85D43]/75 shrink-0"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
                <span>{row.others}</span>
              </div>

              <div className="flex items-start gap-2.5 bg-[#F6F1E6]/75 border-l-2 border-[#344E4C] px-3 py-2 text-[13.5px] leading-[1.45] font-medium text-[#1D2B3A]">
                <Check
                  className="w-3.5 h-3.5 mt-0.5 text-[#344E4C] shrink-0"
                  strokeWidth={2.6}
                  aria-hidden="true"
                />
                <span>{row.codenapkin}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Elastic bottom rule flush with section end */}
        <ElasticThread
          orientation="horizontal"
          color="rgba(29,43,58,0.16)"
          strokeWidth={1}
          maxDeflection={18}
          className="z-10 shrink-0"
        />
      </div>
    </section>
  );
}
