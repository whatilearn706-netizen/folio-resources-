'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  FileCode2,
  Play,
  Plus,
  RotateCcw,
  Save,
  Terminal,
  Trash2,
} from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import {
  type CourseLanguageId,
  getCourseModules,
  getCourseTrackMeta,
} from '@/data/beginnerCurriculum';
import type { SavedSnippet } from '@/hooks/useBeginnerStore';
import {
  ExecutionResult,
  runBeginnerCode,
  runJavaScriptSnippet,
} from '@/lib/beginnerRunner';

export interface IncomingCompilerDraft {
  code: string;
  title: string;
  topicId: string | null;
  nonce: number;
}

interface BeginnerCompilerStudioProps {
  language: CourseLanguageId;
  snippets: SavedSnippet[];
  incomingDraft: IncomingCompilerDraft | null;
  onSaveSnippet: (snippet: Omit<SavedSnippet, 'updatedAt'>) => SavedSnippet;
  onDeleteSnippet: (id: string) => void;
  onRunRecorded: () => void;
}

const DEFAULT_TEMPLATE: Record<CourseLanguageId, string> = {
  java: `public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello from CodeNapkin Java!");\n  }\n}`,
  python: `# Write and run Python right in your browser\nprint("Hello from CodeNapkin Python!")`,
  javascript: `// Write and run JavaScript right in your browser\nconst track = "JavaScript";\nconsole.log(\`Hello from CodeNapkin \${track}!\`);`,
  html: `<!DOCTYPE html>\n<html lang="en">\n  <body style="font-family: sans-serif; padding: 20px; background: #0E0B04; color: #EFD9CA;">\n    <h1>Hello HTML5</h1>\n    <p>Edit this markup and click Render Preview.</p>\n  </body>\n</html>`,
  css: `.card {\n  padding: 20px;\n  border-radius: 14px;\n  background: #1C150F;\n  border: 1px solid #3D2B1F;\n  color: #EFD9CA;\n}\nbutton {\n  margin-top: 10px;\n  padding: 8px 16px;\n  border: none;\n  border-radius: 8px;\n  background: #D7BAA6;\n  color: #ffffff;\n  font-weight: 700;\n}`,
  sql: `-- SQL Query Scratchpad\nSELECT id, title\nFROM lessons\nORDER BY id ASC;`,
  mysql: `-- MySQL Schema Scratchpad\nCREATE TABLE courses (\n  id INT AUTO_INCREMENT PRIMARY KEY,\n  title VARCHAR(100) NOT NULL\n);`,
  excel: `' Excel Formula Scratchpad\n=SUMIFS(D2:D50, B2:B50, "Java")\n=XLOOKUP(A2, Tracks!$A$2:$A$20, Tracks!$C$2:$C$20, "Not Found")`,
  react: `// React Component Scratchpad\nfunction LessonCard({ title, minutes }) {\n  return (\n    <article className="card">\n      <h3>{title}</h3>\n      <p>{minutes} min lesson</p>\n    </article>\n  );\n}`,
  cpp: `// C++ Scratchpad (Reference & Study)\n#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Hello from CodeNapkin C++!" << endl;\n  return 0;\n}`,
  c: `// C Scratchpad (Reference & Study)\n#include <stdio.h>\n\nint main(void) {\n  printf("Hello from CodeNapkin C!\\n");\n  return 0;\n}`,
};

