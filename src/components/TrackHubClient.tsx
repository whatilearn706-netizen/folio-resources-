'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Braces,
  CheckCircle2,
  Coffee,
  Globe,
  Layers,
  Terminal,
} from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { TriptychHero } from '@/components/TriptychHero';
import { BEGINNER_LESSONS, getBeginnerLessonBySlug } from '@/data/curriculum';
import { useLearnerProgress } from '@/lib/progress';

type CategoryId = 'java' | 'web-dev' | 'javascript' | 'python';

interface CategoryItem {
  id: CategoryId;
  name: string;
  subtitle: string;
  statusLabel: string;
  accentHex: string;
  summary: string;
  usedFor: string;
  filename: string;
  code: string;
  stages: {
    beginner: string;
    intermediate: string;
    pro: string;
  };
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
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
      'Learn strict types, object-oriented design, data structures, and scalable backend services built on the JVM.',
    usedFor: 'Enterprise backends, Android apps, banking systems & DSA interviews',
    filename: 'GradeEngine.java',
    code: `public class GradeEngine {
  public static String evaluate(int score) {
    if (score >= 90) return "A";
    if (score >= 50) return "Pass";
    return "Needs Practice";
  }

  public static void main(String[] args) {
    System.out.println(evaluate(92));
  }
}`,
    stages: {
      beginner: 'Variables, loops, methods & strict types',
      intermediate: 'Classes, OOP, Collections, Spring APIs & SQL',
      pro: 'JVM concurrency, microservices & system design',
    },
    primaryCta: { label: 'Start Core Logic Track', href: '/tracks/beginner' },
    secondaryCta: { label: 'Explore Full Roadmap', href: '/roadmap' },
    icon: Coffee,
  },
  {
    id: 'web-dev',
    name: 'Web Dev',
    subtitle: 'HTML, CSS, HTTP & Full-Stack',
    statusLabel: 'Live in Beginner',
    accentHex: '#38BDF8',
    summary:
      'Master how browsers, servers, HTTP APIs, responsive layouts, and component state come together into real websites and apps.',
    usedFor: 'Interactive websites, SaaS dashboards, APIs & cross-platform web apps',
    filename: 'LessonStatus.tsx',
    code: `export function LessonStatus({ done }: { done: boolean }) {
  return (
    <div className="rounded-xl border p-4">
      <h3>HTTP & Client-Server</h3>
      <span>{done ? "Completed" : "In Progress"}</span>
    </div>
  );
}`,
    stages: {
      beginner: 'HTTP flow, HTML/CSS/JS trio & UI state',
      intermediate: 'React, Next.js, TypeScript, REST APIs & auth',
      pro: 'CDN caching, SSR/edge performance & CI/CD',
    },
    primaryCta: { label: 'Learn Web Basics Now', href: '/tracks/beginner/internet-http-basics' },
    secondaryCta: { label: 'View Beginner Track', href: '/tracks/beginner' },
    icon: Globe,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    subtitle: 'Logic, DOM & Live Sandbox',
    statusLabel: 'Live Sandbox + 15 Lessons',
    accentHex: '#34D399',
    summary:
      'Write real logic directly in the browser—from variables and conditionals to functions, arrays, objects, and tested builds.',
    usedFor: 'Frontend interactivity, Node.js backends, full-stack TypeScript & mobile apps',
    filename: 'gradeEngine.js',
    code: `function countPassing(scores) {
  let passed = 0;
  for (let i = 0; i < scores.length; i++) {
    if (scores[i] >= 50) {
      passed = passed + 1;
    }
  }
  return passed;
}

console.log(countPassing([45, 78, 92, 50]));`,
    stages: {
      beginner: 'Variables, loops, functions, arrays & debugging',
      intermediate: 'Async/await, closures, TypeScript & unit testing',
      pro: 'Event loop internals, profiling & full-stack architecture',
    },
    primaryCta: { label: 'Start Coding JavaScript', href: '/tracks/beginner/first-real-code' },
    secondaryCta: { label: 'Open JS Playground', href: '/playground' },
    icon: Braces,
  },
  {
    id: 'python',
    name: 'Python',
    subtitle: 'Automation, APIs & AI',
    statusLabel: 'Roadmap + Core Logic',
    accentHex: '#A78BFA',
    summary:
      'Clean, readable syntax for problem solving, backend services, data pipelines, and machine learning foundations.',
    usedFor: 'AI/ML systems, backend APIs (FastAPI/Django), automation & data science',
    filename: 'grade_engine.py',
    code: `def count_passing(scores: list[int]) -> int:
    passed = 0
    for score in scores:
        if score >= 50:
            passed += 1
    return passed

print(count_passing([45, 78, 92, 50]))`,
    stages: {
      beginner: 'Clean syntax, loops, functions, lists & dicts',
      intermediate: 'OOP, FastAPI backends, SQL & automated pytest',
      pro: 'Async workers, ML pipelines & distributed backends',
    },
    primaryCta: { label: 'Start Core Logic Track', href: '/tracks/beginner' },
    secondaryCta: { label: 'Explore Full Roadmap', href: '/roadmap' },
    icon: Terminal,
  },
];

