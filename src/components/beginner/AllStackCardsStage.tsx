'use client';

import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Flame, Play } from 'lucide-react';
import { TechLogo } from '@/components/TechLogos';
import {
  COURSE_TRACKS,
  type CourseLanguageId,
  type CourseTrackMeta,
  getCourseModules,
} from '@/data/beginnerCurriculum';

interface AllStackCardsStageProps {
  completedCheckpoints: string[];
  onSelectLanguage: (lang: CourseLanguageId) => void;
}

type TrackCategory = 'all' | 'backend' | 'web' | 'data' | 'systems';

const CATEGORY_TABS: Array<{ id: TrackCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'backend', label: 'Backend' },
  { id: 'web', label: 'Web' },
  { id: 'data', label: 'Data' },
  { id: 'systems', label: 'Systems' },
];

const TRACK_CATEGORY: Record<CourseLanguageId, Exclude<TrackCategory, 'all'>> = {
  java: 'backend',
  python: 'backend',
  html: 'web',
  css: 'web',
  javascript: 'web',
  react: 'web',
  sql: 'data',
  mysql: 'data',
  excel: 'data',
  cpp: 'systems',
  c: 'systems',
};

const TRACK_BLURB: Record<CourseLanguageId, string> = {
  java: 'Strongly typed OOP for backend systems',
  python: 'Automation, scripting and AI basics',
  html: 'Semantic structure for every web page',
  css: 'Layout, responsive design and motion',
  javascript: 'Make pages interactive with async code',
  sql: 'Query and shape relational data',
  mysql: 'Schemas, joins and real databases',
  excel: 'Formulas, lookups and data models',
  react: 'Build UIs from reusable components',
  cpp: 'Memory, speed and systems thinking',
  c: 'Pointers and the core of computing',
};

// One soft accent per language (r, g, b)
const TRACK_ACCENT: Record<CourseLanguageId, string> = {
  java: '217, 91, 56',
  python: '78, 136, 204',
  html: '227, 91, 43',
  css: '59, 151, 216',
  javascript: '224, 199, 34',
  sql: '56, 189, 248',
  mysql: '0, 155, 181',
  excel: '33, 163, 102',
  react: '97, 218, 251',
  cpp: '101, 154, 210',
  c: '92, 119, 212',
};

interface TrackStats {
  total: number;
  done: number;
  pct: number;
  nextTitle: string | null;
  nextLabel: string | null;
}

