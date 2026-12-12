'use client';

import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Play,
  PlayCircle,
  X,
} from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { TechLogo } from '@/components/TechLogos';
import type {
  CourseLanguageId,
  CourseTrackMeta,
} from '@/data/beginnerCurriculum';
import {
  runBeginnerCode,
  runJavaScriptSnippet,
} from '@/lib/beginnerRunner';

interface BeginnerFoundationHeroProps {
  meta: CourseTrackMeta;
  starterCode: string;
  activeModuleId: string;
  activeModuleIndex: string;
  activeModuleTitle: string;
  totalChapters: number;
  completedChapters: number;
  totalNotes: number;
  totalLabs: number;
  onOpenCompiler: (code: string, title: string, topicId: string) => void;
  onWatchVideo: (moduleId: string) => void;
  onOpenChapter: (moduleId: string) => void;
}

const TRACK_AMBIENT_GLOW: Record<CourseLanguageId, string> = {
  java: 'rgba(234, 88, 12, 0.14)',
  python: 'rgba(56, 189, 248, 0.13)',
  html: 'rgba(249, 115, 22, 0.14)',
  css: 'rgba(59, 130, 246, 0.14)',
  javascript: 'rgba(234, 179, 8, 0.13)',
  'sql-mysql': 'rgba(16, 185, 129, 0.14)',
  react: 'rgba(6, 182, 212, 0.14)',
  cpp: 'rgba(99, 102, 241, 0.14)',
  c: 'rgba(148, 163, 184, 0.14)',
};

