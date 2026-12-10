'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import { QuizQuestion } from '@/data/curriculum';

interface QuizCardProps {
  quiz: QuizQuestion;
  isPassed?: boolean;
  onPassed?: () => void;
}

export function QuizCard({ quiz, isPassed = false, onPassed }: QuizCardProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSelected(null);
    setSubmitted(false);
  }, [quiz.prompt]);

  const isCorrect = submitted && selected === quiz.correctIndex;

  const handleCheck = () => {
    if (selected === null) return;
    setSubmitted(true);
    if (selected === quiz.correctIndex) {
      onPassed?.();
    }
  };

  return (
    <div className="rounded-2xl bg-[#0B0D12] border border-white/[0.1] p-4 sm:p-6 space-y-4">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="inline-flex items-center gap-1.5 text-xs font-mono text-sky-400">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>QUICK UNDERSTANDING CHECK</span>
        </div>
        {(isPassed || isCorrect) && (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[11px] font-medium text-emerald-300">
            <CheckCircle2 className="w-3 h-3" />
            <span>Passed</span>
          </span>
        )}
      </div>

      <h3 className="text-base font-semibold text-white">{quiz.prompt}</h3>

      {quiz.codeSnippet && (
        <pre className="p-3.5 rounded-xl bg-[#050608] border border-white/[0.08] font-mono text-xs sm:text-sm text-zinc-200 overflow-x-auto">
          {quiz.codeSnippet}
        </pre>
      )}

      <div className="space-y-2">
        {quiz.options.map((option, idx) => {
          const isChoice = selected === idx;
          const showRight = submitted && idx === quiz.correctIndex;
          const showWrong = submitted && isChoice && idx !== quiz.correctIndex;

          return (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setSelected(idx);
                if (submitted) setSubmitted(false);
              }}
              className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                showRight
                  ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-100'
                  : showWrong
                  ? 'bg-rose-500/15 border-rose-400/50 text-rose-100'
                  : isChoice
                  ? 'bg-sky-500/15 border-sky-400/50 text-white'
                  : 'bg-[#050608] border-white/[0.08] text-zinc-300 hover:border-white/[0.2]'
              }`}
            >
              <span>{option}</span>
              {showRight && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
              {showWrong && <XCircle className="w-4 h-4 text-rose-400 shrink-0" />}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <button
          type="button"
          disabled={selected === null}
          onClick={handleCheck}
          className="px-4 py-2 rounded-xl bg-[#FAFAFA] hover:bg-[#E4E4E7] disabled:opacity-40 text-[#09090B] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
        >
          Check Answer
        </button>

        {submitted && !isCorrect && (
          <button
            type="button"
            onClick={() => {
              setSelected(null);
              setSubmitted(false);
            }}
            className="text-xs text-zinc-400 hover:text-zinc-200 underline"
          >
            Try Again
          </button>
        )}
      </div>

      {submitted && (
        <div
          className={`p-3.5 rounded-xl border text-xs sm:text-sm leading-relaxed ${
            isCorrect
              ? 'bg-emerald-500/10 border-emerald-400/30 text-emerald-200'
              : 'bg-rose-500/10 border-rose-400/30 text-rose-200'
          }`}
        >
          <strong>{isCorrect ? 'Spot on!' : 'Not quite:'}</strong> {quiz.explanation}
        </div>
      )}
    </div>
  );
}
