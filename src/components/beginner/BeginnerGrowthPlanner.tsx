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
} from 'lucide-react';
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

  return (
    <div className="space-y-8 pb-6">
      {/* Header */}
      <ScrollReveal distancePx={14}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[rgb(var(--cb-ink-muted-rgb))]">
              {meta.name} Track · Growth &amp; Planner
            </p>
            <h1 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[rgb(var(--cb-ink-rgb))]">
              Streaks, Growth &amp; Study Schedule
            </h1>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-xl bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] px-3 py-1.5 text-xs font-semibold text-[rgb(var(--cb-ink-rgb))] tabular-nums self-start sm:self-auto">
            <CalendarClock className="w-3.5 h-3.5 text-[rgb(var(--cb-ink-rgb))]" />
            <span>Daily Goal · {dailyStudyTime}</span>
          </span>
        </div>
      </ScrollReveal>

      {/* Compact Overview KPI Row */}
      <ScrollReveal delayMs={35} distancePx={14}>
        <section
          aria-label="Beginner metrics overview"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <div className="rounded-2xl bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] p-4 flex items-center gap-3.5 tabular-nums">
            <div className="w-10 h-10 rounded-xl bg-[rgba(var(--cb-accent-rgb),0.2)] border border-[rgba(var(--cb-accent-rgb),0.35)] text-[rgb(var(--cb-ink-rgb))] flex items-center justify-center shrink-0">
              <Flame className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))]">Active Streak</p>
              <p className="text-2xl font-bold text-[rgb(var(--cb-ink-rgb))] leading-tight">
                {currentStreak}d
              </p>
              <p className="text-[11px] font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
                {weeklyTotals.thisWeek} pts this wk
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] p-4 flex items-center gap-3.5 tabular-nums">
            <div className="w-10 h-10 rounded-xl bg-[rgba(var(--cb-accent-rgb),0.2)] border border-[rgba(var(--cb-accent-rgb),0.35)] text-[rgb(var(--cb-ink-rgb))] flex items-center justify-center shrink-0">
              <PlayCircle className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))]">Video Checks</p>
              <p className="text-2xl font-bold text-[rgb(var(--cb-ink-rgb))] leading-tight">
                {doneCheckpoints}/{totalCheckpoints}
              </p>
              <p className="text-[11px] font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
                {meta.name} clips
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] p-4 flex items-center gap-3.5 tabular-nums">
            <div className="w-10 h-10 rounded-xl bg-[rgba(var(--cb-accent-rgb),0.2)] border border-[rgba(var(--cb-accent-rgb),0.35)] text-[rgb(var(--cb-ink-rgb))] flex items-center justify-center shrink-0">
              <Target className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
                Problems Solved
              </p>
              <p className="text-2xl font-bold text-[rgb(var(--cb-ink-rgb))] leading-tight">
                {doneProblems}/{langProblems.length}
              </p>
              <p className="text-[11px] font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
                Auto-graded
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] p-4 flex items-center gap-3.5 tabular-nums">
            <div className="w-10 h-10 rounded-xl bg-[rgba(var(--cb-accent-rgb),0.2)] border border-[rgba(var(--cb-accent-rgb),0.35)] text-[rgb(var(--cb-ink-rgb))] flex items-center justify-center shrink-0">
              <FileCode2 className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
                Saved Snippets
              </p>
              <p className="text-2xl font-bold text-[rgb(var(--cb-ink-rgb))] leading-tight">
                {savedFilesCount}
              </p>
              <p className="text-[11px] font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
                In-browser IDE
              </p>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Row 1: Paired Weekly Study Bar Chart + Track Mastery Donut + Daily Focus Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Paired Mon-Sun Bar Chart */}
        <ScrollReveal
          delayMs={50}
          distancePx={16}
          className="lg:col-span-5 rounded-2xl bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] p-5 sm:p-6 flex flex-col justify-between gap-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[rgb(var(--cb-ink-rgb))]">
                Weekly Study Activity
              </h2>
              <p className="text-xs text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums">
                {weeklyTotals.thisWeek} actions this week vs{' '}
                {weeklyTotals.lastWeek} last week
              </p>
            </div>

            <div className="flex items-center gap-3 text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-sm bg-[rgb(var(--cb-ink-rgb))]" />
                <span>This wk</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-sm bg-[#2A352E]" />
                <span>Last wk</span>
              </span>
            </div>
          </div>

          <div
            aria-label="Paired weekly study activity chart from Monday to Sunday"
            className="h-44 flex items-end justify-between gap-2.5 pt-3 pb-1"
          >
            {pairedWeeklyBars.map((bar) => {
              const thisH = Math.max(
                10,
                Math.round((bar.thisWeek / maxDailyScore) * 100)
              );
              const lastH = Math.max(
                8,
                Math.round((bar.lastWeek / maxDailyScore) * 100)
              );
              return (
                <div
                  key={bar.day}
                  title={`${bar.day}: ${bar.thisWeek} this week, ${bar.lastWeek} last week`}
                  className="flex-1 h-full flex flex-col items-center justify-end gap-2"
                >
                  <div className="w-full flex-1 flex items-end justify-center gap-1">
                    <div
                      className="w-2.5 sm:w-3 rounded-t-md bg-[rgb(var(--cb-ink-rgb))] transition-all duration-500"
                      style={{ height: `${thisH}%` }}
                    />
                    <div
                      className="w-2.5 sm:w-3 rounded-t-md bg-[#2A352E] transition-all duration-500"
                      style={{ height: `${lastH}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
                    {bar.day}
                  </span>
                </div>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Mastery Donut + Horizontal Bar */}
        <ScrollReveal
          delayMs={75}
          distancePx={16}
          className="lg:col-span-3 rounded-2xl bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] p-5 sm:p-6 flex flex-col justify-between gap-4"
        >
          <div>
            <h2 className="text-base font-bold text-[rgb(var(--cb-ink-rgb))]">
              {meta.name} Mastery
            </h2>
            <p className="text-xs text-[rgb(var(--cb-ink-muted-rgb))]">Clips + Auto-graded labs</p>
          </div>

          <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
            <svg className="w-28 h-28 -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r={ringRadius}
                fill="none"
                stroke="rgb(var(--cb-elevated-rgb))"
                strokeWidth="9"
              />
              <circle
                cx="50"
                cy="50"
                r={ringRadius}
                fill="none"
                stroke="rgb(var(--cb-ink-rgb))"
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={ringCirc}
                strokeDashoffset={ringOffset}
              />
            </svg>
            <span className="absolute text-2xl font-bold text-[rgb(var(--cb-ink-rgb))] tabular-nums">
              {masteryPct}%
            </span>
          </div>

          <div className="space-y-2">
            <div className="flex items-baseline justify-between text-xs tabular-nums">
              <span className="text-lg font-bold text-[rgb(var(--cb-ink-rgb))]">
                {masteryPct}%
              </span>
              <span className="font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
                {doneUnits}/{totalUnits} units
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-[rgb(var(--cb-elevated-rgb))] overflow-hidden">
              <div
                className="h-full rounded-full bg-[rgb(var(--cb-ink-rgb))] transition-all duration-500"
                style={{
                  width: `${Math.max(masteryPct, 6)}%`,
                }}
              />
            </div>
          </div>
        </ScrollReveal>

        {/* Focus Window Card */}
        <ScrollReveal delayMs={100} distancePx={16} className="lg:col-span-4">
          <section className="h-full rounded-2xl bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[rgb(var(--cb-ink-muted-rgb))]">
                Daily Focus Window
              </span>
              <BadgeCheck className="w-5 h-5 text-[rgb(var(--cb-ink-rgb))]" />
            </div>

            <div className="flex items-center gap-4">
              <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="38"
                    fill="none"
                    stroke="rgb(var(--cb-elevated-rgb))"
                    strokeWidth="6"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="38"
                    fill="none"
                    stroke="rgb(var(--cb-ink2-rgb))"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray="115 240"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="38"
                    fill="none"
                    stroke="rgb(var(--cb-ink2-rgb))"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray="65 240"
                    strokeDashoffset="-130"
                  />
                </svg>
                <div className="absolute text-center tabular-nums">
                  <p className="text-sm font-bold text-[rgb(var(--cb-ink-rgb))]">
                    {dailyStudyTime}
                  </p>
                  <p className="text-[11px] font-medium text-[rgb(var(--cb-ink-muted-rgb))]">Goal</p>
                </div>
              </div>

              <label className="block space-y-1.5 flex-1 min-w-0">
                <span className="text-xs font-medium text-[rgb(var(--cb-ink-rgb))] flex items-center gap-1.5">
                  <CalendarClock className="w-3.5 h-3.5 text-[rgb(var(--cb-ink-rgb))]" />
                  <span>Target Time</span>
                </span>
                <input
                  type="time"
                  value={dailyStudyTime}
                  onChange={(e) => {
                    onChangeDailyStudyTime(e.target.value);
                    setScheduledTime(e.target.value);
                  }}
                  className="w-full rounded-xl bg-[rgb(var(--cb-canvas-rgb))] border border-[rgb(var(--cb-elevated-rgb))] focus:border-[rgba(var(--cb-ink-rgb),0.45)] px-2.5 py-1.5 text-xs font-medium text-[rgb(var(--cb-ink-rgb))] tabular-nums focus:outline-none transition-colors [color-scheme:dark]"
                />
              </label>
            </div>

            <button
              type="button"
              onClick={() => onGenerateSpacedRecall(language)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[rgb(var(--cb-ink-rgb))] hover:bg-[rgb(var(--cb-ink2-rgb))] text-[rgb(var(--cb-canvas-rgb))] px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Schedule Spaced Recall Drill</span>
            </button>
          </section>
        </ScrollReveal>
      </div>

      {/* Row 2: Chapter Readiness Pill-Bars + Recent Study Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <ScrollReveal
          delayMs={40}
          distancePx={16}
          className="lg:col-span-5 rounded-2xl bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] p-5 sm:p-6 flex flex-col justify-between gap-5"
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-[rgb(var(--cb-ink-rgb))]">
                Chapter Completion Bars
              </h2>
              <p className="text-xs text-[rgb(var(--cb-ink-muted-rgb))]">
                Click any chapter bar to open it
              </p>
            </div>
            <span className="text-xs font-semibold text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums">
              {modules.length} chapters
            </span>
          </div>

          <div className="h-44 flex items-end justify-between gap-2.5 pt-2">
            {chapterPillBars.map((ch) => {
              const barH = Math.max(24, ch.pct);
              const hasProgress = ch.pct > 0;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onOpenTopic(ch.id)}
                  title={`${ch.title}: ${ch.done}/${ch.total} completed`}
                  className="flex-1 h-full flex flex-col items-center justify-end gap-2 group cursor-pointer"
                >
                  <div className="w-full flex-1 flex items-end">
                    <div
                      className={`w-full rounded-xl flex items-end justify-center pb-2 text-xs font-bold transition-all duration-300 group-hover:scale-[1.03] tabular-nums ${
                        hasProgress
                          ? 'bg-[rgb(var(--cb-ink-rgb))] text-[rgb(var(--cb-canvas-rgb))]'
                          : 'bg-[rgb(var(--cb-elevated-rgb))] text-[rgb(var(--cb-ink-muted-rgb))] group-hover:bg-[#2A352E]'
                      }`}
                      style={{ height: `${barH}%` }}
                    >
                      {ch.pct}%
                    </div>
                  </div>
                  <span className="text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))] group-hover:text-[rgb(var(--cb-ink-rgb))] transition-colors">
                    {ch.label}
                  </span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Recent Study Activity Feed */}
        <ScrollReveal
          delayMs={70}
          distancePx={16}
          className="lg:col-span-7 rounded-2xl bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] p-5 sm:p-6 flex flex-col justify-between gap-4"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-[rgb(var(--cb-ink-rgb))]">
              Recent {meta.name} Activity
            </h2>
            <span className="text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums">
              {activityFeed.length} updates
            </span>
          </div>

          <div className="space-y-1.5">
            {activityFeed.map((entry) => (
              <div
                key={entry.id}
                className="px-3 py-2.5 rounded-xl hover:bg-[rgb(var(--cb-elevated-rgb))] transition-colors flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[rgba(var(--cb-accent-rgb),0.2)] border border-[rgba(var(--cb-accent-rgb),0.35)] text-[rgb(var(--cb-ink-rgb))] text-xs font-bold flex items-center justify-center shrink-0">
                    {entry.badge}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-semibold text-[rgb(var(--cb-ink-rgb))] truncate">
                      {entry.title}
                    </p>
                    <p className="text-xs text-[rgb(var(--cb-ink-muted-rgb))] truncate">
                      {entry.subtitle} · {entry.tag}
                    </p>
                  </div>
                </div>

                {entry.topicId && (
                  <button
                    type="button"
                    onClick={() => onOpenTopic(entry.topicId!)}
                    className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-[rgb(var(--cb-elevated-rgb))] hover:bg-[rgba(var(--cb-ink-rgb),0.12)] border border-[rgb(var(--cb-elevated-rgb))] hover:border-[rgba(var(--cb-accent-rgb),0.55)] px-3 py-1 text-xs font-semibold text-[rgb(var(--cb-ink-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] transition-colors cursor-pointer"
                  >
                    <span>Open</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>

      {/* Row 3: This Week Agenda + Day Timeline + Time-Wheel Session Editor */}
      <ScrollReveal delayMs={40} distancePx={16}>
        <section
          aria-label={`${meta.name} weekly schedule and time wheel`}
          className="rounded-2xl bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[rgb(var(--cb-elevated-rgb))]">
            {/* LEFT 5 COLS: "This Week" Editorial Agenda */}
            <div className="lg:col-span-5 bg-[#121815] p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setWeekOffset((w) => w - 1)}
                    aria-label="Previous week"
                    className="w-7 h-7 rounded-lg bg-[rgb(var(--cb-elevated-rgb))] hover:bg-[rgb(var(--cb-elevated-rgb))] border border-[rgb(var(--cb-elevated-rgb))] text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs font-semibold text-[rgb(var(--cb-ink-rgb))] min-w-[116px] text-center">
                    {monthHeading}
                  </span>
                  <button
                    type="button"
                    onClick={() => setWeekOffset((w) => w + 1)}
                    aria-label="Next week"
                    className="w-7 h-7 rounded-lg bg-[rgb(var(--cb-elevated-rgb))] hover:bg-[rgb(var(--cb-elevated-rgb))] border border-[rgb(var(--cb-elevated-rgb))] text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {weekOffset !== 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setWeekOffset(0);
                      setSelectedDay(todayDayKey);
                    }}
                    className="text-xs font-semibold text-[rgb(var(--cb-ink-rgb))] hover:underline cursor-pointer"
                  >
                    Today
                  </button>
                )}
              </div>

              <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[rgb(var(--cb-ink-rgb))]">
                <span className="font-normal text-[rgb(var(--cb-ink-muted-rgb))]">This </span>
                <span>Week</span>
              </h2>

              <div className="space-y-1.5">
                {weekDaysMeta.map((d) => {
                  const dayItems = langPlannerItems
                    .filter((i) => i.dayOfWeek === d.day)
                    .sort((a, b) =>
                      a.scheduledTime.localeCompare(b.scheduledTime)
                    );
                  const isSelected = selectedDay === d.day;

                  return (
                    <button
                      key={d.day}
                      type="button"
                      onClick={() => setSelectedDay(d.day)}
                      className={`w-full text-left rounded-xl p-3 border transition-colors cursor-pointer flex items-start gap-3.5 ${
                        d.isToday
                          ? 'bg-[rgba(var(--cb-accent-rgb),0.2)] border-[rgba(var(--cb-accent-rgb),0.55)]'
                          : isSelected
                          ? 'bg-[rgb(var(--cb-elevated-rgb))] border-[rgba(var(--cb-ink-rgb),0.35)]'
                          : 'bg-transparent border-transparent hover:bg-[rgba(var(--cb-elevated-rgb),0.7)]'
                      }`}
                    >
                      <div className="w-11 shrink-0 space-y-0.5">
                        {d.isToday && (
                          <span className="block text-[10px] font-bold uppercase tracking-[0.1em] text-[rgb(var(--cb-ink-rgb))]">
                            Today
                          </span>
                        )}
                        <p className="text-xl font-bold text-[rgb(var(--cb-ink-rgb))] leading-none">
                          {d.initial}
                        </p>
                        <p className="text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums">
                          {d.ordinal}
                        </p>
                      </div>

                      <div className="flex-1 min-w-0 space-y-1.5 pt-0.5">
                        {dayItems.length === 0 ? (
                          <p className="text-xs text-[rgb(var(--cb-ink-muted-rgb))]">
                            Open focus slot
                          </p>
                        ) : (
                          dayItems.slice(0, 2).map((item) => (
                            <div key={item.id} className="space-y-0.5">
                              <p
                                className={`text-xs font-semibold truncate ${
                                  item.completed
                                    ? 'line-through text-[rgb(var(--cb-ink-muted-rgb))]'
                                    : 'text-[rgb(var(--cb-ink-rgb))]'
                                }`}
                              >
                                {item.title}
                              </p>
                              <div className="flex items-center gap-2 text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums">
                                <span>{item.scheduledTime}</span>
                                <span
                                  aria-hidden="true"
                                  className="flex-1 h-px bg-[rgb(var(--cb-elevated-rgb))] max-w-[44px]"
                                />
                                <span>{item.durationMin}m</span>
                              </div>
                            </div>
                          ))
                        )}
                        {dayItems.length > 2 && (
                          <p className="text-xs font-semibold text-[rgb(var(--cb-ink-rgb))]">
                            +{dayItems.length - 2} more
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT 7 COLS: Selected Day Timeline + Dark Time-Wheel Editor */}
            <div className="lg:col-span-7 bg-[rgb(var(--cb-card-rgb))] p-5 sm:p-7 space-y-6 flex flex-col justify-between">
              <div className="space-y-5">
                {/* Day Header */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[rgb(var(--cb-ink-rgb))]">
                      <span className="font-normal text-[rgb(var(--cb-ink-muted-rgb))]">
                        {selectedDayMeta.ordinal},{' '}
                      </span>
                      <span>{selectedDayMeta.fullName}</span>
                    </h3>
                    <p className="text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))] mt-0.5 tabular-nums">
                      {meta.name} · {selectedDayItems.length} scheduled block
                      {selectedDayItems.length === 1 ? '' : 's'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => startNewSessionDraft(selectedDay)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[rgb(var(--cb-ink-rgb))] hover:bg-[rgb(var(--cb-ink2-rgb))] text-[rgb(var(--cb-canvas-rgb))] px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span>Add Session</span>
                  </button>
                </div>

                {/* Live Target Marker Line */}
                <div className="flex items-center gap-3 text-xs font-semibold tabular-nums">
                  <span className="text-sm font-bold text-[rgb(var(--cb-ink-rgb))]">
                    {dailyStudyTime}
                  </span>
                  <span className="flex-1 h-px bg-[rgb(var(--cb-elevated-rgb))]" />
                  <span className="text-[rgb(var(--cb-ink-muted-rgb))]">Daily focus window</span>
                </div>

                {/* Session Blocks */}
                <div className="space-y-2">
                  {selectedDayItems.length === 0 ? (
                    <div className="rounded-2xl bg-[rgb(var(--cb-surface-rgb))] border border-[rgb(var(--cb-elevated-rgb))] p-5 text-center space-y-1.5">
                      <p className="text-sm font-medium text-[rgb(var(--cb-ink-rgb))]">
                        No study sessions scheduled for{' '}
                        {selectedDayMeta.fullName}.
                      </p>
                      <p className="text-xs text-[rgb(var(--cb-ink-muted-rgb))]">
                        Use the Time-Wheel Editor below to add a {meta.name}{' '}
                        study block or spaced recall drill.
                      </p>
                    </div>
                  ) : (
                    selectedDayItems.map((item) => {
                      const isEditingThis = editingId === item.id;
                      const itemEnd = addMinutesToTime(
                        item.scheduledTime,
                        item.durationMin
                      );
                      return (
                        <div
                          key={item.id}
                          className={`rounded-xl border p-4 transition-colors ${
                            item.isRecall
                              ? 'bg-amber-500/10 border-amber-500/25'
                              : isEditingThis
                              ? 'bg-[rgba(var(--cb-accent-rgb),0.2)] border-[rgba(var(--cb-accent-rgb),0.55)]'
                              : 'bg-[rgb(var(--cb-surface-rgb))] border-[rgb(var(--cb-elevated-rgb))] hover:bg-[rgb(var(--cb-elevated-rgb))]'
                          } ${item.completed ? 'opacity-60' : ''}`}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="flex items-start gap-3 min-w-0">
                              <button
                                type="button"
                                onClick={() => onTogglePlannerItem(item.id)}
                                aria-label={
                                  item.completed
                                    ? 'Mark incomplete'
                                    : 'Mark complete'
                                }
                                className="pt-0.5 shrink-0 cursor-pointer"
                              >
                                {item.completed ? (
                                  <CheckCircle2 className="w-5 h-5 text-[rgb(var(--cb-ink-rgb))]" />
                                ) : (
                                  <Circle className="w-5 h-5 text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))]" />
                                )}
                              </button>

                              <div className="min-w-0 space-y-0.5">
                                <p
                                  className={`text-sm font-semibold ${
                                    item.completed
                                      ? 'line-through text-[rgb(var(--cb-ink-muted-rgb))]'
                                      : 'text-[rgb(var(--cb-ink-rgb))]'
                                  }`}
                                >
                                  {item.title}
                                </p>
                                <p className="text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums">
                                  {item.scheduledTime} – {itemEnd} ·{' '}
                                  {item.durationMin}m
                                  {item.isRecall ? ' · Spaced Recall' : ''}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                              {item.topicId && (
                                <button
                                  type="button"
                                  onClick={() => onOpenTopic(item.topicId!)}
                                  className="inline-flex items-center gap-1 rounded-lg bg-[rgb(var(--cb-elevated-rgb))] hover:bg-[rgba(var(--cb-ink-rgb),0.12)] border border-[rgb(var(--cb-elevated-rgb))] px-2.5 py-1 text-xs font-medium text-[rgb(var(--cb-ink-rgb))] transition-colors cursor-pointer"
                                >
                                  <span>Open</span>
                                  <ArrowRight className="w-3 h-3" />
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => loadSessionIntoEditor(item)}
                                aria-label={`Edit ${item.title}`}
                                className="w-7 h-7 rounded-lg text-[rgb(var(--cb-ink-muted-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] hover:bg-[rgb(var(--cb-elevated-rgb))] flex items-center justify-center transition-colors cursor-pointer"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => onDeletePlannerItem(item.id)}
                                aria-label="Delete session"
                                className="w-7 h-7 rounded-lg text-[rgb(var(--cb-ink-muted-rgb))] hover:text-rose-400 hover:bg-rose-500/10 flex items-center justify-center transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* TIME-WHEEL SESSION EDITOR */}
              <form
                onSubmit={handleSaveSession}
                className="rounded-2xl bg-[rgb(var(--cb-surface-rgb))] border border-[rgb(var(--cb-elevated-rgb))] p-5 space-y-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[rgb(var(--cb-ink-muted-rgb))] inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[rgb(var(--cb-ink-rgb))]" />
                    <span>
                      {editingId ? 'Edit Selected Block' : 'New Study Block'}
                    </span>
                  </span>

                  <div className="flex items-center gap-3">
                    {savedToast && (
                      <span className="text-xs font-semibold text-[rgb(var(--cb-ink-rgb))]">
                        {savedToast}
                      </span>
                    )}
                    {editingId && (
                      <button
                        type="button"
                        onClick={() => startNewSessionDraft(selectedDay)}
                        className="text-xs font-semibold text-[rgb(var(--cb-ink-rgb))] hover:text-[rgb(var(--cb-ink-rgb))] cursor-pointer"
                      >
                        + Create new instead
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                  {/* Left 7 cols: Title + Day + Repeat Mode + Duration Chips */}
                  <div className="md:col-span-7 space-y-4">
                    <label className="block space-y-1.5">
                      <span className="text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
                        Title
                      </span>
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder={`${meta.name} focused practice...`}
                        aria-label="Study session title"
                        className="w-full bg-transparent border-b border-[#2A352E] focus:border-[rgba(var(--cb-ink-rgb),0.45)] pb-1.5 text-sm sm:text-base font-semibold text-[rgb(var(--cb-ink-rgb))] placeholder:text-[rgb(var(--cb-ink-muted-rgb))] focus:outline-none transition-colors"
                      />
                    </label>

                    <div className="grid grid-cols-2 gap-3">
                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
                          Day
                        </span>
                        <select
                          value={dayOfWeek}
                          onChange={(e) =>
                            setDayOfWeek(
                              e.target.value as PlannerItem['dayOfWeek']
                            )
                          }
                          aria-label="Study day"
                          className="w-full rounded-xl bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] focus:border-[rgba(var(--cb-ink-rgb),0.45)] px-2.5 py-1.5 text-xs font-medium text-[rgb(var(--cb-ink-rgb))] focus:outline-none [color-scheme:dark]"
                        >
                          {DAYS.map((d) => (
                            <option
                              key={d}
                              value={d}
                              className="bg-[rgb(var(--cb-card-rgb))] text-[rgb(var(--cb-ink-rgb))]"
                            >
                              {FULL_DAY_NAMES[d]}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="block space-y-1">
                        <span className="text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
                          Repeat / Type
                        </span>
                        <select
                          value={isRecallMode ? 'recall' : 'study'}
                          onChange={(e) =>
                            setIsRecallMode(e.target.value === 'recall')
                          }
                          aria-label="Session type"
                          className="w-full rounded-xl bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] focus:border-[rgba(var(--cb-ink-rgb),0.45)] px-2.5 py-1.5 text-xs font-medium text-[rgb(var(--cb-ink-rgb))] focus:outline-none [color-scheme:dark]"
                        >
                          <option
                            value="study"
                            className="bg-[rgb(var(--cb-card-rgb))] text-[rgb(var(--cb-ink-rgb))]"
                          >
                            Weekly Study
                          </option>
                          <option
                            value="recall"
                            className="bg-[rgb(var(--cb-card-rgb))] text-[rgb(var(--cb-ink-rgb))]"
                          >
                            Spaced Recall
                          </option>
                        </select>
                      </label>
                    </div>

                    <div className="space-y-1.5">
                      <span className="block text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
                        Duration
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {[15, 25, 30, 45, 60].map((mins) => (
                          <button
                            key={mins}
                            type="button"
                            onClick={() => setDurationMin(mins)}
                            className={`px-3 py-1 rounded-lg text-xs font-semibold border tabular-nums transition-colors cursor-pointer ${
                              durationMin === mins
                                ? 'bg-[rgb(var(--cb-ink-rgb))] border-[rgb(var(--cb-ink-rgb))] text-[rgb(var(--cb-canvas-rgb))]'
                                : 'bg-[rgb(var(--cb-card-rgb))] border-[rgb(var(--cb-elevated-rgb))] text-[rgb(var(--cb-ink-rgb))] hover:bg-[rgb(var(--cb-elevated-rgb))]'
                            }`}
                          >
                            {mins}m
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right 5 cols: Interactive Circular Clock Time-Wheel Dial */}
                  <div className="md:col-span-5 flex flex-col items-center gap-3">
                    <span className="text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))] self-start md:self-center">
                      Time
                    </span>

                    <div className="relative w-28 h-28 flex items-center justify-center">
                      <svg className="w-28 h-28" viewBox="0 0 112 112">
                        <circle
                          cx="56"
                          cy="56"
                          r="44"
                          fill="none"
                          stroke="rgb(var(--cb-elevated-rgb))"
                          strokeWidth="7"
                        />
                        <circle
                          cx="56"
                          cy="56"
                          r="44"
                          fill="none"
                          stroke="#1D3328"
                          strokeWidth="7"
                          strokeLinecap="round"
                          strokeDasharray={`42 ${dialCircumference}`}
                          transform="rotate(40 56 56)"
                        />
                        <circle
                          cx="56"
                          cy="56"
                          r="44"
                          fill="none"
                          stroke="#0F4D34"
                          strokeWidth="7"
                          strokeLinecap="round"
                          strokeDasharray={`34 ${dialCircumference}`}
                          transform="rotate(140 56 56)"
                        />
                        <circle
                          cx="56"
                          cy="56"
                          r="44"
                          fill="none"
                          stroke="rgb(var(--cb-ink-rgb))"
                          strokeWidth="8"
                          strokeLinecap="round"
                          strokeDasharray={`${activeArcLen} ${dialCircumference}`}
                          transform={`rotate(${dialRotationDeg} 56 56)`}
                        />
                      </svg>
                      <div className="absolute text-center tabular-nums leading-tight">
                        <p className="text-sm font-bold text-[rgb(var(--cb-ink-rgb))]">
                          {scheduledTime}
                        </p>
                        <p className="text-[11px] font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
                          till {endTimeLabel}
                        </p>
                      </div>
                    </div>

                    <div className="w-full flex items-center justify-between gap-2 text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))] tabular-nums">
                      <label className="flex items-center gap-1.5">
                        <span>From</span>
                        <input
                          type="time"
                          value={scheduledTime}
                          onChange={(e) => setScheduledTime(e.target.value)}
                          aria-label="Session start time"
                          className="rounded-lg bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] focus:border-[rgba(var(--cb-ink-rgb),0.45)] px-1.5 py-0.5 text-xs font-medium text-[rgb(var(--cb-ink-rgb))] tabular-nums focus:outline-none [color-scheme:dark]"
                        />
                      </label>
                      <span>To {endTimeLabel}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-[rgb(var(--cb-ink-rgb))] hover:bg-[rgb(var(--cb-ink2-rgb))] text-[rgb(var(--cb-canvas-rgb))] py-2.5 px-4 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  {editingId ? 'Update Session' : 'Add Session'}
                </button>
              </form>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Row 4: 10-Week Consistency Grid */}
      <ScrollReveal delayMs={50} distancePx={16}>
        <section
          aria-label="10-Week practice consistency"
          className="rounded-2xl bg-[rgb(var(--cb-card-rgb))] border border-[rgb(var(--cb-elevated-rgb))] p-5 sm:p-6 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-[rgb(var(--cb-ink-rgb))]">
                10-Week Practice Grid
              </h2>
              <p className="text-xs text-[rgb(var(--cb-ink-muted-rgb))]">
                Last 70 days of coding activity across {meta.name}
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-[rgb(var(--cb-ink-muted-rgb))]">
              <span>Less</span>
              <span className="w-2.5 h-2.5 rounded-sm bg-[rgb(var(--cb-elevated-rgb))]" />
              <span className="w-2.5 h-2.5 rounded-sm bg-[#0F4D34]" />
              <span className="w-2.5 h-2.5 rounded-sm bg-[rgb(var(--cb-ink-muted-rgb))]" />
              <span className="w-2.5 h-2.5 rounded-sm bg-[rgb(var(--cb-ink-rgb))]" />
              <span>More</span>
            </div>
          </div>

          <div
            aria-label="Last 70 days practice heatmap"
            className="grid grid-cols-10 sm:grid-cols-[repeat(14,minmax(0,1fr))] gap-1.5"
          >
            {heatmapDays.map((day) => {
              const cellBg =
                day.count === 0
                  ? '#241C0F'
                  : day.count === 1
                  ? '#0F4D34'
                  : day.count <= 3
                  ? '#D7BAA6'
                  : '#EFD9CA';
              return (
                <div
                  key={day.key}
                  title={`${day.key}: ${day.count} actions`}
                  style={{ backgroundColor: cellBg }}
                  className="aspect-square rounded-[4px]"
                />
              );
            })}
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
