'use client';

import React from 'react';
import {
  Atom,
  Braces,
  Coffee,
  Cpu,
  Database,
  Globe,
  HardDrive,
  Layers,
  Server,
  Terminal,
} from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { TriptychHero } from '@/components/TriptychHero';

interface CategoryItem {
  id: string;
  name: string;
  subtitle: string;
  accentHex: string;
  summary: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CATEGORIES: CategoryItem[] = [
  {
    id: 'java',
    name: 'Java',
    subtitle: 'OOP, Backend & DSA',
    accentHex: '#F59E0B',
    summary:
      'Strong typing, object-oriented design, data structures, and scalable JVM backend services.',
    icon: Coffee,
  },
  {
    id: 'web-dev',
    name: 'Web Dev',
    subtitle: 'HTML, CSS, HTTP & Full-Stack',
    accentHex: '#38BDF8',
    summary:
      'How browsers, servers, HTTP APIs, responsive layouts, and UI state work together.',
    icon: Globe,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    subtitle: 'Logic, DOM & Live Browser Apps',
    accentHex: '#34D399',
    summary:
      'Interactive web logic, variables, loops, functions, objects, and full-stack applications.',
    icon: Braces,
  },
  {
    id: 'python',
    name: 'Python',
    subtitle: 'Automation, APIs & AI',
    accentHex: '#A78BFA',
    summary:
      'Clean readable syntax for problem solving, backend APIs, automation, and AI foundations.',
    icon: Terminal,
  },
  {
    id: 'cpp',
    name: 'C++',
    subtitle: 'Performance, STL & Algorithms',
    accentHex: '#60A5FA',
    summary:
      'High-speed algorithms, memory awareness, STL containers, and competitive problem solving.',
    icon: Cpu,
  },
  {
    id: 'c',
    name: 'C',
    subtitle: 'Memory, Pointers & Systems',
    accentHex: '#94A3B8',
    summary:
      'How memory addresses, pointers, stacks, and operating systems actually work under the hood.',
    icon: HardDrive,
  },
  {
    id: 'sql',
    name: 'SQL',
    subtitle: 'Queries, Joins & Schemas',
    accentHex: '#2DD4BF',
    summary:
      'Design normalized relational tables and write fast queries, joins, and transactions.',
    icon: Database,
  },
  {
    id: 'mysql',
    name: 'MySQL',
    subtitle: 'Production Relational DB',
    accentHex: '#FB923C',
    summary:
      'Indexing, query optimization, schema migrations, and reliable production storage.',
    icon: Database,
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    subtitle: 'Backend Runtime & APIs',
    accentHex: '#4ADE80',
    summary:
      'Build REST backends, authentication, background jobs, and async I/O servers in JavaScript.',
    icon: Server,
  },
  {
    id: 'react',
    name: 'React',
    subtitle: 'Components, State & Modern UI',
    accentHex: '#38BDF8',
    summary:
      'Think in reusable components and clean state transitions for modern web and mobile apps.',
    icon: Atom,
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
        <section className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.1] text-xs font-mono tracking-wider text-zinc-300">
            <Layers className="w-3.5 h-3.5 text-sky-400" />
            <span>CATEGORIES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Pick a language or track to explore.
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed">
            Every category follows the Beginner → Intermediate → Pro path so you build practical engineering skills step by step.
          </p>
        </section>

        <section
          aria-label="Course Categories"
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8"
        >
          {CATEGORIES.map((category) => {
            const Icon = category.icon;

            return (
              <div
                key={category.id}
                className="rounded-2xl bg-[#0B0D12] hover:bg-[#0F131C] border border-white/[0.09] hover:border-white/25 p-7 sm:p-8 transition-all flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <span
                    className="w-11 h-11 rounded-xl flex items-center justify-center border"
                    style={{
                      color: category.accentHex,
                      borderColor: `${category.accentHex}44`,
                      backgroundColor: `${category.accentHex}16`,
                    }}
                  >
                    <Icon className="w-5 h-5" />
                  </span>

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
            );
          })}
        </section>
      </div>
    </AppShell>
  );
}
