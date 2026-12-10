'use client';

import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Lightbulb,
  Play,
  RotateCcw,
  Terminal,
  XCircle,
} from 'lucide-react';
import { CodeTestCase } from '@/data/curriculum';
import { runJavaScriptInSandbox, SandboxRunResult } from '@/lib/codeRunner';

interface LiveCodeRunnerProps {
  title: string;
  prompt: string;
  starterCode: string;
  solutionCode?: string;
  hint?: string;
  tests?: CodeTestCase[];
  isSolved?: boolean;
  onAllTestsPassed?: () => void;
  heightClass?: string;
}

export function LiveCodeRunner({
  title,
  prompt,
  starterCode,
  solutionCode,
  hint,
  tests = [],
  isSolved = false,
  onAllTestsPassed,
  heightClass = 'h-56',
}: LiveCodeRunnerProps) {
  const [code, setCode] = useState(starterCode);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<SandboxRunResult | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  useEffect(() => {
    setCode(starterCode);
    setResult(null);
    setShowHint(false);
    setShowSolution(false);
  }, [starterCode]);

  const handleRun = async () => {
    if (running) return;
    setRunning(true);
    const res = await runJavaScriptInSandbox(code, tests);
    setResult(res);
    setRunning(false);

    if (
      !res.error &&
      !res.timedOut &&
      tests.length > 0 &&
      res.tests.length === tests.length &&
      res.tests.every((t) => t.passed)
    ) {
      onAllTestsPassed?.();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = code.slice(0, start) + '  ' + code.slice(end);
      setCode(next);
      window.requestAnimationFrame(() => {
        target.selectionStart = start + 2;
        target.selectionEnd = start + 2;
      });
    } else if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      void handleRun();
    }
  };

  const allTestsPassed =
    Boolean(result) &&
    !result?.error &&
    !result?.timedOut &&
    tests.length > 0 &&
    result?.tests.length === tests.length &&
    result.tests.every((t) => t.passed);

  return (
    <div className="rounded-2xl bg-[#0B0D12] border border-white/[0.1] overflow-hidden">
      <div className="px-4 sm:px-5 py-4 border-b border-white/[0.08] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-sky-400">
              <Terminal className="w-3.5 h-3.5" />
              <span>LIVE JS SANDBOX</span>
            </span>
            {(isSolved || allTestsPassed) && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[11px] font-medium text-emerald-300">
                <CheckCircle2 className="w-3 h-3" />
                <span>Solved</span>
              </span>
            )}
          </div>
          <h3 className="text-base font-semibold text-white">{title}</h3>
          <p className="text-sm text-zinc-300 leading-relaxed">{prompt}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          {hint && (
            <button
              type="button"
              onClick={() => setShowHint((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs text-zinc-300 transition-colors"
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
              <span>{showHint ? 'Hide Hint' : 'Hint'}</span>
            </button>
          )}
          {solutionCode && (
            <button
              type="button"
              onClick={() => setShowSolution((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs text-zinc-300 transition-colors"
            >
              {showSolution ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{showSolution ? 'Hide Solution' : 'Solution'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setCode(starterCode);
              setResult(null);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs text-zinc-300 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {showHint && hint && (
        <div className="px-4 sm:px-5 py-3 bg-amber-500/10 border-b border-amber-400/20 text-xs sm:text-sm text-amber-200">
          <strong className="font-semibold">Hint:</strong> {hint}
        </div>
      )}

      {showSolution && solutionCode && (
        <div className="px-4 sm:px-5 py-3 bg-white/[0.03] border-b border-white/[0.08] space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-zinc-400">Reference Solution</span>
            <button
              type="button"
              onClick={() => setCode(solutionCode)}
              className="text-xs text-sky-400 hover:text-sky-300 font-medium"
            >
              Load into Editor →
            </button>
          </div>
          <pre className="text-xs font-mono text-zinc-200 bg-[#050608] p-3 rounded-xl border border-white/[0.06] overflow-x-auto">
            {solutionCode}
          </pre>
        </div>
      )}

      <div className="p-4 sm:p-5 space-y-4">
        <div className="relative">
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            aria-label={title}
            className={`w-full ${heightClass} p-4 rounded-xl bg-[#050608] border border-white/[0.1] focus:border-sky-400/60 focus:outline-none font-mono text-xs sm:text-sm text-zinc-100 leading-relaxed resize-y`}
          />
          <div className="mt-2 flex items-center justify-between gap-2 flex-wrap">
            <span className="text-[11px] text-zinc-500 font-mono">
              Tip: Tab indents · Cmd/Ctrl + Enter runs
            </span>
            <button
              type="button"
              disabled={running}
              onClick={() => void handleRun()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-400 hover:bg-sky-300 disabled:opacity-60 text-[#050608] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{running ? 'Running...' : 'Run Code'}</span>
            </button>
          </div>
        </div>

        {result && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#050608] border border-white/[0.08] p-3.5 space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
                <span>CONSOLE OUTPUT</span>
                <span>{result.durationMs}ms</span>
              </div>

              {result.error && (
                <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-xs font-mono text-rose-300 whitespace-pre-wrap">
                  {result.error}
                </div>
              )}

              {result.logs.length === 0 && !result.error ? (
                <p className="text-xs font-mono text-zinc-500 italic">
                  No console.log() output yet.
                </p>
              ) : (
                <div className="space-y-1 font-mono text-xs">
                  {result.logs.map((entry, idx) => (
                    <div
                      key={idx}
                      className={
                        entry.level === 'error'
                          ? 'text-rose-300 whitespace-pre-wrap'
                          : 'text-zinc-200 whitespace-pre-wrap'
                      }
                    >
                      <span className="text-zinc-600 select-none mr-2">&gt;</span>
                      {entry.text}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {tests.length > 0 && (
              <div className="rounded-xl bg-[#050608] border border-white/[0.08] p-3.5 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
                  <span>AUTOMATED CHECKS</span>
                  <span>
                    {result.tests.filter((t) => t.passed).length}/{tests.length} passed
                  </span>
                </div>

                {result.error && result.tests.length === 0 ? (
                  <p className="text-xs text-zinc-400">
                    Fix the error in Console Output first so tests can run.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {result.tests.map((test) => (
                      <div
                        key={test.id}
                        className={`p-2.5 rounded-lg border text-xs flex items-start gap-2 ${
                          test.passed
                            ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-200'
                            : 'bg-rose-500/10 border-rose-500/25 text-rose-200'
                        }`}
                      >
                        {test.passed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        )}
                        <div className="space-y-0.5 min-w-0">
                          <div className="font-medium">{test.label}</div>
                          {!test.passed && (
                            <div className="font-mono text-[11px] text-rose-300/90 break-words">
                              {test.detail}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {allTestsPassed && (
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-400/30 text-xs sm:text-sm text-emerald-200 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>All checks passed! Your solution works cleanly.</span>
          </div>
        )}
      </div>
    </div>
  );
}
