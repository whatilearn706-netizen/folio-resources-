'use client';

import React, { useState } from 'react';
import { Cpu, RotateCcw } from 'lucide-react';
import { DepthMode } from '@/data/curriculum';

const WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1];

export function BinaryLab({ depthMode }: { depthMode: DepthMode }) {
  const [bits, setBits] = useState<number[]>([0, 1, 0, 0, 0, 0, 0, 1]); // 65 ('A')

  const toggleBit = (index: number) => {
    setBits((prev) => prev.map((b, i) => (i === index ? (b === 1 ? 0 : 1) : b)));
  };

  const setFromNumber = (num: number) => {
    const clamped = Math.max(0, Math.min(255, num));
    const binary = clamped.toString(2).padStart(8, '0');
    setBits(binary.split('').map((ch) => Number(ch)));
  };

  const decimalValue = bits.reduce((sum, bit, i) => sum + bit * WEIGHTS[i], 0);
  const binaryString = bits.join('');
  const asciiChar =
    decimalValue >= 32 && decimalValue <= 126 ? String.fromCharCode(decimalValue) : null;

  return (
    <div className="rounded-2xl bg-[#0B0D12] border border-white/[0.1] p-4 sm:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-sky-400">
            <Cpu className="w-3.5 h-3.5" />
            <span>INTERACTIVE LAB · 8-BIT SWITCHBOARD</span>
          </div>
          <h3 className="text-base font-semibold text-white">
            Flip the Switches to Build Numbers & Letters
          </h3>
          <p className="text-xs sm:text-sm text-zinc-400">
            {depthMode === 'simple'
              ? 'Tap any switch below to turn it ON (1) or OFF (0). Add the glowing weights to get the number!'
              : 'Each bit represents 2^(7 - index). An unsigned byte encodes 0–255; values 32–126 map directly to printable ASCII characters.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setFromNumber(0)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs text-zinc-300 self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>All OFF</span>
        </button>
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
        {bits.map((bit, idx) => {
          const on = bit === 1;
          return (
            <button
              key={WEIGHTS[idx]}
              type="button"
              onClick={() => toggleBit(idx)}
              className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                on
                  ? 'bg-sky-500/15 border-sky-400/50 text-white shadow-[0_0_20px_rgba(56,189,248,0.15)]'
                  : 'bg-[#050608] border-white/[0.08] text-zinc-400 hover:border-white/[0.2]'
              }`}
            >
              <div className="text-[10px] font-mono text-zinc-400 mb-1">
                {depthMode === 'engineer' ? `2^${7 - idx} (${WEIGHTS[idx]})` : WEIGHTS[idx]}
              </div>
              <div className={`text-xl font-mono font-bold ${on ? 'text-sky-300' : 'text-zinc-500'}`}>
                {bit}
              </div>
              <div className="text-[10px] font-mono mt-1 text-zinc-500">
                {on ? 'ON' : 'OFF'}
              </div>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3.5 rounded-xl bg-[#050608] border border-white/[0.08]">
          <div className="text-[11px] font-mono text-zinc-400">BINARY (1 BYTE)</div>
          <div className="text-lg font-mono font-semibold text-sky-300 mt-1">{binaryString}</div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#050608] border border-white/[0.08]">
          <div className="text-[11px] font-mono text-zinc-400">DECIMAL NUMBER</div>
          <div className="text-lg font-mono font-semibold text-white mt-1">{decimalValue}</div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#050608] border border-white/[0.08]">
          <div className="text-[11px] font-mono text-zinc-400">ASCII CHARACTER</div>
          <div className="text-lg font-mono font-semibold text-emerald-300 mt-1">
            {asciiChar ? `'${asciiChar}'` : 'Control / Non-text'}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-zinc-400 mr-1">Try presets:</span>
        <button
          type="button"
          onClick={() => setFromNumber(65)}
          className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-mono text-zinc-200"
        >
          Make &apos;A&apos; (65)
        </button>
        <button
          type="button"
          onClick={() => setFromNumber(33)}
          className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-mono text-zinc-200"
        >
          Make &apos;!&apos; (33)
        </button>
        <button
          type="button"
          onClick={() => setFromNumber(42)}
          className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-mono text-zinc-200"
        >
          Make 42
        </button>
        <button
          type="button"
          onClick={() => setFromNumber(255)}
          className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-mono text-zinc-200"
        >
          Max Byte (255)
        </button>
      </div>
    </div>
  );
}
