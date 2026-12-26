'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  Play,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { BrandMark } from '@/components/BrandMark';
import { OwlStoryTour } from '@/components/OwlStoryTour';
import { ScrollReveal } from '@/components/ScrollReveal';
import { TechLogo, TechLogoId } from '@/components/TechLogos';

type NapkinLang = 'python' | 'java' | 'sql' | 'html';
type TrackFilter = 'all' | 'languages' | 'web' | 'databases' | 'data';

const NAPKIN_NOTES: Record<
  NapkinLang,
  {
    label: string;
    file: string;
    note: string;
    code: string;
    output: string;
    href: string;
  }
> = {
  python: {
    label: 'Python',
    file: 'first_note.py',
    note: 'Reads like plain English — zero boilerplate to print your first idea.',
    code: `def greet(name):\n    return f"Welcome to CodeNapkin, {name}."\n\nfor step in ["Read", "Watch", "Run"]:\n    print(f"• {step}")\n\nprint(greet("builder"))`,
    output: `• Read\n• Watch\n• Run\nWelcome to CodeNapkin, builder.`,
    href: '/beginner?lang=python',
  },
  java: {
    label: 'Java',
    file: 'Main.java',
    note: 'Strong types teach you to think clearly before the code ever runs.',
    code: `public class Main {\n  public static void main(String[] args) {\n    int lessons = 11;\n    String track = "Beginner Studio";\n    System.out.println(track + " · " + lessons + " tracks");\n  }\n}`,
    output: `Beginner Studio · 11 tracks`,
    href: '/beginner?lang=java',
  },
  sql: {
    label: 'SQL',
    file: 'progress.sql',
    note: 'Ask your database a clear question, get a clean table back.',
    code: `SELECT track, COUNT(*) AS chapters\nFROM lessons\nWHERE stage = 'beginner'\nGROUP BY track\nORDER BY chapters DESC\nLIMIT 3;`,
    output: `track      | chapters\n-----------+---------\nJava       | 14\nPython     | 12\nJavaScript | 11`,
    href: '/beginner?lang=sql',
  },
  html: {
    label: 'HTML',
    file: 'card.html',
    note: 'Every website on earth starts with simple semantic tags.',
    code: `<article class="note">\n  <h2>Your first page</h2>\n  <p>Structured, calm, and ready to style.</p>\n  <a href="/beginner">Start learning →</a>\n</article>`,
    output: `Rendered: "Your first page" card ready for CSS`,
    href: '/beginner?lang=html',
  },
};

const STAGES = [
  {
    num: '01',
    title: 'Beginner',
    status: 'Live Now',
    live: true,
    summary:
      'Start from zero across 11 curated skills — chapters, guided video clips, notes, drills, and an in-browser compiler side-by-side.',
    detail: '11 core tracks · Zero local setup',
    href: '/beginner',
    cta: 'Enter Beginner Studio',
  },
  {
    num: '02',
    title: 'Intermediate',
    status: 'In Progress',
    live: false,
    summary:
      'Move past syntax into structured problem-solving, clean architecture, APIs, testing, and multi-file projects.',
    detail: 'Projects, patterns & debugging',
    href: '/beginner',
    cta: 'Start with Beginner first',
  },
  {
    num: '03',
    title: 'Mastery',
    status: 'Planned',
    live: false,
    summary:
      'Advance into production-grade software engineering: performance, databases at scale, reliability, and shipping real systems.',
    detail: 'Systems, scale & craft',
    href: '/beginner',
    cta: 'Explore roadmap',
  },
];

const FILTERS: Array<{ id: TrackFilter; label: string }> = [
  { id: 'all', label: 'All 11' },
  { id: 'languages', label: 'Languages' },
  { id: 'web', label: 'Web & UI' },
  { id: 'databases', label: 'Databases' },
  { id: 'data', label: 'Data & Excel' },
];

