'use client';

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  BookOpen,
  CalendarClock,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
  FileText,
  LayoutDashboard,
  LayoutGrid,
  Menu,
  PanelRight,
  PanelRightClose,
  PanelRightOpen,
  PlayCircle,
  Search,
  Terminal,
  X,
} from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { BrandMark } from '@/components/BrandMark';
import { HeaderAuthMenu } from '@/components/HeaderAuthMenu';
import { TechLogo } from '@/components/TechLogos';
import { BeginnerChaptersSequence } from '@/components/beginner/BeginnerChaptersSequence';
import { BeginnerFoundationHero } from '@/components/beginner/BeginnerFoundationHero';
import {
  getTrackAtmosphere,
  getTrackCssVars,
  type TrackThemeKey,
} from '@/lib/trackAccent';
import {
  BeginnerCompilerStudio,
  IncomingCompilerDraft,
} from '@/components/beginner/BeginnerCompilerStudio';
import { BeginnerGrowthPlanner } from '@/components/beginner/BeginnerGrowthPlanner';
import { BeginnerNotesView } from '@/components/beginner/BeginnerNotesView';
import { BeginnerPracticeHub } from '@/components/beginner/BeginnerPracticeHub';
import { BeginnerRightCompanion } from '@/components/beginner/BeginnerRightCompanion';
import { BeginnerVideosView } from '@/components/beginner/BeginnerVideosView';
import {
  LanguageEntrySection,
  LanguagePickerStage,
} from '@/components/beginner/LanguagePickerStage';
import {
  COURSE_TRACKS,
  type CourseLanguageId,
  type CourseModule,
  getAllProblemsForLanguage,
  getCourseModules,
  getCourseTrackMeta,
  normalizeCourseLanguageId,
} from '@/data/beginnerCurriculum';
import { useBeginnerStore } from '@/hooks/useBeginnerStore';

function parseSectionParam(raw: string | null): LanguageEntrySection {
  if (
    raw === 'chapters' ||
    raw === 'videos' ||
    raw === 'notes' ||
    raw === 'compiler' ||
    raw === 'practice' ||
    raw === 'planner'
  ) {
    return raw;
  }
  return 'chapters';
}

const SEQUENTIAL_STEPS: Array<{
  id: LanguageEntrySection;
  step: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'chapters', step: '01', label: 'Chapters', icon: BookOpen },
  { id: 'videos', step: '02', label: 'Videos', icon: PlayCircle },
  { id: 'notes', step: '03', label: 'Notes', icon: FileText },
  { id: 'practice', step: '04', label: 'Practice', icon: Code2 },
  { id: 'compiler', step: '05', label: 'Compiler', icon: Terminal },
];

interface StudioNavSnapshot {
  language: CourseLanguageId | null;
  section: LanguageEntrySection;
  moduleId: string;
  fullViewModuleId: string | null;
}

function sameSnapshot(a: StudioNavSnapshot, b: StudioNavSnapshot): boolean {
  return (
    a.language === b.language &&
    a.section === b.section &&
    a.moduleId === b.moduleId &&
    a.fullViewModuleId === b.fullViewModuleId
  );
}

function syncBrowserUrl(url: string) {
  if (typeof window === 'undefined') return;
  window.history.replaceState(null, '', url);
}

