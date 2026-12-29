'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, ChevronDown, Play } from 'lucide-react';

interface StudioPillar {
  num: string;
  title: string;
  microTag: string;
  pillText: string;
  capabilities: string[];
  description: string;
  ctaLabel: string;
  href: string;
  progressPct: number;
}

const STUDIO_PILLARS: StudioPillar[] = [
  {
    num: '01',
    title: 'CHAPTERS',
    microTag: '[ WHERE YOU BEGIN ]',
    pillText: 'FROM ZERO TO FLOW',
    capabilities: [
      'Structured Roadmaps',
      'Concept Breakdown',
      'Progress Tracking',
      'Zero-Fluff Sequence',
    ],
    description:
      'Every language is broken into clear, numbered chapters built to move you from day-one syntax to real understanding without guessing what comes next.',
    ctaLabel: 'Explore chapters',
    href: '/beginner?lang=java&section=chapters',
    progressPct: 22,
  },
  {
    num: '02',
    title: 'VIDEOS',
    microTag: '[ WATCH IT CLICK ]',
    pillText: 'CURATED & FOCUSED',
    capabilities: [
      'Hand-Picked Lessons',
      'Topic-Matched Clips',
      'No Algorithm Noise',
      'Beginner-First Pace',
    ],
    description:
      'Instead of digging through hundreds of scattered playlists, watch one focused lesson paired directly to the chapter you are studying right now.',
    ctaLabel: 'Watch videos',
    href: '/beginner?lang=java&section=videos',
    progressPct: 40,
  },
  {
    num: '03',
    title: 'NOTES',
    microTag: '[ SKETCHED, NOT BLOATED ]',
    pillText: 'READ & REMEMBER',
    capabilities: [
      'Scannable Summaries',
      'Syntax Cheat Sheets',
      'Clean Code Examples',
      'Quick Revision Ready',
    ],
    description:
      'Crisp digital-napkin notes that capture only what actually matters — easy to scan before an exam, interview, or late-night project session.',
    ctaLabel: 'Open notes',
    href: '/beginner?lang=java&section=notes',
    progressPct: 58,
  },
  {
    num: '04',
    title: 'PRACTICE',
    microTag: '[ BUILD MUSCLE MEMORY ]',
    pillText: 'LEARN BY DOING',
    capabilities: [
      'Bite-Sized Drills',
      'Logic Challenges',
      'Hands-On Mini Projects',
      'Instant Confidence Checks',
    ],
    description:
      'Reading teaches concepts; writing builds instinct. Move straight from theory into focused problems that lock every pattern into memory.',
    ctaLabel: 'Start practicing',
    href: '/beginner?lang=java&section=practice',
    progressPct: 78,
  },
  {
    num: '05',
    title: 'COMPILER',
    microTag: '[ RUN ON DAY ONE ]',
    pillText: 'CODE IN SECONDS',
    capabilities: [
      'Browser-Based Runner',
      'Multi-Language Support',
      'Zero Local Setup',
      'Save & Revisit Snippets',
    ],
    description:
      'Skip broken SDK installs, PATH errors, and heavy IDEs. Write, execute, test, and tweak real code directly beside your notes in one calm tab.',
    ctaLabel: 'Launch compiler',
    href: '/beginner?lang=java&section=compiler',
    progressPct: 100,
  },
];

// Sticky offsets: header (88px) + crisp 64px non-clipping strip per stage
const STICKY_BASE_TOP = 88;
const STRIP_HEIGHT_PX = 64;

