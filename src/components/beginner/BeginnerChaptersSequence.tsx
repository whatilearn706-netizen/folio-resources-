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
  Code2,
  Copy,
  HelpCircle,
  Maximize2,
  Play,
  PlayCircle,
  Trophy,
} from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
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

  const [expandAllChapters, setExpandAllChapters] = useState(false);
  const [openSubIds, setOpenSubIds] = useState<string[]>(() =>
    activeModule?.subTopics[0]?.id ? [activeModule.subTopics[0].id] : []
  );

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

  const totalNotes = modules.reduce((s, m) => s + m.notes.length, 0);
  const totalProblems = modules.reduce((s, m) => s + m.problems.length, 0);
  const completedChapters = modules.filter((m) =>
    m.videoCheckpoints.every((cp) => completedCheckpoints.includes(cp.id))
  ).length;

  return (
    <div className="space-y-6">
      {/* ORDERED CHAPTER SEQUENCE */}
      <section aria-label="Ordered chapter sequence" className="space-y-4">
        <h2 className="text-lg sm:text-xl font-bold text-[rgb(var(--cb-ink-rgb))] tracking-tight">
          Chapters
        </h2>

        <div className="space-y-3.5">
          {modules.map((mod, idx) => {
            const selected = mod.id === activeModule.id;
            const expanded = selected || expandAllChapters;
            const checkpoint = mod.videoCheckpoints[0];
            const modCpDone = mod.videoCheckpoints.every((cp) =>
              completedCheckpoints.includes(cp.id)
            );
            const modSolved = mod.problems.filter((p) =>
              solvedProblems.includes(p.id)
            ).length;

            const cardStateClasses = selected
              ? 'bg-[rgba(var(--cb-card-rgb),0.7)]'
              : modCpDone
              ? 'bg-[rgba(var(--cb-accent-rgb),0.14)] hover:bg-[rgba(var(--cb-accent-rgb),0.2)]'
              : 'bg-[rgba(var(--cb-card-rgb),0.4)] hover:bg-[rgba(var(--cb-card-rgb),0.65)]';

            return (
              <ScrollReveal key={mod.id} delayMs={idx * 35} distancePx={10}>
                <article
                  className={`rounded-2xl transition-colors ${cardStateClasses}`}
                >
                  {/* Chapter Header Bar */}
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => onSelectModule(mod.id)}
                    onDoubleClick={() => onOpenFullChapter(mod.id)}
                    onTouchEnd={(e) => handleTouchEndRow(e, mod.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        if (selected) {
                          onOpenFullChapter(mod.id);
                        } else {
                          onSelectModule(mod.id);
                        }
                      } else if (e.key === ' ') {
                        e.preventDefault();
                        onSelectModule(mod.id);
                      }
                    }}
                    className="group px-5 sm:px-6 py-4 flex items-center justify-between gap-4 cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-4 min-w-0 flex-1">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          selected
                            ? 'bg-[rgb(var(--cb-ink-rgb))] text-[rgb(var(--cb-canvas-rgb))]'
                            : modCpDone
                            ? 'bg-[rgba(var(--cb-ink-rgb),0.12)] border border-[rgba(var(--cb-accent-rgb),0.45)] text-[rgb(var(--cb-ink-rgb))]'
                            : 'bg-[rgb(var(--cb-elevated-rgb))] border border-[rgb(var(--cb-elevated-rgb))] text-[rgb(var(--cb-ink-muted-rgb))]'
                        }`}
                      >
                        <span
                          aria-label={
                            selected
                              ? 'Currently selected chapter'
                              : `Chapter ${mod.indexLabel}`
                          }
                          className="text-xs font-mono font-bold tabular-nums"
                        >
                          {mod.indexLabel}
                        </span>
                      </div>

                      <div className="min-w-0 space-y-0.5">
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm sm:text-[15px] font-bold truncate text-[rgb(var(--cb-ink-rgb))]">
                            Chapter {mod.indexLabel}: {mod.title}
                          </h3>
                          {mod.isCapstone && (
                            <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          )}
                          {selected && (
                            <span className="hidden md:inline-block text-[11px] font-semibold text-[rgb(var(--cb-ink-rgb))] shrink-0">
                              · Current
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[rgb(var(--cb-ink-muted-rgb))] truncate tabular-nums">
                          {mod.subTopics.length} Lessons ·{' '}
                          {mod.videoCheckpoints.length} Video · ~
                          {mod.estimatedMinutes} min
                          {mod.problems.length > 0
                            ? ` · ${modSolved}/${mod.problems.length} labs`
                            : ''}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectModule(mod.id);
                          onOpenVideos(mod.id);
                        }}
                        title={`Watch Chapter ${mod.indexLabel} video`}
                        aria-label={`Watch Chapter ${mod.indexLabel} video`}
                        className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[rgb(var(--cb-elevated-rgb))] hover:bg-[rgb(var(--cb-elevated-rgb))] border border-[rgb(var(--cb-elevated-rgb))] px-3 py-1.5 text-xs font-medium text-[rgb(var(--cb-ink-rgb))] transition-colors cursor-pointer"
                      >
                        <PlayCircle className="w-3.5 h-3.5 text-[rgb(var(--cb-ink-rgb))]" />
                        <span>Video</span>
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenFullChapter(mod.id);
                        }}
                        title={`Open Chapter ${mod.indexLabel} full view`}
                        aria-label={`Open Chapter ${mod.indexLabel} full view`}
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] hover:bg-[rgb(var(--cb-elevated-rgb))] transition-colors cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </button>

                      {checkpoint && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onCompleteCheckpoint(checkpoint.id);
                          }}
                          title={modCpDone ? 'Completed' : 'Mark completed'}
                          aria-label={modCpDone ? 'Completed' : 'Mark completed'}
                          className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                            modCpDone
                              ? 'bg-[rgb(var(--cb-ink-rgb))] text-[rgb(var(--cb-canvas-rgb))]'
                              : 'text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] bg-[rgb(var(--cb-elevated-rgb))] border border-[rgb(var(--cb-elevated-rgb))] hover:border-[rgba(var(--cb-ink-rgb),0.45)]'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Expanded Lessons (with merged Outline progress & inline concept accordions) + Chapter Video */}
                  {expanded && (
                    <div className="px-5 sm:px-6 pb-6 pt-4 border-t border-[rgba(var(--cb-ink-rgb),0.1)] space-y-5">
                      {(() => {
                        const totalSubs = mod.subTopics.length;
                        const revCount = mod.subTopics.filter((s) =>
                          reviewedSubTopics.includes(s.id)
                        ).length;
                        const shownCount = modCpDone ? totalSubs : revCount;
                        const pct =
                          totalSubs > 0
                            ? Math.round((shownCount / totalSubs) * 100)
                            : 0;
                        return (
                          <div className="space-y-2.5">
                            <div className="flex items-start justify-between gap-4">
                              <p className="text-xs sm:text-sm text-[rgb(var(--cb-ink2-rgb))] leading-relaxed max-w-3xl">
                                {mod.whyItMatters}
                              </p>
                              <span className="text-xs font-semibold text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums shrink-0 pt-0.5">
                                {shownCount}/{totalSubs} lessons
                              </span>
                            </div>
                            <div className="h-1 rounded-full bg-[rgba(var(--cb-ink-rgb),0.08)] overflow-hidden">
                              <div
                                className="h-full rounded-full bg-[rgb(var(--cb-ink-rgb))] transition-all duration-300"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })()}

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        {/* Sub-Section 1: Lessons + Inline Sub-Topic Concepts Inside This Chapter */}
                        <div className="lg:col-span-7 space-y-2">
                          <div className="flex items-center justify-between gap-2 pb-1">
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[rgb(var(--cb-ink-muted-rgb))]">
                              <BookOpen className="w-3.5 h-3.5 text-[rgb(var(--cb-ink-rgb))]" />
                              <span>Lessons ({mod.subTopics.length})</span>
                            </span>
                            <button
                              type="button"
                              onClick={() => onOpenFullChapter(mod.id)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[rgb(var(--cb-ink-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] transition-colors cursor-pointer whitespace-nowrap"
                            >
                              <span>Open Chapter {mod.indexLabel}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="divide-y divide-[rgba(var(--cb-ink-rgb),0.1)]">
                            {mod.subTopics.map((sub: ChapterSubTopic) => {
                              const isSubActive = selectedSubTopicId === sub.id;
                              const isOpen = openSubIds.includes(sub.id);
                              const isReviewed =
                                modCpDone || reviewedSubTopics.includes(sub.id);
                              return (
                                <div
                                  key={sub.id}
                                  className={`transition-colors ${
                                    isSubActive || isOpen
                                      ? 'bg-[rgba(var(--cb-accent-rgb),0.09)]'
                                      : 'bg-transparent hover:bg-[rgba(var(--cb-ink-rgb),0.03)]'
                                  }`}
                                >
                                  <div className="px-2.5 py-3 flex items-start justify-between gap-3">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        onSelectModule(mod.id);
                                        handleToggleSubAccordion(sub.id);
                                      }}
                                      onDoubleClick={() =>
                                        onOpenFullChapter(mod.id)
                                      }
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
                                        <p className="text-xs sm:text-[13px] font-semibold leading-snug text-[rgb(var(--cb-ink-rgb))]">
                                          {sub.title}
                                        </p>
                                        <p className="text-xs text-[rgb(var(--cb-ink-muted-rgb))] leading-relaxed line-clamp-1">
                                          {sub.coversSummary}
                                        </p>
                                      </div>
                                    </button>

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
                                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-colors cursor-pointer ${
                                          isReviewed
                                            ? 'bg-[rgb(var(--cb-ink-rgb))] text-[rgb(var(--cb-canvas-rgb))]'
                                            : 'bg-[rgba(var(--cb-ink-rgb),0.06)] border border-[rgba(var(--cb-ink-rgb),0.15)] text-transparent hover:border-[rgba(var(--cb-ink-rgb),0.45)] hover:text-[rgba(var(--cb-ink-rgb),0.7)]'
                                        }`}
                                      >
                                        <Check className="w-3 h-3 stroke-[3]" />
                                      </button>
                                    )}
                                  </div>

                                  {isOpen && sub.items.length > 0 && (
                                    <ol className="px-2.5 pb-3.5 ml-[2.1rem] pl-3.5 border-l border-[rgba(var(--cb-ink-rgb),0.14)] space-y-2.5">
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

                        {/* Sub-Section 2: Dedicated Video(s) Inside This Chapter */}
                        <div className="lg:col-span-5 space-y-2.5">
                          <div className="flex items-center justify-between gap-2 pb-1">
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[rgb(var(--cb-ink-muted-rgb))]">
                              <PlayCircle className="w-3.5 h-3.5 text-[rgb(var(--cb-ink-rgb))]" />
                              <span>
                                Chapter Video ({mod.videoCheckpoints.length})
                              </span>
                            </span>
                            {checkpoint && (
                              <span className="text-[11px] text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums">
                                {checkpoint.durationLabel}
                              </span>
                            )}
                          </div>

                          {mod.videoCheckpoints.map((cp) => {
                            const done = completedCheckpoints.includes(cp.id);
                            return (
                              <div
                                key={cp.id}
                                className="rounded-lg overflow-hidden bg-[rgba(var(--cb-canvas-rgb),0.55)] flex flex-col justify-between"
                              >
                                <button
                                  type="button"
                                  onClick={() => {
                                    onSelectModule(mod.id);
                                    onOpenVideos(mod.id);
                                  }}
                                  className="group/vid relative aspect-video w-full overflow-hidden text-left p-4 flex flex-col justify-between bg-transparent hover:bg-[rgba(var(--cb-canvas-rgb),0.4)] transition-colors cursor-pointer"
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="text-[11px] font-medium text-[rgb(var(--cb-ink2-rgb))] tabular-nums">
                                      {cp.creator} · {cp.timeRangeLabel}
                                    </span>
                                    {done && (
                                      <CheckCircle2 className="w-4 h-4 shrink-0 text-[rgb(var(--cb-ink-rgb))]" />
                                    )}
                                  </div>

                                  <div className="flex items-center gap-3 my-auto py-2">
                                    <span className="w-11 h-11 rounded-full bg-[rgb(var(--cb-ink-rgb))] text-[rgb(var(--cb-canvas-rgb))] group-hover/vid:bg-[rgb(var(--cb-ink2-rgb))] flex items-center justify-center transition-colors shrink-0">
                                      <Play className="w-4 h-4 fill-current ml-0.5" />
                                    </span>
                                    <p className="text-xs sm:text-sm font-bold text-[rgb(var(--cb-ink-rgb))] leading-snug line-clamp-2">
                                      {cp.title}
                                    </p>
                                  </div>

                                  <p className="text-[11px] text-[rgb(var(--cb-ink-muted-rgb))] line-clamp-2">
                                    {cp.keyTakeaway}
                                  </p>
                                </button>

                                <div className="px-3.5 py-2.5 bg-transparent border-t border-[rgba(var(--cb-ink-rgb),0.1)] flex items-center justify-between gap-2">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      onSelectModule(mod.id);
                                      onOpenVideos(mod.id);
                                    }}
                                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[rgb(var(--cb-ink-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] transition-colors cursor-pointer"
                                  >
                                    <span>Watch in Video Stage</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() =>
                                      onOpenCompiler(
                                        mod.starterCode,
                                        `Chapter${mod.indexLabel}${meta.fileExt}`,
                                        mod.id
                                      )
                                    }
                                    className="inline-flex items-center gap-1 text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] transition-colors cursor-pointer"
                                  >
                                    <Code2 className="w-3.5 h-3.5" />
                                    <span>Code</span>
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              </ScrollReveal>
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
