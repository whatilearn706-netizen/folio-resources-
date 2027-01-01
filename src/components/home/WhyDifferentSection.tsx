'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, X } from 'lucide-react';
import { ElasticThread } from '@/components/home/ElasticThread';

interface ComparisonRow {
  category: string;
  others: string;
  codenapkin: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    category: 'Learning path',
    others: 'Random tutorials and scattered playlists',
    codenapkin: 'Structured, beginner-friendly roadmaps',
  },
  {
    category: 'Learning resources',
    others: 'Search across multiple websites',
    codenapkin: 'Chapters and videos in one place',
  },
  {
    category: 'Understanding',
    others: 'Long, overwhelming explanations',
    codenapkin: 'Simple, concise Napkin Notes',
  },
  {
    category: 'Practice',
    others: 'Find separate coding exercises',
    codenapkin: 'Practice alongside every learning chapter',
  },
  {
    category: 'Coding setup',
    others: 'Install IDEs and configure environments',
    codenapkin: 'Code directly in your browser',
  },
  {
    category: 'Doubts',
    others: 'Jump between forums and search results',
    codenapkin: 'Learn through a connected learning experience',
  },
  {
    category: 'Progress',
    others: 'Track progress manually',
    codenapkin: 'Track your learning journey',
  },
  {
    category: 'Consistency',
    others: 'Easy to lose motivation',
    codenapkin: 'Streaks, coins and rewards',
  },
  {
    category: 'Focus',
    others: 'Multiple tabs and distractions',
    codenapkin: 'One focused learning workspace',
  },
  {
    category: 'Experience',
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
  // 1) Whole comparison display smoothly zooms in from 0.88 -> 1.00 as it enters view
  // 2) Active row near viewport center gently zooms up (1.0 -> 1.028) for a crisp reading spotlight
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
      display.style.boxShadow = '';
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

      // 1) Whole display frame zoom-in: enters from bottom of viewport -> hits crisp 1.00 by 38% from top
      const enterProgress = clamp((vh - displayTop) / (vh * 0.68), 0, 1);
      // Smooth cubic ease-out so the zoom feels calm and weighted
      const eased = 1 - Math.pow(1 - enterProgress, 3);

      const minScale = isDesktop ? 0.88 : 0.94;
      const frameScale = minScale + (1 - minScale) * eased;
      const frameOpacity = 0.72 + 0.28 * eased;
      const liftY = (1 - eased) * (isDesktop ? 28 : 16);

      display.style.transform = `translate3d(0, ${liftY.toFixed(1)}px, 0) scale(${frameScale.toFixed(4)})`;
      display.style.opacity = frameOpacity.toFixed(3);
      display.style.boxShadow =
        eased > 0.08
          ? `0 ${Math.round(14 + 14 * eased)}px ${Math.round(32 + 22 * eased)}px -22px rgba(29,43,58,${(0.08 + 0.14 * eased).toFixed(3)})`
          : 'none';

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
          const focus = t * t * (3 - 2 * t); // smoothstep

          if (focus > 0.02) {
            const s = 1 + 0.024 * focus;
            row.style.transform = `scale(${s.toFixed(4)})`;
            row.style.zIndex = '5';
            row.style.backgroundColor = `rgba(255, 253, 246, ${(0.92 + 0.08 * focus).toFixed(2)})`;
            row.style.boxShadow = `0 ${Math.round(8 * focus)}px ${Math.round(24 * focus)}px -12px rgba(29,43,58,${(0.2 * focus).toFixed(3)})`;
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
          const op = 0.72 + 0.28 * focus;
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
      aria-label="Why CodeNapkin is different from other ways to learn coding"
      className="relative w-full bg-[#FFFDF6] border-t border-[#1D2B3A]/14 text-[#1D2B3A] overflow-x-clip"
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-16 sm:py-20 lg:py-24">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-end pb-10 sm:pb-12">
          <div className="md:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#6E777F]">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#B48536]" />
              <span>Why We Are Different</span>
            </div>

            <h2 className="font-sans font-extrabold uppercase text-[32px] sm:text-[42px] lg:text-[48px] leading-[0.98] tracking-[-0.035em] text-[#1D2B3A]">
              CodeNapkin
              <span className="text-[#845E21]"> vs. </span>
              Everyone Else
            </h2>
          </div>

          <div className="md:col-span-4 md:flex md:justify-end">
            <p className="font-sans text-[14.5px] sm:text-[15.5px] leading-[1.55] text-[#4E5A64] max-w-[340px]">
              Everything you normally juggle across ten tabs — organised into one calm, connected studio.
            </p>
          </div>
        </div>

        {/* Scroll-zoomed comparison display frame */}
        <div
          ref={displayRef}
          className="relative origin-top bg-[#FFFDF6] rounded-[8px] border border-[#1D2B3A]/14 will-change-transform"
        >
          {/* Elastic top rule matching Chapters & Rewards */}
          <ElasticThread
            orientation="horizontal"
            color="rgba(29,43,58,0.16)"
            strokeWidth={1}
            maxDeflection={18}
            className="z-10"
          />

          {/* Desktop & Tablet Swiss Comparison Ledger */}
          <div className="hidden md:block">
            {/* Column Header Row */}
            <div className="grid grid-cols-[minmax(170px,240px)_1fr_1fr] items-stretch border-b border-[#1D2B3A]/18 bg-[#FFFDF6]">
              <div className="py-4 pl-6 pr-6 flex items-center font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E777F]">
                Category
              </div>
              <div className="py-4 px-6 flex items-center gap-2 border-l border-[#1D2B3A]/10 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E777F]">
                <X className="w-3.5 h-3.5 text-[#B85D43]/80" strokeWidth={2.2} />
                <span>Everyone Else</span>
              </div>
              <div className="py-4 px-6 flex items-center gap-2 border-l border-[#344E4C]/25 bg-[#F6F1E6]/85 border-t-2 border-t-[#344E4C] -mt-[1px] rounded-tr-[7px] font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#344E4C]">
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#344E4C] text-[#FFFDF6]">
                  <Check className="w-2.5 h-2.5" strokeWidth={3} />
                </span>
                <span>CodeNapkin</span>
              </div>
            </div>

            {/* 10 Comparison Rows (each smoothly spotlights on scroll) */}
            <div>
              {COMPARISON_ROWS.map((row, idx) => (
                <div
                  key={row.category}
                  ref={(el) => {
                    desktopRowRefs.current[idx] = el;
                  }}
                  className={`relative group grid grid-cols-[minmax(170px,240px)_1fr_1fr] items-stretch origin-center transition-colors duration-200 hover:bg-[#F6F1E6]/35 ${
                    idx < COMPARISON_ROWS.length - 1 ? 'border-b border-[#1D2B3A]/10' : ''
                  }`}
                >
                  <div className="py-5 pl-6 pr-6 flex items-center">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1D2B3A] group-hover:text-[#344E4C] transition-colors">
                      {row.category}
                    </span>
                  </div>

                  <div className="py-5 px-6 flex items-center gap-3 border-l border-[#1D2B3A]/10 text-[14.5px] leading-[1.48] text-[#6E777F]">
                    <X
                      className="w-4 h-4 text-[#B85D43]/70 shrink-0"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>{row.others}</span>
                  </div>

                  <div className="py-5 px-6 flex items-center gap-3 border-l border-[#344E4C]/18 bg-[#F6F1E6]/55 group-hover:bg-[#EFE8D8]/75 transition-colors text-[14.5px] leading-[1.48] font-medium text-[#1D2B3A]">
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

          {/* Mobile Stacked Comparison Cards (gentle in-place center zoom, zero overflow) */}
          <div className="md:hidden divide-y divide-[#1D2B3A]/12 px-4">
            {COMPARISON_ROWS.map((row, idx) => (
              <div
                key={row.category}
                ref={(el) => {
                  mobileRowRefs.current[idx] = el;
                }}
                className="py-4 space-y-2 origin-center"
              >
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#845E21]">
                  {row.category}
                </p>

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

          {/* Elastic bottom rule */}
          <ElasticThread
            orientation="horizontal"
            color="rgba(29,43,58,0.16)"
            strokeWidth={1}
            maxDeflection={18}
            className="z-10"
          />
        </div>

        {/* Quiet closing strip */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E777F]">
            10 differences · <span className="text-[#1D2B3A] font-semibold">1 calm workspace</span>
          </p>

          <Link
            href="/beginner"
            className="group self-start sm:self-auto inline-flex items-center gap-2.5 bg-[#1D2B3A] hover:bg-[#344E4C] text-[#FFFDF6] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors"
          >
            <span>Start Learning Calmly</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
