import React from 'react';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

function MiniOwl({ level }: { level: 1 | 3 | 6 }) {
  return (
    <div className="relative inline-flex flex-col items-center">
      <div
        className={`relative w-[72px] h-[72px] sm:w-[78px] sm:h-[78px] flex items-center justify-center ${
          level === 6
            ? 'rounded-full bg-[#C99A4E]/18 ring-1 ring-[#C99A4E]/55'
            : ''
        }`}
      >
        <img
          src="/brand/codenapkin-owl-note.png"
          srcSet="/brand/codenapkin-owl-note.png 1x, /brand/codenapkin-owl-note@2x.png 2x, /brand/codenapkin-owl-note@3x.png 3x"
          alt={`CodeNapkin Owl Level ${level}`}
          width={78}
          height={78}
          className="w-[68px] h-[68px] sm:w-[74px] sm:h-[74px] object-contain select-none"
        />

        {(level === 3 || level === 6) && (
          <svg
            viewBox="0 0 100 100"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full"
          >
            {/* Round reading glasses */}
            <circle
              cx="38"
              cy="32"
              r="8.2"
              fill="none"
              stroke={level === 6 ? '#C99A4E' : '#1D2B3A'}
              strokeWidth="2.4"
            />
            <circle
              cx="61.5"
              cy="32"
              r="8.2"
              fill="none"
              stroke={level === 6 ? '#C99A4E' : '#1D2B3A'}
              strokeWidth="2.4"
            />
            <line
              x1="46.2"
              y1="32"
              x2="53.3"
              y2="32"
              stroke={level === 6 ? '#C99A4E' : '#1D2B3A'}
              strokeWidth="2.4"
            />

            {/* Minimal gold scholar crown on Level 6 */}
            {level === 6 && (
              <path
                d="M38 14 L35 3 L45 9 L50 1 L55 9 L65 3 L62 14 Z"
                fill="#C99A4E"
                stroke="#1D2B3A"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            )}
          </svg>
        )}
      </div>
      <span
        className={`mt-2 font-mono text-[9.5px] uppercase tracking-[0.14em] ${
          level === 6
            ? 'text-[#B48536] font-semibold'
            : level === 3
              ? 'text-[#344E4C] font-medium'
              : 'text-[#6E777F]'
        }`}
      >
        Lvl 0{level}
      </span>
    </div>
  );
}

function NapkinStamp({ state }: { state: 'done' | 'skip' | 'today' }) {
  if (state === 'today') {
    return (
      <div
        title="Today — 42 / 60 min active study"
        className="w-8 h-8 border border-dashed border-[#1D2B3A]/45 bg-[#FFFDF6] flex items-center justify-center shrink-0"
      >
        <span className="font-mono text-[9px] font-semibold text-[#1D2B3A]">42m</span>
      </div>
    );
  }

  const isSkip = state === 'skip';
  return (
    <div
      title={isSkip ? 'Extra Napkin (Streak Skip)' : '1 Napkin Earned (1 hr active study)'}
      className={`w-8 h-8 flex items-center justify-center shrink-0 border ${
        isSkip
          ? 'bg-[#C99A4E]/22 border-[#C99A4E]'
          : 'bg-[#344E4C] border-[#344E4C]'
      }`}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="w-[18px] h-[18px]">
        {/* Crisp folded napkin icon with delicate corner fold & stitch */}
        <path
          d="M5 4 H19 V15 L14 20 H5 Z"
          fill={isSkip ? '#F3E7D2' : '#FFFDF6'}
          stroke={isSkip ? '#9A6D24' : '#FFFDF6'}
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <path
          d="M14 20 V15 H19"
          fill="none"
          stroke={isSkip ? '#9A6D24' : '#344E4C'}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <rect
          x="7.5"
          y="6.5"
          width="9"
          height="6"
          fill="none"
          stroke={isSkip ? '#C99A4E' : '#344E4C'}
          strokeOpacity={isSkip ? '0.9' : '0.45'}
          strokeWidth="0.9"
          strokeDasharray="2 1.5"
        />
      </svg>
    </div>
  );
}