export function BeginnerFoundationHero({
  meta,
  starterCode,
  activeModuleId,
  activeModuleIndex,
  activeModuleTitle,
  totalChapters,
  completedChapters,
  totalNotes,
  totalLabs,
  onOpenCompiler,
  onWatchVideo,
  onOpenChapter,
}: BeginnerFoundationHeroProps) {
  const [copied, setCopied] = useState(false);
  const [running, setRunning] = useState(false);
  const [outputLines, setOutputLines] = useState<string[] | null>(null);
  const [previewErr, setPreviewErr] = useState<string | null>(null);

  useEffect(() => {
    setOutputLines(null);
    setPreviewErr(null);
    setRunning(false);
  }, [meta.id, activeModuleId]);

  const previewFileName =
    meta.id === 'java'
      ? `Lesson${activeModuleIndex}.java`
      : meta.id === 'html'
      ? `chapter_${activeModuleIndex}.html`
      : `chapter_${activeModuleIndex}${meta.fileExt}`;

  const canRunInline =
    meta.runnableMode === 'java' ||
    meta.runnableMode === 'python' ||
    meta.runnableMode === 'javascript';

  const trackPct =
    totalChapters > 0
      ? Math.round((completedChapters / totalChapters) * 100)
      : 0;

  const ambientColor =
    TRACK_AMBIENT_GLOW[meta.id] || 'rgba(16, 185, 129, 0.13)';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(starterCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handlePlayAction = async () => {
    if (!canRunInline) {
      onWatchVideo(activeModuleId);
      return;
    }
    if (running) return;
    setRunning(true);
    setPreviewErr(null);
    try {
      const res =
        meta.id === 'javascript'
          ? await runJavaScriptSnippet(starterCode)
          : await runBeginnerCode(
              meta.id === 'java' ? 'java' : 'python',
              starterCode
            );
      if (res.error) {
        setPreviewErr(res.error.headline);
        setOutputLines(null);
      } else {
        setOutputLines(
          res.logs.length > 0 ? res.logs : ['Executed successfully (no stdout)']
        );
      }
    } catch {
      setPreviewErr('Execution paused cleanly.');
    } finally {
      setRunning(false);
    }
  };

  return (
    <ScrollReveal distancePx={12}>
      <section
        aria-label={`${meta.name} Foundation overview`}
        className="relative rounded-[24px] bg-[#0A0A0E] border border-white/[0.1] shadow-[0_24px_60px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.09)] overflow-hidden"
      >
        {/* Subtle Per-Track Editorial Ambient Glow + Glossy Top Reflection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-16 w-[420px] h-[340px] rounded-full blur-3xl opacity-80"
          style={{
            background: `radial-gradient(circle, ${ambientColor} 0%, rgba(10, 10, 14, 0) 72%)`,
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-8 w-[340px] h-[240px] rounded-full blur-3xl opacity-55"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 255, 255, 0.06) 0%, rgba(10, 10, 14, 0) 70%)',
          }}
        />

        <div className="relative z-10 p-6 sm:p-8 lg:p-9 space-y-7">
          {/* Top Metadata Kicker + Live Track Progress Indicator */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs sm:text-[13px] font-medium text-[#9DA3AE] tracking-wide">
              {meta.durationLabel}
              <span aria-hidden="true" className="mx-2 text-[#454A55]">
                ·
              </span>
              {totalChapters} Modules
              <span aria-hidden="true" className="mx-2 text-[#454A55]">
                ·
              </span>
              {meta.subtitle}
            </p>

            <div className="flex items-center gap-3 shrink-0">
              <span className="text-xs font-medium text-[#9DA3AE] tabular-nums">
                <strong className="text-white font-semibold">
                  {completedChapters}/{totalChapters}
                </strong>{' '}
                done
              </span>
              <div className="w-20 h-1.5 rounded-full bg-white/[0.1] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#C8CCD4] to-white transition-all duration-500"
                  style={{
                    width: `${Math.max(trackPct, completedChapters > 0 ? 8 : 0)}%`,
                  }}
                />
              </div>
              <span className="text-xs font-mono font-semibold text-white tabular-nums">
                {trackPct}%
              </span>
            </div>
          </div>

          {/* Editorial Serif Display Headline */}
          <h1 className="font-display-serif text-4xl sm:text-5xl lg:text-[54px] font-normal tracking-[-0.015em] text-white leading-[1.06] text-balance">
            {meta.name} Foundation
          </h1>

          {/* Signature Emblem Frame + Serif Narrative */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8">
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl bg-[#040406] border border-white/[0.1] shadow-[0_18px_40px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.08)] shrink-0 flex items-center justify-center p-5 sm:p-6">
              <TechLogo id={meta.logo} className="w-full h-full" />
            </div>

            <div className="min-w-0 flex-1 space-y-4">
              <p className="font-display-serif text-[15px] sm:text-[18px] leading-[1.7] text-[#D4D8DF] max-w-2xl">
                {meta.history}
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-[#8A909A] tabular-nums">
                <span>{totalNotes} study notes</span>
                {totalLabs > 0 && (
                  <>
                    <span aria-hidden="true" className="text-[#3C414B]">
                      ·
                    </span>
                    <span>{totalLabs} coding labs</span>
                  </>
                )}
                <span aria-hidden="true" className="text-[#3C414B]">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenCompiler(starterCode, previewFileName, activeModuleId)
                  }
                  className="inline-flex items-center gap-1 text-white hover:text-[#D4D8DF] font-semibold transition-colors cursor-pointer"
                >
                  <span>Open {previewFileName}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <span aria-hidden="true" className="text-[#3C414B]">
                  ·
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 text-[#9DA3AE] hover:text-white transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-white" />
                      <span className="text-white">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy starter</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Signature Hairline Divider & Bottom Action Dock */}
          <div className="pt-6 border-t border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Left: Circular Play / Run Starter Button + Up Next */}
            <div className="flex items-center gap-4 min-w-0">
              <button
                type="button"
                onClick={handlePlayAction}
                disabled={running}
                title={
                  canRunInline
                    ? `Run Chapter ${activeModuleIndex} starter code`
                    : `Watch Chapter ${activeModuleIndex} video`
                }
                aria-label={
                  canRunInline
                    ? `Run Chapter ${activeModuleIndex} starter code`
                    : `Watch Chapter ${activeModuleIndex} video`
                }
                className="w-12 h-12 rounded-full bg-white hover:bg-[#E8EAEE] disabled:opacity-60 text-[#040406] flex items-center justify-center shrink-0 transition-transform duration-150 hover:scale-[1.04] active:scale-[0.97] cursor-pointer shadow-[0_10px_28px_rgba(255,255,255,0.14)]"
              >
                <Play className="w-5 h-5 fill-current ml-0.5" />
              </button>

              <div className="min-w-0 space-y-0.5">
                <p className="text-xs font-medium text-[#8A909A] tabular-nums">
                  Up Next · Chapter {activeModuleIndex}
                  {canRunInline && running ? ' · Running starter...' : ''}
                </p>
                <p className="text-sm sm:text-base font-bold text-white truncate">
                  {activeModuleTitle}
                </p>
              </div>
            </div>

            {/* Right: Watch Video Pill + High-Contrast Open Chapter Pill */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onWatchVideo(activeModuleId)}
                className="inline-flex items-center gap-2 rounded-full bg-[#14141B] hover:bg-[#1C1C25] border border-white/[0.12] px-4 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
              >
                <PlayCircle className="w-4 h-4 text-[#C8CCD4]" />
                <span>Watch Video</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenChapter(activeModuleId)}
                className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#E8EAEE] text-[#040406] px-5 py-2.5 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shadow-[0_8px_22px_rgba(255,255,255,0.12)]"
              >
                <span>Open Chapter {activeModuleIndex}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Recessed Inline Starter Execution Output Drawer */}
          {(outputLines || previewErr) && (
            <div className="rounded-xl bg-[#040406] border border-white/[0.1] px-4 py-3 font-mono text-xs flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1 space-y-1 max-h-28 overflow-y-auto no-scrollbar">
                {previewErr ? (
                  <p className="text-rose-300">{previewErr}</p>
                ) : (
                  <>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#C8CCD4] block">
                      Starter Output ({previewFileName})
                    </span>
                    <pre className="text-white whitespace-pre-wrap leading-relaxed">
                      {outputLines?.join('\n')}
                    </pre>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  setOutputLines(null);
                  setPreviewErr(null);
                }}
                aria-label="Dismiss starter output"
                className="text-[#8A909A] hover:text-white p-1 cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </section>
    </ScrollReveal>
  );
}
