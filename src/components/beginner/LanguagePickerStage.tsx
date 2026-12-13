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
          <p className="text-xs font-medium text-[#A68975]">
            CodexBase · Guided Learning Studio
          </p>
          <h1 className="font-sans text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-[#EFD9CA] leading-[1.15] text-balance">
            Pick a language, learn in sequence.
          </h1>
          <p className="text-sm text-[#A68975] leading-relaxed">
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
              className="inline-flex items-center flex-wrap gap-1 p-1 rounded-xl bg-[#0E0B04] border border-[#3D2B1F] max-w-full"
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
                        ? 'bg-[#241C0F] text-[#EFD9CA] font-semibold border border-[#543B2B]'
                        : 'text-[#A68975] font-medium hover:text-[#EFD9CA] border border-transparent'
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
            className="rounded-2xl bg-[#1C150F] border border-[#3D2B1F] p-5 sm:p-6 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <h2 className="text-base sm:text-lg font-semibold text-[#EFD9CA] tracking-tight">
                  {roadmapMeta.name} Roadmap
                </h2>
                <span className="text-xs font-medium text-[#A68975] tabular-nums">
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
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EFD9CA] hover:text-[#EFD9CA] transition-colors cursor-pointer whitespace-nowrap"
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
                        ? 'bg-[#926049]/18 border-[#926049]/45 hover:border-[#EFD9CA]/45'
                        : isCurrent
                        ? 'bg-[#241C0F] border-[#EFD9CA]/45 ring-1 ring-[#EFD9CA]/20'
                        : 'bg-[#16110B] border-[#3D2B1F] hover:bg-[#241C0F] hover:border-[#543B2B]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`w-6 h-6 rounded-full text-[11px] font-semibold flex items-center justify-center tabular-nums ${
                          done
                            ? 'bg-[#EFD9CA] text-[#0E0B04]'
                            : isCurrent
                            ? 'bg-[#EFD9CA] text-[#0E0B04]'
                            : 'bg-[#241C0F] border border-[#3D2B1F] text-[#A68975]'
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
                            ? 'text-[#EFD9CA]'
                            : isCurrent
                            ? 'text-[#EFD9CA] font-semibold'
                            : 'text-[#A68975]'
                        }`}
                      >
                        {done
                          ? 'Done'
                          : isCurrent
                          ? 'Up next'
                          : `${mod.estimatedMinutes}m`}
                      </span>
                    </div>

                    <p className="text-xs font-semibold text-[#EFD9CA] leading-snug line-clamp-2">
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
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#3D2B1F] pb-4">
            <div className="space-y-1">
              <h2 className="text-lg sm:text-xl font-semibold text-[#EFD9CA] tracking-tight">
                Courses &amp; Video Tracks by Language
              </h2>
              <p className="text-xs sm:text-sm text-[#A68975]">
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
                    ? 'bg-[#EFD9CA] text-[#0E0B04]'
                    : 'bg-[#1C150F] border border-[#3D2B1F] text-[#A68975] hover:text-[#EFD9CA] hover:bg-[#241C0F]'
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
                        ? 'bg-[#EFD9CA] text-[#0E0B04]'
                        : 'bg-[#1C150F] border border-[#3D2B1F] text-[#A68975] hover:text-[#EFD9CA] hover:bg-[#241C0F]'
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
                  className="rounded-2xl bg-[#1C150F] border border-[#3D2B1F] overflow-hidden"
                >
                  {/* Language Header Strip */}
                  <div className="px-5 py-5 sm:px-6 sm:py-5 bg-[#1C150F] border-b border-[#3D2B1F] flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-4 min-w-0">
                      <div className="w-12 h-12 shrink-0 mt-0.5 rounded-xl bg-[#241C0F] border border-[#3D2B1F] p-2.5 flex items-center justify-center">
                        <TechLogo id={track.logo} className="w-full h-full" />
                      </div>
                      <div className="min-w-0 space-y-1">
                        <h3 className="text-base sm:text-lg font-semibold text-[#EFD9CA] tracking-tight truncate">
                          {track.name} Foundation
                        </h3>
                        <p className="text-xs text-[#A68975] truncate">
                          {track.subtitle}
                          <span aria-hidden="true"> · </span>
                          <span className="tabular-nums">
                            {mods.length} Chapters · {totalLessons} Lessons ·{' '}
                            {totalVideos} Videos
                          </span>
                        </p>
                        <p className="text-xs sm:text-[13px] text-[#A68975] leading-relaxed max-w-3xl pt-0.5">
                          {track.history}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onSelectLanguage(track.id, 'videos')}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#241C0F] hover:bg-[#3D2B1F] border border-[#926049]/28 px-3.5 py-2 text-xs font-semibold text-[#EFD9CA] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <PlayCircle className="w-3.5 h-3.5 text-[#EFD9CA]" />
                        <span>Watch Videos</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectLanguage(track.id, 'chapters')}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#EFD9CA] hover:bg-[#D7BAA6] text-[#0E0B04] px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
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
                              ? 'bg-[#926049]/14 border-[#926049]/45'
                              : 'bg-[#16110B] border-[#3D2B1F] hover:border-[#543B2B]'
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
                              <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[#A68975] tabular-nums">
                                <span>
                                  Chapter {mod.indexLabel} ·{' '}
                                  {mod.subTopics.length} lessons
                                </span>
                                <span>{mod.estimatedMinutes}m</span>
                              </div>
                              <h4 className="text-sm font-semibold text-[#EFD9CA] group-hover:text-[#EFD9CA] transition-colors leading-snug line-clamp-2">
                                {mod.title}
                              </h4>
                            </button>

                            {/* Lessons inside this Chapter */}
                            <ul className="space-y-1 border-t border-[#2C2113] pt-2.5">
                              {mod.subTopics.map((lesson) => (
                                <li
                                  key={lesson.id}
                                  className="text-xs text-[#D7BAA6] flex items-baseline gap-2 truncate"
                                >
                                  <span className="text-[11px] font-mono text-[#8A6F5E] tabular-nums shrink-0">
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
                              className="w-full rounded-xl bg-[#1C150F] hover:bg-[#241C0F] border border-[#3D2B1F] px-3 py-2 flex items-center justify-between gap-2.5 text-left transition-colors cursor-pointer group/vid"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span className="w-6 h-6 rounded-full bg-[#EFD9CA] text-[#0E0B04] group-hover/vid:bg-[#D7BAA6] transition-colors flex items-center justify-center shrink-0">
                                  <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                                </span>
                                <div className="min-w-0">
                                  <p className="text-xs font-semibold text-[#EFD9CA] truncate">
                                    {cp.title}
                                  </p>
                                  <p className="text-[11px] text-[#A68975] tabular-nums truncate">
                                    {cp.creator} · {cp.timeRangeLabel}
                                  </p>
                                </div>
                              </div>
                              {cpDone && (
                                <CheckCircle2 className="w-4 h-4 text-[#EFD9CA] shrink-0" />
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