const TRACKS: Array<{
  id: string;
  logo: TechLogoId;
  name: string;
  tag: string;
  summary: string;
  group: Exclude<TrackFilter, 'all'>;
  href: string;
}> = [
  {
    id: 'java',
    logo: 'java',
    name: 'Java',
    tag: 'OOP & Backend',
    summary: 'Strong typing, objects, collections, and JVM foundations.',
    group: 'languages',
    href: '/beginner?lang=java',
  },
  {
    id: 'python',
    logo: 'python',
    name: 'Python',
    tag: 'Logic & APIs',
    summary: 'Readable syntax for problem solving, scripts, and AI basics.',
    group: 'languages',
    href: '/beginner?lang=python',
  },
  {
    id: 'javascript',
    logo: 'javascript',
    name: 'JavaScript',
    tag: 'Web Logic',
    summary: 'Functions, DOM events, state, and interactive browser apps.',
    group: 'languages',
    href: '/beginner?lang=javascript',
  },
  {
    id: 'web-dev',
    logo: 'web-dev',
    name: 'HTML & CSS',
    tag: 'Structure & Style',
    summary: 'Semantic markup, responsive layouts, flexbox, and grid.',
    group: 'web',
    href: '/beginner?lang=html',
  },
  {
    id: 'react',
    logo: 'react',
    name: 'React',
    tag: 'Components & UI',
    summary: 'Reusable interfaces, props, hooks, and clean state flow.',
    group: 'web',
    href: '/beginner?lang=react',
  },
  {
    id: 'cpp',
    logo: 'cpp',
    name: 'C++',
    tag: 'Algorithms & STL',
    summary: 'Fast execution, STL containers, and competitive logic.',
    group: 'languages',
    href: '/beginner?lang=cpp',
  },
  {
    id: 'c',
    logo: 'c',
    name: 'C',
    tag: 'Memory & Systems',
    summary: 'Pointers, stack vs heap, and how computers actually run code.',
    group: 'languages',
    href: '/beginner?lang=c',
  },
  {
    id: 'sql',
    logo: 'sql',
    name: 'SQL',
    tag: 'Queries & Joins',
    summary: 'Filter, group, join relational tables, and write clean CTEs.',
    group: 'databases',
    href: '/beginner?lang=sql',
  },
  {
    id: 'mysql',
    logo: 'mysql',
    name: 'MySQL',
    tag: 'Schemas & Indexes',
    summary: 'Tables, foreign keys, B-Tree indexes, and transactions.',
    group: 'databases',
    href: '/beginner?lang=mysql',
  },
  {
    id: 'excel',
    logo: 'excel',
    name: 'Excel',
    tag: 'Formulas & Pivots',
    summary: 'XLOOKUP, SUMIFS, Pivot Tables, and structured KPI sheets.',
    group: 'data',
    href: '/beginner?lang=excel',
  },
  {
    id: 'nodejs',
    logo: 'nodejs',
    name: 'Node.js',
    tag: 'Runtime & Servers',
    summary: 'Backend routes, async I/O, and REST APIs in JavaScript.',
    group: 'web',
    href: '/beginner',
  },
];

const STUDIO_MODES = [
  {
    id: 'read',
    label: 'Read Notes',
    icon: BookOpen,
    heading: 'Plain-language chapters without clutter',
    body: 'Every topic is broken into calm, hand-ordered chapters and revision notes so you always know what matters next.',
    sample: 'Ch. 02 · Variables & Types — Think of a variable as a labeled sticky note holding one value you can inspect or update.',
  },
  {
    id: 'watch',
    label: 'Watch Clips',
    icon: Play,
    heading: 'The exact video clip for each topic',
    body: 'No jumping into 40-video playlists or algorithmic rabbit holes. Watch the curated explanation right beside your notes.',
    sample: 'Clip queued: 04:18 — Why Python doesn’t ask for types before assigning a variable.',
  },
  {
    id: 'run',
    label: 'Run & Practice',
    icon: Terminal,
    heading: 'Compile and test inside the same tab',
    body: 'Write code, solve quick drills, and check output instantly in your browser with zero local SDKs or installs.',
    sample: '$ python main.py  →  Passed 3/3 checks in 0.04s',
  },
] as const;