function PillarVisual({ num }: { num: string }) {
  if (num === '01') {
    const items = [
      { n: '01', label: 'What is Java?', state: 'done' },
      { n: '02', label: 'Variables & Data Types', state: 'done' },
      { n: '03', label: 'Loops & Conditions', state: 'active' },
      { n: '04', label: 'Classes & Objects', state: 'next' },
    ];
    return (
      <div className="w-full max-w-[440px] border border-[#1D2B3A]/20 bg-[#F6F1E6] text-[#1D2B3A]">
        <div className="flex items-center justify-between px-5 py-2.5 border-b border-[#1D2B3A]/14 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E777F]">
          <span>Java · Chapter Sequence</span>
          <span className="text-[#344E4C]">04 Steps</span>
        </div>
        <div className="divide-y divide-[#1D2B3A]/10">
          {items.map((item) => (
            <div
              key={item.n}
              className={`flex items-center justify-between px-5 py-2.5 text-[12.5px] ${
                item.state === 'active'
                  ? 'bg-[#FFFDF6] font-semibold text-[#1D2B3A]'
                  : item.state === 'done'
                    ? 'text-[#344E4C]'
                    : 'text-[#6E777F]'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] opacity-70">{item.n}</span>
                <span>{item.label}</span>
              </div>
              {item.state === 'done' ? (
                <Check className="w-3.5 h-3.5 text-[#344E4C]" />
              ) : item.state === 'active' ? (
                <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] bg-[#344E4C] text-[#FFFDF6] px-2 py-0.5">
                  Now
                </span>
              ) : (
                <span className="font-mono text-[9.5px] opacity-50">Next</span>
              )}
            </div>
          ))}
        </div>
        <div className="px-5 py-2.5 border-t border-[#1D2B3A]/14 bg-[#FFFDF6] flex items-center gap-3">
          <div className="flex-1 h-1 bg-[#1D2B3A]/12">
            <div className="h-full w-1/2 bg-[#344E4C]" />
          </div>
          <span className="font-mono text-[10px] text-[#4E5A64]">2 / 4 done</span>
        </div>
      </div>
    );
  }

  if (num === '02') {
    return (
      <div className="w-full max-w-[440px] border border-[#1D2B3A] bg-[#1B2127] text-[#F4F6F8] overflow-hidden">
        <div className="flex items-center justify-between px-5 py-2.5 border-b border-white/10 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9AA6B2]">
          <span>Chapter 02 · Video Lesson</span>
          <span className="text-[#88B8B0]">08:42</span>
        </div>
        <div className="relative px-6 py-8 flex flex-col items-center justify-center bg-[#232A31]">
          <div className="w-11 h-11 bg-[#FFFDF6] text-[#1D2B3A] flex items-center justify-center border border-[#1D2B3A]">
            <Play className="w-4 h-4 fill-current ml-0.5" />
          </div>
          <p className="mt-3 font-sans text-[13.5px] font-medium tracking-[-0.01em] text-[#F4F6F8]">
            Variables &amp; Memory in 8 Minutes
          </p>
          <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#9AA6B2]">
            Zero distractions · Chapter matched
          </p>
        </div>
        <div className="px-5 py-2.5 border-t border-white/10 space-y-1.5">
          <div className="w-full h-1 bg-white/15">
            <div className="h-full w-[42%] bg-[#88B8B0]" />
          </div>
          <div className="flex items-center justify-between font-mono text-[9.5px] text-[#9AA6B2]">
            <span>03:38 · Core Types</span>
            <span>00:00 · 03:15 · 06:10</span>
          </div>
        </div>
      </div>
    );
  }

  if (num === '03') {
    const rows = [
      { key: 'int', desc: 'Whole numbers (42, -7)' },
      { key: 'double', desc: 'Decimal values (3.14)' },
      { key: 'boolean', desc: 'True / false flags' },
      { key: 'String', desc: 'Text sequences ("hi")' },
    ];
    return (
      <div className="w-full max-w-[440px] border border-[#1D2B3A]/20 bg-[#FFFDF6] text-[#1D2B3A]">
        <div className="flex items-center justify-between px-5 py-2.5 border-b border-[#1D2B3A]/14 bg-[#F6F1E6] font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E777F]">
          <span>Napkin Note · Page 02</span>
          <span className="text-[#6B2323]">Cheat Sheet</span>
        </div>
        <div className="px-5 py-3 border-b border-[#1D2B3A]/10">
          <p className="font-display-serif text-[20px] leading-tight text-[#6B2323]">
            Core Data Types
          </p>
        </div>
        <div className="divide-y divide-[#1D2B3A]/10">
          {rows.map((row) => (
            <div
              key={row.key}
              className="flex items-center justify-between px-5 py-2 text-[12.5px]"
            >
              <code className="font-mono font-semibold text-[#1D2B3A] bg-[#F6F1E6] px-2 py-0.5 text-[11px]">
                {row.key}
              </code>
              <span className="text-[#4E5A64]">{row.desc}</span>
            </div>
          ))}
        </div>
        <div className="px-5 py-2 border-t border-[#1D2B3A]/10 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#6E777F]">
          ★ Built for 15-second revision
        </div>
      </div>
    );
  }

  if (num === '04') {
    return (
      <div className="w-full max-w-[440px] border border-[#1D2B3A]/22 bg-[#F6F1E6] text-[#1D2B3A]">
        <div className="flex items-center justify-between px-5 py-2.5 border-b border-[#1D2B3A]/14 bg-[#1D2B3A] text-[#FFFDF6] font-mono text-[10px] uppercase tracking-[0.14em]">
          <span>Drill 03 · Quick Check</span>
          <span className="text-[#88B8B0]">Easy</span>
        </div>
        <div className="p-4 sm:p-5 space-y-3">
          <p className="font-sans text-[13px] font-medium leading-[1.45] text-[#1D2B3A]">
            Print <code className="font-mono bg-[#FFFDF6] border border-[#1D2B3A]/14 px-1.5 py-0.5 text-[11px]">&quot;Ready&quot;</code> three times using a loop.
          </p>
          <pre className="bg-[#FFFDF6] border border-[#1D2B3A]/14 px-3.5 py-2.5 font-mono text-[11.5px] leading-[1.55] text-[#1D2B3A] overflow-x-auto">
{`for (int i = 0; i < 3; i++) {
  System.out.println("Ready");
}`}
          </pre>
          <div className="flex items-center justify-between pt-0.5 font-mono text-[10.5px]">
            <span className="text-[#4E5A64]">› Ready · Ready · Ready</span>
            <span className="inline-flex items-center gap-1 bg-[#344E4C] text-[#FFFDF6] px-2 py-0.5 text-[9.5px] uppercase tracking-[0.1em]">
              <Check className="w-3 h-3" />
              Passed
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[440px] bg-[#1B2127] border border-[#1D2B3A] text-[#F4F6F8] p-4 sm:p-5">
      <div className="flex items-center justify-between pb-2 border-b border-white/10 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9AA6B2]">
        <span>Main.java · Live Sandbox</span>
        <span className="text-[#88B8B0]">● Zero Setup</span>
      </div>
      <pre className="mt-3 font-mono text-[12px] leading-[1.55] text-[#EAEFF2] overflow-x-auto">
{`public class Main {
  public static void main(String[] args) {
    System.out.println("Ready on day one.");
  }
}`}
      </pre>
      <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between font-mono text-[11px] text-[#9CC2BC]">
        <span>› Ready on day one.</span>
        <span className="text-[#A8B4BF]">0.14s</span>
      </div>
    </div>
  );
}

export function StudioPillarsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<Array<HTMLDivElement | null>>([]);
  const progressBarRefs = useRef<Array<HTMLDivElement | null>>([]);
  const foldTimerRef = useRef<number | null>(null);
  const foldRafRef = useRef<number | null>(null);
  const isAutoScrollingRef = useRef(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [allFolded, setAllFolded] = useState(false);
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const cancelFoldTransition = () => {
    if (foldTimerRef.current !== null) {
      window.clearTimeout(foldTimerRef.current);
      foldTimerRef.current = null;
    }
    if (foldRafRef.current !== null) {
      window.cancelAnimationFrame(foldRafRef.current);
      foldRafRef.current = null;
    }
    isAutoScrollingRef.current = false;
  };

  // Zero-jerk collapse: glide smoothly to #studio-flow's top FIRST (while heights are still intact),
  // THEN fold all 5 rows smoothly via CSS grid-template-rows with zero scroll clamping or jump!
  const collapseSmoothly = () => {
    cancelFoldTransition();
    const sec = sectionRef.current;
    if (!sec) {
      setOpenIdx(null);
      setAllFolded(true);
      return;
    }
    const headerHeight = window.innerWidth >= 640 ? STICKY_BASE_TOP : 78;
    const targetTop = Math.max(0, sec.getBoundingClientRect().top + window.scrollY - headerHeight);
    const startY = window.scrollY;
    const distance = targetTop - startY;

    if (reducedMotion || Math.abs(distance) < 40) {
      setOpenIdx(null);
      setAllFolded(true);
      return;
    }

    isAutoScrollingRef.current = true;
    const duration = 520;
    const t0 = performance.now();

    const onUserInterrupt = () => {
      cancelFoldTransition();
      window.removeEventListener('wheel', onUserInterrupt);
      window.removeEventListener('touchstart', onUserInterrupt);
    };
    window.addEventListener('wheel', onUserInterrupt, { passive: true, once: true });
    window.addEventListener('touchstart', onUserInterrupt, { passive: true, once: true });

    const step = (now: number) => {
      if (!isAutoScrollingRef.current) return;
      const p = Math.min(1, (now - t0) / duration);
      // Silky cubic ease-in-out
      const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      window.scrollTo({ top: startY + distance * eased, behavior: 'instant' as ScrollBehavior });

      if (p < 1) {
        foldRafRef.current = window.requestAnimationFrame(step);
      } else {
        foldRafRef.current = null;
        isAutoScrollingRef.current = false;
        window.removeEventListener('wheel', onUserInterrupt);
        window.removeEventListener('touchstart', onUserInterrupt);
        // Trigger smooth accordion fold on the next frame now that scrollY sits cleanly at flowTop
        window.requestAnimationFrame(() => {
          setOpenIdx(null);
          setAllFolded(true);
        });
      }
    };
    foldRafRef.current = window.requestAnimationFrame(step);
  };

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (allFolded) {
      if (foldTimerRef.current !== null) {
        window.clearTimeout(foldTimerRef.current);
        foldTimerRef.current = null;
      }
      // Once folded after revealing everything, leave all 5 top lines cleanly completed (100%)
      for (let i = 0; i < STUDIO_PILLARS.length; i++) {
        const bar = progressBarRefs.current[i];
        if (bar) {
          bar.style.transform = 'scaleX(1)';
          bar.style.opacity = '1';
        }
      }
      return;
    }

    let raf = 0;
    const measure = () => {
      raf = 0;
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      // Anchor progress completion to #studio-flow's own bottom so sections below (#rewards)
      // never stall 04 PRACTICE or 05 COMPILER progress lines
      const secEl = sectionRef.current;
      const secBottomDoc = secEl
        ? secEl.getBoundingClientRect().bottom + scrollY
        : document.documentElement.scrollHeight;
      const maxScroll = Math.max(1, secBottomDoc - vh);
      const headerHeight = window.innerWidth >= 640 ? STICKY_BASE_TOP : 78;
      const isDesktopSticky = window.innerWidth >= 768;

      // Compute strict sequential non-overlapping scroll ranges bounded to maxScroll
      // so EVERY row — including 04 PRACTICE and 05 COMPILER — smoothly completes 0% -> 100%
      const container = containerRef.current;
      let lastBarDone = false;
      if (container) {
        const containerTopDoc = container.getBoundingClientRect().top + scrollY;
        const triggers: number[] = [];
        let accH = 0;
        for (let i = 0; i < STUDIO_PILLARS.length; i++) {
          const stickyOffset = isDesktopSticky ? headerHeight + i * STRIP_HEIGHT_PX : headerHeight;
          triggers.push(containerTopDoc + accH - stickyOffset);
          accH += rowRefs.current[i]?.offsetHeight ?? 0;
        }

        const rawStart0 = Math.max(0, triggers[0] - 240);
        const usableSpan = Math.max(1, maxScroll - rawStart0);
        const minSeg = Math.min(180, usableSpan / (STUDIO_PILLARS.length + 1));

        const bounds = new Array<number>(STUDIO_PILLARS.length + 1);
        bounds[0] = rawStart0;
        bounds[STUDIO_PILLARS.length] = maxScroll;
        // Walk backwards from maxScroll so 04 PRACTICE & 05 COMPILER always finish inside the scrollable page
        for (let i = STUDIO_PILLARS.length - 1; i >= 1; i--) {
          bounds[i] = Math.min(triggers[i], bounds[i + 1] - minSeg);
        }
        // Guarantee strictly ascending bounds
        for (let i = 1; i < STUDIO_PILLARS.length; i++) {
          bounds[i] = Math.max(bounds[i - 1] + 1, bounds[i]);
        }

        let current = 0;
        for (let i = 0; i < STUDIO_PILLARS.length; i++) {
          const startY = bounds[i];
          const endY = Math.max(startY + 1, bounds[i + 1]);
          const pct = Math.max(0, Math.min(1, (scrollY - startY) / (endY - startY)));
          if (scrollY >= startY) current = i;
          if (i === STUDIO_PILLARS.length - 1 && pct >= 0.99) lastBarDone = true;
          const bar = progressBarRefs.current[i];
          if (bar) {
            bar.style.transform = `scaleX(${pct.toFixed(4)})`;
            bar.style.opacity = pct > 0.002 ? '1' : '0';
          }
        }
        setActiveIdx(current);
      } else {
        setActiveIdx(0);
      }

      // Once the user finishes revealing all 5 stages (05 line hits 100%) and rests on 05 COMPILER,
      // smoothly glide to #studio-flow top and fold every row into crisp 64px strips (zero jerk!)
      const lastEl = rowRefs.current[STUDIO_PILLARS.length - 1];
      if (lastEl && !isAutoScrollingRef.current) {
        const lastRect = lastEl.getBoundingClientRect();
        const atBottomOfSection =
          lastBarDone &&
          lastRect.top < window.innerHeight &&
          lastRect.bottom > 120 &&
          lastRect.bottom <= window.innerHeight + 20;
        if (atBottomOfSection) {
          if (foldTimerRef.current === null) {
            foldTimerRef.current = window.setTimeout(() => {
              foldTimerRef.current = null;
              collapseSmoothly();
            }, 1200);
          }
        } else if (foldTimerRef.current !== null) {
          window.clearTimeout(foldTimerRef.current);
          foldTimerRef.current = null;
        }
      }
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
      cancelFoldTransition();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allFolded, reducedMotion]);

  const handleRowClick = (idx: number) => {
    if (allFolded) {
      setOpenIdx((prev) => (prev === idx ? null : idx));
      return;
    }

    const container = containerRef.current;
    if (!container) return;
    // Measure natural stacked position from the non-sticky parent so clicking any
    // sticky header strip smoothly scrolls up/down and unfolds that stage in full
    const containerTopDoc = container.getBoundingClientRect().top + window.scrollY;
    let precedingHeight = 0;
    for (let i = 0; i < idx; i++) {
      precedingHeight += rowRefs.current[i]?.offsetHeight ?? 0;
    }
    const headerHeight = window.innerWidth >= 640 ? STICKY_BASE_TOP : 78;
    const isDesktopSticky = window.innerWidth >= 768;
    const stickyOffset = isDesktopSticky ? headerHeight + idx * STRIP_HEIGHT_PX : headerHeight;
    const targetTop = containerTopDoc + precedingHeight - stickyOffset;
    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      ref={sectionRef}
      id="studio-flow"
      aria-label="Inside the CodeNapkin studio: Chapters, Videos, Notes, Practice, and Compiler"
      style={{ overflowAnchor: 'none' }}
      className="relative w-full bg-[#FFFDF6] border-t border-[#1D2B3A]/14 text-[#1D2B3A]"
    >
      <div
        className={`w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-11 sm:pt-[52px] transition-[padding] duration-[460ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          allFolded ? 'pb-12 sm:pb-14' : 'pb-16 sm:pb-20'
        }`}
      >
        {/* Clean minimal editorial intro band */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8 items-end pb-12 sm:pb-16">
          <div className="md:col-span-8 space-y-5">
            <p className="font-mono text-[10.5px] tracking-[0.18em] uppercase text-[#6E777F]">
              [ FIVE CONNECTED TOOLS · ONE CALM NOTEBOOK ]
            </p>
            <p className="font-sans font-normal text-[17px] sm:text-[20px] lg:text-[23px] leading-[1.42] tracking-[-0.015em] text-[#1D2B3A] max-w-[660px]">
              Our approach is built to make learning code feel clear and unhurried. Here&apos;s how every track moves you from your first idea to working code.
            </p>
          </div>

          <div className="md:col-span-4 flex flex-wrap items-center md:justify-end gap-4">
            <button
              type="button"
              onClick={() => {
                if (allFolded) {
                  cancelFoldTransition();
                  setAllFolded(false);
                  setOpenIdx(null);
                } else {
                  collapseSmoothly();
                }
              }}
              className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#6E777F] hover:text-[#1D2B3A] underline underline-offset-4 transition-colors cursor-pointer"
            >
              {allFolded ? 'Expand all' : 'Fold all'}
            </button>
            <Link
              href="/beginner"
              className="group inline-flex items-center gap-2.5 bg-[#1D2B3A] hover:bg-[#344E4C] text-[#FFFDF6] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors"
            >
              <span>Open Studio</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Clean non-clipping sticky-stacking rows (auto-folds into a compact 64px accordion once revealed) */}
        <div ref={containerRef} className="relative border-b border-[#1D2B3A]/18">
          {STUDIO_PILLARS.map((pillar, idx) => {
            const isLast = idx === STUDIO_PILLARS.length - 1;
            const stickyTop = STICKY_BASE_TOP + idx * STRIP_HEIGHT_PX;
            const isRowActive = allFolded ? openIdx === idx : idx === activeIdx;
            const isBodyOpen = allFolded ? openIdx === idx : true;

            return (
              <div
                key={pillar.num}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
                style={
                  allFolded
                    ? undefined
                    : {
                        top: `${stickyTop}px`,
                        zIndex: 10 + idx,
                      }
                }
                className={`relative bg-[#FFFDF6] ${
                  allFolded ? '' : 'md:sticky'
                }`}
              >
                {/* Full-width 1px hairline rule with live sequential scroll-driven completion bar */}
                <div className="relative w-full h-px bg-[#1D2B3A]/14">
                  <div
                    ref={(el) => {
                      progressBarRefs.current[idx] = el;
                    }}
                    style={{
                      transform: 'scaleX(0)',
                      transformOrigin: 'left center',
                      opacity: 0,
                    }}
                    className={`absolute left-0 top-0 w-full will-change-transform transition-[height,background-color,transform] duration-300 ${
                      allFolded && !isBodyOpen
                        ? 'h-px bg-[#1D2B3A]/35'
                        : isRowActive
                          ? 'h-[2px] -translate-y-px bg-[#344E4C]'
                          : 'h-[2px] -translate-y-px bg-[#1D2B3A]/60'
                    }`}
                  />
                </div>

                {/* Minimal sleek index strip (48px when folded, smoothly expands to 64px when active/open) */}
                <button
                  type="button"
                  aria-expanded={allFolded ? isBodyOpen : isRowActive}
                  onClick={() => handleRowClick(idx)}
                  className={`w-full grid grid-cols-12 gap-4 md:gap-8 items-center text-left transition-[height,background-color,padding] duration-[460ms] ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer px-1 ${
                    allFolded && !isBodyOpen
                      ? 'h-[48px] bg-[#FFFDF6] hover:bg-[#F6F1E6]/55'
                      : allFolded && isBodyOpen
                        ? 'h-[58px] bg-[#F6F1E6]/55'
                        : 'h-[64px] bg-[#FFFDF6] hover:bg-[#F6F1E6]/65'
                  }`}
                >
                  <span
                    className={`col-span-2 font-sans tabular-nums leading-none transition-[font-size,color] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      allFolded && !isBodyOpen
                        ? 'font-medium text-[13px] sm:text-[14px] tracking-[0.04em] text-[#6E777F]'
                        : 'font-semibold text-[26px] sm:text-[32px] lg:text-[34px] tracking-[-0.03em] text-[#1D2B3A]'
                    }`}
                  >
                    {pillar.num}
                  </span>

                  <span
                    className={`col-span-7 md:col-span-6 font-sans uppercase leading-none transition-[font-size,letter-spacing,color] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      allFolded && !isBodyOpen
                        ? 'font-medium text-[14px] sm:text-[16px] tracking-[0.12em] text-[#1D2B3A]/88'
                        : 'font-bold text-[28px] sm:text-[34px] lg:text-[38px] tracking-[-0.03em] text-[#1D2B3A]'
                    }`}
                  >
                    {pillar.title}
                  </span>

                  <span className="col-span-3 md:col-span-4 flex items-center justify-end gap-2.5 font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.14em] text-[#6E777F]">
                    <span
                      className={`hidden sm:inline transition-opacity duration-300 ${
                        allFolded && !isBodyOpen ? 'opacity-65' : 'opacity-100'
                      }`}
                    >
                      {pillar.pillText}
                    </span>
                    <span
                      className={`inline-block rounded-full transition-all duration-300 ${
                        allFolded && !isBodyOpen
                          ? 'w-1 h-1 bg-[#344E4C]/55'
                          : isRowActive
                            ? 'w-1.5 h-1.5 bg-[#344E4C]'
                            : 'w-1.5 h-1.5 bg-[#1D2B3A]/20'
                      }`}
                    />
                    <ChevronDown
                      className={`transition-all duration-300 ${
                        allFolded && !isBodyOpen ? 'w-3 h-3 text-[#6E777F]/75' : 'w-3.5 h-3.5 text-[#4E5A64]'
                      } ${isRowActive ? 'rotate-180 text-[#344E4C]' : ''}`}
                    />
                  </span>
                </button>

                {/* Collapsible detail band below the 64px header strip (height lives inside overflow-hidden for zero-snap animation) */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-[460ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isBodyOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div
                      className={`grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start bg-[#FFFDF6] ${
                        allFolded
                          ? 'pt-6 sm:pt-8 pb-10 sm:pb-12'
                          : isLast
                            ? 'pt-4 pb-6'
                            : 'pt-8 sm:pt-10 pb-16 sm:pb-20 min-h-[316px] sm:min-h-[346px]'
                      }`}
                    >
                      <div className="hidden md:block md:col-span-2" />

                      <div className={`md:col-span-5 ${isLast && !allFolded ? 'space-y-4' : 'space-y-6'}`}>
                        <p className="font-sans text-[14px] sm:text-[15px] leading-[1.6] text-[#4E5A64] max-w-[440px]">
                          {pillar.description}
                        </p>

                        <div className="space-y-2 pt-1">
                          <p className="font-mono text-[10px] tracking-[0.15em] uppercase text-[#7A848C]">
                            {pillar.microTag}
                          </p>
                          <ul className="space-y-1 text-[13.5px] leading-[1.5] text-[#1D2B3A] font-medium">
                            {pillar.capabilities.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-1">
                          <Link
                            href={pillar.href}
                            className="group/cta inline-flex items-center gap-2 border border-[#1D2B3A]/28 hover:border-[#1D2B3A] bg-white hover:bg-[#1D2B3A] text-[#1D2B3A] hover:text-[#FFFDF6] px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.13em] transition-colors"
                          >
                            <span>{pillar.ctaLabel}</span>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/cta:translate-x-0.5" />
                          </Link>
                        </div>
                      </div>

                      <div className="md:col-span-5 flex md:justify-end">
                        <PillarVisual num={pillar.num} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
