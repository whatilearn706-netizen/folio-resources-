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
            <p className="text-xs font-medium text-[#A68975]">
              {meta.name} Track · Practice Ladder
            </p>
            <h2 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-[#EFD9CA]">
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
                      ? 'border-[#EFD9CA]/45 text-[#EFD9CA]'
                      : 'border-transparent text-[#A68975] hover:text-[#EFD9CA]'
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
        className="flex items-center gap-7 border-b border-[#3D2B1F]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={source === 'runnable'}
          onClick={() => setSource('runnable')}
          className={`pb-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
            source === 'runnable'
              ? 'border-[#EFD9CA]/45 text-[#EFD9CA]'
              : 'border-transparent text-[#A68975] hover:text-[#EFD9CA]'
          }`}
        >
          CodexBase Runnable ({allProblems.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={source === 'external'}
          onClick={() => setSource('external')}
          className={`pb-3 text-xs sm:text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
            source === 'external'
              ? 'border-[#EFD9CA]/45 text-[#EFD9CA]'
              : 'border-transparent text-[#A68975] hover:text-[#EFD9CA]'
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
            <div className="flex items-center justify-between text-xs font-medium text-[#A68975]">
              <span>{meta.name} Problem Set</span>
              <span className="tabular-nums text-[#EFD9CA] font-semibold">
                {
                  allProblems.filter((p) => solvedProblems.includes(p.id))
                    .length
                }
                /{allProblems.length} solved
              </span>
            </div>

            {filteredProblems.length === 0 ? (
              <p className="text-xs text-[#A68975] py-4">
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
                          ? 'bg-[#926049]/20 border-[#926049]/55'
                          : 'bg-[#1C150F] border-[#3D2B1F] hover:bg-[#241C0F]'
                      }`}
                    >
                      <div className="min-w-0 space-y-1">
                        <p
                          className={`text-sm font-semibold leading-snug ${
                            selected ? 'text-[#EFD9CA]' : 'text-[#EFD9CA]'
                          }`}
                        >
                          {prob.title}
                        </p>
                        <p className="text-xs font-medium text-[#A68975] tabular-nums">
                          <span
                            className={
                              prob.difficulty === 'Easy'
                                ? 'text-[#EFD9CA]'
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
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#EFD9CA]" />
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
              <section className="rounded-2xl bg-[#1C150F] border border-[#3D2B1F] p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#A68975]">
                    {activeProblem.difficulty} · {meta.name} Auto-Graded
                  </span>

                  {solvedProblems.includes(activeProblem.id) && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EFD9CA]">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Passed</span>
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[#EFD9CA]">
                    {activeProblem.title}
                  </h2>
                  <p className="text-sm sm:text-[15px] text-[#D7BAA6] leading-relaxed">
                    {activeProblem.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                  {activeProblem.examples.map((ex, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-[#16110B] border border-[#3D2B1F] p-4 space-y-1.5 font-mono text-xs"
                    >
                      <p className="text-[#A68975]">
                        Input:{' '}
                        <span className="text-[#EFD9CA] font-semibold">
                          {ex.input}
                        </span>
                      </p>
                      <p className="text-[#A68975]">
                        Output:{' '}
                        <span className="text-[#EFD9CA] font-semibold">
                          {ex.output}
                        </span>
                      </p>
                      <p className="font-sans text-xs text-[#A68975] pt-1">
                        {ex.why}
                      </p>
                    </div>
                  ))}
                </div>

                {/* 3-Step Progressive Hints */}
                <div className="pt-4 border-t border-[#3D2B1F] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A68975] inline-flex items-center gap-1.5">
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
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#241C0F] hover:bg-[#3D2B1F] border border-[#3D2B1F] text-xs font-semibold text-[#EFD9CA] transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#A68975]" />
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
                    <p className="rounded-xl bg-[#926049]/18 border border-[#926049]/45 px-3.5 py-2.5 text-xs sm:text-sm text-[#EFD9CA] leading-relaxed">
                      <strong className="font-semibold mr-1.5 text-[#EFD9CA]">
                        Hint 2 (Dry-Run):
                      </strong>
                      {activeProblem.hints.dryRun}
                    </p>
                  )}
                  {hintLevel >= 3 && (
                    <div className="rounded-xl bg-[#0E0B04] border border-[#2C2113] p-3.5 space-y-1.5">
                      <p className="text-xs font-medium text-[#A68975]">
                        Hint 3 (Pseudocode):
                      </p>
                      <pre className="font-mono text-xs text-[#EFD9CA] whitespace-pre-wrap">
                        {activeProblem.hints.pseudocode}
                      </pre>
                    </div>
                  )}

                  {showSolution && (
                    <div className="rounded-xl bg-[#0E0B04] border border-[#2C2113] overflow-hidden">
                      <div className="px-3.5 py-2.5 bg-[#101512] border-b border-[#2C2113] flex items-center justify-between">
                        <span className="text-xs font-medium text-[#EFD9CA]">
                          Reference Solution ({meta.name})
                        </span>
                        <button
                          type="button"
                          onClick={() => setCode(activeProblem.solutionCode)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#D7BAA6] hover:text-[#EFD9CA] cursor-pointer"
                        >
                          <Code2 className="w-3.5 h-3.5" />
                          <span>Load into Editor</span>
                        </button>
                      </div>
                      <pre className="p-4 font-mono text-xs text-[#EFD9CA] overflow-x-auto leading-relaxed">
                        {activeProblem.solutionCode}
                      </pre>
                    </div>
                  )}
                </div>
              </section>

              {/* Editor + Test Runner */}
              <section className="rounded-2xl bg-[#1C150F] border border-[#3D2B1F] overflow-hidden">
                <div className="px-4 py-3 bg-[#121815] border-b border-[#3D2B1F] flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#EFD9CA]">
                    Your {meta.name} Solution
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setCode(activeProblem.starterCode);
                        setSuiteResult(null);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#A68975] hover:text-[#EFD9CA] hover:bg-[#241C0F] border border-transparent hover:border-[#3D2B1F] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleRunTests}
                      disabled={running}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#EFD9CA] hover:bg-[#D7BAA6] disabled:opacity-60 text-[#0E0B04] text-xs font-semibold transition-colors cursor-pointer"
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
                  className="w-full bg-[#0E0B04] p-4 font-mono text-xs sm:text-sm text-[#EFD9CA] leading-6 focus:outline-none resize-y block"
                />
              </section>

              {suiteResult && (
                <section className="space-y-3.5">
                  <div
                    className={`rounded-2xl p-4 border space-y-2.5 ${
                      suiteResult.passedCount === suiteResult.totalCount &&
                      !suiteResult.error
                        ? 'bg-[#926049]/18 border-[#926049]/45'
                        : 'bg-[#1C150F] border-[#3D2B1F]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        {suiteResult.passedCount === suiteResult.totalCount &&
                        !suiteResult.error ? (
                          <CheckCircle2 className="w-5 h-5 text-[#EFD9CA]" />
                        ) : (
                          <XCircle className="w-5 h-5 text-rose-400" />
                        )}
                        <h3 className="text-sm font-bold text-[#EFD9CA] tabular-nums">
                          {suiteResult.passedCount} / {suiteResult.totalCount}{' '}
                          Tests Passed
                        </h3>
                      </div>
                      <span className="text-xs font-medium text-[#A68975] tabular-nums">
                        {suiteResult.durationMs} ms
                      </span>
                    </div>

                    {suiteResult.totalCount > 0 && (
                      <div className="h-1.5 rounded-full bg-[#3D2B1F] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#EFD9CA] transition-all duration-300"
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
                              ? 'bg-[#926049]/14 border-[#926049]/45'
                              : 'bg-[#1C150F] border-[#3D2B1F]'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            {o.passed ? (
                              <CheckCircle2 className="w-4 h-4 shrink-0 text-[#EFD9CA]" />
                            ) : (
                              <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                            )}
                            <span className="text-[#EFD9CA] font-semibold">
                              {o.label}
                            </span>
                          </div>
                          <div className="text-[#A68975] font-mono flex flex-wrap items-center gap-4">
                            <span>
                              Expected:{' '}
                              <strong className="text-[#EFD9CA]">
                                {o.expected}
                              </strong>
                            </span>
                            <span>
                              Got:{' '}
                              <strong
                                className={
                                  o.passed ? 'text-[#EFD9CA]' : 'text-rose-400'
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
          <div className="flex flex-wrap items-center gap-5 border-b border-[#3D2B1F] pb-3">
            {(
              ['All', 'LeetCode', 'Codeforces', 'CodeChef'] as PlatformFilter[]
            ).map((plat) => (
              <button
                key={plat}
                type="button"
                onClick={() => setPlatformFilter(plat)}
                className={`text-xs font-semibold transition-colors cursor-pointer ${
                  platformFilter === plat
                    ? 'text-[#EFD9CA]'
                    : 'text-[#A68975] hover:text-[#EFD9CA]'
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
                  <div className="px-5 py-4 rounded-2xl bg-[#1C150F] hover:border-[#543B2B] border border-[#3D2B1F] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1 max-w-2xl">
                      <div className="flex items-center gap-2 text-xs font-medium">
                        <span className="text-[#EFD9CA] font-semibold">
                          {drill.platform}
                        </span>
                        <span className="text-[#543B2B]">·</span>
                        <span className="text-[#A68975]">{drill.difficulty}</span>
                      </div>
                      <h3 className="text-base font-bold text-[#EFD9CA]">
                        {drill.title}
                      </h3>
                      <p className="text-sm text-[#A68975] leading-relaxed">
                        {drill.whyPick}
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleExternalSolved(drill.id)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          done
                            ? 'bg-[#926049]/20 border-[#926049]/55 text-[#EFD9CA]'
                            : 'bg-[#241C0F] border-[#3D2B1F] text-[#EFD9CA] hover:bg-[#3D2B1F]'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-3.5 h-3.5 ${
                            done ? 'text-[#EFD9CA]' : 'text-[#A68975]'
                          }`}
                        />
                        <span>{done ? 'Solved' : 'Mark Solved'}</span>
                      </button>

                      <a
                        href={drill.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#EFD9CA] hover:bg-[#D7BAA6] text-[#0E0B04] text-xs font-semibold transition-colors"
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
  onSelectLanguage,
}: {
  language: CourseLanguageId;
  completedCheckpoints: string[];
  onCompleteCheckpoint?: (checkpointId: string) => void;
  onSelectLanguage?: (lang: CourseLanguageId) => void;
}) {
  const meta = getCourseTrackMeta(language);
  const modules = getCourseModules(language);
  const [selectedModId, setSelectedModId] = useState(modules[0]?.id || '');

  const activeMod = modules.find((m) => m.id === selectedModId) || modules[0];
  const cp = activeMod?.videoCheckpoints[0];

  const [code, setCode] = useState(cp?.microTask.starterCode || '');
  const [running, setRunning] = useState(false);
  const [jsResult, setJsResult] = useState<ExecutionResult | null>(null);
  const [previewHtml, setPreviewHtml] = useState<string | null>(null);
  const [showNudge, setShowNudge] = useState(false);

  useEffect(() => {
    const firstId = modules[0]?.id || '';
    setSelectedModId(firstId);
  }, [language, modules]);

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
    onCompleteCheckpoint?.(cp.id);
  };

  return (
    <div className="space-y-7">
      <ScrollReveal distancePx={14}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#A68975]">
              {meta.name} Track · Chapter Drills
            </p>
            <h2 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-[#EFD9CA]">
              Chapter Drills &amp; Verification
            </h2>
          </div>

          {onSelectLanguage && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onSelectLanguage('python')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C150F] hover:bg-[#241C0F] border border-[#3D2B1F] px-3.5 py-2 text-xs font-semibold text-[#EFD9CA] transition-colors cursor-pointer"
              >
                <span>Python DSA Labs</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#EFD9CA]" />
              </button>
              <button
                type="button"
                onClick={() => onSelectLanguage('java')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#1C150F] hover:bg-[#241C0F] border border-[#3D2B1F] px-3.5 py-2 text-xs font-semibold text-[#EFD9CA] transition-colors cursor-pointer"
              >
                <span>Java DSA Labs</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#EFD9CA]" />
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
                    ? 'bg-[#926049]/20 border-[#926049]/55 text-[#EFD9CA]'
                    : 'bg-[#1C150F] border-[#3D2B1F] hover:bg-[#241C0F] text-[#EFD9CA]'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-[#A68975] tabular-nums">
                    Chapter {mod.indexLabel}
                  </p>
                  <p className="text-sm font-semibold text-[#EFD9CA] truncate">
                    {mod.title}
                  </p>
                </div>
                {done && (
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-[#EFD9CA]" />
                )}
              </button>
            );
          })}
        </div>

        {cp && activeMod && (
          <div className="lg:col-span-8 rounded-2xl bg-[#1C150F] border border-[#3D2B1F] p-5 sm:p-6 space-y-5">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#A68975] tabular-nums">
                Chapter {activeMod.indexLabel} Exercise · {meta.name}
              </p>
              <h2 className="text-xl font-bold text-[#EFD9CA]">
                {activeMod.title}
              </h2>
              <p className="text-sm text-[#D7BAA6] leading-relaxed">
                {cp.microTask.prompt}
              </p>
            </div>

            <div className="rounded-xl bg-[#0E0B04] overflow-hidden border border-[#2C2113]">
              <div className="px-4 py-2.5 bg-[#101512] border-b border-[#2C2113] flex items-center justify-between gap-2 text-xs text-[#A68975]">
                <span>
                  Target:{' '}
                  <code className="font-mono text-[#EFD9CA]">
                    {cp.microTask.expectedOutput}
                  </code>
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowNudge((p) => !p)}
                    className="text-[#D7BAA6] hover:text-[#EFD9CA] cursor-pointer"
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
                    className="text-[#D7BAA6] hover:text-[#EFD9CA] cursor-pointer"
                  >
                    Reset
                  </button>
                </div>
              </div>

              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                spellCheck={false}
                rows={7}
                aria-label="Chapter practice drill editor"
                className="w-full bg-transparent p-4 font-mono text-xs sm:text-sm text-[#EFD9CA] leading-6 focus:outline-none resize-y"
              />

              <div className="px-4 py-2.5 bg-[#101512] border-t border-[#2C2113] flex justify-end">
                <button
                  type="button"
                  onClick={handleRun}
                  disabled={running}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#EFD9CA] hover:bg-[#D7BAA6] text-[#0E0B04] px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>
                    {running
                      ? 'Running...'
                      : meta.runnableMode === 'javascript'
                      ? 'Run Check'
                      : meta.runnableMode === 'html-css'
                      ? 'Render Preview'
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
                className="w-full h-36 rounded-xl bg-[#0E0B04] border border-[#3D2B1F]"
              />
            )}

            {jsResult && (
              <div className="rounded-xl bg-[#0E0B04] border border-[#2C2113] p-3.5 space-y-1.5">
                {jsResult.error ? (
                  <p className="text-xs text-rose-300">
                    {jsResult.error.plainEnglish}
                  </p>
                ) : (
                  <pre className="font-mono text-xs text-[#EFD9CA] whitespace-pre-wrap">
                    {jsResult.logs.join('\n') || '(no output)'}
                  </pre>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