export function TrackHubClient() {
  const { progress, hydrated } = useLearnerProgress();
  const [selectedId, setSelectedId] = useState<CategoryId>('javascript');

  const activeCategory =
    CATEGORIES.find((cat) => cat.id === selectedId) ?? CATEGORIES[2];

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
        className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24 space-y-10"
      >
        {hydrated && completedCount > 0 && (
          <div className="rounded-2xl bg-[#0B0D12] border border-sky-400/30 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-mono text-sky-400">
                CONTINUE WHERE YOU LEFT OFF · {completedCount}/{totalBeginner} LESSONS ·{' '}
                {progress.xp} XP
              </div>
              <div className="text-sm sm:text-base font-semibold text-white">
                {resumeLesson ? resumeLesson.title : nextUnfinished.title}
              </div>
            </div>
            <Link
              href={`/tracks/beginner/${
                resumeLesson ? resumeLesson.slug : nextUnfinished.slug
              }`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-[#050608] text-xs font-semibold shrink-0 self-start sm:self-auto transition-colors"
            >
              <span>Resume Lesson</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {/* CATEGORIES HEADER */}
        <section className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.1] text-[11px] font-mono tracking-wider text-zinc-300">
            <Layers className="w-3.5 h-3.5 text-sky-400" />
            <span>CATEGORIES</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Pick a language or track to explore.
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl">
            Every category follows the same Beginner → Intermediate → Pro progression so you build practical engineering skills step by step.
          </p>
        </section>

        {/* 4 CATEGORY CARDS: JAVA, WEB DEV, JAVASCRIPT, PYTHON */}
        <section
          aria-label="Course Categories"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {CATEGORIES.map((category) => {
            const Icon = category.icon;
            const isSelected = category.id === selectedId;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedId(category.id)}
                className={`text-left rounded-2xl p-5 border transition-all flex flex-col justify-between gap-4 cursor-pointer ${
                  isSelected
                    ? 'bg-[#0F131C] border-white/30 shadow-[0_0_30px_rgba(56,189,248,0.08)]'
                    : 'bg-[#0B0D12] border-white/[0.08] hover:border-white/[0.2]'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="w-9 h-9 rounded-xl flex items-center justify-center border"
                      style={{
                        color: category.accentHex,
                        borderColor: `${category.accentHex}44`,
                        backgroundColor: `${category.accentHex}16`,
                      }}
                    >
                      <Icon className="w-4 h-4" />
                    </span>

                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-mono border"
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
                    <h3 className="text-lg font-bold text-white">{category.name}</h3>
                    <p className="text-xs font-mono text-zinc-400 mt-0.5">
                      {category.subtitle}
                    </p>
                  </div>

                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {category.summary}
                  </p>
                </div>

                <div className="pt-2 border-t border-white/[0.07] flex items-center justify-between text-xs font-medium">
                  <span style={{ color: isSelected ? category.accentHex : '#a1a1aa' }}>
                    {isSelected ? 'Selected' : 'Inspect path'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-zinc-400" />
                </div>
              </button>
            );
          })}
        </section>

        {/* SELECTED CATEGORY DETAIL PANEL */}
        <section className="rounded-2xl bg-[#0B0D12] border border-white/[0.1] p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-1.5">
              <div
                className="text-xs font-mono uppercase tracking-wider"
                style={{ color: activeCategory.accentHex }}
              >
                {activeCategory.name} · {activeCategory.subtitle}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Where {activeCategory.name} takes you
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400">
                <strong className="text-zinc-200">Built for:</strong> {activeCategory.usedFor}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-[#050608] border border-white/[0.08] space-y-1">
                <div className="text-[10px] font-mono text-sky-400">1. BEGINNER</div>
                <p className="text-xs text-zinc-200 leading-relaxed">
                  {activeCategory.stages.beginner}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#050608] border border-white/[0.08] space-y-1">
                <div className="text-[10px] font-mono text-violet-400">2. INTERMEDIATE</div>
                <p className="text-xs text-zinc-200 leading-relaxed">
                  {activeCategory.stages.intermediate}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#050608] border border-white/[0.08] space-y-1">
                <div className="text-[10px] font-mono text-amber-400">3. PRO</div>
                <p className="text-xs text-zinc-200 leading-relaxed">
                  {activeCategory.stages.pro}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={activeCategory.primaryCta.href}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[#050608] text-xs sm:text-sm font-semibold transition-opacity hover:opacity-90"
                style={{ backgroundColor: activeCategory.accentHex }}
              >
                <span>{activeCategory.primaryCta.label}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={activeCategory.secondaryCta.href}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] text-zinc-200 text-xs sm:text-sm font-medium transition-colors"
              >
                <CheckCircle2 className="w-4 h-4 text-zinc-400" />
                <span>{activeCategory.secondaryCta.label}</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl bg-[#050608] border border-white/[0.09] overflow-hidden">
            <div className="px-4 py-2.5 border-b border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-zinc-400">
              <span>{activeCategory.filename}</span>
              <span style={{ color: activeCategory.accentHex }}>{activeCategory.name}</span>
            </div>
            <pre className="p-4 font-mono text-xs text-zinc-200 overflow-x-auto leading-relaxed">
              {activeCategory.code}
            </pre>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
