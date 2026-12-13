'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Circle,
  Clock,
  Flame,
  Plus,
} from 'lucide-react';
import {
  type CourseLanguageId,
  type CourseModule,
  getAllProblemsForLanguage,
  getCourseTrackMeta,
  getModulesForLanguage,
} from '@/data/beginnerCurriculum';
import type { PlannerItem } from '@/hooks/useBeginnerStore';
import { BeginnerLanguage } from '@/lib/beginnerRunner';

export type RightCompanionMode = 'chapter' | 'planner-growth';

interface BeginnerRightCompanionProps {
  mode: RightCompanionMode;
  language: CourseLanguageId;
  activeModule: CourseModule;
  selectedSubTopicId?: string;
  reviewedSubTopics?: string[];
  onSelectSubTopic?: (subTopicId: string) => void;
  onToggleSubTopicReviewed?: (subTopicId: string) => void;
  onMarkSubTopicsReviewed?: (subTopicIds: string[]) => void;
  onOpenFullChapter?: (moduleId: string) => void;
  completedCheckpoints: string[];
  onCompleteCheckpoint: (checkpointId: string) => void;
  // Planner & Growth props (shown on the Overview section)
  currentStreak?: number;
  dailyStudyTime?: string;
  solvedProblems?: string[];
  activityByDate?: Record<string, number>;
  plannerItems?: PlannerItem[];
  onTogglePlannerItem?: (id: string) => void;
  onAddPlannerItem?: (item: Omit<PlannerItem, 'id'>) => void;
  onOpenPlannerSection?: (lang?: BeginnerLanguage) => void;
  embeddedInUnifiedStage?: boolean;
}

const DAYS_ORDER: PlannerItem['dayOfWeek'][] = [
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
  'Sun',
];