export function BeginnerHubClient() {
  const searchParams = useSearchParams();
  const rawLangParam = searchParams.get('lang');
  const langParam = normalizeCourseLanguageId(rawLangParam);
  const sectionParam = parseSectionParam(searchParams.get('section'));

  const store = useBeginnerStore();
  const { state, currentStreak } = store;

  const [selectedLanguage, setSelectedLanguage] =
    useState<CourseLanguageId | null>(langParam);
  const [activeSection, setActiveSection] =
    useState<LanguageEntrySection>(sectionParam);
  const [selectedModuleId, setSelectedModuleId] = useState<string>('');
  const [selectedSubTopicId, setSelectedSubTopicId] = useState<string>('');
  const [fullViewModuleId, setFullViewModuleId] = useState<string | null>(null);
  const [selectedProblemId, setSelectedProblemId] = useState<string | null>(
    null
  );
  const [incomingDraft, setIncomingDraft] =
    useState<IncomingCompilerDraft | null>(null);

  const [navStack, setNavStack] = useState<StudioNavSnapshot[]>(() => {
    const initialSnap: StudioNavSnapshot = {
      language: langParam,
      section: sectionParam,
      moduleId: '',
      fullViewModuleId: null,
    };
    if (langParam) {
      return [
        {
          language: null,
          section: 'chapters',
          moduleId: '',
          fullViewModuleId: null,
        },
        initialSnap,
      ];
    }
    return [initialSnap];
  });

  const [globalSearch, setGlobalSearch] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [languagesExpanded, setLanguagesExpanded] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [rightPanelOpen, setRightPanelOpen] = useState(true);
  const [mobileCompanionOpen, setMobileCompanionOpen] = useState(false);
  const [reviewedSubTopics, setReviewedSubTopics] = useState<string[]>([]);
  const [hoveredRailTooltip, setHoveredRailTooltip] = useState<{
    label: string;
    meta?: string;
    left: number;
    top: number;
  } | null>(null);

  const searchBoxRef = useRef<HTMLDivElement | null>(null);
  const mainScrollRef = useRef<HTMLDivElement | null>(null);
  const pillNavRef = useRef<HTMLElement | null>(null);
  const pillTabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pillIndicator, setPillIndicator] = useState<{
    left: number;
    width: number;
  } | null>(null);

  const showRailTooltip = (
    e: React.MouseEvent<HTMLElement> | React.FocusEvent<HTMLElement>,
    label: string,
    meta?: string
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setHoveredRailTooltip({
      label,
      meta,
      left: rect.left + rect.width / 2,
      top: rect.top - 12,
    });
  };

  const hideRailTooltip = () => setHoveredRailTooltip(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem('codexbase_reviewed_subtopics');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setReviewedSubTopics(parsed.filter((x) => typeof x === 'string'));
        }
      }
    } catch {
      // Ignore storage read issues silently
    }
  }, []);

  const handleToggleSubTopicReviewed = (subTopicId: string) => {
    setReviewedSubTopics((prev) => {
      const exists = prev.includes(subTopicId);
      const next = exists
        ? prev.filter((id) => id !== subTopicId)
        : [...prev, subTopicId];
      try {
        window.localStorage.setItem(
          'codexbase_reviewed_subtopics',
          JSON.stringify(next)
        );
      } catch {
        // Ignore storage write issues silently
      }
      return next;
    });
  };

  const handleMarkSubTopicsReviewed = (subTopicIds: string[]) => {
    setReviewedSubTopics((prev) => {
      const merged = Array.from(new Set([...prev, ...subTopicIds]));
      try {
        window.localStorage.setItem(
          'codexbase_reviewed_subtopics',
          JSON.stringify(merged)
        );
      } catch {
        // Ignore storage write issues silently
      }
      return merged;
    });
  };

  useEffect(() => {
    if (!selectedLanguage) return;
    const mods = getCourseModules(selectedLanguage);
    const probs =
      selectedLanguage === 'java' || selectedLanguage === 'python'
        ? getAllProblemsForLanguage(selectedLanguage)
        : [];
    setSelectedModuleId((prev) =>
      mods.some((m) => m.id === prev) ? prev : mods[0]?.id || ''
    );
    setSelectedSubTopicId((prev) => {
      const targetMod = mods.find((m) => m.id === selectedModuleId) || mods[0];
      return targetMod?.subTopics.some((s) => s.id === prev)
        ? prev
        : targetMod?.subTopics[0]?.id || '';
    });
    setSelectedProblemId((prev) =>
      prev && probs.some((p) => p.id === prev) ? prev : probs[0]?.id || null
    );
    setFullViewModuleId((prev) =>
      prev && mods.some((m) => m.id === prev) ? prev : null
    );
  }, [selectedLanguage, selectedModuleId]);

  useEffect(() => {
    if (!selectedModuleId) return;
    const targetMod = getCourseModules(selectedLanguage || 'python').find(
      (m) => m.id === selectedModuleId
    );
    if (
      targetMod &&
      !targetMod.subTopics.some((s) => s.id === selectedSubTopicId)
    ) {
      setSelectedSubTopicId(targetMod.subTopics[0]?.id || '');
    }
  }, [selectedModuleId, selectedLanguage, selectedSubTopicId]);

  // Close search dropdown on outside click
  useEffect(() => {
    if (!searchFocused) return;
    const handlePointer = (e: MouseEvent) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(e.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    window.addEventListener('mousedown', handlePointer);
    return () => window.removeEventListener('mousedown', handlePointer);
  }, [searchFocused]);

  const companionLang: CourseLanguageId = selectedLanguage || 'python';
  const companionModules = useMemo(
    () => getCourseModules(companionLang),
    [companionLang]
  );
  const activeCompanionModule: CourseModule = useMemo(
    () =>
      companionModules.find((m) => m.id === selectedModuleId) ||
      companionModules[0],
    [companionModules, selectedModuleId]
  );

  // Instant search across all 9 course tracks, chapters, lessons & notes
  const searchResults = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    if (!q) return [];
    const allMods = COURSE_TRACKS.flatMap((t) => getCourseModules(t.id));
    return allMods
      .filter((m) => {
        const trackMeta = getCourseTrackMeta(m.language);
        return (
          m.title.toLowerCase().includes(q) ||
          trackMeta.name.toLowerCase().includes(q) ||
          m.subTopics.some((s) => s.title.toLowerCase().includes(q)) ||
          m.notes.some(
            (n) =>
              n.heading.toLowerCase().includes(q) ||
              n.explanation.toLowerCase().includes(q)
          )
        );
      })
      .slice(0, 7);
  }, [globalSearch]);

  // Overall mastery strength for bottom of sidebar (Orqenly profile strength meter)
  const overallStrength = useMemo(() => {
    const allMods = COURSE_TRACKS.flatMap((t) => getCourseModules(t.id));
    const totalCheckpoints = allMods.reduce(
      (sum, m) => sum + m.videoCheckpoints.length,
      0
    );
    const doneCheckpoints = allMods.reduce(
      (sum, m) =>
        sum +
        m.videoCheckpoints.filter((cp) =>
          state.completedCheckpoints.includes(cp.id)
        ).length,
      0
    );
    const allProblems = [
      ...getAllProblemsForLanguage('python'),
      ...getAllProblemsForLanguage('java'),
    ];
    const doneProblems = allProblems.filter((p) =>
      state.solvedProblems.includes(p.id)
    ).length;
    const total = totalCheckpoints + allProblems.length;
    const done = doneCheckpoints + doneProblems;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return { done, total, pct };
  }, [state.completedCheckpoints, state.solvedProblems]);

  // Per-track chapter completion counts for subtle sidebar metadata
  const trackProgressMap = useMemo(() => {
    const map: Record<string, { done: number; total: number }> = {};
    COURSE_TRACKS.forEach((t) => {
      const mods = getCourseModules(t.id);
      const done = mods.filter((m) =>
        m.videoCheckpoints.every((cp) =>
          state.completedCheckpoints.includes(cp.id)
        )
      ).length;
      map[t.id] = { done, total: mods.length };
    });
    return map;
  }, [state.completedCheckpoints]);

  const pushNavSnapshot = useCallback((next: StudioNavSnapshot) => {
    setNavStack((prev) => {
      const current = prev[prev.length - 1];
      if (current && sameSnapshot(current, next)) {
        return prev;
      }
      return [...prev, next].slice(-30);
    });
  }, []);

  const applyNavSnapshot = useCallback((snap: StudioNavSnapshot) => {
    setSelectedLanguage(snap.language);
    setActiveSection(snap.section);
    setSelectedModuleId(snap.moduleId);
    if (snap.moduleId) {
      const mods = getCourseModules(snap.language || 'python');
      const targetMod = mods.find((m) => m.id === snap.moduleId);
      if (targetMod) {
        setSelectedSubTopicId(targetMod.subTopics[0]?.id || '');
      }
    }
    setFullViewModuleId(snap.fullViewModuleId);
    mainScrollRef.current?.scrollTo({ top: 0 });
    if (snap.language) {
      syncBrowserUrl(`/beginner?lang=${snap.language}&section=${snap.section}`);
    } else {
      syncBrowserUrl('/beginner');
    }
  }, []);

  const canGoBack = navStack.length > 1;

  const handleNavBack = () => {
    if (navStack.length <= 1) return;
    const target = navStack[navStack.length - 2];
    if (!target) return;
    setNavStack((prev) => prev.slice(0, -1));
    applyNavSnapshot(target);
  };

  const handleSelectLanguage = (
    lang: CourseLanguageId,
    section: LanguageEntrySection = 'chapters',
    moduleId?: string,
    fullViewId: string | null = null
  ) => {
    const mods = getCourseModules(lang);
    const probs =
      lang === 'java' || lang === 'python'
        ? getAllProblemsForLanguage(lang)
        : [];
    const targetModId = moduleId || mods[0]?.id || '';
    const targetMod = mods.find((m) => m.id === targetModId) || mods[0];
    setSelectedLanguage(lang);
    setActiveSection(section);
    setSelectedModuleId(targetModId);
    setSelectedSubTopicId(targetMod?.subTopics[0]?.id || '');
    setFullViewModuleId(fullViewId);
    setSelectedProblemId(probs[0]?.id || null);
    setMobileNavOpen(false);
    mainScrollRef.current?.scrollTo({ top: 0 });
    pushNavSnapshot({
      language: lang,
      section,
      moduleId: targetModId,
      fullViewModuleId: fullViewId,
    });
    syncBrowserUrl(`/beginner?lang=${lang}&section=${section}`);
  };

  const handleSelectModule = (moduleId: string) => {
    setSelectedModuleId(moduleId);
    const targetMod = companionModules.find((m) => m.id === moduleId);
    if (targetMod) {
      setSelectedSubTopicId(targetMod.subTopics[0]?.id || '');
    }
    pushNavSnapshot({
      language: selectedLanguage,
      section: activeSection,
      moduleId,
      fullViewModuleId: null,
    });
  };

  const handleOpenFullChapter = (moduleId: string) => {
    setSelectedModuleId(moduleId);
    const targetMod = companionModules.find((m) => m.id === moduleId);
    if (targetMod) {
      setSelectedSubTopicId(targetMod.subTopics[0]?.id || '');
    }
    setFullViewModuleId(moduleId);
    mainScrollRef.current?.scrollTo({ top: 0 });
    pushNavSnapshot({
      language: selectedLanguage,
      section: 'chapters',
      moduleId,
      fullViewModuleId: moduleId,
    });
  };

  const handleCloseFullChapter = () => {
    setFullViewModuleId(null);
    mainScrollRef.current?.scrollTo({ top: 0 });
    pushNavSnapshot({
      language: selectedLanguage,
      section: 'chapters',
      moduleId: selectedModuleId,
      fullViewModuleId: null,
    });
  };

  const handleBackToOverview = () => {
    setSelectedLanguage(null);
    setActiveSection('chapters');
    setFullViewModuleId(null);
    setMobileNavOpen(false);
    mainScrollRef.current?.scrollTo({ top: 0 });
    pushNavSnapshot({
      language: null,
      section: 'chapters',
      moduleId: '',
      fullViewModuleId: null,
    });
    syncBrowserUrl('/beginner');
  };

  const handleSwitchSection = (section: LanguageEntrySection) => {
    const targetLang = selectedLanguage || 'python';
    setMobileNavOpen(false);
    if (!selectedLanguage) {
      handleSelectLanguage(targetLang, section);
      return;
    }
    setFullViewModuleId(null);
    setActiveSection(section);
    mainScrollRef.current?.scrollTo({ top: 0 });
    pushNavSnapshot({
      language: selectedLanguage,
      section,
      moduleId: selectedModuleId,
      fullViewModuleId: null,
    });
    syncBrowserUrl(`/beginner?lang=${targetLang}&section=${section}`);
  };

  const handleOpenCompilerWithStarter = (
    code: string,
    title: string,
    topicId: string
  ) => {
    setIncomingDraft({ code, title, topicId, nonce: Date.now() });
    handleSwitchSection('compiler');
  };

  const handleOpenPracticeProblem = (problemId: string) => {
    setSelectedProblemId(problemId);
    handleSwitchSection('practice');
  };

  const handleOpenVideosForModule = (moduleId: string) => {
    setSelectedModuleId(moduleId);
    const targetMod = companionModules.find((m) => m.id === moduleId);
    if (targetMod) {
      setSelectedSubTopicId(targetMod.subTopics[0]?.id || '');
    }
    setFullViewModuleId(null);
    setActiveSection('videos');
    mainScrollRef.current?.scrollTo({ top: 0 });
    const targetLang = selectedLanguage || 'python';
    pushNavSnapshot({
      language: targetLang,
      section: 'videos',
      moduleId,
      fullViewModuleId: null,
    });
    syncBrowserUrl(`/beginner?lang=${targetLang}&section=videos`);
  };

  const handleOpenNotesForModule = (moduleId: string) => {
    setSelectedModuleId(moduleId);
    const targetMod = companionModules.find((m) => m.id === moduleId);
    if (targetMod) {
      setSelectedSubTopicId(targetMod.subTopics[0]?.id || '');
    }
    setFullViewModuleId(null);
    setActiveSection('notes');
    mainScrollRef.current?.scrollTo({ top: 0 });
    const targetLang = selectedLanguage || 'python';
    pushNavSnapshot({
      language: targetLang,
      section: 'notes',
      moduleId,
      fullViewModuleId: null,
    });
    syncBrowserUrl(`/beginner?lang=${targetLang}&section=notes`);
  };

  const handleOpenChapterFromPlanner = (topicId: string) => {
    setSelectedModuleId(topicId);
    const targetMod = companionModules.find((m) => m.id === topicId);
    if (targetMod) {
      setSelectedSubTopicId(targetMod.subTopics[0]?.id || '');
    }
    setFullViewModuleId(null);
    setActiveSection('chapters');
    mainScrollRef.current?.scrollTo({ top: 0 });
    const targetLang = selectedLanguage || 'python';
    pushNavSnapshot({
      language: targetLang,
      section: 'chapters',
      moduleId: topicId,
      fullViewModuleId: null,
    });
    syncBrowserUrl(`/beginner?lang=${targetLang}&section=chapters`);
  };

  const activeMeta = selectedLanguage
    ? getCourseTrackMeta(selectedLanguage)
    : null;

  const langSnippetsCount =
    selectedLanguage === 'java' || selectedLanguage === 'python'
      ? state.savedSnippets.filter((s) => s.language === selectedLanguage).length
      : 0;

  const trackHeroStats = useMemo(() => {
    const mods = companionModules;
    const totalNotes = mods.reduce((s, m) => s + m.notes.length, 0);
    const totalLabs = mods.reduce((s, m) => s + m.problems.length, 0);
    return {
      totalChapters: mods.length,
      totalNotes,
      totalLabs,
    };
  }, [companionModules]);

  const showFoundationHero =
    Boolean(selectedLanguage && activeMeta) &&
    activeSection !== 'planner' &&
    !fullViewModuleId;

  const isDashboardActive =
    Boolean(selectedLanguage) && activeSection === 'planner';

  const highlightedHeaderTab: LanguageEntrySection | null =
    selectedLanguage && activeSection !== 'planner' ? activeSection : null;

  const activeThemeKey: TrackThemeKey =
    activeSection === 'planner'
      ? 'growth'
      : selectedLanguage || 'all';

  const activeAtmosphere = useMemo(
    () => getTrackAtmosphere(activeThemeKey),
    [activeThemeKey]
  );

  const studioThemeVars = useMemo(
    () => getTrackCssVars(activeAtmosphere),
    [activeAtmosphere]
  );

  // Measure active workflow pill so the floating glass indicator slides smoothly
  useEffect(() => {
    const updatePillIndicator = () => {
      if (!highlightedHeaderTab) {
        setPillIndicator(null);
        return;
      }
      const btn = pillTabRefs.current[highlightedHeaderTab];
      const nav = pillNavRef.current;
      if (!btn || !nav) return;
      setPillIndicator({
        left: btn.offsetLeft,
        width: btn.offsetWidth,
      });
    };
    const raf = window.requestAnimationFrame(updatePillIndicator);
    window.addEventListener('resize', updatePillIndicator);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', updatePillIndicator);
    };
  }, [highlightedHeaderTab, selectedLanguage, isDashboardActive]);

  // Touch-friendly slide-over sidebar content for mobile/tablet (< lg)
  const renderMobileDrawerContent = () => (
    <div className="flex flex-col h-full bg-[rgb(var(--cb-canvas-rgb))] text-[rgb(var(--cb-ink-rgb))]">
      {/* Brand + Close */}
      <div className="h-14 px-5 flex items-center justify-between gap-2 shrink-0">
        <Link
          href="/"
          title="CodexBase Homepage"
          aria-label="CodexBase Homepage"
          className="flex items-center gap-2.5 min-w-0 group"
        >
          <BrandMark className="w-7 h-7 shrink-0" />
          <span className="text-[17px] font-bold tracking-tight text-[rgb(var(--cb-ink-rgb))] truncate">
            CodexBase
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          aria-label="Close navigation menu"
          className="w-8 h-8 rounded-lg hover:bg-[rgba(var(--cb-accent-rgb),0.2)] text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Mobile Search */}
      <div className="px-4 pb-3 border-b border-[rgba(var(--cb-accent-rgb),0.2)] relative shrink-0">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-[rgb(var(--cb-ink-muted-rgb))] absolute left-3 pointer-events-none" />
          <input
            type="text"
            value={globalSearch}
            onFocus={() => setSearchFocused(true)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                setGlobalSearch('');
                setSearchFocused(false);
              }
            }}
            onChange={(e) => {
              setGlobalSearch(e.target.value);
              setSearchFocused(true);
            }}
            placeholder="Search chapters, notes..."
            aria-label="Search chapters and study notes"
            className="w-full h-9 rounded-full bg-[rgb(var(--cb-card-rgb))] hover:bg-[rgb(var(--cb-elevated-rgb))] focus:bg-[rgb(var(--cb-elevated-rgb))] border border-[rgba(var(--cb-accent-rgb),0.25)] focus:border-[rgba(var(--cb-ink-rgb),0.4)] pl-9 pr-8 text-xs font-medium text-[rgb(var(--cb-ink-rgb))] placeholder:text-[rgb(var(--cb-ink-muted-rgb))] focus:outline-none transition-colors"
          />
          {globalSearch && (
            <button
              type="button"
              onClick={() => {
                setGlobalSearch('');
                setSearchFocused(false);
              }}
              aria-label="Clear search"
              className="absolute right-2.5 text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {searchFocused && globalSearch.trim().length > 0 && (
          <div className="absolute left-3 right-3 top-full mt-1.5 rounded-xl bg-[rgb(var(--cb-card-rgb))] border border-[rgba(var(--cb-accent-rgb),0.25)] shadow-2xl p-1.5 z-50 max-h-72 overflow-y-auto no-scrollbar">
            {searchResults.length === 0 ? (
              <p className="px-3 py-4 text-xs text-[rgb(var(--cb-ink-muted-rgb))] text-center">
                No chapters or notes matched &ldquo;{globalSearch}&rdquo;
              </p>
            ) : (
              <div className="divide-y divide-[rgba(var(--cb-accent-rgb),0.15)]">
                {searchResults.map((mod) => {
                  const trackMeta = getCourseTrackMeta(mod.language);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => {
                        handleSelectLanguage(mod.language, 'chapters', mod.id);
                        setSearchFocused(false);
                        setGlobalSearch('');
                      }}
                      className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-[rgba(var(--cb-accent-rgb),0.15)] flex items-center justify-between gap-2.5 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <TechLogo
                          id={trackMeta.logo}
                          className="w-6 h-6 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[rgb(var(--cb-ink-rgb))] truncate">
                            {mod.indexLabel}. {mod.title}
                          </p>
                          <p className="text-[11px] text-[rgb(var(--cb-ink-muted-rgb))] truncate">
                            {trackMeta.name} · {mod.subTopics.length} lessons
                          </p>
                        </div>
                      </div>
                      <span className="text-[11px] font-medium text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums shrink-0">
                        {mod.estimatedMinutes}m
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* All + Languages List */}
      <div className="flex-1 overflow-y-auto no-scrollbar py-3 space-y-4">
        <nav aria-label="Studio overview navigation" className="px-3 space-y-1">
          <button
            type="button"
            onClick={handleBackToOverview}
            aria-current={!selectedLanguage ? 'page' : undefined}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] border transition-colors cursor-pointer ${
              !selectedLanguage
                ? 'font-semibold text-[rgb(var(--cb-ink-rgb))] bg-[rgb(var(--cb-elevated-rgb))] border-[rgba(var(--cb-ink-rgb),0.4)] shadow-[inset_0_1px_0_rgba(239,217,202,0.08)]'
                : 'font-medium text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] hover:bg-[rgb(var(--cb-card-rgb))] border-transparent'
            }`}
          >
            <LayoutGrid
              className={`w-[18px] h-[18px] shrink-0 ${
                !selectedLanguage ? 'text-[rgb(var(--cb-ink-rgb))]' : 'text-[rgb(var(--cb-ink-muted-rgb))]'
              }`}
            />
            <span className="truncate">All Tracks</span>
          </button>
        </nav>

        <div className="mx-4 border-t border-[rgba(var(--cb-accent-rgb),0.2)]" />

        <div className="space-y-1">
          <button
            type="button"
            onClick={() => setLanguagesExpanded((prev) => !prev)}
            aria-expanded={languagesExpanded}
            className="w-full px-5 py-1.5 flex items-center justify-between text-xs font-semibold text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] transition-colors cursor-pointer"
          >
            <span>Languages</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-150 ${
                languagesExpanded ? '' : '-rotate-90'
              }`}
            />
          </button>

          {languagesExpanded && (
            <nav
              aria-label="Select programming language"
              className="px-3 space-y-1"
            >
              {COURSE_TRACKS.map((item) => {
                const isSelected =
                  selectedLanguage === item.id && !isDashboardActive;
                const progress = trackProgressMap[item.id];
                const allDone =
                  progress &&
                  progress.total > 0 &&
                  progress.done === progress.total;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      handleSelectLanguage(
                        item.id,
                        activeSection === 'planner' ? 'chapters' : activeSection
                      )
                    }
                    aria-current={isSelected ? 'page' : undefined}
                    className={`w-full flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl text-[13.5px] border transition-colors cursor-pointer ${
                      isSelected
                        ? 'font-semibold text-[rgb(var(--cb-ink-rgb))] bg-[rgb(var(--cb-elevated-rgb))] border-[rgba(var(--cb-ink-rgb),0.4)] shadow-[inset_0_1px_0_rgba(239,217,202,0.08)]'
                        : 'font-medium text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] hover:bg-[rgb(var(--cb-card-rgb))] border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="w-5 h-5 shrink-0 flex items-center justify-center">
                        <TechLogo id={item.logo} className="w-5 h-5" />
                      </span>
                      <span className="truncate">{item.name}</span>
                    </span>
                    {progress && (
                      <span
                        className={`text-[11px] tabular-nums shrink-0 ${
                          allDone || isSelected
                            ? 'font-semibold text-[rgb(var(--cb-ink-rgb))]'
                            : 'text-[rgb(var(--cb-ink-muted-rgb))]'
                        }`}
                      >
                        {progress.done}/{progress.total}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          )}
        </div>
      </div>

      {/* Bottom Pinned Planner + Mastery + Profile */}
      <div className="shrink-0 px-3 pt-3 pb-4 border-t border-[rgba(var(--cb-accent-rgb),0.2)] space-y-3 bg-[rgb(var(--cb-canvas-rgb))]">
        <button
          type="button"
          onClick={() => handleSwitchSection('planner')}
          aria-current={isDashboardActive ? 'page' : undefined}
          className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-[13.5px] border transition-colors cursor-pointer ${
            isDashboardActive
              ? 'font-semibold text-[rgb(var(--cb-ink-rgb))] bg-[rgb(var(--cb-elevated-rgb))] border-[rgba(var(--cb-ink-rgb),0.4)] shadow-[inset_0_1px_0_rgba(239,217,202,0.08)]'
              : 'font-medium text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] hover:bg-[rgb(var(--cb-card-rgb))] border-transparent'
          }`}
        >
          <span className="flex items-center gap-3 min-w-0">
            <CalendarClock
              className={`w-[18px] h-[18px] shrink-0 ${
                isDashboardActive ? 'text-[rgb(var(--cb-ink-rgb))]' : 'text-[rgb(var(--cb-ink-muted-rgb))]'
              }`}
            />
            <span className="truncate">Planner</span>
          </span>
          <span className="text-[11px] font-semibold text-[rgb(var(--cb-ink2-rgb))] tabular-nums shrink-0">
            {currentStreak}d
          </span>
        </button>

        <div className="px-1.5 space-y-1.5">
          <div className="flex items-center justify-between text-xs tabular-nums">
            <span className="font-semibold text-[rgb(var(--cb-ink-rgb))]">Study mastery</span>
            <span className="font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
              {overallStrength.done}/{overallStrength.total}
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-[rgba(var(--cb-accent-rgb),0.2)] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[rgb(var(--cb-accent-rgb))] to-[rgb(var(--cb-ink-rgb))] transition-all duration-500"
              style={{
                width: `${Math.max(
                  overallStrength.pct,
                  overallStrength.done > 0 ? 6 : 0
                )}%`,
              }}
            />
          </div>
        </div>

        <HeaderAuthMenu variant="sidebar-dark" />
      </div>
    </div>
  );

  return (
    <AppShell overlayHeader={false} hideHeader hideFooter>
      <div
        style={studioThemeVars}
        className="min-h-[100dvh] lg:h-[100dvh] lg:w-screen lg:overflow-hidden w-full bg-[rgb(var(--cb-canvas-rgb))] text-[rgb(var(--cb-ink-rgb))] flex flex-col lg:flex-row lg:p-0 lg:gap-0 relative selection:bg-[rgba(var(--cb-accent-bright-rgb),0.24)] selection:text-[rgb(var(--cb-ink-rgb))] antialiased transition-colors duration-700 ease-out"
      >
        {/* MOBILE / TABLET TOP BAR (< lg) */}
        <header className="lg:hidden sticky top-0 z-30 h-14 px-4 bg-[rgba(var(--cb-canvas-rgb),0.95)] backdrop-blur-md flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open navigation menu"
              className="w-9 h-9 rounded-lg hover:bg-[rgba(var(--cb-accent-rgb),0.2)] text-[rgb(var(--cb-ink-rgb))] flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>

            {canGoBack && (
              <button
                type="button"
                onClick={handleNavBack}
                aria-label="Go back"
                className="w-8 h-8 rounded-full bg-[rgb(var(--cb-card-rgb))] border border-[rgba(var(--cb-accent-rgb),0.25)] text-[rgb(var(--cb-ink-rgb))] flex items-center justify-center cursor-pointer shrink-0"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}

            <Link
              href="/"
              className="flex items-center gap-2 min-w-0 shrink-0"
            >
              <BrandMark className="w-7 h-7 shrink-0" />
              <span className="text-[15px] font-bold tracking-tight text-[rgb(var(--cb-ink-rgb))] truncate">
                CodexBase
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setMobileCompanionOpen((p) => !p)}
              aria-label="Toggle companion panel"
              className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                !selectedLanguage ? '' : 'hidden'
              } ${
                mobileCompanionOpen
                  ? 'bg-[rgba(var(--cb-ink-rgb),0.12)] border-[rgba(var(--cb-ink-rgb),0.4)] text-[rgb(var(--cb-ink-rgb))]'
                  : 'bg-[rgb(var(--cb-card-rgb))] border-[rgba(var(--cb-accent-rgb),0.25)] text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))]'
              }`}
            >
              <PanelRight className="w-4 h-4" />
            </button>
            <HeaderAuthMenu variant="avatar-dark" />
          </div>
        </header>

        {/* Floating Upward Glass Tooltip for Bottom Language Dock */}
        {hoveredRailTooltip && (
          <div
            role="tooltip"
            style={{
              left: hoveredRailTooltip.left,
              top: hoveredRailTooltip.top,
            }}
            className="hidden lg:flex fixed -translate-x-1/2 -translate-y-full z-50 pointer-events-none items-center gap-2 rounded-xl bg-[rgba(var(--cb-card-rgb),0.92)] backdrop-blur-xl border border-[rgba(var(--cb-ink-rgb),0.14)] px-3 py-1.5 shadow-[0_14px_34px_rgba(0,0,0,0.75)] whitespace-nowrap"
          >
            <span className="text-xs font-semibold text-[rgb(var(--cb-ink-rgb))]">
              {hoveredRailTooltip.label}
            </span>
            {hoveredRailTooltip.meta && (
              <span className="text-[11px] font-mono font-medium text-[rgb(var(--cb-ink2-rgb))] tabular-nums">
                {hoveredRailTooltip.meta}
              </span>
            )}
          </div>
        )}

        {/* COLUMN 2: FLUID CENTRAL GLOSSY RAVEN WORKSPACE PANEL */}
        <section
          aria-label="Learning Studio Workspace"
          className="flex-1 min-w-0 min-h-0 lg:h-full bg-[rgb(var(--cb-surface-rgb))] flex flex-col relative overflow-hidden"
        >
          {/* Full-Height Silk Aurora Wash + Dual-Harmonic Mesh + Tinted Constellation (Zero Hard Cutoff) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          >
            {/* Top-to-Bottom Continuous Atmospheric Silk Wash (Hero -> Chapters dissolve) */}
            <div
              className="absolute inset-x-0 top-0 h-[720px] transition-all duration-700 ease-out"
              style={{
                background: `linear-gradient(180deg, ${activeAtmosphere.washTopRgba} 0%, ${activeAtmosphere.washMidRgba} 32%, rgba(var(--cb-surface-rgb), 0.14) 58%, rgba(var(--cb-surface-rgb), 0) 84%)`,
              }}
            />

            {/* Floating Tinted Dot-Matrix Constellation */}
            <div
              className="absolute -inset-6 opacity-30 animate-workspace-grid"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(var(--cb-ink-rgb), 0.18) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
                maskImage:
                  'radial-gradient(ellipse 90% 90% at 55% 42%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.25) 70%, rgba(0,0,0,0) 100%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 90% 90% at 55% 42%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.25) 70%, rgba(0,0,0,0) 100%)',
              }}
            />

            {/* Primary Signature Color Orb (Top-Left behind Foundation Emblem) */}
            <div
              className="absolute -top-32 -left-20 w-[720px] h-[520px] rounded-full blur-3xl animate-ambient-breathe transition-all duration-700 ease-out"
              style={{
                background:
                  'radial-gradient(circle, rgba(var(--cb-orb1-rgb), 0.28) 0%, rgba(var(--cb-orb1-rgb), 0.12) 42%, rgba(var(--cb-surface-rgb), 0) 74%)',
              }}
            />

            {/* Complementary Undertone Counter-Orb (Top-Right Silk Depth) */}
            <div
              className="absolute -top-24 -right-16 w-[520px] h-[420px] rounded-full blur-3xl animate-ambient-breathe transition-all duration-700 ease-out"
              style={{
                animationDelay: '-2.6s',
                background:
                  'radial-gradient(circle, rgba(var(--cb-orb2-rgb), 0.18) 0%, rgba(var(--cb-orb1-rgb), 0.06) 46%, rgba(var(--cb-surface-rgb), 0) 74%)',
              }}
            />

            {/* Lower-Right Ambient Drift Counter-Glow */}
            <div
              className="absolute -bottom-24 -right-12 w-[560px] h-[420px] rounded-full blur-3xl animate-ambient-breathe transition-all duration-700 ease-out"
              style={{
                animationDelay: '-4.2s',
                background:
                  'radial-gradient(circle, rgba(var(--cb-orb2-rgb), 0.16) 0%, rgba(var(--cb-orb1-rgb), 0.08) 46%, rgba(var(--cb-surface-rgb), 0) 74%)',
              }}
            />

            {/* Floating Luminous Theme Motes Top-to-Bottom */}
            {[
              { left: '12%', top: '24%', size: 'w-1.5 h-1.5', delay: '0s', dur: '8.5s' },
              { left: '34%', top: '16%', size: 'w-1 h-1', delay: '-2.1s', dur: '10s' },
              { left: '68%', top: '28%', size: 'w-1.5 h-1.5', delay: '-4.4s', dur: '9.2s' },
              { left: '84%', top: '46%', size: 'w-1 h-1', delay: '-1.5s', dur: '11s' },
              { left: '22%', top: '62%', size: 'w-1 h-1', delay: '-5.8s', dur: '9.8s' },
              { left: '54%', top: '74%', size: 'w-1.5 h-1.5', delay: '-3.2s', dur: '8.8s' },
              { left: '78%', top: '86%', size: 'w-1 h-1', delay: '-6.5s', dur: '10.5s' },
              { left: '42%', top: '90%', size: 'w-1.5 h-1.5', delay: '-0.9s', dur: '9.5s' },
            ].map((mote, i) => (
              <span
                key={i}
                className={`absolute rounded-full animate-workspace-particle ${
                  i % 2 === 0
                    ? 'bg-[rgba(var(--cb-ink-rgb),0.45)] shadow-[0_0_10px_rgba(var(--cb-ink-rgb),0.4)]'
                    : 'bg-[rgba(var(--cb-accent-bright-rgb),0.6)] shadow-[0_0_10px_rgba(var(--cb-orb1-rgb),0.45)]'
                } ${mote.size}`}
                style={{
                  left: mote.left,
                  top: mote.top,
                  animationDelay: mote.delay,
                  animationDuration: mote.dur,
                }}
              />
            ))}
          </div>

          {/* Top Bar: Logo + Back (Left) | Pill Workflow Tabs (Center) | Dashboard + Search + Auth (Right) */}
          <div className="hidden lg:flex shrink-0 px-6 lg:px-7 pt-4 pb-1 bg-transparent items-center justify-between gap-4 z-30 relative">
            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="/"
                aria-label="CodexBase Homepage"
                className="flex items-center justify-center transition-transform duration-200 hover:scale-105 shrink-0"
              >
                <BrandMark className="w-10 h-10" />
              </Link>

              {(canGoBack || selectedLanguage || isDashboardActive) && (
                <button
                  type="button"
                  onClick={handleNavBack}
                  disabled={!canGoBack}
                  title={canGoBack ? 'Go back' : 'No previous view'}
                  aria-label="Go back"
                  className={`inline-flex w-10 h-10 rounded-full items-center justify-center transition-colors shrink-0 ${
                    canGoBack
                      ? 'bg-transparent text-[rgb(var(--cb-ink2-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] hover:bg-[rgba(var(--cb-ink-rgb),0.08)] cursor-pointer'
                      : 'bg-transparent text-[rgb(var(--cb-ink-dim-rgb))] cursor-not-allowed'
                  }`}
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}
            </div>

            {!isDashboardActive && selectedLanguage ? (
              <div className="flex-1 flex items-center justify-center min-w-0">
                <nav
                  ref={pillNavRef}
                  aria-label="Learning workflow sections"
                  className="relative inline-flex items-center gap-1 rounded-full bg-[rgba(var(--cb-card-rgb),0.55)] p-1 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
                >
                  {pillIndicator && (
                    <span
                      aria-hidden="true"
                      style={{
                        transform: `translate3d(${pillIndicator.left}px, 0, 0)`,
                        width: `${pillIndicator.width}px`,
                      }}
                      className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] bg-gradient-to-b from-[rgba(var(--cb-accent-bright-rgb),0.25)] via-[rgba(var(--cb-accent-rgb),0.2)] to-[rgba(var(--cb-elevated-rgb),0.85)] shadow-[0_4px_18px_rgba(14,11,4,0.45)]"
                    />
                  )}
                  {SEQUENTIAL_STEPS.map((step) => {
                    const Icon = step.icon;
                    const active = highlightedHeaderTab === step.id;
                    return (
                      <button
                        key={step.id}
                        ref={(el) => {
                          pillTabRefs.current[step.id] = el;
                        }}
                        type="button"
                        onClick={() => handleSwitchSection(step.id)}
                        className={`relative z-10 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] transition-all duration-200 cursor-pointer whitespace-nowrap active:scale-[0.97] ${
                          active
                            ? 'text-[rgb(var(--cb-ink-rgb))] font-semibold'
                            : 'text-[rgb(var(--cb-ink2-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] font-medium'
                        }`}
                      >
                        <Icon
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            active
                              ? 'text-[rgb(var(--cb-ink-rgb))] scale-110'
                              : 'text-[rgb(var(--cb-ink-muted-rgb))]'
                          }`}
                        />
                        <span>{step.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            ) : (
              <div className="flex-1" />
            )}

            <div className="shrink-0 flex items-center justify-end gap-2">
              {!isDashboardActive && (
                <button
                  type="button"
                  onClick={() => handleSwitchSection('planner')}
                  className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold text-[rgb(var(--cb-ink-rgb))] hover:bg-[rgba(var(--cb-ink-rgb),0.08)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <LayoutDashboard className="w-4 h-4 text-[rgb(var(--cb-accent-bright-rgb))]" />
                  <span>Dashboard</span>
                </button>
              )}

              <div ref={searchBoxRef} className="relative shrink-0 flex items-center justify-end">
              <div
                className={`h-10 rounded-full flex items-center transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden ${
                  searchFocused
                    ? 'w-64 xl:w-72 bg-[rgba(var(--cb-card-rgb),0.65)] pl-3.5 pr-2.5 shadow-[0_10px_28px_rgba(0,0,0,0.4)]'
                    : 'w-10 bg-transparent hover:bg-[rgba(var(--cb-ink-rgb),0.08)] justify-center'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    if (searchFocused) {
                      setGlobalSearch('');
                      setSearchFocused(false);
                    } else {
                      setSearchFocused(true);
                    }
                  }}
                  title="Search chapters, notes"
                  aria-label="Search chapters and study notes"
                  aria-expanded={searchFocused}
                  className="w-5 h-5 flex items-center justify-center text-[rgb(var(--cb-ink2-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] transition-colors cursor-pointer shrink-0"
                >
                  <Search className="w-4 h-4" />
                </button>

                {searchFocused && (
                  <>
                    <input
                      type="text"
                      autoFocus
                      value={globalSearch}
                      onKeyDown={(e) => {
                        if (e.key === 'Escape') {
                          setGlobalSearch('');
                          setSearchFocused(false);
                        }
                      }}
                      onChange={(e) => setGlobalSearch(e.target.value)}
                      placeholder="Search chapters, notes..."
                      aria-label="Search chapters and study notes"
                      className="flex-1 min-w-0 bg-transparent pl-2.5 pr-1 text-xs font-medium text-[rgb(var(--cb-ink-rgb))] placeholder:text-[rgb(var(--cb-ink-muted-rgb))] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (globalSearch) {
                          setGlobalSearch('');
                        } else {
                          setSearchFocused(false);
                        }
                      }}
                      aria-label={globalSearch ? 'Clear search' : 'Close search'}
                      className="w-6 h-6 rounded-full flex items-center justify-center text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] hover:bg-[rgba(var(--cb-accent-rgb),0.2)] transition-colors cursor-pointer shrink-0"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </>
                )}
              </div>

              {searchFocused && globalSearch.trim().length > 0 && (
                <div className="absolute right-0 top-full mt-2 w-80 max-w-[90vw] rounded-2xl bg-[rgb(var(--cb-card-rgb))] border border-[rgba(var(--cb-accent-rgb),0.3)] shadow-[0_20px_50px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(239,217,202,0.08)] p-2 z-50 max-h-72 overflow-y-auto no-scrollbar">
                  {searchResults.length === 0 ? (
                    <p className="px-3 py-4 text-xs text-[rgb(var(--cb-ink-muted-rgb))] text-center">
                      No chapters or notes matched &ldquo;{globalSearch}&rdquo;
                    </p>
                  ) : (
                    <div className="divide-y divide-[rgba(var(--cb-accent-rgb),0.15)]">
                      {searchResults.map((mod) => {
                        const trackMeta = getCourseTrackMeta(mod.language);
                        return (
                          <button
                            key={mod.id}
                            type="button"
                            onClick={() => {
                              handleSelectLanguage(
                                mod.language,
                                'chapters',
                                mod.id
                              );
                              setSearchFocused(false);
                              setGlobalSearch('');
                            }}
                            className="w-full text-left px-2.5 py-2 rounded-xl hover:bg-[rgba(var(--cb-accent-rgb),0.15)] flex items-center justify-between gap-2.5 transition-colors cursor-pointer"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <TechLogo
                                id={trackMeta.logo}
                                className="w-6 h-6 shrink-0"
                              />
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-[rgb(var(--cb-ink-rgb))] truncate">
                                  {mod.indexLabel}. {mod.title}
                                </p>
                                <p className="text-[11px] text-[rgb(var(--cb-ink-muted-rgb))] truncate">
                                  {trackMeta.name} · {mod.subTopics.length}{' '}
                                  lessons
                                </p>
                              </div>
                            </div>
                            <span className="text-[11px] font-medium text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums shrink-0">
                              {mod.estimatedMinutes}m
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
              </div>

              <HeaderAuthMenu variant="avatar-dark" />
            </div>
          </div>

          {/* Full-Width Independent Scrollable Raven Workspace Content */}
          <div
            ref={mainScrollRef}
            className="relative z-10 flex-1 min-w-0 min-h-0 lg:overflow-y-auto no-scrollbar pt-1 bg-transparent"
          >
            <div className="w-full lg:pb-24">
              {!isDashboardActive && selectedLanguage && (
                <nav
                  aria-label="Learning workflow sections"
                  className="lg:hidden flex items-center gap-2 overflow-x-auto no-scrollbar px-4 sm:px-6 pb-3"
                >
                  {SEQUENTIAL_STEPS.map((step) => {
                    const Icon = step.icon;
                    const active = highlightedHeaderTab === step.id;
                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => handleSwitchSection(step.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-[rgba(var(--cb-ink-rgb),0.14)] border-[rgba(var(--cb-accent-rgb),0.55)] text-[rgb(var(--cb-ink-rgb))] font-semibold'
                            : 'bg-[rgba(var(--cb-accent-rgb),0.15)] hover:bg-[rgba(var(--cb-ink-rgb),0.11)] border-[rgba(var(--cb-accent-rgb),0.2)] text-[rgb(var(--cb-ink2-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] font-medium'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{step.label}</span>
                      </button>
                    );
                  })}
                </nav>
              )}

              {showFoundationHero && activeMeta && activeCompanionModule && (
                <div className="px-4 sm:px-6 lg:px-7">
                  <BeginnerFoundationHero meta={activeMeta} />
                </div>
              )}

              {/* Parallel Workspace Row: Flush Horizontal Line Under Banner + Zero-Gap Thin Vertical Divider */}
              <div
                className={`flex flex-col lg:flex-row lg:items-stretch gap-0 ${
                  showFoundationHero
                    ? 'border-t border-[rgba(var(--cb-ink-rgb),0.12)]'
                    : ''
                }`}
              >
                <div
                  className={
                    selectedLanguage &&
                    activeMeta &&
                    activeSection === 'chapters' &&
                    !fullViewModuleId
                      ? 'flex-1 min-w-0'
                      : 'flex-1 min-w-0 px-4 sm:px-6 lg:px-7 pt-5 pb-6'
                  }
                >
                  {!selectedLanguage && !rightPanelOpen && (
                    <div className="hidden lg:flex justify-end mb-2">
                      <button
                        type="button"
                        onClick={() => setRightPanelOpen(true)}
                        title="Expand panel"
                        aria-label="Expand right panel"
                        className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium bg-[rgba(var(--cb-ink-rgb),0.06)] hover:bg-[rgba(var(--cb-ink-rgb),0.12)] text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] transition-all cursor-pointer"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                        <span>Expand</span>
                      </button>
                    </div>
                  )}

                  {!selectedLanguage || !activeMeta ? (
                    <LanguagePickerStage
                      completedCheckpoints={state.completedCheckpoints}
                      solvedProblems={state.solvedProblems}
                      onSelectLanguage={handleSelectLanguage}
                    />
                  ) : (
                    <div>
                      {activeSection === 'chapters' ? (
                        <BeginnerChaptersSequence
                          language={selectedLanguage}
                          selectedModuleId={selectedModuleId}
                          selectedSubTopicId={selectedSubTopicId}
                          reviewedSubTopics={reviewedSubTopics}
                          fullViewModuleId={fullViewModuleId}
                          onSelectModule={handleSelectModule}
                          onSelectSubTopic={(subId) => {
                            setSelectedSubTopicId(subId);
                          }}
                          onToggleSubTopicReviewed={handleToggleSubTopicReviewed}
                          onOpenFullChapter={handleOpenFullChapter}
                          onCloseFullChapter={handleCloseFullChapter}
                          completedCheckpoints={state.completedCheckpoints}
                          solvedProblems={state.solvedProblems}
                          onCompleteCheckpoint={store.markCheckpointComplete}
                          onOpenVideos={handleOpenVideosForModule}
                          onOpenCompiler={handleOpenCompilerWithStarter}
                          onOpenProblem={handleOpenPracticeProblem}
                        />
                      ) : activeSection === 'videos' ? (
                        <BeginnerVideosView
                          language={selectedLanguage}
                          selectedModuleId={selectedModuleId}
                          onSelectLanguage={(lang) =>
                            handleSelectLanguage(lang, 'videos')
                          }
                          onSelectModule={setSelectedModuleId}
                          completedCheckpoints={state.completedCheckpoints}
                          onCompleteCheckpoint={store.markCheckpointComplete}
                          onOpenNotes={handleOpenNotesForModule}
                        />
                      ) : activeSection === 'notes' ? (
                        <BeginnerNotesView
                          language={selectedLanguage}
                          selectedModuleId={selectedModuleId}
                          onSelectModule={setSelectedModuleId}
                          onTryInCompiler={handleOpenCompilerWithStarter}
                        />
                      ) : activeSection === 'compiler' ? (
                        <BeginnerCompilerStudio
                          language={selectedLanguage}
                          snippets={state.savedSnippets}
                          incomingDraft={incomingDraft}
                          onSaveSnippet={store.saveSnippet}
                          onDeleteSnippet={store.deleteSnippet}
                          onRunRecorded={() => store.bumpTodayActivity(1)}
                        />
                      ) : activeSection === 'practice' ? (
                        <BeginnerPracticeHub
                          language={selectedLanguage}
                          selectedProblemId={selectedProblemId}
                          onSelectProblem={setSelectedProblemId}
                          solvedProblems={state.solvedProblems}
                          solvedExternal={state.solvedExternal}
                          completedCheckpoints={state.completedCheckpoints}
                          onProblemSolved={store.markProblemSolved}
                          onToggleExternalSolved={store.toggleExternalSolved}
                          onCompleteCheckpoint={store.markCheckpointComplete}
                          onSelectLanguage={(lang) =>
                            handleSelectLanguage(lang, 'practice')
                          }
                        />
                      ) : (
                        <BeginnerGrowthPlanner
                          language={
                            selectedLanguage === 'java' ||
                            selectedLanguage === 'python'
                              ? selectedLanguage
                              : 'python'
                          }
                          currentStreak={currentStreak}
                          dailyStudyTime={state.dailyStudyTime}
                          completedCheckpoints={state.completedCheckpoints}
                          solvedProblems={state.solvedProblems}
                          savedFilesCount={langSnippetsCount}
                          activityByDate={state.activityByDate}
                          plannerItems={state.plannerItems}
                          onChangeDailyStudyTime={store.setDailyStudyTime}
                          onAddPlannerItem={store.addPlannerItem}
                          onUpdatePlannerItem={store.updatePlannerItem}
                          onTogglePlannerItem={store.togglePlannerItem}
                          onDeletePlannerItem={store.deletePlannerItem}
                          onGenerateSpacedRecall={store.generateSpacedRecall}
                          onOpenTopic={handleOpenChapterFromPlanner}
                        />
                      )}
                    </div>
                  )}
                </div>

                {/* Parallel Right Companion Panel (All Tracks: Planner & Growth; merged into Chapters for individual languages) */}
                {!selectedLanguage && rightPanelOpen && (
                  <aside
                    aria-label={
                      !selectedLanguage
                        ? 'Planner and growth panel'
                        : 'Chapter sub-topics and concept study panel'
                    }
                    className="hidden lg:flex lg:flex-col w-[clamp(300px,24vw,390px)] shrink-0 bg-transparent lg:border-l lg:border-[rgba(var(--cb-ink-rgb),0.12)] lg:px-5 pt-3.5 pb-6"
                  >
                    <div className="flex justify-end mb-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => setRightPanelOpen(false)}
                        title="Collapse panel"
                        aria-label="Collapse right panel"
                        className="w-7 h-7 rounded-full bg-[rgba(var(--cb-ink-rgb),0.06)] hover:bg-[rgba(var(--cb-ink-rgb),0.14)] text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] flex items-center justify-center transition-all cursor-pointer"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
                      <BeginnerRightCompanion
                        mode={!selectedLanguage ? 'planner-growth' : 'chapter'}
                        language={companionLang}
                        activeModule={activeCompanionModule}
                        selectedSubTopicId={selectedSubTopicId}
                        reviewedSubTopics={reviewedSubTopics}
                        onSelectSubTopic={setSelectedSubTopicId}
                        onToggleSubTopicReviewed={handleToggleSubTopicReviewed}
                        onMarkSubTopicsReviewed={handleMarkSubTopicsReviewed}
                        onOpenFullChapter={(modId) => {
                          if (!selectedLanguage) {
                            handleSelectLanguage(
                              companionLang,
                              'chapters',
                              modId,
                              modId
                            );
                          } else {
                            handleOpenFullChapter(modId);
                            setActiveSection('chapters');
                          }
                        }}
                        completedCheckpoints={state.completedCheckpoints}
                        onCompleteCheckpoint={store.markCheckpointComplete}
                        currentStreak={currentStreak}
                        dailyStudyTime={state.dailyStudyTime}
                        solvedProblems={state.solvedProblems}
                        activityByDate={state.activityByDate}
                        plannerItems={state.plannerItems}
                        onTogglePlannerItem={store.togglePlannerItem}
                        onAddPlannerItem={store.addPlannerItem}
                        onOpenPlannerSection={(lang) =>
                          handleSelectLanguage(lang || 'python', 'planner')
                        }
                      />
                    </div>
                  </aside>
                )}
              </div>
            </div>
          </div>
          {/* Subtle bottom atmospheric fade behind the floating glass dock */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute inset-x-0 bottom-0 h-20 z-20"
            style={{
              background:
                'linear-gradient(to top, rgba(var(--cb-surface-rgb), 0.9) 0%, rgba(var(--cb-surface-rgb), 0.35) 55%, rgba(var(--cb-surface-rgb), 0) 100%)',
            }}
          />

          {/* FLOATING BOTTOM GLASS LANGUAGE DOCK (Desktop lg+) */}
          <nav
            aria-label="All tracks and programming languages"
            className="hidden lg:flex fixed bottom-5 left-1/2 -translate-x-1/2 z-40 items-center gap-1 rounded-2xl bg-[rgba(var(--cb-card-rgb),0.8)] backdrop-blur-2xl border border-[rgba(var(--cb-ink-rgb),0.12)] px-2.5 py-2 shadow-[0_22px_54px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(239,217,202,0.12)] select-none"
          >
            {/* All Tracks */}
            <button
              type="button"
              onClick={handleBackToOverview}
              onMouseEnter={(e) =>
                showRailTooltip(
                  e,
                  'All Tracks',
                  `${overallStrength.done}/${overallStrength.total}`
                )
              }
              onMouseLeave={hideRailTooltip}
              onFocus={(e) =>
                showRailTooltip(
                  e,
                  'All Tracks',
                  `${overallStrength.done}/${overallStrength.total}`
                )
              }
              onBlur={hideRailTooltip}
              aria-label="All Tracks"
              aria-current={!selectedLanguage ? 'page' : undefined}
              className={`relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:scale-110 active:scale-95 cursor-pointer shrink-0 ${
                !selectedLanguage
                  ? 'bg-[rgba(var(--cb-orb1-rgb),0.22)] text-[rgb(var(--cb-ink-rgb))]'
                  : 'bg-transparent text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] hover:bg-[rgba(var(--cb-ink-rgb),0.08)]'
              }`}
            >
              <LayoutGrid className="w-[19px] h-[19px] text-current" />
              {!selectedLanguage && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0.5 w-1.5 h-1.5 rounded-full bg-[rgb(var(--cb-accent-bright-rgb))] shadow-[0_0_8px_rgba(var(--cb-orb1-rgb),0.95)]"
                />
              )}
            </button>

            <div className="w-px h-6 bg-[rgba(var(--cb-ink-rgb),0.12)] mx-1 shrink-0" />

            {/* Programming Language Tracks */}
            {COURSE_TRACKS.map((item) => {
              const isSelected =
                selectedLanguage === item.id && !isDashboardActive;
              const progress = trackProgressMap[item.id];
              const progressLabel = progress
                ? `${progress.done}/${progress.total}`
                : undefined;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    handleSelectLanguage(
                      item.id,
                      activeSection === 'planner' ? 'chapters' : activeSection
                    )
                  }
                  onMouseEnter={(e) =>
                    showRailTooltip(e, item.name, progressLabel)
                  }
                  onMouseLeave={hideRailTooltip}
                  onFocus={(e) => showRailTooltip(e, item.name, progressLabel)}
                  onBlur={hideRailTooltip}
                  aria-label={item.name}
                  aria-current={isSelected ? 'page' : undefined}
                  className={`relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:scale-110 active:scale-95 cursor-pointer shrink-0 ${
                    isSelected
                      ? 'bg-[rgba(var(--cb-orb1-rgb),0.22)]'
                      : 'bg-transparent opacity-85 hover:opacity-100 hover:bg-[rgba(var(--cb-ink-rgb),0.08)]'
                  }`}
                >
                  <TechLogo id={item.logo} className="w-[22px] h-[22px]" />
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0.5 w-1.5 h-1.5 rounded-full bg-[rgb(var(--cb-accent-bright-rgb))] shadow-[0_0_8px_rgba(var(--cb-orb1-rgb),0.95)]"
                    />
                  )}
                </button>
              );
            })}

            <div className="w-px h-6 bg-[rgba(var(--cb-ink-rgb),0.12)] mx-1 shrink-0" />

            {/* Growth & Planner Shortcut */}
            <button
              type="button"
              onClick={() => handleSwitchSection('planner')}
              onMouseEnter={(e) =>
                showRailTooltip(e, 'Planner & Growth', `${currentStreak}d`)
              }
              onMouseLeave={hideRailTooltip}
              onFocus={(e) =>
                showRailTooltip(e, 'Planner & Growth', `${currentStreak}d`)
              }
              onBlur={hideRailTooltip}
              aria-label="Growth and Planner"
              aria-current={isDashboardActive ? 'page' : undefined}
              className={`relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:scale-110 active:scale-95 cursor-pointer shrink-0 ${
                isDashboardActive
                  ? 'bg-[rgba(var(--cb-orb1-rgb),0.22)] text-[rgb(var(--cb-ink-rgb))]'
                  : 'bg-transparent text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] hover:bg-[rgba(var(--cb-ink-rgb),0.08)]'
              }`}
            >
              <CalendarClock className="w-[19px] h-[19px]" />
              {isDashboardActive && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0.5 w-1.5 h-1.5 rounded-full bg-[rgb(var(--cb-accent-bright-rgb))] shadow-[0_0_8px_rgba(var(--cb-orb1-rgb),0.95)]"
                />
              )}
            </button>
          </nav>
        </section>

        {/* MOBILE / TABLET SLIDE-OVER LEFT NAVIGATION DRAWER (< lg) */}
        {mobileNavOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Studio navigation drawer"
            className="lg:hidden fixed inset-0 z-50 flex"
          >
            <div
              onClick={() => setMobileNavOpen(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-xs"
            />
            <div className="relative z-10 w-[272px] max-w-[85vw] h-full shadow-2xl overflow-hidden">
              {renderMobileDrawerContent()}
            </div>
          </div>
        )}

        {/* TABLET / MOBILE SLIDE-OVER RIGHT COMPANION DRAWER (< lg, All Tracks) */}
        {!selectedLanguage && mobileCompanionOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={
              !selectedLanguage
                ? 'Planner and growth panel'
                : 'Chapter sub-topics and concept study panel'
            }
            className="lg:hidden fixed inset-0 z-50 flex justify-end"
          >
            <div
              onClick={() => setMobileCompanionOpen(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-xs"
            />
            <div className="relative z-10 w-full max-w-[360px] h-full bg-[rgb(var(--cb-surface-rgb))] shadow-2xl overflow-hidden flex flex-col">
              <div className="h-12 px-4 border-b border-[rgba(var(--cb-accent-rgb),0.2)] flex items-center justify-between shrink-0 bg-[rgb(var(--cb-surface-rgb))]">
                <span className="text-xs font-semibold text-[rgb(var(--cb-ink-rgb))]">
                  {!selectedLanguage ? 'Planner & Growth' : 'Chapter Outline'}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileCompanionOpen(false)}
                  aria-label="Close panel"
                  className="w-7 h-7 rounded-lg hover:bg-[rgba(var(--cb-accent-rgb),0.2)] text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 overflow-hidden">
                <BeginnerRightCompanion
                  mode={!selectedLanguage ? 'planner-growth' : 'chapter'}
                  language={companionLang}
                  activeModule={activeCompanionModule}
                  selectedSubTopicId={selectedSubTopicId}
                  reviewedSubTopics={reviewedSubTopics}
                  onSelectSubTopic={setSelectedSubTopicId}
                  onToggleSubTopicReviewed={handleToggleSubTopicReviewed}
                  onMarkSubTopicsReviewed={handleMarkSubTopicsReviewed}
                  onOpenFullChapter={(modId) => {
                    setMobileCompanionOpen(false);
                    if (!selectedLanguage) {
                      handleSelectLanguage(
                        companionLang,
                        'chapters',
                        modId,
                        modId
                      );
                    } else {
                      handleOpenFullChapter(modId);
                      setActiveSection('chapters');
                    }
                  }}
                  completedCheckpoints={state.completedCheckpoints}
                  onCompleteCheckpoint={store.markCheckpointComplete}
                  currentStreak={currentStreak}
                  dailyStudyTime={state.dailyStudyTime}
                  solvedProblems={state.solvedProblems}
                  activityByDate={state.activityByDate}
                  plannerItems={state.plannerItems}
                  onTogglePlannerItem={store.togglePlannerItem}
                  onAddPlannerItem={store.addPlannerItem}
                  onOpenPlannerSection={(lang) => {
                    setMobileCompanionOpen(false);
                    handleSelectLanguage(lang || 'python', 'planner');
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
