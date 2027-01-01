'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  CalendarDays,
  Check,
  Code2,
  Copy,
  Gift,
  LayoutDashboard,
  Plus,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { HeaderAuthMenu } from '@/components/HeaderAuthMenu';

type TabId = 'overview' | 'planner' | 'snippets' | 'perks';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;
const TRACKS = [
  { id: 'java', label: 'Java' },
  { id: 'python', label: 'Python' },
  { id: 'html', label: 'HTML' },
  { id: 'css', label: 'CSS' },
  { id: 'javascript', label: 'JavaScript' },
  { id: 'react', label: 'React' },
  { id: 'sql', label: 'SQL' },
  { id: 'mysql', label: 'MySQL' },
  { id: 'excel', label: 'Excel' },
  { id: 'cpp', label: 'C++' },
  { id: 'c', label: 'C' },
] as const;

const THEMES = [
  { id: 'cream-dot', name: 'Cream Dot', bg: '#FFFDF6', border: 'rgba(29,43,58,0.25)' },
  { id: 'warm-graph', name: 'Warm Graph', bg: '#F8F3E7', border: 'rgba(29,43,58,0.25)' },
  { id: 'midnight', name: 'Midnight', bg: '#181D24', border: '#2F3845' },
  { id: 'blueprint', name: 'Blueprint', bg: '#203E56', border: '#3A5E7A' },
  { id: 'sage-linen', name: 'Sage Linen', bg: '#E8EEE8', border: 'rgba(52,78,76,0.34)' },
] as const;

const PREVIEW_DEALS = [
  {
    id: 'cheat-sheets',
    tag: 'Digital Pack',
    title: 'Printable Napkin Cheat-Sheets',
    desc: 'Crisp 1-page revision PDFs for Java, Python, SQL, and Web.',
    cost: 12,
    streakReq: 7,
  },
  {
    id: 'partner-credits',
    tag: 'Student Deal',
    title: 'Hosting & Domain Student Perk',
    desc: 'Partner coupon code unlocked once your coding habit sticks.',
    cost: 25,
    streakReq: 15,
  },
  {
    id: 'owl-frame',
    tag: 'Owl Accessory',
    title: 'Desk Lamp NappedOwl Frame',
    desc: 'Cosmetic seasonal ring for your header logo & public profile.',
    cost: 18,
    streakReq: 10,
  },
  {
    id: 'sponsor-week',
    tag: 'Sponsored Challenge',
    title: '5-Day Python Drill Sprint',
    desc: 'Complete 5 drills this week for bonus coins & partner perks.',
    cost: 0,
    streakReq: 5,
  },
];

const PLANNER_LOCAL_KEY = 'codenapkin:dashboard-planner:v1';

interface SessionUser {
  id: string;
  email: string;
  display_name: string;
}

interface RewardsProfile {
  current_streak: number;
  longest_streak: number;
  napkin_coins: number;
  extra_napkin_skips: number;
  nappedowl_level: number;
  rank_score: number;
  active_compiler_theme: string;
}

interface DailyStudyRow {
  study_date: string;
  active_seconds: number;
  status: 'studied_hour' | 'studied_partial' | 'coin_restored' | 'missed';
}

interface TrackProgressRow {
  track_id: string;
  completed_chapters: string[];
  watched_videos: string[];
  solved_drills: string[];
}

interface SnippetRow {
  id: string;
  track_id: string;
  filename: string;
  code: string;
  updated_at?: string;
}

interface PlannerItem {
  id: string;
  track_id: string;
  day_of_week: (typeof DAYS)[number];
  scheduled_time: string;
  title: string;
  duration_min: number;
  is_recall: boolean;
  completed: boolean;
}

