'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Code2,
  Cpu,
  GraduationCap,
  Layers,
  Smartphone,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { TriptychHero } from '@/components/TriptychHero';
import { BEGINNER_LESSONS, DepthMode, getBeginnerLessonBySlug } from '@/data/curriculum';
import { useLearnerProgress } from '@/lib/progress';

const DUAL_LENS_EXAMPLES = [
  {
    id: 'variables',
    label: 'Variables & Memory',
    simple:
      'Think of a variable as a labeled lunchbox in your computer’s desk drawer. `let score = 0` puts 0 inside a box named "score" so you can update it whenever the player earns points.',
    engineer:
      'A `let` declaration allocates a mutable block-scoped binding. Updating `score = score + 10` evaluates the right-hand expression and rebinds the identifier to the new IEEE-754 number value.',
    code: `const hero = "Riya";\nlet score = 0;\nscore = score + 10;`,
  },
  {
    id: 'loops',
    label: 'Loops & O(n) Scale',
    simple:
      'Instead of copy-pasting the same line 1,000 times, a `for` loop tells the computer: "Repeat these steps for every item in the list until you reach the end."',
    engineer:
      'A `for` loop iterates deterministically across an indexed sequence (`0` to `n - 1`). Performing constant work per element yields `O(n)` linear time complexity.',
    code: `for (let i = 0; i < scores.length; i++) {\n  total += scores[i];\n}`,
  },
];

