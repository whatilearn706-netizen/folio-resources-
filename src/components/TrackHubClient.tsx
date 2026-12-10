'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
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
import { BEGINNER_LESSONS, getBeginnerLessonBySlug } from '@/data/curriculum';
import { useLearnerProgress } from '@/lib/progress';

interface CategoryItem {
  id: string;
  name: string;
  subtitle: string;
  statusLabel: string;
  accentHex: string;
  summary: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CATEGORIES: CategoryItem[] = [
  {
    id: 'java',
    name: 'Java',
    subtitle: 'OOP, Backend & DSA',
    statusLabel: 'Roadmap + Core Logic',
    accentHex: '#F59E0B',
    summary:
      'Strong typing, object-oriented design, data structures, and scalable JVM backend services.',
    href: '/roadmap#intermediate',
    icon: Coffee,
  },
  {
    id: 'web-dev',
    name: 'Web Dev',
    subtitle: 'HTML, CSS, HTTP & Full-Stack',
    statusLabel: 'Live in Beginner',
    accentHex: '#38BDF8',
    summary:
      'How browsers, servers, HTTP APIs, responsive layouts, and UI state work together.',
    href: '/tracks/beginner/internet-http-basics',
    icon: Globe,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    subtitle: 'Logic, DOM & Live Sandbox',
    statusLabel: 'Live Sandbox + 15 Lessons',
    accentHex: '#34D399',
    summary:
      'Write real logic directly in the browser—variables, loops, functions, objects, and tested builds.',
    href: '/tracks/beginner/first-real-code',
    icon: Braces,
  },
  {
    id: 'python',
    name: 'Python',
    subtitle: 'Automation, APIs & AI',
    statusLabel: 'Roadmap + Core Logic',
    accentHex: '#A78BFA',
    summary:
      'Clean readable syntax for problem solving, backend APIs, automation, and AI foundations.',
    href: '/roadmap#intermediate',
    icon: Terminal,
  },
  {
    id: 'cpp',
    name: 'C++',
    subtitle: 'Performance, STL & Algorithms',
    statusLabel: 'Intermediate Track',
    accentHex: '#60A5FA',
    summary:
      'High-speed algorithms, memory awareness, STL containers, and competitive problem solving.',
    href: '/roadmap#intermediate',
    icon: Cpu,
  },
  {
    id: 'c',
    name: 'C',
    subtitle: 'Memory, Pointers & Systems',
    statusLabel: 'CS Foundations',
    accentHex: '#94A3B8',
    summary:
      'How memory addresses, pointers, stacks, and operating systems actually work under the hood.',
    href: '/roadmap#pro',
    icon: HardDrive,
  },
  {
    id: 'sql',
    name: 'SQL',
    subtitle: 'Queries, Joins & Schemas',
    statusLabel: 'Intermediate Track',
    accentHex: '#2DD4BF',
    summary:
      'Design normalized relational tables and write fast queries, joins, and transactions.',
    href: '/roadmap#intermediate',
    icon: Database,
  },
  {
    id: 'mysql',
    name: 'MySQL',
    subtitle: 'Production Relational DB',
    statusLabel: 'Intermediate Track',
    accentHex: '#FB923C',
    summary:
      'Indexing, query optimization, schema migrations, and reliable production storage.',
    href: '/roadmap#intermediate',
    icon: Database,
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    subtitle: 'Backend Runtime & APIs',
    statusLabel: 'Intermediate Track',
    accentHex: '#4ADE80',
    summary:
      'Build REST backends, authentication, background jobs, and async I/O servers in JavaScript.',
    href: '/roadmap#intermediate',
    icon: Server,
  },
  {
    id: 'react',
    name: 'React',
    subtitle: 'Components, State & Modern UI',
    statusLabel: 'State Basics Live',
    accentHex: '#38BDF8',
    summary:
      'Think in reusable components and clean state transitions for modern web and mobile apps.',
    href: '/tracks/beginner/thinking-in-state',
    icon: Atom,
  },
];

export function TrackHubClient() {
  const { progress, hydrated } = useLearnerProgress();

  const completedCount = progress.completedLessons.length;
  const totalBeginner = BEGINNER_LESSONS.length;
  const resumeLesson =
    progress.lastLessonSlug ? getBeginnerLessonBySlug(progress.lastLessonSlug) : null;
  const nextUnfinished =
    BEGINNER_LESSONS.find((l) => !progress.completedLessons.includes(l.id)) ??
    BEGINNER_LESSONS[0];

  return (
    <AppShell overlayHeader>
      <TriptychHero />

      <div
        id="categories"
        className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 space-y-12"
      >
        {hydrated && completedCount > 0 && (
          <div className="rounded-2xl bg-[#0B0D12] border border-sky-400/30 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-mono text-sky-400">
                CONTINUE WHERE YOU LEFT OFF · {completedCount}/{totalBeginner} LESSONS ·{' '}
                {progress.xp} XP
              </div>
              <div className="text-base sm:text-lg font-semibold text-white">
                {resumeLesson ? resumeLesson.title : nextUnfinished.title}
              </div>
            </div>
            <Link
              href={`/tracks/beginner/${
                resumeLesson ? resumeLesson.slug : nextUnfinished.slug
              }`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-400 hover:bg-sky-300 text-[#050608] text-xs sm:text-sm font-semibold shrink-0 self-start sm:self-auto transition-colors"
            >
              <span>Resume Lesson</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        {/* CATEGORIES HEADER */}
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

        {/* 10 CATEGORY CARDS WITH BIG FONT & GENEROUS SPACING */}
        <section
          aria-label="Course Categories"
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8"
        >
          {CATEGORIES.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.id}
                href={category.href}
                className="group rounded-2xl bg-[#0B0D12] hover:bg-[#0F131C] border border-white/[0.09] hover:border-white/25 p-7 sm:p-8 transition-all flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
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

                    <span
                      className="px-2.5 py-1 rounded-full text-[11px] font-mono border"
                      style={{
                        color: category.accentHex,
                        borderColor: `${category.accentHex}38`,
                        backgroundColor: `${category.accentHex}12`,
                      }}
                    >
                      {category.statusLabel}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white group-hover:text-sky-100 transition-colors">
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

                <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">
                  <span>Explore {category.name}</span>
                  <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </section>
      </div>
    </AppShell>
  );
}
