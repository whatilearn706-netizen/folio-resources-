'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { BinaryLab } from '@/components/BinaryLab';
import { HttpFlowLab } from '@/components/HttpFlowLab';
import { LiveCodeRunner } from '@/components/LiveCodeRunner';
import { MemoryBoxLab } from '@/components/MemoryBoxLab';
import { QuizCard } from '@/components/QuizCard';
import {
  BEGINNER_LESSONS,
  getAdjacentBeginnerLessons,
  getBeginnerLessonBySlug,
  getLessonsForModule,
  getTrackById,
} from '@/data/curriculum';
import { useLearnerProgress } from '@/lib/progress';

export function LessonPlayerClient({ lessonSlug }: { lessonSlug: string }) {
  const lesson = getBeginnerLessonBySlug(lessonSlug);
  const track = getTrackById('beginner')!;
  const { prev, next, index, total } = getAdjacentBeginnerLessons(lessonSlug);
  const {
    progress,
    hydrated,
    setDepthMode,
    setLastLesson,
    markLessonComplete,
    markChallengeSolved,
    markQuizPassed,
  } = useLearnerProgress();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (lesson) {
      setLastLesson(lesson.slug);
    }
  }, [lesson, setLastLesson]);

  if (!lesson) {
    return (
      <AppShell>
        <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
          <h1 className="text-2xl font-bold text-white">Lesson not found</h1>
          <Link
            href="/tracks/beginner"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-400 text-[#050608] text-sm font-semibold"
          >
            Back to Beginner Track
          </Link>
        </div>
      </AppShell>
    );
  }

  const currentModule = track.modules.find((m) => m.id === lesson.moduleId);
  const isCompleted = hydrated && progress.completedLessons.includes(lesson.id);
  const isChallengeSolved = hydrated && progress.solvedChallenges.includes(lesson.id);
  const isQuizPassed = hydrated && progress.passedQuizzes.includes(lesson.id);

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {/* MOBILE LESSON SWITCHER */}
        <div className="lg:hidden mb-4">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="w-full px-4 py-3 rounded-xl bg-[#0B0D12] border border-white/[0.1] flex items-center justify-between text-xs font-medium text-zinc-200"
          >
            <span>
              Lesson {index + 1} of {total}: {lesson.title}
            </span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${mobileMenuOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {mobileMenuOpen && (
            <div className="mt-2 p-3 rounded-xl bg-[#0B0D12] border border-white/[0.1] max-h-72 overflow-y-auto space-y-2">
              {BEGINNER_LESSONS.map((item) => {
                const done = hydrated && progress.completedLessons.includes(item.id);
                const active = item.slug === lesson.slug;
                return (
                  <Link
                    key={item.id}
                    href={`/tracks/beginner/${item.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs ${
                      active
                        ? 'bg-sky-500/15 text-sky-200 border border-sky-400/40'
                        : 'text-zinc-300 hover:bg-white/[0.04]'
                    }`}
                  >
                    <span className="truncate">
                      {item.order}. {item.title}
                    </span>
                    {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* DESKTOP SIDEBAR */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-20 rounded-2xl bg-[#0B0D12] border border-white/[0.09] p-4 space-y-4 max-h-[calc(100vh-6.5rem)] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
              <Link
                href="/tracks/beginner"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Beginner Track</span>
              </Link>
              <span className="text-[11px] font-mono text-sky-400">
                {hydrated ? progress.completedLessons.length : 0}/{total} done
              </span>
            </div>

            <div className="space-y-4">
              {track.modules.map((mod) => {
                const modLessons = getLessonsForModule(mod.id);
                return (
                  <div key={mod.id} className="space-y-1.5">
                    <div className="text-[11px] font-mono text-zinc-500 px-2">
                      M{mod.order} · {mod.title}
                    </div>
                    <div className="space-y-1">
                      {modLessons.map((item) => {
                        const active = item.slug === lesson.slug;
                        const done = hydrated && progress.completedLessons.includes(item.id);
                        return (
                          <Link
                            key={item.id}
                            href={`/tracks/beginner/${item.slug}`}
                            className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-xs transition-colors ${
                              active
                                ? 'bg-sky-500/15 border border-sky-400/40 text-white font-medium'
                                : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04] border border-transparent'
                            }`}
                          >
                            <span className="truncate">
                              {item.order}. {item.title}
                            </span>
                            {done && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </aside>

          {/* MAIN LESSON CONTENT */}
          <article className="lg:col-span-8 max-w-3xl space-y-6">
            {/* TOP CONTROLS */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 flex-wrap">
                  <Link href="/tracks/beginner" className="hover:text-white">
                    Module {currentModule?.order}
                  </Link>
                  <span>/</span>
                  <span className="text-sky-400">{lesson.csDegreeTag}</span>
                </div>
              </div>

              <div className="inline-flex rounded-xl bg-[#0B0D12] border border-white/[0.1] p-1 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setDepthMode('simple')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    progress.depthMode === 'simple'
                      ? 'bg-sky-400 text-[#050608] font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Class 6 Simple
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
                  Under the Hood (CS)
                </button>
              </div>
            </div>

            {/* HEADER */}
            <header className="space-y-3">
              <div className="flex items-center gap-2.5 flex-wrap text-xs font-mono">
                <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] text-zinc-300">
                  Lesson {lesson.order} of {total}
                </span>
                <span className="inline-flex items-center gap-1 text-zinc-400">
                  <Clock className="w-3.5 h-3.5" />
                  {lesson.durationMinutes} min
                </span>
                <span className="text-sky-300">+{lesson.xp} XP</span>
                {isCompleted && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Completed</span>
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
                {lesson.title}
              </h1>
              <p className="text-sm sm:text-base text-zinc-300">{lesson.tagline}</p>
            </header>

            {/* HOOK */}
            <div className="p-4 sm:p-5 rounded-2xl bg-sky-500/10 border border-sky-400/25 text-sm text-sky-100 leading-relaxed">
              {lesson.hook}
            </div>

            {/* SECTIONS */}
            <div className="space-y-5">
              {lesson.sections.map((section, sIdx) => (
                <section
                  key={sIdx}
                  className="rounded-2xl bg-[#0B0D12] border border-white/[0.09] p-5 sm:p-6 space-y-4"
                >
                  <h2 className="text-lg font-semibold text-white">{section.heading}</h2>

                  <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
                    {progress.depthMode === 'simple' ? section.simpleBody : section.engineerBody}
                  </p>

                  {section.analogy && (
                    <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                      <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-white">Real-Life Picture: </strong>
                        {section.analogy}
                      </div>
                    </div>
                  )}

                  {section.codeExample && (
                    <div className="rounded-xl bg-[#050608] border border-white/[0.08] overflow-hidden">
                      <div className="px-3.5 py-2 border-b border-white/[0.07] flex items-center justify-between text-[11px] font-mono text-zinc-400">
                        <span>{section.codeExample.title}</span>
                        <span>{section.codeExample.language}</span>
                      </div>
                      <pre className="p-3.5 font-mono text-xs sm:text-sm text-sky-200 overflow-x-auto">
                        {section.codeExample.code}
                      </pre>
                      {section.codeExample.output && (
                        <div className="px-3.5 py-2.5 border-t border-white/[0.07] bg-white/[0.02]">
                          <div className="text-[10px] font-mono text-zinc-500 mb-1">OUTPUT</div>
                          <pre className="font-mono text-xs text-emerald-300 whitespace-pre-wrap">
                            {section.codeExample.output}
                          </pre>
                        </div>
                      )}
                    </div>
                  )}

                  {section.commonMistake && (
                    <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-400/25 flex items-start gap-2.5 text-xs sm:text-sm text-rose-200">
                      <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-rose-100">Watch Out: </strong>
                        {section.commonMistake}
                      </div>
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* INTERACTIVE VISUAL LAB */}
            {lesson.lab === 'binary' && <BinaryLab depthMode={progress.depthMode} />}
            {lesson.lab === 'memory-box' && <MemoryBoxLab depthMode={progress.depthMode} />}
            {lesson.lab === 'http-flow' && <HttpFlowLab depthMode={progress.depthMode} />}

            {/* LIVE CODE CHALLENGE */}
            {lesson.challenge && (
              <LiveCodeRunner
                title={lesson.challenge.title}
                prompt={lesson.challenge.prompt}
                starterCode={lesson.challenge.starterCode}
                solutionCode={lesson.challenge.solutionCode}
                hint={lesson.challenge.hint}
                tests={lesson.challenge.tests}
                isSolved={isChallengeSolved}
                onAllTestsPassed={() => markChallengeSolved(lesson.id, 25)}
              />
            )}

            {/* QUIZ */}
            <QuizCard
              quiz={lesson.quiz}
              isPassed={isQuizPassed}
              onPassed={() => markQuizPassed(lesson.id, 15)}
            />

            {/* TAKEAWAY & COMPLETE */}
            <section className="rounded-2xl bg-[#0B0D12] border border-white/[0.1] p-5 sm:p-6 space-y-4">
              <div className="flex items-start gap-2.5">
                <BookOpen className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-mono text-sky-400 mb-1">KEY TAKEAWAY</div>
                  <p className="text-sm text-zinc-200 leading-relaxed">{lesson.takeaway}</p>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => markLessonComplete(lesson.id, lesson.xp)}
                  className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isCompleted
                      ? 'bg-emerald-500/20 border border-emerald-400/40 text-emerald-200'
                      : 'bg-sky-400 hover:bg-sky-300 text-[#050608]'
                  }`}
                >
                  {isCompleted ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Lesson Completed (+{lesson.xp} XP Earned)</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Mark Lesson Complete (+{lesson.xp} XP)</span>
                    </>
                  )}
                </button>

                <span className="text-[11px] text-zinc-500 font-mono">
                  Saved locally in your browser
                </span>
              </div>
            </section>

            {/* PREV / NEXT NAVIGATION */}
            <nav className="flex items-center justify-between gap-3 pt-2">
              {prev ? (
                <Link
                  href={`/tracks/beginner/${prev.slug}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B0D12] hover:bg-white/[0.06] border border-white/[0.1] text-xs sm:text-sm text-zinc-200 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span className="truncate max-w-[160px] sm:max-w-xs">{prev.title}</span>
                </Link>
              ) : (
                <Link
                  href="/tracks/beginner"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B0D12] hover:bg-white/[0.06] border border-white/[0.1] text-xs sm:text-sm text-zinc-300 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>All Modules</span>
                </Link>
              )}

              {next ? (
                <Link
                  href={`/tracks/beginner/${next.slug}`}
                  onClick={() => markLessonComplete(lesson.id, lesson.xp)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FAFAFA] hover:bg-[#E4E4E7] text-[#09090B] text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span className="truncate max-w-[160px] sm:max-w-xs">Next: {next.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ) : (
                <Link
                  href="/roadmap"
                  onClick={() => markLessonComplete(lesson.id, lesson.xp)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#050608] text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Explore Intermediate &amp; Pro</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </nav>
          </article>
        </div>
      </div>
    </AppShell>
  );
}
