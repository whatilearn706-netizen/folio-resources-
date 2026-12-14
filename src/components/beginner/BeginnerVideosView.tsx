'use client';

import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { TechLogo } from '@/components/TechLogos';
import {
  COURSE_TRACKS,
  type CourseLanguageId,
  type CourseModule,
  getCourseModules,
  getCourseTrackMeta,
} from '@/data/beginnerCurriculum';
import {
  ExecutionResult,
  runBeginnerCode,
  runJavaScriptSnippet,
} from '@/lib/beginnerRunner';

interface BeginnerVideosViewProps {
  language: CourseLanguageId;
  selectedModuleId: string;
  onSelectLanguage?: (lang: CourseLanguageId) => void;
  onSelectModule: (moduleId: string) => void;
  completedCheckpoints: string[];
  onCompleteCheckpoint: (checkpointId: string) => void;
  onToggleCheckpoint?: (checkpointId: string) => void;
  onOpenNotes: (moduleId: string) => void;
}

export function BeginnerVideosView({
  language,
  selectedModuleId,
  onSelectLanguage,
  onSelectModule,
  completedCheckpoints,
  onCompleteCheckpoint,
  onToggleCheckpoint,
  onOpenNotes,
}: BeginnerVideosViewProps) {
  const meta = getCourseTrackMeta(language);
  const modules = getCourseModules(language);

  const activeModule: CourseModule =
    modules.find((m) => m.id === selectedModuleId) || modules[0];
  const checkpoint = activeModule.videoCheckpoints[0];

  const [videoLoadedId, setVideoLoadedId] = useState<string | null>(null);
  const [microCode, setMicroCode] = useState<string>(
    checkpoint?.microTask.starterCode || ''
  );
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [previewHtml, setPreviewHtml] = useState<string | null>(null);
  const [showNudge, setShowNudge] = useState(false);
  const [activeDeckTab, setActiveDeckTab] = useState<'overview' | 'check'>(
    'overview'
  );

  useEffect(() => {
    const cp = activeModule.videoCheckpoints[0];
    setVideoLoadedId(null);
    setMicroCode(cp?.microTask.starterCode || '');
    setResult(null);
    setPreviewHtml(null);
    setShowNudge(false);
  }, [activeModule.id, activeModule.videoCheckpoints]);

  const handleRunMicroTask = async () => {
    if (!checkpoint) return;

    if (meta.runnableMode === 'html-css') {
      const wrapped =
        language === 'css'
          ? `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;background:#0E0B04;color:#EFD9CA;padding:14px;}${microCode}</style></head><body><div class="card"><h2>CSS Preview</h2><p>Live rendered clip exercise.</p><button>Button</button></div></body></html>`
          : `<!DOCTYPE html><html><body style="font-family:sans-serif;background:#0E0B04;color:#EFD9CA;padding:14px;">${microCode}</body></html>`;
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

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = `${microCode.slice(0, start)}  ${microCode.slice(end)}`;
      setMicroCode(next);
      window.requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 2;
      });
    } else if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      handleRunMicroTask();
    }
  };

  const cpDone = checkpoint
    ? completedCheckpoints.includes(checkpoint.id)
    : false;
  const canRunCode =
    meta.runnableMode === 'java' ||
    meta.runnableMode === 'python' ||
    meta.runnableMode === 'javascript';

  return (
    <div className="space-y-8">
      {/* Top Language Strip — Organizes Videos by Language */}
      <ScrollReveal distancePx={14}>
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
                Video Library by Technology · {meta.name}
              </p>
              <h2 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-[rgb(var(--cb-ink-rgb))]">
                {meta.name} Chapter Videos &amp; Lessons
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onOpenNotes(activeModule.id)}
              className="inline-flex items-center gap-2 rounded-xl bg-[rgb(var(--cb-ink-rgb))] hover:bg-[rgb(var(--cb-ink2-rgb))] text-[rgb(var(--cb-canvas-rgb))] px-4 py-2 text-xs font-semibold transition-colors cursor-pointer self-start sm:self-auto shrink-0 whitespace-nowrap"
            >
              <span>Next: Chapter {activeModule.indexLabel} Notes</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div
            role="navigation"
            aria-label="Filter videos by programming language"
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1"
          >
            {COURSE_TRACKS.map((track) => {
              const active = track.id === language;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => onSelectLanguage?.(track.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[rgb(var(--cb-ink-rgb))] border-[rgb(var(--cb-ink-rgb))] text-[rgb(var(--cb-canvas-rgb))]'
                      : 'bg-[rgb(var(--cb-card-rgb))] border-[rgb(var(--cb-elevated-rgb))] text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] hover:bg-[rgb(var(--cb-elevated-rgb))]'
                  }`}
                >
                  <TechLogo id={track.logo} className="w-4 h-4 rounded-sm" />
                  <span>{track.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </ScrollReveal>

      {/* FEATURED VIDEO PRESENTATION */}
      {checkpoint && (
        <ScrollReveal delayMs={40} distancePx={16}>
          <section
            aria-label={`${meta.name} featured chapter video`}
            className="space-y-4"
          >
            {/* Clean Editorial Title Above Stage */}
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums">
                <span className="font-semibold text-[rgb(var(--cb-ink-rgb))]">
                  Chapter {activeModule.indexLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>{checkpoint.creator}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {checkpoint.timeRangeLabel} ({checkpoint.durationLabel})
                </span>
              </div>
              <h2 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-[rgb(var(--cb-ink-rgb))] leading-snug">
                {checkpoint.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Left 7 Cols: Embedded Video Stage */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-2.5">
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[rgb(var(--cb-canvas-rgb))] border border-[rgb(var(--cb-elevated-rgb))]">
                  {videoLoadedId === checkpoint.id ? (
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
                      onClick={() => setVideoLoadedId(checkpoint.id)}
                      className="group w-full h-full flex flex-col items-center justify-center gap-4 p-6 text-center text-[rgb(var(--cb-ink-rgb))] bg-[rgb(var(--cb-canvas-rgb))] hover:bg-[#0E1310] transition-colors cursor-pointer"
                    >
                      <span className="w-15 h-15 rounded-full bg-[rgb(var(--cb-ink-rgb))] group-hover:bg-[rgb(var(--cb-ink2-rgb))] text-[rgb(var(--cb-canvas-rgb))] transition-colors flex items-center justify-center">
                        <Play className="w-6 h-6 fill-current ml-0.5" />
                      </span>
                      <div className="space-y-1 max-w-md">
                        <p className="text-sm sm:text-base font-bold text-[rgb(var(--cb-ink-rgb))]">
                          Play Focused Clip ({checkpoint.timeRangeLabel})
                        </p>
                        <p className="text-xs text-[rgb(var(--cb-ink-muted-rgb))]">
                          {meta.name} · Chapter {activeModule.indexLabel}:{' '}
                          {activeModule.title}
                        </p>
                      </div>
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 px-0.5">
                  <p className="text-xs text-[rgb(var(--cb-ink-muted-rgb))]">
                    Jumps straight to timestamp {checkpoint.timeRangeLabel}
                  </p>
                  <a
                    href={`https://www.youtube.com/watch?v=${checkpoint.youtubeId}&t=${checkpoint.startSec}s`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[rgb(var(--cb-ink-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] transition-colors"
                  >
                    <span>Open on YouTube</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Right 5 Cols: Dark Lesson & Check Deck */}
              <aside className="lg:col-span-5 rounded-2xl bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] p-5 flex flex-col justify-between gap-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 border-b border-[rgb(var(--cb-elevated-rgb))] pb-3">
                    <div className="flex items-center gap-5">
                      <button
                        type="button"
                        onClick={() => setActiveDeckTab('overview')}
                        className={`text-xs font-semibold pb-1 border-b-2 transition-colors cursor-pointer ${
                          activeDeckTab === 'overview'
                            ? 'border-[rgba(var(--cb-ink-rgb),0.45)] text-[rgb(var(--cb-ink-rgb))]'
                            : 'border-transparent text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))]'
                        }`}
                      >
                        Clip &amp; Lessons
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveDeckTab('check')}
                        className={`text-xs font-semibold pb-1 border-b-2 transition-colors cursor-pointer ${
                          activeDeckTab === 'check'
                            ? 'border-[rgba(var(--cb-ink-rgb),0.45)] text-[rgb(var(--cb-ink-rgb))]'
                            : 'border-transparent text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))]'
                        }`}
                      >
                        2-Min Quick Check
                      </button>
                    </div>

                    {cpDone && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[rgb(var(--cb-ink-rgb))] shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Done</span>
                      </span>
                    )}
                  </div>

                  {activeDeckTab === 'overview' ? (
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[rgb(var(--cb-ink-muted-rgb))]">
                          Key Takeaway
                        </p>
                        <p className="text-sm text-[rgb(var(--cb-ink-rgb))] leading-relaxed">
                          {checkpoint.keyTakeaway}
                        </p>
                      </div>

                      <div className="space-y-2 pt-1">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[rgb(var(--cb-ink-muted-rgb))]">
                          Lessons in Chapter {activeModule.indexLabel}
                        </p>
                        <ul className="space-y-1.5">
                          {activeModule.subTopics.map((sub) => (
                            <li
                              key={sub.id}
                              className="rounded-xl bg-[rgb(var(--cb-surface-rgb))] border border-[rgb(var(--cb-elevated-rgb))] px-3 py-2 flex items-start gap-2.5"
                            >
                              <span className="text-xs font-mono font-semibold text-[rgb(var(--cb-ink-rgb))] tabular-nums pt-0.5 shrink-0">
                                {sub.indexLabel}
                              </span>
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-[rgb(var(--cb-ink-rgb))] leading-snug">
                                  {sub.title}
                                </p>
                                <p className="text-[11px] text-[rgb(var(--cb-ink-muted-rgb))] line-clamp-1">
                                  {sub.coversSummary}
                                </p>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-xs sm:text-sm text-[rgb(var(--cb-ink-rgb))] leading-relaxed">
                        {checkpoint.microTask.prompt}
                      </p>

                      <div className="rounded-xl bg-[rgb(var(--cb-canvas-rgb))] border border-[rgb(var(--cb-elevated-rgb))] overflow-hidden">
                        <div className="px-3 py-2 bg-[#101512] border-b border-[rgb(var(--cb-elevated-rgb))] flex items-center justify-between gap-2 text-xs text-[rgb(var(--cb-ink-muted-rgb))]">
                          <span className="truncate">
                            Target:{' '}
                            <code className="font-mono text-[rgb(var(--cb-ink-rgb))]">
                              {checkpoint.microTask.expectedOutput}
                            </code>
                          </span>
                          <div className="flex items-center gap-2.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => setShowNudge((p) => !p)}
                              className="inline-flex items-center gap-1 text-[rgb(var(--cb-ink2-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] cursor-pointer"
                            >
                              <HelpCircle className="w-3.5 h-3.5" />
                              <span>{showNudge ? 'Hide' : 'Hint'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setMicroCode(checkpoint.microTask.starterCode);
                                setResult(null);
                                setPreviewHtml(null);
                              }}
                              aria-label="Reset micro-checkpoint code"
                              className="inline-flex items-center gap-1 text-[rgb(var(--cb-ink2-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] cursor-pointer"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <textarea
                          value={microCode}
                          onChange={(e) => setMicroCode(e.target.value)}
                          onKeyDown={handleKeyDown}
                          spellCheck={false}
                          rows={6}
                          aria-label="Micro-checkpoint code editor"
                          className="w-full bg-transparent p-3 font-mono text-xs text-[rgb(var(--cb-ink-rgb))] leading-5 focus:outline-none resize-y"
                        />

                        <div className="px-3 py-2 bg-[#101512] border-t border-[rgb(var(--cb-elevated-rgb))] flex items-center justify-between gap-2">
                          <span className="text-[11px] font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
                            Ctrl/Cmd + Enter
                          </span>
                          <button
                            type="button"
                            onClick={handleRunMicroTask}
                            disabled={running}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[rgb(var(--cb-ink-rgb))] hover:bg-[rgb(var(--cb-ink2-rgb))] text-[rgb(var(--cb-canvas-rgb))] px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-60"
                          >
                            {canRunCode ? (
                              <>
                                <Play className="w-3 h-3 fill-current" />
                                <span>
                                  {running ? 'Running...' : 'Run & Verify'}
                                </span>
                              </>
                            ) : meta.runnableMode === 'html-css' ? (
                              <>
                                <Play className="w-3 h-3 fill-current" />
                                <span>Preview</span>
                              </>
                            ) : (
                              <>
                                <CheckCircle2 className="w-3 h-3" />
                                <span>Verify</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      {showNudge && (
                        <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 px-3 py-2 text-xs text-amber-200 flex items-start gap-2">
                          <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                          <span>{checkpoint.microTask.nudge}</span>
                        </div>
                      )}

                      {previewHtml && (
                        <iframe
                          title="Live HTML/CSS check output"
                          sandbox=""
                          srcDoc={previewHtml}
                          className="w-full h-24 rounded-xl bg-[rgb(var(--cb-canvas-rgb))] border border-[rgb(var(--cb-elevated-rgb))]"
                        />
                      )}

                      {meta.runnableMode === 'notes-only' && cpDone && (
                        <p className="text-xs font-medium text-[rgb(var(--cb-ink-rgb))] flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Verified! Clip completed.</span>
                        </p>
                      )}

                      {canRunCode && result && (
                        <div className="space-y-1.5">
                          {result.error ? (
                            <div className="rounded-xl bg-rose-500/10 border border-rose-500/25 p-3 space-y-1">
                              <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-300">
                                <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                                <span>{result.error.headline}</span>
                              </div>
                              <p className="text-xs text-rose-200">
                                {result.error.howToFix}
                              </p>
                            </div>
                          ) : (
                            <div className="rounded-xl bg-[rgb(var(--cb-canvas-rgb))] border border-[rgb(var(--cb-elevated-rgb))] p-3 space-y-1.5">
                              <pre className="font-mono text-xs text-[rgb(var(--cb-ink-rgb))] whitespace-pre-wrap">
                                {result.logs.join('\n') || '(no output)'}
                              </pre>
                              {result.logs.join('\n').trim() ===
                              checkpoint.microTask.expectedOutput.trim() ? (
                                <p className="text-xs font-medium text-[rgb(var(--cb-ink-rgb))] flex items-center gap-1.5">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  <span>Matched! Clip completed.</span>
                                </p>
                              ) : (
                                <p className="text-xs text-amber-300">
                                  Expected {checkpoint.microTask.expectedOutput}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-[rgb(var(--cb-elevated-rgb))]">
                  <button
                    type="button"
                    onClick={() =>
                      (onToggleCheckpoint || onCompleteCheckpoint)(
                        checkpoint.id
                      )
                    }
                    className="text-xs font-semibold text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] transition-colors cursor-pointer"
                  >
                    {cpDone ? 'Completed' : 'Mark Clip Watched'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveDeckTab((prev) =>
                        prev === 'overview' ? 'check' : 'overview'
                      )
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[rgb(var(--cb-ink-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] transition-colors cursor-pointer"
                  >
                    <span>
                      {activeDeckTab === 'overview'
                        ? 'Try Quick Check'
                        : 'View Chapter Lessons'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </aside>
            </div>
          </section>
        </ScrollReveal>
      )}

      {/* CHAPTERS -> LESSONS & VIDEOS FOR THIS LANGUAGE */}
      <section
        aria-label={`${meta.name} chapters and chapter videos`}
        className="space-y-4 pt-6 border-t border-[rgb(var(--cb-elevated-rgb))]"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg sm:text-xl font-bold text-[rgb(var(--cb-ink-rgb))] tracking-tight">
            {meta.name} Chapters &amp; Videos
          </h2>
          <span className="text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums">
            {modules.length} chapters · organized in learning order
          </span>
        </div>

        <div className="space-y-3.5">
          {modules.map((mod) => {
            const cp = mod.videoCheckpoints[0];
            const isSelected = mod.id === activeModule.id;
            const done = cp ? completedCheckpoints.includes(cp.id) : false;

            return (
              <article
                key={mod.id}
                className={`rounded-2xl bg-[rgb(var(--cb-card-rgb))] border p-4 sm:p-5 transition-colors ${
                  isSelected
                    ? 'border-[rgba(var(--cb-ink-rgb),0.5)] ring-1 ring-[rgba(var(--cb-ink-rgb),0.2)]'
                    : 'border-[rgb(var(--cb-elevated-rgb))] hover:border-[rgb(var(--cb-elevated-rgb))]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-[rgb(var(--cb-elevated-rgb))]">
                  <div className="space-y-0.5 min-w-0">
                    <p className="text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums">
                      Chapter {mod.indexLabel} · {mod.subTopics.length} Lessons
                      · ~{mod.estimatedMinutes} min
                    </p>
                    <h3 className="text-base font-bold text-[rgb(var(--cb-ink-rgb))] truncate">
                      {mod.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectModule(mod.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                      isSelected
                        ? 'bg-[rgb(var(--cb-ink-rgb))] text-[rgb(var(--cb-canvas-rgb))]'
                        : 'bg-[rgb(var(--cb-elevated-rgb))] hover:bg-[rgba(var(--cb-ink-rgb),0.12)] border border-[rgb(var(--cb-elevated-rgb))] hover:border-[rgba(var(--cb-accent-rgb),0.55)] text-[rgb(var(--cb-ink-rgb))]'
                    }`}
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>{isSelected ? 'Now Playing' : 'Watch Chapter'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-3.5 items-start">
                  {/* Lessons inside this Chapter */}
                  <div className="lg:col-span-7 space-y-1.5">
                    <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[rgb(var(--cb-ink-muted-rgb))] pb-0.5">
                      <BookOpen className="w-3.5 h-3.5 text-[rgb(var(--cb-ink-rgb))]" />
                      <span>Chapter Lessons</span>
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {mod.subTopics.map((sub) => (
                        <div
                          key={sub.id}
                          className="rounded-xl bg-[rgb(var(--cb-surface-rgb))] border border-[rgb(var(--cb-elevated-rgb))] px-3 py-2 space-y-0.5"
                        >
                          <p className="text-[11px] font-mono font-semibold text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums">
                            {sub.indexLabel}
                          </p>
                          <p className="text-xs font-semibold text-[rgb(var(--cb-ink-rgb))] line-clamp-2 leading-snug">
                            {sub.title}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Video card inside this Chapter */}
                  {cp && (
                    <div className="lg:col-span-5">
                      <button
                        type="button"
                        onClick={() => onSelectModule(mod.id)}
                        className={`w-full text-left rounded-xl border p-3.5 flex items-center gap-3 transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[rgba(var(--cb-accent-rgb),0.2)] border-[rgba(var(--cb-accent-rgb),0.55)]'
                            : 'bg-[rgb(var(--cb-surface-rgb))] hover:bg-[rgb(var(--cb-elevated-rgb))] border-[rgb(var(--cb-elevated-rgb))]'
                        }`}
                      >
                        <span
                          className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                            isSelected
                              ? 'bg-[rgb(var(--cb-ink-rgb))] text-[rgb(var(--cb-canvas-rgb))]'
                              : 'bg-[rgb(var(--cb-elevated-rgb))] border border-[rgb(var(--cb-elevated-rgb))] text-[rgb(var(--cb-ink-rgb))]'
                          }`}
                        >
                          <Play className="w-4 h-4 fill-current ml-0.5" />
                        </span>
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div className="flex items-center justify-between gap-2 text-[11px] text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums">
                            <span className="truncate">
                              {cp.creator} · {cp.timeRangeLabel}
                            </span>
                            {done && (
                              <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-[rgb(var(--cb-ink-rgb))]" />
                            )}
                          </div>
                          <p className="text-xs sm:text-sm font-semibold text-[rgb(var(--cb-ink-rgb))] truncate">
                            {cp.title}
                          </p>
                        </div>
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