export function TrackHubClient() {
  const { progress, hydrated } = useLearnerProgress();
  const [previewMode, setPreviewMode] = useState<DepthMode>('simple');
  const [previewTopicId, setPreviewTopicId] = useState<string>(DUAL_LENS_EXAMPLES[0].id);

  const activeExample =
    DUAL_LENS_EXAMPLES.find((e) => e.id === previewTopicId) ?? DUAL_LENS_EXAMPLES[0];

  const completedCount = progress.completedLessons.length;
  const totalBeginner = BEGINNER_LESSONS.length;

  const resumeLesson =
    progress.lastLessonSlug ? getBeginnerLessonBySlug(progress.lastLessonSlug) : null;
  const nextUnfinished =
    BEGINNER_LESSONS.find((l) => !progress.completedLessons.includes(l.id)) ??
    BEGINNER_LESSONS[0];
  const primaryHref =
    hydrated && resumeLesson
      ? `/tracks/beginner/${resumeLesson.slug}`
      : hydrated && completedCount > 0
      ? `/tracks/beginner/${nextUnfinished.slug}`
      : '/tracks/beginner';
  const primaryLabel =
    hydrated && completedCount > 0
      ? `Continue: ${resumeLesson ? resumeLesson.title : nextUnfinished.title}`
      : 'Start Beginner Track (Free)';

  return (
    <AppShell overlayHeader>
      <TriptychHero />

      <div
        id="explore-below"
        className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-14"
      >
        {/* QUICK ACTION + DUAL-LENS PREVIEW */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/25 text-[11px] font-mono tracking-wide text-sky-300">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
              <span>CLASS 6 ACCESSIBLE · 4-YEAR CS RIGOR</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              Simple enough for Class 6. Deep enough for real engineering.
            </h2>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Begin with everyday analogies, experiment in visual binary/RAM/HTTP labs, and test real JavaScript in the browser. Flip the toggle on the right to see how every lesson scales from beginner intuition to CS theory.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={primaryHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-400 hover:bg-sky-300 text-[#050608] text-sm font-semibold transition-colors"
              >
                <span>{primaryLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/playground"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0B0D12] hover:bg-white/[0.06] border border-white/[0.12] text-zinc-200 text-sm font-medium transition-colors"
              >
                <Terminal className="w-4 h-4 text-sky-400" />
                <span>Open JS Playground</span>
              </Link>
            </div>

            {hydrated && completedCount > 0 && (
              <div className="p-3.5 rounded-xl bg-[#0B0D12] border border-sky-400/30 flex items-center justify-between text-xs font-mono">
                <span className="text-zinc-300">
                  Beginner progress: {completedCount}/{totalBeginner} lessons
                </span>
                <span className="text-sky-300">{progress.xp} XP earned</span>
              </div>
            )}
          </div>

          <div className="lg:col-span-6 rounded-2xl bg-[#0B0D12] border border-white/[0.1] p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-[11px] font-mono text-sky-400">
                THE CODEXBASE TWIST · DUAL-LENS
              </span>
              <div className="inline-flex rounded-lg bg-[#050608] border border-white/[0.08] p-0.5">
                <button
                  type="button"
                  onClick={() => setPreviewMode('simple')}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                    previewMode === 'simple'
                      ? 'bg-sky-400 text-[#050608] font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Class 6 Mode
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode('engineer')}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                    previewMode === 'engineer'
                      ? 'bg-sky-400 text-[#050608] font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Under the Hood (CS)
                </button>
              </div>
            </div>

            <div className="flex gap-2">
              {DUAL_LENS_EXAMPLES.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => setPreviewTopicId(ex.id)}
                  className={`px-3 py-1 rounded-lg text-xs border transition-colors ${
                    ex.id === previewTopicId
                      ? 'bg-white/[0.08] border-white/[0.2] text-white'
                      : 'bg-transparent border-white/[0.06] text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {ex.label}
                </button>
              ))}
            </div>

            <p className="text-sm text-zinc-200 leading-relaxed min-h-[84px]">
              {previewMode === 'simple' ? activeExample.simple : activeExample.engineer}
            </p>

            <pre className="p-3.5 rounded-xl bg-[#050608] border border-white/[0.08] font-mono text-xs text-sky-200 overflow-x-auto">
              {activeExample.code}
            </pre>
          </div>
        </section>

        {/* PRACTICAL PRINCIPLES */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-[#0B0D12] border border-white/[0.08] space-y-2">
            <BookOpen className="w-5 h-5 text-sky-400" />
            <h3 className="text-sm font-semibold text-white">Simple First, Never Fake</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Every lesson begins with a picture a 6th grader understands, then unlocks real CS terminology underneath.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#0B0D12] border border-white/[0.08] space-y-2">
            <Code2 className="w-5 h-5 text-emerald-400" />
            <h3 className="text-sm font-semibold text-white">Real Code &amp; Auto-Tests</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Write real JavaScript in an isolated browser sandbox and verify solutions against automated test cases.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#0B0D12] border border-white/[0.08] space-y-2">
            <Cpu className="w-5 h-5 text-violet-400" />
            <h3 className="text-sm font-semibold text-white">Visual Machine Labs</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Flip binary switches, step through RAM memory boxes line-by-line, and trace HTTP client-server requests.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-[#0B0D12] border border-white/[0.08] space-y-2">
            <Smartphone className="w-5 h-5 text-amber-400" />
            <h3 className="text-sm font-semibold text-white">Website Now, App Next</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Curriculum lives in a clean JSON-ready schema so the upcoming mobile app reuses every lesson seamlessly.
            </p>
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="rounded-2xl bg-[#0B0D12] border border-white/[0.1] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-sky-400">
              <GraduationCap className="w-4 h-4" />
              <span>CAPSTONE READY</span>
            </div>
            <h2 className="text-xl font-bold text-white">
              Finish Beginner by building a tested Student XP &amp; Grade Engine.
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400">
              No accounts or setup required locally. Your lesson progress, solved challenges, and XP save automatically in your browser.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/tracks/beginner/what-is-coding"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FAFAFA] hover:bg-[#E4E4E7] text-[#09090B] text-xs sm:text-sm font-semibold transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              <span>Start Lesson 1</span>
            </Link>
            <Link
              href="/tracks/beginner"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] text-zinc-200 text-xs sm:text-sm font-medium transition-colors"
            >
              <Layers className="w-4 h-4" />
              <span>View All 5 Modules</span>
            </Link>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
