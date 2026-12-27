'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Eye,
  Lightbulb,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import {
  BeginnerProblem,
  type CourseLanguageId,
  Difficulty,
  getAllExternalDrillsForLanguage,
  getAllProblemsForLanguage,
  getCourseModules,
  getCourseTrackMeta,
} from '@/data/beginnerCurriculum';
import {
  ExecutionResult,
  runBeginnerTests,
  runJavaScriptSnippet,
  TestSuiteResult,
} from '@/lib/beginnerRunner';

interface BeginnerPracticeHubProps {
  language: CourseLanguageId;
  selectedProblemId: string | null;
  onSelectProblem: (id: string) => void;
  solvedProblems: string[];
  solvedExternal: string[];
  completedCheckpoints?: string[];
  onProblemSolved: (problemId: string, topicId: string, struggled: boolean) => void;
  onToggleExternalSolved: (externalId: string) => void;
  onCompleteCheckpoint?: (checkpointId: string) => void;
  onToggleCheckpoint?: (checkpointId: string) => void;
  onSelectLanguage?: (lang: CourseLanguageId) => void;
}

type PracticeSource = 'runnable' | 'external';
type DifficultyFilter = 'All' | Difficulty;
type PlatformFilter = 'All' | 'LeetCode' | 'Codeforces' | 'CodeChef';

