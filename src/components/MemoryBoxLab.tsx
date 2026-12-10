'use client';

import React, { useState } from 'react';
import { Box, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { DepthMode } from '@/data/curriculum';

interface TraceStep {
  lineIndex: number;
  simpleNote: string;
  engineerNote: string;
  boxes: Array<{
    name: string;
    value: string;
    kind: 'let' | 'const';
    jsType: string;
    slot: string;
    justChanged?: boolean;
  }>;
}

const CODE_LINES = [
  'let score = 0;',
  'const playerName = "Aarav";',
  'score = score + 10;',
  'let lives = 3;',
  'lives = lives - 1;',
];

const TRACE_STEPS: TraceStep[] = [
  {
    lineIndex: 0,
    simpleNote: 'Creates a changeable box labeled `score` and puts `0` inside.',
    engineerNote: 'Allocates mutable block-scoped binding `score` initialized to number `0`.',
    boxes: [
      { name: 'score', value: '0', kind: 'let', jsType: 'number', slot: '0x01', justChanged: true },
    ],
  },
  {
    lineIndex: 1,
    simpleNote: 'Creates a locked `const` box labeled `playerName` holding `"Aarav"`.',
    engineerNote: 'Binds constant reference `playerName` to immutable string primitive `"Aarav"`.',
    boxes: [
      { name: 'score', value: '0', kind: 'let', jsType: 'number', slot: '0x01' },
      { name: 'playerName', value: '"Aarav"', kind: 'const', jsType: 'string', slot: '0x02', justChanged: true },
    ],
  },
  {
    lineIndex: 2,
    simpleNote: 'Reads `score` (0), adds 10, and replaces the value inside `score` with `10`.',
    engineerNote: 'Evaluates RHS (`0 + 10`) and rebinds mutable `score` to `10`.',
    boxes: [
      { name: 'score', value: '10', kind: 'let', jsType: 'number', slot: '0x01', justChanged: true },
      { name: 'playerName', value: '"Aarav"', kind: 'const', jsType: 'string', slot: '0x02' },
    ],
  },
  {
    lineIndex: 3,
    simpleNote: 'Creates a new changeable box `lives` and puts `3` inside.',
    engineerNote: 'Allocates mutable binding `lives` initialized to number `3`.',
    boxes: [
      { name: 'score', value: '10', kind: 'let', jsType: 'number', slot: '0x01' },
      { name: 'playerName', value: '"Aarav"', kind: 'const', jsType: 'string', slot: '0x02' },
      { name: 'lives', value: '3', kind: 'let', jsType: 'number', slot: '0x03', justChanged: true },
    ],
  },
  {
    lineIndex: 4,
    simpleNote: 'Takes `lives` (3), subtracts 1, and updates `lives` to `2`.',
    engineerNote: 'Evaluates `3 - 1` and updates mutable binding `lives` to `2`.',
    boxes: [
      { name: 'score', value: '10', kind: 'let', jsType: 'number', slot: '0x01' },
      { name: 'playerName', value: '"Aarav"', kind: 'const', jsType: 'string', slot: '0x02' },
      { name: 'lives', value: '2', kind: 'let', jsType: 'number', slot: '0x03', justChanged: true },
    ],
  },
];

export function MemoryBoxLab({ depthMode }: { depthMode: DepthMode }) {
  const [stepIdx, setStepIdx] = useState(0);
  const current = TRACE_STEPS[stepIdx];

  return (
    <div className="rounded-2xl bg-[#0B0D12] border border-white/[0.1] p-4 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-sky-400">
            <Box className="w-3.5 h-3.5" />
            <span>INTERACTIVE LAB · MEMORY BOX TRACER</span>
          </div>
          <h3 className="text-base font-semibold text-white">
            Watch Memory Change One Line at a Time
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] disabled:opacity-40 border border-white/[0.08] text-xs text-zinc-200"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Prev</span>
          </button>
          <button
            type="button"
            disabled={stepIdx === TRACE_STEPS.length - 1}
            onClick={() => setStepIdx((s) => Math.min(TRACE_STEPS.length - 1, s + 1))}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-sky-400 hover:bg-sky-300 disabled:opacity-40 text-[#050608] text-xs font-semibold"
          >
            <span>Next Line</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setStepIdx(0)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs text-zinc-300"
            aria-label="Reset trace"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl bg-[#050608] border border-white/[0.08] p-3.5 space-y-1.5">
          <div className="text-[11px] font-mono text-zinc-400 mb-2">
            STEP {stepIdx + 1} OF {TRACE_STEPS.length}
          </div>
          {CODE_LINES.map((line, idx) => {
            const active = idx === current.lineIndex;
            const ran = idx < current.lineIndex;
            return (
              <div
                key={idx}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs sm:text-sm flex items-center gap-3 transition-colors ${
                  active
                    ? 'bg-sky-500/15 border border-sky-400/40 text-white'
                    : ran
                    ? 'text-zinc-400'
                    : 'text-zinc-600'
                }`}
              >
                <span className="text-[11px] w-4 text-zinc-500 select-none">{idx + 1}</span>
                <span>{line}</span>
              </div>
            );
          })}
        </div>

        <div className="rounded-xl bg-[#050608] border border-white/[0.08] p-3.5 space-y-3">
          <div className="text-[11px] font-mono text-zinc-400">PROGRAM MEMORY</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3 gap-2.5">
            {current.boxes.map((box) => (
              <div
                key={box.name}
                className={`p-3 rounded-xl border transition-all ${
                  box.justChanged
                    ? 'bg-sky-500/15 border-sky-400/50'
                    : 'bg-white/[0.02] border-white/[0.08]'
                }`}
              >
                <div className="flex items-center justify-between gap-1 text-[10px] font-mono">
                  <span className="text-zinc-400">{box.name}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded ${
                      box.kind === 'const'
                        ? 'bg-amber-500/15 text-amber-300'
                        : 'bg-emerald-500/15 text-emerald-300'
                    }`}
                  >
                    {box.kind}
                  </span>
                </div>
                <div className="text-base font-mono font-bold text-white mt-1.5">{box.value}</div>
                {depthMode === 'engineer' && (
                  <div className="text-[10px] font-mono text-zinc-500 mt-1">
                    {box.jsType} · {box.slot}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.07] text-xs sm:text-sm text-zinc-200">
        {depthMode === 'simple' ? current.simpleNote : current.engineerNote}
      </div>
    </div>
  );
}
