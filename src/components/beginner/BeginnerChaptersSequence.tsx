'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  HelpCircle,
  PanelRightOpen,
  Play,
  PlayCircle,
  Trophy,
} from 'lucide-react';
import { TechLogo } from '@/components/TechLogos';
import {
  ChapterSubTopic,
  type CourseLanguageId,
  type CourseModule,
  type CourseTrackMeta,
  getCourseModules,
  getCourseTrackMeta,
} from '@/data/beginnerCurriculum';
import {
  ExecutionResult,
  runBeginnerCode,
  runJavaScriptSnippet,
} from '@/lib/beginnerRunner';

interface BeginnerChaptersSequenceProps {
  language: CourseLanguageId;
  selectedModuleId: string;
  selectedSubTopicId: string;
  reviewedSubTopics?: string[];
  fullViewModuleId: string | null;
  onSelectModule: (moduleId: string) => void;
  onSelectSubTopic: (subTopicId: string) => void;
  onToggleSubTopicReviewed?: (subTopicId: string) => void;
  onOpenFullChapter: (moduleId: string) => void;
  onCloseFullChapter: () => void;
  completedCheckpoints: string[];
  solvedProblems: string[];
  onCompleteCheckpoint: (checkpointId: string) => void;
  onOpenVideos: (moduleId: string) => void;
  onOpenCompiler: (code: string, title: string, topicId: string) => void;
  onOpenProblem: (problemId: string) => void;
}

