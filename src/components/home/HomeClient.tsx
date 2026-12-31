'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CalendarCheck,
  Code2,
  FileText,
  PlayCircle,
  Terminal,
} from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { ScrollReveal } from '@/components/ScrollReveal';
import { TechLogo, type TechLogoId } from '@/components/TechLogos';
import { MOTION_EASE } from '@/lib/motion';

type TrackFilter = 'all' | 'languages' | 'web' | 'databases' | 'data';

const FILTERS: Array<{ id: TrackFilter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages' },
  { id: 'web', label: 'Web & UI' },
  { id: 'databases', label: 'Databases' },
  { id: 'data', label: 'Data' },
];

const ROADMAP = [
  {
    id: 'beginner',
    roman: '01',
    title: 'Beginner',
    status: 'Live Now',
    live: true,
    accentHex: '#38BDF8',
    accentRgb: '56, 189, 248',
    summary:
      'Start from absolute zero across 11 core tracks. Chapters, curated videos, crisp notes, practice drills, and an in-browser compiler on one quiet vintage desk.',
    meta: '11 Core Tracks · Zero Setup',
    href: '/beginner',
    cta: 'Open Beginner Studio',
  },
  {
    id: 'intermediate',
    roman: '02',
    title: 'Intermediate',
    status: 'In Progress',
    live: false,
    accentHex: '#A78BFA',
    accentRgb: '167, 139, 250',
    summary:
      'Move past basic syntax into structured problem solving, debugging, multi-file projects, APIs, clean architecture, and real application building.',
    meta: 'Architecture & Projects',
    href: '/beginner',
    cta: 'Start with Beginner',
  },
  {
    id: 'mastery',
    roman: '03',
    title: 'Mastery',
    status: 'Planned',
    live: false,
    accentHex: '#F59E0B',
    accentRgb: '245, 158, 11',
    summary:
      'Advance into market-ready software engineering: performance tuning, reliability, distributed systems, and shipping production work with confidence.',
    meta: 'Production Craft',
    href: '/beginner',
    cta: 'Follow the Roadmap',
  },
];

const CORE_TRACKS: Array<{
  id: string;
  num: string;
  logo: TechLogoId;
  name: string;
  subtitle: string;
  summary: string;
  group: Exclude<TrackFilter, 'all'>;
  glowRgb: string;
}> = [
  {
    id: 'java',
    num: '01',
    logo: 'java',
    name: 'Java',
    subtitle: 'OOP, Backend & DSA',
    summary: 'Strong typing, object-oriented design, collections, and scalable JVM foundations.',
    group: 'languages',
    glowRgb: '248, 152, 32',
  },
  {
    id: 'python',
    num: '02',
    logo: 'python',
    name: 'Python',
    subtitle: 'Logic, Automation & AI',
    summary: 'Readable syntax for problem solving, clean scripting, backend APIs, and AI basics.',
    group: 'languages',
    glowRgb: '90, 159, 212',
  },
  {
    id: 'html',
    num: '03',
    logo: 'html',
    name: 'HTML',
    subtitle: 'Semantic Structure',
    summary: 'Build accessible, well-structured document outlines ready for styling and interactivity.',
    group: 'web',
    glowRgb: '239, 101, 42',
  },
  {
    id: 'css',
    num: '04',
    logo: 'css',
    name: 'CSS',
    subtitle: 'Layouts & Visual Craft',
    summary: 'Master the box model, flexbox, grid, typography, spacing, and smooth motion.',
    group: 'web',
    glowRgb: '68, 114, 232',
  },
  {
    id: 'javascript',
    num: '05',
    logo: 'javascript',
    name: 'JavaScript',
    subtitle: 'Interactive Web Logic',
    summary: 'Variables, loops, functions, DOM events, async flows, and browser applications.',
    group: 'languages',
    glowRgb: '247, 223, 30',
  },
  {
    id: 'sql',
    num: '06',
    logo: 'sql',
    name: 'SQL',
    subtitle: 'Queries, Joins & CTEs',
    summary: 'Filter rows, summarize groups, join relational tables, and write analytical queries.',
    group: 'databases',
    glowRgb: '56, 189, 248',
  },
  {
    id: 'mysql',
    num: '07',
    logo: 'mysql',
    name: 'MySQL',
    subtitle: 'Schemas & Indexes',
    summary: 'Design normalized InnoDB tables with foreign keys, B-Tree indexes, and transactions.',
    group: 'databases',
    glowRgb: '0, 155, 181',
  },
  {
    id: 'excel',
    num: '08',
    logo: 'excel',
    name: 'Excel',
    subtitle: 'Formulas & Pivot Tables',
    summary: 'Turn raw spreadsheets into clear reports with XLOOKUP, SUMIFS, and KPI sheets.',
    group: 'data',
    glowRgb: '33, 163, 102',
  },
  {
    id: 'react',
    num: '09',
    logo: 'react',
    name: 'React',
    subtitle: 'Components & State',
    summary: 'Think in reusable components, hooks, props, and predictable UI state transitions.',
    group: 'web',
    glowRgb: '97, 218, 251',
  },
  {
    id: 'cpp',
    num: '10',
    logo: 'cpp',
    name: 'C++',
    subtitle: 'Algorithms & STL',
    summary: 'High-speed execution, STL containers, memory awareness, and competitive logic.',
    group: 'languages',
    glowRgb: '101, 154, 210',
  },
  {
    id: 'c',
    num: '11',
    logo: 'c',
    name: 'C',
    subtitle: 'Memory & Systems',
    summary: 'Understand pointers, stack vs heap, and how software communicates with hardware.',
    group: 'languages',
    glowRgb: '121, 134, 203',
  },
];