export function TrackHubClient() {
  const [napkinLang, setNapkinLang] = useState<NapkinLang>('python');
  const [activeFilter, setActiveFilter] = useState<TrackFilter>('all');
  const [studioMode, setStudioMode] = useState<(typeof STUDIO_MODES)[number]['id']>('read');

  const activeNapkin = NAPKIN_NOTES[napkinLang];
  const activeStudio = STUDIO_MODES.find((m) => m.id === studioMode) ?? STUDIO_MODES[0];

  const visibleTracks =
    activeFilter === 'all'
      ? TRACKS
      : TRACKS.filter((t) => t.group === activeFilter);

  return (
    <AppShell overlayHeader hideFooter>
      <OwlStoryTour />

      <div className="cb-home-paper-bg min-h-[100dvh] w-full text-[#233041]">
        {/* HERO */}
        <section className="relative w-full max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-12 pt-24 sm:pt-32 lg:pt-36 pb-16 sm:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Editorial Copy */}
            <div className="lg:col-span-6 space-y-6 sm:space-y-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F6ECD6] border border-[#D8C19A] px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#653816]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D9822B]" />
                <span>Built by Kollabrix · Calm Coding Notebook</span>
              </div>

              <h1 className="font-serif text-[2.75rem] sm:text-6xl lg:text-[4.15rem] font-normal leading-[1.05] tracking-[-0.025em] text-[#233041]">
                Every big idea starts on a{' '}
                <span className="italic text-[#653816] underline decoration-[#D9822B]/55 decoration-[2px] underline-offset-[8px]">
                  napkin
                </span>
                .
              </h1>

              <p className="text-[15px] sm:text-lg leading-relaxed text-[#4E5A68] max-w-xl">
                One distraction-free place to go from your very first line of code to real software engineering — curated chapters, guided videos, notes, and a live compiler side-by-side.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/beginner"
                  className="inline-flex items-center gap-2 rounded-full bg-[#233041] hover:bg-[#192330] px-6 py-3 text-sm font-semibold text-[#FFFDF6] shadow-[0_8px_24px_rgba(35,48,65,0.16)] transition-all hover:-translate-y-0.5"
                >
                  <span>Open the Studio</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <button
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(new CustomEvent('codenapkin-start-owl-tour'))
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#FFF8EB] hover:bg-[#F5E8CE] border border-[#D9C096] px-5 py-3 text-sm font-medium text-[#411E04] transition-all cursor-pointer hover:-translate-y-0.5"
                >
                  <span className="h-2 w-2 rounded-full bg-[#D9822B]" />
                  <span>Let the owl show you around</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-mono text-[#6A5A49]">
                <span>11 Core Tracks</span>
                <span aria-hidden="true" className="text-[#C8B294]">·</span>
                <span>Zero Local Setup</span>
                <span aria-hidden="true" className="text-[#C8B294]">·</span>
                <span>Videos + Notes + Compiler</span>
              </div>
            </div>

            {/* Interactive Stitched Linen Napkin Pad */}
            <div className="lg:col-span-6 lg:pl-4">
              <div className="relative mx-auto max-w-[540px]">
                {/* Soft under-sheet shadow layer */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 sm:-inset-3 rounded-[26px] bg-[#EEDFC2]/55 rotate-[1.4deg] border border-[#D8C19A]/70"
                />

                <div className="relative rounded-[22px] bg-[#FFF8EB] border border-[#D9C096] p-5 sm:p-7 shadow-[0_22px_50px_-18px_rgba(65,30,4,0.18)]">
                  {/* Inner stitched linen border */}
                  <div className="rounded-[16px] border border-dashed border-[#C7A97A]/80 p-4 sm:p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div
                        role="tablist"
                        aria-label="Preview a language napkin note"
                        className="inline-flex flex-wrap items-center gap-1 rounded-full bg-[#F1E3C8]/80 p-1"
                      >
                        {(Object.keys(NAPKIN_NOTES) as NapkinLang[]).map((key) => {
                          const selected = napkinLang === key;
                          return (
                            <button
                              key={key}
                              type="button"
                              role="tab"
                              aria-selected={selected}
                              onClick={() => setNapkinLang(key)}
                              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                                selected
                                  ? 'bg-[#233041] text-[#FFFDF6] shadow-sm'
                                  : 'text-[#5C452C] hover:text-[#233041]'
                              }`}
                            >
                              {NAPKIN_NOTES[key].label}
                            </button>
                          );
                        })}
                      </div>

                      <span className="text-[11px] font-mono text-[#7C6345]">
                        {activeNapkin.file}
                      </span>
                    </div>

                    <pre className="overflow-x-auto rounded-xl bg-[#233041] px-4 py-4 text-[12px] sm:text-[13px] leading-relaxed font-mono text-[#F7F1E3] shadow-inner">
                      <code>{activeNapkin.code}</code>
                    </pre>

                    <div className="rounded-xl bg-[#FFFDF6] border border-[#E4D1B0] px-4 py-3 space-y-1">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.14em] text-[#8B6B42]">
                        <Terminal className="w-3 h-3" />
                        <span>Output</span>
                      </div>
                      <pre className="text-xs font-mono text-[#233041] whitespace-pre-wrap leading-relaxed">
                        {activeNapkin.output}
                      </pre>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                      <p className="text-xs text-[#5E4B35] leading-relaxed max-w-xs">
                        {activeNapkin.note}
                      </p>
                      <Link
                        href={activeNapkin.href}
                        className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-[#233041] hover:text-[#653816] transition-colors"
                      >
                        <span>Try {activeNapkin.label}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: THREE-STAGE LEDGER (#tracks) */}
        <section
          id="tracks"
          className="w-full max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 border-t border-[#411E04]/12"
        >
          <ScrollReveal distancePx={16}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
              <div className="space-y-2">
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8B6B42]">
                  The Path
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-[-0.02em] text-[#233041]">
                  From scratch to real engineering.
                </h2>
              </div>
              <p className="text-sm text-[#4E5A68] max-w-sm">
                Three deliberate stages. No scattered playlists or skipped fundamentals.
              </p>
            </div>
          </ScrollReveal>

          <div className="divide-y divide-[#411E04]/12 border-y border-[#411E04]/12">
            {STAGES.map((stage, idx) => (
              <ScrollReveal key={stage.num} delayMs={idx * 45} distancePx={10}>
                <div className="py-7 sm:py-9 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start md:items-center group">
                  <div className="md:col-span-3 flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#9B7E58] tracking-[0.1em]">
                      {stage.num}
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl text-[#233041]">
                        {stage.title}
                      </h3>
                      <span
                        className={`mt-1 inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-[0.12em] ${
                          stage.live
                            ? 'bg-[#233041] text-[#FFFDF6]'
                            : 'bg-[#F3E7CE] text-[#6E5333]'
                        }`}
                      >
                        {stage.status}
                      </span>
                    </div>
                  </div>

                  <div className="md:col-span-6 space-y-1.5">
                    <p className="text-sm sm:text-[15px] text-[#3F4B58] leading-relaxed">
                      {stage.summary}
                    </p>
                    <p className="text-xs font-mono text-[#7C6345]">{stage.detail}</p>
                  </div>

                  <div className="md:col-span-3 md:text-right">
                    <Link
                      href={stage.href}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                        stage.live
                          ? 'bg-[#FFF8EB] border border-[#D9C096] text-[#233041] hover:bg-[#F5E8CE]'
                          : 'text-[#6A5A49] hover:text-[#233041]'
                      }`}
                    >
                      <span>{stage.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* SECTION 3: 11 CURATED TRACKS (#categories) */}
        <section
          id="categories"
          className="w-full max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20"
        >
          <ScrollReveal distancePx={16}>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="space-y-2">
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8B6B42]">
                  The Index · 11 Core Tracks
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-[-0.02em] text-[#233041]">
                  Pick a skill and open the page.
                </h2>
              </div>

              <div
                role="group"
                aria-label="Filter tracks"
                className="flex flex-wrap items-center gap-2"
              >
                {FILTERS.map((filter) => {
                  const selected = activeFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActiveFilter(filter.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#233041] text-[#FFFDF6]'
                          : 'bg-[#FFF8EB] border border-[#E1CFAE] text-[#5C452C] hover:border-[#C5A778] hover:text-[#233041]'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {visibleTracks.map((track, idx) => (
              <ScrollReveal
                key={`${activeFilter}-${track.id}`}
                delayMs={(idx % 3) * 35}
                distancePx={10}
                className="h-full"
              >
                <Link
                  href={track.href}
                  className="group h-full flex flex-col justify-between gap-5 rounded-2xl bg-[#FFFAF0]/90 hover:bg-[#FFF8EB] border border-[#411E04]/12 hover:border-[#C7A97A] p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-18px_rgba(65,30,4,0.28)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-[#FFFDF6] border border-[#E5D5B8] p-2 flex items-center justify-center shrink-0">
                        <TechLogo id={track.logo} className="w-full h-full" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold tracking-tight text-[#233041]">
                          {track.name}
                        </h3>
                        <p className="text-[11px] font-mono text-[#8B6B42]">
                          {track.tag}
                        </p>
                      </div>
                    </div>

                    <ArrowRight className="w-4 h-4 text-[#9B7E58] transition-all group-hover:translate-x-0.5 group-hover:text-[#233041] shrink-0 mt-1" />
                  </div>

                  <p className="text-sm text-[#4E5A68] leading-relaxed">
                    {track.summary}
                  </p>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* SECTION 4: INSIDE THE STUDIO (#practice) */}
        <section
          id="practice"
          className="w-full max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-24"
        >
          <ScrollReveal distancePx={16}>
            <div className="rounded-[24px] border-2 border-[#411E04] bg-[#FFFDF6] overflow-hidden shadow-[0_24px_60px_-24px_rgba(65,30,4,0.25)]">
              {/* Top desk header */}
              <div className="px-6 sm:px-9 py-6 bg-[#FAF1DF] border-b border-[#411E04]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.16em] text-[#653816]">
                    <Sparkles className="w-3.5 h-3.5 text-[#D9822B]" />
                    <span>Inside the Studio</span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-4xl text-[#233041]">
                    Everything happens in one calm desk.
                  </h2>
                </div>

                <Link
                  href="/beginner"
                  className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#411E04] hover:bg-[#2F1502] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#FFFDF6] transition-colors"
                >
                  <span>Enter Studio</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Flush 3-mode interactive preview */}
              <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#411E04]/12">
                <div className="lg:col-span-5 divide-y divide-[#411E04]/10">
                  {STUDIO_MODES.map((mode) => {
                    const Icon = mode.icon;
                    const active = studioMode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setStudioMode(mode.id)}
                        className={`w-full text-left px-6 sm:px-8 py-5 sm:py-6 flex items-start gap-4 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#FFF8EB]'
                            : 'bg-[#FFFDF6] hover:bg-[#FCF6E8]'
                        }`}
                      >
                        <div
                          className={`mt-0.5 w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                            active
                              ? 'bg-[#233041] text-[#FFFDF6]'
                              : 'bg-[#F1E3C8] text-[#653816]'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-[#233041]">
                              {mode.label}
                            </span>
                            {active && (
                              <span className="h-1.5 w-1.5 rounded-full bg-[#D9822B]" />
                            )}
                          </div>
                          <p className="text-xs sm:text-sm text-[#4E5A68] leading-relaxed">
                            {mode.heading}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="lg:col-span-7 p-6 sm:p-9 bg-[#FFFDF6] flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#F6ECD6] px-3 py-1 text-[11px] font-mono text-[#653816]">
                      <Code2 className="w-3.5 h-3.5 text-[#D9822B]" />
                      <span>{activeStudio.label}</span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#233041]">
                      {activeStudio.heading}
                    </h3>
                    <p className="text-sm sm:text-base text-[#4E5A68] leading-relaxed max-w-xl">
                      {activeStudio.body}
                    </p>
                  </div>

                  <div className="rounded-xl border border-dashed border-[#C7A97A] bg-[#FFF8EB] px-5 py-4 font-mono text-xs sm:text-[13px] text-[#233041] leading-relaxed">
                    {activeStudio.sample}
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* WARM STATIONERY FOOTER */}
        <footer className="border-t border-[#411E04]/15 bg-[#F6ECD6]/65">
          <div className="w-full max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
              <div className="space-y-3 max-w-sm">
                <BrandMark className="h-12 sm:h-14 w-auto" />
                <p className="text-sm text-[#5A4B3A] leading-relaxed">
                  A calm, distraction-free coding studio built so anyone can learn software engineering from scratch to mastery.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
                <div className="space-y-2.5">
                  <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#8B6B42]">
                    Explore
                  </p>
                  <ul className="space-y-2 text-[#3F4B58]">
                    <li>
                      <a href="#tracks" className="hover:text-[#233041] transition-colors">
                        Learning Path
                      </a>
                    </li>
                    <li>
                      <a href="#categories" className="hover:text-[#233041] transition-colors">
                        11 Core Tracks
                      </a>
                    </li>
                    <li>
                      <a href="#practice" className="hover:text-[#233041] transition-colors">
                        Inside the Studio
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#8B6B42]">
                    Popular
                  </p>
                  <ul className="space-y-2 text-[#3F4B58]">
                    <li>
                      <Link href="/beginner?lang=java" className="hover:text-[#233041] transition-colors">
                        Java
                      </Link>
                    </li>
                    <li>
                      <Link href="/beginner?lang=python" className="hover:text-[#233041] transition-colors">
                        Python
                      </Link>
                    </li>
                    <li>
                      <Link href="/beginner?lang=sql" className="hover:text-[#233041] transition-colors">
                        SQL & MySQL
                      </Link>
                    </li>
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#8B6B42]">
                    Ecosystem
                  </p>
                  <ul className="space-y-2 text-[#3F4B58]">
                    <li>
                      <a
                        href="https://kollabrix.in"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 hover:text-[#233041] transition-colors"
                      >
                        <span>Kollabrix</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </li>
                    <li>
                      <Link href="/beginner" className="hover:text-[#233041] transition-colors">
                        Beginner Studio
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#411E04]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono text-[#7C6345]">
              <span>© 2026 CodeNapkin · Built by Kollabrix</span>
              <span>From scratch to real engineering.</span>
            </div>
          </div>
        </footer>
      </div>
    </AppShell>
  );
}
