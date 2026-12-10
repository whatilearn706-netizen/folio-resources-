'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Cpu,
  GraduationCap,
  Layers,
  Lock,
  Smartphone,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { BEGINNER_LESSONS, DepthMode, getBeginnerLessonBySlug, TRACKS } from '@/data/curriculum';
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
  const percentComplete = Math.round((completedCount / totalBeginner) * 100);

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
    <AppShell>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16 space-y-16">
        {/* HERO */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/25 text-[11px] font-mono tracking-wide text-sky-300">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
              <span>BEGINNER → INTERMEDIATE → PRO · 4-YEAR CS MADE CLEAR</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.08]">
              From &ldquo;What is coding?&rdquo; to{' '}
              <span className="text-sky-400">market-ready engineer.</span>
            </h1>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
              Built so a <strong className="text-white">Class 6 student</strong> can follow every
              concept from zero—without watering down the real software engineering skills covered
              across a 4-year CS degree.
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
              <Link
                href="/roadmap"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-zinc-400 hover:text-white text-sm font-medium transition-colors"
              >
                <span>See 4-Year Roadmap →</span>
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2 max-w-lg">
              <div className="p-3 rounded-xl bg-[#0B0D12] border border-white/[0.08]">
                <div className="text-lg font-bold font-mono text-white">15</div>
                <div className="text-[11px] text-zinc-400">Beginner Lessons Live</div>
              </div>
              <div className="p-3 rounded-xl bg-[#0B0D12] border border-white/[0.08]">
                <div className="text-lg font-bold font-mono text-sky-400">3 Labs</div>
                <div className="text-[11px] text-zinc-400">Binary, RAM &amp; HTTP</div>
              </div>
              <div className="p-3 rounded-xl bg-[#0B0D12] border border-white/[0.08]">
                <div className="text-lg font-bold font-mono text-emerald-400">In-Browser</div>
                <div className="text-[11px] text-zinc-400">Real Code + Tests</div>
              </div>
            </div>
          </div>

          {/* DUAL-LENS LIVE PREVIEW */}
          <div className="lg:col-span-5 rounded-2xl bg-[#0B0D12] border border-white/[0.1] p-5 space-y-4">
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

            <p className="text-[11px] text-zinc-400">
              Every lesson lets learners switch smoothly between intuitive everyday language and exact university/industry CS terms.
            </p>
          </div>
        </section>

        {/* 3-TIER PROGRESSION */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                One Continuous Path: Beginner → Intermediate → Pro
              </h2>
              <p className="text-sm text-zinc-400 mt-1">
                Start with Beginner right now. Intermediate and Pro map out the rest of your 4-year SWE transformation.
              </p>
            </div>
            <Link
              href="/roadmap"
              className="text-xs font-medium text-sky-400 hover:text-sky-300 shrink-0"
            >
              Inspect full 15-module syllabus →
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {TRACKS.map((track) => {
              const isLive = track.status === 'live';
              return (
                <div
                  key={track.id}
                  className={`rounded-2xl bg-[#0B0D12] border p-5 flex flex-col justify-between gap-5 ${
                    isLive ? 'border-sky-400/40' : 'border-white/[0.08]'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold border"
                        style={{
                          color: track.accentHex,
                          borderColor: `${track.accentHex}44`,
                          backgroundColor: `${track.accentHex}16`,
                        }}
                      >
                        {track.badge}
                      </span>
                      <span className="text-[11px] font-mono text-zinc-400">
                        {track.yearsCovered}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-white">{track.name} Track</h3>
                      <p className="text-xs text-zinc-400 mt-0.5">{track.audience}</p>
                    </div>

                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                      {track.description}
                    </p>

                    <div className="space-y-1.5 pt-1">
                      <div className="text-[11px] font-mono text-zinc-500">MODULES INCLUDED</div>
                      <ul className="space-y-1.5">
                        {track.modules.map((mod) => (
                          <li
                            key={mod.id}
                            className="text-xs text-zinc-300 flex items-start gap-2"
                          >
                            {isLive ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                            ) : (
                              <Lock className="w-3.5 h-3.5 text-zinc-500 shrink-0 mt-0.5" />
                            )}
                            <span>
                              {mod.order}. {mod.title}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-white/[0.07]">
                    {isLive && (
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-[11px] font-mono">
                          <span className="text-zinc-400">Your Progress</span>
                          <span className="text-sky-300">
                            {hydrated ? `${completedCount}/${totalBeginner} lessons (${percentComplete}%)` : '0/15 lessons'}
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-white/[0.07] overflow-hidden">
                          <div
                            className="h-full bg-sky-400 transition-all"
                            style={{ width: `${hydrated ? percentComplete : 0}%` }}
                          />
                        </div>
                      </div>
                    )}

                    <Link
                      href={isLive ? '/tracks/beginner' : `/roadmap#${track.id}`}
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                        isLive
                          ? 'bg-sky-400 hover:bg-sky-300 text-[#050608]'
                          : 'bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.09] text-zinc-200'
                      }`}
                    >
                      <span>{isLive ? 'Open Beginner Track' : `Preview ${track.name} Syllabus`}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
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
              No passive videos. Write real JavaScript in an isolated sandbox and verify solutions against automated test cases.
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
