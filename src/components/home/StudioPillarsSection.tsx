'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CornerDownRight } from 'lucide-react';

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

export function StudioPillarsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const rowRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0, visible: false });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      let current = 0;
      rowRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const threshold = STICKY_BASE_TOP + idx * STRIP_HEIGHT_PX + 24;
        if (rect.top <= threshold) current = idx;
      });
      setActiveIdx(current);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  const scrollToStage = (idx: number) => {
    const target = rowRefs.current[idx];
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - (STICKY_BASE_TOP + idx * STRIP_HEIGHT_PX);
    window.scrollTo({
      top: Math.max(0, top),
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const nextIdx = (activeIdx + 1) % STUDIO_PILLARS.length;
  const activePillar = STUDIO_PILLARS[activeIdx];
  const nextPillar = STUDIO_PILLARS[nextIdx];

  return (
    <section
      ref={sectionRef}
      id="studio-flow"
      aria-label="Inside the CodeNapkin studio: Chapters, Videos, Notes, Practice, and Compiler"
      onMouseMove={(e) => {
        if (reducedMotion || !sectionRef.current) return;
        const rect = sectionRef.current.getBoundingClientRect();
        setCursorPos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          visible: true,
        });
      }}
      onMouseLeave={() => setCursorPos((prev) => ({ ...prev, visible: false }))}
      className="relative w-full bg-[#FFFDF6] border-t border-[#1D2B3A]/14 text-[#1D2B3A]"
    >
      {/* Subtle sharp-cornered cursor-following micro-tag (desktop pointer only) */}
      {!reducedMotion && cursorPos.visible && (
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(${cursorPos.x + 18}px, ${cursorPos.y + 18}px, 0)`,
          }}
          className="hidden lg:block pointer-events-none absolute top-0 left-0 z-40 bg-white border border-[#1D2B3A]/18 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#1D2B3A] shadow-[0_6px_18px_rgba(29,43,58,0.08)]"
        >
          {activePillar.pillText}
        </div>
      )}

      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-20 sm:pt-24 lg:pt-28 pb-6">
        {/* Intro band matching the reference editorial layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pb-14 sm:pb-16">
          <div className="lg:col-span-6 space-y-10">
            <div className="flex flex-wrap items-center gap-4">
              <div className="border border-[#1D2B3A]/16 bg-[#F6F1E6] px-4 py-3 min-w-[148px]">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#6E777F]">
                  Structure
                </p>
                <p className="mt-1 font-sans text-[12px] font-semibold uppercase tracking-[0.06em] text-[#1D2B3A]">
                  Zero-Fluff Flow
                </p>
              </div>
              <div className="border border-[#1D2B3A]/16 bg-[#1D2B3A] px-4 py-3 min-w-[148px] text-[#FFFDF6]">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#A8B4BF]">
                  Coverage
                </p>
                <p className="mt-1 font-sans text-[12px] font-semibold uppercase tracking-[0.06em]">
                  11 Core Tracks
                </p>
              </div>
            </div>

            <p className="font-sans font-normal text-[18px] sm:text-[21px] lg:text-[23px] leading-[1.38] tracking-[-0.015em] text-[#1D2B3A] max-w-[540px]">
              Our approach is built to shape real engineering skill with clarity and calm. Here&apos;s how every track moves you from your first line to working code.
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between gap-8 lg:items-end">
            <div className="w-full max-w-[420px] space-y-5">
              <p className="font-sans text-[13.5px] sm:text-[14.5px] leading-[1.68] text-[#4E5A64]">
                Every language shares the exact same five-room rhythm — chapters, curated videos, crisp napkin notes, guided drills, and a built-in runner. Because learning should move with you, not slow you down.
              </p>

              <Link
                href="/beginner"
                className="group inline-flex items-center gap-2.5 border border-[#1D2B3A] bg-transparent hover:bg-[#1D2B3A] text-[#1D2B3A] hover:text-[#FFFDF6] px-5 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.14em] transition-colors"
              >
                <span>Open Studio</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            {/* Sharp-cornered 2-row utility widget */}
            <div className="w-full max-w-[260px] border border-[#1D2B3A]/18 bg-white">
              <Link
                href="/beginner"
                className="flex items-center justify-between gap-3 bg-[#344E4C] hover:bg-[#1D2B3A] text-[#FFFDF6] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors"
              >
                <span>Start Learning</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => scrollToStage(nextIdx)}
                className="w-full flex items-center justify-between gap-3 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#1D2B3A] hover:bg-[#F6F1E6] transition-colors cursor-pointer"
              >
                <span>Next: {nextPillar.title}</span>
                <CornerDownRight className="w-3 h-3 text-[#344E4C]" />
              </button>
            </div>
          </div>
        </div>

        {/* Clean non-clipping sticky-stacking rows: 01 CHAPTERS .. 05 COMPILER */}
        <div className="relative border-b border-[#1D2B3A]/18">
          {STUDIO_PILLARS.map((pillar, idx) => {
            const isLast = idx === STUDIO_PILLARS.length - 1;
            const stickyTop = STICKY_BASE_TOP + idx * STRIP_HEIGHT_PX;
            const isActive = idx === activeIdx;

            return (
              <div
                key={pillar.num}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
                style={{
                  top: `${stickyTop}px`,
                  zIndex: 10 + idx,
                }}
                className={`relative bg-[#FFFDF6] md:sticky ${
                  isLast ? 'pb-2' : 'min-h-[380px] sm:min-h-[410px]'
                }`}
              >
                {/* Full-width 1px hairline rule with crisp Pine-Slate scroll progress overlay */}
                <div className="relative w-full h-px bg-[#1D2B3A]/20">
                  <div
                    style={{ width: `${pillar.progressPct}%` }}
                    className={`absolute left-0 top-0 h-[2px] -translate-y-px transition-colors duration-300 ${
                      isActive ? 'bg-[#344E4C]' : 'bg-[#1D2B3A]/45'
                    }`}
                  />
                </div>

                {/* Fixed-height 64px header strip — fits cleanly with zero clipping when stacked */}
                <button
                  type="button"
                  onClick={() => scrollToStage(idx)}
                  className="w-full h-[64px] grid grid-cols-12 gap-4 md:gap-8 items-center text-left bg-[#FFFDF6] hover:bg-[#F6F1E6]/55 transition-colors cursor-pointer px-1"
                >
                  <span className="col-span-2 font-sans font-semibold tabular-nums text-[26px] sm:text-[32px] lg:text-[34px] leading-none tracking-[-0.03em] text-[#1D2B3A]">
                    {pillar.num}
                  </span>

                  <span className="col-span-7 md:col-span-6 font-sans font-bold uppercase text-[28px] sm:text-[34px] lg:text-[38px] leading-none tracking-[-0.03em] text-[#1D2B3A]">
                    {pillar.title}
                  </span>

                  <span className="col-span-3 md:col-span-4 flex items-center justify-end gap-2 font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.14em] text-[#6E777F]">
                    <span className="hidden sm:inline">{pillar.pillText}</span>
                    <span
                      className={`inline-block w-1.5 h-1.5 rounded-full ${
                        isActive ? 'bg-[#344E4C]' : 'bg-[#1D2B3A]/20'
                      }`}
                    />
                  </span>
                </button>

                {/* Expanded detail band below the 64px header strip */}
                <div
                  className={`grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start bg-[#FFFDF6] ${
                    isLast ? 'pt-3 pb-4' : 'pt-8 sm:pt-10 pb-14 sm:pb-16'
                  }`}
                >
                  <div className="hidden md:block md:col-span-2" />

                  <div className={`md:col-span-5 ${isLast ? 'space-y-4' : 'space-y-6'}`}>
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
                    {isLast ? (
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
                    ) : (
                      <div className="w-full max-w-[300px] border border-[#1D2B3A]/14 bg-[#F6F1E6] px-5 py-4 flex items-center justify-between gap-4">
                        <div>
                          <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#6E777F]">
                            Room {pillar.num} / 05
                          </p>
                          <p className="mt-1 font-sans text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#1D2B3A]">
                            {pillar.pillText}
                          </p>
                        </div>
                        <span className="font-mono text-[10px] text-[#344E4C]">
                          {pillar.progressPct}%
                        </span>
                      </div>
                    )}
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
