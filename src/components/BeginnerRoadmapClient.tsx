'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Cpu,
  HelpCircle,
  PlayCircle,
  RotateCcw,
  Terminal,
} from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import {
  BEGINNER_LESSONS,
  getLessonsForModule,
  getTrackById,
} from '@/data/curriculum';
import { useLearnerProgress } from '@/lib/progress';

const YEAR1_SKILLS = [
  { modId: 'mod-1-thinking', label: 'Binary & Algorithmic Thinking' },
  { modId: 'mod-2-memory-decisions', label: 'Variables, Booleans & Debugging' },
  { modId: 'mod-3-loops-functions-data', label: 'Loops, Functions, Arrays & Objects' },
  { modId: 'mod-4-how-web-works', label: 'HTTP, Web Stack & UI State' },
  { modId: 'mod-5-engineer-habits-capstone', label: 'Decomposition, Git & Capstone' },
];

export function BeginnerRoadmapClient() {
  const { progress, hydrated, setDepthMode, resetProgress } = useLearnerProgress();
  const [confirmReset, setConfirmReset] = useState(false);

  const track = getTrackById('beginner')!;
  const totalLessons = BEGINNER_LESSONS.length;
  const completedCount = progress.completedLessons.length;
  const percent = Math.round((completedCount / totalLessons) * 100);

  const nextLesson =
    BEGINNER_LESSONS.find((l) => !progress.completedLessons.includes(l.id)) ??
    BEGINNER_LESSONS[0];

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        {/* TOP SUMMARY */}
        <section className="rounded-2xl bg-[#0B0D12] border border-white/[0.1] p-5 sm:p-7 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-full bg-sky-500/15 border border-sky-400/30 text-[10px] font-mono font-semibold text-sky-300">
                  BEGINNER TRACK · LIVE
                </span>
                <span className="text-xs font-mono text-zinc-400">{track.yearsCovered}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                Beginner Software Engineering Path
              </h1>
              <p className="text-sm text-zinc-300 max-w-2xl">{track.tagline}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <div className="inline-flex rounded-xl bg-[#050608] border border-white/[0.1] p-1">
                <button
                  type="button"
                  onClick={() => setDepthMode('simple')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    progress.depthMode === 'simple'
                      ? 'bg-sky-400 text-[#050608] font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Class 6 Mode
                </button>
                <button
                  type="button"
                  onClick={() => setDepthMode('engineer')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    progress.depthMode === 'engineer'
                      ? 'bg-sky-400 text-[#050608] font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Under the Hood
                </button>
              </div>

              <Link
                href={`/tracks/beginner/${nextLesson.slug}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-[#050608] text-xs sm:text-sm font-semibold transition-colors"
              >
                <PlayCircle className="w-4 h-4" />
                <span>
                  {hydrated && completedCount > 0 ? 'Resume Next Lesson' : 'Start Lesson 1'}
                </span>
              </Link>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-zinc-300">
                {hydrated
                  ? `${completedCount} of ${totalLessons} lessons completed · ${progress.solvedChallenges.length} code challenges solved · ${progress.xp} XP`
                  : `0 of ${totalLessons} lessons completed`}
              </span>
              <span className="text-sky-400">{hydrated ? `${percent}%` : '0%'}</span>
            </div>
            <div className="h-2 rounded-full bg-white/[0.07] overflow-hidden">
              <div
                className="h-full bg-sky-400 transition-all duration-300"
                style={{ width: `${hydrated ? percent : 0}%` }}
              />
            </div>
          </div>

          {/* CS YEAR 1 SKILLS TRACKER */}
          <div className="pt-2 border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {YEAR1_SKILLS.map((skill) => {
                const modLessons = getLessonsForModule(skill.modId);
                const unlocked =
                  hydrated &&
                  modLessons.length > 0 &&
                  modLessons.every((l) => progress.completedLessons.includes(l.id));
                return (
                  <span
                    key={skill.modId}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-medium ${
                      unlocked
                        ? 'bg-emerald-500/15 border-emerald-400/35 text-emerald-200'
                        : 'bg-[#050608] border-white/[0.08] text-zinc-400'
                    }`}
                  >
                    <Award
                      className={`w-3 h-3 ${unlocked ? 'text-emerald-400' : 'text-zinc-600'}`}
                    />
                    <span>{skill.label}</span>
                  </span>
                );
              })}
            </div>

            {hydrated && (completedCount > 0 || progress.xp > 0) && (
              <div className="shrink-0">
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-300"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset Progress</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-zinc-400">Clear local XP?</span>
                    <button
                      type="button"
                      onClick={() => {
                        resetProgress();
                        setConfirmReset(false);
                      }}
                      className="text-rose-400 hover:text-rose-300 font-semibold"
                    >
                      Yes, reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="text-zinc-400 hover:text-white"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* 5 MODULES */}
        <section className="space-y-5">
          {track.modules.map((mod) => {
            const lessons = getLessonsForModule(mod.id);
            const modDoneCount = hydrated
              ? lessons.filter((l) => progress.completedLessons.includes(l.id)).length
              : 0;

            return (
              <div
                key={mod.id}
                className="rounded-2xl bg-[#0B0D12] border border-white/[0.09] overflow-hidden"
              >
                <div className="p-5 sm:p-6 border-b border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2 py-0.5 rounded bg-white/[0.06] text-[10px] font-mono text-zinc-300">
                        MODULE {mod.order}
                      </span>
                      <span className="text-[11px] font-mono text-sky-400">
                        {mod.csEquivalent}
                      </span>
                    </div>
                    <h2 className="text-lg sm:text-xl font-bold text-white">{mod.title}</h2>
                    <p className="text-xs sm:text-sm text-zinc-400">{mod.subtitle}</p>
                  </div>

                  <div className="text-left sm:text-right shrink-0 space-y-1">
                    <div className="text-xs font-mono text-zinc-200">
                      {modDoneCount}/{lessons.length} done
                    </div>
                    <div className="text-[11px] text-zinc-500">~{mod.estimatedHours} hrs</div>
                  </div>
                </div>

                <div className="divide-y divide-white/[0.06]">
                  {lessons.map((lesson) => {
                    const isDone = hydrated && progress.completedLessons.includes(lesson.id);
                    const isSolved = hydrated && progress.solvedChallenges.includes(lesson.id);
                    const isCapstone = lesson.slug === 'beginner-capstone-grade-engine';

                    return (
                      <Link
                        key={lesson.id}
                        href={`/tracks/beginner/${lesson.slug}`}
                        className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-white/[0.03] transition-colors group"
                      >
                        <div className="flex items-start gap-3.5">
                          <div
                            className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 mt-0.5 text-xs font-mono ${
                              isDone
                                ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300'
                                : 'bg-[#050608] border-white/[0.15] text-zinc-400 group-hover:border-sky-400/50 group-hover:text-sky-300'
                            }`}
                          >
                            {isDone ? <CheckCircle2 className="w-4 h-4" /> : lesson.order}
                          </div>

                          <div className="space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-sm sm:text-base font-semibold text-white group-hover:text-sky-300 transition-colors">
                                {lesson.title}
                              </span>
                              {isCapstone && (
                                <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/35 text-[10px] font-mono text-amber-300">
                                  CAPSTONE
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-zinc-400">{lesson.tagline}</p>

                            <div className="flex flex-wrap items-center gap-2 pt-1">
                              {lesson.lab && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-violet-500/15 text-[10px] font-mono text-violet-300">
                                  <Cpu className="w-3 h-3" />
                                  <span>Interactive Lab</span>
                                </span>
                              )}
                              {lesson.challenge && (
                                <span
                                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono ${
                                    isSolved
                                      ? 'bg-emerald-500/15 text-emerald-300'
                                      : 'bg-sky-500/15 text-sky-300'
                                  }`}
                                >
                                  <Terminal className="w-3 h-3" />
                                  <span>{isSolved ? 'Code Solved' : 'Live Code'}</span>
                                </span>
                              )}
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/[0.05] text-[10px] font-mono text-zinc-300">
                                <HelpCircle className="w-3 h-3" />
                                <span>Quiz</span>
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-4 pl-10 sm:pl-0 shrink-0">
                          <div className="flex items-center gap-3 text-xs font-mono text-zinc-400">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
                              {lesson.durationMinutes}m
                            </span>
                            <span className="text-sky-300">+{lesson.xp} XP</span>
                          </div>
                          <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-sky-400 transition-colors" />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </section>
      </div>
    </AppShell>
  );
}