function localDateKey(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function formatMins(sec: number): string {
  const clamped = Math.max(0, Math.min(3600, Math.floor(sec)));
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function DashboardPage() {
  const [tab, setTab] = useState<TabId>('overview');
  const [user, setUser] = useState<SessionUser | null>(null);
  const [authLoaded, setAuthLoaded] = useState(false);

  const [profile, setProfile] = useState<RewardsProfile | null>(null);
  const [recentDays, setRecentDays] = useState<DailyStudyRow[]>([]);
  const [progress, setProgress] = useState<TrackProgressRow[]>([]);
  const [snippets, setSnippets] = useState<SnippetRow[]>([]);
  const [planner, setPlanner] = useState<PlannerItem[]>([]);
  const [activeTheme, setActiveTheme] = useState('midnight');
  const [coinTicked, setCoinTicked] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [localSec, setLocalSec] = useState(0);

  // Planner form state
  const [newTitle, setNewTitle] = useState('');
  const [newDay, setNewDay] = useState<(typeof DAYS)[number]>('Mon');
  const [newTrack, setNewTrack] = useState<string>('python');
  const [newTime, setNewTime] = useState('19:00');
  const [newDur, setNewDur] = useState(30);
  const [newRecall, setNewRecall] = useState(false);
  const [savingPlanner, setSavingPlanner] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem('codenapkin:napkin-timer:v2');
      if (raw) {
        const parsed = JSON.parse(raw) as { date?: string; seconds?: number };
        if (parsed.date === localDateKey(0) && typeof parsed.seconds === 'number') {
          setLocalSec(Math.max(0, Math.min(3600, Math.floor(parsed.seconds))));
        }
      }
      const savedPlanner = window.localStorage.getItem(PLANNER_LOCAL_KEY);
      if (savedPlanner) {
        const parsed = JSON.parse(savedPlanner) as PlannerItem[];
        if (Array.isArray(parsed)) setPlanner(parsed);
      }
    } catch {
      // ignore storage errors
    }

    let cancelled = false;
    void (async () => {
      try {
        const sRes = await fetch('/api/auth/session', { credentials: 'same-origin', cache: 'no-store' });
        const sData = sRes.ok ? ((await sRes.json()) as { user?: SessionUser | null }) : null;
        const currentUser = sData?.user ?? null;
        if (cancelled) return;
        setUser(currentUser);
        setAuthLoaded(true);
        if (!currentUser) return;

        const [rRes, bRes] = await Promise.all([
          fetch(`/api/sync/rewards?since=${encodeURIComponent(localDateKey(-6))}`, {
            credentials: 'same-origin',
            cache: 'no-store',
          }),
          fetch('/api/sync/beginner', { credentials: 'same-origin', cache: 'no-store' }),
        ]);

        if (rRes.ok && !cancelled) {
          const rData = (await rRes.json()) as {
            profile?: RewardsProfile | null;
            recentDays?: DailyStudyRow[];
          };
          if (rData.profile) {
            setProfile(rData.profile);
            if (rData.profile.active_compiler_theme) setActiveTheme(rData.profile.active_compiler_theme);
          }
          if (Array.isArray(rData.recentDays)) setRecentDays(rData.recentDays);
        }

        if (bRes.ok && !cancelled) {
          const bData = (await bRes.json()) as {
            progress?: TrackProgressRow[];
            snippets?: SnippetRow[];
            planner?: PlannerItem[];
          };
          if (Array.isArray(bData.progress)) setProgress(bData.progress);
          if (Array.isArray(bData.snippets)) setSnippets(bData.snippets);
          if (Array.isArray(bData.planner) && bData.planner.length > 0) setPlanner(bData.planner);
        }
      } catch {
        if (!cancelled) setAuthLoaded(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const persistPlanner = useCallback(
    async (items: PlannerItem[]) => {
      setPlanner(items);
      try {
        window.localStorage.setItem(PLANNER_LOCAL_KEY, JSON.stringify(items));
      } catch {
        // ignore storage errors
      }
      if (!user) return;
      setSavingPlanner(true);
      try {
        await fetch('/api/sync/beginner', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'planner_replace', items }),
        });
      } catch {
        // keep optimistic local state
      } finally {
        setSavingPlanner(false);
      }
    },
    [user]
  );

  const handleAddBlock = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newTitle.trim();
    if (!title) return;
    const item: PlannerItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      track_id: newTrack,
      day_of_week: newDay,
      scheduled_time: newTime,
      title,
      duration_min: Math.min(480, Math.max(5, Number(newDur) || 30)),
      is_recall: newRecall,
      completed: false,
    };
    setNewTitle('');
    void persistPlanner([...planner, item]);
  };

  const handleToggleBlock = (id: string) => {
    void persistPlanner(
      planner.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  const handleDeleteBlock = (id: string) => {
    void persistPlanner(planner.filter((item) => item.id !== id));
  };

  const handleSelectTheme = async (themeId: string) => {
    setActiveTheme(themeId);
    if (!user) return;
    try {
      await fetch('/api/sync/rewards', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'profile_patch',
          patch: { active_compiler_theme: themeId, active_practice_theme: themeId },
        }),
      });
    } catch {
      // ignore sync error
    }
  };

  const todayRow = recentDays.find((r) => r.study_date === localDateKey(0));
  const todaySeconds = Math.max(localSec, todayRow?.active_seconds ?? 0);
  const ringPct = Math.min(1, (todaySeconds % 3600) / 3600);
  const circumference = 2 * Math.PI * 39;

  const streak = profile?.current_streak ?? 14;
  const coins = profile?.napkin_coins ?? 14;
  const skips = profile?.extra_napkin_skips ?? 0;
  const owlLevel = profile?.nappedowl_level ?? 1;
  const rank = Math.max(1, 100 - Math.min(99, profile?.rank_score ?? coins));

  const dayLetters = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const weekDots =
    recentDays.length > 0
      ? Array.from({ length: 7 }, (_, i) => {
          const offset = i - 6;
          const dateKey = localDateKey(offset);
          const dt = new Date();
          dt.setDate(dt.getDate() + offset);
          const label = dayLetters[dt.getDay()];
          if (offset === 0) {
            return {
              label,
              status: todaySeconds >= 3600 ? 'studied_hour' : 'studied_partial',
              mins: Math.floor((todaySeconds % 3600) / 60),
            };
          }
          const row = recentDays.find((r) => r.study_date === dateKey);
          return { label, status: row?.status ?? 'missed', mins: 0 };
        })
      : [
          { label: 'M', status: 'studied_hour', mins: 60 },
          { label: 'T', status: 'studied_hour', mins: 60 },
          { label: 'W', status: 'missed', mins: 0 },
          { label: 'T', status: 'coin_restored', mins: 0 },
          { label: 'F', status: 'studied_hour', mins: 60 },
          { label: 'S', status: 'studied_hour', mins: 60 },
          { label: 'S', status: 'studied_partial', mins: Math.floor(todaySeconds / 60) },
        ];

  const TABS: Array<{ id: TabId; label: string; Icon: typeof LayoutDashboard }> = [
    { id: 'overview', label: 'Overview', Icon: LayoutDashboard },
    { id: 'planner', label: 'Study Planner', Icon: CalendarDays },
    { id: 'snippets', label: 'Snippets', Icon: Code2 },
    { id: 'perks', label: 'Perks & Deals', Icon: Gift },
  ];

  return (
    <div className="min-h-[100dvh] w-full cb-home-paper-bg text-[#1D2B3A] flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-[#FFFDF6]/95 backdrop-blur-md border-b border-[#411E04]/10">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 h-[76px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 min-w-0">
            <Link href="/" title="CodeNapkin Home" className="shrink-0">
              <BrandMark className="h-10 sm:h-11 w-auto" />
            </Link>
            <nav aria-label="Dashboard sections" className="hidden md:flex items-center gap-1">
              {TABS.map(({ id, label, Icon }) => {
                const active = tab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setTab(id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1D2B3A] text-[#FFFDF6]'
                        : 'text-[#4E5A64] hover:text-[#1D2B3A] hover:bg-[#EFE8D8]/60'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
          <HeaderAuthMenu variant="paper" />
        </div>
      </header>

      <main className="flex-1 w-full max-w-[1320px] mx-auto px-5 sm:px-8 py-8 sm:py-10 space-y-8">
        {/* Guest preview banner */}
        {authLoaded && !user && (
          <div className="rounded-xl border border-[#C99A4E]/45 bg-[#FFFDF6]/95 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#4E5A64]">
            <span>
              <strong className="text-[#1D2B3A]">Preview Mode:</strong> Sign in with Google to save your streaks, Napkin Coins, study planner, and snippets.
            </span>
            <Link
              href="/login?next=/dashboard"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1D2B3A] hover:bg-[#344E4C] text-[#FFFDF6] px-4 py-1.5 text-xs font-medium transition-colors"
            >
              <span>Sign in</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {/* Profile & Stats Banner */}
        <section className="rounded-2xl border border-[#1D2B3A]/12 bg-[#FFFDF6]/95 p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-[0_12px_30px_-20px_rgba(29,43,58,0.18)]">
          <div className="flex items-center gap-4">
            <img
              src={owlLevel >= 2 ? '/brand/owl-evo-2.png' : '/brand/owl-evo-1.png'}
              alt={`NappedOwl Level ${owlLevel}`}
              className="w-16 h-16 sm:w-[74px] sm:h-[74px] object-contain shrink-0"
            />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E777F]">
                NappedOwl · Lvl {String(owlLevel).padStart(2, '0')}
              </p>
              <h1 className="font-sans font-bold text-2xl sm:text-3xl tracking-[-0.03em] text-[#1D2B3A] mt-0.5">
                {user?.display_name || 'Learner Dashboard'}
              </h1>
              <p className="text-xs sm:text-sm text-[#4E5A64] mt-0.5">
                {user ? 'Synced live to your CodeNapkin account.' : 'Your calm hub for streaks, planning, and tracks.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {[
              { label: 'Napkin Streak', value: `${streak}d`, accent: 'text-[#344E4C]' },
              { label: 'Napkin Coins', value: String(coins), accent: 'text-[#B48536]' },
              { label: 'Extra Skips', value: String(skips), accent: 'text-[#1D2B3A]' },
              { label: 'Global Rank', value: `#${rank}`, accent: 'text-[#B48536]' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[#1D2B3A]/10 bg-[#FAF6EC] px-4 py-3 min-w-[108px]"
              >
                <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#6E777F]">
                  {stat.label}
                </p>
                <p className={`font-sans font-bold tabular-nums text-2xl mt-1 ${stat.accent}`}>
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Mobile Tab Bar */}
        <nav aria-label="Dashboard mobile sections" className="flex md:hidden items-center gap-1.5 overflow-x-auto pb-1">
          {TABS.map(({ id, label, Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium cursor-pointer ${
                  active
                    ? 'bg-[#1D2B3A] text-[#FFFDF6]'
                    : 'bg-[#FFFDF6] border border-[#1D2B3A]/14 text-[#4E5A64]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        {/* TAB 1: OVERVIEW */}
        {tab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Live 0 -> 60m Ring + M–S Napkin Row */}
              <div className="lg:col-span-7 rounded-2xl border border-[#1D2B3A]/12 bg-[#FFFDF6]/95 p-6 flex flex-col justify-between gap-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E777F]">
                      Today&apos;s Active Study
                    </p>
                    <h2 className="font-sans font-bold text-xl tracking-[-0.02em] text-[#1D2B3A] mt-1">
                      {formatMins(todaySeconds)} <span className="text-[#6E777F] font-normal">/ 60:00</span>
                    </h2>
                    <p className="text-xs text-[#4E5A64] mt-1">
                      1 full hour earns 1 Napkin Streak + 1 Napkin Coin.
                    </p>
                  </div>

                  <div className="relative w-24 h-24 shrink-0">
                    <svg viewBox="0 0 96 96" className="w-full h-full">
                      <circle cx="48" cy="48" r="39" fill="none" stroke="rgba(29,43,58,0.12)" strokeWidth="5" />
                      <circle
                        cx="48"
                        cy="48"
                        r="39"
                        fill="none"
                        stroke="#344E4C"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={circumference * (1 - ringPct)}
                        transform="rotate(-90 48 48)"
                      />
                    </svg>
                    <img
                      src="/brand/codenapkin-streak-napkin.png?v=3"
                      alt="Napkin Streak emblem"
                      className="w-12 h-12 object-contain absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#1D2B3A]/10">
                  {weekDots.map((d, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-1.5">
                      <span className="font-mono text-[10px] text-[#6E777F]">{d.label}</span>
                      {d.status === 'studied_hour' ? (
                        <div className="w-8 h-8 rounded-full bg-[#FFFDF6] border-2 border-[#344E4C] flex items-center justify-center">
                          <img src="/brand/codenapkin-streak-napkin.png?v=3" alt="Earned napkin" className="w-5 h-5 object-contain" />
                        </div>
                      ) : d.status === 'missed' ? (
                        <div className="w-8 h-8 rounded-full bg-[#C65C3E]/12 border border-[#C65C3E]/70 flex items-center justify-center">
                          <X className="w-3.5 h-3.5 text-[#C65C3E]" />
                        </div>
                      ) : d.status === 'coin_restored' ? (
                        <button
                          type="button"
                          onClick={() => setCoinTicked((p) => !p)}
                          aria-label="Toggle Napkin Coin restored day"
                          className={`w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                            coinTicked ? 'bg-[#344E4C]' : 'border border-[#C99A4E]/80 overflow-hidden'
                          }`}
                        >
                          {coinTicked ? (
                            <Check className="w-3.5 h-3.5 text-white" />
                          ) : (
                            <img src="/brand/codenapkin-wax-seal.png?v=3" alt="Napkin Coin" className="w-full h-full object-contain scale-110" />
                          )}
                        </button>
                      ) : (
                        <div className="w-8 h-8 rounded-full border border-dashed border-[#344E4C] flex items-center justify-center font-mono text-[9px] font-bold text-[#344E4C]">
                          {d.mins}m
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Active Theme Switcher */}
              <div className="lg:col-span-5 rounded-2xl border border-[#1D2B3A]/12 bg-[#FFFDF6]/95 p-6 flex flex-col justify-between gap-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E777F]">
                    Napkin Themes
                  </p>
                  <h2 className="font-sans font-bold text-xl tracking-[-0.02em] text-[#1D2B3A] mt-1">
                    Compiler &amp; Practice
                  </h2>
                  <p className="text-xs text-[#4E5A64] mt-1">
                    Solve 3 questions/day for 5 days to unlock new studio themes.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {THEMES.map((t) => {
                    const selected = activeTheme === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => void handleSelectTheme(t.id)}
                        className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer transition-all ${
                          selected
                            ? 'border-[#344E4C] ring-2 ring-[#344E4C]/25 bg-[#F6F1E6]'
                            : 'border-[#1D2B3A]/15 hover:border-[#1D2B3A]/35 bg-white'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-sm border shrink-0"
                          style={{ backgroundColor: t.bg, borderColor: t.border }}
                        />
                        <span>{t.name}</span>
                      </button>
                    );
                  })}
                </div>

                <Link
                  href="/beginner?lang=python&section=compiler"
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.12em] text-[#344E4C] hover:underline underline-offset-4"
                >
                  <span>Open Live Compiler</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* 11-Track Progress Grid */}
            <section className="rounded-2xl border border-[#1D2B3A]/12 bg-[#FFFDF6]/95 p-6 space-y-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E777F]">
                    Progress Across All Tracks
                  </p>
                  <h2 className="font-sans font-bold text-xl tracking-[-0.02em] text-[#1D2B3A] mt-0.5">
                    11 Core Tracks
                  </h2>
                </div>
                <Link
                  href="/beginner"
                  className="text-xs font-mono uppercase tracking-[0.12em] text-[#344E4C] hover:underline underline-offset-4 inline-flex items-center gap-1"
                >
                  <span>Open Studio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                {TRACKS.map((tr) => {
                  const row = progress.find((p) => p.track_id === tr.id);
                  const ch = row?.completed_chapters?.length ?? 0;
                  const vd = row?.watched_videos?.length ?? 0;
                  const dr = row?.solved_drills?.length ?? 0;
                  const total = ch + vd + dr;
                  return (
                    <Link
                      key={tr.id}
                      href={`/beginner?lang=${tr.id}`}
                      className="group rounded-xl border border-[#1D2B3A]/12 hover:border-[#344E4C]/55 bg-[#FAF6EC]/65 hover:bg-[#FFFDF6] p-4 transition-colors flex flex-col justify-between gap-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-sans font-bold text-base text-[#1D2B3A]">
                          {tr.label}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#6E777F] group-hover:text-[#344E4C] group-hover:translate-x-0.5 transition-all" />
                      </div>
                      <div className="font-mono text-[10px] text-[#6E777F]">
                        {total > 0 ? `${ch} ch · ${vd} vid · ${dr} drills` : 'Not started yet'}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* TAB 2: STUDY PLANNER */}
        {tab === 'planner' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleAddBlock}
              className="lg:col-span-4 rounded-2xl border border-[#1D2B3A]/12 bg-[#FFFDF6]/95 p-6 space-y-4 h-fit"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E777F]">
                  Schedule Study Block
                </p>
                <h2 className="font-sans font-bold text-xl tracking-[-0.02em] text-[#1D2B3A] mt-0.5">
                  Add to Planner
                </h2>
              </div>

              <div className="space-y-3 text-sm">
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g., Loops & Arrays drill"
                  className="w-full rounded-lg border border-[#1D2B3A]/20 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#344E4C]/30"
                />

                <div className="grid grid-cols-2 gap-2.5">
                  <select
                    value={newDay}
                    onChange={(e) => setNewDay(e.target.value as (typeof DAYS)[number])}
                    className="rounded-lg border border-[#1D2B3A]/20 bg-white px-3 py-2 text-sm"
                  >
                    {DAYS.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                  <select
                    value={newTrack}
                    onChange={(e) => setNewTrack(e.target.value)}
                    className="rounded-lg border border-[#1D2B3A]/20 bg-white px-3 py-2 text-sm"
                  >
                    {TRACKS.map((t) => (
                      <option key={t.id} value={t.id}>{t.label}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="time"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="rounded-lg border border-[#1D2B3A]/20 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    type="number"
                    min={5}
                    max={480}
                    value={newDur}
                    onChange={(e) => setNewDur(Number(e.target.value))}
                    className="rounded-lg border border-[#1D2B3A]/20 bg-white px-3 py-2 text-sm"
                  />
                </div>

                <label className="flex items-center gap-2 text-xs text-[#4E5A64] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newRecall}
                    onChange={(e) => setNewRecall(e.target.checked)}
                    className="rounded border-[#1D2B3A]/30"
                  />
                  <span>Mark as spaced recall review</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={savingPlanner}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1D2B3A] hover:bg-[#344E4C] text-[#FFFDF6] px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60"
              >
                <Plus className="w-4 h-4" />
                <span>{savingPlanner ? 'Saving...' : 'Add Study Block'}</span>
              </button>
            </form>

            <div className="lg:col-span-8 rounded-2xl border border-[#1D2B3A]/12 bg-[#FFFDF6]/95 p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-sans font-bold text-xl tracking-[-0.02em] text-[#1D2B3A]">
                  Your Weekly Plan ({planner.length})
                </h2>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E777F]">
                  {user ? 'Synced to SQLite' : 'Saved locally'}
                </span>
              </div>

              {planner.length === 0 ? (
                <p className="text-sm text-[#6E777F] py-10 text-center border border-dashed border-[#1D2B3A]/16 rounded-xl">
                  No blocks planned yet. Add your first calm study session on the left.
                </p>
              ) : (
                <ul className="space-y-2.5">
                  {planner.map((item) => (
                    <li
                      key={item.id}
                      className="rounded-xl border border-[#1D2B3A]/12 bg-[#FAF6EC]/70 px-4 py-3 flex items-center justify-between gap-3"
                    >
                      <button
                        type="button"
                        onClick={() => handleToggleBlock(item.id)}
                        className="flex items-center gap-3 min-w-0 text-left cursor-pointer"
                      >
                        <span
                          className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                            item.completed
                              ? 'bg-[#344E4C] border-[#344E4C] text-white'
                              : 'bg-white border-[#1D2B3A]/30'
                          }`}
                        >
                          {item.completed && <Check className="w-3.5 h-3.5" />}
                        </span>
                        <div className="min-w-0">
                          <p
                            className={`text-sm font-semibold truncate ${
                              item.completed ? 'line-through text-[#6E777F]' : 'text-[#1D2B3A]'
                            }`}
                          >
                            {item.title}
                          </p>
                          <p className="font-mono text-[10px] text-[#6E777F] uppercase tracking-[0.1em]">
                            {item.day_of_week} · {item.scheduled_time} · {item.track_id} · {item.duration_min}m
                            {item.is_recall ? ' · Recall' : ''}
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        aria-label={`Delete ${item.title}`}
                        onClick={() => handleDeleteBlock(item.id)}
                        className="p-1.5 rounded-lg text-[#6E777F] hover:text-[#C65C3E] hover:bg-[#C65C3E]/10 cursor-pointer transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: SNIPPETS */}
        {tab === 'snippets' && (
          <section className="rounded-2xl border border-[#1D2B3A]/12 bg-[#FFFDF6]/95 p-6 space-y-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E777F]">
                Saved Compiler Files
              </p>
              <h2 className="font-sans font-bold text-xl tracking-[-0.02em] text-[#1D2B3A] mt-0.5">
                Your Snippets ({snippets.length})
              </h2>
            </div>

            {snippets.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-[#1D2B3A]/16 rounded-xl space-y-3">
                <p className="text-sm text-[#6E777F]">
                  No saved snippets yet. Write &amp; save code in the browser compiler to see it here.
                </p>
                <Link
                  href="/beginner?lang=python&section=compiler"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1D2B3A] text-[#FFFDF6] px-4 py-2 text-xs font-medium"
                >
                  <span>Open Compiler</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {snippets.map((sn) => (
                  <div
                    key={sn.id}
                    className="rounded-xl border border-[#1D2B3A]/20 bg-[#1B2127] text-[#F4F6F8] overflow-hidden"
                  >
                    <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-[#9AA6B2]">
                      <span>{sn.filename} · {sn.track_id}</span>
                      <button
                        type="button"
                        onClick={() => {
                          void navigator.clipboard?.writeText(sn.code);
                          setCopiedId(sn.id);
                          window.setTimeout(() => setCopiedId(null), 1500);
                        }}
                        className="inline-flex items-center gap-1 hover:text-white cursor-pointer"
                      >
                        <Copy className="w-3 h-3" />
                        <span>{copiedId === sn.id ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <pre className="p-4 font-mono text-xs leading-relaxed overflow-x-auto max-h-44">
                      {sn.code}
                    </pre>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* TAB 4: PERKS, DEALS & SPONSOR REWARDS (Blueprint Preview) */}
        {tab === 'perks' && (
          <section className="space-y-5">
            <div className="rounded-2xl border border-[#C99A4E]/40 bg-[#FAF6EC] px-5 py-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-[#B48536] shrink-0" />
                <p className="text-xs sm:text-sm text-[#4E5A64]">
                  <strong className="text-[#1D2B3A]">Blueprint Ready:</strong> Calm, ad-free deals &amp; sponsor perks live strictly in this tab — never inside lessons or the compiler.
                </p>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#B48536] font-semibold">
                {coins} Coins Available
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PREVIEW_DEALS.map((deal) => (
                <div
                  key={deal.id}
                  className="rounded-2xl border border-[#1D2B3A]/12 bg-[#FFFDF6]/95 p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]">
                      <span className="text-[#344E4C] font-semibold">{deal.tag}</span>
                      <span className="text-[#6E777F]">Coming Soon</span>
                    </div>
                    <h3 className="font-sans font-bold text-lg text-[#1D2B3A]">
                      {deal.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4E5A64] leading-relaxed">
                      {deal.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#1D2B3A]/10 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.12em]">
                    <span className="text-[#B48536] font-semibold">
                      {deal.cost > 0 ? `${deal.cost} Napkin Coins` : 'Bonus Event'}
                    </span>
                    <span className="text-[#6E777F]">
                      {deal.streakReq}-Day Streak Gate
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
