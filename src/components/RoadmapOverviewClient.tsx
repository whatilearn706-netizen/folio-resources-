'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Database, Layers, Lock, Smartphone } from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { TrackId, TRACKS } from '@/data/curriculum';

export function RoadmapOverviewClient() {
  const [filter, setFilter] = useState<'all' | TrackId>('all');

  const visibleTracks =
    filter === 'all' ? TRACKS : TRACKS.filter((track) => track.id === filter);

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        <section className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.1] text-[11px] font-mono text-zinc-300">
            <Layers className="w-3.5 h-3.5 text-sky-400" />
            <span>FULL 4-YEAR COMPUTER SCIENCE → MARKET-READY BLUEPRINT</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold text-white">
            The Complete 3-Tier Engineering Roadmap
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 max-w-3xl leading-relaxed">
            Every skill a Computer Science graduate learns across 4 years—restructured into three practical stages so beginners never get lost and always know what comes next.
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {(
              [
                { id: 'all', label: 'All 3 Tiers (15 Modules)' },
                { id: 'beginner', label: 'Beginner (Live)' },
                { id: 'intermediate', label: 'Intermediate (CS Years 2–3)' },
                { id: 'pro', label: 'Pro (Market-Ready)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-xl border text-xs font-medium transition-colors ${
                  filter === tab.id
                    ? 'bg-sky-400 border-sky-400 text-[#050608] font-semibold'
                    : 'bg-[#0B0D12] border-white/[0.09] text-zinc-300 hover:border-white/[0.2]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          {visibleTracks.map((track) => {
            const isLive = track.status === 'live';
            return (
              <div
                key={track.id}
                id={track.id}
                className="rounded-2xl bg-[#0B0D12] border border-white/[0.1] p-5 sm:p-7 space-y-6"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span
                        className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold border"
                        style={{
                          color: track.accentHex,
                          borderColor: `${track.accentHex}44`,
                          backgroundColor: `${track.accentHex}16`,
                        }}
                      >
                        {track.badge}
                      </span>
                      <span className="text-xs font-mono text-zinc-400">
                        {track.yearsCovered}
                      </span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-white">
                      {track.name} Track
                    </h2>
                    <p className="text-xs sm:text-sm text-zinc-300 max-w-2xl">
                      {track.description}
                    </p>
                  </div>

                  {isLive ? (
                    <Link
                      href="/tracks/beginner"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-[#050608] text-xs font-semibold shrink-0 self-start md:self-auto"
                    >
                      <span>Start Beginner Lessons</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-zinc-400 shrink-0 self-start md:self-auto">
                      <Lock className="w-3.5 h-3.5" />
                      <span>Queued After Beginner</span>
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {track.modules.map((mod) => (
                    <div
                      key={mod.id}
                      className="p-4 rounded-xl bg-[#050608] border border-white/[0.08] space-y-2.5 flex flex-col justify-between"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
                          <span>MODULE {mod.order}</span>
                          <span>~{mod.estimatedHours}h</span>
                        </div>
                        <h3 className="text-sm font-semibold text-white">{mod.title}</h3>
                        <p className="text-xs text-zinc-400 leading-relaxed">{mod.outcome}</p>
                        <div className="text-[11px] font-mono" style={{ color: track.accentHex }}>
                          {mod.csEquivalent}
                        </div>
                      </div>

                      {mod.previewTopics && (
                        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/[0.06]">
                          {mod.previewTopics.map((topic) => (
                            <span
                              key={topic}
                              className="px-2 py-0.5 rounded bg-white/[0.04] text-[10px] text-zinc-300"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                      )}

                      {mod.lessonSlugs && mod.lessonSlugs.length > 0 && (
                        <div className="pt-2 border-t border-white/[0.06]">
                          <Link
                            href={`/tracks/beginner/${mod.lessonSlugs[0]}`}
                            className="inline-flex items-center gap-1 text-xs font-medium text-sky-400 hover:text-sky-300"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Open {mod.lessonSlugs.length} live lessons →</span>
                          </Link>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07] text-xs text-zinc-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span>
                    <strong className="text-white">Tier Capstone:</strong> {track.capstoneTitle}
                  </span>
                  <span className="text-zinc-500 font-mono">
                    {track.modules.length} modules
                  </span>
                </div>
              </div>
            );
          })}
        </section>

        {/* APP-READY ARCHITECTURE NOTE */}
        <section className="rounded-2xl bg-[#0B0D12] border border-white/[0.1] p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex items-start gap-3">
            <Smartphone className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-white">
                Website First, Mobile App Ready
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                All tracks, modules, lessons, quizzes, and challenge tests live in pure JSON-serializable TypeScript files (`src/data/curriculum/`). A future React Native or Flutter app can consume the exact same curriculum without rewriting a single lesson.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Database className="w-5 h-5 text-violet-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-white">
                Cross-Device Cloud Sync Prepared
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Progress runs locally today with zero API keys. When ready to sync XP across web and mobile accounts, an owner-review SQL proposal is ready in `supabase/migrations/001_learning_progress_proposal.sql`.
              </p>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
