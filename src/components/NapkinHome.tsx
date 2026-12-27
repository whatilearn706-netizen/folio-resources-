'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarCheck,
  Code2,
  FileText,
  Play,
  RotateCcw,
  Terminal,
  Video,
} from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { BrandMark } from '@/components/BrandMark';
import { HeaderAuthMenu } from '@/components/HeaderAuthMenu';
import { OwlStoryTour } from '@/components/OwlStoryTour';
import { ScrollProgressBar } from '@/components/ScrollProgressBar';
import { ScrollReveal } from '@/components/ScrollReveal';
import { TechLogo, TechLogoId } from '@/components/TechLogos';

type DeskTabId = 'python' | 'java' | 'sql' | 'html';
type StudyStepId =
  | 'chapters'
  | 'videos'
  | 'notes'
  | 'practice'
  | 'compiler'
  | 'planner';
type SyllabusFilter = 'all' | 'languages' | 'web' | 'databases' | 'data';

interface DeskPreset {
  id: DeskTabId;
  num: string;
  label: string;
  filename: string;
  defaultCode: string;
  defaultNote: string;
  tip: string;
  studioHref: string;
}

const DESK_PRESETS: DeskPreset[] = [
  {
    id: 'python',
    num: '01',
    label: 'Python',
    filename: 'day_one.py',
    defaultCode: `name = "Builder"\n\nprint("Day 1: Welcome, " + name)\nprint("No broken compilers today.")\nprint("Chapters + videos + notes in one place.")`,
    defaultNote:
      'Change "Builder" to your name and press Run. Zero installation headaches — your code runs right here in the notebook.',
    tip: 'Your first line should feel calm, not scary.',
    studioHref: '/beginner?lang=python',
  },
  {
    id: 'java',
    num: '02',
    label: 'Java',
    filename: 'Main.java',
    defaultCode: `public class Main {\n  public static void main(String[] args) {\n    String stage = "Beginner";\n    System.out.println("Stage: " + stage);\n    System.out.println("Next: Intermediate -> Mastery");\n  }\n}`,
    defaultNote:
      'Java usually takes an hour just to install JDKs and fix PATH errors. Here you just edit the line and press Run.',
    tip: 'Strong foundations make every future job easier.',
    studioHref: '/beginner?lang=java',
  },
  {
    id: 'sql',
    num: '03',
    label: 'SQL',
    filename: 'roadmap.sql',
    defaultCode: `SELECT skill, stage, chapters\nFROM curriculum\nWHERE stage = 'beginner'\nORDER BY chapters DESC;`,
    defaultNote:
      'Try changing beginner to intermediate, or remove the WHERE line to see how SQL filters a real table.',
    tip: 'SQL reads like a clear question to your data.',
    studioHref: '/beginner?lang=sql',
  },
  {
    id: 'html',
    num: '04',
    label: 'HTML',
    filename: 'card.html',
    defaultCode: `<h2>My First Web Page</h2>\n<p>Built from zero without 10 open tabs.</p>\n<span>CodeNapkin · Day 1</span>`,
    defaultNote:
      'Edit any words between the tags and click Run to watch your semantic HTML preview update immediately.',
    tip: 'Every great site starts with clean structure.',
    studioHref: '/beginner?lang=html',
  },
];

const SAMPLE_SQL_ROWS = [
  { skill: 'Java', stage: 'beginner', chapters: 14 },
  { skill: 'Python', stage: 'beginner', chapters: 12 },
  { skill: 'JavaScript', stage: 'beginner', chapters: 11 },
  { skill: 'SQL', stage: 'beginner', chapters: 9 },
  { skill: 'System Design', stage: 'intermediate', chapters: 8 },
  { skill: 'Distributed APIs', stage: 'mastery', chapters: 6 },
];

