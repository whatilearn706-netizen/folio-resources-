'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Play } from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { ScrollReveal } from '@/components/ScrollReveal';
import { PracticeEmblem, PracticeEmblemId, TechLogo, TechLogoId } from '@/components/TechLogos';
import { TriptychHero } from '@/components/TriptychHero';
import { OwlStoryTour } from '@/components/OwlStoryTour';

type CategoryGroup = 'all' | 'languages' | 'web' | 'databases' | 'data' | 'backend';

interface CategoryItem {
  id: string;
  logos: TechLogoId[];
  name: string;
  subtitle: string;
  summary: string;
  group: Exclude<CategoryGroup, 'all'>;
  glowRgb: string;
}

const LOGO_LABELS: Record<TechLogoId, string> = {
  java: 'Java',
  'web-dev': 'HTML5 · Web Dev',
  html: 'HTML5',
  css: 'CSS3',
  javascript: 'JavaScript',
  python: 'Python',
  cpp: 'C++',
  c: 'C',
  sql: 'SQL',
  mysql: 'MySQL',
  nodejs: 'Node.js',
  react: 'React',
  excel: 'Excel',
};

const FILTERS: Array<{ id: CategoryGroup; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages' },
  { id: 'web', label: 'Web & UI' },
  { id: 'databases', label: 'Databases' },
  { id: 'data', label: 'Data & Excel' },
  { id: 'backend', label: 'Backend' },
];

const CATEGORIES: CategoryItem[] = [
  {
    id: 'java',
    logos: ['java'],
    name: 'Java',
    subtitle: 'OOP, Backend & DSA',
    summary:
      'Strong typing, object-oriented design, data structures, and scalable JVM backend services.',
    group: 'languages',
    glowRgb: '248, 152, 32',
  },
  {
    id: 'web-dev',
    logos: ['web-dev'],
    name: 'Web Dev',
    subtitle: 'HTML, CSS, HTTP & Full-Stack',
    summary:
      'How browsers, servers, HTTP APIs, responsive layouts, and UI state work together.',
    group: 'web',
    glowRgb: '239, 101, 42',
  },
  {
    id: 'javascript',
    logos: ['javascript'],
    name: 'JavaScript',
    subtitle: 'Logic, DOM & Browser Apps',
    summary:
      'Interactive web logic, variables, loops, functions, objects, and full-stack applications.',
    group: 'languages',
    glowRgb: '247, 223, 30',
  },
  {
    id: 'python',
    logos: ['python'],
    name: 'Python',
    subtitle: 'Automation, APIs & AI',
    summary:
      'Clean readable syntax for problem solving, backend APIs, automation, and AI foundations.',
    group: 'languages',
    glowRgb: '90, 159, 212',
  },
  {
    id: 'cpp',
    logos: ['cpp'],
    name: 'C++',
    subtitle: 'Performance, STL & Algorithms',
    summary:
      'High-speed algorithms, memory awareness, STL containers, and competitive problem solving.',
    group: 'languages',
    glowRgb: '101, 154, 210',
  },
  {
    id: 'c',
    logos: ['c'],
    name: 'C',
    subtitle: 'Memory, Pointers & Systems',
    summary:
      'How memory addresses, pointers, stacks, and operating systems actually work under the hood.',
    group: 'languages',
    glowRgb: '121, 134, 203',
  },
  {
    id: 'sql',
    logos: ['sql'],
    name: 'SQL',
    subtitle: 'Queries, Joins & Analytics',
    summary:
      'Filter rows cleanly, summarize groups with GROUP BY, join relational tables, and write analytical CTEs.',
    group: 'databases',
    glowRgb: '56, 189, 248',
  },
  {
    id: 'mysql',
    logos: ['mysql'],
    name: 'MySQL',
    subtitle: 'Tables, Constraints & Indexes',
    summary:
      'Design normalized MySQL InnoDB schemas with foreign keys, B-Tree indexes, EXPLAIN plans, and ACID transactions.',
    group: 'databases',
    glowRgb: '0, 155, 181',
  },
  {
    id: 'excel',
    logos: ['excel'],
    name: 'Excel',
    subtitle: 'Formulas, XLOOKUP & Pivot Tables',
    summary:
      'Turn raw spreadsheets into clean reports using locked formulas, SUMIFS, XLOOKUP joins, Pivot Tables, and KPI sheets.',
    group: 'data',
    glowRgb: '33, 163, 102',
  },
  {
    id: 'nodejs',
    logos: ['nodejs'],
    name: 'Node.js',
    subtitle: 'Backend Runtime & APIs',
    summary:
      'Build REST backends, authentication, background jobs, and async I/O servers in JavaScript.',
    group: 'backend',
    glowRgb: '131, 205, 41',
  },
  {
    id: 'react',
    logos: ['react'],
    name: 'React',
    subtitle: 'Components, State & Modern UI',
    summary:
      'Think in reusable components and clean state transitions for modern web and mobile apps.',
    group: 'web',
    glowRgb: '97, 218, 251',
  },
];

