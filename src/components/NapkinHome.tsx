'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Minus,
  Play,
  RotateCcw,
} from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { BrandMark } from '@/components/BrandMark';
import { HeaderAuthMenu } from '@/components/HeaderAuthMenu';
import { OwlStoryTour } from '@/components/OwlStoryTour';
import { ScrollReveal } from '@/components/ScrollReveal';
import { ScrollProgressBar } from '@/components/ScrollProgressBar';
import { TechLogo, TechLogoId } from '@/components/TechLogos';

type DeskTabId = 'python' | 'java' | 'sql' | 'web';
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
    filename: 'hello.py',
    defaultCode: `name = "Builder"\n\nprint("Hello, " + name)\nprint("Step 1: Read a calm chapter")\nprint("Step 2: Run code right here")`,
    defaultNote:
      'Change "Builder" to your own name and hit Run. Notice there are no semicolons or type declarations getting in your way.',
    tip: 'Variables store values you can reuse.',
    studioHref: '/beginner?lang=python',
  },
  {
    id: 'java',
    num: '02',
    label: 'Java',
    filename: 'Main.java',
    defaultCode: `public class Main {\n  public static void main(String[] args) {\n    String goal = "Master the basics";\n    System.out.println("Today: " + goal);\n    System.out.println("Track: Java Foundation");\n  }\n}`,
    defaultNote:
      'Every Java program starts inside main(). Edit the text inside quotes and press Run to see the console respond.',
    tip: 'Explicit types make big projects predictable.',
    studioHref: '/beginner?lang=java',
  },
  {
    id: 'sql',
    num: '03',
    label: 'SQL',
    filename: 'tracks.sql',
    defaultCode: `SELECT skill, stage, chapters\nFROM curriculum\nWHERE stage = 'beginner'\nORDER BY chapters DESC;`,
    defaultNote:
      'SQL reads like a polite question. Try changing beginner to intermediate or removing WHERE to see all rows.',
    tip: 'FILTER rows with WHERE before sorting.',
    studioHref: '/beginner?lang=sql',
  },
  {
    id: 'web',
    num: '04',
    label: 'HTML',
    filename: 'note.html',
    defaultCode: `<h2>My First Web Card</h2>\n<p>Built calmly with semantic tags.</p>\n<span>Status: Ready to style</span>`,
    defaultNote:
      'HTML gives your page structure before CSS adds color or layout. Edit any text between the tags and click Run.',
    tip: 'Tags wrap meaning around plain text.',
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

function runSafeSnippet(
  tab: DeskTabId,
  source: string
): { kind: 'text' | 'table' | 'html'; lines?: string[]; rows?: typeof SAMPLE_SQL_ROWS; htmlParts?: { heading: string; body: string; badge: string } } {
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
      const expr = p[1].trim();
      const parts = expr.split('+').map((part) => {
        const s = part.trim();
        const quoted = s.match(/^["']([\s\S]*)["']$/);
        if (quoted) return quoted[1];
        if (vars[s] !== undefined) return vars[s];
        return s.replace(/^["']|["']$/g, '');
      });
      out.push(parts.join(''));
    }
    return {
      kind: 'text',
      lines: out.length > 0 ? out : ['(No print() statements found yet.)'],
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
      kind: 'text',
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
    return { kind: 'table', rows };
  }

  // Safe HTML preview (text extraction only — zero dangerouslySetInnerHTML)
  const h2 = source.match(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/i)?.[1]?.trim() ?? 'My First Web Card';
  const p = source.match(/<p[^>]*>([\s\S]*?)<\/p>/i)?.[1]?.trim() ?? 'Add a <p> tag to write body text.';
  const span = source.match(/<span[^>]*>([\s\S]*?)<\/span>/i)?.[1]?.trim() ?? '';
  return {
    kind: 'html',
    htmlParts: {
      heading: h2.replace(/<[^>]+>/g, ''),
      body: p.replace(/<[^>]+>/g, ''),
      badge: span.replace(/<[^>]+>/g, ''),
    },
  };
}

const SCATTERED_ITEMS = [
  'Jumping between 40-video YouTube playlists',
  'Stuck installing compilers & broken PATH errors',
  'Seven open tabs just to learn one loop',
  'Copy-pasting code you never truly understood',
];

const NAPKIN_ITEMS = [
  'Hand-ordered chapters written in plain English',
  'One exact video clip queued right beside the notes',
  'Run code and solve drills in the very same desk',
  'Progress saved quietly across every session',
];

const FILTERS: Array<{ id: SyllabusFilter; label: string }> = [
  { id: 'all', label: 'All 11' },
  { id: 'languages', label: 'Languages' },
  { id: 'web', label: 'Web & UI' },
  { id: 'databases', label: 'Databases' },
  { id: 'data', label: 'Data' },
];

const SYLLABUS: Array<{
  num: string;
  id: string;
  logo: TechLogoId;
  name: string;
  focus: string;
  meta: string;
  group: Exclude<SyllabusFilter, 'all'>;
  href: string;
}> = [
  { num: '01', id: 'java', logo: 'java', name: 'Java', focus: 'Strong typing, OOP design, collections & JVM basics', meta: 'Core Language', group: 'languages', href: '/beginner?lang=java' },
  { num: '02', id: 'python', logo: 'python', name: 'Python', focus: 'Clean syntax, problem solving, automation & AI basics', meta: 'Core Language', group: 'languages', href: '/beginner?lang=python' },
  { num: '03', id: 'javascript', logo: 'javascript', name: 'JavaScript', focus: 'Logic, DOM events, async flows & interactive apps', meta: 'Core Language', group: 'languages', href: '/beginner?lang=javascript' },
  { num: '04', id: 'html-css', logo: 'web-dev', name: 'HTML & CSS', focus: 'Semantic structure, flexbox, grid & responsive layouts', meta: 'Web & UI', group: 'web', href: '/beginner?lang=html' },
  { num: '05', id: 'react', logo: 'react', name: 'React', focus: 'Reusable components, hooks, props & state transitions', meta: 'Web & UI', group: 'web', href: '/beginner?lang=react' },
  { num: '06', id: 'cpp', logo: 'cpp', name: 'C++', focus: 'Performance, STL containers & algorithmic thinking', meta: 'Systems & DSA', group: 'languages', href: '/beginner?lang=cpp' },
  { num: '07', id: 'c', logo: 'c', name: 'C', focus: 'Memory addresses, pointers & how code meets hardware', meta: 'Systems', group: 'languages', href: '/beginner?lang=c' },
  { num: '08', id: 'sql', logo: 'sql', name: 'SQL', focus: 'Filtering, grouping, joins, subqueries & clean CTEs', meta: 'Database', group: 'databases', href: '/beginner?lang=sql' },
  { num: '09', id: 'mysql', logo: 'mysql', name: 'MySQL', focus: 'Schemas, foreign keys, B-Tree indexes & transactions', meta: 'Database', group: 'databases', href: '/beginner?lang=mysql' },
  { num: '10', id: 'excel', logo: 'excel', name: 'Excel', focus: 'XLOOKUP, SUMIFS, Pivot Tables & clean KPI sheets', meta: 'Data & Analytics', group: 'data', href: '/beginner?lang=excel' },
  { num: '11', id: 'nodejs', logo: 'nodejs', name: 'Node.js', focus: 'Server runtimes, REST routes & backend JavaScript', meta: 'Web & Backend', group: 'web', href: '/beginner' },
];

const CHAPTERS = [
  {
    roman: 'I',
    title: 'Beginner',
    status: 'Live Now',
    active: true,
    body: 'Zero-setup foundations across 11 essential skills. Chapters, curated videos, notes, drills, and an in-browser compiler — all open on one desk.',
    href: '/beginner',
    action: 'Enter Beginner Studio',
  },
  {
    roman: 'II',
    title: 'Intermediate',
    status: 'In Progress',
    active: false,
    body: 'Moving past syntax into structured debugging, multi-file projects, API design, clean data modeling, and real problem solving.',
    href: '/beginner',
    action: 'Start with Beginner',
  },
  {
    roman: 'III',
    title: 'Mastery',
    status: 'Planned',
    active: false,
    body: 'Production software engineering — architecture tradeoffs, scale, reliability, testing culture, and shipping work you are proud to sign.',
    href: '/beginner',
    action: 'Follow the path',
  },
];

export function NapkinHome() {
  const [activeTab, setActiveTab] = useState<DeskTabId>('python');
  const [codeByTab, setCodeByTab] = useState<Record<DeskTabId, string>>(() => ({
    python: DESK_PRESETS[0].defaultCode,
    java: DESK_PRESETS[1].defaultCode,
    sql: DESK_PRESETS[2].defaultCode,
    web: DESK_PRESETS[3].defaultCode,
  }));
  const [runCount, setRunCount] = useState(0);
  const [executedCode, setExecutedCode] = useState<Record<DeskTabId, string>>(() => ({
    python: DESK_PRESETS[0].defaultCode,
    java: DESK_PRESETS[1].defaultCode,
    sql: DESK_PRESETS[2].defaultCode,
    web: DESK_PRESETS[3].defaultCode,
  }));
  const [syllabusFilter, setSyllabusFilter] = useState<SyllabusFilter>('all');

  const preset = DESK_PRESETS.find((p) => p.id === activeTab) ?? DESK_PRESETS[0];
  const currentCode = codeByTab[activeTab];
  const output = useMemo(
    () => runSafeSnippet(activeTab, executedCode[activeTab]),
    [activeTab, executedCode]
  );

  const visibleSyllabus =
    syllabusFilter === 'all'
      ? SYLLABUS
      : SYLLABUS.filter((item) => item.group === syllabusFilter);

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
        {/* MINIMAL TOP BAR */}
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
              <a href="#practice" className="hover:text-[#1D2B3A] transition-colors">
                Live Desk
              </a>
              <a href="#method" className="hover:text-[#1D2B3A] transition-colors">
                Method
              </a>
              <a href="#categories" className="hover:text-[#1D2B3A] transition-colors">
                Syllabus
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

        {/* CENTERPIECE EDITORIAL HERO */}
        <section className="w-full max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 sm:pt-20 lg:pt-24 pb-12 sm:pb-16 text-center">
          <p className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#7D6547] mb-6">
            <span className="h-px w-6 bg-[#C97A2B]/65" />
            <span>CodeNapkin · By Kollabrix</span>
            <span className="h-px w-6 bg-[#C97A2B]/65" />
          </p>

          <h1 className="font-serif text-[2.9rem] sm:text-6xl lg:text-[4.85rem] font-normal leading-[1.03] tracking-[-0.03em] text-[#1D2B3A] max-w-4xl mx-auto">
            Understand code once.{' '}
            <span className="italic text-[#5D3312] block sm:inline">
              Keep it{' '}
              <span className="underline decoration-[#C97A2B]/60 decoration-[2px] underline-offset-[10px]">
                forever
              </span>
              .
            </span>
          </h1>

          <p className="mt-6 text-[15px] sm:text-lg text-[#4C5967] leading-relaxed max-w-2xl mx-auto">
            A quiet, zero-setup notebook for learning software engineering from scratch — curated chapters, guided videos, crisp notes, and a working compiler on one calm page.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/beginner"
              className="inline-flex items-center gap-2 rounded-full bg-[#1D2B3A] hover:bg-[#14202C] px-7 py-3.5 text-sm font-semibold text-[#FFFDF6] shadow-[0_10px_28px_-10px_rgba(29,43,58,0.45)] transition-all hover:-translate-y-0.5"
            >
              <span>Start learning — free</span>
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
        </section>

        {/* FULL-WIDTH INTERACTIVE "LIVE DESK" WORKBENCH (#practice) */}
        <section
          id="practice"
          className="w-full max-w-[1220px] mx-auto px-4 sm:px-8 lg:px-12 pb-20 sm:pb-28"
        >
          <div className="relative">
            {/* Subtle folded sheet behind workbench */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute inset-x-4 -bottom-3 h-8 rounded-b-[26px] bg-[#EFE3C8]/80 border border-[#D9C298]"
            />

            <div className="relative rounded-[22px] border border-[#411E04]/22 bg-[#FFFDF6] shadow-[0_28px_70px_-30px_rgba(65,30,4,0.28)] overflow-hidden">
              {/* Top stationery chrome */}
              <div className="px-4 sm:px-6 py-3 bg-[#FAF1DF] border-b border-[#411E04]/12 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-[11px] font-mono text-[#6E5333] min-w-0">
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <span className="h-2 w-2 rounded-full bg-[#C97A2B] shrink-0" />
                    <span className="uppercase tracking-[0.14em]">Live Napkin Desk</span>
                  </span>
                  <span aria-hidden="true" className="hidden sm:inline text-[#C8B294]">·</span>
                  <span className="hidden sm:inline whitespace-nowrap">Editable · Runs in browser</span>
                </div>

                <div className="flex items-center gap-2">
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

              {/* 3-pane open notebook spread */}
              <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#411E04]/12">
                {/* Left margin lesson tabs */}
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
                          <span className="text-xs sm:text-sm font-medium whitespace-nowrap">{item.label}</span>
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

                {/* Middle editable code & output */}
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

                {/* Right pinned margin note */}
                <div className="lg:col-span-3 p-5 sm:p-6 bg-[#FFF8EB] flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <span className="inline-block text-[10px] font-mono uppercase tracking-[0.18em] text-[#8B6B42]">
                      Margin Note
                    </span>
                    <div className="rounded-xl border border-dashed border-[#C7A97A] bg-[#FFFDF6] p-4 space-y-2">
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

        {/* CHAPTER I — QUIET EDITORIAL CONTRAST (#method) */}
        <section
          id="method"
          className="w-full max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-t border-[#411E04]/12"
        >
          <ScrollReveal distancePx={16}>
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#7D6547] mb-3">
              Chapter I · Why This Exists
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-[-0.02em] text-[#1D2B3A] max-w-2xl mb-12 sm:mb-16">
              Most beginners don’t quit coding. They quit the clutter.
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-0 md:divide-x divide-[#411E04]/15">
            <div className="md:pr-12 space-y-5">
              <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#8A7761]">
                Scattered Learning
              </p>
              <ul className="space-y-4">
                {SCATTERED_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[15px] text-[#6B7280] leading-relaxed"
                  >
                    <Minus className="w-4 h-4 mt-1 shrink-0 text-[#B0A18E]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:pl-12 space-y-5">
              <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#5D3312]">
                The CodeNapkin Way
              </p>
              <ul className="space-y-4">
                {NAPKIN_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[15px] text-[#1D2B3A] font-medium leading-relaxed"
                  >
                    <Check className="w-4 h-4 mt-1 shrink-0 text-[#C97A2B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* CHAPTER II — ARCHIVAL 11-SKILL SYLLABUS LEDGER (#categories) */}
        <section
          id="categories"
          className="w-full max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-t border-[#411E04]/12"
        >
          <ScrollReveal distancePx={16}>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
              <div className="space-y-2">
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#7D6547]">
                  Chapter II · The Syllabus
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-[-0.02em] text-[#1D2B3A]">
                  Eleven quiet tracks. One index.
                </h2>
              </div>

              <div
                role="group"
                aria-label="Filter syllabus"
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
            {visibleSyllabus.map((item) => (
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
                    {item.meta}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#9B7E58] transition-transform group-hover:translate-x-1 group-hover:text-[#1D2B3A]" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CHAPTER III — DEEP LOGO-NAVY TIMELINE BAND (#tracks) */}
        <section id="tracks" className="w-full bg-[#1D2B3A] text-[#F8F2E4] py-20 sm:py-28">
          <div className="w-full max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12">
            <ScrollReveal distancePx={16}>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14 sm:mb-16">
                <div className="space-y-2">
                  <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#E3AF6B]">
                    Chapter III · The Long View
                  </p>
                  <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-[-0.02em] text-[#FFFDF6]">
                    Three stages, built to last.
                  </h2>
                </div>
                <p className="text-sm text-[#CBD5E1] max-w-sm">
                  Start simple today. Grow steadily without ever switching platforms.
                </p>
              </div>
            </ScrollReveal>

            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-[22px] left-0 right-0 h-px bg-[#E3AF6B]/30"
              />

              {CHAPTERS.map((ch) => (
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

        {/* CHAPTER IV — QUIET SIGN-OFF & FOOTER */}
        <section className="w-full max-w-[1160px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28 text-center">
          <div className="flex flex-col items-center space-y-6">
            <BrandMark variant="icon" className="h-14 w-14" />
            <h2 className="font-serif text-4xl sm:text-6xl font-normal tracking-[-0.025em] text-[#1D2B3A]">
              Open page one.
            </h2>
            <p className="text-sm sm:text-base text-[#4C5967] max-w-md leading-relaxed">
              No credit card, no local setup, no endless playlists. Pick a language and write your first calm line of code.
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
              <a href="#categories" className="hover:text-[#1D2B3A] transition-colors">
                Syllabus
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
