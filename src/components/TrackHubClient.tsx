'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ChevronRight, Code2, Flame, Layers } from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { ScrollReveal } from '@/components/ScrollReveal';
import { TechLogo, TechLogoId } from '@/components/TechLogos';
import { TriptychHero } from '@/components/TriptychHero';

type CategoryGroup = 'all' | 'languages' | 'web' | 'databases' | 'backend';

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
  javascript: 'JavaScript',
  python: 'Python',
  cpp: 'C++',
  c: 'C',
  sql: 'SQL',
  mysql: 'MySQL',
  nodejs: 'Node.js',
  react: 'React',
};

const FILTERS: Array<{ id: CategoryGroup; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages' },
  { id: 'web', label: 'Web & UI' },
  { id: 'databases', label: 'Databases' },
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
    id: 'sql-mysql',
    logos: ['sql', 'mysql'],
    name: 'SQL & MySQL',
    subtitle: 'Queries, Joins & Relational DB',
    summary:
      'Design normalized relational tables, write fast SQL queries, and optimize MySQL indexes.',
    group: 'databases',
    glowRgb: '56, 189, 248',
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

const PRACTICE_ITEMS = [
  {
    id: 'challenges',
    title: 'Coding Challenges',
    subtitle: 'Logic & Problem Solving',
    summary:
      'Solve step-by-step problems across Java, Python, C++, C, and JavaScript to build real fluency.',
    glowRgb: '56, 189, 248',
    iconColor: '#38BDF8',
    icon: Code2,
  },
  {
    id: 'drills',
    title: 'Topic Drills',
    subtitle: 'Syntax, Loops & SQL Queries',
    summary:
      'Sharpen core fundamentals with focused drills on arrays, recursion, pointers, and MySQL joins.',
    glowRgb: '245, 158, 11',
    iconColor: '#F59E0B',
    icon: Flame,
  },
  {
    id: 'projects',
    title: 'Mini Projects',
    subtitle: 'Web, API & Full-Stack Builds',
    summary:
      'Apply React, Node.js, and databases together to turn concepts into working software.',
    glowRgb: '167, 139, 250',
    iconColor: '#A78BFA',
    icon: Layers,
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
  const filterTrackRef = useRef<HTMLDivElement | null>(null);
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

  const handleScrollFiltersRight = () => {
    const el = filterTrackRef.current;
    if (!el) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    if (atEnd) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      el.scrollBy({ left: 150, behavior: 'smooth' });
    }
  };

  return (
    <AppShell overlayHeader>
      <TriptychHero />

      <div
        id="categories"
        className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 space-y-24"
      >
        {/* CATEGORIES (3x3) */}
        <section className="space-y-10">
          <ScrollReveal distancePx={36}>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                Categories
              </h2>

              {/* Single-line horizontal filter bar with right arrow on mobile */}
              <div className="flex items-center gap-2 min-w-0 max-w-full">
                <div
                  ref={filterTrackRef}
                  role="group"
                  aria-label="Filter categories"
                  className="flex-1 flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth"
                >
                  {FILTERS.map((filter) => {
                    const selected = activeFilter === filter.id;
                    return (
                      <button
                        key={filter.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setActiveFilter(filter.id)}
                        className={`shrink-0 whitespace-nowrap min-h-[40px] px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                          selected
                            ? 'bg-white text-[#050608] font-semibold'
                            : 'bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 border border-white/[0.08]'
                        }`}
                      >
                        {filter.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleScrollFiltersRight}
                  aria-label="Scroll to more categories"
                  className="md:hidden shrink-0 w-10 h-10 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.14] text-zinc-200 flex items-center justify-center cursor-pointer transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </ScrollReveal>

          <div
            aria-label="Course Categories"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
          >
            {visibleCategories.map((category, idx) => {
              const isPopped = poppingCategory?.id === category.id;

              return (
                <ScrollReveal
                  key={`${activeFilter}-${category.id}`}
                  delayMs={(idx % 3) * 140}
                  distancePx={48}
                  className="h-full"
                >
                  <div
                    id={`cat-${category.id}`}
                    onClick={() => triggerCategoryPop(category.id, false)}
                    className={`group relative h-full overflow-hidden rounded-2xl border p-6 sm:p-7 transition-all duration-500 cursor-pointer ${
                      isPopped
                        ? 'bg-[#121824] border-white/40 scale-[1.02] shadow-[0_0_40px_rgba(56,189,248,0.16)]'
                        : 'bg-[#0B0D12]/90 hover:bg-[#0F131C] border-white/[0.08] hover:border-white/[0.2]'
                    }`}
                  >
                    {/* Subtle brand backlight aura on hover or active click */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-12 -left-12 w-56 h-56 rounded-full transition-opacity duration-500 blur-3xl ${
                        isPopped ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                      style={{
                        backgroundColor: `rgba(${category.glowRgb}, ${
                          isPopped ? 0.34 : 0.16
                        })`,
                      }}
                    />

                    {/* Subtle top hairline brand highlight */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 top-0 h-px transition-opacity duration-500 ${
                        isPopped ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                      style={{
                        background: `linear-gradient(90deg, transparent, rgba(${category.glowRgb}, 0.85), transparent)`,
                      }}
                    />

                    <div className="relative z-10 space-y-5 pt-4">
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
                                className={`group/logo relative inline-flex items-center justify-center cursor-pointer focus:outline-none transition-transform duration-300 hover:scale-110 hover:-translate-y-0.5 ${
                                  isPopped ? 'animate-logo-pop' : ''
                                }`}
                              >
                                <span
                                  role="tooltip"
                                  className={`pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#141923] border border-white/20 text-[11px] font-mono text-white whitespace-nowrap shadow-lg transition-all duration-200 ${
                                    isLogoSelected
                                      ? 'opacity-100 translate-y-0'
                                      : 'opacity-0 translate-y-1 group-hover/logo:opacity-100 group-hover/logo:translate-y-0 group-focus/logo:opacity-100 group-focus/logo:translate-y-0'
                                  }`}
                                >
                                  {logoLabel}
                                </span>
                                <TechLogo
                                  id={logoId}
                                  className={
                                    category.logos.length > 1
                                      ? 'w-14 h-14'
                                      : 'w-16 h-16'
                                  }
                                />
                              </button>
                            </React.Fragment>
                          );
                        })}
                      </div>

                      <div>
                        <h3 className="text-xl lg:text-2xl font-bold tracking-tight text-white">
                          {category.name}
                        </h3>
                        <p className="text-xs sm:text-sm font-mono text-zinc-400 mt-1">
                          {category.subtitle}
                        </p>
                      </div>

                      <p className="text-sm text-zinc-300 leading-relaxed">
                        {category.summary}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* PRACTICE SECTION */}
        <section id="practice" className="space-y-10">
          <ScrollReveal distancePx={36}>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              Practice
            </h2>
          </ScrollReveal>

          <div
            aria-label="Practice Modes"
            className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7"
          >
            {PRACTICE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              const isPopped = poppingPractice?.id === item.id;

              return (
                <ScrollReveal
                  key={item.id}
                  delayMs={idx * 155}
                  distancePx={48}
                  className="h-full"
                >
                  <div
                    id={`practice-${item.id}`}
                    onClick={() => triggerPracticePop(item.id, false)}
                    className={`group relative h-full overflow-hidden rounded-2xl border p-6 sm:p-7 transition-all duration-500 cursor-pointer ${
                      isPopped
                        ? 'bg-[#121824] border-white/40 scale-[1.02] shadow-[0_0_40px_rgba(56,189,248,0.16)]'
                        : 'bg-[#0B0D12]/90 hover:bg-[#0F131C] border-white/[0.08] hover:border-white/[0.2]'
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-12 -left-12 w-56 h-56 rounded-full transition-opacity duration-500 blur-3xl ${
                        isPopped ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                      style={{
                        backgroundColor: `rgba(${item.glowRgb}, ${
                          isPopped ? 0.34 : 0.16
                        })`,
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 top-0 h-px transition-opacity duration-500 ${
                        isPopped ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                      style={{
                        background: `linear-gradient(90deg, transparent, rgba(${item.glowRgb}, 0.85), transparent)`,
                      }}
                    />

                    <div className="relative z-10 space-y-5 pt-2">
                      <div
                        key={
                          isPopped
                            ? `${item.id}-${poppingPractice.nonce}`
                            : item.id
                        }
                        className={`inline-block transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5 ${
                          isPopped ? 'animate-logo-pop' : ''
                        }`}
                        style={{ color: item.iconColor }}
                      >
                        <Icon className="w-12 h-12" />
                      </div>

                      <div>
                        <h3 className="text-xl lg:text-2xl font-bold tracking-tight text-white">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-mono text-zinc-400 mt-1">
                          {item.subtitle}
                        </p>
                      </div>

                      <p className="text-sm text-zinc-300 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
