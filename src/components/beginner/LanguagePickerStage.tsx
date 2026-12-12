'use client';

import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Play,
  PlayCircle,
} from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { TechLogo } from '@/components/TechLogos';
import {
  COURSE_TRACKS,
  type CourseLanguageId,
  getCourseModules,
  getCourseTrackMeta,
} from '@/data/beginnerCurriculum';

export type LanguageEntrySection =
  | 'chapters'
  | 'videos'
  | 'notes'
  | 'compiler'
  | 'practice'
  | 'planner';

interface LanguagePickerStageProps {
  completedCheckpoints: string[];
  solvedProblems: string[];
  onSelectLanguage: (
    lang: CourseLanguageId,
    section?: LanguageEntrySection,
    moduleId?: string
  ) => void;
}

export function LanguagePickerStage({
  completedCheckpoints,
  onSelectLanguage,
}: LanguagePickerStageProps) {
  const [roadmapLang, setRoadmapLang] = useState<CourseLanguageId>('python');
  const [directoryFilter, setDirectoryFilter] = useState<
    'all' | CourseLanguageId
  >('all');

  const roadmapMeta = useMemo(
    () => getCourseTrackMeta(roadmapLang),
    [roadmapLang]
  );

  const roadmapModules = useMemo(
    () => getCourseModules(roadmapLang),
    [roadmapLang]
  );

  const currentMilestoneIndex = useMemo(() => {
    const idx = roadmapModules.findIndex(
      (m) =>
        !m.videoCheckpoints.every((cp) => completedCheckpoints.includes(cp.id))
    );
    return idx === -1 ? Math.max(0, roadmapModules.length - 1) : idx;
  }, [roadmapModules, completedCheckpoints]);

  const roadmapCompletedCount = useMemo(
    () =>
      roadmapModules.filter((m) =>
        m.videoCheckpoints.every((cp) => completedCheckpoints.includes(cp.id))
      ).length,
    [roadmapModules, completedCheckpoints]
  );

  const displayedTracks = useMemo(
    () =>
      directoryFilter === 'all'
        ? COURSE_TRACKS
        : COURSE_TRACKS.filter((t) => t.id === directoryFilter),
    [directoryFilter]
  );

  return (
    <div className="space-y-10">
      {/* Editorial Studio Header */}
      <ScrollReveal distancePx={14}>
        <section className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-[#8A909A]">
            CodexBase · Guided Learning Studio
          </p>
          <h1 className="font-sans text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-[#F5F6F8] leading-[1.15] text-balance">
            Pick a language, learn in sequence.
          </h1>
          <p className="text-sm text-[#8A909A] leading-relaxed">
            Follow structured chapters, timestamped video lessons, clear notes,
            and interactive browser exercises across 9 core technologies.
          </p>
        </section>
      </ScrollReveal>

      {/* LANGUAGE SELECTOR + ROADMAPS — Milestone Progression */}
      <ScrollReveal delayMs={25} distancePx={14}>
        <div className="space-y-4">
          {/* Segmented Technology Selector */}
          <div className="flex items-center">
            <div
              role="group"
              aria-label="Select roadmap technology"
              className="inline-flex items-center flex-wrap gap-1 p-1 rounded-xl bg-[#040406] border border-[#1E1E26] max-w-full"
            >
              {COURSE_TRACKS.map((track) => {
                const active = roadmapLang === track.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => setRoadmapLang(track.id)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#13131A] text-[#F5F6F8] font-semibold border border-[#2B2B36]'
                        : 'text-[#8A909A] font-medium hover:text-[#F5F6F8] border border-transparent'
                    }`}
                  >
                    <TechLogo id={track.logo} className="w-4 h-4 rounded-sm" />
                    <span>{track.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <section
            aria-label="Learning roadmap"
            className="rounded-2xl bg-[#0B0B0F] border border-[#1E1E26] p-5 sm:p-6 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <h2 className="text-base sm:text-lg font-semibold text-[#F5F6F8] tracking-tight">
                  {roadmapMeta.name} Roadmap
                </h2>
                <span className="text-xs font-medium text-[#8A909A] tabular-nums">
                  · {roadmapCompletedCount}/{roadmapModules.length} chapters
                  completed
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  onSelectLanguage(
                    roadmapLang,
                    'chapters',
                    roadmapModules[currentMilestoneIndex]?.id
                  )
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Open {roadmapMeta.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {roadmapModules.map((mod, idx) => {
                const done = mod.videoCheckpoints.every((cp) =>
                  completedCheckpoints.includes(cp.id)
                );
                const isCurrent = idx === currentMilestoneIndex && !done;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() =>
                      onSelectLanguage(roadmapLang, 'chapters', mod.id)
                    }
                    className={`group text-left rounded-xl p-3.5 border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                      done
                        ? 'bg-white/[0.08] border-white/22 hover:border-white/40'
                        : isCurrent
                        ? 'bg-[#13131A] border-white/45 ring-1 ring-[#FFFFFF]/20'
                        : 'bg-[#07070A] border-[#1E1E26] hover:bg-[#13131A] hover:border-[#2B2B36]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`w-6 h-6 rounded-full text-[11px] font-semibold flex items-center justify-center tabular-nums ${
                          done
                            ? 'bg-white text-[#040406]'
                            : isCurrent
                            ? 'bg-white text-[#040406]'
                            : 'bg-[#13131A] border border-[#1E1E26] text-[#8A909A]'
                        }`}
                      >
                        {done ? (
                          <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                        ) : (
                          idx + 1
                        )}
                      </span>

                      <span
                        className={`text-[11px] font-medium tabular-nums ${
                          done
                            ? 'text-white'
                            : isCurrent
                            ? 'text-white font-semibold'
                            : 'text-[#8A909A]'
                        }`}
                      >
                        {done
                          ? 'Done'
                          : isCurrent
                          ? 'Up next'
                          : `${mod.estimatedMinutes}m`}
                      </span>
                    </div>

                    <p className="text-xs font-semibold text-[#F5F6F8] leading-snug line-clamp-2">
                      {mod.title}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </ScrollReveal>

      {/* DEDICATED LANGUAGE SECTIONS — Chapters, Lessons & Videos Organised by Language */}
      <ScrollReveal delayMs={40} distancePx={14}>
        <section
          aria-label="Courses organized by language"
          className="space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#1E1E26] pb-4">
            <div className="space-y-1">
              <h2 className="text-lg sm:text-xl font-semibold text-[#F5F6F8] tracking-tight">
                Courses &amp; Video Tracks by Language
              </h2>
              <p className="text-xs sm:text-sm text-[#8A909A]">
                Browse each language’s dedicated chapters, ordered lessons, and
                curated video sessions.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter course sections by language"
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full pb-1 sm:pb-0"
            >
              <button
                type="button"
                onClick={() => setDirectoryFilter('all')}
                aria-pressed={directoryFilter === 'all'}
                className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  directoryFilter === 'all'
                    ? 'bg-white text-[#040406]'
                    : 'bg-[#0B0B0F] border border-[#1E1E26] text-[#8A909A] hover:text-[#F5F6F8] hover:bg-[#13131A]'
                }`}
              >
                All Technologies
              </button>
              {COURSE_TRACKS.map((track) => {
                const active = directoryFilter === track.id;
                return (
                  <button
                    key={`filter-${track.id}`}
                    type="button"
                    onClick={() => setDirectoryFilter(track.id)}
                    aria-pressed={active}
                    className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-white text-[#040406]'
                        : 'bg-[#0B0B0F] border border-[#1E1E26] text-[#8A909A] hover:text-[#F5F6F8] hover:bg-[#13131A]'
                    }`}
                  >
                    {track.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-7">
            {displayedTracks.map((track) => {
              const mods = getCourseModules(track.id);
              const totalLessons = mods.reduce(
                (s, m) => s + m.subTopics.length,
                0
              );
              const totalVideos = mods.reduce(
                (s, m) => s + m.videoCheckpoints.length,
                0
              );

              return (
                <section
                  key={track.id}
                  aria-label={`${track.name} Foundation section`}
                  className="rounded-2xl bg-[#0B0B0F] border border-[#1E1E26] overflow-hidden"
                >
                  {/* Language Header Strip */}
                  <div className="px-5 py-5 sm:px-6 sm:py-5 bg-[#0E0E14] border-b border-[#1E1E26] flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-4 min-w-0">
                      <div className="w-12 h-12 shrink-0 mt-0.5 rounded-xl bg-[#13131A] border border-[#1E1E26] p-2.5 flex items-center justify-center">
                        <TechLogo id={track.logo} className="w-full h-full" />
                      </div>
                      <div className="min-w-0 space-y-1">
                        <h3 className="text-base sm:text-lg font-semibold text-[#F5F6F8] tracking-tight truncate">
                          {track.name} Foundation
                        </h3>
                        <p className="text-xs text-[#8A909A] truncate">
                          {track.subtitle}
                          <span aria-hidden="true"> · </span>
                          <span className="tabular-nums">
                            {mods.length} Chapters · {totalLessons} Lessons ·{' '}
                            {totalVideos} Videos
                          </span>
                        </p>
                        <p className="text-xs sm:text-[13px] text-[#8A909A] leading-relaxed max-w-3xl pt-0.5">
                          {track.history}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onSelectLanguage(track.id, 'videos')}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#13131A] hover:bg-[#1E1E26] border border-white/[0.12] px-3.5 py-2 text-xs font-semibold text-[#F5F6F8] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <PlayCircle className="w-3.5 h-3.5 text-white" />
                        <span>Watch Videos</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectLanguage(track.id, 'chapters')}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-white hover:bg-[#E4E7EC] text-[#040406] px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Open Chapters</span>
                      </button>
                    </div>
                  </div>

                  {/* Chapters -> Lessons & Videos inside this Language Section */}
                  <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
                    {mods.map((mod) => {
                      const cp = mod.videoCheckpoints[0];
                      const cpDone = cp
                        ? completedCheckpoints.includes(cp.id)
                        : false;

                      return (
                        <div
                          key={mod.id}
                          className={`rounded-xl border p-4 flex flex-col justify-between gap-4 transition-colors ${
                            cpDone
                              ? 'bg-white/[0.06] border-white/20'
                              : 'bg-[#07070A] border-[#1E1E26] hover:border-[#2B2B36]'
                          }`}
                        >
                          <div className="space-y-2.5">
                            <button
                              type="button"
                              onClick={() =>
                                onSelectLanguage(track.id, 'chapters', mod.id)
                              }
                              className="w-full text-left group cursor-pointer space-y-1"
                            >
                              <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[#8A909A] tabular-nums">
                                <span>
                                  Chapter {mod.indexLabel} ·{' '}
                                  {mod.subTopics.length} lessons
                                </span>
                                <span>{mod.estimatedMinutes}m</span>
                              </div>
                              <h4 className="text-sm font-semibold text-[#F5F6F8] group-hover:text-white transition-colors leading-snug line-clamp-2">
                                {mod.title}
                              </h4>
                            </button>

                            {/* Lessons inside this Chapter */}
                            <ul className="space-y-1 border-t border-[#191922] pt-2.5">
                              {mod.subTopics.map((lesson) => (
                                <li
                                  key={lesson.id}
                                  className="text-xs text-[#C4C8D0] flex items-baseline gap-2 truncate"
                                >
                                  <span className="text-[11px] font-mono text-[#6D737E] tabular-nums shrink-0">
                                    {lesson.indexLabel}
                                  </span>
                                  <span className="truncate">
                                    {lesson.title}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Chapter Video Trigger */}
                          {cp && (
                            <button
                              type="button"
                              onClick={() =>
                                onSelectLanguage(track.id, 'videos', mod.id)
                              }
                              className="w-full rounded-xl bg-[#0B0B0F] hover:bg-[#13131A] border border-[#1E1E26] px-3 py-2 flex items-center justify-between gap-2.5 text-left transition-colors cursor-pointer group/vid"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span className="w-6 h-6 rounded-full bg-white text-[#040406] group-hover/vid:bg-[#E4E7EC] transition-colors flex items-center justify-center shrink-0">
                                  <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                                </span>
                                <div className="min-w-0">
                                  <p className="text-xs font-semibold text-[#F5F6F8] truncate">
                                    {cp.title}
                                  </p>
                                  <p className="text-[11px] text-[#8A909A] tabular-nums truncate">
                                    {cp.creator} · {cp.timeRangeLabel}
                                  </p>
                                </div>
                              </div>
                              {cpDone && (
                                <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                              )}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