const PRACTICE_ITEMS: Array<{
  id: PracticeEmblemId;
  title: string;
  subtitle: string;
  summary: string;
  href: string;
  ctaLabel: string;
  glowRgb: string;
}> = [
  {
    id: 'challenges',
    title: 'Coding Challenges',
    subtitle: 'Java & Python Test Suites',
    summary:
      'Solve structured algorithm problems in Java and Python with built-in test suites and step-by-step hints.',
    href: '/beginner?lang=python&section=practice',
    ctaLabel: 'Solve Challenges',
    glowRgb: '56, 189, 248',
  },
  {
    id: 'drills',
    title: 'In-Browser Sandbox',
    subtitle: 'Code & Live HTML/CSS',
    summary:
      'Write, execute, preview, and save code snippets directly in the browser without installing local SDKs.',
    href: '/beginner?lang=python&section=compiler',
    ctaLabel: 'Open Sandbox',
    glowRgb: '245, 158, 11',
  },
  {
    id: 'projects',
    title: 'Chapter Drills',
    subtitle: 'Interactive Syntax Checks',
    summary:
      'Complete quick verification checks across HTML, CSS, JavaScript, SQL, MySQL, Excel, React, C++, and C right alongside notes.',
    href: '/beginner?lang=html&section=practice',
    ctaLabel: 'Start Drills',
    glowRgb: '167, 139, 250',
  },
];