function dateKeyOffset(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

export function BeginnerRightCompanion({
  mode,
  language,
  activeModule,
  selectedSubTopicId,
  reviewedSubTopics = [],
  onSelectSubTopic,
  onToggleSubTopicReviewed,
  onMarkSubTopicsReviewed,
  onOpenFullChapter,
  completedCheckpoints,
  onCompleteCheckpoint,
  currentStreak = 1,
  dailyStudyTime = '19:00',
  solvedProblems = [],
  activityByDate = {},
  plannerItems = [],
  onTogglePlannerItem,
  onAddPlannerItem,
  onOpenPlannerSection,
}: BeginnerRightCompanionProps) {
  if (mode === 'planner-growth') {
    return (
      <AllSectionPlannerGrowthPanel
        currentStreak={currentStreak}
        dailyStudyTime={dailyStudyTime}
        completedCheckpoints={completedCheckpoints}
        solvedProblems={solvedProblems}
        activityByDate={activityByDate}
        plannerItems={plannerItems}
        onTogglePlannerItem={onTogglePlannerItem}
        onAddPlannerItem={onAddPlannerItem}
        onOpenPlannerSection={onOpenPlannerSection}
      />
    );
  }

  return (
    <ChapterTopicsOutlinePanel
      language={language}
      activeModule={activeModule}
      selectedSubTopicId={selectedSubTopicId}
      reviewedSubTopics={reviewedSubTopics}
      onSelectSubTopic={onSelectSubTopic}
      onToggleSubTopicReviewed={onToggleSubTopicReviewed}
      onMarkSubTopicsReviewed={onMarkSubTopicsReviewed}
      onOpenFullChapter={onOpenFullChapter}
      completedCheckpoints={completedCheckpoints}
      onCompleteCheckpoint={onCompleteCheckpoint}
    />
  );
}

interface ChapterTopicsOutlinePanelProps {
  language: CourseLanguageId;
  activeModule: CourseModule;
  selectedSubTopicId?: string;
  reviewedSubTopics: string[];
  onSelectSubTopic?: (subTopicId: string) => void;
  onToggleSubTopicReviewed?: (subTopicId: string) => void;
  onMarkSubTopicsReviewed?: (subTopicIds: string[]) => void;
  onOpenFullChapter?: (moduleId: string) => void;
  completedCheckpoints: string[];
  onCompleteCheckpoint: (checkpointId: string) => void;
}

function ChapterTopicsOutlinePanel({
  language,
  activeModule,
  selectedSubTopicId,
  reviewedSubTopics,
  onSelectSubTopic,
  onToggleSubTopicReviewed,
  onMarkSubTopicsReviewed,
  onOpenFullChapter,
  completedCheckpoints,
  onCompleteCheckpoint,
}: ChapterTopicsOutlinePanelProps) {
  const meta = getCourseTrackMeta(language);
  const checkpoint = activeModule.videoCheckpoints[0];
  const cpDone = checkpoint
    ? completedCheckpoints.includes(checkpoint.id)
    : false;

  const [mainOpen, setMainOpen] = useState(true);
  const [openSubIds, setOpenSubIds] = useState<string[]>(() =>
    activeModule.subTopics[0]?.id ? [activeModule.subTopics[0].id] : []
  );

  // Sync open sub-topic when switching chapters or selecting a sub-topic externally
  useEffect(() => {
    setMainOpen(true);
    const targetId =
      selectedSubTopicId &&
      activeModule.subTopics.some((s) => s.id === selectedSubTopicId)
        ? selectedSubTopicId
        : activeModule.subTopics[0]?.id;
    if (targetId) {
      setOpenSubIds((prev) =>
        prev.includes(targetId) ? prev : [targetId]
      );
    }
  }, [activeModule.id, activeModule.subTopics, selectedSubTopicId]);

  const reviewedCount = useMemo(
    () =>
      activeModule.subTopics.filter((s) => reviewedSubTopics.includes(s.id))
        .length,
    [activeModule.subTopics, reviewedSubTopics]
  );

  const totalSubTopics = activeModule.subTopics.length;
  const displayCount = cpDone ? totalSubTopics : reviewedCount;
  const masteryPct =
    totalSubTopics > 0 ? Math.round((displayCount / totalSubTopics) * 100) : 0;

  const handleToggleSubAccordion = (subId: string) => {
    setOpenSubIds((prev) =>
      prev.includes(subId) ? prev.filter((id) => id !== subId) : [...prev, subId]
    );
    onSelectSubTopic?.(subId);
  };

  const handleMarkMainComplete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (checkpoint) {
      onCompleteCheckpoint(checkpoint.id);
    }
    if (onMarkSubTopicsReviewed) {
      onMarkSubTopicsReviewed(activeModule.subTopics.map((s) => s.id));
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#16110B] text-[#EFD9CA] overflow-y-auto no-scrollbar">
      <div className="p-5 space-y-5 flex-1">
        {/* Chapter Header + Progress */}
        <div className="space-y-3.5 pb-4 border-b border-[#3D2B1F]">
          <div className="flex items-start justify-between gap-2.5">
            <button
              type="button"
              onClick={() => setMainOpen((p) => !p)}
              onDoubleClick={() => onOpenFullChapter?.(activeModule.id)}
              aria-expanded={mainOpen}
              className="flex items-start gap-2 min-w-0 flex-1 text-left cursor-pointer group"
            >
              <ChevronRight
                className={`w-4 h-4 text-[#A68975] group-hover:text-[#EFD9CA] shrink-0 mt-0.5 transition-transform duration-200 ${
                  mainOpen ? 'rotate-90' : ''
                }`}
              />
              <div className="min-w-0 space-y-0.5">
                <h2 className="text-[15px] font-semibold tracking-tight text-[#EFD9CA] leading-snug">
                  {activeModule.indexLabel}. {activeModule.title}
                </h2>
                <p className="text-xs font-medium text-[#A68975]">
                  {meta.name} Outline
                </p>
              </div>
            </button>

            <div className="flex items-center gap-2 shrink-0 pt-0.5">
              <span className="text-xs font-semibold text-[#A68975] tabular-nums">
                {displayCount}/{totalSubTopics}
              </span>
              {checkpoint && (
                <button
                  type="button"
                  onClick={handleMarkMainComplete}
                  title={
                    cpDone ? 'Chapter completed' : 'Mark all lessons complete'
                  }
                  aria-label={
                    cpDone ? 'Chapter completed' : 'Mark all lessons complete'
                  }
                  className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                    cpDone || displayCount === totalSubTopics
                      ? 'bg-[#EFD9CA] text-[#0E0B04]'
                      : 'bg-[#241C0F] border border-[#926049]/32 text-[#A68975] hover:border-[#EFD9CA]/45 hover:text-[#EFD9CA]'
                  }`}
                >
                  {cpDone || displayCount === totalSubTopics ? (
                    <Check className="w-3.5 h-3.5 stroke-[2.75]" />
                  ) : (
                    <Plus className="w-3.5 h-3.5" />
                  )}
                </button>
              )}
            </div>
          </div>

          <div className="h-1.5 rounded-full bg-[#3D2B1F] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#EFD9CA] transition-all duration-300"
              style={{ width: `${masteryPct}%` }}
            />
          </div>
        </div>

        {/* Collapsible Dark Sub-Topics */}
        {mainOpen && (
          <section
            aria-label="Chapter sub-topics and concepts"
            className="space-y-2.5"
          >
            {activeModule.subTopics.map((sub) => {
              const isOpen = openSubIds.includes(sub.id);
              const understood =
                cpDone || reviewedSubTopics.includes(sub.id);

              return (
                <div
                  key={sub.id}
                  className={`px-3.5 py-3 transition-colors rounded-xl border ${
                    isOpen
                      ? 'bg-[#241C0F] border-[#543B2B]'
                      : 'bg-[#16110B] border-[#3D2B1F] hover:bg-[#241C0F]/75'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleSubAccordion(sub.id)}
                      onDoubleClick={() => onOpenFullChapter?.(activeModule.id)}
                      aria-expanded={isOpen}
                      className="flex items-center gap-2 min-w-0 flex-1 text-left cursor-pointer group py-0.5"
                    >
                      <ChevronRight
                        className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                          isOpen
                            ? 'rotate-90 text-[#EFD9CA]'
                            : 'text-[#A68975] group-hover:text-[#EFD9CA]'
                        }`}
                      />
                      <span
                        className={`text-xs font-mono tabular-nums font-semibold shrink-0 ${
                          isOpen ? 'text-[#EFD9CA]' : 'text-[#A68975]'
                        }`}
                      >
                        {sub.indexLabel}
                      </span>
                      <h3
                        className={`text-[13px] font-semibold leading-snug truncate ${
                          isOpen
                            ? 'text-[#EFD9CA]'
                            : 'text-[#D7BAA6] group-hover:text-[#EFD9CA]'
                        }`}
                      >
                        {sub.title}
                      </h3>
                    </button>

                    {onToggleSubTopicReviewed && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleSubTopicReviewed(sub.id);
                        }}
                        title={
                          understood
                            ? 'Understood'
                            : 'Mark sub-topic understood'
                        }
                        aria-label={
                          understood
                            ? 'Understood'
                            : 'Mark sub-topic understood'
                        }
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                          understood
                            ? 'bg-[#EFD9CA] text-[#0E0B04]'
                            : 'bg-[#1C150F] border border-[#543B2B] text-transparent hover:border-[#EFD9CA]/45 hover:text-[#EFD9CA]/70'
                        }`}
                      >
                        <Check className="w-3 h-3 stroke-[3]" />
                      </button>
                    )}
                  </div>

                  {/* Ordered Concepts Inside Sub-Topic when Expanded */}
                  {isOpen && (
                    <ol className="mt-3 ml-[1.1rem] pl-3 border-l border-[#2A352E] space-y-2.5 pb-1">
                      {sub.items.map((item) => (
                        <li
                          key={`${sub.id}-${item.label}`}
                          className="flex flex-col gap-0.5"
                        >
                          <span className="text-xs font-semibold leading-snug text-[#EFD9CA]">
                            {item.label}
                          </span>
                          <span className="text-xs text-[#A68975] leading-relaxed">
                            {item.detail}
                          </span>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              );
            })}
          </section>
        )}
      </div>
    </div>
  );
}