export function BeginnerChaptersSequence({
  language,
  selectedModuleId,
  selectedSubTopicId,
  reviewedSubTopics = [],
  fullViewModuleId,
  onSelectModule,
  onSelectSubTopic,
  onToggleSubTopicReviewed,
  onOpenFullChapter,
  onCloseFullChapter,
  completedCheckpoints,
  solvedProblems,
  onCompleteCheckpoint,
  onOpenVideos,
  onOpenCompiler,
  onOpenProblem,
}: BeginnerChaptersSequenceProps) {
  const modules = getCourseModules(language);
  const meta = getCourseTrackMeta(language);

  const activeModule: CourseModule =
    modules.find((m) => m.id === selectedModuleId) || modules[0];

  const fullModule: CourseModule | null = fullViewModuleId
    ? modules.find((m) => m.id === fullViewModuleId) || null
    : null;

  const [telemetryOpen, setTelemetryOpen] = useState(true);
  const [openSubIds, setOpenSubIds] = useState<string[]>(() =>
    activeModule?.subTopics[0]?.id ? [activeModule.subTopics[0].id] : []
  );

  // Sync default open lesson when switching chapters
  useEffect(() => {
    const firstId = activeModule?.subTopics[0]?.id;
    if (firstId) {
      setOpenSubIds((prev) =>
        prev.length > 0 &&
        activeModule.subTopics.some((s) => prev.includes(s.id))
          ? prev
          : [firstId]
      );
    }
  }, [activeModule]);

  const handleToggleSubAccordion = (subId: string) => {
    setOpenSubIds((prev) =>
      prev.includes(subId) ? prev.filter((id) => id !== subId) : [...prev, subId]
    );
    onSelectSubTopic(subId);
  };

  // Touch double-tap tracker so mobile/tablet double-tap opens Full Chapter view
  const lastTouchTapRef = useRef<{ moduleId: string; time: number } | null>(
    null
  );

  const handleTouchEndRow = (
    e: React.TouchEvent<HTMLDivElement>,
    moduleId: string
  ) => {
    const now = Date.now();
    const prev = lastTouchTapRef.current;
    if (prev && prev.moduleId === moduleId && now - prev.time < 320) {
      e.preventDefault();
      lastTouchTapRef.current = null;
      onOpenFullChapter(moduleId);
      return;
    }
    lastTouchTapRef.current = { moduleId, time: now };
  };

  if (fullModule) {
    return (
      <FullChapterWorkspace
        language={language}
        meta={meta}
        mod={fullModule}
        selectedSubTopicId={selectedSubTopicId}
        onSelectSubTopic={onSelectSubTopic}
        onBack={onCloseFullChapter}
        completedCheckpoints={completedCheckpoints}
        solvedProblems={solvedProblems}
        onCompleteCheckpoint={onCompleteCheckpoint}
        onOpenCompiler={onOpenCompiler}
        onOpenProblem={onOpenProblem}
      />
    );
  }

  const activeIdx = Math.max(
    0,
    modules.findIndex((m) => m.id === activeModule.id)
  );
  const prevModule = activeIdx > 0 ? modules[activeIdx - 1] : null;
  const nextModule =
    activeIdx < modules.length - 1 ? modules[activeIdx + 1] : null;
  const checkpoint = activeModule.videoCheckpoints[0];
  const cpDone = activeModule.videoCheckpoints.every((cp) =>
    completedCheckpoints.includes(cp.id)
  );
  const totalSubs = activeModule.subTopics.length;
  const revCount = activeModule.subTopics.filter((s) =>
    reviewedSubTopics.includes(s.id)
  ).length;
  const shownCount = cpDone ? totalSubs : revCount;
  const masteryPct =
    totalSubs > 0 ? Math.round((shownCount / totalSubs) * 100) : 0;
  const modSolved = activeModule.problems.filter((p) =>
    solvedProblems.includes(p.id)
  ).length;

  const ringRadius = 70;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset =
    ringCircumference - (masteryPct / 100) * ringCircumference;

  return (
    <div className="w-full">
      {/* CHIRONEX-INSPIRED SPECIMEN SPLIT: Left Interactive Chapter Dossier | Right Collapse/Expand Telemetry */}
      <section
        aria-label="Active chapter interactive workspace"
        className="flex flex-col lg:flex-row lg:items-stretch gap-0"
      >
        {/* LEFT COLUMN: Editorial Header, 3-Col Hairline Metadata, < > Stepper & Interactive Lessons */}
        <div className="flex-1 min-w-0 px-4 sm:px-6 lg:px-7 pt-6 pb-8 space-y-6">
          {/* Eyebrow + Collapsed Expand Trigger */}
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[rgb(var(--cb-ink-muted-rgb))]">
              CHAPTER {activeModule.indexLabel} · {meta.shortLabel}
            </span>

            {!telemetryOpen && (
              <div className="hidden lg:flex items-center gap-2.5">
                {checkpoint && (
                  <button
                    type="button"
                    onClick={() => onOpenVideos(activeModule.id)}
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium bg-[rgba(var(--cb-orb1-rgb),0.16)] hover:bg-[rgba(var(--cb-orb1-rgb),0.26)] text-[rgb(var(--cb-ink-rgb))] transition-colors cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>{checkpoint.durationLabel}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setTelemetryOpen(true)}
                  title="Expand chapter telemetry"
                  aria-label="Expand chapter telemetry"
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium bg-[rgba(var(--cb-ink-rgb),0.06)] hover:bg-[rgba(var(--cb-ink-rgb),0.14)] text-[rgb(var(--cb-ink2-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] transition-all cursor-pointer"
                >
                  <PanelRightOpen className="w-3.5 h-3.5" />
                  <span>Expand Telemetry</span>
                </button>
              </div>
            )}
          </div>

          {/* Large Specimen Chapter Headline */}
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-medium tracking-[-0.025em] leading-[1.12] text-[rgb(var(--cb-ink-rgb))] text-balance">
              {activeModule.title}
            </h2>

            {/* 3-Column Vertical-Hairline Metadata Strip */}
            <div className="grid grid-cols-3 max-w-lg divide-x divide-[rgba(var(--cb-ink-rgb),0.14)]">
              <div className="pr-4 space-y-0.5">
                <p className="text-[11px] font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
                  Track
                </p>
                <p className="text-xs sm:text-[13px] font-medium text-[rgb(var(--cb-ink-rgb))] truncate">
                  {meta.name} Core
                </p>
              </div>
              <div className="px-4 space-y-0.5">
                <p className="text-[11px] font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
                  Duration
                </p>
                <p className="text-xs sm:text-[13px] font-medium text-[rgb(var(--cb-ink-rgb))] tabular-nums">
                  ~{activeModule.estimatedMinutes} min
                </p>
              </div>
              <div className="pl-4 space-y-0.5">
                <p className="text-[11px] font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
                  Mastery
                </p>
                <p className="text-xs sm:text-[13px] font-medium text-[rgb(var(--cb-ink-rgb))] tabular-nums">
                  {shownCount}/{totalSubs} understood
                </p>
              </div>
            </div>
          </div>

          {/* < > Stepper Arrows + Quick Chapter Index Strip + Full Chapter Action */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={!prevModule}
                  onClick={() => prevModule && onSelectModule(prevModule.id)}
                  aria-label="Previous chapter"
                  title={
                    prevModule
                      ? `Chapter ${prevModule.indexLabel}: ${prevModule.title}`
                      : 'First chapter'
                  }
                  className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                    prevModule
                      ? 'text-[rgb(var(--cb-ink2-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] hover:bg-[rgba(var(--cb-ink-rgb),0.08)] cursor-pointer'
                      : 'text-[rgb(var(--cb-ink-dim-rgb))] cursor-not-allowed'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={!nextModule}
                  onClick={() => nextModule && onSelectModule(nextModule.id)}
                  aria-label="Next chapter"
                  title={
                    nextModule
                      ? `Chapter ${nextModule.indexLabel}: ${nextModule.title}`
                      : 'Last chapter'
                  }
                  className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                    nextModule
                      ? 'text-[rgb(var(--cb-ink2-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] hover:bg-[rgba(var(--cb-ink-rgb),0.08)] cursor-pointer'
                      : 'text-[rgb(var(--cb-ink-dim-rgb))] cursor-not-allowed'
                  }`}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-1 flex-wrap">
                {modules.map((mod) => {
                  const isCurrent = mod.id === activeModule.id;
                  const isDone = mod.videoCheckpoints.every((cp) =>
                    completedCheckpoints.includes(cp.id)
                  );
                  return (
                    <button
                      key={`step-${mod.id}`}
                      type="button"
                      onClick={() => onSelectModule(mod.id)}
                      title={`Chapter ${mod.indexLabel}: ${mod.title}`}
                      className={`px-2 py-0.5 rounded-md font-mono text-[11px] tabular-nums transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-[rgba(var(--cb-orb1-rgb),0.24)] text-[rgb(var(--cb-ink-rgb))] font-semibold'
                          : isDone
                          ? 'text-[rgb(var(--cb-accent-bright-rgb))] hover:bg-[rgba(var(--cb-ink-rgb),0.06)]'
                          : 'text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] hover:bg-[rgba(var(--cb-ink-rgb),0.06)]'
                      }`}
                    >
                      {mod.indexLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenFullChapter(activeModule.id)}
              className="inline-flex items-center gap-1 text-xs font-medium text-[rgb(var(--cb-accent-bright-rgb))] hover:underline transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Open Chapter {activeModule.indexLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Thesis Summary + Subtle Mastery Line */}
          <div className="space-y-3">
            <p className="text-xs sm:text-[13.5px] text-[rgb(var(--cb-ink2-rgb))] leading-relaxed max-w-2xl">
              {activeModule.whyItMatters}
            </p>
            <div className="h-[2px] w-full bg-[rgba(var(--cb-ink-rgb),0.08)] overflow-hidden">
              <div
                className="h-full bg-[rgb(var(--cb-accent-bright-rgb))] transition-all duration-500"
                style={{ width: `${masteryPct}%` }}
              />
            </div>
          </div>

          {/* Interactive Lesson Stack (Specimen Action-Row Aesthetic + Inline Merged Concepts) */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between gap-2 pb-1">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[rgb(var(--cb-ink-muted-rgb))]">
                <BookOpen className="w-3.5 h-3.5 text-[rgb(var(--cb-ink-rgb))]" />
                <span>Lessons ({activeModule.subTopics.length})</span>
              </span>
              <span className="text-[11px] text-[rgb(var(--cb-ink-muted-rgb))]">
                Expand any lesson to review concepts
              </span>
            </div>

            <div className="divide-y divide-[rgba(var(--cb-ink-rgb),0.1)]">
              {activeModule.subTopics.map((sub: ChapterSubTopic) => {
                const isSubActive = selectedSubTopicId === sub.id;
                const isOpen = openSubIds.includes(sub.id);
                const isReviewed =
                  cpDone || reviewedSubTopics.includes(sub.id);
                return (
                  <div
                    key={sub.id}
                    className={`transition-colors ${
                      isSubActive || isOpen
                        ? 'bg-[rgba(var(--cb-card-rgb),0.65)]'
                        : 'bg-[rgba(var(--cb-card-rgb),0.22)] hover:bg-[rgba(var(--cb-card-rgb),0.45)]'
                    }`}
                  >
                    <div className="px-3.5 py-3 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => handleToggleSubAccordion(sub.id)}
                        onDoubleClick={() => onOpenFullChapter(activeModule.id)}
                        aria-expanded={isOpen}
                        className="flex items-start gap-2.5 min-w-0 flex-1 text-left cursor-pointer"
                      >
                        <ChevronDown
                          className={`w-3.5 h-3.5 shrink-0 mt-0.5 transition-transform duration-200 ${
                            isOpen
                              ? 'rotate-0 text-[rgb(var(--cb-ink-rgb))]'
                              : '-rotate-90 text-[rgb(var(--cb-ink-muted-rgb))]'
                          }`}
                        />
                        <span
                          className={`text-xs font-mono font-semibold tabular-nums pt-0.5 shrink-0 ${
                            isSubActive || isOpen
                              ? 'text-[rgb(var(--cb-ink-rgb))]'
                              : 'text-[rgb(var(--cb-ink-muted-rgb))]'
                          }`}
                        >
                          {sub.indexLabel}
                        </span>
                        <div className="min-w-0 space-y-0.5">
                          <p className="text-xs sm:text-[13px] font-medium leading-snug text-[rgb(var(--cb-ink-rgb))]">
                            {sub.title}
                          </p>
                          <p className="text-[11px] text-[rgb(var(--cb-ink-muted-rgb))] line-clamp-1">
                            {sub.coversSummary}
                          </p>
                        </div>
                      </button>

                      {/* Crisp Architectural Status Micro-Tag + Checkmark */}
                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`hidden sm:inline-flex px-2 py-0.5 text-[10px] font-medium tracking-wide ${
                            isReviewed
                              ? 'bg-[rgba(var(--cb-orb1-rgb),0.22)] text-[rgb(var(--cb-ink-rgb))]'
                              : isOpen
                              ? 'bg-[rgba(var(--cb-ink-rgb),0.1)] text-[rgb(var(--cb-ink2-rgb))]'
                              : 'bg-[rgba(var(--cb-ink-rgb),0.05)] text-[rgb(var(--cb-ink-muted-rgb))]'
                          }`}
                        >
                          {isReviewed ? 'Understood' : isOpen ? 'Active' : 'Queued'}
                        </span>

                        {onToggleSubTopicReviewed && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleSubTopicReviewed(sub.id);
                            }}
                            title={
                              isReviewed
                                ? 'Understood'
                                : 'Mark lesson understood'
                            }
                            aria-label={
                              isReviewed
                                ? 'Understood'
                                : 'Mark lesson understood'
                            }
                            className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                              isReviewed
                                ? 'bg-[rgb(var(--cb-ink-rgb))] text-[rgb(var(--cb-canvas-rgb))]'
                                : 'bg-[rgba(var(--cb-ink-rgb),0.06)] border border-[rgba(var(--cb-ink-rgb),0.16)] text-transparent hover:border-[rgba(var(--cb-ink-rgb),0.45)] hover:text-[rgba(var(--cb-ink-rgb),0.7)]'
                            }`}
                          >
                            <Check className="w-3 h-3 stroke-[3]" />
                          </button>
                        )}
                      </div>
                    </div>

                    {isOpen && sub.items.length > 0 && (
                      <ol className="px-3.5 pb-3.5 ml-[2.2rem] pl-3.5 border-l border-[rgba(var(--cb-ink-rgb),0.14)] space-y-2.5">
                        {sub.items.map((item) => (
                          <li
                            key={`${sub.id}-${item.label}`}
                            className="flex flex-col gap-0.5"
                          >
                            <span className="text-xs font-semibold leading-snug text-[rgb(var(--cb-ink-rgb))]">
                              {item.label}
                            </span>
                            <span className="text-xs text-[rgb(var(--cb-ink-muted-rgb))] leading-relaxed">
                              {item.detail}
                            </span>
                          </li>
                        ))}
                      </ol>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Footer Triggers when Right Telemetry is Collapsed */}
          {!telemetryOpen && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[rgba(var(--cb-ink-rgb),0.1)]">
              <div className="flex items-center gap-3">
                {checkpoint && (
                  <button
                    type="button"
                    onClick={() => onOpenVideos(activeModule.id)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[rgb(var(--cb-ink-rgb))] hover:text-[rgb(var(--cb-accent-bright-rgb))] transition-colors cursor-pointer"
                  >
                    <PlayCircle className="w-4 h-4" />
                    <span>Watch {checkpoint.title}</span>
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={() =>
                  onOpenCompiler(
                    activeModule.starterCode,
                    `Chapter${activeModule.indexLabel}${meta.fileExt}`,
                    activeModule.id
                  )
                }
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] transition-colors cursor-pointer"
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Open Compiler</span>
              </button>
            </div>
          )}
        </div>

        {/* RIGHT TELEMETRY DOSSIER: Flush Split Inspired by Sting System (Top) + Bell Composition (Bottom) */}
        {telemetryOpen && (
          <aside
            aria-label="Chapter video and mastery telemetry"
            className="lg:w-[350px] xl:w-[390px] shrink-0 lg:border-l lg:border-[rgba(var(--cb-ink-rgb),0.12)] flex flex-col bg-[rgba(var(--cb-card-rgb),0.26)]"
          >
            {/* UPPER MODULE: Video Session (Sting System aesthetic) */}
            <div className="p-5 space-y-3.5">
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-0.5 min-w-0">
                  <h3 className="text-[15px] font-medium text-[rgb(var(--cb-ink-rgb))] tracking-tight">
                    Video Session
                  </h3>
                  <p className="text-xs text-[rgb(var(--cb-ink-muted-rgb))] truncate">
                    {checkpoint
                      ? `${checkpoint.creator} · ${checkpoint.timeRangeLabel}`
                      : `${meta.name} Walkthrough`}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setTelemetryOpen(false)}
                  title="Collapse panel"
                  aria-label="Collapse panel"
                  className="hidden lg:flex w-7 h-7 rounded-full bg-[rgba(var(--cb-ink-rgb),0.06)] hover:bg-[rgba(var(--cb-ink-rgb),0.14)] text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] items-center justify-center transition-all cursor-pointer shrink-0"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {checkpoint && (
                <>
                  {/* Iridescent Track-Aurora Video Card */}
                  <button
                    type="button"
                    onClick={() => onOpenVideos(activeModule.id)}
                    className="group/vid relative w-full aspect-[16/10] overflow-hidden text-left p-4 flex flex-col justify-between transition-transform duration-300 cursor-pointer"
                    style={{
                      background:
                        'radial-gradient(circle at 24% 24%, rgba(var(--cb-orb1-rgb), 0.42) 0%, rgba(var(--cb-orb2-rgb), 0.28) 46%, rgba(var(--cb-canvas-rgb), 0.94) 92%)',
                    }}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-25"
                      style={{
                        backgroundImage:
                          'radial-gradient(rgba(var(--cb-ink-rgb), 0.22) 1px, transparent 1px)',
                        backgroundSize: '18px 18px',
                      }}
                    />

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[rgb(var(--cb-ink-rgb))]">
                        <PlayCircle className="w-3.5 h-3.5" />
                        <span>Clip {activeModule.indexLabel}</span>
                      </span>
                      {cpDone && (
                        <CheckCircle2 className="w-4 h-4 text-[rgb(var(--cb-ink-rgb))]" />
                      )}
                    </div>

                    <div className="relative z-10 flex items-center gap-3 my-auto py-1">
                      <span className="w-10 h-10 rounded-full bg-[rgb(var(--cb-ink-rgb))] text-[rgb(var(--cb-canvas-rgb))] group-hover/vid:scale-105 transition-transform flex items-center justify-center shrink-0 shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </span>
                      <p className="text-xs sm:text-[13px] font-semibold text-[rgb(var(--cb-ink-rgb))] leading-snug line-clamp-2">
                        {checkpoint.title}
                      </p>
                    </div>

                    {/* Crisp Floating Micro-Tags (bottom-right inspired by ref) */}
                    <div className="relative z-10 flex items-center justify-end gap-1.5">
                      <span className="px-2 py-0.5 text-[10px] font-medium bg-[rgba(var(--cb-canvas-rgb),0.72)] text-[rgb(var(--cb-ink-rgb))] backdrop-blur-sm">
                        {checkpoint.durationLabel}
                      </span>
                      <span className="px-2 py-0.5 text-[10px] font-medium bg-[rgb(var(--cb-ink-rgb))] text-[rgb(var(--cb-canvas-rgb))]">
                        {cpDone ? 'Watched' : 'Watch Clip'}
                      </span>
                    </div>
                  </button>

                  <p className="text-[11px] text-[rgb(var(--cb-ink-muted-rgb))] leading-relaxed line-clamp-2">
                    {checkpoint.keyTakeaway}
                  </p>

                  <div className="flex items-center justify-between gap-2 pt-1 text-xs">
                    <span className="text-[rgb(var(--cb-ink-muted-rgb))]">
                      Video Status
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenCompiler(
                            activeModule.starterCode,
                            `Chapter${activeModule.indexLabel}${meta.fileExt}`,
                            activeModule.id
                          )
                        }
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-[rgb(var(--cb-ink2-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] transition-colors cursor-pointer"
                      >
                        <Code2 className="w-3 h-3" />
                        <span>Starter</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onCompleteCheckpoint(checkpoint.id)}
                        className="font-semibold text-[11px] text-[rgb(var(--cb-accent-bright-rgb))] hover:underline cursor-pointer"
                      >
                        {cpDone ? 'Watched' : 'Mark Watched'}
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* LOWER MODULE: Concentric Mastery Dial (Bell Composition aesthetic) */}
            <div className="p-5 border-t border-[rgba(var(--cb-ink-rgb),0.12)] flex-1 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[15px] font-medium text-[rgb(var(--cb-ink-rgb))] tracking-tight">
                  Chapter Telemetry
                </h3>
                <button
                  type="button"
                  onClick={() => onOpenFullChapter(activeModule.id)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[rgb(var(--cb-accent-bright-rgb))] hover:underline cursor-pointer"
                >
                  <span>Full Chapter</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Luminous Concentric Dual-Ring Nebula Visual */}
              <div className="relative mx-auto w-44 h-44 flex items-center justify-center my-1">
                {/* Ambient bottom nebula crescent glow inside outer sphere */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-full opacity-80"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 82%, rgba(var(--cb-orb1-rgb), 0.45) 0%, rgba(var(--cb-orb2-rgb), 0.24) 42%, rgba(var(--cb-canvas-rgb), 0) 72%)',
                  }}
                />

                <svg
                  className="w-44 h-44 relative z-10"
                  viewBox="0 0 160 160"
                >
                  {/* Outer Orbital Track */}
                  <circle
                    cx="80"
                    cy="80"
                    r={ringRadius}
                    fill="none"
                    stroke="rgba(var(--cb-ink-rgb), 0.12)"
                    strokeWidth="1.5"
                  />
                  {/* Live Mastery Arc */}
                  <circle
                    cx="80"
                    cy="80"
                    r={ringRadius}
                    transform="rotate(-90 80 80)"
                    fill="none"
                    stroke="rgb(var(--cb-accent-bright-rgb))"
                    strokeWidth="2.5"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                    strokeLinecap="round"
                    className="transition-all duration-700 ease-out"
                  />
                  {/* Upper Inner Concentric Orbit (matching Bell Composition dual circle) */}
                  <circle
                    cx="80"
                    cy="54"
                    r="26"
                    fill="none"
                    stroke="rgba(var(--cb-ink-rgb), 0.16)"
                    strokeWidth="1"
                  />
                </svg>

                {/* Upper Inner Ring Readout (Labs / Notes centered inside top orbit) */}
                <div className="absolute top-[36px] inset-x-0 flex flex-col items-center justify-center text-center z-20 pointer-events-none">
                  <span className="text-[11px] font-medium text-[rgb(var(--cb-ink-rgb))] tabular-nums">
                    {activeModule.problems.length > 0
                      ? `${modSolved}/${activeModule.problems.length}`
                      : `${activeModule.notes.length}`}
                  </span>
                  <span className="text-[10px] text-[rgb(var(--cb-ink-muted-rgb))]">
                    {activeModule.problems.length > 0 ? 'Labs' : 'Notes'}
                  </span>
                </div>

                {/* Lower Dominant Ring Readout (Understood %) */}
                <div className="absolute bottom-[28px] inset-x-0 flex flex-col items-center justify-center text-center z-20 pointer-events-none">
                  <span className="text-lg font-medium text-[rgb(var(--cb-ink-rgb))] tabular-nums leading-tight">
                    {masteryPct}%
                  </span>
                  <span className="text-[11px] text-[rgb(var(--cb-ink2-rgb))]">
                    Mastery
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 text-[11px] text-[rgb(var(--cb-ink-muted-rgb))] pt-1">
                <span>
                  {shownCount} of {totalSubs} concepts reviewed
                </span>
                {activeModule.problems[0] && (
                  <button
                    type="button"
                    onClick={() => onOpenProblem(activeModule.problems[0].id)}
                    className="font-medium text-[rgb(var(--cb-ink2-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] transition-colors cursor-pointer"
                  >
                    Try Lab →
                  </button>
                )}
              </div>
            </div>
          </aside>
        )}
      </section>

      {/* FLUSH ALL-CHAPTERS INDEX STRIP BELOW SPECIMEN DOSSIER */}
      <section
        aria-label="All chapters index"
        className="border-t border-[rgba(var(--cb-ink-rgb),0.12)] px-4 sm:px-6 lg:px-7 py-5 space-y-2.5"
      >
        <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[rgb(var(--cb-ink-muted-rgb))]">
          All Chapters ({modules.length})
        </p>

        <div className="divide-y divide-[rgba(var(--cb-ink-rgb),0.1)]">
          {modules.map((mod) => {
            const selected = mod.id === activeModule.id;
            const modDone = mod.videoCheckpoints.every((cp) =>
              completedCheckpoints.includes(cp.id)
            );
            return (
              <div
                key={`idx-${mod.id}`}
                role="button"
                tabIndex={0}
                onClick={() => onSelectModule(mod.id)}
                onDoubleClick={() => onOpenFullChapter(mod.id)}
                onTouchEnd={(e) => handleTouchEndRow(e, mod.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    if (selected) onOpenFullChapter(mod.id);
                    else onSelectModule(mod.id);
                  } else if (e.key === ' ') {
                    e.preventDefault();
                    onSelectModule(mod.id);
                  }
                }}
                className={`px-3 py-3 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                  selected
                    ? 'bg-[rgba(var(--cb-orb1-rgb),0.14)]'
                    : 'bg-transparent hover:bg-[rgba(var(--cb-ink-rgb),0.04)]'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className={`w-7 h-7 rounded-lg font-mono text-[11px] font-semibold flex items-center justify-center shrink-0 tabular-nums ${
                      selected
                        ? 'bg-[rgb(var(--cb-ink-rgb))] text-[rgb(var(--cb-canvas-rgb))]'
                        : modDone
                        ? 'bg-[rgba(var(--cb-orb1-rgb),0.2)] text-[rgb(var(--cb-ink-rgb))]'
                        : 'bg-[rgba(var(--cb-ink-rgb),0.06)] text-[rgb(var(--cb-ink-muted-rgb))]'
                    }`}
                  >
                    {mod.indexLabel}
                  </span>
                  <div className="min-w-0">
                    <p
                      className={`text-xs sm:text-[13px] truncate ${
                        selected
                          ? 'font-semibold text-[rgb(var(--cb-ink-rgb))]'
                          : 'font-medium text-[rgb(var(--cb-ink2-rgb))]'
                      }`}
                    >
                      {mod.title}
                    </p>
                    <p className="text-[11px] text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums">
                      {mod.subTopics.length} lessons · ~{mod.estimatedMinutes} min
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {selected && (
                    <span className="hidden sm:inline-flex px-2 py-0.5 text-[10px] font-medium bg-[rgba(var(--cb-orb1-rgb),0.22)] text-[rgb(var(--cb-ink-rgb))]">
                      Viewing
                    </span>
                  )}
                  <ArrowRight className="w-3.5 h-3.5 text-[rgb(var(--cb-ink-muted-rgb))]" />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

interface FullChapterWorkspaceProps {
  language: CourseLanguageId;
  meta: CourseTrackMeta;
  mod: CourseModule;
  selectedSubTopicId: string;
  onSelectSubTopic: (subTopicId: string) => void;
  onBack: () => void;
  completedCheckpoints: string[];
  solvedProblems: string[];
  onCompleteCheckpoint: (checkpointId: string) => void;
  onOpenCompiler: (code: string, title: string, topicId: string) => void;
  onOpenProblem: (problemId: string) => void;
}

function FullChapterWorkspace({
  language,
  meta,
  mod,
  selectedSubTopicId,
  onSelectSubTopic,
  onBack,
  completedCheckpoints,
  solvedProblems,
  onCompleteCheckpoint,
  onOpenCompiler,
  onOpenProblem,
}: FullChapterWorkspaceProps) {
  const checkpoint = mod.videoCheckpoints[0];
  const cpDone = checkpoint
    ? completedCheckpoints.includes(checkpoint.id)
    : false;
  const starterFileName =
    language === 'java'
      ? `Chapter${mod.indexLabel}${meta.fileExt}`
      : `chapter_${mod.indexLabel}${meta.fileExt}`;

  const [playVideoInline, setPlayVideoInline] = useState(false);
  const [microCode, setMicroCode] = useState(
    checkpoint?.microTask.starterCode || ''
  );
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [previewHtml, setPreviewHtml] = useState<string | null>(null);
  const [showNudge, setShowNudge] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    setPlayVideoInline(false);
    setMicroCode(checkpoint?.microTask.starterCode || '');
    setResult(null);
    setPreviewHtml(null);
    setShowNudge(false);
  }, [mod.id, checkpoint]);

  const handleRunMicroTask = async () => {
    if (!checkpoint) return;
    if (meta.runnableMode === 'html-css') {
      const wrapped =
        language === 'css'
          ? `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;background:#0E0B04;color:#EFD9CA;padding:16px;}${microCode}</style></head><body><div class="card"><h2>CSS Preview</h2><p>Styled live from your editor.</p><button>Action</button></div></body></html>`
          : `<!DOCTYPE html><html><body style="font-family:sans-serif;background:#0E0B04;color:#EFD9CA;padding:16px;">${microCode}</body></html>`;
      setPreviewHtml(wrapped);
      onCompleteCheckpoint(checkpoint.id);
      return;
    }
    if (meta.runnableMode === 'notes-only') {
      onCompleteCheckpoint(checkpoint.id);
      return;
    }

    setRunning(true);
    const res =
      meta.runnableMode === 'javascript'
        ? await runJavaScriptSnippet(microCode)
        : await runBeginnerCode(
            meta.runnableMode === 'java' ? 'java' : 'python',
            microCode
          );
    setResult(res);
    setRunning(false);
    if (
      !res.error &&
      res.logs.join('\n').trim() === checkpoint.microTask.expectedOutput.trim()
    ) {
      onCompleteCheckpoint(checkpoint.id);
    }
  };

  const handleCopySnippet = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Ignore clipboard write errors silently
    }
  };

  const canRunCode =
    meta.runnableMode === 'java' ||
    meta.runnableMode === 'python' ||
    meta.runnableMode === 'javascript';

  return (
    <div className="space-y-8 pb-8">
      {/* Top Return Bar & Chapter Header */}
      <div className="rounded-2xl bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] p-6 sm:p-7 space-y-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to {meta.name} Chapters</span>
        </button>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums">
              <TechLogo id={meta.logo} className="w-5 h-5 rounded-md shrink-0" />
              <span className="text-[rgb(var(--cb-ink-rgb))] font-semibold">{meta.name}</span>
              <span aria-hidden="true">·</span>
              <span>Chapter {mod.indexLabel}</span>
              <span aria-hidden="true">·</span>
              <span>~{mod.estimatedMinutes} min</span>
            </div>

            <h1 className="font-sans text-2xl sm:text-4xl font-bold tracking-tight text-[rgb(var(--cb-ink-rgb))] leading-[1.12]">
              {mod.title}
            </h1>

            <p className="text-sm sm:text-[15px] text-[rgb(var(--cb-ink2-rgb))] leading-relaxed">
              {mod.whyItMatters}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() =>
                onOpenCompiler(mod.starterCode, starterFileName, mod.id)
              }
              className="inline-flex items-center gap-2 rounded-xl bg-[rgb(var(--cb-ink-rgb))] hover:bg-[rgb(var(--cb-ink2-rgb))] text-[rgb(var(--cb-canvas-rgb))] px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Code2 className="w-4 h-4" />
              <span>Open Starter Code</span>
            </button>

            {checkpoint && (
              <button
                type="button"
                onClick={() => onCompleteCheckpoint(checkpoint.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  cpDone
                    ? 'bg-[rgba(var(--cb-accent-rgb),0.2)] border-[rgba(var(--cb-accent-rgb),0.55)] text-[rgb(var(--cb-ink-rgb))]'
                    : 'bg-[rgb(var(--cb-elevated-rgb))] border-[rgb(var(--cb-elevated-rgb))] text-[rgb(var(--cb-ink-rgb))] hover:bg-[rgb(var(--cb-elevated-rgb))]'
                }`}
              >
                <CheckCircle2
                  className={`w-4 h-4 ${
                    cpDone ? 'text-[rgb(var(--cb-ink-rgb))]' : 'text-[rgb(var(--cb-ink-muted-rgb))]'
                  }`}
                />
                <span>{cpDone ? 'Chapter Completed' : 'Mark Complete'}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Section 1: Chapter Video & Quick Verification */}
      {checkpoint && (
        <section
          aria-label="Chapter video lesson and micro check"
          className="space-y-4"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-lg font-bold text-[rgb(var(--cb-ink-rgb))] tracking-tight">
              Video Lesson &amp; Quick Check
            </h2>
            <span className="text-xs text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums">
              {checkpoint.creator} · {checkpoint.timeRangeLabel}
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-7 rounded-2xl overflow-hidden bg-[rgb(var(--cb-canvas-rgb))] border border-[rgb(var(--cb-elevated-rgb))] aspect-video">
              {playVideoInline ? (
                <iframe
                  title={checkpoint.title}
                  src={`https://www.youtube-nocookie.com/embed/${checkpoint.youtubeId}?start=${checkpoint.startSec}&end=${checkpoint.endSec}&rel=0&autoplay=1`}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlayVideoInline(true)}
                  className="w-full h-full flex flex-col items-center justify-center gap-3.5 p-6 text-center bg-[rgb(var(--cb-canvas-rgb))] hover:bg-[#0E1310] transition-colors cursor-pointer"
                >
                  <div className="w-14 h-14 rounded-full bg-[rgb(var(--cb-ink-rgb))] text-[rgb(var(--cb-canvas-rgb))] flex items-center justify-center">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </div>
                  <div className="space-y-1 max-w-md">
                    <p className="text-sm font-semibold text-[rgb(var(--cb-ink-rgb))]">
                      {checkpoint.title}
                    </p>
                    <p className="text-xs text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums">
                      {checkpoint.durationLabel} · {checkpoint.timeRangeLabel}
                    </p>
                  </div>
                </button>
              )}
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] p-5 flex flex-col justify-between gap-3.5">
              <div className="space-y-2.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[rgb(var(--cb-ink-muted-rgb))]">
                  {meta.runnableMode === 'html-css'
                    ? 'Live Markup Check'
                    : meta.runnableMode === 'notes-only'
                    ? 'Guided Code Study'
                    : 'Quick Verification'}
                </p>
                <p className="text-xs sm:text-sm text-[rgb(var(--cb-ink-rgb))] leading-relaxed">
                  {checkpoint.microTask.prompt}
                </p>
                <textarea
                  value={microCode}
                  onChange={(e) => setMicroCode(e.target.value)}
                  spellCheck={false}
                  rows={6}
                  aria-label="Chapter micro task code editor"
                  className="w-full rounded-xl bg-[rgb(var(--cb-canvas-rgb))] border border-[rgb(var(--cb-elevated-rgb))] p-3 font-mono text-xs text-[rgb(var(--cb-ink-rgb))] leading-relaxed focus:outline-none focus:border-[rgba(var(--cb-ink-rgb),0.45)] resize-none"
                />
              </div>

              <div className="space-y-2.5">
                {showNudge && (
                  <p className="rounded-xl bg-amber-500/10 border border-amber-500/25 px-3 py-2 text-xs text-amber-200 leading-relaxed">
                    {checkpoint.microTask.nudge}
                  </p>
                )}

                {previewHtml && (
                  <iframe
                    title="HTML CSS Live Check Preview"
                    sandbox=""
                    srcDoc={previewHtml}
                    className="w-full h-24 rounded-xl bg-[rgb(var(--cb-canvas-rgb))] border border-[rgb(var(--cb-elevated-rgb))]"
                  />
                )}

                {canRunCode && result && (
                  <p
                    className={`rounded-xl px-3 py-2 text-xs font-mono ${
                      result.error
                        ? 'bg-rose-500/10 border border-rose-500/25 text-rose-200'
                        : 'bg-[rgb(var(--cb-canvas-rgb))] border border-[rgb(var(--cb-elevated-rgb))] text-[rgb(var(--cb-ink-rgb))]'
                    }`}
                  >
                    {result.error
                      ? result.error.plainEnglish
                      : `Output: ${result.logs.join(' | ')} (expected ${checkpoint.microTask.expectedOutput})`}
                  </p>
                )}

                <div className="flex items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowNudge((p) => !p)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>{showNudge ? 'Hide Hint' : 'Hint'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleRunMicroTask}
                    disabled={running}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[rgb(var(--cb-ink-rgb))] hover:bg-[rgb(var(--cb-ink2-rgb))] disabled:opacity-60 text-[rgb(var(--cb-canvas-rgb))] px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {canRunCode ? (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>{running ? 'Running...' : 'Run Check'}</span>
                      </>
                    ) : meta.runnableMode === 'html-css' ? (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Render Preview</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Mark Verified</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Section 2: All Lessons Covered in This Chapter */}
      <section
        aria-label="Lessons covered in this chapter"
        className="space-y-4"
      >
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-lg font-bold text-[rgb(var(--cb-ink-rgb))] tracking-tight">
            Lessons Covered
          </h2>
          <span className="text-xs text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums">
            {mod.subTopics.length} lessons
          </span>
        </div>

        <div className="space-y-3.5">
          {mod.subTopics.map((sub) => {
            const focused = selectedSubTopicId === sub.id;
            return (
              <article
                key={sub.id}
                onClick={() => onSelectSubTopic(sub.id)}
                className={`rounded-2xl bg-[rgb(var(--cb-card-rgb))] border p-5 sm:p-6 space-y-4 transition-colors cursor-pointer ${
                  focused
                    ? 'border-[rgba(var(--cb-ink-rgb),0.5)] ring-1 ring-[rgba(var(--cb-ink-rgb),0.2)]'
                    : 'border-[rgb(var(--cb-elevated-rgb))] hover:border-[rgb(var(--cb-elevated-rgb))]'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums">
                      Lesson {sub.indexLabel} · {sub.coversSummary}
                    </p>
                    <h3 className="text-base sm:text-lg font-bold text-[rgb(var(--cb-ink-rgb))]">
                      {sub.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCopySnippet(sub.id, sub.codeExample);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[rgb(var(--cb-elevated-rgb))] hover:bg-[rgb(var(--cb-elevated-rgb))] border border-[rgb(var(--cb-elevated-rgb))] text-xs font-medium text-[rgb(var(--cb-ink-rgb))] transition-colors cursor-pointer"
                    >
                      {copiedId === sub.id ? (
                        <Check className="w-3.5 h-3.5 text-[rgb(var(--cb-ink-rgb))]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-[rgb(var(--cb-ink-muted-rgb))]" />
                      )}
                      <span>{copiedId === sub.id ? 'Copied' : 'Copy'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenCompiler(
                          sub.codeExample,
                          `${sub.indexLabel} ${sub.title}`,
                          mod.id
                        );
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[rgb(var(--cb-ink-rgb))] hover:bg-[rgb(var(--cb-ink2-rgb))] text-xs font-semibold text-[rgb(var(--cb-canvas-rgb))] transition-colors cursor-pointer"
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      <span>Open Code</span>
                    </button>
                  </div>
                </div>

                <p className="text-sm text-[rgb(var(--cb-ink2-rgb))] leading-relaxed max-w-3xl">
                  {sub.explanation}
                </p>

                <pre className="rounded-xl bg-[rgb(var(--cb-canvas-rgb))] border border-[rgb(var(--cb-elevated-rgb))] p-4 font-mono text-xs text-[rgb(var(--cb-ink-rgb))] overflow-x-auto leading-relaxed">
                  <code>{sub.codeExample}</code>
                </pre>

                <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-amber-200 leading-relaxed">
                  <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>{sub.watchOut}</span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Section 3: Chapter Practice Labs & Drills (shown when problems exist) */}
      {(mod.problems.length > 0 || mod.externalDrills.length > 0) && (
        <section aria-label="Chapter coding labs" className="space-y-4">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-lg font-bold text-[rgb(var(--cb-ink-rgb))] tracking-tight">
              Chapter {mod.indexLabel} Practice Labs
            </h2>
            <span className="text-xs text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums">
              {mod.problems.filter((p) => solvedProblems.includes(p.id)).length}
              /{mod.problems.length} solved
            </span>
          </div>

          <div className="space-y-2.5">
            {mod.problems.map((prob) => {
              const solved = solvedProblems.includes(prob.id);
              return (
                <div
                  key={prob.id}
                  className="p-4 sm:p-5 rounded-2xl bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] hover:border-[rgb(var(--cb-elevated-rgb))] flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[rgb(var(--cb-ink-muted-rgb))]">
                      <span
                        className={
                          prob.difficulty === 'Easy'
                            ? 'text-[rgb(var(--cb-ink-rgb))] font-semibold'
                            : prob.difficulty === 'Medium'
                            ? 'text-amber-400 font-semibold'
                            : 'text-rose-400 font-semibold'
                        }
                      >
                        {prob.difficulty}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{prob.tests.length} auto-graded tests</span>
                      {solved && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[rgb(var(--cb-ink-rgb))] font-semibold">
                            Passed
                          </span>
                        </>
                      )}
                    </div>
                    <p className="text-sm sm:text-base font-semibold text-[rgb(var(--cb-ink-rgb))]">
                      {prob.title}
                    </p>
                    <p className="text-xs text-[rgb(var(--cb-ink-muted-rgb))] line-clamp-2">
                      {prob.description.replace(/`/g, '')}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenProblem(prob.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[rgb(var(--cb-ink-rgb))] hover:bg-[rgb(var(--cb-ink2-rgb))] text-[rgb(var(--cb-canvas-rgb))] px-4 py-2 text-xs font-semibold transition-colors cursor-pointer shrink-0 self-start sm:self-center whitespace-nowrap"
                  >
                    <span>{solved ? 'Review Lab' : 'Solve Lab'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}

            {mod.externalDrills.map((drill) => (
              <a
                key={drill.id}
                href={drill.url}
                target="_blank"
                rel="noreferrer"
                className="p-4 sm:p-5 rounded-2xl bg-[rgb(var(--cb-surface-rgb))] hover:bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] hover:border-[rgb(var(--cb-elevated-rgb))] flex items-center justify-between gap-4 transition-colors"
              >
                <div className="space-y-0.5 min-w-0">
                  <p className="text-xs text-[rgb(var(--cb-ink-muted-rgb))]">
                    <span className="text-[rgb(var(--cb-ink-rgb))] font-semibold">
                      {drill.platform}
                    </span>{' '}
                    · {drill.difficulty}
                  </p>
                  <p className="text-sm font-semibold text-[rgb(var(--cb-ink-rgb))] truncate">
                    {drill.title}
                  </p>
                  <p className="text-xs text-[rgb(var(--cb-ink-muted-rgb))] truncate">
                    {drill.whyPick}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[rgb(var(--cb-ink-muted-rgb))] shrink-0" />
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