export function TrackHubClient() {
  const [activeFilter, setActiveFilter] = useState<CategoryGroup>('all');
  const [activeLogoKey, setActiveLogoKey] = useState<string | null>(null);
  const [poppingCategory, setPoppingCategory] = useState<{
    id: string;
    nonce: number;
  } | null>(null);
  const [poppingPractice, setPoppingPractice] = useState<{
    id: string;
    nonce: number;
  } | null>(null);
  const popTimerRef = useRef<number | null>(null);
  const practicePopTimerRef = useRef<number | null>(null);

  const triggerCategoryPop = (categoryId: string, scrollIntoCenter: boolean) => {
    setActiveFilter('all');
    setPoppingCategory((prev) => ({
      id: categoryId,
      nonce: (prev?.nonce ?? 0) + 1,
    }));

    if (popTimerRef.current !== null) {
      window.clearTimeout(popTimerRef.current);
    }
    popTimerRef.current = window.setTimeout(() => {
      setPoppingCategory(null);
    }, 1800);

    if (scrollIntoCenter) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const el = document.getElementById(`cat-${categoryId}`);
          el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      });
    }
  };

  const triggerPracticePop = (practiceId: string, scrollIntoCenter: boolean) => {
    setPoppingPractice((prev) => ({
      id: practiceId,
      nonce: (prev?.nonce ?? 0) + 1,
    }));

    if (practicePopTimerRef.current !== null) {
      window.clearTimeout(practicePopTimerRef.current);
    }
    practicePopTimerRef.current = window.setTimeout(() => {
      setPoppingPractice(null);
    }, 1800);

    if (scrollIntoCenter) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const el = document.getElementById(`practice-${practiceId}`);
          el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      });
    }
  };

  useEffect(() => {
    const onFocusCategory = (event: Event) => {
      const custom = event as CustomEvent<{ id?: string }>;
      const id = custom.detail?.id;
      if (!id) return;
      triggerCategoryPop(id, true);
    };

    const onFocusPractice = (event: Event) => {
      const custom = event as CustomEvent<{ id?: string }>;
      const id = custom.detail?.id;
      if (!id) return;
      triggerPracticePop(id, true);
    };

    window.addEventListener('codexbase-focus-category', onFocusCategory);
    window.addEventListener('codexbase-focus-practice', onFocusPractice);
    return () => {
      window.removeEventListener('codexbase-focus-category', onFocusCategory);
      window.removeEventListener('codexbase-focus-practice', onFocusPractice);
      if (popTimerRef.current !== null) {
        window.clearTimeout(popTimerRef.current);
      }
      if (practicePopTimerRef.current !== null) {
        window.clearTimeout(practicePopTimerRef.current);
      }
    };
  }, []);

  const visibleCategories =
    activeFilter === 'all'
      ? CATEGORIES
      : CATEGORIES.filter((cat) => cat.group === activeFilter);

  return (
    <AppShell overlayHeader>
      <TriptychHero />
      <OwlStoryTour />

      <div
        id="categories"
        className="w-full px-5 sm:px-8 lg:px-10 xl:px-12 py-12 sm:py-16 space-y-16"
      >
        {/* CATEGORIES (3x3) */}
        <section className="space-y-10">
          <ScrollReveal distancePx={16}>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                Categories
              </h2>

              <div
                role="group"
                aria-label="Filter categories"
                className="flex flex-wrap items-center gap-2 max-w-full"
              >
                {FILTERS.map((filter) => {
                  const selected = activeFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActiveFilter(filter.id)}
                      className={`shrink-0 whitespace-nowrap min-h-[38px] px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        selected
                          ? 'bg-white text-black'
                          : 'bg-white/[0.06] hover:bg-white/[0.12] text-zinc-200'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          <div
            aria-label="Course Categories"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch"
          >
            {visibleCategories.map((category, idx) => {
              const isPopped = poppingCategory?.id === category.id;
              const targetHref =
                category.id === 'nodejs'
                  ? '/beginner'
                  : category.id === 'web-dev'
                  ? '/beginner?lang=html'
                  : `/beginner?lang=${category.id}`;

              return (
                <ScrollReveal
                  key={`${activeFilter}-${category.id}`}
                  delayMs={(idx % 3) * 40}
                  distancePx={12}
                  className="h-full"
                >
                  <div
                    id={`cat-${category.id}`}
                    onClick={() => triggerCategoryPop(category.id, false)}
                    className={`group relative h-full flex flex-col justify-between gap-6 rounded-2xl p-6 sm:p-7 border transition-colors duration-200 cursor-pointer ${
                      isPopped
                        ? 'bg-[#121218] border-white/30'
                        : 'bg-[#0A0A0E] border-white/[0.08] hover:bg-[#101016] hover:border-white/[0.18]'
                    }`}
                  >
                    <div className="space-y-5 pt-1">
                      <div className="inline-flex items-center gap-4">
                        {category.logos.map((logoId, logoIdx) => {
                          const logoKey = `${category.id}-${logoId}`;
                          const logoLabel = LOGO_LABELS[logoId];
                          const isLogoSelected = activeLogoKey === logoKey;

                          return (
                            <React.Fragment key={logoId}>
                              {logoIdx > 0 && (
                                <span
                                  aria-hidden="true"
                                  className="h-11 w-px bg-white/30"
                                />
                              )}
                              <button
                                key={
                                  isPopped
                                    ? `${logoId}-${poppingCategory.nonce}`
                                    : logoId
                                }
                                type="button"
                                aria-label={logoLabel}
                                title={logoLabel}
                                onMouseEnter={() => setActiveLogoKey(logoKey)}
                                onMouseLeave={() => setActiveLogoKey(null)}
                                onFocus={() => setActiveLogoKey(logoKey)}
                                onBlur={() => setActiveLogoKey(null)}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setActiveLogoKey((prev) =>
                                    prev === logoKey ? null : logoKey
                                  );
                                  triggerCategoryPop(category.id, false);
                                }}
                                className={`group/logo relative inline-flex items-center justify-center cursor-pointer focus:outline-none transition-transform duration-200 hover:-translate-y-0.5 ${
                                  isPopped ? 'animate-logo-pop' : ''
                                }`}
                              >
                                <span
                                  role="tooltip"
                                  className={`pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#141923] border border-white/20 text-[11px] font-mono text-white whitespace-nowrap transition-opacity duration-150 ${
                                    isLogoSelected
                                      ? 'opacity-100'
                                      : 'opacity-0 group-hover/logo:opacity-100 group-focus/logo:opacity-100'
                                  }`}
                                >
                                  {logoLabel}
                                </span>
                                <div
                                  className={`flex items-center justify-center ${
                                    category.logos.length > 1
                                      ? 'w-14 h-14'
                                      : 'w-16 h-16'
                                  }`}
                                >
                                  <TechLogo
                                    id={logoId}
                                    className="w-full h-full"
                                  />
                                </div>
                              </button>
                            </React.Fragment>
                          );
                        })}
                      </div>

                      <div>
                        <h3 className="text-xl font-bold tracking-tight text-white">
                          {category.name}
                        </h3>
                        <p className="text-xs sm:text-sm font-medium text-zinc-400 mt-1">
                          {category.subtitle}
                        </p>
                      </div>

                      <p className="text-sm text-zinc-300 leading-relaxed">
                        {category.summary}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-white/[0.06]">
                      <Link
                        href={targetHref}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-zinc-300 transition-colors"
                      >
                        <span>
                          {category.id === 'nodejs'
                            ? 'Explore Studio'
                            : 'Open Track'}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* PRACTICE SECTION */}
        <section id="practice" className="space-y-10">
          <ScrollReveal distancePx={16}>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              Practice
            </h2>
          </ScrollReveal>

          <div
            aria-label="Practice Modes"
            className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 items-stretch"
          >
            {PRACTICE_ITEMS.map((item, idx) => {
              const isPopped = poppingPractice?.id === item.id;

              return (
                <ScrollReveal
                  key={item.id}
                  delayMs={idx * 40}
                  distancePx={12}
                  className="h-full"
                >
                  <div
                    id={`practice-${item.id}`}
                    onClick={() => triggerPracticePop(item.id, false)}
                    className={`group relative h-full flex flex-col justify-between gap-6 rounded-2xl p-6 sm:p-7 border transition-colors duration-200 cursor-pointer ${
                      isPopped
                        ? 'bg-[#121218] border-white/30'
                        : 'bg-[#0A0A0E] border-white/[0.08] hover:bg-[#101016] hover:border-white/[0.18]'
                    }`}
                  >
                    <div className="space-y-5 pt-1">
                      <div
                        key={
                          isPopped
                            ? `${item.id}-${poppingPractice.nonce}`
                            : item.id
                        }
                        className={`w-16 h-16 rounded-2xl overflow-hidden bg-black/50 transition-transform duration-200 group-hover:-translate-y-0.5 ${
                          isPopped ? 'animate-logo-pop' : ''
                        }`}
                      >
                        <PracticeEmblem
                          id={item.id}
                          className="w-full h-full rounded-2xl"
                        />
                      </div>

                      <div>
                        <h3 className="text-xl font-bold tracking-tight text-white">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-medium text-zinc-400 mt-1">
                          {item.subtitle}
                        </p>
                      </div>

                      <p className="text-sm text-zinc-300 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-white/[0.06]">
                      <Link
                        href={item.href}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-zinc-300 transition-colors"
                      >
                        <span>{item.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* STUDIO LAUNCH BANNER */}
        <ScrollReveal distancePx={16}>
          <section
            aria-label="Learning Studio Launch"
            className="rounded-2xl bg-[#0B0B0F] border border-white/[0.1]"
          >
            <div className="p-7 sm:p-10">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="space-y-4 max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400">
                    CodeNapkin Studio · 11 Core Tracks
                  </p>
                  <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    Read chapters, watch curated clips, and run code in one place.
                  </h2>
                  <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-zinc-300">
                    <li className="inline-flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-white shrink-0" />
                      <span>No local SDK or editor setup required</span>
                    </li>
                    <li className="inline-flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-white shrink-0" />
                      <span>Chapters, notes, sandbox, and weekly schedule</span>
                    </li>
                  </ul>
                </div>

                <div className="shrink-0">
                  <Link
                    href="/beginner"
                    className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-zinc-200 px-6 py-3 text-xs sm:text-sm font-semibold text-[#040406] transition-colors whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Open Studio</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>
      </div>
    </AppShell>
  );
}
