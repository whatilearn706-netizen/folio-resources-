import React from 'react';
import { Check, Bookmark, ArrowRight } from 'lucide-react';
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

        {/* Crisp SVG upgrade accessories */}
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

const MINI_SEALS = [
  { code: 'JAVA', bg: '#385E86' },
  { code: 'PY', bg: '#344E4C' },
  { code: 'HTML', bg: '#C65C3E' },
  { code: 'CSS', bg: '#345698' },
  { code: 'JS', bg: '#BA8A2A' },
];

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
      aria-label="CodeNapkin rewards: Progression, Habits & Seals, and Skins & Proof"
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

          {/* 01 — PROGRESSION */}
          <div className="group border-t lg:border-t-0 lg:border-l border-[#1D2B3A]/20 py-10 lg:py-0 lg:px-7 lg:min-h-[600px] flex flex-col justify-between gap-12 transition-colors duration-300 hover:bg-[#F6F1E6]/42">
            <div>
              <div className="font-sans font-bold tabular-nums text-[88px] sm:text-[116px] lg:text-[132px] leading-[0.88] tracking-[-0.055em] text-[#1D2B3A] transition-colors duration-300 group-hover:text-[#344E4C]">
                01
              </div>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E777F]">
                Progression
              </p>
            </div>

            {/* Live miniature Owl Evolution trio */}
            <div className="flex items-center justify-between gap-2 max-w-[310px] py-2">
              <MiniOwl level={1} />
              <ArrowRight className="w-4 h-4 text-[#1D2B3A]/30 -mt-5 shrink-0" />
              <MiniOwl level={3} />
              <ArrowRight className="w-4 h-4 text-[#1D2B3A]/30 -mt-5 shrink-0" />
              <MiniOwl level={6} />
            </div>

            <ul className="space-y-1.5 font-sans text-[15px] sm:text-[16px] leading-[1.45] tracking-[0.01em] uppercase text-[#1D2B3A]">
              <li>Owl Level-Up (Lvl 1 → 6)</li>
              <li>Wing Pencil &amp; Glasses</li>
              <li>Gold-Stitched Trim</li>
              <li>Night Owl Master Halo</li>
            </ul>
          </div>

          {/* 02 — HABITS & SEALS */}
          <div className="group border-t lg:border-t-0 lg:border-l border-[#1D2B3A]/20 py-10 lg:py-0 lg:px-7 lg:min-h-[600px] flex flex-col justify-between gap-12 transition-colors duration-300 hover:bg-[#F6F1E6]/42">
            <div>
              <div className="font-sans font-bold tabular-nums text-[88px] sm:text-[116px] lg:text-[132px] leading-[0.88] tracking-[-0.055em] text-[#1D2B3A] transition-colors duration-300 group-hover:text-[#344E4C]">
                02
              </div>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E777F]">
                Habits &amp; Seals
              </p>
            </div>

            {/* Live miniature 7-day Streak & Wax Seals preview */}
            <div className="space-y-5 max-w-[330px] py-2">
              <div className="space-y-2.5">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-[#344E4C] font-semibold">
                  14-Day Streak · 1× Freeze
                </p>
                <div className="flex items-center gap-2">
                  {(['done', 'done', 'skip', 'done', 'done', 'done', 'today'] as const).map(
                    (state, i) => (
                      <div
                        key={i}
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                          state === 'done'
                            ? 'bg-[#344E4C] text-[#FFFDF6]'
                            : state === 'skip'
                              ? 'bg-[#C99A4E] text-[#FFFDF6]'
                              : 'bg-[#FFFDF6] border border-dashed border-[#1D2B3A]/45 text-[#1D2B3A]'
                        }`}
                      >
                        {state === 'done' ? (
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        ) : state === 'skip' ? (
                          <Bookmark className="w-3.5 h-3.5 fill-current" />
                        ) : (
                          <span className="font-sans text-xs leading-none">+</span>
                        )}
                      </div>
                    )
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  {MINI_SEALS.map((seal) => (
                    <div
                      key={seal.code}
                      style={{ backgroundColor: seal.bg }}
                      className="w-11 h-11 rounded-full flex items-center justify-center ring-1 ring-inset ring-[#FFFDF6]/60 ring-offset-[-4px] shrink-0"
                    >
                      <span className="font-display-serif font-semibold text-[10px] tracking-[0.02em] text-[#FFFDF6]">
                        {seal.code}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#6E777F]">
                  5 / 11 Seals Stamped
                </p>
              </div>
            </div>

            <ul className="space-y-1.5 font-sans text-[15px] sm:text-[16px] leading-[1.45] tracking-[0.01em] uppercase text-[#1D2B3A]">
              <li>Daily Napkin Streak</li>
              <li>Bookmark Skip (Freeze)</li>
              <li>3 / 7 / 14 / 30 / 100D Stamps</li>
              <li>11 Language Wax Seals</li>
              <li>Hello World · Bug Squasher</li>
              <li>One Sitting · Night Owl</li>
              <li>Polyglot · Clean Sheet</li>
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
                      14 Chapters · 840 XP · 14D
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
                <span>Start earning rewards</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
