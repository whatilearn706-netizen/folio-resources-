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
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-baseline gap-3">
            <h2 className="text-lg sm:text-xl font-bold text-[#EFD9CA] tracking-tight">
              Chapters
            </h2>
            <span className="text-xs font-medium text-[#A68975] tabular-nums">
              {completedChapters}/{modules.length} completed · {totalNotes} notes
              {totalProblems > 0 ? ` · ${totalProblems} labs` : ''}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setExpandAllChapters((prev) => !prev)}
            className="text-xs font-semibold text-[#A68975] hover:text-[#EFD9CA] transition-colors cursor-pointer"
          >
            {expandAllChapters ? 'Collapse Others' : 'Expand All Chapters'}
          </button>
        </div>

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
              ? 'bg-[#1C150F] border-[#EFD9CA]/45/60 ring-1 ring-[#EFD9CA]/20'
              : modCpDone
              ? 'bg-[#926049]/14 border-[#926049]/45 hover:border-[#EFD9CA]/40'
              : 'bg-[#1C150F] border-[#3D2B1F] hover:border-[#543B2B]';

            return (
              <ScrollReveal key={mod.id} delayMs={idx * 35} distancePx={10}>
                <article
                  className={`rounded-2xl border transition-colors ${cardStateClasses}`}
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
                            ? 'bg-[#EFD9CA] text-[#0E0B04]'
                            : modCpDone
                            ? 'bg-[#EFD9CA]/[0.12] border border-[#926049]/45 text-[#EFD9CA]'
                            : 'bg-[#241C0F] border border-[#3D2B1F] text-[#A68975]'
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
                          <h3 className="text-sm sm:text-[15px] font-bold truncate text-[#EFD9CA]">
                            Chapter {mod.indexLabel}: {mod.title}
                          </h3>
                          {mod.isCapstone && (
                            <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          )}
                          {selected && (
                            <span className="hidden md:inline-block text-[11px] font-semibold text-[#EFD9CA] shrink-0">
                              · Current
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#A68975] truncate tabular-nums">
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
                        className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#241C0F] hover:bg-[#3D2B1F] border border-[#3D2B1F] px-3 py-1.5 text-xs font-medium text-[#EFD9CA] transition-colors cursor-pointer"
                      >
                        <PlayCircle className="w-3.5 h-3.5 text-[#EFD9CA]" />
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
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#A68975] hover:text-[#EFD9CA] hover:bg-[#241C0F] transition-colors cursor-pointer"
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
                              ? 'bg-[#EFD9CA] text-[#0E0B04]'
                              : 'text-[#A68975] hover:text-[#EFD9CA] bg-[#241C0F] border border-[#3D2B1F] hover:border-[#EFD9CA]/45'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Expanded Lessons + Chapter Video Area */}
                  {expanded && (
                    <div className="px-5 sm:px-6 pb-6 pt-4 border-t border-[#3D2B1F] space-y-5">
                      <p className="text-xs sm:text-sm text-[#D7BAA6] leading-relaxed max-w-3xl">
                        {mod.whyItMatters}
                      </p>

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        {/* Sub-Section 1: Lessons Inside This Chapter */}
                        <div className="lg:col-span-7 space-y-2.5">
                          <div className="flex items-center justify-between gap-2 pb-1">
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A68975]">
                              <BookOpen className="w-3.5 h-3.5 text-[#EFD9CA]" />
                              <span>Lessons ({mod.subTopics.length})</span>
                            </span>
                            <button
                              type="button"
                              onClick={() => onOpenFullChapter(mod.id)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#EFD9CA] hover:text-[#EFD9CA] transition-colors cursor-pointer whitespace-nowrap"
                            >
                              <span>Open Chapter {mod.indexLabel}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="space-y-2">
                            {mod.subTopics.map((sub: ChapterSubTopic) => {
                              const isSubActive = selectedSubTopicId === sub.id;
                              const isReviewed = reviewedSubTopics.includes(
                                sub.id
                              );
                              return (
                                <button
                                  key={sub.id}
                                  type="button"
                                  onClick={() => {
                                    onSelectModule(mod.id);
                                    onSelectSubTopic(sub.id);
                                  }}
                                  onDoubleClick={() =>
                                    onOpenFullChapter(mod.id)
                                  }
                                  className={`w-full text-left px-4 py-3 rounded-xl border flex items-start justify-between gap-3.5 transition-colors cursor-pointer ${
                                    isSubActive
                                      ? 'bg-[#926049]/20 border-[#926049]/55 text-[#EFD9CA]'
                                      : 'bg-[#16110B] hover:bg-[#241C0F] border-[#3D2B1F] text-[#EFD9CA]'
                                  }`}
                                >
                                  <div className="flex items-start gap-2.5 min-w-0">
                                    <span
                                      className={`text-xs font-mono font-semibold tabular-nums pt-0.5 shrink-0 ${
                                        isSubActive
                                          ? 'text-[#EFD9CA]'
                                          : 'text-[#A68975]'
                                      }`}
                                    >
                                      {sub.indexLabel}
                                    </span>
                                    <div className="min-w-0 space-y-0.5">
                                      <div className="flex items-center gap-1.5">
                                        <p className="text-xs sm:text-[13px] font-semibold leading-snug text-[#EFD9CA]">
                                          {sub.title}
                                        </p>
                                        {isReviewed && (
                                          <Check className="w-3.5 h-3.5 shrink-0 text-[#EFD9CA]" />
                                        )}
                                      </div>
                                      <p className="text-xs text-[#A68975] leading-relaxed line-clamp-1">
                                        {sub.coversSummary}
                                      </p>
                                    </div>
                                  </div>

                                  <ArrowRight
                                    className={`w-3.5 h-3.5 shrink-0 mt-1 transition-opacity ${
                                      isSubActive
                                        ? 'text-[#EFD9CA] opacity-100'
                                        : 'text-[#A68975] opacity-60'
                                    }`}
                                  />
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Sub-Section 2: Dedicated Video(s) Inside This Chapter */}
                        <div className="lg:col-span-5 space-y-2.5">
                          <div className="flex items-center justify-between gap-2 pb-1">
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A68975]">
                              <PlayCircle className="w-3.5 h-3.5 text-[#EFD9CA]" />
                              <span>
                                Chapter Video ({mod.videoCheckpoints.length})
                              </span>
                            </span>
                            {checkpoint && (
                              <span className="text-[11px] text-[#A68975] tabular-nums">
                                {checkpoint.durationLabel}
                              </span>
                            )}
                          </div>

                          {mod.videoCheckpoints.map((cp) => {
                            const done = completedCheckpoints.includes(cp.id);
                            return (
                              <div
                                key={cp.id}
                                className="rounded-xl overflow-hidden border border-[#3D2B1F] bg-[#16110B] flex flex-col justify-between"
                              >
                                <button
                                  type="button"
                                  onClick={() => {
                                    onSelectModule(mod.id);
                                    onOpenVideos(mod.id);
                                  }}
                                  className="group/vid relative aspect-video w-full overflow-hidden text-left p-4 flex flex-col justify-between bg-[#0E0B04] hover:bg-[#0E1310] transition-colors cursor-pointer"
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="text-[11px] font-medium text-[#D7BAA6] tabular-nums">
                                      {cp.creator} · {cp.timeRangeLabel}
                                    </span>
                                    {done && (
                                      <CheckCircle2 className="w-4 h-4 shrink-0 text-[#EFD9CA]" />
                                    )}
                                  </div>

                                  <div className="flex items-center gap-3 my-auto py-2">
                                    <span className="w-11 h-11 rounded-full bg-[#EFD9CA] text-[#0E0B04] group-hover/vid:bg-[#D7BAA6] flex items-center justify-center transition-colors shrink-0">
                                      <Play className="w-4 h-4 fill-current ml-0.5" />
                                    </span>
                                    <p className="text-xs sm:text-sm font-bold text-[#EFD9CA] leading-snug line-clamp-2">
                                      {cp.title}
                                    </p>
                                  </div>

                                  <p className="text-[11px] text-[#A68975] line-clamp-2">
                                    {cp.keyTakeaway}
                                  </p>
                                </button>

                                <div className="px-3.5 py-2.5 bg-[#16110B] border-t border-[#3D2B1F] flex items-center justify-between gap-2">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      onSelectModule(mod.id);
                                      onOpenVideos(mod.id);
                                    }}
                                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EFD9CA] hover:text-[#EFD9CA] transition-colors cursor-pointer"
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
                                    className="inline-flex items-center gap-1 text-xs font-medium text-[#A68975] hover:text-[#EFD9CA] transition-colors cursor-pointer"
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
      <div className="rounded-2xl bg-[#1C150F] border border-[#3D2B1F] p-6 sm:p-7 space-y-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#A68975] hover:text-[#EFD9CA] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to {meta.name} Chapters</span>
        </button>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#A68975] tabular-nums">
              <TechLogo id={meta.logo} className="w-5 h-5 rounded-md shrink-0" />
              <span className="text-[#EFD9CA] font-semibold">{meta.name}</span>
              <span aria-hidden="true">·</span>
              <span>Chapter {mod.indexLabel}</span>
              <span aria-hidden="true">·</span>
              <span>~{mod.estimatedMinutes} min</span>
            </div>

            <h1 className="font-sans text-2xl sm:text-4xl font-bold tracking-tight text-[#EFD9CA] leading-[1.12]">
              {mod.title}
            </h1>

            <p className="text-sm sm:text-[15px] text-[#D7BAA6] leading-relaxed">
              {mod.whyItMatters}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() =>
                onOpenCompiler(mod.starterCode, starterFileName, mod.id)
              }
              className="inline-flex items-center gap-2 rounded-xl bg-[#EFD9CA] hover:bg-[#D7BAA6] text-[#0E0B04] px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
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
                    ? 'bg-[#926049]/20 border-[#926049]/55 text-[#EFD9CA]'
                    : 'bg-[#241C0F] border-[#3D2B1F] text-[#EFD9CA] hover:bg-[#3D2B1F]'
                }`}
              >
                <CheckCircle2
                  className={`w-4 h-4 ${
                    cpDone ? 'text-[#EFD9CA]' : 'text-[#A68975]'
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
            <h2 className="text-lg font-bold text-[#EFD9CA] tracking-tight">
              Video Lesson &amp; Quick Check
            </h2>
            <span className="text-xs text-[#A68975] tabular-nums">
              {checkpoint.creator} · {checkpoint.timeRangeLabel}
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-7 rounded-2xl overflow-hidden bg-[#0E0B04] border border-[#3D2B1F] aspect-video">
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
                  className="w-full h-full flex flex-col items-center justify-center gap-3.5 p-6 text-center bg-[#0E0B04] hover:bg-[#0E1310] transition-colors cursor-pointer"
                >
                  <div className="w-14 h-14 rounded-full bg-[#EFD9CA] text-[#0E0B04] flex items-center justify-center">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </div>
                  <div className="space-y-1 max-w-md">
                    <p className="text-sm font-semibold text-[#EFD9CA]">
                      {checkpoint.title}
                    </p>
                    <p className="text-xs text-[#A68975] tabular-nums">
                      {checkpoint.durationLabel} · {checkpoint.timeRangeLabel}
                    </p>
                  </div>
                </button>
              )}
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[#1C150F] border border-[#3D2B1F] p-5 flex flex-col justify-between gap-3.5">
              <div className="space-y-2.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A68975]">
                  {meta.runnableMode === 'html-css'
                    ? 'Live Markup Check'
                    : meta.runnableMode === 'notes-only'
                    ? 'Guided Code Study'
                    : 'Quick Verification'}
                </p>
                <p className="text-xs sm:text-sm text-[#EFD9CA] leading-relaxed">
                  {checkpoint.microTask.prompt}
                </p>
                <textarea
                  value={microCode}
                  onChange={(e) => setMicroCode(e.target.value)}
                  spellCheck={false}
                  rows={6}
                  aria-label="Chapter micro task code editor"
                  className="w-full rounded-xl bg-[#0E0B04] border border-[#3D2B1F] p-3 font-mono text-xs text-[#EFD9CA] leading-relaxed focus:outline-none focus:border-[#EFD9CA]/45 resize-none"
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
                    className="w-full h-24 rounded-xl bg-[#0E0B04] border border-[#3D2B1F]"
                  />
                )}

                {canRunCode && result && (
                  <p
                    className={`rounded-xl px-3 py-2 text-xs font-mono ${
                      result.error
                        ? 'bg-rose-500/10 border border-rose-500/25 text-rose-200'
                        : 'bg-[#0E0B04] border border-[#3D2B1F] text-[#EFD9CA]'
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
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#A68975] hover:text-[#EFD9CA] cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>{showNudge ? 'Hide Hint' : 'Hint'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleRunMicroTask}
                    disabled={running}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#EFD9CA] hover:bg-[#D7BAA6] disabled:opacity-60 text-[#0E0B04] px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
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
          <h2 className="text-lg font-bold text-[#EFD9CA] tracking-tight">
            Lessons Covered
          </h2>
          <span className="text-xs text-[#A68975] tabular-nums">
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
                className={`rounded-2xl bg-[#1C150F] border p-5 sm:p-6 space-y-4 transition-colors cursor-pointer ${
                  focused
                    ? 'border-[#EFD9CA]/45/60 ring-1 ring-[#EFD9CA]/20'
                    : 'border-[#3D2B1F] hover:border-[#543B2B]'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-[#A68975] tabular-nums">
                      Lesson {sub.indexLabel} · {sub.coversSummary}
                    </p>
                    <h3 className="text-base sm:text-lg font-bold text-[#EFD9CA]">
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
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#241C0F] hover:bg-[#3D2B1F] border border-[#3D2B1F] text-xs font-medium text-[#EFD9CA] transition-colors cursor-pointer"
                    >
                      {copiedId === sub.id ? (
                        <Check className="w-3.5 h-3.5 text-[#EFD9CA]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-[#A68975]" />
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
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EFD9CA] hover:bg-[#D7BAA6] text-xs font-semibold text-[#0E0B04] transition-colors cursor-pointer"
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      <span>Open Code</span>
                    </button>
                  </div>
                </div>

                <p className="text-sm text-[#D7BAA6] leading-relaxed max-w-3xl">
                  {sub.explanation}
                </p>

                <pre className="rounded-xl bg-[#0E0B04] border border-[#2C2113] p-4 font-mono text-xs text-[#EFD9CA] overflow-x-auto leading-relaxed">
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
            <h2 className="text-lg font-bold text-[#EFD9CA] tracking-tight">
              Chapter {mod.indexLabel} Practice Labs
            </h2>
            <span className="text-xs text-[#A68975] tabular-nums">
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
                  className="p-4 sm:p-5 rounded-2xl bg-[#1C150F] border border-[#3D2B1F] hover:border-[#543B2B] flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[#A68975]">
                      <span
                        className={
                          prob.difficulty === 'Easy'
                            ? 'text-[#EFD9CA] font-semibold'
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
                          <span className="text-[#EFD9CA] font-semibold">
                            Passed
                          </span>
                        </>
                      )}
                    </div>
                    <p className="text-sm sm:text-base font-semibold text-[#EFD9CA]">
                      {prob.title}
                    </p>
                    <p className="text-xs text-[#A68975] line-clamp-2">
                      {prob.description.replace(/`/g, '')}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenProblem(prob.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#EFD9CA] hover:bg-[#D7BAA6] text-[#0E0B04] px-4 py-2 text-xs font-semibold transition-colors cursor-pointer shrink-0 self-start sm:self-center whitespace-nowrap"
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
                className="p-4 sm:p-5 rounded-2xl bg-[#16110B] hover:bg-[#1C150F] border border-[#3D2B1F] hover:border-[#543B2B] flex items-center justify-between gap-4 transition-colors"
              >
                <div className="space-y-0.5 min-w-0">
                  <p className="text-xs text-[#A68975]">
                    <span className="text-[#EFD9CA] font-semibold">
                      {drill.platform}
                    </span>{' '}
                    · {drill.difficulty}
                  </p>
                  <p className="text-sm font-semibold text-[#EFD9CA] truncate">
                    {drill.title}
                  </p>
                  <p className="text-xs text-[#A68975] truncate">
                    {drill.whyPick}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#A68975] shrink-0" />
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
