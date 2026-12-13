'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  FileCode2,
  Flame,
  Pencil,
  PlayCircle,
  Plus,
  RotateCcw,
  Target,
  Trash2,
  BookOpen,
  Layers,
  Sparkles,
} from 'lucide-react';
import { TechLogo } from '@/components/TechLogos';
import { ScrollReveal } from '@/components/ScrollReveal';
import {
  ACTIVE_BEGINNER_LANGUAGES,
  getAllProblemsForLanguage,
  getModulesForLanguage,
} from '@/data/beginnerCurriculum';
import type { PlannerItem } from '@/hooks/useBeginnerStore';
import type { BeginnerLanguage } from '@/lib/beginnerRunner';

interface BeginnerGrowthPlannerProps {
  language: BeginnerLanguage;
  currentStreak: number;
  dailyStudyTime: string;
  completedCheckpoints: string[];
  solvedProblems: string[];
  savedFilesCount: number;
  activityByDate: Record<string, number>;
  plannerItems: PlannerItem[];
  onChangeDailyStudyTime: (time: string) => void;
  onAddPlannerItem: (item: Omit<PlannerItem, 'id'>) => void;
  onUpdatePlannerItem: (
    id: string,
    patch: Partial<Omit<PlannerItem, 'id'>>
  ) => void;
  onTogglePlannerItem: (id: string) => void;
  onDeletePlannerItem: (id: string) => void;
  onGenerateSpacedRecall: (lang: BeginnerLanguage) => void;
  onOpenTopic: (topicId: string) => void;
}

const DAYS: PlannerItem['dayOfWeek'][] = [
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
  'Sun',
];

const FULL_DAY_NAMES: Record<PlannerItem['dayOfWeek'], string> = {
  Mon: 'Monday',
  Tue: 'Tuesday',
  Wed: 'Wednesday',
  Thu: 'Thursday',
  Fri: 'Friday',
  Sat: 'Saturday',
  Sun: 'Sunday',
};

function dateKeyOffset(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

function getOrdinal(n: number): string {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1:
      return `${n}st`;
    case 2:
      return `${n}nd`;
    case 3:
      return `${n}rd`;
    default:
      return `${n}th`;
  }
}

function addMinutesToTime(hhmm: string, mins: number): string {
  const [hStr, mStr] = hhmm.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return hhmm;
  const total = (((h * 60 + m + mins) % 1440) + 1440) % 1440;
  const outH = String(Math.floor(total / 60)).padStart(2, '0');
  const outM = String(total % 60).padStart(2, '0');
  return `${outH}:${outM}`;
}

function timeToMinutes(hhmm: string): number {
  const [hStr, mStr] = hhmm.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return 19 * 60;
  return h * 60 + m;
}