const MINI_PAPERS = [
  { name: 'Cream Dot', bg: '#FFFDF6', border: 'rgba(29,43,58,0.2)' },
  { name: 'Warm Graph', bg: '#F8F3E7', border: 'rgba(29,43,58,0.2)' },
  { name: 'Midnight', bg: '#181D24', border: '#181D24' },
  { name: 'Blueprint', bg: '#203E56', border: '#203E56' },
  { name: 'Sage Linen', bg: '#E8EEE8', border: 'rgba(52,78,76,0.28)' },
];

export function RewardsSection() {
  return (
    <section
      id="rewards"
      aria-label="CodeNapkin rewards: Owl Evolution, Napkin Streak, and Skins & Proof"
      className="relative w-full bg-[#FFFDF6] border-t border-[#1D2B3A]/16 text-[#1D2B3A]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-[152px_1fr_1fr_1fr] items-stretch">
          {/* Left editorial gutter kicker */}
          <div className="flex lg:flex-col items-center lg:items-start justify-between pb-8 lg:pb-0 lg:pt-3 lg:pr-6">
            <div className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#6E777F]">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#344E4C]" />
              <span>Rewards</span>
            </div>
            <span className="lg:hidden font-mono text-[10px] tracking-[0.2em] text-[#6E777F]">
              I · II · III
            </span>
          </div>

          {/* 01 — OWL EVOLUTION */}
          <div className="group border-t lg:border-t-0 lg:border-l border-[#1D2B3A]/20 py-10 lg:py-0 lg:px-7 lg:min-h-[600px] flex flex-col justify-between gap-12 transition-colors duration-300 hover:bg-[#F6F1E6]/42">
            <div>
              <div className="font-sans font-bold tabular-nums text-[88px] sm:text-[116px] lg:text-[132px] leading-[0.88] tracking-[-0.055em] text-[#1D2B3A] transition-colors duration-300 group-hover:text-[#344E4C]">
                01
              </div>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E777F]">
                Owl Evolution
              </p>
            </div>

            {/* Live miniature Owl Evolution trio */}
            <div className="space-y-3.5 max-w-[310px] py-2">
              <div className="flex items-center justify-between gap-2">
                <MiniOwl level={1} />
                <ArrowRight className="w-4 h-4 text-[#1D2B3A]/30 -mt-5 shrink-0" />
                <MiniOwl level={3} />
                <ArrowRight className="w-4 h-4 text-[#1D2B3A]/30 -mt-5 shrink-0" />
                <MiniOwl level={6} />
              </div>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#6E777F] text-center">
                5 Units · Or 15 Napkins · +1 Tier
              </p>
            </div>

            <ul className="space-y-1.5 font-sans text-[15px] sm:text-[16px] leading-[1.45] tracking-[0.01em] uppercase text-[#1D2B3A]">
              <li>Every 5 Units Completed</li>
              <li>Or 15-Day Napkin Streak</li>
              <li>6 Owl Transformations</li>
              <li>Master Halo &amp; Gold Trim</li>
            </ul>
          </div>

          {/* 02 — NAPKIN STREAK */}
          <div className="group border-t lg:border-t-0 lg:border-l border-[#1D2B3A]/20 py-10 lg:py-0 lg:px-7 lg:min-h-[600px] flex flex-col justify-between gap-12 transition-colors duration-300 hover:bg-[#F6F1E6]/42">
            <div>
              <div className="font-sans font-bold tabular-nums text-[88px] sm:text-[116px] lg:text-[132px] leading-[0.88] tracking-[-0.055em] text-[#1D2B3A] transition-colors duration-300 group-hover:text-[#344E4C]">
                02
              </div>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E777F]">
                Napkin Streak
              </p>
            </div>

            {/* Live miniature 7-day Napkin stamps + 0 -> 60m folding progress bar */}
            <div className="space-y-5 max-w-[330px] py-2">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.14em]">
                  <span className="text-[#344E4C] font-semibold">14 Napkins · 1 Hr / Day</span>
                  <span className="text-[#B48536] font-medium">1× Skip</span>
                </div>
                <div className="flex items-center gap-2">
                  {(['done', 'done', 'skip', 'done', 'done', 'done', 'today'] as const).map(
                    (state, i) => (
                      <NapkinStamp key={i} state={state} />
                    )
                  )}
                </div>
              </div>

              {/* 0 -> 60 min active study "Folding Today's Napkin" bar */}
              <div className="border border-[#1D2B3A]/16 bg-[#F6F1E6]/65 px-3.5 py-3 space-y-2">
                <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em]">
                  <span className="text-[#1D2B3A] font-semibold">Folding Today&apos;s Napkin</span>
                  <span className="inline-flex items-center gap-1 text-[#344E4C]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#344E4C]" />
                    <span>Active</span>
                  </span>
                </div>
                <div className="relative h-1.5 w-full bg-[#1D2B3A]/12">
                  <div className="h-full w-[70%] bg-[#344E4C]" />
                </div>
                <div className="flex items-center justify-between font-mono text-[8.5px] text-[#6E777F]">
                  <span>0m</span>
                  <span>15m</span>
                  <span>30m</span>
                  <span className="text-[#1D2B3A] font-semibold">45m</span>
                  <span>60m</span>
                </div>
              </div>
            </div>

            <ul className="space-y-1.5 font-sans text-[15px] sm:text-[16px] leading-[1.45] tracking-[0.01em] uppercase text-[#1D2B3A]">
              <li>Streak Counted In Napkins</li>
              <li>1 Hr Active Study = 1 Napkin</li>
              <li>0 → 60 Min Folding Bar</li>
              <li>15-Day Extra Napkin Skip</li>
              <li>11 Language Wax Seals</li>
              <li>Quiet Discovery Badges</li>
            </ul>
          </div>

          {/* 03 — SKINS & PROOF */}
          <div className="group border-t lg:border-t-0 lg:border-l lg:border-r border-[#1D2B3A]/20 py-10 lg:py-0 lg:px-7 lg:min-h-[600px] flex flex-col justify-between gap-12 transition-colors duration-300 hover:bg-[#F6F1E6]/42">
            <div>
              <div className="flex items-start justify-between">
                <div className="font-sans font-bold tabular-nums text-[88px] sm:text-[116px] lg:text-[132px] leading-[0.88] tracking-[-0.055em] text-[#1D2B3A] transition-colors duration-300 group-hover:text-[#344E4C]">
                  03
                </div>
                <span className="hidden lg:inline font-mono text-[10px] tracking-[0.24em] text-[#6E777F] pt-3">
                  I&nbsp;II&nbsp;III
                </span>
              </div>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E777F]">
                Skins &amp; Proof
              </p>
            </div>

            {/* Live miniature Paper Skins & Certificate preview */}
            <div className="space-y-4 max-w-[310px] py-2">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  {MINI_PAPERS.map((p) => (
                    <div
                      key={p.name}
                      title={p.name}
                      style={{
                        backgroundColor: p.bg,
                        borderColor: p.border,
                      }}
                      className="w-9 h-9 border shrink-0 transition-transform duration-200 hover:-translate-y-0.5"
                    />
                  ))}
                </div>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#6E777F]">
                  5 Paper Skins · 4 Fabrics
                </p>
              </div>

              <div className="border border-[#1D2B3A]/85 bg-[#FFFDF6] p-1">
                <div className="border border-[#1D2B3A]/20 px-4 py-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-[#344E4C] font-semibold">
                      CodeNapkin · Complete
                    </p>
                    <p className="mt-1 font-display-serif text-[18px] leading-tight text-[#1D2B3A]">
                      Java Foundations
                    </p>
                    <p className="mt-1 font-mono text-[8.5px] text-[#6E777F]">
                      14 Chapters · 14 Napkins
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#344E4C] flex items-center justify-center shrink-0 ring-1 ring-inset ring-[#E8C884]/70">
                    <img
                      src="/brand/codenapkin-owl-note.png"
                      alt="CodeNapkin Seal"
                      width={26}
                      height={26}
                      className="w-6 h-6 object-contain select-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <ul className="space-y-1.5 font-sans text-[15px] sm:text-[16px] leading-[1.45] tracking-[0.01em] uppercase text-[#1D2B3A]">
                <li>5 Notebook Paper Skins</li>
                <li>4 Stitched Napkin Fabrics</li>
                <li>Signed Track Certificate</li>
                <li>LinkedIn / GitHub Share Card</li>
              </ul>

              <Link
                href="/beginner"
                className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#344E4C] hover:text-[#1D2B3A] transition-colors pt-1"
              >
                <span>Start earning napkins</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
