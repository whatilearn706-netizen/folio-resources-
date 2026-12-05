import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';

const MODULES = [
  "Codex Library",
  "Starter Kits",
  "Study Planner",
  "Student Perks"
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#050608] text-zinc-100 relative overflow-hidden flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 inset-x-0 h-[520px] z-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 320px at 50% 0%, #38BDF822 0%, rgba(148,163,184,0.06) 45%, rgba(5,6,8,0) 78%)',
        }}
      />

      <header className="relative z-10 max-w-6xl mx-auto w-full px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <BrandMark className="w-8 h-8" />
          <span className="text-lg font-bold tracking-tight text-white">CodexBase</span>
          <span className="hidden sm:inline-flex px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.1] text-[10px] font-mono text-zinc-400">
            Built by Kollabrix
          </span>
        </div>

        <Link
          href="https://kollabrix.in"
          className="px-4 py-2 rounded-xl bg-[#FAFAFA] hover:bg-[#E4E4E7] text-[#09090B] text-xs font-semibold transition-colors"
        >
          Kollabrix Studio →
        </Link>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto w-full px-6 py-16 sm:py-24 text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.1] text-[11px] font-mono tracking-widest text-zinc-300">
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#38BDF8' }} />
          <span>RESOURCES & STARTER KITS</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-[1.05]">
          Curated engineering books, roadmaps & starter kits.
        </h1>

        <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          Structured CS roadmaps, interactive study planners, boilerplate starter kits, and verified student developer perks.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FAFAFA] hover:bg-[#E4E4E7] text-[#09090B] text-sm font-semibold transition-colors cursor-pointer"
          >
            <span>Browse Library</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0B0D12] hover:bg-white/[0.06] border border-white/[0.12] text-zinc-200 text-sm font-medium transition-colors cursor-pointer"
          >
            <span>Starter Kits</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-8 max-w-3xl mx-auto">
          {MODULES.slice(0, 4).map((mod) => (
            <div
              key={mod}
              className="p-4 rounded-2xl bg-[#0B0D12] border border-white/[0.08] text-xs font-medium text-zinc-300"
            >
              {mod}
            </div>
          ))}
        </div>
      </main>

      <footer className="relative z-10 border-t border-white/[0.07] py-6 text-center text-xs text-zinc-500">
        CodexBase · Built by Kollabrix Studio
      </footer>
    </div>
  );
}
