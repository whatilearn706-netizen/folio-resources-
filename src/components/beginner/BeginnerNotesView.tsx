'use client';

import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Code2,
  Copy,
  Search,
} from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import {
  type CourseLanguageId,
  getCourseModules,
  getCourseTrackMeta,
} from '@/data/beginnerCurriculum';

interface BeginnerNotesViewProps {
  language: CourseLanguageId;
  selectedModuleId: string;
  onSelectModule: (moduleId: string) => void;
  onTryInCompiler: (code: string, title: string, topicId: string) => void;
}

export function BeginnerNotesView({
  language,
  selectedModuleId,
  onSelectModule,
  onTryInCompiler,
}: BeginnerNotesViewProps) {
  const modules = getCourseModules(language);
  const meta = getCourseTrackMeta(language);

  const [query, setQuery] = useState('');
  const [showAllChapters, setShowAllChapters] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const normalized = query.trim().toLowerCase();

  const displayedModules =
    showAllChapters || normalized
      ? modules.filter(
          (m) =>
            !normalized ||
            m.title.toLowerCase().includes(normalized) ||
            m.notes.some(
              (n) =>
                n.heading.toLowerCase().includes(normalized) ||
                n.explanation.toLowerCase().includes(normalized) ||
                n.watchOut.toLowerCase().includes(normalized)
            )
        )
      : modules.filter((m) => m.id === selectedModuleId || !selectedModuleId);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1500);
    } catch {
      // Ignore clipboard failures cleanly
    }
  };

  return (
    <div className="space-y-7">
      {/* Header & Search */}
      <ScrollReveal distancePx={14}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
              {meta.name} Track · Study Notes
            </p>
            <h2 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-[rgb(var(--cb-ink-rgb))]">
              Clear Notes &amp; Code Cheatsheets
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <label className="relative">
              <Search className="w-4 h-4 text-[rgb(var(--cb-ink-muted-rgb))] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${meta.name} notes...`}
                aria-label={`Search ${meta.name} notes`}
                className="rounded-xl bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] pl-9 pr-3.5 py-2 text-xs sm:text-sm text-[rgb(var(--cb-ink-rgb))] placeholder:text-[rgb(var(--cb-ink-muted-rgb))] focus:outline-none focus:bg-[rgb(var(--cb-elevated-rgb))] focus:border-[rgba(var(--cb-ink-rgb),0.45)] transition-colors"
              />
            </label>

            <button
              type="button"
              onClick={() => setShowAllChapters((prev) => !prev)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                showAllChapters
                  ? 'bg-[rgb(var(--cb-ink-rgb))] border-[rgb(var(--cb-ink-rgb))] text-[rgb(var(--cb-canvas-rgb))]'
                  : 'bg-[rgb(var(--cb-card-rgb))] border-[rgb(var(--cb-elevated-rgb))] text-[rgb(var(--cb-ink-rgb))] hover:bg-[rgb(var(--cb-elevated-rgb))]'
              }`}
            >
              {showAllChapters
                ? `Showing All ${modules.length}`
                : 'Show All Chapters'}
            </button>
          </div>
        </div>
      </ScrollReveal>

      {/* Hairline Chapter Sequence Strip */}
      <ScrollReveal delayMs={35} distancePx={12}>
        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar border-b border-[rgb(var(--cb-elevated-rgb))]">
          {modules.map((mod) => {
            const active = !showAllChapters && mod.id === selectedModuleId;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => {
                  setShowAllChapters(false);
                  onSelectModule(mod.id);
                }}
                className={`shrink-0 pb-3 pt-1 text-xs sm:text-sm font-semibold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'border-[rgba(var(--cb-ink-rgb),0.45)] text-[rgb(var(--cb-ink-rgb))]'
                    : 'border-transparent text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))]'
                }`}
              >
                {mod.indexLabel}. {mod.title}
              </button>
            );
          })}
        </div>
      </ScrollReveal>

      {/* Editorial Study Notes Stream */}
      <div className="space-y-12">
        {displayedModules.length === 0 ? (
          <div className="rounded-2xl bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] py-12 px-6 text-center text-sm text-[rgb(var(--cb-ink-muted-rgb))]">
            No study notes matched &ldquo;{query}&rdquo;.
          </div>
        ) : (
          displayedModules.map((mod) => (
            <section key={mod.id} className="space-y-5">
              <ScrollReveal distancePx={14}>
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h2 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-[rgb(var(--cb-ink-rgb))]">
                    Chapter {mod.indexLabel}: {mod.title}
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      onTryInCompiler(
                        mod.starterCode,
                        language === 'java'
                          ? `Chapter${mod.indexLabel}${meta.fileExt}`
                          : `chapter_${mod.indexLabel}${meta.fileExt}`,
                        mod.id
                      )
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[rgb(var(--cb-ink-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] transition-colors cursor-pointer"
                  >
                    <span>Open Chapter Starter</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </ScrollReveal>

              <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-5">
                {mod.notes.map((note, idx) => {
                  const key = `${mod.id}-${idx}`;
                  const fileName =
                    language === 'java'
                      ? `Note${mod.indexLabel}_${idx + 1}${meta.fileExt}`
                      : `note_${mod.indexLabel}_${idx + 1}${meta.fileExt}`;
                  return (
                    <ScrollReveal key={key} delayMs={idx * 60} distancePx={16}>
                      <article className="rounded-2xl bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] hover:border-[rgb(var(--cb-elevated-rgb))] transition-colors p-5 sm:p-6 flex flex-col justify-between gap-5 h-full">
                        <div className="space-y-4">
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="text-base sm:text-lg font-bold tracking-tight text-[rgb(var(--cb-ink-rgb))]">
                              {note.heading}
                            </h3>
                            <span className="text-xs font-mono font-semibold text-[rgb(var(--cb-ink-rgb))] shrink-0 pt-0.5 tabular-nums">
                              {mod.indexLabel}.{idx + 1}
                            </span>
                          </div>

                          <p className="text-sm text-[rgb(var(--cb-ink2-rgb))] leading-relaxed">
                            {note.explanation}
                          </p>

                          <div className="rounded-xl bg-[rgb(var(--cb-canvas-rgb))] border border-[rgb(var(--cb-elevated-rgb))] overflow-hidden">
                            <div className="px-3.5 py-2.5 bg-[rgb(var(--cb-card-rgb))] border-b border-[rgb(var(--cb-elevated-rgb))] flex items-center justify-between gap-2 text-xs">
                              <span className="font-mono text-[rgb(var(--cb-ink-muted-rgb))] truncate">
                                {fileName}
                              </span>
                              <div className="flex items-center gap-3.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleCopy(key, note.codeExample)
                                  }
                                  className="inline-flex items-center gap-1 text-[rgb(var(--cb-ink2-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] cursor-pointer font-medium"
                                >
                                  {copiedKey === key ? (
                                    <>
                                      <Check className="w-3.5 h-3.5 text-[rgb(var(--cb-ink-rgb))]" />
                                      <span className="text-[rgb(var(--cb-ink-rgb))]">
                                        Copied
                                      </span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3.5 h-3.5" />
                                      <span>Copy</span>
                                    </>
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onTryInCompiler(
                                      note.codeExample,
                                      fileName,
                                      mod.id
                                    )
                                  }
                                  className="inline-flex items-center gap-1 text-[rgb(var(--cb-ink-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] cursor-pointer font-semibold transition-colors"
                                >
                                  <Code2 className="w-3.5 h-3.5" />
                                  <span>Try in Compiler</span>
                                </button>
                              </div>
                            </div>
                            <pre className="p-4 font-mono text-xs text-[rgb(var(--cb-ink-rgb))] overflow-x-auto leading-relaxed">
                              {note.codeExample}
                            </pre>
                          </div>
                        </div>

                        <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-amber-200 leading-relaxed">
                          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                          <span>
                            <strong className="font-semibold text-amber-100">
                              Watch out:
                            </strong>{' '}
                            {note.watchOut}
                          </span>
                        </div>
                      </article>
                    </ScrollReveal>
                  );
                })}
              </div>
            </section>
          ))
        )}
      </div>
    </div>
  );
}