function runSafeSnippet(tab: DeskTabId, source: string) {
  if (tab === 'python') {
    const vars: Record<string, string> = {};
    for (const line of source.split('\n')) {
      const m = line.match(/^\s*([a-zA-Z_]\w*)\s*=\s*["']([^"']*)["']\s*$/);
      if (m) vars[m[1]] = m[2];
    }
    const out: string[] = [];
    for (const line of source.split('\n')) {
      const p = line.match(/print\s*\((.+)\)/);
      if (!p) continue;
      const parts = p[1].split('+').map((part) => {
        const s = part.trim();
        const quoted = s.match(/^["']([\s\S]*)["']$/);
        if (quoted) return quoted[1];
        if (vars[s] !== undefined) return vars[s];
        return s.replace(/^["']|["']$/g, '');
      });
      out.push(parts.join(''));
    }
    return {
      kind: 'text' as const,
      lines: out.length > 0 ? out : ['(Add a print("...") line to see output.)'],
    };
  }

  if (tab === 'java') {
    const vars: Record<string, string> = {};
    for (const line of source.split('\n')) {
      const m = line.match(/String\s+([a-zA-Z_]\w*)\s*=\s*"([^"]*)"\s*;/);
      if (m) vars[m[1]] = m[2];
    }
    const out: string[] = [];
    for (const line of source.split('\n')) {
      const p = line.match(/System\.out\.println\s*\((.+)\)\s*;/);
      if (!p) continue;
      const parts = p[1].split('+').map((part) => {
        const s = part.trim();
        const quoted = s.match(/^"([\s\S]*)"$/);
        if (quoted) return quoted[1];
        if (vars[s] !== undefined) return vars[s];
        return s.replace(/^"|"$/g, '');
      });
      out.push(parts.join(''));
    }
    return {
      kind: 'text' as const,
      lines: out.length > 0 ? out : ['(Add a System.out.println("...") line to see output.)'],
    };
  }

  if (tab === 'sql') {
    const lower = source.toLowerCase();
    let rows = [...SAMPLE_SQL_ROWS];
    const whereMatch = lower.match(/stage\s*=\s*['"]([a-z]+)['"]/);
    if (whereMatch) {
      rows = rows.filter((r) => r.stage === whereMatch[1]);
    }
    if (lower.includes('order by') && lower.includes('asc')) {
      rows.sort((a, b) => a.chapters - b.chapters);
    } else if (lower.includes('order by')) {
      rows.sort((a, b) => b.chapters - a.chapters);
    }
    return { kind: 'table' as const, rows };
  }

  const h2 = source.match(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/i)?.[1]?.trim() ?? 'My First Web Page';
  const p = source.match(/<p[^>]*>([\s\S]*?)<\/p>/i)?.[1]?.trim() ?? 'Add a <p> tag for body text.';
  const span = source.match(/<span[^>]*>([\s\S]*?)<\/span>/i)?.[1]?.trim() ?? '';
  return {
    kind: 'html' as const,
    htmlParts: {
      heading: h2.replace(/<[^>]+>/g, ''),
      body: p.replace(/<[^>]+>/g, ''),
      badge: span.replace(/<[^>]+>/g, ''),
    },
  };
}

const DAY_ZERO_FRUSTRATIONS = [
  { step: '01', text: 'You open YouTube and get buried in 400 random playlists.' },
  { step: '02', text: 'You open 10 browser tabs and forget where you left off.' },
  { step: '03', text: 'You try to install compilers that break on day one.' },
  { step: '04', text: 'Confused and exhausted, you quietly quit by week two.' },
];

const STUDY_FLOW: Array<{
  id: StudyStepId;
  num: string;
  label: string;
  short: string;
  icon: typeof BookOpen;
  headline: string;
  body: string;
  preview: string;
}> = [
  {
    id: 'chapters',
    num: '01',
    label: 'Chapters',
    short: 'Small, digestible pieces',
    icon: BookOpen,
    headline: 'Structured lessons broken into calm, bite-sized steps',
    body: 'Never stare at a giant wall of text or wonder what to study next. Every skill follows a clear chapter order authored to build confidence one concept at a time.',
    preview: 'Java Foundation  →  Ch. 01: How Java Runs  →  Ch. 02: Variables & Types  →  Ch. 03: Loops',
  },
  {
    id: 'videos',
    num: '02',
    label: 'Videos',
    short: 'Curated per chapter',
    icon: Video,
    headline: 'The exact walkthrough tied directly to each chapter',
    body: 'Stop wasting hours hunting through 400 random YouTube playlists. Each topic pairs with the exact focused clip you need, right inside the lesson.',
    preview: 'Linked to Ch. 02  ·  “Variables explained without jargon”  ·  04:18 curated clip',
  },
  {
    id: 'notes',
    num: '03',
    label: 'Notes',
    short: 'Crisp, scannable summaries',
    icon: FileText,
    headline: 'Crisp summaries instead of bloated 50-page PDFs',
    body: 'Review key syntax, mental models, and gotchas side-by-side while watching or coding — sketched cleanly like a napkin you actually want to revisit.',
    preview: 'Quick Note  ·  int = whole number, double = decimal, String = text in quotes.',
  },
  {
    id: 'practice',
    num: '04',
    label: 'Practice',
    short: 'Hands-on exercises',
    icon: Code2,
    headline: 'Lock the skill in with focused hands-on drills',
    body: 'Reading isn’t learning until your fingers write the code. Short, guided exercises right after each note help you retain concepts without guesswork.',
    preview: 'Drill 02  ·  Declare a variable `score = 95` and print whether the student passed.',
  },
  {
    id: 'compiler',
    num: '05',
    label: 'Compiler',
    short: 'Zero setup headaches',
    icon: Terminal,
    headline: 'Run code right inside the browser on day one',
    body: 'Skip broken local SDKs, PATH errors, and heavy IDE downloads. Write, run, test, and save your code directly inside the same calm desk.',
    preview: '$ run Main.java  →  Compiled in 0.12s  ·  Output: Stage: Beginner',
  },
  {
    id: 'planner',
    num: '06',
    label: 'Dashboard / Planner',
    short: 'Streaks & next steps',
    icon: CalendarCheck,
    headline: 'Always know your progress, streak, and what comes next',
    body: 'Track completed chapters, watched walkthroughs, solved labs, and study streaks across sessions with one-click Google sign-in.',
    preview: 'Streak: 6 days  ·  Java: 4/14 chapters  ·  Up next: Ch. 05 — Conditionals',
  },
];

const FILTERS: Array<{ id: SyllabusFilter; label: string }> = [
  { id: 'all', label: 'All 11' },
  { id: 'languages', label: 'Languages' },
  { id: 'web', label: 'Web & UI' },
  { id: 'databases', label: 'Databases' },
  { id: 'data', label: 'Data' },
];

const SKILLS: Array<{
  num: string;
  id: string;
  logo: TechLogoId;
  name: string;
  focus: string;
  groupLabel: string;
  group: Exclude<SyllabusFilter, 'all'>;
  href: string;
}> = [
  { num: '01', id: 'java', logo: 'java', name: 'Java', focus: 'Strong typing, OOP design, collections & JVM basics', groupLabel: 'Language', group: 'languages', href: '/beginner?lang=java' },
  { num: '02', id: 'python', logo: 'python', name: 'Python', focus: 'Readable syntax, logic, automation & AI foundations', groupLabel: 'Language', group: 'languages', href: '/beginner?lang=python' },
  { num: '03', id: 'html', logo: 'html', name: 'HTML', focus: 'Semantic tags, accessible structure & clean page outlines', groupLabel: 'Web & UI', group: 'web', href: '/beginner?lang=html' },
  { num: '04', id: 'css', logo: 'css', name: 'CSS', focus: 'Box model, flexbox, grid & calm responsive styling', groupLabel: 'Web & UI', group: 'web', href: '/beginner?lang=css' },
  { num: '05', id: 'javascript', logo: 'javascript', name: 'JavaScript', focus: 'Logic, DOM events, async flows & interactive apps', groupLabel: 'Language', group: 'languages', href: '/beginner?lang=javascript' },
  { num: '06', id: 'sql', logo: 'sql', name: 'SQL', focus: 'Queries, filtering, joins, grouping & analytical CTEs', groupLabel: 'Database', group: 'databases', href: '/beginner?lang=sql' },
  { num: '07', id: 'mysql', logo: 'mysql', name: 'MySQL', focus: 'Tables, foreign keys, B-Tree indexes & transactions', groupLabel: 'Database', group: 'databases', href: '/beginner?lang=mysql' },
  { num: '08', id: 'excel', logo: 'excel', name: 'Excel', focus: 'Formulas, XLOOKUP, SUMIFS, Pivot Tables & KPI sheets', groupLabel: 'Data', group: 'data', href: '/beginner?lang=excel' },
  { num: '09', id: 'react', logo: 'react', name: 'React', focus: 'Reusable components, hooks, props & state transitions', groupLabel: 'Web & UI', group: 'web', href: '/beginner?lang=react' },
  { num: '10', id: 'cpp', logo: 'cpp', name: 'C++', focus: 'Performance, STL containers & algorithmic problem solving', groupLabel: 'Language', group: 'languages', href: '/beginner?lang=cpp' },
  { num: '11', id: 'c', logo: 'c', name: 'C', focus: 'Memory addresses, pointers & how code meets hardware', groupLabel: 'Language', group: 'languages', href: '/beginner?lang=c' },
];

const ROADMAP = [
  {
    roman: 'I',
    title: 'Beginner',
    status: 'Live Now',
    active: true,
    body: 'Start from complete zero across 11 core skills — chapters, curated videos, notes, practice labs, and an in-browser compiler with zero setup headaches.',
    href: '/beginner',
    action: 'Enter Beginner Studio',
  },
  {
    roman: 'II',
    title: 'Intermediate',
    status: 'In Progress',
    active: false,
    body: 'Move past basic syntax into structured problem-solving, debugging, multi-file projects, clean architecture, and real application building.',
    href: '/beginner',
    action: 'Start with Beginner',
  },
  {
    roman: 'III',
    title: 'Mastery',
    status: 'Planned',
    active: false,
    body: 'Graduate into market-ready software engineering — production tradeoffs, performance, reliability, and shipping systems built to last.',
    href: '/beginner',
    action: 'Follow the roadmap',
  },
];

export function NapkinHome() {
  const [activeTab, setActiveTab] = useState<DeskTabId>('python');
  const [codeByTab, setCodeByTab] = useState<Record<DeskTabId, string>>(() => ({
    python: DESK_PRESETS[0].defaultCode,
    java: DESK_PRESETS[1].defaultCode,
    sql: DESK_PRESETS[2].defaultCode,
    html: DESK_PRESETS[3].defaultCode,
  }));
  const [executedCode, setExecutedCode] = useState<Record<DeskTabId, string>>(() => ({
    python: DESK_PRESETS[0].defaultCode,
    java: DESK_PRESETS[1].defaultCode,
    sql: DESK_PRESETS[2].defaultCode,
    html: DESK_PRESETS[3].defaultCode,
  }));
  const [runCount, setRunCount] = useState(0);
  const [activeFlowId, setActiveFlowId] = useState<StudyStepId>('chapters');
  const [syllabusFilter, setSyllabusFilter] = useState<SyllabusFilter>('all');

  const preset = DESK_PRESETS.find((p) => p.id === activeTab) ?? DESK_PRESETS[0];
  const activeFlow = STUDY_FLOW.find((s) => s.id === activeFlowId) ?? STUDY_FLOW[0];
  const currentCode = codeByTab[activeTab];
  const output = useMemo(
    () => runSafeSnippet(activeTab, executedCode[activeTab]),
    [activeTab, executedCode]
  );

  const visibleSkills =
    syllabusFilter === 'all'
      ? SKILLS
      : SKILLS.filter((item) => item.group === syllabusFilter);

  const handleRun = () => {
    setExecutedCode((prev) => ({ ...prev, [activeTab]: currentCode }));
    setRunCount((n) => n + 1);
  };

  const handleReset = () => {
    setCodeByTab((prev) => ({ ...prev, [activeTab]: preset.defaultCode }));
    setExecutedCode((prev) => ({ ...prev, [activeTab]: preset.defaultCode }));
  };

  return (
    <AppShell hideHeader hideFooter>
      <ScrollProgressBar />
      <OwlStoryTour />

      <div className="cb-home-paper-bg min-h-[100dvh] w-full text-[#1D2B3A]">
        {/* SOLID MINIMAL TOP BAR */}
        <header className="sticky top-0 z-30 border-b border-[#411E04]/10 bg-[#FFFDF6]">
          <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 h-[72px] sm:h-[82px] flex items-center justify-between gap-4">
            <a
              id="cn-hero-brandmark"
              href="/"
              title="CodeNapkin Home"
              className="flex items-center shrink-0 hover:opacity-90 transition-opacity"
            >
              <BrandMark className="h-10 sm:h-12 lg:h-14 w-auto max-w-[54vw]" />
            </a>

            <nav
              aria-label="Primary"
              className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[#4C5967]"
            >
              <a href="#story" className="hover:text-[#1D2B3A] transition-colors">
                Why Napkin
              </a>
              <a href="#flow" className="hover:text-[#1D2B3A] transition-colors">
                Study Flow
              </a>
              <a href="#categories" className="hover:text-[#1D2B3A] transition-colors">
                11 Skills
              </a>
              <a href="#tracks" className="hover:text-[#1D2B3A] transition-colors">
                Roadmap
              </a>
            </nav>

            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="/beginner"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#F6ECD6] hover:bg-[#EFE0C1] border border-[#DAC39A] px-4 py-2 text-xs font-semibold text-[#411E04] transition-colors"
              >
                <span>Open Studio</span>
              </Link>
              <HeaderAuthMenu variant="paper" />
            </div>
          </div>
        </header>

        {/* HERO */}
        <section className="w-full max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 sm:pt-20 lg:pt-24 pb-12 sm:pb-16 text-center">
          <p className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#7D6547] mb-6">
            <span className="h-px w-6 bg-[#C97A2B]/65" />
            <span>CodeNapkin · Built by Kollabrix</span>
            <span className="h-px w-6 bg-[#C97A2B]/65" />
          </p>

          <h1 className="font-serif text-[2.65rem] sm:text-6xl lg:text-[4.55rem] font-normal leading-[1.05] tracking-[-0.03em] text-[#1D2B3A] max-w-4xl mx-auto">
            Skip the 400 playlists.{' '}
            <span className="italic text-[#5D3312] block sm:inline">
              Learn on one{' '}
              <span className="underline decoration-[#C97A2B]/60 decoration-[2px] underline-offset-[10px]">
                calm notebook
              </span>
              .
            </span>
          </h1>

          <p className="mt-6 text-[15px] sm:text-lg text-[#4C5967] leading-relaxed max-w-2xl mx-auto">
            Most coding sites overwhelm beginners with endless videos and zero structure. CodeNapkin brings chapters, curated videos, crisp notes, practice, and a built-in code runner under one quiet roof — from your very first line to job-ready engineering.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/beginner"
              className="inline-flex items-center gap-2 rounded-full bg-[#1D2B3A] hover:bg-[#14202C] px-7 py-3.5 text-sm font-semibold text-[#FFFDF6] shadow-[0_10px_28px_-10px_rgba(29,43,58,0.45)] transition-all hover:-translate-y-0.5"
            >
              <span>Start from zero — free</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new CustomEvent('codenapkin-start-owl-tour'))
              }
              className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#5D3312] hover:text-[#1D2B3A] transition-colors cursor-pointer"
            >
              <span className="h-2 w-2 rounded-full bg-[#C97A2B]" />
              <span>Let the owl show you around</span>
            </button>
          </div>

          <p className="mt-5 text-[11px] font-mono text-[#7D6547] tracking-[0.06em]">
            One-click Google login · Zero compiler installs · 11 core skills
          </p>
        </section>

        {/* INTERACTIVE LIVE NAPKIN DESK (#practice) */}
        <section
          id="practice"
          className="w-full max-w-[1220px] mx-auto px-4 sm:px-8 lg:px-12 pb-20 sm:pb-28"
        >
          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute inset-x-4 -bottom-3 h-8 rounded-b-[26px] bg-[#EFE3C8]/80 border border-[#D9C298]"
            />

            <div className="relative rounded-[22px] border border-[#411E04]/22 bg-[#FFFDF6] shadow-[0_28px_70px_-30px_rgba(65,30,4,0.28)] overflow-hidden">
              <div className="px-4 sm:px-6 py-3 bg-[#FAF1DF] border-b border-[#411E04]/12 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-[11px] font-mono text-[#6E5333] min-w-0">
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <span className="h-2 w-2 rounded-full bg-[#C97A2B] shrink-0" />
                    <span className="uppercase tracking-[0.14em]">Live Napkin Desk</span>
                  </span>
                  <span aria-hidden="true" className="hidden sm:inline text-[#C8B294]">·</span>
                  <span className="hidden sm:inline whitespace-nowrap">Edit &amp; run in browser</span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-mono text-[#6E5333] hover:text-[#1D2B3A] hover:bg-[#EFE1C5] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleRun}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1D2B3A] hover:bg-[#14202C] px-4 py-1.5 text-xs font-semibold text-[#FFFDF6] transition-colors cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Run</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#411E04]/12">
                <div
                  role="tablist"
                  aria-label="Choose a live desk lesson"
                  className="lg:col-span-3 p-2.5 sm:p-4 bg-[#FCF7EC] grid grid-cols-4 lg:flex lg:flex-col gap-1.5"
                >
                  {DESK_PRESETS.map((item) => {
                    const selected = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTab(item.id)}
                        className={`lg:w-full text-center lg:text-left rounded-xl px-2 sm:px-3.5 py-2 sm:py-3 flex items-center justify-center lg:justify-between gap-2 sm:gap-3 transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#1D2B3A] text-[#FFFDF6] shadow-sm'
                            : 'text-[#3F4B58] hover:bg-[#F2E6CC]'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className={`hidden sm:inline text-[10px] font-mono ${
                              selected ? 'text-[#E3AF6B]' : 'text-[#9B7E58]'
                            }`}
                          >
                            {item.num}
                          </span>
                          <span className="text-xs sm:text-sm font-medium whitespace-nowrap">
                            {item.label}
                          </span>
                        </div>
                        <span
                          className={`hidden lg:inline text-[10px] font-mono ${
                            selected ? 'text-[#CBD5E1]' : 'text-[#9B7E58]'
                          }`}
                        >
                          {item.filename}
                        </span>
                      </button>
                    );
                  })}

                  <div className="hidden lg:block mt-auto pt-4 px-2 border-t border-[#411E04]/10">
                    <Link
                      href={preset.studioHref}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5D3312] hover:text-[#1D2B3A] transition-colors"
                    >
                      <span>Open full {preset.label} track</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6 p-4 sm:p-6 bg-[#FFFDF6] flex flex-col gap-4">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#7D6547]">
                    <span>{preset.filename}</span>
                    <span>Edit below, then press Run</span>
                  </div>

                  <textarea
                    value={currentCode}
                    onChange={(e) =>
                      setCodeByTab((prev) => ({ ...prev, [activeTab]: e.target.value }))
                    }
                    spellCheck={false}
                    aria-label={`${preset.label} editable code snippet`}
                    rows={7}
                    className="w-full resize-none rounded-xl bg-[#1D2B3A] px-4 py-4 font-mono text-[12.5px] sm:text-[13px] leading-relaxed text-[#F8F2E4] focus:outline-none focus:ring-2 focus:ring-[#C97A2B]/60"
                  />

                  <div className="rounded-xl border border-[#DFCCA8] bg-[#FAF3E4] px-4 py-3.5 space-y-2">
                    <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-[#7D6547]">
                      <span>Output</span>
                      {runCount > 0 && (
                        <span className="text-[#411E04]">Updated · Run #{runCount}</span>
                      )}
                    </div>

                    {output.kind === 'text' && (
                      <div className="font-mono text-xs sm:text-[13px] text-[#1D2B3A] space-y-1">
                        {output.lines?.map((line, i) => (
                          <div key={i}>{line}</div>
                        ))}
                      </div>
                    )}

                    {output.kind === 'table' && (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left font-mono text-xs text-[#1D2B3A]">
                          <thead>
                            <tr className="border-b border-[#D6C098] text-[#7D6547]">
                              <th className="py-1 pr-3 font-medium">skill</th>
                              <th className="py-1 pr-3 font-medium">stage</th>
                              <th className="py-1 font-medium text-right">chapters</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E7D8BA]">
                            {output.rows?.map((r) => (
                              <tr key={r.skill}>
                                <td className="py-1.5 pr-3 font-semibold">{r.skill}</td>
                                <td className="py-1.5 pr-3 text-[#5D3312]">{r.stage}</td>
                                <td className="py-1.5 text-right">{r.chapters}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {output.kind === 'html' && output.htmlParts && (
                      <div className="rounded-lg bg-[#FFFDF6] border border-[#E4D3B2] p-4 space-y-1.5">
                        <h4 className="font-serif text-lg text-[#1D2B3A]">
                          {output.htmlParts.heading}
                        </h4>
                        <p className="text-xs sm:text-sm text-[#4C5967]">
                          {output.htmlParts.body}
                        </p>
                        {output.htmlParts.badge && (
                          <span className="inline-block mt-1 rounded-full bg-[#F1E3C8] px-2.5 py-0.5 text-[10px] font-mono text-[#5D3312]">
                            {output.htmlParts.badge}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-3 p-5 sm:p-6 bg-[#FFF8EB] flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <span className="inline-block text-[10px] font-mono uppercase tracking-[0.18em] text-[#8B6B42]">
                      Napkin Note
                    </span>
                    <div className="rounded-xl border border-dashed border-[#C7A97A] bg-[#FFFDF6] p-4">
                      <p className="text-xs sm:text-[13px] text-[#3F4B58] leading-relaxed">
                        {preset.defaultNote}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-[#411E04]/10">
                    <p className="font-serif italic text-base text-[#5D3312] leading-snug">
                      “{preset.tip}”
                    </p>
                    <Link
                      href={preset.studioHref}
                      className="lg:hidden inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D2B3A]"
                    >
                      <span>Open {preset.label} track</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER I — WHY THE NAME "CODENAPKIN"? (#story) */}
        <section
          id="story"
          className="w-full max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-t border-[#411E04]/12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#7D6547]">
                Why CodeNapkin Exists
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-[-0.02em] text-[#1D2B3A] leading-[1.08]">
                Starting from zero shouldn’t break you in week two.
              </h2>

              <div className="divide-y divide-[#411E04]/12 border-y border-[#411E04]/12">
                {DAY_ZERO_FRUSTRATIONS.map((item) => (
                  <div key={item.step} className="py-3.5 flex items-baseline gap-4">
                    <span className="font-mono text-[11px] text-[#9B7E58] shrink-0">
                      {item.step}
                    </span>
                    <p className="text-sm sm:text-[15px] text-[#4C5967] leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-[22px] bg-[#FFF8EB] border border-[#D9C096] p-6 sm:p-9 shadow-[0_20px_48px_-22px_rgba(65,30,4,0.22)]">
                <div className="rounded-[14px] border border-dashed border-[#C7A97A] p-6 sm:p-8 space-y-5 bg-[#FFFDF6]/70">
                  <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#8B6B42]">
                    Why the name “CodeNapkin”?
                  </p>
                  <blockquote className="font-serif italic text-xl sm:text-[1.6rem] leading-[1.4] text-[#1D2B3A]">
                    “Because the best ideas in engineering aren’t born in bloated textbooks — they start sketched cleanly on a napkin: simple, visual, clear, and easy to revisit when you actually need them.”
                  </blockquote>
                  <div className="pt-3 border-t border-[#411E04]/10 flex items-center justify-between text-xs font-mono text-[#7D6547]">
                    <span>Built by Kollabrix</span>
                    <span>Warm notebook · Zero noise</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER II — ONE UNIFIED 6-STEP STUDY FLOW (#flow) */}
        <section
          id="flow"
          className="w-full max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-t border-[#411E04]/12"
        >
          <ScrollReveal distancePx={16}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
              <div className="space-y-2">
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#7D6547]">
                  How It Works
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-[-0.02em] text-[#1D2B3A]">
                  One unified study flow per topic.
                </h2>
              </div>
              <p className="text-sm text-[#4C5967] max-w-sm">
                Click any step below to see how every lesson flows inside the studio.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-6">
            {STUDY_FLOW.map((step) => {
              const Icon = step.icon;
              const selected = activeFlowId === step.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveFlowId(step.id)}
                  className={`text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                    selected
                      ? 'bg-[#1D2B3A] border-[#1D2B3A] text-[#FFFDF6] shadow-[0_10px_24px_-12px_rgba(29,43,58,0.45)]'
                      : 'bg-[#FFF8EB]/85 border-[#E2CFA9] text-[#1D2B3A] hover:border-[#C7A97A]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-[10px] font-mono ${
                        selected ? 'text-[#E3AF6B]' : 'text-[#9B7E58]'
                      }`}
                    >
                      {step.num}
                    </span>
                    <Icon
                      className={`w-4 h-4 ${
                        selected ? 'text-[#E3AF6B]' : 'text-[#6E5333]'
                      }`}
                    />
                  </div>
                  <p className="text-sm font-semibold leading-tight">{step.label}</p>
                  <p
                    className={`mt-1 text-[11px] leading-snug ${
                      selected ? 'text-[#CBD5E1]' : 'text-[#6A5A49]'
                    }`}
                  >
                    {step.short}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-[#411E04]/15 bg-[#FFFDF6] p-6 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#C97A2B]">
                Step {activeFlow.num} · {activeFlow.label}
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#1D2B3A]">
                {activeFlow.headline}
              </h3>
              <p className="text-sm sm:text-[15px] text-[#4C5967] leading-relaxed">
                {activeFlow.body}
              </p>
              <div className="pt-2">
                <div className="inline-block rounded-xl border border-dashed border-[#C7A97A] bg-[#FFF8EB] px-4 py-2.5 font-mono text-xs text-[#3F4B58]">
                  {activeFlow.preview}
                </div>
              </div>
            </div>

            <Link
              href="/beginner"
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#F6ECD6] hover:bg-[#EFE0C1] border border-[#DAC39A] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#411E04] transition-colors"
            >
              <span>Try it in Studio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* CHAPTER III — ALL 11 CORE LANGUAGES IN ONE CLEAN DOCK (#categories) */}
        <section
          id="categories"
          className="w-full max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-t border-[#411E04]/12"
        >
          <ScrollReveal distancePx={16}>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
              <div className="space-y-2">
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#7D6547]">
                  One Clean Dock · 11 Core Skills
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-[-0.02em] text-[#1D2B3A]">
                  Every foundational skill, in order.
                </h2>
              </div>

              <div
                role="group"
                aria-label="Filter core skills"
                className="flex flex-wrap items-center gap-2"
              >
                {FILTERS.map((f) => {
                  const selected = syllabusFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setSyllabusFilter(f.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#1D2B3A] text-[#FFFDF6]'
                          : 'bg-[#FFF8EB] border border-[#DFCCA8] text-[#5D462E] hover:border-[#C7A97A]'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          <div className="border-y border-[#411E04]/18 divide-y divide-[#411E04]/12">
            {visibleSkills.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="group py-4 sm:py-5 px-2 sm:px-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-6 hover:bg-[#FAF1DF]/65 transition-colors"
              >
                <div className="flex items-center gap-4 sm:gap-6 min-w-0">
                  <span className="w-6 shrink-0 font-mono text-[11px] text-[#9B7E58]">
                    {item.num}
                  </span>
                  <div className="w-8 h-8 shrink-0 flex items-center justify-center">
                    <TechLogo id={item.logo} className="w-7 h-7" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg font-semibold text-[#1D2B3A] group-hover:text-[#5D3312] transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4C5967] truncate">
                      {item.focus}
                    </p>
                  </div>
                </div>

                <div className="pl-10 sm:pl-0 flex items-center justify-between sm:justify-end gap-5 shrink-0">
                  <span className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#7D6547]">
                    {item.groupLabel}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#9B7E58] transition-transform group-hover:translate-x-1 group-hover:text-[#1D2B3A]" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CHAPTER IV — DEEP LOGO-NAVY 3-TIER ROADMAP (#tracks) */}
        <section id="tracks" className="w-full bg-[#1D2B3A] text-[#F8F2E4] py-20 sm:py-28">
          <div className="w-full max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12">
            <ScrollReveal distancePx={16}>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14 sm:mb-16">
                <div className="space-y-2">
                  <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#E3AF6B]">
                    3-Tier Roadmap
                  </p>
                  <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-[-0.02em] text-[#FFFDF6]">
                    You always know what comes next.
                  </h2>
                </div>
                <p className="text-sm text-[#CBD5E1] max-w-sm">
                  Beginner → Intermediate → Mastery, inside one calm digital notebook.
                </p>
              </div>
            </ScrollReveal>

            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-[22px] left-0 right-0 h-px bg-[#E3AF6B]/30"
              />

              {ROADMAP.map((ch) => (
                <div key={ch.roman} className="relative space-y-5">
                  <div className="flex items-center">
                    <span
                      className={`relative z-10 w-11 h-11 rounded-full font-serif text-lg flex items-center justify-center border shrink-0 ${
                        ch.active
                          ? 'bg-[#C97A2B] border-[#E3AF6B] text-[#1D2B3A] font-semibold'
                          : 'bg-[#1D2B3A] border-[#E3AF6B]/45 text-[#E3AF6B]'
                      }`}
                    >
                      {ch.roman}
                    </span>
                    <span className="relative z-10 bg-[#1D2B3A] pl-3 pr-3.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#E3AF6B]">
                      {ch.status}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#FFFDF6]">
                      {ch.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#CBD5E1]">
                      {ch.body}
                    </p>
                  </div>

                  <Link
                    href={ch.href}
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${
                      ch.active
                        ? 'text-[#FFFDF6] hover:text-[#E3AF6B]'
                        : 'text-[#9FB0C2] hover:text-[#FFFDF6]'
                    }`}
                  >
                    <span>{ch.action}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL SIGN-OFF & ZERO-FRICTION START */}
        <section className="w-full max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28 text-center">
          <div className="flex flex-col items-center space-y-6">
            <BrandMark variant="icon" className="h-14 w-14" />
            <h2 className="font-serif text-4xl sm:text-6xl font-normal tracking-[-0.025em] text-[#1D2B3A]">
              Open page one.
            </h2>
            <p className="text-sm sm:text-base text-[#4C5967] max-w-lg leading-relaxed">
              Free, zero-friction sign-in with one click via Google (plus GitHub and Discord coming online). Welcoming on Day 1, built to grow with you to mastery.
            </p>
            <Link
              href="/beginner"
              className="inline-flex items-center gap-2 rounded-full bg-[#1D2B3A] hover:bg-[#14202C] px-7 py-3.5 text-sm font-semibold text-[#FFFDF6] shadow-[0_10px_28px_-10px_rgba(29,43,58,0.4)] transition-all hover:-translate-y-0.5"
            >
              <span>Enter Beginner Studio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        <footer className="border-t border-[#411E04]/12 bg-[#FAF2E1]/70">
          <div className="w-full max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#7D6547]">
            <div className="flex items-center gap-3">
              <BrandMark className="h-8 w-auto" />
              <span aria-hidden="true" className="text-[#C8B294]">·</span>
              <span>© 2026</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6">
              <Link href="/beginner" className="hover:text-[#1D2B3A] transition-colors">
                Beginner Studio
              </Link>
              <a href="#flow" className="hover:text-[#1D2B3A] transition-colors">
                Study Flow
              </a>
              <a href="#categories" className="hover:text-[#1D2B3A] transition-colors">
                11 Skills
              </a>
              <a
                href="https://kollabrix.in"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#1D2B3A] transition-colors"
              >
                <span>Kollabrix</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </AppShell>
  );
}
