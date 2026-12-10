'use client';

import React, { useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { TechLogo, TechLogoId } from '@/components/TechLogos';
import { TriptychHero } from '@/components/TriptychHero';

type CategoryGroup = 'all' | 'languages' | 'web' | 'databases' | 'backend';

interface CategoryItem {
  id: TechLogoId;
  name: string;
  subtitle: string;
  summary: string;
  group: Exclude<CategoryGroup, 'all'>;
  glowRgb: string;
}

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
    name: 'Java',
    subtitle: 'OOP, Backend & DSA',
    summary:
      'Strong typing, object-oriented design, data structures, and scalable JVM backend services.',
    group: 'languages',
    glowRgb: '248, 152, 32',
  },
  {
    id: 'web-dev',
    name: 'Web Dev',
    subtitle: 'HTML, CSS, HTTP & Full-Stack',
    summary:
      'How browsers, servers, HTTP APIs, responsive layouts, and UI state work together.',
    group: 'web',
    glowRgb: '239, 101, 42',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    subtitle: 'Logic, DOM & Live Browser Apps',
    summary:
      'Interactive web logic, variables, loops, functions, objects, and full-stack applications.',
    group: 'languages',
    glowRgb: '247, 223, 30',
  },
  {
    id: 'python',
    name: 'Python',
    subtitle: 'Automation, APIs & AI',
    summary:
      'Clean readable syntax for problem solving, backend APIs, automation, and AI foundations.',
    group: 'languages',
    glowRgb: '90, 159, 212',
  },
  {
    id: 'cpp',
    name: 'C++',
    subtitle: 'Performance, STL & Algorithms',
    summary:
      'High-speed algorithms, memory awareness, STL containers, and competitive problem solving.',
    group: 'languages',
    glowRgb: '101, 154, 210',
  },
  {
    id: 'c',
    name: 'C',
    subtitle: 'Memory, Pointers & Systems',
    summary:
      'How memory addresses, pointers, stacks, and operating systems actually work under the hood.',
    group: 'languages',
    glowRgb: '121, 134, 203',
  },
  {
    id: 'sql',
    name: 'SQL',
    subtitle: 'Queries, Joins & Schemas',
    summary:
      'Design normalized relational tables and write fast queries, joins, and transactions.',
    group: 'databases',
    glowRgb: '56, 189, 248',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    subtitle: 'Production Relational DB',
    summary:
      'Indexing, query optimization, schema migrations, and reliable production storage.',
    group: 'databases',
    glowRgb: '0, 151, 178',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    subtitle: 'Backend Runtime & APIs',
    summary:
      'Build REST backends, authentication, background jobs, and async I/O servers in JavaScript.',
    group: 'backend',
    glowRgb: '131, 205, 41',
  },
  {
    id: 'react',
    name: 'React',
    subtitle: 'Components, State & Modern UI',
    summary:
      'Think in reusable components and clean state transitions for modern web and mobile apps.',
    group: 'web',
    glowRgb: '97, 218, 251',
  },
];

export function TrackHubClient() {
  const [activeFilter, setActiveFilter] = useState<CategoryGroup>('all');

  const visibleCategories =
    activeFilter === 'all'
      ? CATEGORIES
      : CATEGORIES.filter((cat) => cat.group === activeFilter);

  return (
    <AppShell overlayHeader>
      <TriptychHero />

      <div
        id="categories"
        className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 space-y-12"
      >
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Categories
          </h2>

          <div
            role="tablist"
            aria-label="Filter categories"
            className="flex flex-wrap items-center gap-2"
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
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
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
        </section>

        <section
          aria-label="Course Categories"
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8"
        >
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className="group relative overflow-hidden rounded-2xl bg-[#0B0D12]/90 hover:bg-[#0F131C] border border-white/[0.08] hover:border-white/[0.2] p-7 sm:p-9 transition-all duration-300"
            >
              {/* Subtle brand backlight aura on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -left-12 w-56 h-56 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl"
                style={{ backgroundColor: `rgba(${category.glowRgb}, 0.16)` }}
              />

              {/* Subtle top hairline brand highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(90deg, transparent, rgba(${category.glowRgb}, 0.7), transparent)`,
                }}
              />

              <div className="relative z-10 space-y-5">
                {/* Free-standing larger high-craft logo (no box around it) */}
                <div className="inline-block transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5">
                  <TechLogo id={category.id} className="w-16 h-16" />
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    {category.name}
                  </h3>
                  <p className="text-sm font-mono text-zinc-400 mt-1">
                    {category.subtitle}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {category.summary}
                </p>
              </div>
            </div>
          ))}
        </section>
      </div>
    </AppShell>
  );
}