const STUDY_FLOW = [
  {
    id: 'chapters',
    step: '01',
    label: 'Chapters',
    icon: BookOpen,
    title: 'Small, ordered chapters you can finish in one sitting',
    body: 'Every track unfolds in a calm, deliberate sequence so you always know what to learn first and why it matters next.',
    sample: 'Ch. 01 · What is Java?  →  Ch. 02 · Variables & Types  →  Ch. 03 · Control Flow',
    href: '/beginner?lang=java&section=chapters',
  },
  {
    id: 'videos',
    step: '02',
    label: 'Videos',
    icon: PlayCircle,
    title: 'Curated walkthroughs linked straight to each chapter',
    body: 'Replace 400 random playlists with one focused, timestamped clip matched directly to the lesson on your desk.',
    sample: 'Clip 02 · Variables Explained Without Jargon  ·  04:18  ·  Mark Watched',
    href: '/beginner?lang=java&section=videos',
  },
  {
    id: 'notes',
    step: '03',
    label: 'Notes',
    icon: FileText,
    title: 'Scannable notebook summaries instead of bloated PDFs',
    body: 'Review syntax tables, watch-outs, and copyable examples side-by-side while you watch or write code.',
    sample: 'Quick Summary  ·  int (whole) · double (decimal) · String (text in quotes)',
    href: '/beginner?lang=java&section=notes',
  },
  {
    id: 'practice',
    step: '04',
    label: 'Practice',
    icon: Code2,
    title: 'Hands-on exercises that lock each concept in place',
    body: 'Solve focused drills with gentle inline hints, expected output checks, and saved completion state.',
    sample: 'Drill 01  ·  Print your name and goal inside Main.java  ·  Check Output',
    href: '/beginner?lang=java&section=practice',
  },
  {
    id: 'compiler',
    step: '05',
    label: 'Compiler',
    icon: Terminal,
    title: 'Zero-setup code runner directly inside the studio',
    body: 'Skip broken local SDKs and PATH errors. Edit code in JetBrains Mono, run it, inspect output, and save snippets.',
    sample: '$ run Main.java  →  Stage: Beginner  ·  Zero local install required',
    href: '/beginner?lang=java&section=compiler',
  },
  {
    id: 'planner',
    step: '06',
    label: 'Dashboard / Planner',
    icon: CalendarCheck,
    title: 'Track mastery, daily streaks, and what comes next',
    body: 'Open the slide-over planner from the top bar to see progress across all 11 tracks and keep your daily study checklist calm.',
    sample: 'Streak: 6 days  ·  Mastery bars across 11 tracks  ·  Daily Study Checklist',
    href: '/beginner?lang=java&section=planner',
  },
];

