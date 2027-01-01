'use client';

import React, { useEffect, useRef } from 'react';
import { Check, X } from 'lucide-react';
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
  const glowOrbRef = useRef<HTMLDivElement | null>(null);
  const desktopRowRefs = useRef<Array<HTMLDivElement | null>>([]);
  const mobileRowRefs = useRef<Array<HTMLDivElement | null>>([]);

  // Combined scroll-zoom + optimized cursor interaction (pure GPU compositor, zero reflows):
  // - Scroll zoom: board lifts & zooms 0.88 -> 1.00 entering view; center row spotlights smoothly
  // - Cursor (fine pointer only): subtle 3D tilt (<=1.3deg), floating warm spotlight orb via translate3d,
  //   and smooth hover-row zoom priority — zero React re-renders, zero getBoundingClientRect on move,
  //   zero idle loops once settled, and paused offscreen.
  useEffect(() => {
    const sec = sectionRef.current;
    const display = displayRef.current;
    if (!sec || !display) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    let reduced = mq.matches;
    let finePointer = pointerMq.matches;

    const resetTransforms = () => {
      display.style.transform = '';
      display.style.opacity = '';
      display.style.boxShadow = '';
      if (glowOrbRef.current) {
        glowOrbRef.current.style.opacity = '0';
      }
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
    const onPointerCapChange = (e: MediaQueryListEvent) => {
      finePointer = e.matches;
      if (!finePointer) {
        cursorInside = false;
        hoveredIdx = -1;
        targetRx = 0;
        targetRy = 0;
        if (glowOrbRef.current) glowOrbRef.current.style.opacity = '0';
      }
    };

    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onMotionChange);
    }
    if (typeof pointerMq.addEventListener === 'function') {
      pointerMq.addEventListener('change', onPointerCapChange);
    }

    let inView = typeof IntersectionObserver === 'undefined';
    let rafId = 0;
    let lastTs = 0;

    // Cached geometry (updated ONLY on mount, resize, or entering view — never on scroll/move)
    let displayTopDoc = 0;
    let displayLeftDoc = 0;
    let displayWidth = 0;
    let displayHeight = 0;
    let isDesktop = window.innerWidth >= 768;
    let desktopCentersDoc: number[] = [];
    let mobileCentersDoc: number[] = [];
    const rowFocus = new Float32Array(COMPARISON_ROWS.length);

    // Cursor animation state (smoothed via exponential lerp inside rAF)
    let cursorInside = false;
    let hoveredIdx = -1;
    let targetGx = 0;
    let targetGy = 0;
    let curGx = 0;
    let curGy = 0;
    let curGlowOp = 0;
    let targetRx = 0;
    let targetRy = 0;
    let curRx = 0;
    let curRy = 0;

    const measure = () => {
      const sy = window.scrollY;
      const sx = window.scrollX;
      isDesktop = window.innerWidth >= 768;
      const dr = display.getBoundingClientRect();
      displayTopDoc = dr.top + sy;
      displayLeftDoc = dr.left + sx;
      displayWidth = dr.width;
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

    const paint = (nowTs: number) => {
      rafId = 0;
      if (reduced || !inView) {
        lastTs = 0;
        return;
      }

      const dt = lastTs > 0 ? Math.min(0.05, Math.max(0.004, (nowTs - lastTs) / 1000)) : 1 / 60;
      lastTs = nowTs;
      const alphaFast = 1 - Math.exp(-12 * dt);
      const alphaRow = 1 - Math.exp(-14 * dt);
      let keepAnimating = false;

      const sy = window.scrollY;
      const vh = window.innerHeight;
      const displayTop = displayTopDoc - sy;

      // Smooth cursor glow + tilt damping
      const targetGlowOp = cursorInside && finePointer && isDesktop ? 1 : 0;
      curGx += (targetGx - curGx) * alphaFast;
      curGy += (targetGy - curGy) * alphaFast;
      curGlowOp += (targetGlowOp - curGlowOp) * alphaFast;
      curRx += (targetRx - curRx) * alphaFast;
      curRy += (targetRy - curRy) * alphaFast;

      if (
        Math.abs(targetGx - curGx) > 0.4 ||
        Math.abs(targetGy - curGy) > 0.4 ||
        Math.abs(targetGlowOp - curGlowOp) > 0.01 ||
        Math.abs(targetRx - curRx) > 0.01 ||
        Math.abs(targetRy - curRy) > 0.01
      ) {
        keepAnimating = true;
      }

      // 1) Whole display frame zoom-in + ultra-subtle cursor 3D tilt (single GPU transform)
      const enterProgress = clamp((vh - displayTop) / (vh * 0.68), 0, 1);
      const eased = 1 - Math.pow(1 - enterProgress, 3);
      const minScale = isDesktop ? 0.88 : 0.94;
      const frameScale = minScale + (1 - minScale) * eased;
      const frameOpacity = 0.72 + 0.28 * eased;
      const liftY = (1 - eased) * (isDesktop ? 28 : 16);

      if (isDesktop && (Math.abs(curRx) > 0.01 || Math.abs(curRy) > 0.01)) {
        display.style.transform = `perspective(1200px) translate3d(0, ${liftY.toFixed(1)}px, 0) scale(${frameScale.toFixed(4)}) rotateX(${curRx.toFixed(2)}deg) rotateY(${curRy.toFixed(2)}deg)`;
      } else {
        display.style.transform = `translate3d(0, ${liftY.toFixed(1)}px, 0) scale(${frameScale.toFixed(4)})`;
      }
      display.style.opacity = frameOpacity.toFixed(3);
      display.style.boxShadow =
        eased > 0.08
          ? `0 ${Math.round(14 + 14 * eased)}px ${Math.round(32 + 22 * eased)}px -22px rgba(29,43,58,${(0.08 + 0.14 * eased).toFixed(3)})`
          : 'none';

      // Floating compositor-only cursor spotlight orb (never triggers gradient repaint!)
      const orb = glowOrbRef.current;
      if (orb) {
        if (curGlowOp > 0.01) {
          orb.style.opacity = curGlowOp.toFixed(3);
          orb.style.transform = `translate3d(${(curGx - 210).toFixed(1)}px, ${(curGy - 210).toFixed(1)}px, 0)`;
        } else {
          orb.style.opacity = '0';
        }
      }

      // 2) Per-row reading spotlight (cursor hover takes crisp priority over scroll center)
      const focusY = vh * 0.5;
      if (isDesktop) {
        for (let i = 0; i < desktopRowRefs.current.length; i++) {
          const row = desktopRowRefs.current[i];
          if (!row || displayHeight <= 0) continue;

          let targetFocus = 0;
          if (cursorInside && hoveredIdx >= 0) {
            // Smooth spotlight strictly on hovered row (subtle echo on immediate neighbors)
            const delta = Math.abs(i - hoveredIdx);
            targetFocus = delta === 0 ? 1 : delta === 1 ? 0.22 : 0;
          } else {
            const rowCenter = desktopCentersDoc[i] - sy;
            const dist = Math.abs(rowCenter - focusY);
            const span = Math.max(180, vh * 0.26);
            const t = clamp(1 - dist / span, 0, 1);
            targetFocus = t * t * (3 - 2 * t);
          }

          rowFocus[i] += (targetFocus - rowFocus[i]) * alphaRow;
          const f = rowFocus[i];
          if (Math.abs(targetFocus - f) > 0.008) keepAnimating = true;

          if (f > 0.015) {
            const s = 1 + 0.024 * f;
            row.style.transform = `scale(${s.toFixed(4)})`;
            row.style.zIndex = f > 0.55 ? '6' : '3';
            row.style.backgroundColor = `rgba(255, 253, 246, ${(0.9 + 0.1 * f).toFixed(2)})`;
            row.style.boxShadow = `0 ${Math.round(8 * f)}px ${Math.round(24 * f)}px -12px rgba(29,43,58,${(0.2 * f).toFixed(3)})`;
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

      if (keepAnimating) {
        rafId = window.requestAnimationFrame(paint);
      } else {
        lastTs = 0;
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

    // Pure arithmetic pointermove (ZERO getBoundingClientRect calls!)
    const onPointerMove = (e: PointerEvent) => {
      if (reduced || !finePointer || !isDesktop || !inView || displayWidth <= 0) return;
      const docX = e.clientX + window.scrollX;
      const docY = e.clientY + window.scrollY;
      const localX = clamp(docX - displayLeftDoc, 0, displayWidth);
      const localY = clamp(docY - displayTopDoc, 0, displayHeight);

      if (!cursorInside) {
        curGx = localX;
        curGy = localY;
      }
      cursorInside = true;
      targetGx = localX;
      targetGy = localY;

      const nx = (localX / Math.max(1, displayWidth)) * 2 - 1; // -1..1
      const ny = (localY / Math.max(1, displayHeight)) * 2 - 1; // -1..1
      targetRy = nx * 1.15;
      targetRx = -ny * 0.95;

      // Nearest desktop row by cached vertical centers
      let best = -1;
      let bestDist = Infinity;
      for (let i = 0; i < desktopCentersDoc.length; i++) {
        const d = Math.abs(docY - desktopCentersDoc[i]);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      }
      hoveredIdx = bestDist < 52 ? best : -1;
      schedulePaint();
    };

    const onPointerLeave = () => {
      cursorInside = false;
      hoveredIdx = -1;
      targetRx = 0;
      targetRy = 0;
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
              } else {
                cursorInside = false;
                hoveredIdx = -1;
                targetRx = 0;
                targetRy = 0;
              }
            },
            { rootMargin: '160px 0px' }
          )
        : null;
    io?.observe(sec);

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
    ro?.observe(display);

    measure();
    paint(performance.now());

    window.addEventListener('scroll', schedulePaint, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    display.addEventListener('pointermove', onPointerMove, { passive: true });
    display.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      io?.disconnect();
      ro?.disconnect();
      if (typeof mq.removeEventListener === 'function') {
        mq.removeEventListener('change', onMotionChange);
      }
      if (typeof pointerMq.removeEventListener === 'function') {
        pointerMq.removeEventListener('change', onPointerCapChange);
      }
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedulePaint);
      window.removeEventListener('resize', onResize);
      display.removeEventListener('pointermove', onPointerMove);
      display.removeEventListener('pointerleave', onPointerLeave);
      resetTransforms();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="why-different"
      aria-label="Everyone vs. CodeNapkin comparison"
      className="relative w-full bg-[#FFFDF6] border-t border-[#1D2B3A]/14 text-[#1D2B3A] overflow-x-clip"
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-16 sm:py-20 lg:py-24">
        {/* Minimal Editorial Headline */}
        <div className="pb-10 sm:pb-12">
          <h2 className="font-sans font-extrabold uppercase text-[32px] sm:text-[42px] lg:text-[48px] leading-[0.98] tracking-[-0.035em] text-[#1D2B3A]">
            Everyone
            <span className="text-[#845E21]"> vs. </span>
            CodeNapkin
          </h2>
        </div>

        {/* Scroll-zoomed & cursor-interactive comparison display frame */}
        <div
          ref={displayRef}
          className="relative origin-top bg-[#FFFDF6] rounded-[8px] border border-[#1D2B3A]/14 will-change-transform"
        >
          {/* Compositor-only soft cursor spotlight glow (clipped cleanly without clipping zoomed rows!) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[8px] z-10"
          >
            <div
              ref={glowOrbRef}
              style={{
                width: 420,
                height: 420,
                opacity: 0,
                background:
                  'radial-gradient(circle, rgba(180,133,54,0.13) 0%, rgba(52,78,76,0.06) 44%, transparent 72%)',
                willChange: 'transform, opacity',
              }}
              className="absolute top-0 left-0 rounded-full"
            />
          </div>

          {/* Elastic top rule matching Chapters & Rewards */}
          <ElasticThread
            orientation="horizontal"
            color="rgba(29,43,58,0.16)"
            strokeWidth={1}
            maxDeflection={18}
            className="z-20"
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

            {/* 10 Comparison Rows (smoothly zoom on scroll OR cursor hover) */}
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
            className="z-20"
          />
        </div>
      </div>
    </section>
  );
}