function spotlightMove(e: React.MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  el.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

function ProgressBar({ pct, accent }: { pct: number; accent: string }) {
  return (
    <div className="h-1 w-full rounded-full bg-white/[0.07] overflow-hidden">
      <div
        className="h-full rounded-full transition-[width] duration-500"
        style={{
          width: `${Math.max(pct, pct > 0 ? 4 : 0)}%`,
          backgroundColor: `rgb(${accent})`,
        }}
      />
    </div>
  );
}

export function AllStackCardsStage({
  completedCheckpoints,
  onSelectLanguage,
}: AllStackCardsStageProps) {
  const [category, setCategory] = useState<TrackCategory>('all');

  const stats = useMemo(() => {
    const map: Record<string, TrackStats> = {};
    COURSE_TRACKS.forEach((t) => {
      const mods = getCourseModules(t.id);
      const doneMods = mods.filter((m) =>
        m.videoCheckpoints.every((cp) => completedCheckpoints.includes(cp.id))
      );
      const next = mods.find(
        (m) =>
          !m.videoCheckpoints.every((cp) => completedCheckpoints.includes(cp.id))
      );
      map[t.id] = {
        total: mods.length,
        done: doneMods.length,
        pct: mods.length ? Math.round((doneMods.length / mods.length) * 100) : 0,
        nextTitle: next ? next.title : null,
        nextLabel: next ? next.indexLabel : null,
      };
    });
    return map;
  }, [completedCheckpoints]);

  // Featured track: the one in progress with the most progress, else Java
  const featured: CourseTrackMeta = useMemo(() => {
    let best: CourseTrackMeta | null = null;
    let bestPct = -1;
    COURSE_TRACKS.forEach((t) => {
      const s = stats[t.id];
      if (s && s.pct < 100 && s.pct > bestPct && s.pct > 0) {
        best = t;
        bestPct = s.pct;
      }
    });
    return best || COURSE_TRACKS[0];
  }, [stats]);

  const totals = useMemo(() => {
    let done = 0;
    let total = 0;
    COURSE_TRACKS.forEach((t) => {
      done += stats[t.id]?.done || 0;
      total += stats[t.id]?.total || 0;
    });
    return { done, total };
  }, [stats]);

  const visible = useMemo(
    () =>
      category === 'all'
        ? COURSE_TRACKS
        : COURSE_TRACKS.filter((t) => TRACK_CATEGORY[t.id] === category),
    [category]
  );

  const fStats = stats[featured.id];
  const fAccent = TRACK_ACCENT[featured.id];
  const hasProgress = (fStats?.pct || 0) > 0;

  return (
    <section
      aria-label="Choose a programming track"
      className="w-full px-4 sm:px-8 lg:px-12 py-6 lg:py-8 max-w-[1280px] mx-auto"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))] mb-1.5">
            {totals.done}/{totals.total} chapters completed
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[rgb(var(--cb-ink-rgb))]">
            What do you want to learn?
          </h1>
        </div>

        <div
          role="tablist"
          aria-label="Filter stacks by discipline"
          className="inline-flex items-center gap-1 rounded-full bg-white/[0.04] border border-white/[0.08] p-1 self-start sm:self-auto"
        >
          {CATEGORY_TABS.map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-[#111015]'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bento grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 auto-rows-[minmax(190px,auto)]">
        {/* Continue learning hero */}
        {category === 'all' && (
          <button
            type="button"
            aria-label={`Continue ${featured.name}`}
            onClick={() => onSelectLanguage(featured.id)}
            onMouseMove={spotlightMove}
            style={
              {
                '--mx': '50%',
                '--my': '30%',
                backgroundImage: `radial-gradient(520px circle at var(--mx) var(--my), rgba(${fAccent}, 0.16), transparent 60%), linear-gradient(160deg, rgba(${fAccent}, 0.10), rgba(19, 18, 23, 0) 55%)`,
              } as React.CSSProperties
            }
            className="group relative sm:col-span-2 lg:row-span-2 text-left rounded-3xl border border-white/[0.08] hover:border-white/[0.18] bg-[rgb(var(--cb-card-rgb))] p-6 sm:p-8 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-0.5 cursor-pointer min-h-[260px]"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.07] px-3 py-1 text-[11px] font-medium text-white/80">
                <Play className="w-3 h-3 fill-current" />
                {hasProgress ? 'Continue learning' : 'Start here'}
              </span>
              <TechLogo
                id={featured.logo}
                className="w-16 h-16 sm:w-24 sm:h-24 shrink-0 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"
              />
            </div>

            <div className="mt-8">
              <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white">
                {featured.name}
              </h2>
              <p className="mt-2 text-sm text-white/60 max-w-sm">
                {fStats?.nextTitle
                  ? `Up next · Chapter ${fStats.nextLabel}: ${fStats.nextTitle}`
                  : TRACK_BLURB[featured.id]}
              </p>
              <div className="mt-5 flex items-center gap-3">
                <div className="flex-1">
                  <ProgressBar pct={fStats?.pct || 0} accent={fAccent} />
                </div>
                <span className="text-xs tabular-nums text-white/60">
                  {fStats?.done || 0}/{fStats?.total || 0}
                </span>
              </div>
            </div>
          </button>
        )}

        {/* Track cards */}
        {visible.map((track) => {
          const s = stats[track.id];
          const accent = TRACK_ACCENT[track.id];
          return (
            <button
              key={track.id}
              type="button"
              aria-label={`Open ${track.name}`}
              onClick={() => onSelectLanguage(track.id)}
              onMouseMove={spotlightMove}
              style={
                {
                  '--mx': '50%',
                  '--my': '0%',
                  backgroundImage: `radial-gradient(260px circle at var(--mx) var(--my), rgba(${accent}, 0.14), transparent 70%)`,
                } as React.CSSProperties
              }
              className="group relative text-left rounded-3xl border border-white/[0.08] hover:border-white/[0.2] bg-[rgb(var(--cb-card-rgb))] p-5 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <TechLogo
                  id={track.logo}
                  className="w-11 h-11 transition-transform duration-300 group-hover:scale-110"
                />
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/[0.05] text-white/50 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              <div className="mt-6">
                <h3 className="text-xl font-semibold tracking-tight text-white">
                  {track.name}
                </h3>
                <p className="mt-1 text-xs text-white/50 line-clamp-2 min-h-[2rem]">
                  {TRACK_BLURB[track.id]}
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex-1">
                    <ProgressBar pct={s?.pct || 0} accent={accent} />
                  </div>
                  <span className="text-[11px] tabular-nums text-white/50">
                    {s?.done || 0}/{s?.total || 0}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <p className="mt-6 flex items-center gap-2 text-xs text-[rgb(var(--cb-ink-muted-rgb))]">
        <Flame className="w-3.5 h-3.5 text-[rgb(var(--cb-accent-bright-rgb))]" />
        Pick any track — videos, notes, practice and a live compiler are all
        inside.
      </p>
    </section>
  );
}