export function BeginnerGrowthPlanner({
  language,
  currentStreak,
  dailyStudyTime,
  completedCheckpoints,
  solvedProblems,
  savedFilesCount,
  activityByDate,
  plannerItems,
  onChangeDailyStudyTime,
  onAddPlannerItem,
  onUpdatePlannerItem,
  onTogglePlannerItem,
  onDeletePlannerItem,
  onGenerateSpacedRecall,
  onOpenTopic,
}: BeginnerGrowthPlannerProps) {
  const meta =
    ACTIVE_BEGINNER_LANGUAGES.find((l) => l.id === language) ||
    ACTIVE_BEGINNER_LANGUAGES[0];
  const modules = getModulesForLanguage(language);
  const langProblems = getAllProblemsForLanguage(language);

  const totalCheckpoints = modules.reduce(
    (sum, m) => sum + m.videoCheckpoints.length,
    0
  );
  const doneCheckpoints = modules.reduce(
    (sum, m) =>
      sum +
      m.videoCheckpoints.filter((cp) => completedCheckpoints.includes(cp.id))
        .length,
    0
  );
  const doneProblems = langProblems.filter((p) =>
    solvedProblems.includes(p.id)
  ).length;

  const totalUnits = totalCheckpoints + langProblems.length;
  const doneUnits = doneCheckpoints + doneProblems;
  const masteryPct =
    totalUnits > 0 ? Math.round((doneUnits / totalUnits) * 100) : 0;

  const langPlannerItems = useMemo(
    () => plannerItems.filter((item) => item.language === language),
    [plannerItems, language]
  );

  // Paired Mon-Sun activity comparing This Week vs Last Week
  const pairedWeeklyBars = useMemo(() => {
    const today = new Date();
    const mondayOffset = -((today.getDay() + 6) % 7);
    return DAYS.map((day, idx) => {
      const thisWeek = activityByDate[dateKeyOffset(mondayOffset + idx)] || 0;
      const lastWeek =
        activityByDate[dateKeyOffset(mondayOffset - 7 + idx)] || 0;
      return { day, thisWeek, lastWeek };
    });
  }, [activityByDate]);

  const maxDailyScore = useMemo(
    () =>
      Math.max(
        4,
        ...pairedWeeklyBars.flatMap((d) => [d.thisWeek, d.lastWeek])
      ),
    [pairedWeeklyBars]
  );

  const weeklyTotals = useMemo(
    () => ({
      thisWeek: pairedWeeklyBars.reduce((s, d) => s + d.thisWeek, 0),
      lastWeek: pairedWeeklyBars.reduce((s, d) => s + d.lastWeek, 0),
    }),
    [pairedWeeklyBars]
  );

  // Per-chapter readiness bars
  const chapterPillBars = useMemo(() => {
    return modules.map((mod, idx) => {
      const total = mod.videoCheckpoints.length + mod.problems.length;
      const done =
        mod.videoCheckpoints.filter((cp) => completedCheckpoints.includes(cp.id))
          .length +
        mod.problems.filter((p) => solvedProblems.includes(p.id)).length;
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      return {
        id: mod.id,
        label: `C${idx + 1}`,
        title: mod.title,
        pct,
        done,
        total,
      };
    });
  }, [modules, completedCheckpoints, solvedProblems]);

  // Recent Study Activity & Upcoming Feed
  const activityFeed = useMemo(() => {
    const entries: Array<{
      id: string;
      badge: string;
      title: string;
      subtitle: string;
      tag: string;
      topicId?: string;
    }> = [];

    modules.forEach((mod) => {
      const cp = mod.videoCheckpoints[0];
      if (cp && completedCheckpoints.includes(cp.id)) {
        entries.push({
          id: `clip-${cp.id}`,
          badge: `C${mod.indexLabel}`,
          title: `Completed clip · ${mod.title}`,
          subtitle: `${cp.creator} · ${cp.timeRangeLabel}`,
          tag: 'Video',
          topicId: mod.id,
        });
      }
      mod.problems.forEach((prob) => {
        if (solvedProblems.includes(prob.id)) {
          entries.push({
            id: `prob-${prob.id}`,
            badge: prob.difficulty.slice(0, 1),
            title: `Solved lab · ${prob.title}`,
            subtitle: `${meta.name} ${prob.difficulty} · ${prob.tests.length} tests`,
            tag: 'Solved',
            topicId: mod.id,
          });
        }
      });
    });

    langPlannerItems
      .filter((item) => !item.completed)
      .slice(0, 3)
      .forEach((item) => {
        entries.push({
          id: `plan-${item.id}`,
          badge: item.dayOfWeek.slice(0, 2),
          title: item.title,
          subtitle: `${item.dayOfWeek} at ${item.scheduledTime} · ${item.durationMin}m`,
          tag: item.isRecall ? 'Recall' : 'Planned',
          topicId: item.topicId || modules[0]?.id,
        });
      });

    if (entries.length === 0 && modules[0]) {
      entries.push({
        id: 'starter-mission',
        badge: '01',
        title: `Start ${modules[0].title}`,
        subtitle: `${meta.name} · ${modules[0].estimatedMinutes} min chapter`,
        tag: 'Next',
        topicId: modules[0].id,
      });
    }

    return entries.slice(0, 5);
  }, [
    modules,
    completedCheckpoints,
    solvedProblems,
    langPlannerItems,
    meta.name,
  ]);

  const heatmapDays = useMemo(() => {
    const cells: Array<{ key: string; count: number }> = [];
    for (let i = 69; i >= 0; i--) {
      const key = dateKeyOffset(-i);
      cells.push({ key, count: activityByDate[key] || 0 });
    }
    return cells;
  }, [activityByDate]);

  const todayDowIndex = useMemo(() => (new Date().getDay() + 6) % 7, []);
  const todayDayKey = DAYS[todayDowIndex];

  const [weekOffset, setWeekOffset] = useState(0);
  const [selectedDay, setSelectedDay] =
    useState<PlannerItem['dayOfWeek']>(todayDayKey);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [dayOfWeek, setDayOfWeek] =
    useState<PlannerItem['dayOfWeek']>(todayDayKey);
  const [scheduledTime, setScheduledTime] = useState<string>(dailyStudyTime);
  const [title, setTitle] = useState<string>('');
  const [durationMin, setDurationMin] = useState<number>(30);
  const [isRecallMode, setIsRecallMode] = useState<boolean>(false);
  const [savedToast, setSavedToast] = useState<string | null>(null);

  const weekDaysMeta = useMemo(() => {
    const today = new Date();
    const mondayOffset = -((today.getDay() + 6) % 7) + weekOffset * 7;
    return DAYS.map((day, idx) => {
      const d = new Date(today);
      d.setDate(today.getDate() + mondayOffset + idx);
      return {
        day,
        initial: day.slice(0, 1),
        fullName: FULL_DAY_NAMES[day],
        dateNum: d.getDate(),
        ordinal: getOrdinal(d.getDate()),
        isToday: weekOffset === 0 && day === todayDayKey,
      };
    });
  }, [weekOffset, todayDayKey]);

  const monthHeading = useMemo(() => {
    const today = new Date();
    const mondayOffset = -((today.getDay() + 6) % 7) + weekOffset * 7;
    const d = new Date(today);
    d.setDate(today.getDate() + mondayOffset + 3);
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      year: 'numeric',
    }).format(d);
  }, [weekOffset]);

  const selectedDayMeta =
    weekDaysMeta.find((d) => d.day === selectedDay) || weekDaysMeta[0];

  const selectedDayItems = useMemo(
    () =>
      langPlannerItems
        .filter((item) => item.dayOfWeek === selectedDay)
        .sort((a, b) => a.scheduledTime.localeCompare(b.scheduledTime)),
    [langPlannerItems, selectedDay]
  );

  useEffect(() => {
    const firstActive =
      selectedDayItems.find((i) => !i.completed) || selectedDayItems[0];
    if (firstActive) {
      setEditingId(firstActive.id);
      setTitle(firstActive.title);
      setDayOfWeek(firstActive.dayOfWeek);
      setScheduledTime(firstActive.scheduledTime);
      setDurationMin(firstActive.durationMin);
      setIsRecallMode(firstActive.isRecall);
    } else {
      setEditingId(null);
      setTitle('');
      setDayOfWeek(selectedDay);
      setScheduledTime(dailyStudyTime);
      setDurationMin(30);
      setIsRecallMode(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDay, language]);

  const startNewSessionDraft = (day: PlannerItem['dayOfWeek']) => {
    setEditingId(null);
    setTitle('');
    setDayOfWeek(day);
    setScheduledTime(dailyStudyTime);
    setDurationMin(30);
    setIsRecallMode(false);
  };

  const loadSessionIntoEditor = (item: PlannerItem) => {
    setEditingId(item.id);
    setTitle(item.title);
    setDayOfWeek(item.dayOfWeek);
    setScheduledTime(item.scheduledTime);
    setDurationMin(item.durationMin);
    setIsRecallMode(item.isRecall);
  };

  const handleSaveSession = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim() || `${meta.name} Focused Practice`;
    if (editingId && langPlannerItems.some((i) => i.id === editingId)) {
      onUpdatePlannerItem(editingId, {
        title: cleanTitle,
        dayOfWeek,
        scheduledTime: scheduledTime || dailyStudyTime,
        durationMin,
        isRecall: isRecallMode,
      });
      setSelectedDay(dayOfWeek);
      setSavedToast('Session updated');
    } else {
      onAddPlannerItem({
        language,
        dayOfWeek,
        scheduledTime: scheduledTime || dailyStudyTime,
        title: cleanTitle,
        durationMin,
        isRecall: isRecallMode,
        completed: false,
      });
      setSelectedDay(dayOfWeek);
      setTitle('');
      setSavedToast('Session added');
    }
    window.setTimeout(() => setSavedToast(null), 1800);
  };

  const endTimeLabel = addMinutesToTime(
    scheduledTime || dailyStudyTime,
    durationMin
  );
  const startMinutes = timeToMinutes(scheduledTime || dailyStudyTime);
  const dialCircumference = 2 * Math.PI * 44;
  const activeArcLen = Math.max(
    18,
    Math.min(180, Math.round((durationMin / 720) * dialCircumference * 2.2))
  );
  const dialRotationDeg = ((startMinutes % 720) / 720) * 360 - 90;

  const ringRadius = 40;
  const ringCirc = 2 * Math.PI * ringRadius;
  const ringOffset = ringCirc - (masteryPct / 100) * ringCirc;

  const [dashTab, setDashTab] = useState<
    'overview' | 'schedule' | 'activity' | 'recall'
  >('overview');

  const recallItems = useMemo(
    () => langPlannerItems.filter((item) => item.isRecall),
    [langPlannerItems]
  );

  const completedSessionsCount = useMemo(
    () => langPlannerItems.filter((item) => item.completed).length,
    [langPlannerItems]
  );

  return (
    <div className="w-full pb-10">
      {/* ABCDE-INSPIRED 2-COLUMN PORTFOLIO DASHBOARD ARCHITECTURE */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT STICKY LEARNER PROFILE & TELEMETRY SIDEBAR (Alex Wayne Framer Aesthetic) */}
        <aside
          aria-label="Learner profile and studio telemetry"
          className="xl:col-span-4 xl:sticky xl:top-4 rounded-2xl bg-[rgba(var(--cb-card-rgb),0.72)] p-6 space-y-6 relative overflow-hidden"
        >
          {/* Ambient Top Spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full blur-3xl opacity-55"
            style={{
              background:
                'radial-gradient(circle, rgba(var(--cb-orb1-rgb), 0.34) 0%, rgba(var(--cb-orb2-rgb), 0.14) 52%, transparent 76%)',
            }}
          />

          {/* Track Emblem Centerpiece Portrait Box */}
          <div className="relative z-10 flex flex-col items-center text-center space-y-3.5 pt-1">
            <div className="relative w-32 h-32 rounded-2xl bg-[rgba(var(--cb-canvas-rgb),0.85)] flex items-center justify-center overflow-hidden shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-65"
                style={{
                  background:
                    'radial-gradient(circle at 50% 35%, rgba(var(--cb-orb1-rgb), 0.28) 0%, transparent 72%)',
                }}
              />
              <TechLogo
                id={meta.logo}
                animated
                className="relative z-10 w-16 h-16 drop-shadow-[0_12px_24px_rgba(0,0,0,0.65)]"
              />
            </div>

            <div className="space-y-1.5">
              <h2 className="text-xl font-bold tracking-tight text-[rgb(var(--cb-ink-rgb))]">
                {meta.name} Studio
              </h2>
              <div className="flex items-center justify-center gap-2 flex-wrap">
                <span className="px-2.5 py-1 rounded-md bg-[rgba(var(--cb-elevated-rgb),0.9)] text-[11px] font-medium text-[rgb(var(--cb-ink2-rgb))]">
                  {masteryPct}% Mastery
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[rgba(var(--cb-orb1-rgb),0.2)] text-[11px] font-semibold text-[rgb(var(--cb-ink-rgb))]">
                  {currentStreak}d Streak
                </span>
              </div>
            </div>
          </div>

          <div className="h-px bg-[rgba(var(--cb-ink-rgb),0.1)]" />

          {/* Stacked Telemetry Rows (Icon Tiles + Label/Value) */}
          <div className="relative z-10 space-y-3.5">
            <div className="flex items-center gap-3.5">
              <span className="w-9 h-9 rounded-xl bg-[rgba(var(--cb-elevated-rgb),0.85)] flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4 text-[rgb(var(--cb-accent-bright-rgb))]" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-[rgb(var(--cb-ink-muted-rgb))]">
                  Daily Goal
                </p>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[rgb(var(--cb-ink-rgb))] tabular-nums">
                    {dailyStudyTime} focus window
                  </span>
                  <input
                    type="time"
                    value={dailyStudyTime}
                    onChange={(e) => onChangeDailyStudyTime(e.target.value)}
                    aria-label="Daily reminder time"
                    className="rounded-md bg-[rgba(var(--cb-canvas-rgb),0.7)] px-2 py-0.5 text-[11px] font-mono text-[rgb(var(--cb-ink-rgb))] focus:outline-none cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <span className="w-9 h-9 rounded-xl bg-[rgba(var(--cb-elevated-rgb),0.85)] flex items-center justify-center shrink-0">
                <PlayCircle className="w-4 h-4 text-[rgb(var(--cb-accent-bright-rgb))]" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-[rgb(var(--cb-ink-muted-rgb))]">
                  Video Clips
                </p>
                <p className="text-xs font-semibold text-[rgb(var(--cb-ink-rgb))] tabular-nums">
                  {doneCheckpoints}/{totalCheckpoints} watched
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <span className="w-9 h-9 rounded-xl bg-[rgba(var(--cb-elevated-rgb),0.85)] flex items-center justify-center shrink-0">
                <Target className="w-4 h-4 text-[rgb(var(--cb-accent-bright-rgb))]" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-[rgb(var(--cb-ink-muted-rgb))]">
                  Coding Labs
                </p>
                <p className="text-xs font-semibold text-[rgb(var(--cb-ink-rgb))] tabular-nums">
                  {doneProblems}/{langProblems.length} solved
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <span className="w-9 h-9 rounded-xl bg-[rgba(var(--cb-elevated-rgb),0.85)] flex items-center justify-center shrink-0">
                <FileCode2 className="w-4 h-4 text-[rgb(var(--cb-accent-bright-rgb))]" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-[rgb(var(--cb-ink-muted-rgb))]">
                  Saved Workspace Files
                </p>
                <p className="text-xs font-semibold text-[rgb(var(--cb-ink-rgb))] tabular-nums">
                  {savedFilesCount} snapshots saved
                </p>
              </div>
            </div>
          </div>

          <div className="h-px bg-[rgba(var(--cb-ink-rgb),0.1)]" />

          {/* Bottom Quick-Action Pill Squares (matching left rail bottom social icon bar) */}
          <div className="relative z-10 flex items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                onGenerateSpacedRecall(language);
                setDashTab('recall');
              }}
              title="Generate spaced recall drills"
              aria-label="Generate spaced recall drills"
              className="w-9 h-9 rounded-xl bg-[rgba(var(--cb-elevated-rgb),0.85)] hover:bg-[rgba(var(--cb-orb1-rgb),0.26)] text-[rgb(var(--cb-accent-bright-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] flex items-center justify-center transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setDashTab('schedule')}
              title="Weekly Study Schedule"
              aria-label="Weekly Study Schedule"
              className="w-9 h-9 rounded-xl bg-[rgba(var(--cb-elevated-rgb),0.85)] hover:bg-[rgba(var(--cb-orb1-rgb),0.26)] text-[rgb(var(--cb-ink2-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] flex items-center justify-center transition-colors cursor-pointer"
            >
              <CalendarClock className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setDashTab('activity')}
              title="Activity & Consistency Matrix"
              aria-label="Activity & Consistency Matrix"
              className="w-9 h-9 rounded-xl bg-[rgba(var(--cb-elevated-rgb),0.85)] hover:bg-[rgba(var(--cb-orb1-rgb),0.26)] text-[rgb(var(--cb-ink2-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] flex items-center justify-center transition-colors cursor-pointer"
            >
              <Flame className="w-4 h-4" />
            </button>
            {modules[0] && (
              <button
                type="button"
                onClick={() => onOpenTopic(modules[0].id)}
                title={`Jump to ${meta.name} Chapters`}
                aria-label={`Jump to ${meta.name} Chapters`}
                className="w-9 h-9 rounded-xl bg-[rgb(var(--cb-ink-rgb))] hover:brightness-110 text-[rgb(var(--cb-canvas-rgb))] flex items-center justify-center transition-all cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </aside>

        {/* RIGHT MAIN DASHBOARD CANVAS */}
        <div className="xl:col-span-8 space-y-5 min-w-0">
          {/* TOP HORIZONTAL NAVIGATION BAR CARD (matching About | Resume | Publications | Projects | Contact) */}
          <nav
            aria-label="Dashboard sections"
            className="rounded-2xl bg-[rgba(var(--cb-card-rgb),0.72)] px-4 sm:px-6 py-3 flex items-center justify-between gap-3 overflow-x-auto no-scrollbar"
          >
            <div className="flex items-center gap-1 sm:gap-2">
              {(
                [
                  { id: 'overview', label: 'Overview' },
                  { id: 'schedule', label: 'Weekly Schedule' },
                  { id: 'activity', label: 'Activity & Mastery' },
                  { id: 'recall', label: `Recall Queue (${recallItems.length})` },
                ] as const
              ).map((tab) => {
                const active = dashTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDashTab(tab.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs sm:text-[13px] transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'text-[rgb(var(--cb-accent-bright-rgb))] font-semibold bg-[rgba(var(--cb-orb1-rgb),0.14)]'
                        : 'text-[rgb(var(--cb-ink2-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] font-medium hover:bg-[rgba(var(--cb-ink-rgb),0.05)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {savedToast && (
              <span className="text-[11px] font-semibold text-[rgb(var(--cb-accent-bright-rgb))] whitespace-nowrap">
                {savedToast}
              </span>
            )}
          </nav>

          {/* OVERVIEW HERO + 4-COLUMN TELEMETRY BENTO (shown on Overview or Activity) */}
          {(dashTab === 'overview' || dashTab === 'activity') && (
            <>
              {/* Hero Summary Card with Short Signature Underline Accent + Ambient Radial Wash */}
              <section className="rounded-2xl bg-[rgba(var(--cb-card-rgb),0.72)] p-6 space-y-4 relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[520px] h-56 rounded-full blur-3xl opacity-45"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(var(--cb-orb1-rgb), 0.35) 0%, rgba(var(--cb-orb2-rgb), 0.16) 48%, transparent 76%)',
                  }}
                />
                <div className="relative z-10 space-y-2">
                  <span className="block w-9 h-[3px] rounded-full bg-[rgb(var(--cb-accent-bright-rgb))]" />
                  <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[rgb(var(--cb-ink-rgb))]">
                    Learning Dashboard
                  </h1>
                  <p className="text-xs sm:text-sm text-[rgb(var(--cb-ink2-rgb))] leading-relaxed max-w-3xl">
                    Track your daily study rhythm, chapter mastery, and spaced
                    recall queue across {meta.name}. Complete video checkpoints,
                    solve practice labs, and lock in your daily coding window in
                    one seamless studio.
                  </p>
                </div>
              </section>

              {/* 4-COLUMN METRIC STATS BENTO (Research Stars Inspired: Bold Figures + Micro Labels) */}
              <section
                aria-label="Key learning telemetry"
                className="rounded-2xl bg-[rgba(var(--cb-card-rgb),0.72)] p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base sm:text-lg font-bold text-[rgb(var(--cb-ink-rgb))] tracking-tight">
                    Coding Milestones
                  </h2>
                  <span className="text-[11px] text-[rgb(var(--cb-ink-muted-rgb))]">
                    {completedSessionsCount}/{langPlannerItems.length} sessions done
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                  <div className="rounded-xl bg-[rgba(var(--cb-surface-rgb),0.85)] p-5 text-center space-y-1.5">
                    <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[rgb(var(--cb-ink-rgb))] tabular-nums">
                      {currentStreak}d
                    </p>
                    <p className="text-[11px] font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
                      Current Streak
                    </p>
                  </div>

                  <div className="rounded-xl bg-[rgba(var(--cb-surface-rgb),0.85)] p-5 text-center space-y-1.5">
                    <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[rgb(var(--cb-ink-rgb))] tabular-nums">
                      {doneUnits}/{totalUnits}
                    </p>
                    <p className="text-[11px] font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
                      Units Mastered
                    </p>
                  </div>

                  <div className="rounded-xl bg-[rgba(var(--cb-surface-rgb),0.85)] p-5 text-center space-y-1.5">
                    <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[rgb(var(--cb-ink-rgb))] tabular-nums">
                      {weeklyTotals.thisWeek}
                    </p>
                    <p className="text-[11px] font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
                      Weekly Actions
                    </p>
                  </div>

                  <div className="rounded-xl bg-[rgba(var(--cb-surface-rgb),0.85)] p-5 text-center space-y-1.5">
                    <p className="text-2xl sm:text-3xl font-bold tracking-tight text-[rgb(var(--cb-ink-rgb))] tabular-nums">
                      {savedFilesCount}
                    </p>
                    <p className="text-[11px] font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
                      Code Snapshots
                    </p>
                  </div>
                </div>
              </section>

              {/* 2-COLUMN FOCUS & UPCOMING MISSIONS CARDS (Data Science / Mentorship Aesthetic) */}
              <section className="rounded-2xl bg-[rgba(var(--cb-card-rgb),0.72)] p-6 space-y-4">
                <div className="space-y-1.5">
                  <h2 className="text-base sm:text-lg font-bold text-[rgb(var(--cb-ink-rgb))] tracking-tight">
                    Next Missions &amp; Track Readiness
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Left Sub-Card: Track Mastery Ring + Chapter Bars */}
                  <div className="rounded-xl bg-[rgba(var(--cb-surface-rgb),0.85)] p-5 space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-xl bg-[rgba(var(--cb-orb1-rgb),0.18)] flex items-center justify-center shrink-0">
                          <Layers className="w-4 h-4 text-[rgb(var(--cb-accent-bright-rgb))]" />
                        </span>
                        <div>
                          <h3 className="text-sm font-semibold text-[rgb(var(--cb-ink-rgb))]">
                            Chapter Readiness
                          </h3>
                          <p className="text-[11px] text-[rgb(var(--cb-ink-muted-rgb))]">
                            Overall {masteryPct}% complete
                          </p>
                        </div>
                      </div>

                      <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
                        <svg className="w-14 h-14 -rotate-90" viewBox="0 0 96 96">
                          <circle
                            cx="48"
                            cy="48"
                            r={ringRadius}
                            fill="none"
                            stroke="rgba(var(--cb-ink-rgb), 0.1)"
                            strokeWidth="6"
                          />
                          <circle
                            cx="48"
                            cy="48"
                            r={ringRadius}
                            fill="none"
                            stroke="rgb(var(--cb-accent-bright-rgb))"
                            strokeWidth="6"
                            strokeDasharray={ringCirc}
                            strokeDashoffset={ringOffset}
                            strokeLinecap="round"
                          />
                        </svg>
                        <span className="absolute text-[11px] font-bold text-[rgb(var(--cb-ink-rgb))] tabular-nums">
                          {masteryPct}%
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      {chapterPillBars.map((bar) => (
                        <button
                          key={bar.id}
                          type="button"
                          onClick={() => onOpenTopic(bar.id)}
                          className="w-full text-left group cursor-pointer space-y-1"
                        >
                          <div className="flex items-center justify-between gap-2 text-[11px]">
                            <span className="font-medium text-[rgb(var(--cb-ink2-rgb))] group-hover:text-[rgb(var(--cb-ink-rgb))] truncate">
                              {bar.label}. {bar.title}
                            </span>
                            <span className="font-mono text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums shrink-0">
                              {bar.pct}%
                            </span>
                          </div>
                          <div className="h-1.5 rounded-full bg-[rgba(var(--cb-ink-rgb),0.08)] overflow-hidden">
                            <div
                              className="h-full rounded-full bg-[rgb(var(--cb-accent-bright-rgb))] transition-all duration-500"
                              style={{ width: `${bar.pct}%` }}
                            />
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Right Sub-Card: Activity Feed & Recommended Next Jumps */}
                  <div className="rounded-xl bg-[rgba(var(--cb-surface-rgb),0.85)] p-5 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-xl bg-[rgba(var(--cb-orb1-rgb),0.18)] flex items-center justify-center shrink-0">
                        <Sparkles className="w-4 h-4 text-[rgb(var(--cb-accent-bright-rgb))]" />
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-[rgb(var(--cb-ink-rgb))]">
                          Activity &amp; Next Steps
                        </h3>
                        <p className="text-[11px] text-[rgb(var(--cb-ink-muted-rgb))]">
                          Jump straight back into momentum
                        </p>
                      </div>
                    </div>

                    <div className="divide-y divide-[rgba(var(--cb-ink-rgb),0.08)]">
                      {activityFeed.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => item.topicId && onOpenTopic(item.topicId)}
                          className="w-full py-2.5 flex items-center justify-between gap-3 text-left hover:bg-[rgba(var(--cb-ink-rgb),0.03)] px-1.5 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="w-7 h-7 rounded-lg bg-[rgba(var(--cb-orb1-rgb),0.18)] text-[10px] font-mono font-bold text-[rgb(var(--cb-ink-rgb))] flex items-center justify-center shrink-0">
                              {item.badge}
                            </span>
                            <div className="min-w-0">
                              <p className="text-xs font-medium text-[rgb(var(--cb-ink-rgb))] truncate">
                                {item.title}
                              </p>
                              <p className="text-[11px] text-[rgb(var(--cb-ink-muted-rgb))] truncate">
                                {item.subtitle}
                              </p>
                            </div>
                          </div>
                          <span className="px-2 py-0.5 rounded-md bg-[rgba(var(--cb-ink-rgb),0.08)] text-[10px] font-medium text-[rgb(var(--cb-ink2-rgb))] shrink-0">
                            {item.tag}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            </>
          )}

          {/* WEEKLY CONSISTENCY GRAPH + 70-DAY HEATMAP */}
          {(dashTab === 'overview' || dashTab === 'activity') && (
            <section className="rounded-2xl bg-[rgba(var(--cb-card-rgb),0.72)] p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <span className="block w-8 h-[3px] rounded-full bg-[rgb(var(--cb-accent-bright-rgb))]" />
                  <h2 className="text-base sm:text-lg font-bold text-[rgb(var(--cb-ink-rgb))] tracking-tight">
                    Weekly Output &amp; 70-Day Consistency
                  </h2>
                </div>
                <span className="text-xs text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums">
                  This week: {weeklyTotals.thisWeek} · Last week: {weeklyTotals.lastWeek}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                {/* Mon-Sun Paired Comparison Bars */}
                <div className="lg:col-span-5 rounded-xl bg-[rgba(var(--cb-surface-rgb),0.85)] p-4 space-y-3">
                  <p className="text-xs font-medium text-[rgb(var(--cb-ink2-rgb))]">
                    Mon–Sun Focus Pace
                  </p>
                  <div className="h-28 flex items-end justify-between gap-2 pt-2">
                    {pairedWeeklyBars.map((b) => {
                      const hThis = Math.max(
                        8,
                        Math.round((b.thisWeek / maxDailyScore) * 100)
                      );
                      const hLast = Math.max(
                        6,
                        Math.round((b.lastWeek / maxDailyScore) * 100)
                      );
                      return (
                        <div
                          key={b.day}
                          className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end"
                        >
                          <div className="w-full flex items-end justify-center gap-1 flex-1">
                            <span
                              title={`Last ${b.day}: ${b.lastWeek}`}
                              className="w-2 rounded-t bg-[rgba(var(--cb-ink-rgb),0.14)]"
                              style={{ height: `${hLast}%` }}
                            />
                            <span
                              title={`This ${b.day}: ${b.thisWeek}`}
                              className="w-2 rounded-t bg-[rgb(var(--cb-accent-bright-rgb))]"
                              style={{ height: `${hThis}%` }}
                            />
                          </div>
                          <span className="text-[10px] font-mono text-[rgb(var(--cb-ink-muted-rgb))]">
                            {b.day.slice(0, 1)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 70-Day Contribution Grid */}
                <div className="lg:col-span-7 rounded-xl bg-[rgba(var(--cb-surface-rgb),0.85)] p-4 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[rgb(var(--cb-ink2-rgb))]">
                      70-Day Practice Heatmap
                    </span>
                    <span className="text-[11px] text-[rgb(var(--cb-ink-muted-rgb))]">
                      Active days highlighted
                    </span>
                  </div>
                  <div className="grid grid-cols-14 sm:grid-cols-14 gap-1.5" style={{ gridTemplateColumns: 'repeat(14, minmax(0, 1fr))' }}>
                    {heatmapDays.map((cell) => {
                      const bgClass =
                        cell.count >= 4
                          ? 'bg-[rgb(var(--cb-accent-bright-rgb))]'
                          : cell.count >= 2
                          ? 'bg-[rgba(var(--cb-orb1-rgb),0.55)]'
                          : cell.count >= 1
                          ? 'bg-[rgba(var(--cb-orb1-rgb),0.28)]'
                          : 'bg-[rgba(var(--cb-ink-rgb),0.07)]';
                      return (
                        <span
                          key={cell.key}
                          title={`${cell.key}: ${cell.count} actions`}
                          className={`aspect-square rounded-[3px] ${bgClass}`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* WEEKLY SCHEDULE & INTERACTIVE DIAL SECTION (Overview + Schedule + Recall) */}
          {(dashTab === 'overview' || dashTab === 'schedule' || dashTab === 'recall') && (
            <section
              aria-label="Weekly planner and session builder"
              className="rounded-2xl bg-[rgba(var(--cb-card-rgb),0.72)] p-6 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1.5">
                  <span className="block w-8 h-[3px] rounded-full bg-[rgb(var(--cb-accent-bright-rgb))]" />
                  <h2 className="text-base sm:text-lg font-bold text-[rgb(var(--cb-ink-rgb))] tracking-tight">
                    {dashTab === 'recall'
                      ? 'Spaced Recall Queue'
                      : `Weekly Schedule · ${monthHeading}`}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setWeekOffset((w) => w - 1)}
                    aria-label="Previous week"
                    className="w-7 h-7 rounded-full bg-[rgba(var(--cb-surface-rgb),0.85)] hover:bg-[rgb(var(--cb-elevated-rgb))] text-[rgb(var(--cb-ink2-rgb))] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setWeekOffset(0)}
                    className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[rgba(var(--cb-surface-rgb),0.85)] hover:bg-[rgb(var(--cb-elevated-rgb))] text-[rgb(var(--cb-ink2-rgb))] cursor-pointer"
                  >
                    Today
                  </button>
                  <button
                    type="button"
                    onClick={() => setWeekOffset((w) => w + 1)}
                    aria-label="Next week"
                    className="w-7 h-7 rounded-full bg-[rgba(var(--cb-surface-rgb),0.85)] hover:bg-[rgb(var(--cb-elevated-rgb))] text-[rgb(var(--cb-ink2-rgb))] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => startNewSessionDraft(selectedDay)}
                    className="inline-flex items-center gap-1 rounded-full bg-[rgb(var(--cb-ink-rgb))] text-[rgb(var(--cb-canvas-rgb))] px-3 py-1.5 text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>New Block</span>
                  </button>
                </div>
              </div>

              {/* Mon-Sun Day Selector Row */}
              <div className="grid grid-cols-7 gap-2">
                {weekDaysMeta.map((d) => {
                  const active = d.day === selectedDay;
                  const count = langPlannerItems.filter(
                    (i) => i.dayOfWeek === d.day
                  ).length;
                  return (
                    <button
                      key={d.day}
                      type="button"
                      onClick={() => setSelectedDay(d.day)}
                      className={`rounded-xl py-2.5 px-1 flex flex-col items-center gap-1 transition-all cursor-pointer ${
                        active
                          ? 'bg-[rgba(var(--cb-orb1-rgb),0.26)] text-[rgb(var(--cb-ink-rgb))] font-semibold'
                          : 'bg-[rgba(var(--cb-surface-rgb),0.8)] hover:bg-[rgba(var(--cb-elevated-rgb),0.9)] text-[rgb(var(--cb-ink2-rgb))]'
                      }`}
                    >
                      <span className="text-[10px] font-mono uppercase">
                        {d.day}
                      </span>
                      <span className="text-sm font-bold tabular-nums">
                        {d.dateNum}
                      </span>
                      {count > 0 && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[rgb(var(--cb-accent-bright-rgb))]" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* Selected Day Sessions List (or Recall Queue) */}
                <div className="lg:col-span-7 rounded-xl bg-[rgba(var(--cb-surface-rgb),0.85)] p-4 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[rgb(var(--cb-ink-rgb))]">
                      {dashTab === 'recall'
                        ? `Spaced Recall (${recallItems.length})`
                        : `${selectedDayMeta.fullName} · ${selectedDayMeta.ordinal}`}
                    </span>
                    <button
                      type="button"
                      onClick={() => onGenerateSpacedRecall(language)}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[rgb(var(--cb-accent-bright-rgb))] hover:underline cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Auto-Fill Recall</span>
                    </button>
                  </div>

                  {(() => {
                    const list =
                      dashTab === 'recall' ? recallItems : selectedDayItems;
                    if (list.length === 0) {
                      return (
                        <p className="py-6 text-center text-xs text-[rgb(var(--cb-ink-muted-rgb))]">
                          No sessions scheduled here yet. Create a study block →
                        </p>
                      );
                    }
                    return (
                      <div className="divide-y divide-[rgba(var(--cb-ink-rgb),0.08)]">
                        {list.map((item) => (
                          <div
                            key={item.id}
                            className="py-2.5 flex items-center justify-between gap-2.5"
                          >
                            <button
                              type="button"
                              onClick={() => onTogglePlannerItem(item.id)}
                              aria-label={
                                item.completed
                                  ? 'Mark incomplete'
                                  : 'Mark complete'
                              }
                              className="shrink-0 cursor-pointer text-[rgb(var(--cb-accent-bright-rgb))]"
                            >
                              {item.completed ? (
                                <CheckCircle2 className="w-4 h-4" />
                              ) : (
                                <Circle className="w-4 h-4 text-[rgb(var(--cb-ink-muted-rgb))]" />
                              )}
                            </button>

                            <div className="min-w-0 flex-1">
                              <p
                                className={`text-xs font-medium truncate ${
                                  item.completed
                                    ? 'line-through text-[rgb(var(--cb-ink-muted-rgb))]'
                                    : 'text-[rgb(var(--cb-ink-rgb))]'
                                }`}
                              >
                                {item.title}
                              </p>
                              <p className="text-[11px] text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums">
                                {item.dayOfWeek} · {item.scheduledTime} · {item.durationMin}m
                              </p>
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => loadSessionIntoEditor(item)}
                                aria-label="Edit session"
                                className="w-7 h-7 rounded-lg hover:bg-[rgba(var(--cb-ink-rgb),0.08)] text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] flex items-center justify-center cursor-pointer"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => onDeletePlannerItem(item.id)}
                                aria-label="Delete session"
                                className="w-7 h-7 rounded-lg hover:bg-[rgba(var(--cb-ink-rgb),0.08)] text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] flex items-center justify-center cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  })()}
                </div>

                {/* Session Editor + Focus Dial */}
                <form
                  onSubmit={handleSaveSession}
                  className="lg:col-span-5 rounded-xl bg-[rgba(var(--cb-surface-rgb),0.85)] p-4 space-y-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[rgb(var(--cb-ink-rgb))]">
                      {editingId ? 'Edit Study Block' : 'New Study Block'}
                    </span>
                    <div className="relative w-12 h-12 flex items-center justify-center">
                      <svg className="w-12 h-12" viewBox="0 0 112 112">
                        <circle
                          cx="56"
                          cy="56"
                          r="44"
                          fill="none"
                          stroke="rgba(var(--cb-ink-rgb), 0.1)"
                          strokeWidth="6"
                        />
                        <circle
                          cx="56"
                          cy="56"
                          r="44"
                          fill="none"
                          stroke="rgb(var(--cb-accent-bright-rgb))"
                          strokeWidth="6"
                          strokeDasharray={`${activeArcLen} ${dialCircumference}`}
                          strokeLinecap="round"
                          transform={`rotate(${dialRotationDeg} 56 56)`}
                        />
                      </svg>
                      <span className="absolute text-[10px] font-mono font-bold text-[rgb(var(--cb-ink-rgb))]">
                        {durationMin}m
                      </span>
                    </div>
                  </div>

                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={`${meta.name} topic or drill...`}
                    className="w-full rounded-lg bg-[rgba(var(--cb-canvas-rgb),0.75)] px-3 py-2 text-xs text-[rgb(var(--cb-ink-rgb))] placeholder:text-[rgb(var(--cb-ink-muted-rgb))] focus:outline-none"
                  />

                  <div className="grid grid-cols-3 gap-2">
                    <select
                      value={dayOfWeek}
                      onChange={(e) =>
                        setDayOfWeek(e.target.value as PlannerItem['dayOfWeek'])
                      }
                      aria-label="Session day"
                      className="rounded-lg bg-[rgba(var(--cb-canvas-rgb),0.75)] px-2 py-1.5 text-xs text-[rgb(var(--cb-ink-rgb))] focus:outline-none"
                    >
                      {DAYS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                    <input
                      type="time"
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                      aria-label="Session start time"
                      className="rounded-lg bg-[rgba(var(--cb-canvas-rgb),0.75)] px-2 py-1.5 text-xs text-[rgb(var(--cb-ink-rgb))] focus:outline-none"
                    />
                    <select
                      value={durationMin}
                      onChange={(e) => setDurationMin(Number(e.target.value))}
                      aria-label="Session duration"
                      className="rounded-lg bg-[rgba(var(--cb-canvas-rgb),0.75)] px-2 py-1.5 text-xs text-[rgb(var(--cb-ink-rgb))] focus:outline-none"
                    >
                      {[15, 25, 30, 45, 60, 90].map((m) => (
                        <option key={m} value={m}>
                          {m} min
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center justify-between text-[11px]">
                    <label className="inline-flex items-center gap-1.5 text-[rgb(var(--cb-ink2-rgb))] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isRecallMode}
                        onChange={(e) => setIsRecallMode(e.target.checked)}
                        className="rounded"
                      />
                      <span>Spaced recall block</span>
                    </label>
                    <span className="font-mono text-[rgb(var(--cb-ink-muted-rgb))]">
                      Ends {endTimeLabel}
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[rgb(var(--cb-ink-rgb))] hover:brightness-110 text-[rgb(var(--cb-canvas-rgb))] py-2 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                  >
                    <BadgeCheck className="w-3.5 h-3.5" />
                    <span>{editingId ? 'Save Changes' : 'Add to Schedule'}</span>
                  </button>
                </form>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