export function BeginnerCompilerStudio({
  language,
  snippets,
  incomingDraft,
  onSaveSnippet,
  onDeleteSnippet,
  onRunRecorded,
}: BeginnerCompilerStudioProps) {
  const meta = getCourseTrackMeta(language);
  const trackModules = useMemo(() => getCourseModules(language), [language]);

  const langSnippets = useMemo(
    () => snippets.filter((s) => s.language === language),
    [snippets, language]
  );

  const defaultFileName =
    language === 'java' ? 'Main.java' : `main${meta.fileExt}`;

  const [activeId, setActiveId] = useState<string>(
    langSnippets[0]?.id || `snip-${language}-init`
  );
  const [fileName, setFileName] = useState<string>(
    langSnippets[0]?.title || defaultFileName
  );
  const [topicId, setTopicId] = useState<string | null>(
    langSnippets[0]?.topicId ?? trackModules[0]?.id ?? null
  );
  const [code, setCode] = useState<string>(
    langSnippets[0]?.code ||
      trackModules[0]?.starterCode ||
      DEFAULT_TEMPLATE[language]
  );
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [previewHtml, setPreviewHtml] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const [showRawError, setShowRawError] = useState(false);

  useEffect(() => {
    const first = snippets.find((s) => s.language === language);
    const fallbackCode =
      trackModules[0]?.starterCode || DEFAULT_TEMPLATE[language];
    const nextCode = first ? first.code : fallbackCode;
    if (first) {
      setActiveId(first.id);
      setFileName(first.title);
      setTopicId(first.topicId);
      setCode(first.code);
    } else {
      setActiveId(`snip-${language}-${Date.now()}`);
      setFileName(defaultFileName);
      setTopicId(trackModules[0]?.id || null);
      setCode(fallbackCode);
    }
    if (meta.runnableMode === 'html-css') {
      setPreviewHtml(buildHtmlCssPreview(language, nextCode));
    } else {
      setPreviewHtml(null);
    }
    setResult(null);
    setShowRawError(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  const lastAppliedNonceRef = useRef<number | null>(null);

  useEffect(() => {
    if (!incomingDraft || lastAppliedNonceRef.current === incomingDraft.nonce) {
      return;
    }
    lastAppliedNonceRef.current = incomingDraft.nonce;
    setActiveId(`snip-${language}-${incomingDraft.nonce}`);
    setFileName(incomingDraft.title);
    setTopicId(incomingDraft.topicId);
    setCode(incomingDraft.code);
    setResult(null);
    setShowRawError(false);
    if (meta.runnableMode === 'html-css') {
      setPreviewHtml(buildHtmlCssPreview(language, incomingDraft.code));
    }
  }, [incomingDraft, language, meta.runnableMode]);

  const handleSelectSnippet = (snip: SavedSnippet) => {
    setActiveId(snip.id);
    setFileName(snip.title);
    setTopicId(snip.topicId);
    setCode(snip.code);
    setResult(null);
    setShowRawError(false);
    if (meta.runnableMode === 'html-css') {
      setPreviewHtml(buildHtmlCssPreview(language, snip.code));
    }
  };

  const handleNewFile = () => {
    const nextIdx = langSnippets.length + 1;
    const defaultName =
      language === 'java'
        ? `Practice${nextIdx}.java`
        : `practice_${nextIdx}${meta.fileExt}`;
    const newId = `snip-${language}-${Date.now()}`;
    const templateCode = DEFAULT_TEMPLATE[language];
    setActiveId(newId);
    setFileName(defaultName);
    setTopicId(null);
    setCode(templateCode);
    setResult(null);
    setShowRawError(false);
    if (meta.runnableMode === 'html-css') {
      setPreviewHtml(buildHtmlCssPreview(language, templateCode));
    }
  };

  const handleSave = () => {
    const cleanName = fileName.trim() || defaultFileName;
    const saved = onSaveSnippet({
      id: activeId,
      language,
      title: cleanName,
      topicId,
      code,
    });
    setActiveId(saved.id);
    setFileName(saved.title);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedNotice(true);
      window.setTimeout(() => setCopiedNotice(false), 1500);
    } catch {
      // Ignore clipboard error silently
    }
  };

  const handleRun = async () => {
    if (meta.runnableMode === 'html-css') {
      setPreviewHtml(buildHtmlCssPreview(language, code));
      onRunRecorded();
      return;
    }
    if (meta.runnableMode === 'notes-only') {
      await handleCopyCode();
      return;
    }

    setRunning(true);
    setShowRawError(false);
    const res =
      meta.runnableMode === 'javascript'
        ? await runJavaScriptSnippet(code)
        : await runBeginnerCode(
            meta.runnableMode === 'java' ? 'java' : 'python',
            code
          );
    setResult(res);
    setRunning(false);
    onRunRecorded();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = `${code.slice(0, start)}  ${code.slice(end)}`;
      setCode(next);
      window.requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 2;
      });
    } else if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      handleRun();
    } else if (
      (e.metaKey || e.ctrlKey) &&
      e.key.toLowerCase() === 's'
    ) {
      e.preventDefault();
      handleSave();
    }
  };

  const lineCount = Math.max(12, code.split('\n').length);
  const canExecuteInWorker =
    meta.runnableMode === 'java' ||
    meta.runnableMode === 'python' ||
    meta.runnableMode === 'javascript';

  return (
    <div className="space-y-7">
      {/* Header */}
      <ScrollReveal distancePx={14}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
              {meta.name} Track ·{' '}
              {meta.runnableMode === 'html-css'
                ? 'Live Markup Preview'
                : meta.runnableMode === 'notes-only'
                ? 'Code Scratchpad'
                : 'Browser Sandbox'}
            </p>
            <h2 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-[rgb(var(--cb-ink-rgb))]">
              {meta.runnableMode === 'html-css'
                ? 'Live HTML & CSS Preview'
                : meta.runnableMode === 'notes-only'
                ? `${meta.name} Code Scratchpad`
                : 'In-Browser Compiler & Notebook'}
            </h2>
          </div>
          <span className="text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
            {meta.runnableMode === 'notes-only'
              ? 'Load any chapter snippet to inspect, edit, and copy'
              : 'Zero local setup · Runs inside your browser'}
          </span>
        </div>
      </ScrollReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left: Notebook (Java/Python) or Chapter Starters (other tracks) */}
        <ScrollReveal
          delayMs={35}
          distancePx={14}
          className="lg:col-span-4 space-y-5"
        >
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[rgb(var(--cb-ink-muted-rgb))]">
                  Saved Files
                </p>
                <h2 className="text-base font-bold text-[rgb(var(--cb-ink-rgb))]">
                  {meta.name} Notebook ({langSnippets.length})
                </h2>
              </div>

              <button
                type="button"
                onClick={handleNewFile}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[rgb(var(--cb-elevated-rgb))] hover:bg-[rgba(var(--cb-ink-rgb),0.14)] border border-[rgb(var(--cb-elevated-rgb))] px-3 py-1.5 text-xs font-semibold text-[rgb(var(--cb-ink-rgb))] transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 text-[rgb(var(--cb-ink-rgb))]" />
                <span>New</span>
              </button>
            </div>

            {langSnippets.length === 0 ? (
              <p className="rounded-xl bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] px-3.5 py-3 text-xs text-[rgb(var(--cb-ink-muted-rgb))]">
                No saved snapshots yet. Click{' '}
                <strong className="text-[rgb(var(--cb-ink-rgb))]">Save</strong>{' '}
                to bookmark your current {meta.name} file.
              </p>
            ) : (
              <div className="space-y-1.5">
                {langSnippets.map((snip) => {
                  const isSelected = snip.id === activeId;
                  return (
                    <div
                      key={snip.id}
                      className={`px-3 py-2.5 flex items-center justify-between gap-2 rounded-xl border transition-colors ${
                        isSelected
                          ? 'bg-[rgba(var(--cb-accent-rgb),0.2)] border-[rgba(var(--cb-accent-rgb),0.55)]'
                          : 'bg-[rgb(var(--cb-card-rgb))] border-[rgb(var(--cb-elevated-rgb))] hover:bg-[rgb(var(--cb-elevated-rgb))]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleSelectSnippet(snip)}
                        className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer"
                      >
                        <FileCode2
                          className={`w-4 h-4 shrink-0 ${
                            isSelected ? 'text-[rgb(var(--cb-ink-rgb))]' : 'text-[rgb(var(--cb-ink-muted-rgb))]'
                          }`}
                        />
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-mono font-medium truncate text-[rgb(var(--cb-ink-rgb))]">
                            {snip.title}
                          </p>
                          <p className="text-[11px] text-[rgb(var(--cb-ink-muted-rgb))] truncate">
                            Browser notebook
                          </p>
                        </div>
                      </button>

                      {(langSnippets.length > 1 ||
                        (language !== 'java' && language !== 'python')) && (
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteSnippet(snip.id);
                            if (snip.id === activeId) {
                              const fallback = langSnippets.find(
                                (s) => s.id !== snip.id
                              );
                              if (fallback) {
                                handleSelectSnippet(fallback);
                              } else {
                                handleNewFile();
                              }
                            }
                          }}
                          aria-label={`Delete ${snip.title}`}
                          className="w-7 h-7 rounded-lg text-[rgb(var(--cb-ink-muted-rgb))] hover:text-rose-400 hover:bg-rose-500/10 flex items-center justify-center cursor-pointer transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {language !== 'java' && language !== 'python' && (
            <div className="space-y-3 pt-2 border-t border-[rgba(var(--cb-ink-rgb),0.1)]">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[rgb(var(--cb-ink-muted-rgb))]">
                  Chapter Starters
                </p>
                <h3 className="text-sm font-bold text-[rgb(var(--cb-ink-rgb))]">
                  {meta.name} Templates ({trackModules.length})
                </h3>
              </div>

              <div className="space-y-1.5">
                {trackModules.map((mod) => {
                  const active = topicId === mod.id && activeId.startsWith('draft-');
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => {
                        setActiveId(`draft-${mod.id}`);
                        setTopicId(mod.id);
                        setFileName(
                          `chapter_${mod.indexLabel}${meta.fileExt}`
                        );
                        setCode(mod.starterCode);
                        setResult(null);
                        if (meta.runnableMode === 'html-css') {
                          setPreviewHtml(
                            buildHtmlCssPreview(language, mod.starterCode)
                          );
                        }
                      }}
                      className={`w-full px-3 py-2.5 flex items-center gap-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[rgba(var(--cb-accent-rgb),0.2)] border-[rgba(var(--cb-accent-rgb),0.55)]'
                          : 'bg-[rgb(var(--cb-card-rgb))] border-[rgb(var(--cb-elevated-rgb))] hover:bg-[rgb(var(--cb-elevated-rgb))]'
                      }`}
                    >
                      <FileCode2
                        className={`w-4 h-4 shrink-0 ${
                          active ? 'text-[rgb(var(--cb-ink-rgb))]' : 'text-[rgb(var(--cb-ink-muted-rgb))]'
                        }`}
                      />
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-medium truncate text-[rgb(var(--cb-ink-rgb))]">
                          {mod.indexLabel}. {mod.title}
                        </p>
                        <p className="text-[11px] font-mono text-[rgb(var(--cb-ink-muted-rgb))] truncate">
                          chapter_{mod.indexLabel}
                          {meta.fileExt}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </ScrollReveal>

        {/* Right: Ruled Manuscript Editor + Output Folio */}
        <ScrollReveal
          delayMs={60}
          distancePx={16}
          className="lg:col-span-8 space-y-5 min-w-0"
        >
          <div className="rounded-2xl bg-[#FAF5E8] border border-[rgba(65,30,4,0.2)] shadow-[0_14px_36px_rgba(65,30,4,0.06)] overflow-hidden">
            <div className="px-4 py-3 bg-[#F5EEDC] border-b border-[rgba(65,30,4,0.14)] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <Terminal className="w-4 h-4 shrink-0 text-[#411E04]" />
                <input
                  type="text"
                  value={fileName}
                  onChange={(e) => setFileName(e.target.value)}
                  aria-label="Snippet filename"
                  className="bg-[#FFFDF5] border border-[rgba(65,30,4,0.18)] focus:border-[#2E3A4A] rounded-lg px-2.5 py-1 text-xs sm:text-sm font-mono text-[#411E04] focus:outline-none w-44 sm:w-56 transition-colors"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const resetCode =
                      trackModules.find((m) => m.id === topicId)?.starterCode ||
                      DEFAULT_TEMPLATE[language];
                    setCode(resetCode);
                    setResult(null);
                    if (meta.runnableMode === 'html-css') {
                      setPreviewHtml(buildHtmlCssPreview(language, resetCode));
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] hover:bg-[rgb(var(--cb-elevated-rgb))] border border-transparent hover:border-[rgb(var(--cb-elevated-rgb))] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[rgb(var(--cb-elevated-rgb))] hover:bg-[rgb(var(--cb-elevated-rgb))] border border-[rgb(var(--cb-elevated-rgb))] text-[rgb(var(--cb-ink-rgb))] transition-colors cursor-pointer"
                >
                  {copiedNotice ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[rgb(var(--cb-ink-rgb))]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[rgb(var(--cb-ink-muted-rgb))]" />
                      <span>Copy</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleSave}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    savedNotice
                      ? 'bg-[rgba(var(--cb-accent-rgb),0.2)] border-[rgba(var(--cb-accent-rgb),0.55)] text-[rgb(var(--cb-ink-rgb))]'
                      : 'bg-[rgb(var(--cb-elevated-rgb))] hover:bg-[rgba(var(--cb-ink-rgb),0.14)] border-[rgb(var(--cb-elevated-rgb))] text-[rgb(var(--cb-ink-rgb))]'
                  }`}
                >
                  {savedNotice ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[rgb(var(--cb-ink-rgb))]" />
                      <span>Saved</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-3.5 h-3.5 text-[rgb(var(--cb-ink-muted-rgb))]" />
                      <span>Save</span>
                    </>
                  )}
                </button>

                {meta.runnableMode !== 'notes-only' && (
                  <button
                    type="button"
                    onClick={handleRun}
                    disabled={running}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#2E3A4A] hover:bg-[#1F2937] disabled:opacity-60 text-[#FFF8EF] text-xs font-semibold transition-colors cursor-pointer shadow-[0_4px_14px_rgba(46,58,74,0.24)]"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>
                      {running
                        ? 'Running...'
                        : meta.runnableMode === 'html-css'
                        ? 'Render Preview'
                        : 'Run Code'}
                    </span>
                  </button>
                )}
              </div>
            </div>

            <div
              className="flex min-h-[340px] xl:min-h-[420px] max-h-[56vh] overflow-auto bg-[#FAF5E8]"
              style={{
                backgroundImage:
                  'linear-gradient(to bottom, transparent 23px, rgba(210, 198, 174, 0.42) 24px)',
                backgroundSize: '100% 24px',
                backgroundPosition: '0 16px',
              }}
            >
              <div
                aria-hidden="true"
                className="select-none py-4 px-3 text-right font-mono text-xs text-[rgba(65,30,4,0.5)] leading-6 bg-[#F5EEDC]/80 border-r-2 border-[rgba(46,58,74,0.22)] tabular-nums"
              >
                {Array.from({ length: lineCount }, (_, i) => (
                  <div key={i + 1}>{i + 1}</div>
                ))}
              </div>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                onKeyDown={handleKeyDown}
                spellCheck={false}
                rows={lineCount}
                aria-label={`${meta.name} code editor`}
                className="flex-1 w-full bg-transparent py-4 px-4 font-mono text-xs sm:text-sm text-[#411E04] leading-6 focus:outline-none resize-none"
              />
            </div>

            <div className="px-4 py-2.5 bg-[#F5EEDC] border-t border-[rgba(65,30,4,0.14)] flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
              <span>
                Tab = 2 spaces
                {meta.runnableMode !== 'notes-only'
                  ? ' · Ctrl/Cmd + Enter = Run'
                  : ''}
                {' · Ctrl/Cmd + S = Save'}
              </span>
              <span>
                {canExecuteInWorker
                  ? '2s safety guard'
                  : meta.runnableMode === 'html-css'
                  ? 'Sandboxed live preview'
                  : 'Reference scratchpad'}
              </span>
            </div>
          </div>

          {/* Output / Live Preview Section */}
          {meta.runnableMode === 'html-css' ? (
            <section aria-label="Live HTML and CSS preview" className="space-y-2.5">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[rgb(var(--cb-ink-muted-rgb))]">
                Rendered Preview
              </h3>
              <iframe
                title={`${meta.name} sandboxed live preview`}
                sandbox=""
                srcDoc={previewHtml || buildHtmlCssPreview(language, code)}
                className="w-full h-56 rounded-2xl bg-[#FAF5E8] border border-[rgba(65,30,4,0.18)]"
              />
            </section>
          ) : meta.runnableMode === 'notes-only' ? (
            <section className="rounded-2xl bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] p-4">
              <p className="text-xs sm:text-sm text-[rgb(var(--cb-ink2-rgb))] leading-relaxed">
                This {meta.name} pad lets you edit, compare, and copy chapter
                examples freely. Full browser compilation is active in the{' '}
                <strong className="text-[rgb(var(--cb-ink-rgb))]">Java</strong>,{' '}
                <strong className="text-[rgb(var(--cb-ink-rgb))]">Python</strong>,{' '}
                <strong className="text-[rgb(var(--cb-ink-rgb))]">JavaScript</strong>, and{' '}
                <strong className="text-[rgb(var(--cb-ink-rgb))]">HTML / CSS</strong> workspaces.
              </p>
            </section>
          ) : (
            <section aria-label="Compiler output" className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[rgb(var(--cb-ink-muted-rgb))]">
                  Output Terminal
                </h3>
                {result && (
                  <div className="flex items-center gap-3 text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums">
                    <span>{result.durationMs} ms</span>
                    <button
                      type="button"
                      onClick={() => setResult(null)}
                      className="text-[rgb(var(--cb-ink-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] font-semibold cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                )}
              </div>

              {!result ? (
                <div className="rounded-2xl bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] px-4 py-4">
                  <p className="text-sm text-[rgb(var(--cb-ink-muted-rgb))]">
                    Press{' '}
                    <span className="text-[rgb(var(--cb-ink-rgb))] font-semibold">
                      Run Code
                    </span>{' '}
                    to execute your {meta.name} program here.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {result.logs.length > 0 && (
                    <pre className="rounded-2xl bg-[#F5EEDC] border border-[rgba(65,30,4,0.18)] p-4 font-mono text-xs sm:text-sm text-[#411E04] whitespace-pre-wrap overflow-x-auto">
                      {result.logs.join('\n')}
                    </pre>
                  )}

                  {!result.error && result.logs.length === 0 && (
                    <p className="rounded-2xl bg-[#F5EEDC] border border-[rgba(65,30,4,0.16)] px-4 py-3 text-xs sm:text-sm text-[rgb(var(--cb-ink-muted-rgb))]">
                      Finished cleanly with no errors (nothing was printed).
                    </p>
                  )}

                  {result.error && (
                    <div className="rounded-2xl bg-[#9E2A2B]/10 border border-[#9E2A2B]/35 p-4 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-[#7F1D1D] text-xs font-semibold uppercase tracking-[0.12em]">
                          <AlertTriangle className="w-4 h-4 shrink-0 text-[#9E2A2B]" />
                          <span>Plain-English Error Translator</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowRawError((p) => !p)}
                          className="text-xs font-medium text-[#7F1D1D] hover:text-[#411E04] cursor-pointer"
                        >
                          {showRawError ? 'Hide raw error' : 'View raw error'}
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-[#411E04]">
                        {result.error.headline}
                      </p>
                      <p className="text-xs sm:text-sm text-[#653816]">
                        {result.error.plainEnglish}
                      </p>
                      <p className="text-xs sm:text-sm text-[#7F1D1D] font-semibold">
                        How to fix: {result.error.howToFix}
                      </p>
                      {showRawError && (
                        <pre className="rounded-xl bg-[#FAF5E8] border border-[rgba(65,30,4,0.16)] p-3 font-mono text-[11px] text-[#7F1D1D] overflow-x-auto">
                          {result.error.raw}
                        </pre>
                      )}
                    </div>
                  )}
                </div>
              )}
            </section>
          )}
        </ScrollReveal>
      </div>
    </div>
  );
}

function buildHtmlCssPreview(language: CourseLanguageId, code: string): string {
  if (language === 'css') {
    return `<!DOCTYPE html><html><head><style>body{font-family:sans-serif;background:#FAF5E8;color:#411E04;padding:18px;}${code}</style></head><body><div class="card"><h2>CSS Preview Card</h2><p>Styled directly from your CSS editor above.</p><button>Interactive Button</button></div></body></html>`;
  }
  return code;
}
