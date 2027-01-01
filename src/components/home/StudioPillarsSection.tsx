'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, ChevronDown, Play } from 'lucide-react';
import { ElasticThread, type ElasticThreadHandle } from '@/components/home/ElasticThread';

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
const STICKY_BASE_TOP = 104;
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
  const threadRefs = useRef<Array<ElasticThreadHandle | null>>([]);
  const bottomThreadRef = useRef<ElasticThreadHandle | null>(null);
  const progressValuesRef = useRef<number[]>(STUDIO_PILLARS.map(() => 0));
  const ripplePlayedRef = useRef(false);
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
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange);
    }
    return () => {
      if (typeof mq.removeEventListener === 'function') {
        mq.removeEventListener('change', onChange);
      }
    };
  }, []);

  // One-time gentle staggered ripple when #studio-flow scrolls into view
  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec || reducedMotion || ripplePlayedRef.current || typeof IntersectionObserver === 'undefined') return;
    const timers: number[] = [];
    const io = new IntersectionObserver(
      (entries) => {
        if (ripplePlayedRef.current) return;
        if (!entries.some((e) => e.isIntersecting)) return;
        ripplePlayedRef.current = true;
        io.disconnect();
        const peaks = [0.76, 0.56, 0.44, 0.28, 0.62, 0.5];
        const dirs = [1, -1, -1, -1, 1, -1];
        for (let i = 0; i <= STUDIO_PILLARS.length; i++) {
          const t = window.setTimeout(() => {
            const handle = i < STUDIO_PILLARS.length ? threadRefs.current[i] : bottomThreadRef.current;
            handle?.pluck(peaks[i] ?? 0.5, dirs[i] * 210, dirs[i] * 6);
          }, i * 85);
          timers.push(t);
        }
      },
      { threshold: 0.18 }
    );
    io.observe(sec);
    return () => {
      io.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [reducedMotion]);

  // Sync elastic thread progress bar styling whenever folded/active state changes
  useEffect(() => {
    for (let i = 0; i < STUDIO_PILLARS.length; i++) {
      const isRowActive = allFolded ? openIdx === i : i === activeIdx;
      const isBodyOpen = allFolded ? openIdx === i : true;
      const pct = allFolded ? 1 : progressValuesRef.current[i] ?? 0;
      const stroke =
        allFolded && !isBodyOpen
          ? 'rgba(29,43,58,0.35)'
          : isRowActive
            ? '#344E4C'
            : 'rgba(29,43,58,0.6)';
      const strokeWidth = allFolded && !isBodyOpen ? 1.1 : 2;
      threadRefs.current[i]?.setProgress(pct, {
        stroke,
        strokeWidth,
        opacity: pct > 0.002 ? 1 : 0,
      });
    }
  }, [activeIdx, allFolded, openIdx]);

  useEffect(() => {
    if (allFolded) {
      if (foldTimerRef.current !== null) {
        window.clearTimeout(foldTimerRef.current);
        foldTimerRef.current = null;
      }
      // Once folded after revealing everything, leave all 5 top threads cleanly completed (100%)
      for (let i = 0; i < STUDIO_PILLARS.length; i++) {
        progressValuesRef.current[i] = 1;
        const isBodyOpen = openIdx === i;
        threadRefs.current[i]?.setProgress(1, {
          stroke: isBodyOpen ? '#344E4C' : 'rgba(29,43,58,0.35)',
          strokeWidth: isBodyOpen ? 2 : 1.1,
          opacity: 1,
        });
      }
      return;
    }

    let raf = 0;
    let lastActive = -1;
    // Cached geometry eliminates forced synchronous layout reflows during scroll
    let secBottomDoc = 0;
    let containerTopDoc = 0;
    let lastRowTopDoc = 0;
    let lastRowBottomDoc = 0;
    let rowHeights = STUDIO_PILLARS.map(() => 0);

    const refreshGeometry = () => {
      const sy = window.scrollY;
      const secEl = sectionRef.current;
      const container = containerRef.current;
      secBottomDoc = secEl
        ? secEl.getBoundingClientRect().bottom + sy
        : document.documentElement.scrollHeight;
      if (container) {
        containerTopDoc = container.getBoundingClientRect().top + sy;
      }
      rowHeights = STUDIO_PILLARS.map((_, i) => rowRefs.current[i]?.offsetHeight ?? 0);
      const lastEl = rowRefs.current[STUDIO_PILLARS.length - 1];
      if (lastEl) {
        const lr = lastEl.getBoundingClientRect();
        lastRowTopDoc = lr.top + sy;
        lastRowBottomDoc = lr.bottom + sy;
      }
    };

    refreshGeometry();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(refreshGeometry) : null;
    if (ro && sectionRef.current) ro.observe(sectionRef.current);

    const measure = () => {
      raf = 0;
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const maxScroll = Math.max(1, secBottomDoc - vh);
      const headerHeight = window.innerWidth >= 640 ? STICKY_BASE_TOP : 78;
      const isDesktopSticky = window.innerWidth >= 768;

      let lastBarDone = false;
      if (containerRef.current) {
        const triggers: number[] = [];
        let accH = 0;
        for (let i = 0; i < STUDIO_PILLARS.length; i++) {
          const stickyOffset = isDesktopSticky ? headerHeight + i * STRIP_HEIGHT_PX : headerHeight;
          triggers.push(containerTopDoc + accH - stickyOffset);
          accH += rowHeights[i];
        }

        const rawStart0 = Math.max(0, triggers[0] - 240);
        const usableSpan = Math.max(1, maxScroll - rawStart0);
        const minSeg = Math.min(180, usableSpan / (STUDIO_PILLARS.length + 1));

        const bounds = new Array<number>(STUDIO_PILLARS.length + 1);
        bounds[0] = rawStart0;
        bounds[STUDIO_PILLARS.length] = maxScroll;
        for (let i = STUDIO_PILLARS.length - 1; i >= 1; i--) {
          bounds[i] = Math.min(triggers[i], bounds[i + 1] - minSeg);
        }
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
          progressValuesRef.current[i] = pct;
          threadRefs.current[i]?.setProgress(pct, {
            stroke: i === current ? '#344E4C' : 'rgba(29,43,58,0.6)',
            strokeWidth: 2,
            opacity: pct > 0.002 ? 1 : 0,
          });
        }
        if (current !== lastActive) {
          lastActive = current;
          setActiveIdx(current);
        }
      } else if (lastActive !== 0) {
        lastActive = 0;
        setActiveIdx(0);
      }

      if (lastRowBottomDoc > 0 && !isAutoScrollingRef.current) {
        const lastTop = lastRowTopDoc - scrollY;
        const lastBottom = lastRowBottomDoc - scrollY;
        const atBottomOfSection =
          lastBarDone &&
          lastTop < vh &&
          lastBottom > 120 &&
          lastBottom <= vh + 20;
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
    const onResize = () => {
      refreshGeometry();
      onScroll();
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (raf) window.cancelAnimationFrame(raf);
      cancelFoldTransition();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allFolded, reducedMotion]);

  const handleRowClick = (idx: number) => {
    threadRefs.current[idx]?.pluck(0.45, idx % 2 === 0 ? 185 : -185, idx % 2 === 0 ? 5 : -5);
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
          <div className="md:col-span-8">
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

        {/* Clean non-clipping sticky-stacking rows with interactive taut-rule elastic threads */}
        <div ref={containerRef} className="relative">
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
                {/* Elastic taut hairline rule with live sequential scroll-driven completion bar */}
                <ElasticThread
                  ref={(el) => {
                    threadRefs.current[idx] = el;
                  }}
                  orientation="horizontal"
                  color="rgba(29,43,58,0.16)"
                  strokeWidth={1}
                  showProgress
                  progressColor={isRowActive ? '#344E4C' : 'rgba(29,43,58,0.6)'}
                  progressWidth={2}
                  maxDeflection={22}
                  className="z-20"
                />

                {/* Fixed-height 64px header strip — exact same bold typography whether folded or open */}
                <button
                  type="button"
                  aria-expanded={allFolded ? isBodyOpen : isRowActive}
                  onClick={() => handleRowClick(idx)}
                  className={`w-full h-[64px] grid grid-cols-12 gap-4 md:gap-8 items-center text-left transition-colors duration-300 cursor-pointer px-1 ${
                    allFolded && isBodyOpen
                      ? 'bg-[#F6F1E6]/55'
                      : 'bg-[#FFFDF6] hover:bg-[#F6F1E6]/65'
                  }`}
                >
                  <span className="col-span-2 font-sans font-semibold tabular-nums text-[26px] sm:text-[32px] lg:text-[34px] leading-none tracking-[-0.03em] text-[#1D2B3A]">
                    {pillar.num}
                  </span>

                  <span className="col-span-7 md:col-span-6 font-sans font-bold uppercase text-[28px] sm:text-[34px] lg:text-[38px] leading-none tracking-[-0.03em] text-[#1D2B3A]">
                    {pillar.title}
                  </span>

                  <span className="col-span-3 md:col-span-4 flex items-center justify-end gap-2.5 font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.14em] text-[#6E777F]">
                    <span className="hidden sm:inline">{pillar.pillText}</span>
                    <span
                      className={`inline-block w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
                        isRowActive ? 'bg-[#344E4C]' : 'bg-[#1D2B3A]/20'
                      }`}
                    />
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-[#4E5A64] transition-transform duration-300 ${
                        isRowActive ? 'rotate-180 text-[#344E4C]' : ''
                      }`}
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
                          <button
                            type="button"
                            disabled
                            aria-disabled="true"
                            className="inline-flex items-center gap-2 border border-[#1D2B3A]/28 bg-white text-[#1D2B3A] px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.13em] cursor-default select-none"
                          >
                            <span>{pillar.ctaLabel}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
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

          {/* Closing bottom elastic thread */}
          <ElasticThread
            ref={bottomThreadRef}
            orientation="horizontal"
            color="rgba(29,43,58,0.22)"
            strokeWidth={1}
            maxDeflection={20}
            className="z-20"
          />
        </div>

        <div className="mt-4 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#6E777F]">
          <span>Pull a rule, let it go</span>
          <span className="hidden sm:inline">05 rulings · held taut</span>
        </div>
      </div>
    </section>
  );
}