interface AllSectionPlannerGrowthPanelProps {
  currentStreak: number;
  dailyStudyTime: string;
  completedCheckpoints: string[];
  solvedProblems: string[];
  activityByDate: Record<string, number>;
  plannerItems: PlannerItem[];
  onTogglePlannerItem?: (id: string) => void;
  onAddPlannerItem?: (item: Omit<PlannerItem, 'id'>) => void;
  onOpenPlannerSection?: (lang?: BeginnerLanguage) => void;
}

function AllSectionPlannerGrowthPanel({
  currentStreak,
  dailyStudyTime,
  completedCheckpoints,
  solvedProblems,
  activityByDate,
  plannerItems,
  onTogglePlannerItem,
  onAddPlannerItem,
  onOpenPlannerSection,
}: AllSectionPlannerGrowthPanelProps) {
  const [quickTitle, setQuickTitle] = useState('');
  const [quickLang, setQuickLang] = useState<BeginnerLanguage>('python');

  const todayDow = useMemo(() => {
    const idx = (new Date().getDay() + 6) % 7;
    return DAYS_ORDER[idx];
  }, []);

  const upcomingSessions = useMemo(() => {
    const pending = plannerItems.filter((item) => !item.completed);
    const done = plannerItems.filter((item) => item.completed);
    return [...pending, ...done].slice(0, 4);
  }, [plannerItems]);

  const weeklyBars = useMemo(() => {
    const today = new Date();
    const mondayOffset = -((today.getDay() + 6) % 7);
    return DAYS_ORDER.map((day, idx) => ({
      day,
      initial: day.slice(0, 1),
      count: activityByDate[dateKeyOffset(mondayOffset + idx)] || 0,
      isToday: day === todayDow,
    }));
  }, [activityByDate, todayDow]);

  const maxWeekly = useMemo(
    () => Math.max(4, ...weeklyBars.map((b) => b.count)),
    [weeklyBars]
  );

  const trackStats = useMemo(() => {
    return (['python', 'java'] as BeginnerLanguage[]).map((lang) => {
      const mods = getModulesForLanguage(lang);
      const probs = getAllProblemsForLanguage(lang);
      const totalCps = mods.reduce((s, m) => s + m.videoCheckpoints.length, 0);
      const doneCps = mods.reduce(
        (s, m) =>
          s +
          m.videoCheckpoints.filter((cp) =>
            completedCheckpoints.includes(cp.id)
          ).length,
        0
      );
      const doneProbs = probs.filter((p) =>
        solvedProblems.includes(p.id)
      ).length;
      const total = totalCps + probs.length;
      const done = doneCps + doneProbs;
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      return {
        id: lang,
        label: lang === 'java' ? 'Java' : 'Python',
        doneCps,
        totalCps,
        doneProbs,
        totalProbs: probs.length,
        done,
        total,
        pct,
      };
    });
  }, [completedCheckpoints, solvedProblems]);

  const focusSummary = useMemo(() => {
    const totalDoneCps = trackStats.reduce((s, t) => s + t.doneCps, 0);
    const totalDoneProbs = trackStats.reduce((s, t) => s + t.doneProbs, 0);
    const totalUnits = trackStats.reduce((s, t) => s + t.total, 0);
    const totalDone = totalDoneCps + totalDoneProbs;
    const pct = totalUnits > 0 ? Math.round((totalDone / totalUnits) * 100) : 0;
    const clipsPct =
      totalUnits > 0 ? Math.round((totalDoneCps / totalUnits) * 100) : 0;
    const labsPct =
      totalUnits > 0 ? Math.round((totalDoneProbs / totalUnits) * 100) : 0;
    const remainingPct = Math.max(0, 100 - clipsPct - labsPct);
    return {
      totalDoneCps,
      totalDoneProbs,
      totalUnits,
      totalDone,
      pct,
      clipsPct,
      labsPct,
      remainingPct,
    };
  }, [trackStats]);

  const handleQuickAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!onAddPlannerItem) return;
    const clean = quickTitle.trim();
    if (!clean) return;
    onAddPlannerItem({
      language: quickLang,
      dayOfWeek: todayDow,
      scheduledTime: dailyStudyTime,
      title: clean,
      durationMin: 25,
      isRecall: false,
      completed: false,
    });
    setQuickTitle('');
  };

  const r = 42;
  const circ = 2 * Math.PI * r;
  const clipsArc = (focusSummary.clipsPct / 100) * circ;
  const labsArc = (focusSummary.labsPct / 100) * circ;

  return (
    <div className="h-full flex flex-col bg-[#16110B] text-[#EFD9CA] overflow-y-auto no-scrollbar">
      <div className="p-5 space-y-6 flex-1">
        {/* SECTION 1: WEEKLY FOCUS RING */}
        <section aria-label="Learning progress summary" className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[15px] font-semibold text-[#EFD9CA] tracking-tight">
              Study Focus
            </h2>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#EFD9CA] tabular-nums">
              <Flame className="w-3.5 h-3.5" />
              <span>{currentStreak}d streak</span>
            </span>
          </div>

          <div className="flex flex-col items-center py-1">
            <div className="relative w-32 h-32 flex items-center justify-center">
              <svg className="w-32 h-32 -rotate-90" viewBox="0 0 110 110">
                <circle
                  cx="55"
                  cy="55"
                  r={r}
                  fill="none"
                  stroke="#3D2B1F"
                  strokeWidth="10"
                />
                {clipsArc > 0 && (
                  <circle
                    cx="55"
                    cy="55"
                    r={r}
                    fill="none"
                    stroke="#D7BAA6"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={`${Math.max(clipsArc - 3, 2)} ${circ}`}
                    strokeDashoffset="0"
                  />
                )}
                {labsArc > 0 && (
                  <circle
                    cx="55"
                    cy="55"
                    r={r}
                    fill="none"
                    stroke="#D7BAA6"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={`${Math.max(labsArc - 3, 2)} ${circ}`}
                    strokeDashoffset={-clipsArc}
                  />
                )}
              </svg>
              <div className="absolute text-center tabular-nums">
                <p className="text-xl font-bold text-[#EFD9CA] leading-none">
                  {focusSummary.pct}%
                </p>
                <p className="text-[11px] font-medium text-[#A68975] mt-1">
                  {focusSummary.pct > 0 ? 'In flow' : 'Ready'}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2 text-xs tabular-nums">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-[#D7BAA6]">
                <span className="w-2 h-2 rounded-full bg-[#A68975]" />
                <span>Video checkpoints</span>
              </span>
              <span className="font-semibold text-[#EFD9CA]">
                {focusSummary.clipsPct}%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-[#D7BAA6]">
                <span className="w-2 h-2 rounded-full bg-[#D7BAA6]" />
                <span>Coding labs</span>
              </span>
              <span className="font-semibold text-[#EFD9CA]">
                {focusSummary.labsPct}%
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-[#D7BAA6]">
                <span className="w-2 h-2 rounded-full bg-[#543B2B]" />
                <span>Remaining</span>
              </span>
              <span className="font-semibold text-[#A68975]">
                {focusSummary.remainingPct}%
              </span>
            </div>
          </div>
        </section>

        {/* SECTION 2: STUDY PLANNER */}
        <section
          aria-label="Study planner"
          className="pt-5 border-t border-[#3D2B1F] space-y-3.5"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="space-y-0.5">
              <h2 className="text-[15px] font-semibold text-[#EFD9CA] tracking-tight">
                Planner
              </h2>
              <p className="text-xs font-medium text-[#A68975] tabular-nums inline-flex items-center gap-1.5">
                <Clock className="w-3 h-3 text-[#EFD9CA]" />
                <span>Daily goal · {dailyStudyTime}</span>
              </p>
            </div>

            {onOpenPlannerSection && (
              <button
                type="button"
                onClick={() => onOpenPlannerSection('python')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#EFD9CA] hover:text-[#EFD9CA] transition-colors cursor-pointer"
              >
                <span>View all</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="divide-y divide-[#2C2113] border border-[#3D2B1F] rounded-xl overflow-hidden bg-[#16110B]">
            {upcomingSessions.length === 0 ? (
              <p className="px-3.5 py-4 text-xs text-[#A68975] text-center">
                No study blocks planned yet. Add one below.
              </p>
            ) : (
              upcomingSessions.map((item) => (
                <div
                  key={item.id}
                  className={`px-3.5 py-2.5 flex items-start gap-2.5 transition-colors ${
                    item.completed
                      ? 'bg-[#0F1411] opacity-60'
                      : 'bg-[#16110B] hover:bg-[#241C0F]'
                  }`}
                >
                  {onTogglePlannerItem && (
                    <button
                      type="button"
                      onClick={() => onTogglePlannerItem(item.id)}
                      aria-label={
                        item.completed ? 'Mark incomplete' : 'Mark complete'
                      }
                      className="pt-0.5 shrink-0 cursor-pointer"
                    >
                      {item.completed ? (
                        <CheckCircle2 className="w-4 h-4 text-[#EFD9CA]" />
                      ) : (
                        <Circle className="w-4 h-4 text-[#56635B] hover:text-[#EFD9CA]" />
                      )}
                    </button>
                  )}

                  <div className="min-w-0 flex-1 space-y-0.5">
                    <p
                      className={`text-xs font-semibold leading-snug line-clamp-1 ${
                        item.completed
                          ? 'line-through text-[#A68975]'
                          : 'text-[#EFD9CA]'
                      }`}
                    >
                      {item.title}
                    </p>
                    <p className="text-[11px] font-medium text-[#A68975] tabular-nums">
                      {item.language === 'java' ? 'Java' : 'Python'} ·{' '}
                      {item.dayOfWeek} {item.scheduledTime} · {item.durationMin}
                      m
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          {onAddPlannerItem && (
            <form onSubmit={handleQuickAdd} className="flex items-center gap-1.5">
              <select
                value={quickLang}
                onChange={(e) =>
                  setQuickLang(e.target.value as BeginnerLanguage)
                }
                aria-label="Study block language"
                className="rounded-lg bg-[#16110B] border border-[#3D2B1F] px-2 py-1.5 text-xs font-medium text-[#EFD9CA] focus:outline-none focus:border-[#EFD9CA]/45"
              >
                <option value="python">Py</option>
                <option value="java">Java</option>
              </select>
              <input
                type="text"
                value={quickTitle}
                onChange={(e) => setQuickTitle(e.target.value)}
                placeholder="Add study block..."
                aria-label="New study block title"
                className="flex-1 min-w-0 rounded-lg bg-[#16110B] border border-[#3D2B1F] px-2.5 py-1.5 text-xs text-[#EFD9CA] placeholder:text-[#8A6F5E] focus:outline-none focus:bg-[#241C0F] focus:border-[#EFD9CA]/45"
              />
              <button
                type="submit"
                aria-label="Add study block"
                className="w-8 h-8 rounded-lg bg-[#EFD9CA] hover:bg-[#D7BAA6] text-[#0E0B04] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4 stroke-[2.25]" />
              </button>
            </form>
          )}
        </section>

        {/* SECTION 3: GROWTH & WEEKLY ACTIVITY */}
        <section
          aria-label="Learning growth"
          className="pt-5 border-t border-[#3D2B1F] space-y-4"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[15px] font-semibold text-[#EFD9CA] tracking-tight">
              Track Progress
            </h2>
            <span className="text-xs font-medium text-[#A68975] tabular-nums">
              {weeklyBars.reduce((s, b) => s + b.count, 0)} actions/wk
            </span>
          </div>

          <div className="space-y-3">
            {trackStats.map((tr) => (
              <div key={tr.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs tabular-nums">
                  <span className="font-semibold text-[#EFD9CA]">
                    {tr.label}
                  </span>
                  <span className="font-medium text-[#A68975]">
                    {tr.done}/{tr.total} · {tr.pct}%
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-[#3D2B1F] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#EFD9CA] transition-all duration-500"
                    style={{
                      width: `${Math.max(tr.pct, tr.done > 0 ? 8 : 0)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Compact 7-Day Activity Bars */}
          <div className="rounded-xl bg-[#16110B] border border-[#3D2B1F] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-medium text-[#A68975] tabular-nums">
              <span>Weekly activity</span>
              <span>Mon – Sun</span>
            </div>

            <div className="h-20 flex items-end justify-between gap-2 pt-1">
              {weeklyBars.map((bar) => {
                const hPct = Math.max(
                  14,
                  Math.round((bar.count / maxWeekly) * 100)
                );
                return (
                  <div
                    key={bar.day}
                    title={`${bar.day}: ${bar.count} actions`}
                    className="flex-1 h-full flex flex-col items-center justify-end gap-1.5"
                  >
                    <div className="w-full flex-1 flex items-end justify-center">
                      <div
                        className={`w-full max-w-[18px] rounded-t-md transition-all ${
                          bar.isToday
                            ? 'bg-[#EFD9CA]'
                            : bar.count > 0
                            ? 'bg-[#A68975]'
                            : 'bg-[#3D2B1F]'
                        }`}
                        style={{ height: `${hPct}%` }}
                      />
                    </div>
                    <span
                      className={`text-[11px] font-medium ${
                        bar.isToday
                          ? 'text-[#EFD9CA] font-semibold'
                          : 'text-[#A68975]'
                      }`}
                    >
                      {bar.initial}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
