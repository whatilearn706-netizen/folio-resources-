'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check, X } from 'lucide-react';
import { ElasticThread } from '@/components/home/ElasticThread';

interface ComparisonRow {
  category: string;
  others: string;
  codenapkin: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    category: 'Learning path',
    others: 'Random tutorials and scattered playlists',
    codenapkin: 'Structured, beginner-friendly roadmaps',
  },
  {
    category: 'Learning resources',
    others: 'Search across multiple websites',
    codenapkin: 'Chapters and videos in one place',
  },
  {
    category: 'Understanding',
    others: 'Long, overwhelming explanations',
    codenapkin: 'Simple, concise Napkin Notes',
  },
  {
    category: 'Practice',
    others: 'Find separate coding exercises',
    codenapkin: 'Practice alongside every learning chapter',
  },
  {
    category: 'Coding setup',
    others: 'Install IDEs and configure environments',
    codenapkin: 'Code directly in your browser',
  },
  {
    category: 'Doubts',
    others: 'Jump between forums and search results',
    codenapkin: 'Learn through a connected learning experience',
  },
  {
    category: 'Progress',
    others: 'Track progress manually',
    codenapkin: 'Track your learning journey',
  },
  {
    category: 'Consistency',
    others: 'Easy to lose motivation',
    codenapkin: 'Streaks, coins and rewards',
  },
  {
    category: 'Focus',
    others: 'Multiple tabs and distractions',
    codenapkin: 'One focused learning workspace',
  },
  {
    category: 'Experience',
    others: 'Learn from disconnected resources',
    codenapkin: 'Learn, understand, practise and execute together',
  },
];

export function WhyDifferentSection() {
  return (
    <section
      id="why-different"
      aria-label="Why CodeNapkin is different from other ways to learn coding"
      className="relative w-full bg-[#FFFDF6] border-t border-[#1D2B3A]/14 text-[#1D2B3A]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-16 sm:py-20 lg:py-24">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-end pb-10 sm:pb-12">
          <div className="md:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#6E777F]">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#B48536]" />
              <span>Why We Are Different</span>
            </div>

            <h2 className="font-sans font-extrabold uppercase text-[32px] sm:text-[42px] lg:text-[48px] leading-[0.98] tracking-[-0.035em] text-[#1D2B3A]">
              CodeNapkin
              <span className="text-[#845E21]"> vs. </span>
              Everyone Else
            </h2>
          </div>

          <div className="md:col-span-4 md:flex md:justify-end">
            <p className="font-sans text-[14.5px] sm:text-[15.5px] leading-[1.55] text-[#4E5A64] max-w-[340px]">
              Everything you normally juggle across ten tabs — organised into one calm, connected studio.
            </p>
          </div>
        </div>

        {/* Elastic top rule matching Chapters & Rewards */}
        <ElasticThread
          orientation="horizontal"
          color="rgba(29,43,58,0.2)"
          strokeWidth={1}
          maxDeflection={18}
          className="z-10"
        />

        {/* Desktop & Tablet Swiss Comparison Ledger */}
        <div className="hidden md:block">
          {/* Column Header Row */}
          <div className="grid grid-cols-[minmax(170px,240px)_1fr_1fr] items-stretch border-b border-[#1D2B3A]/18">
            <div className="py-4 pr-6 flex items-center font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E777F]">
              Category
            </div>
            <div className="py-4 px-6 flex items-center gap-2 border-l border-[#1D2B3A]/10 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E777F]">
              <X className="w-3.5 h-3.5 text-[#B85D43]/80" strokeWidth={2.2} />
              <span>Everyone Else</span>
            </div>
            <div className="py-4 px-6 flex items-center gap-2 border-l border-[#344E4C]/25 bg-[#F6F1E6]/80 border-t-2 border-t-[#344E4C] -mt-[1px] font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#344E4C]">
              <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#344E4C] text-[#FFFDF6]">
                <Check className="w-2.5 h-2.5" strokeWidth={3} />
              </span>
              <span>CodeNapkin</span>
            </div>
          </div>

          {/* 10 Comparison Rows */}
          <div>
            {COMPARISON_ROWS.map((row, idx) => (
              <div
                key={row.category}
                className={`group grid grid-cols-[minmax(170px,240px)_1fr_1fr] items-stretch transition-colors duration-200 hover:bg-[#F6F1E6]/35 ${
                  idx < COMPARISON_ROWS.length - 1 ? 'border-b border-[#1D2B3A]/10' : ''
                }`}
              >
                <div className="py-5 pr-6 flex items-center">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1D2B3A] group-hover:text-[#344E4C] transition-colors">
                    {row.category}
                  </span>
                </div>

                <div className="py-5 px-6 flex items-center gap-3 border-l border-[#1D2B3A]/10 text-[14.5px] leading-[1.48] text-[#6E777F]">
                  <X
                    className="w-4 h-4 text-[#B85D43]/70 shrink-0"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{row.others}</span>
                </div>

                <div className="py-5 px-6 flex items-center gap-3 border-l border-[#344E4C]/18 bg-[#F6F1E6]/55 group-hover:bg-[#EFE8D8]/75 transition-colors text-[14.5px] leading-[1.48] font-medium text-[#1D2B3A]">
                  <Check
                    className="w-4 h-4 text-[#344E4C] shrink-0"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                  <span>{row.codenapkin}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Stacked Comparison Cards */}
        <div className="md:hidden divide-y divide-[#1D2B3A]/12">
          {COMPARISON_ROWS.map((row) => (
            <div key={row.category} className="py-4 space-y-2">
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#845E21]">
                {row.category}
              </p>

              <div className="flex items-start gap-2.5 text-[13.5px] leading-[1.45] text-[#6E777F] pl-0.5">
                <X
                  className="w-3.5 h-3.5 mt-0.5 text-[#B85D43]/75 shrink-0"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
                <span>{row.others}</span>
              </div>

              <div className="flex items-start gap-2.5 bg-[#F6F1E6]/75 border-l-2 border-[#344E4C] px-3 py-2 text-[13.5px] leading-[1.45] font-medium text-[#1D2B3A]">
                <Check
                  className="w-3.5 h-3.5 mt-0.5 text-[#344E4C] shrink-0"
                  strokeWidth={2.6}
                  aria-hidden="true"
                />
                <span>{row.codenapkin}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Elastic bottom rule */}
        <ElasticThread
          orientation="horizontal"
          color="rgba(29,43,58,0.2)"
          strokeWidth={1}
          maxDeflection={18}
          className="z-10"
        />

        {/* Quiet closing strip */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E777F]">
            10 differences · <span className="text-[#1D2B3A] font-semibold">1 calm workspace</span>
          </p>

          <Link
            href="/beginner"
            className="group self-start sm:self-auto inline-flex items-center gap-2.5 bg-[#1D2B3A] hover:bg-[#344E4C] text-[#FFFDF6] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors"
          >
            <span>Start Learning Calmly</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