export function HomeClient() {
  const [activeFilter, setActiveFilter] = useState<TrackFilter>('all');
  const [activeFlowIdx, setActiveFlowIdx] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  const visibleTracks =
    activeFilter === 'all'
      ? CORE_TRACKS
      : CORE_TRACKS.filter((t) => t.group === activeFilter);

  const activeFlow = STUDY_FLOW[activeFlowIdx] ?? STUDY_FLOW[0];

  return (
    <AppShell overlayHeader>
      <div className="relative w-full min-h-[100dvh] bg-[#040406] text-[#F5F6F8] overflow-x-clip">
        {/* Soft subtle radial obsidian spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 h-[720px] z-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 420px at 50% 0%, #161617 0%, rgba(22,22,23,0.45) 45%, rgba(4,4,6,0) 80%)',
          }}
        />

        {/* Subtle dot/grid editorial hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />

        {/* HERO */}
        <section
          aria-label="CodeNapkin Hero"
          className="relative z-10 w-full max-w-[1360px] mx-auto px-10 xl:px-14 pt-36 pb-20 flex flex-col items-center text-center"
        >
          <p
            style={{
              transition: `opacity 600ms ${MOTION_EASE.editorial}, transform 600ms ${MOTION_EASE.editorial}`,
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translate3d(0,0,0)' : 'translate3d(0,12px,0)',
            }}
            className="inline-flex items-center gap-3 rounded-full border border-white/[0.1] bg-[#0B0B0F]/80 px-4 py-1.5 text-[11px] font-mono uppercase tracking-[0.2em] text-[#A1A6B0]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
            <span>Calm Software Engineering Academy · 11 Core Tracks</span>
          </p>

          <h1
            style={{
              transition: `opacity 700ms ${MOTION_EASE.editorial} 80ms, transform 700ms ${MOTION_EASE.editorial} 80ms`,
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translate3d(0,0,0)' : 'translate3d(0,18px,0)',
            }}
            className="mt-8 font-display-serif text-[4.25rem] xl:text-[5.25rem] 2xl:text-[5.8rem] font-normal leading-[1.01] tracking-[-0.025em] text-[#F5F6F8] max-w-5xl"
          >
            From Scratch to Skills
          </h1>

          <p
            style={{
              transition: `opacity 700ms ${MOTION_EASE.editorial} 160ms, transform 700ms ${MOTION_EASE.editorial} 160ms`,
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translate3d(0,0,0)' : 'translate3d(0,18px,0)',
            }}
            className="mt-7 text-[17px] xl:text-[19px] leading-[1.65] text-[#A1A6B0] max-w-2xl"
          >
            The best engineering ideas start on a napkin — simple, visual, clear, and easy to revisit. Replace hundreds of scattered playlists, broken compiler setups, and bloated PDFs with one calm, structured digital notebook.
          </p>

          <div
            style={{
              transition: `opacity 700ms ${MOTION_EASE.editorial} 240ms, transform 700ms ${MOTION_EASE.editorial} 240ms`,
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translate3d(0,0,0)' : 'translate3d(0,14px,0)',
            }}
            className="mt-10 flex items-center gap-4"
          >
            <Link
              href="/beginner"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#F5F6F8] hover:bg-white px-7 py-3.5 text-sm font-semibold text-[#040406] shadow-[0_12px_36px_-10px_rgba(245,246,248,0.3)] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.985]"
            >
              <span>Start Learning</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <a
              href="#categories"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#0B0B0F]/80 hover:bg-[#14141B] hover:border-white/[0.22] px-6 py-3.5 text-sm font-medium text-[#F5F6F8] transition-all duration-200 active:scale-[0.985]"
            >
              <span>Explore 11 Tracks</span>
            </a>
          </div>

          <p
            style={{
              transition: `opacity 700ms ${MOTION_EASE.editorial} 320ms`,
              opacity: mounted ? 1 : 0,
            }}
            className="mt-8 text-xs font-mono tracking-[0.1em] text-[#7C828D]"
          >
            Beginner → Intermediate → Mastery · Free 1-click OAuth · Zero local setup
          </p>
        </section>

        {/* THREE-TIER ROADMAP (#tracks) */}
        <section
          id="tracks"
          aria-label="Three-Tier Learning Roadmap"
          className="relative z-10 w-full max-w-[1360px] mx-auto px-10 xl:px-14 py-20"
        >
          <ScrollReveal distancePx={18}>
            <div className="flex items-end justify-between gap-8 mb-12">
              <div className="space-y-3">
                <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#7C828D]">
                  Three-Tier Roadmap
                </p>
                <h2 className="font-display-serif text-4xl xl:text-5xl font-normal tracking-[-0.02em] text-[#F5F6F8]">
                  A calm path to market-ready craft.
                </h2>
              </div>
              <p className="text-sm text-[#A1A6B0] max-w-sm leading-relaxed">
                Three deliberate stages designed so you always know where you stand and what comes next.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-3 gap-6">
            {ROADMAP.map((stage, idx) => {
              const cardContent = (
                <div
                  className={`group relative h-full min-h-[300px] rounded-3xl border bg-[#0B0B0F] p-8 flex flex-col justify-between overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    stage.live
                      ? 'border-white/[0.16] hover:border-white/[0.3] hover:-translate-y-1 cursor-pointer'
                      : 'border-white/[0.08] hover:border-white/[0.16]'
                  }`}
                >
                  {/* Soft ambient stage glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-20 group-hover:opacity-35 transition-opacity duration-500"
                    style={{
                      background: `radial-gradient(circle, rgba(${stage.accentRgb}, 0.55) 0%, rgba(11,11,15,0) 70%)`,
                    }}
                  />

                  <div className="relative z-10 space-y-6">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs tracking-[0.16em] text-[#7C828D]">
                        STAGE {stage.roman}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-mono uppercase tracking-[0.14em] ${
                          stage.live
                            ? 'bg-white text-[#040406] font-semibold'
                            : 'border border-white/[0.12] text-[#A1A6B0]'
                        }`}
                      >
                        {stage.live && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#0284C7]" />
                        )}
                        {stage.status}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-display-serif text-3xl xl:text-[34px] text-[#F5F6F8]">
                        {stage.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#A1A6B0]">
                        {stage.summary}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 pt-6 mt-6 border-t border-white/[0.07] flex items-center justify-between">
                    <span className="text-xs font-mono text-[#7C828D]">
                      {stage.meta}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5F6F8] group-hover:text-white">
                      <span>{stage.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              );

              return (
                <ScrollReveal key={stage.id} delayMs={idx * 70} distancePx={16} className="h-full">
                  {stage.live ? (
                    <Link href={stage.href} className="block h-full">
                      {cardContent}
                    </Link>
                  ) : (
                    cardContent
                  )}
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* ELEVEN CORE TRACKS (#categories) */}
        <section
          id="categories"
          aria-label="Eleven Core Tracks"
          className="relative z-10 w-full max-w-[1360px] mx-auto px-10 xl:px-14 py-20 border-t border-white/[0.08]"
        >
          <ScrollReveal distancePx={18}>
            <div className="flex items-end justify-between gap-8 mb-12">
              <div className="space-y-3">
                <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#7C828D]">
                  Eleven Core Tracks
                </p>
                <h2 className="font-display-serif text-4xl xl:text-5xl font-normal tracking-[-0.02em] text-[#F5F6F8]">
                  Every foundational skill, indexed.
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Filter core tracks"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#0B0B0F] p-1"
              >
                {FILTERS.map((filter) => {
                  const selected = activeFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveFilter(filter.id)}
                      className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer whitespace-nowrap ${
                        selected
                          ? 'bg-[#F5F6F8] text-[#040406] font-semibold'
                          : 'text-[#A1A6B0] hover:text-[#F5F6F8]'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-3 gap-5">
            {visibleTracks.map((track, idx) => (
              <ScrollReveal
                key={`${activeFilter}-${track.id}`}
                delayMs={(idx % 3) * 45}
                distancePx={12}
                className="h-full"
              >
                <Link
                  id={`cat-${track.id}`}
                  href={`/beginner?lang=${track.id}`}
                  className="group relative h-full flex flex-col justify-between gap-6 rounded-2xl border border-white/[0.08] bg-[#0B0B0F] hover:bg-[#111117] hover:border-white/[0.2] p-6 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 overflow-hidden"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(circle, rgba(${track.glowRgb}, 0.7) 0%, rgba(11,11,15,0) 70%)`,
                    }}
                  />

                  <div className="relative z-10 space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/[0.08] p-2 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                        <TechLogo id={track.logo} className="w-full h-full" />
                      </div>
                      <span className="font-mono text-[11px] text-[#7C828D]">
                        {track.num}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold tracking-tight text-[#F5F6F8]">
                        {track.name}
                      </h3>
                      <p className="text-xs font-mono text-[#7C828D] mt-0.5">
                        {track.subtitle}
                      </p>
                    </div>

                    <p className="text-sm text-[#A1A6B0] leading-relaxed">
                      {track.summary}
                    </p>
                  </div>

                  <div className="relative z-10 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-semibold text-[#F5F6F8]">
                    <span>Open {track.name} Studio</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#7C828D] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#F5F6F8]" />
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* STUDY FLOW PREVIEW (#practice) */}
        <section
          id="practice"
          aria-label="Unified Study Flow Preview"
          className="relative z-10 w-full max-w-[1360px] mx-auto px-10 xl:px-14 py-20 pb-28 border-t border-white/[0.08]"
        >
          <ScrollReveal distancePx={18}>
            <div className="flex items-end justify-between gap-8 mb-12">
              <div className="space-y-3">
                <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#7C828D]">
                  Unified Study Flow
                </p>
                <h2 className="font-display-serif text-4xl xl:text-5xl font-normal tracking-[-0.02em] text-[#F5F6F8]">
                  Every tool inside one calm desk.
                </h2>
              </div>
              <p className="text-sm text-[#A1A6B0] max-w-sm leading-relaxed">
                Chapters → Videos → Notes → Practice → Compiler → Dashboard / Planner.
              </p>
            </div>
          </ScrollReveal>

          <div className="rounded-3xl border border-white/[0.1] bg-[#0B0B0F] overflow-hidden">
            {/* 6-step horizontal tab bar */}
            <div
              role="tablist"
              aria-label="Study flow stages"
              className="grid grid-cols-6 border-b border-white/[0.08] bg-[#08080B]"
            >
              {STUDY_FLOW.map((item, idx) => {
                const Icon = item.icon;
                const active = activeFlowIdx === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFlowIdx(idx)}
                    className={`relative px-4 py-5 text-left transition-colors duration-200 cursor-pointer flex flex-col gap-2 border-r last:border-r-0 border-white/[0.06] ${
                      active
                        ? 'bg-[#121219] text-[#F5F6F8]'
                        : 'text-[#7C828D] hover:text-[#F5F6F8] hover:bg-[#0E0E13]'
                    }`}
                  >
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[#F5F6F8]"
                      />
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono tracking-[0.14em]">
                        {item.step}
                      </span>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-semibold leading-tight">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active stage cross-fade panel */}
            <div
              key={activeFlow.id}
              style={{ animation: 'cb-flow-fade 320ms cubic-bezier(0.22, 1, 0.36, 1)' }}
              className="p-10 flex items-center justify-between gap-10"
            >
              <div className="space-y-4 max-w-2xl">
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#7C828D]">
                  Step {activeFlow.step} · {activeFlow.label}
                </p>
                <h3 className="font-display-serif text-3xl text-[#F5F6F8]">
                  {activeFlow.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#A1A6B0]">
                  {activeFlow.body}
                </p>
                <div className="pt-2">
                  <div className="inline-block rounded-xl border border-white/[0.1] bg-[#060609] px-4 py-2.5 font-mono text-xs text-[#E2E6EC]">
                    {activeFlow.sample}
                  </div>
                </div>
              </div>

              <div className="shrink-0 flex flex-col items-end gap-3">
                <Link
                  href={activeFlow.href}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#F5F6F8] hover:bg-white px-6 py-3 text-sm font-semibold text-[#040406] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.985] whitespace-nowrap"
                >
                  <span>Open {activeFlow.label}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/beginner"
                  className="text-xs font-mono text-[#7C828D] hover:text-[#F5F6F8] transition-colors"
                >
                  Enter Vintage Notebook Studio →
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