export function BeginnerPracticeHub({
  language,
  selectedProblemId,
  onSelectProblem,
  solvedProblems,
  solvedExternal,
  completedCheckpoints = [],
  onProblemSolved,
  onToggleExternalSolved,
  onCompleteCheckpoint,
  onToggleCheckpoint,
  onSelectLanguage,
}: BeginnerPracticeHubProps) {
  const meta = getCourseTrackMeta(language);
  const isAlgorithmTrack = language === 'java' || language === 'python';

  const allProblems = useMemo(
    () => (isAlgorithmTrack ? getAllProblemsForLanguage(language) : []),
    [language, isAlgorithmTrack]
  );
  const allExternal = useMemo(
    () => (isAlgorithmTrack ? getAllExternalDrillsForLanguage(language) : []),
    [language, isAlgorithmTrack]
  );

  const [source, setSource] = useState<PracticeSource>('runnable');
  const [difficultyFilter, setDifficultyFilter] =
    useState<DifficultyFilter>('All');
  const [platformFilter, setPlatformFilter] = useState<PlatformFilter>('All');

  const filteredProblems = useMemo(() => {
    if (difficultyFilter === 'All') return allProblems;
    return allProblems.filter((p) => p.difficulty === difficultyFilter);
  }, [allProblems, difficultyFilter]);

  const filteredExternal = useMemo(() => {
    return allExternal.filter((d) => {
      const diffOk =
        difficultyFilter === 'All' || d.difficulty === difficultyFilter;
      const platOk = platformFilter === 'All' || d.platform === platformFilter;
      return diffOk && platOk;
    });
  }, [allExternal, difficultyFilter, platformFilter]);

  const activeProblem: BeginnerProblem | undefined = useMemo(() => {
    return (
      filteredProblems.find((p) => p.id === selectedProblemId) ||
      allProblems.find((p) => p.id === selectedProblemId) ||
      filteredProblems[0] ||
      allProblems[0]
    );
  }, [filteredProblems, allProblems, selectedProblemId]);

  const [code, setCode] = useState<string>(activeProblem?.starterCode || '');
  const [running, setRunning] = useState(false);
  const [suiteResult, setSuiteResult] = useState<TestSuiteResult | null>(null);
  const [hintLevel, setHintLevel] = useState<number>(0);
  const [showSolution, setShowSolution] = useState(false);
  const [attempts, setAttempts] = useState<number>(0);

  useEffect(() => {
    if (!activeProblem) return;
    setCode(activeProblem.starterCode);
    setSuiteResult(null);
    setHintLevel(0);
    setShowSolution(false);
    setAttempts(0);
  }, [activeProblem?.id, activeProblem]);

  if (!isAlgorithmTrack) {
    return (
      <ExtendedTrackPracticeView
        language={language}
        completedCheckpoints={completedCheckpoints}
        onCompleteCheckpoint={onCompleteCheckpoint}
        onToggleCheckpoint={onToggleCheckpoint}
        onSelectLanguage={onSelectLanguage}
      />
    );
  }

  const handleRunTests = async () => {
    if (!activeProblem) return;
    setRunning(true);
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    const res = await runBeginnerTests(language, code, activeProblem.tests);
    setSuiteResult(res);
    setRunning(false);

    if (
      !res.error &&
      res.totalCount > 0 &&
      res.passedCount === res.totalCount
    ) {
      const struggled = nextAttempts >= 3 || hintLevel >= 2;
      onProblemSolved(activeProblem.id, activeProblem.topicId, struggled);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = `${code.slice(0, start)}  ${code.slice(end)}`;
      setCode(next);
      window.requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 2;
      });
    } else if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      handleRunTests();
    }
  };

  return (
    <div className="space-y-7">
      {/* Header & Difficulty Filter */}
      <ScrollReveal distancePx={14}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
              {meta.name} Track · Practice Ladder
            </p>
            <h2 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-[rgb(var(--cb-ink-rgb))]">
              Problems (Easy → Hard)
            </h2>
          </div>

          <div className="flex items-center gap-5">
            {(['All', 'Easy', 'Medium', 'Hard'] as DifficultyFilter[]).map(
              (diff) => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setDifficultyFilter(diff)}
                  className={`pb-1 text-xs sm:text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                    difficultyFilter === diff
                      ? 'border-[rgba(var(--cb-ink-rgb),0.45)] text-[rgb(var(--cb-ink-rgb))]'
                      : 'border-transparent text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))]'
                  }`}
                >
                  {diff}
                </button>
              )
            )}
          </div>
        </div>
      </ScrollReveal>

      {/* Clean Source Underline Tabs */}
      <div
        role="tablist"
        aria-label="Practice problem source"
        className="flex items-center gap-7 border-b border-[rgb(var(--cb-elevated-rgb))]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={source === 'runnable'}
          onClick={() => setSource('runnable')}
          className={`pb-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
            source === 'runnable'
              ? 'border-[rgba(var(--cb-ink-rgb),0.45)] text-[rgb(var(--cb-ink-rgb))]'
              : 'border-transparent text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))]'
          }`}
        >
          CodeNapkin Runnable ({allProblems.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={source === 'external'}
          onClick={() => setSource('external')}
          className={`pb-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
            source === 'external'
              ? 'border-[rgba(var(--cb-ink-rgb),0.45)] text-[rgb(var(--cb-ink-rgb))]'
              : 'border-transparent text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))]'
          }`}
        >
          LeetCode · Codeforces · CodeChef ({allExternal.length})
        </button>
      </div>

      {source === 'runnable' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Problem List */}
          <ScrollReveal
            delayMs={35}
            distancePx={14}
            className="lg:col-span-4 space-y-3"
          >
            <div className="flex items-center justify-between text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
              <span>{meta.name} Problem Set</span>
              <span className="tabular-nums text-[rgb(var(--cb-ink-rgb))] font-semibold">
                {
                  allProblems.filter((p) => solvedProblems.includes(p.id))
                    .length
                }
                /{allProblems.length} solved
              </span>
            </div>

            {filteredProblems.length === 0 ? (
              <p className="text-xs text-[rgb(var(--cb-ink-muted-rgb))] py-4">
                No {difficultyFilter.toLowerCase()} problems in this filter.
              </p>
            ) : (
              <div className="space-y-1.5">
                {filteredProblems.map((prob) => {
                  const selected = activeProblem?.id === prob.id;
                  const solved = solvedProblems.includes(prob.id);
                  return (
                    <button
                      key={prob.id}
                      type="button"
                      onClick={() => onSelectProblem(prob.id)}
                      className={`w-full text-left px-3.5 py-3 rounded-xl border transition-colors cursor-pointer flex items-start justify-between gap-2.5 ${
                        selected
                          ? 'bg-[rgba(var(--cb-accent-rgb),0.2)] border-[rgba(var(--cb-accent-rgb),0.55)]'
                          : 'bg-[rgb(var(--cb-card-rgb))] border-[rgb(var(--cb-elevated-rgb))] hover:bg-[rgb(var(--cb-elevated-rgb))]'
                      }`}
                    >
                      <div className="min-w-0 space-y-1">
                        <p
                          className={`text-sm font-semibold leading-snug ${
                            selected ? 'text-[rgb(var(--cb-ink-rgb))]' : 'text-[rgb(var(--cb-ink-rgb))]'
                          }`}
                        >
                          {prob.title}
                        </p>
                        <p className="text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums">
                          <span
                            className={
                              prob.difficulty === 'Easy'
                                ? 'text-[rgb(var(--cb-ink-rgb))]'
                                : prob.difficulty === 'Medium'
                                ? 'text-amber-400'
                                : 'text-rose-400'
                            }
                          >
                            {prob.difficulty}
                          </span>{' '}
                          · {prob.tests.length} tests
                        </p>
                      </div>
                      {solved && (
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[rgb(var(--cb-ink-rgb))]" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </ScrollReveal>

          {/* Right Active Problem Workspace */}
          {activeProblem && (
            <ScrollReveal
              delayMs={60}
              distancePx={16}
              className="lg:col-span-8 space-y-6 min-w-0"
            >
              {/* Problem Statement Card */}
              <section className="rounded-2xl bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[rgb(var(--cb-ink-muted-rgb))]">
                    {activeProblem.difficulty} · {meta.name} Auto-Graded
                  </span>

                  {solvedProblems.includes(activeProblem.id) && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[rgb(var(--cb-ink-rgb))]">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Passed</span>
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[rgb(var(--cb-ink-rgb))]">
                    {activeProblem.title}
                  </h2>
                  <p className="text-sm sm:text-[15px] text-[rgb(var(--cb-ink2-rgb))] leading-relaxed">
                    {activeProblem.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                  {activeProblem.examples.map((ex, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-[rgb(var(--cb-surface-rgb))] border border-[rgb(var(--cb-elevated-rgb))] p-4 space-y-1.5 font-mono text-xs"
                    >
                      <p className="text-[rgb(var(--cb-ink-muted-rgb))]">
                        Input:{' '}
                        <span className="text-[rgb(var(--cb-ink-rgb))] font-semibold">
                          {ex.input}
                        </span>
                      </p>
                      <p className="text-[rgb(var(--cb-ink-muted-rgb))]">
                        Output:{' '}
                        <span className="text-[rgb(var(--cb-ink-rgb))] font-semibold">
                          {ex.output}
                        </span>
                      </p>
                      <p className="font-sans text-xs text-[rgb(var(--cb-ink-muted-rgb))] pt-1">
                        {ex.why}
                      </p>
                    </div>
                  ))}
                </div>

                {/* 3-Step Progressive Hints */}
                <div className="pt-4 border-t border-[rgb(var(--cb-elevated-rgb))] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[rgb(var(--cb-ink-muted-rgb))] inline-flex items-center gap-1.5">
                      <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                      <span>Progressive Hints</span>
                    </p>

                    <div className="flex flex-wrap items-center gap-2">
                      {hintLevel < 3 && (
                        <button
                          type="button"
                          onClick={() => setHintLevel((h) => Math.min(3, h + 1))}
                          className="px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/25 text-xs font-semibold text-amber-200 transition-colors cursor-pointer"
                        >
                          {hintLevel === 0
                            ? 'Hint 1: Nudge'
                            : hintLevel === 1
                            ? 'Hint 2: Dry-Run'
                            : 'Hint 3: Pseudocode'}
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => setShowSolution((s) => !s)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[rgb(var(--cb-elevated-rgb))] hover:bg-[rgb(var(--cb-elevated-rgb))] border border-[rgb(var(--cb-elevated-rgb))] text-xs font-semibold text-[rgb(var(--cb-ink-rgb))] transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-[rgb(var(--cb-ink-muted-rgb))]" />
                        <span>
                          {showSolution ? 'Hide Solution' : 'Reveal Solution'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {hintLevel >= 1 && (
                    <p className="rounded-xl bg-amber-500/10 border border-amber-500/25 px-3.5 py-2.5 text-xs sm:text-sm text-amber-200 leading-relaxed">
                      <strong className="font-semibold mr-1.5 text-amber-100">
                        Hint 1 (Nudge):
                      </strong>
                      {activeProblem.hints.nudge}
                    </p>
                  )}
                  {hintLevel >= 2 && (
                    <p className="rounded-xl bg-[rgba(var(--cb-accent-rgb),0.2)] border border-[rgba(var(--cb-accent-rgb),0.45)] px-3.5 py-2.5 text-xs sm:text-sm text-[rgb(var(--cb-ink-rgb))] leading-relaxed">
                      <strong className="font-semibold mr-1.5 text-[rgb(var(--cb-ink-rgb))]">
                        Hint 2 (Dry-Run):
                      </strong>
                      {activeProblem.hints.dryRun}
                    </p>
                  )}
                  {hintLevel >= 3 && (
                    <div className="rounded-xl bg-[rgb(var(--cb-canvas-rgb))] border border-[rgb(var(--cb-elevated-rgb))] p-3.5 space-y-1.5">
                      <p className="text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
                        Hint 3 (Pseudocode):
                      </p>
                      <pre className="font-mono text-xs text-[rgb(var(--cb-ink-rgb))] whitespace-pre-wrap">
                        {activeProblem.hints.pseudocode}
                      </pre>
                    </div>
                  )}

                  {showSolution && (
                    <div className="rounded-xl bg-[rgb(var(--cb-canvas-rgb))] border border-[rgb(var(--cb-elevated-rgb))] overflow-hidden">
                      <div className="px-3.5 py-2.5 bg-[#101512] border-b border-[rgb(var(--cb-elevated-rgb))] flex items-center justify-between">
                        <span className="text-xs font-medium text-[rgb(var(--cb-ink-rgb))]">
                          Reference Solution ({meta.name})
                        </span>
                        <button
                          type="button"
                          onClick={() => setCode(activeProblem.solutionCode)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[rgb(var(--cb-ink2-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] cursor-pointer"
                        >
                          <Code2 className="w-3.5 h-3.5" />
                          <span>Load into Editor</span>
                        </button>
                      </div>
                      <pre className="p-4 font-mono text-xs text-[rgb(var(--cb-ink-rgb))] overflow-x-auto leading-relaxed">
                        {activeProblem.solutionCode}
                      </pre>
                    </div>
                  )}
                </div>
              </section>

              {/* Editor + Test Runner */}
              <section className="rounded-2xl bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] overflow-hidden">
                <div className="px-4 py-3 bg-[#121815] border-b border-[rgb(var(--cb-elevated-rgb))] flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[rgb(var(--cb-ink-rgb))]">
                    Your {meta.name} Solution
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setCode(activeProblem.starterCode);
                        setSuiteResult(null);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] hover:bg-[rgb(var(--cb-elevated-rgb))] border border-transparent hover:border-[rgb(var(--cb-elevated-rgb))] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleRunTests}
                      disabled={running}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[rgb(var(--cb-ink-rgb))] hover:bg-[rgb(var(--cb-ink2-rgb))] disabled:opacity-60 text-[rgb(var(--cb-canvas-rgb))] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{running ? 'Testing...' : 'Run Tests'}</span>
                    </button>
                  </div>
                </div>

                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  onKeyDown={handleKeyDown}
                  spellCheck={false}
                  rows={Math.max(8, code.split('\n').length + 2)}
                  aria-label="Practice solution code editor"
                  className="w-full bg-[rgb(var(--cb-canvas-rgb))] p-4 font-mono text-xs sm:text-sm text-[rgb(var(--cb-ink-rgb))] leading-6 focus:outline-none resize-y block"
                />
              </section>

              {suiteResult && (
                <section className="space-y-3.5">
                  <div
                    className={`rounded-2xl p-4 border space-y-2.5 ${
                      suiteResult.passedCount === suiteResult.totalCount &&
                      !suiteResult.error
                        ? 'bg-[rgba(var(--cb-accent-rgb),0.2)] border-[rgba(var(--cb-accent-rgb),0.45)]'
                        : 'bg-[rgb(var(--cb-card-rgb))] border-[rgb(var(--cb-elevated-rgb))]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        {suiteResult.passedCount === suiteResult.totalCount &&
                        !suiteResult.error ? (
                          <CheckCircle2 className="w-5 h-5 text-[rgb(var(--cb-ink-rgb))]" />
                        ) : (
                          <XCircle className="w-5 h-5 text-rose-400" />
                        )}
                        <h3 className="text-sm font-bold text-[rgb(var(--cb-ink-rgb))] tabular-nums">
                          {suiteResult.passedCount} / {suiteResult.totalCount}{' '}
                          Tests Passed
                        </h3>
                      </div>
                      <span className="text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums">
                        {suiteResult.durationMs} ms
                      </span>
                    </div>

                    {suiteResult.totalCount > 0 && (
                      <div className="h-1.5 rounded-full bg-[rgb(var(--cb-elevated-rgb))] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[rgb(var(--cb-ink-rgb))] transition-all duration-300"
                          style={{
                            width: `${Math.round(
                              (suiteResult.passedCount / suiteResult.totalCount) *
                                100
                            )}%`,
                          }}
                        />
                      </div>
                    )}
                  </div>

                  {suiteResult.error && (
                    <div className="rounded-2xl bg-rose-500/10 border border-rose-500/25 p-4 space-y-1.5">
                      <div className="flex items-center gap-2 text-rose-300 text-xs font-semibold uppercase tracking-[0.12em]">
                        <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
                        <span>Plain-English Error Translator</span>
                      </div>
                      <p className="text-sm font-semibold text-rose-100">
                        {suiteResult.error.headline}
                      </p>
                      <p className="text-xs sm:text-sm text-rose-200">
                        {suiteResult.error.plainEnglish}
                      </p>
                      <p className="text-xs text-rose-100 font-semibold">
                        Fix: {suiteResult.error.howToFix}
                      </p>
                    </div>
                  )}

                  {suiteResult.outcomes.length > 0 && (
                    <div className="space-y-2">
                      {suiteResult.outcomes.map((o) => (
                        <div
                          key={o.id}
                          className={`py-3 px-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs ${
                            o.passed
                              ? 'bg-[rgba(var(--cb-accent-rgb),0.15)] border-[rgba(var(--cb-accent-rgb),0.45)]'
                              : 'bg-[rgb(var(--cb-card-rgb))] border-[rgb(var(--cb-elevated-rgb))]'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            {o.passed ? (
                              <CheckCircle2 className="w-4 h-4 shrink-0 text-[rgb(var(--cb-ink-rgb))]" />
                            ) : (
                              <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                            )}
                            <span className="text-[rgb(var(--cb-ink-rgb))] font-semibold">
                              {o.label}
                            </span>
                          </div>
                          <div className="text-[rgb(var(--cb-ink-muted-rgb))] font-mono flex flex-wrap items-center gap-4">
                            <span>
                              Expected:{' '}
                              <strong className="text-[rgb(var(--cb-ink-rgb))]">
                                {o.expected}
                              </strong>
                            </span>
                            <span>
                              Got:{' '}
                              <strong
                                className={
                                  o.passed ? 'text-[rgb(var(--cb-ink-rgb))]' : 'text-rose-400'
                                }
                              >
                                {o.actual}
                              </strong>
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              )}
            </ScrollReveal>
          )}
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-5 border-b border-[rgb(var(--cb-elevated-rgb))] pb-3">
            {(
              ['All', 'LeetCode', 'Codeforces', 'CodeChef'] as PlatformFilter[]
            ).map((plat) => (
              <button
                key={plat}
                type="button"
                onClick={() => setPlatformFilter(plat)}
                className={`text-xs font-semibold transition-colors cursor-pointer ${
                  platformFilter === plat
                    ? 'text-[rgb(var(--cb-ink-rgb))]'
                    : 'text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))]'
                }`}
              >
                {plat}
              </button>
            ))}
          </div>

          <div className="space-y-2.5">
            {filteredExternal.map((drill, idx) => {
              const done = solvedExternal.includes(drill.id);
              return (
                <ScrollReveal key={drill.id} delayMs={idx * 40} distancePx={12}>
                  <div className="px-5 py-4 rounded-2xl bg-[rgb(var(--cb-card-rgb))] hover:border-[rgb(var(--cb-elevated-rgb))] border border-[rgb(var(--cb-elevated-rgb))] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1 max-w-2xl">
                      <div className="flex items-center gap-2 text-xs font-medium">
                        <span className="text-[rgb(var(--cb-ink-rgb))] font-semibold">
                          {drill.platform}
                        </span>
                        <span className="text-[rgb(var(--cb-elevated-rgb))]">·</span>
                        <span className="text-[rgb(var(--cb-ink-muted-rgb))]">{drill.difficulty}</span>
                      </div>
                      <h3 className="text-base font-bold text-[rgb(var(--cb-ink-rgb))]">
                        {drill.title}
                      </h3>
                      <p className="text-sm text-[rgb(var(--cb-ink-muted-rgb))] leading-relaxed">
                        {drill.whyPick}
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleExternalSolved(drill.id)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          done
                            ? 'bg-[rgba(var(--cb-accent-rgb),0.2)] border-[rgba(var(--cb-accent-rgb),0.55)] text-[rgb(var(--cb-ink-rgb))]'
                            : 'bg-[rgb(var(--cb-elevated-rgb))] border-[rgb(var(--cb-elevated-rgb))] text-[rgb(var(--cb-ink-rgb))] hover:bg-[rgb(var(--cb-elevated-rgb))]'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-3.5 h-3.5 ${
                            done ? 'text-[rgb(var(--cb-ink-rgb))]' : 'text-[rgb(var(--cb-ink-muted-rgb))]'
                          }`}
                        />
                        <span>{done ? 'Solved' : 'Mark Solved'}</span>
                      </button>

                      <a
                        href={drill.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[rgb(var(--cb-ink-rgb))] hover:bg-[rgb(var(--cb-ink2-rgb))] text-[rgb(var(--cb-canvas-rgb))] text-xs font-semibold transition-colors"
                      >
                        <span>Solve</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function ExtendedTrackPracticeView({
  language,
  completedCheckpoints,
  onCompleteCheckpoint,
  onToggleCheckpoint,
  onSelectLanguage,
}: {
  language: CourseLanguageId;
  completedCheckpoints: string[];
  onCompleteCheckpoint?: (checkpointId: string) => void;
  onToggleCheckpoint?: (checkpointId: string) => void;
  onSelectLanguage?: (lang: CourseLanguageId) => void;
}) {
  const meta = getCourseTrackMeta(language);
  const modules = useMemo(() => getCourseModules(language), [language]);
  const [selectedModId, setSelectedModId] = useState(modules[0]?.id || '');

  const activeMod = modules.find((m) => m.id === selectedModId) || modules[0];
  const cp = activeMod?.videoCheckpoints[0];
  const cpDone = cp ? completedCheckpoints.includes(cp.id) : false;

  const [code, setCode] = useState(cp?.microTask.starterCode || '');
  const [running, setRunning] = useState(false);
  const [jsResult, setJsResult] = useState<ExecutionResult | null>(null);
  const [previewHtml, setPreviewHtml] = useState<string | null>(null);
  const [showNudge, setShowNudge] = useState(false);

  useEffect(() => {
    const mods = getCourseModules(language);
    setSelectedModId(mods[0]?.id || '');
  }, [language]);

  useEffect(() => {
    setCode(cp?.microTask.starterCode || '');
    setJsResult(null);
    setPreviewHtml(null);
    setShowNudge(false);
  }, [cp?.id, cp?.microTask.starterCode]);

  const handleRun = async () => {
    if (!cp) return;
    if (meta.runnableMode === 'javascript') {
      setRunning(true);
      const res = await runJavaScriptSnippet(code);
      setJsResult(res);
      setRunning(false);
      if (
        !res.error &&
        res.logs.join('\n').trim() === cp.microTask.expectedOutput.trim()
      ) {
        onCompleteCheckpoint?.(cp.id);
      }
      return;
    }
    if (meta.runnableMode === 'html-css') {
      const wrapped =
        language === 'css'
          ? `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;background:#0E0B04;color:#EFD9CA;padding:16px;}${code}</style></head><body><div class="card"><h2>CSS Drill Preview</h2><p>Styled live from your editor.</p><button>Action</button></div></body></html>`
          : `<!DOCTYPE html><html><body style="font-family:sans-serif;background:#0E0B04;color:#EFD9CA;padding:16px;">${code}</body></html>`;
      setPreviewHtml(wrapped);
      onCompleteCheckpoint?.(cp.id);
      return;
    }
    if (onToggleCheckpoint) {
      onToggleCheckpoint(cp.id);
    } else {
      onCompleteCheckpoint?.(cp.id);
    }
  };

  const handleDrillKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = `${code.slice(0, start)}  ${code.slice(end)}`;
      setCode(next);
      window.requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 2;
      });
    } else if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      handleRun();
    }
  };

  return (
    <div className="space-y-7">
      <ScrollReveal distancePx={14}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
              {meta.name} Track · Chapter Drills
            </p>
            <h2 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-[rgb(var(--cb-ink-rgb))]">
              Chapter Drills &amp; Verification
            </h2>
          </div>

          {onSelectLanguage && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onSelectLanguage('python')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[rgb(var(--cb-card-rgb))] hover:bg-[rgb(var(--cb-elevated-rgb))] border border-[rgb(var(--cb-elevated-rgb))] px-3.5 py-2 text-xs font-semibold text-[rgb(var(--cb-ink-rgb))] transition-colors cursor-pointer"
              >
                <span>Python DSA Labs</span>
                <ArrowRight className="w-3.5 h-3.5 text-[rgb(var(--cb-ink-rgb))]" />
              </button>
              <button
                type="button"
                onClick={() => onSelectLanguage('java')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[rgb(var(--cb-card-rgb))] hover:bg-[rgb(var(--cb-elevated-rgb))] border border-[rgb(var(--cb-elevated-rgb))] px-3.5 py-2 text-xs font-semibold text-[rgb(var(--cb-ink-rgb))] transition-colors cursor-pointer"
              >
                <span>Java DSA Labs</span>
                <ArrowRight className="w-3.5 h-3.5 text-[rgb(var(--cb-ink-rgb))]" />
              </button>
            </div>
          )}
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <div className="lg:col-span-4 space-y-2">
          {modules.map((mod) => {
            const modCp = mod.videoCheckpoints[0];
            const done = modCp ? completedCheckpoints.includes(modCp.id) : false;
            const active = mod.id === activeMod?.id;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setSelectedModId(mod.id)}
                className={`w-full text-left px-3.5 py-3 rounded-xl border flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[rgba(var(--cb-accent-rgb),0.2)] border-[rgba(var(--cb-accent-rgb),0.55)] text-[rgb(var(--cb-ink-rgb))]'
                    : 'bg-[rgb(var(--cb-card-rgb))] border-[rgb(var(--cb-elevated-rgb))] hover:bg-[rgb(var(--cb-elevated-rgb))] text-[rgb(var(--cb-ink-rgb))]'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums">
                    Chapter {mod.indexLabel}
                  </p>
                  <p className="text-sm font-semibold text-[rgb(var(--cb-ink-rgb))] truncate">
                    {mod.title}
                  </p>
                </div>
                {done && (
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-[rgb(var(--cb-ink-rgb))]" />
                )}
              </button>
            );
          })}
        </div>

        {cp && activeMod && (
          <div className="lg:col-span-8 rounded-2xl bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] p-5 sm:p-6 space-y-5">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums">
                Chapter {activeMod.indexLabel} Exercise · {meta.name}
              </p>
              <h2 className="text-xl font-bold text-[rgb(var(--cb-ink-rgb))]">
                {activeMod.title}
              </h2>
              <p className="text-sm text-[rgb(var(--cb-ink2-rgb))] leading-relaxed">
                {cp.microTask.prompt}
              </p>
            </div>

            <div className="rounded-xl bg-[rgb(var(--cb-canvas-rgb))] overflow-hidden border border-[rgb(var(--cb-elevated-rgb))]">
              <div className="px-4 py-2.5 bg-[#101512] border-b border-[rgb(var(--cb-elevated-rgb))] flex items-center justify-between gap-2 text-xs text-[rgb(var(--cb-ink-muted-rgb))]">
                <span>
                  Target:{' '}
                  <code className="font-mono text-[rgb(var(--cb-ink-rgb))]">
                    {cp.microTask.expectedOutput}
                  </code>
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowNudge((p) => !p)}
                    className="text-[rgb(var(--cb-ink2-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] cursor-pointer"
                  >
                    {showNudge ? 'Hide Hint' : 'Show Hint'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCode(cp.microTask.starterCode);
                      setJsResult(null);
                      setPreviewHtml(null);
                    }}
                    className="text-[rgb(var(--cb-ink2-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
              </div>

              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                onKeyDown={handleDrillKeyDown}
                spellCheck={false}
                rows={7}
                aria-label="Chapter practice drill editor"
                className="w-full bg-transparent p-4 font-mono text-xs sm:text-sm text-[rgb(var(--cb-ink-rgb))] leading-6 focus:outline-none resize-y"
              />

              <div className="px-4 py-2.5 bg-[#101512] border-t border-[rgb(var(--cb-elevated-rgb))] flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
                  Ctrl/Cmd + Enter
                </span>
                <button
                  type="button"
                  onClick={handleRun}
                  disabled={running}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[rgb(var(--cb-ink-rgb))] hover:bg-[rgb(var(--cb-ink2-rgb))] text-[rgb(var(--cb-canvas-rgb))] px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>
                    {running
                      ? 'Running...'
                      : meta.runnableMode === 'javascript'
                      ? 'Run Check'
                      : meta.runnableMode === 'html-css'
                      ? 'Render Preview'
                      : cpDone
                      ? 'Completed (Click to Undo)'
                      : 'Mark Exercise Complete'}
                  </span>
                </button>
              </div>
            </div>

            {showNudge && (
              <p className="rounded-xl bg-amber-500/10 border border-amber-500/25 px-3.5 py-2.5 text-xs text-amber-200">
                {cp.microTask.nudge}
              </p>
            )}

            {previewHtml && (
              <iframe
                title="Live drill preview"
                sandbox=""
                srcDoc={previewHtml}
                className="w-full h-36 rounded-xl bg-[rgb(var(--cb-canvas-rgb))] border border-[rgb(var(--cb-elevated-rgb))]"
              />
            )}

            {jsResult && (
              <div className="rounded-xl bg-[rgb(var(--cb-canvas-rgb))] border border-[rgb(var(--cb-elevated-rgb))] p-3.5 space-y-1.5">
                {jsResult.error ? (
                  <p className="text-xs text-rose-300">
                    {jsResult.error.plainEnglish}
                  </p>
                ) : (
                  <>
                    <pre className="font-mono text-xs text-[rgb(var(--cb-ink-rgb))] whitespace-pre-wrap">
                      {jsResult.logs.join('\n') || '(no output)'}
                    </pre>
                    {jsResult.logs.join('\n').trim() ===
                    cp.microTask.expectedOutput.trim() ? (
                      <p className="text-xs font-medium text-[rgb(var(--cb-ink-rgb))] flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Matched! Exercise completed.</span>
                      </p>
                    ) : (
                      <p className="text-xs text-amber-300">
                        Expected {cp.microTask.expectedOutput}
                      </p>
                    )}
                  </>
                )}
              </div>
            )}

            {meta.runnableMode === 'notes-only' && cpDone && (
              <p className="rounded-xl bg-[rgba(var(--cb-accent-rgb),0.15)] border border-[rgba(var(--cb-accent-rgb),0.35)] px-3.5 py-2.5 text-xs font-medium text-[rgb(var(--cb-ink-rgb))] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  Chapter {activeMod.indexLabel} exercise marked complete.
                </span>
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
