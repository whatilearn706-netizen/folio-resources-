'use client';

import React from 'react';
import { AppShell } from '@/components/AppShell';
import { TechLogo, TechLogoId } from '@/components/TechLogos';
import { TriptychHero } from '@/components/TriptychHero';

interface CategoryItem {
  id: TechLogoId;
  name: string;
  subtitle: string;
  summary: string;
}

const CATEGORIES: CategoryItem[] = [
  {
    id: 'java',
    name: 'Java',
    subtitle: 'OOP, Backend & DSA',
    summary:
      'Strong typing, object-oriented design, data structures, and scalable JVM backend services.',
  },
  {
    id: 'web-dev',
    name: 'Web Dev',
    subtitle: 'HTML, CSS, HTTP & Full-Stack',
    summary:
      'How browsers, servers, HTTP APIs, responsive layouts, and UI state work together.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    subtitle: 'Logic, DOM & Live Browser Apps',
    summary:
      'Interactive web logic, variables, loops, functions, objects, and full-stack applications.',
  },
  {
    id: 'python',
    name: 'Python',
    subtitle: 'Automation, APIs & AI',
    summary:
      'Clean readable syntax for problem solving, backend APIs, automation, and AI foundations.',
  },
  {
    id: 'cpp',
    name: 'C++',
    subtitle: 'Performance, STL & Algorithms',
    summary:
      'High-speed algorithms, memory awareness, STL containers, and competitive problem solving.',
  },
  {
    id: 'c',
    name: 'C',
    subtitle: 'Memory, Pointers & Systems',
    summary:
      'How memory addresses, pointers, stacks, and operating systems actually work under the hood.',
  },
  {
    id: 'sql',
    name: 'SQL',
    subtitle: 'Queries, Joins & Schemas',
    summary:
      'Design normalized relational tables and write fast queries, joins, and transactions.',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    subtitle: 'Production Relational DB',
    summary:
      'Indexing, query optimization, schema migrations, and reliable production storage.',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    subtitle: 'Backend Runtime & APIs',
    summary:
      'Build REST backends, authentication, background jobs, and async I/O servers in JavaScript.',
  },
  {
    id: 'react',
    name: 'React',
    subtitle: 'Components, State & Modern UI',
    summary:
      'Think in reusable components and clean state transitions for modern web and mobile apps.',
  },
];

export function TrackHubClient() {
  return (
    <AppShell overlayHeader>
      <TriptychHero />

      <div
        id="categories"
        className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 space-y-12"
      >
        <section>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            Categories
          </h2>
        </section>

        <section
          aria-label="Course Categories"
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8"
        >
          {CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="rounded-2xl bg-[#0B0D12] hover:bg-[#0F131C] border border-white/[0.09] hover:border-white/25 p-7 sm:p-8 transition-all flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/[0.09] flex items-center justify-center p-1.5">
                  <TechLogo id={category.id} className="w-9 h-9" />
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
