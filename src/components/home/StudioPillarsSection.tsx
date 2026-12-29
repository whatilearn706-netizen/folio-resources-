import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface StudioPillar {
  num: string;
  title: string;
  microTag: string;
  pillText: string;
  capabilities: string[];
  description: string;
  ctaLabel: string;
  href: string;
}

const STUDIO_PILLARS: StudioPillar[] = [
  {
    num: '01',
    title: 'CHAPTERS',
    microTag: '[ WHERE YOU BEGIN ]',
    pillText: 'FROM ZERO TO FLOW',
    capabilities: [
      'Structured Roadmaps',
      'Concept Breakdown',
      'Progress Tracking',
      'Zero-Fluff Sequence',
    ],
    description:
      'Every language is broken into clear, numbered chapters built to move you from day-one syntax to real understanding without guessing what comes next.',
    ctaLabel: 'Explore chapters',
    href: '/beginner?lang=java&section=chapters',
  },
  {
    num: '02',
    title: 'VIDEOS',
    microTag: '[ WATCH IT CLICK ]',
    pillText: 'CURATED & FOCUSED',
    capabilities: [
      'Hand-Picked Lessons',
      'Topic-Matched Clips',
      'No Algorithm Noise',
      'Beginner-First Pace',
    ],
    description:
      'Instead of digging through hundreds of scattered playlists, watch one focused lesson paired directly to the chapter you are studying right now.',
    ctaLabel: 'Watch videos',
    href: '/beginner?lang=java&section=videos',
  },
  {
    num: '03',
    title: 'NOTES',
    microTag: '[ SKETCHED, NOT BLOATED ]',
    pillText: 'READ & REMEMBER',
    capabilities: [
      'Scannable Summaries',
      'Syntax Cheat Sheets',
      'Clean Code Examples',
      'Quick Revision Ready',
    ],
    description:
      'Crisp digital-napkin notes that capture only what actually matters — easy to scan before an exam, interview, or late-night project session.',
    ctaLabel: 'Open notes',
    href: '/beginner?lang=java&section=notes',
  },
  {
    num: '04',
    title: 'PRACTICE',
    microTag: '[ BUILD MUSCLE MEMORY ]',
    pillText: 'LEARN BY DOING',
    capabilities: [
      'Bite-Sized Drills',
      'Logic Challenges',
      'Hands-On Mini Projects',
      'Instant Confidence Checks',
    ],
    description:
      'Reading teaches concepts; writing builds instinct. Move straight from theory into focused problems that lock every pattern into memory.',
    ctaLabel: 'Start practicing',
    href: '/beginner?lang=java&section=practice',
  },
  {
    num: '05',
    title: 'COMPILER',
    microTag: '[ RUN ON DAY ONE ]',
    pillText: 'CODE IN SECONDS',
    capabilities: [
      'Browser-Based Runner',
      'Multi-Language Support',
      'Zero Local Setup',
      'Save & Revisit Snippets',
    ],
    description:
      'Skip broken SDK installs, PATH errors, and heavy IDEs. Write, execute, test, and tweak real code directly beside your notes in one calm tab.',
    ctaLabel: 'Launch compiler',
    href: '/beginner?lang=java&section=compiler',
  },
];

export function StudioPillarsSection() {
  return (
    <section
      id="studio-flow"
      aria-label="Inside the CodeNapkin studio: Chapters, Videos, Notes, Practice, and Compiler"
      className="relative w-full bg-[#FFFDF6] border-t border-[#1D2B3A]/12 text-[#1D2B3A]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-20 sm:pt-24 lg:pt-28 pb-24 sm:pb-28 lg:pb-32">
        {/* Editorial intro row matching Swiss-grid reference */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8 items-end pb-12 sm:pb-16">
          <div className="md:col-span-8 space-y-5">
            <p className="font-mono text-[10.5px] tracking-[0.18em] uppercase text-[#6E777F]">
              [ FIVE CONNECTED TOOLS · ONE CALM NOTEBOOK ]
            </p>
            <p className="font-sans font-normal text-[17px] sm:text-[20px] lg:text-[23px] leading-[1.42] tracking-[-0.015em] text-[#1D2B3A] max-w-[660px]">
              Our approach is built to make learning code feel clear and unhurried. Here&apos;s how every track moves you from your first idea to working code.
            </p>
          </div>

          <div className="md:col-span-4 flex md:justify-end">
            <Link
              href="/beginner"
              className="group inline-flex items-center gap-2.5 bg-[#1D2B3A] hover:bg-[#344E4C] text-[#FFFDF6] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors"
            >
              <span>Open Studio</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Stacked numbered hairline rows: 01 CHAPTERS .. 05 COMPILER */}
        <div className="border-b border-[#1D2B3A]/15">
          {STUDIO_PILLARS.map((pillar) => (
            <Link
              key={pillar.num}
              href={pillar.href}
              className="group relative block border-t border-[#1D2B3A]/15 py-10 sm:py-12 lg:py-14 px-2 sm:px-4 -mx-2 sm:-mx-4 transition-colors duration-300 hover:bg-[#EDE5D5]/38 focus-visible:outline-none focus-visible:bg-[#EDE5D5]/45"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
                {/* Col 1: Bold oversized two-digit index */}
                <div className="md:col-span-2 flex items-center justify-between md:justify-start">
                  <span className="font-sans font-semibold tabular-nums text-[32px] sm:text-[40px] lg:text-[46px] leading-[0.95] tracking-[-0.03em] text-[#1D2B3A]">
                    {pillar.num}
                  </span>
                  <span className="md:hidden inline-flex items-center rounded-full border border-[#1D2B3A]/15 bg-[#FFFDF6] px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#344E4C]">
                    {pillar.pillText}
                  </span>
                </div>

                {/* Col 2: Oversized uppercase title + bracketed micro-heading + stacked capability list */}
                <div className="md:col-span-6">
                  <h2 className="font-sans font-semibold uppercase text-[38px] sm:text-[48px] lg:text-[60px] leading-[0.92] tracking-[-0.03em] text-[#1D2B3A] transition-transform duration-300 ease-out group-hover:translate-x-1">
                    {pillar.title}
                  </h2>

                  <div className="mt-7 sm:mt-10 lg:mt-12 space-y-3">
                    <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#7A848C]">
                      {pillar.microTag}
                    </p>
                    <ul className="space-y-1 text-[13.5px] sm:text-[14px] leading-[1.6] text-[#22262B]">
                      {pillar.capabilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Col 3: Concise right-aligned description + floating hover pill tag + arrow link */}
                <div className="md:col-span-4 flex flex-col justify-between h-full gap-7 md:pt-1.5">
                  <div className="space-y-4">
                    <p className="text-[13.5px] sm:text-[14px] leading-[1.7] text-[#4E5A64] max-w-[380px]">
                      {pillar.description}
                    </p>

                    <span className="hidden md:inline-flex items-center rounded-full border border-[#1D2B3A]/14 bg-[#FFFDF6] px-3.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#344E4C] opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                      {pillar.pillText}
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#1D2B3A] group-hover:text-[#344E4C] transition-colors">
                    <span>{pillar.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
