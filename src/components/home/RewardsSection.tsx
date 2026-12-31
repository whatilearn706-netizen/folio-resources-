'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { ElasticThread, type ElasticThreadHandle } from '@/components/home/ElasticThread';
import {
  appendRewardEvent,
  getSignedInUserId,
  loadRewardsSnapshot,
  localDateKey,
  updateProfileRewards,
  upsertDailyStudy,
} from '@/lib/codenapkinSync';
import type { NapkinThemeId, UserDailyStudy } from '@/types/database';

const TARGET_SECONDS = 3600; // 1 full hour of active study = +1 Napkin Coin
const MAX_COIN_RESTORE_DAYS = 3; // Napkin Coin can restore a missed streak for up to 3 days max
const IDLE_PAUSE_MS = 60_000; // Auto-pause after 60s of inactivity
const TIMER_STORAGE_KEY = 'codenapkin:napkin-timer:v2';
const LEGACY_STORAGE_KEY = 'codenapkin:napkin-timer:v1';

interface TimerState {
  date?: string;
  seconds?: number;
  sealsEarned?: number;
}

function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatClock(totalSeconds: number): string {
  const clamped = Math.max(0, Math.min(TARGET_SECONDS, Math.floor(totalSeconds)));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function useActiveNapkinTimer() {
  const [elapsedSec, setElapsedSec] = useState(0);
  const [sealsEarned, setSealsEarned] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [cloudStreak, setCloudStreak] = useState<number | null>(null);
  const [cloudCoins, setCloudCoins] = useState<number | null>(null);
  const [cloudRank, setCloudRank] = useState<number | null>(null);
  const [cloudThemeId, setCloudThemeId] = useState<NapkinThemeId | null>(null);
  const [cloudRecentDays, setCloudRecentDays] = useState<UserDailyStudy[] | null>(null);
  const cloudCoinsRef = useRef<number>(0);
  const cloudStreakRef = useRef<number>(0);

  useEffect(() => {
    setMounted(true);
    const today = getTodayKey();
    let initialSec = 0;
    let initialSeals = 0;
    try {
      const raw =
        window.localStorage.getItem(TIMER_STORAGE_KEY) ??
        window.localStorage.getItem(LEGACY_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as TimerState;
        if (typeof parsed.sealsEarned === 'number' && Number.isFinite(parsed.sealsEarned)) {
          initialSeals = Math.max(0, Math.floor(parsed.sealsEarned));
        }
        if (parsed.date === today && typeof parsed.seconds === 'number' && Number.isFinite(parsed.seconds)) {
          initialSec = Math.max(0, Math.min(TARGET_SECONDS - 1, Math.floor(parsed.seconds)));
        }
      }
    } catch {
      // ignore storage errors
    }
    setElapsedSec(initialSec);
    setSealsEarned(initialSeals);

    let lastActivityAt = Date.now();
    let currentSec = initialSec;
    let currentSeals = initialSeals;
    let activeUserId: string | null = null;
    let cancelled = false;

    const persistLocal = () => {
      try {
        window.localStorage.setItem(
          TIMER_STORAGE_KEY,
          JSON.stringify({
            date: getTodayKey(),
            seconds: currentSec,
            sealsEarned: currentSeals,
          })
        );
      } catch {
        // ignore storage quota / privacy errors
      }
    };

    const persistCloud = () => {
      if (!activeUserId) return;
      const dateKey = localDateKey(0);
      const totalTodaySeconds = currentSeals * TARGET_SECONDS + currentSec;
      void upsertDailyStudy(activeUserId, dateKey, {
        active_seconds: totalTodaySeconds,
        status: currentSeals > 0 ? 'studied_hour' : 'studied_partial',
        coins_earned_today: currentSeals,
      });
    };

    // Hydrate from Supabase if user is authenticated (graceful no-op for guests)
    void (async () => {
      const uid = await getSignedInUserId();
      if (!uid || cancelled) return;
      activeUserId = uid;
      setUserId(uid);

      const snapshot = await loadRewardsSnapshot(uid);
      if (!snapshot || cancelled) return;

      if (snapshot.profile) {
        const coins = snapshot.profile.napkin_coins ?? 0;
        const streak = snapshot.profile.current_streak ?? 0;
        const score = snapshot.profile.rank_score ?? coins;
        cloudCoinsRef.current = coins;
        cloudStreakRef.current = streak;
        setCloudCoins(coins);
        setCloudStreak(streak);
        setCloudRank(Math.max(1, 100 - Math.min(99, score)));
        if (snapshot.profile.active_compiler_theme) {
          setCloudThemeId(snapshot.profile.active_compiler_theme);
        }
      }

      setCloudRecentDays(snapshot.recentDays);

      const todayRow = snapshot.recentDays.find((row) => row.study_date === localDateKey(0));
      if (todayRow) {
        const cloudTotalSec = Math.max(0, todayRow.active_seconds ?? 0);
        const cloudTodaySeals = Math.max(
          todayRow.coins_earned_today ?? 0,
          Math.floor(cloudTotalSec / TARGET_SECONDS)
        );
        const cloudRemainderSec = cloudTotalSec % TARGET_SECONDS;
        const localTotalSec = currentSeals * TARGET_SECONDS + currentSec;
        if (cloudTotalSec > localTotalSec) {
          currentSec = cloudRemainderSec;
          currentSeals = cloudTodaySeals;
          setElapsedSec(currentSec);
          setSealsEarned(currentSeals);
          persistLocal();
        }
      }
    })();

    const markActive = () => {
      lastActivityAt = Date.now();
      if (document.visibilityState === 'visible') {
        setIsActive(true);
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        lastActivityAt = Date.now();
        setIsActive(true);
      } else {
        setIsActive(false);
        persistLocal();
        persistCloud();
      }
    };

    const handleUnload = () => {
      persistLocal();
      persistCloud();
    };

    const events: (keyof WindowEventMap)[] = [
      'scroll',
      'pointerdown',
      'mousemove',
      'keydown',
      'touchstart',
    ];
    events.forEach((ev) => window.addEventListener(ev, markActive, { passive: true }));
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('beforeunload', handleUnload);

    setIsActive(document.visibilityState === 'visible');

    let tickCount = 0;
    const interval = window.setInterval(() => {
      const activeNow =
        document.visibilityState === 'visible' && Date.now() - lastActivityAt < IDLE_PAUSE_MS;
      setIsActive(activeNow);
      if (!activeNow) return;

      currentSec += 1;
      if (currentSec >= TARGET_SECONDS) {
        currentSec = 0;
        currentSeals += 1;
        setSealsEarned(currentSeals);
        setElapsedSec(0);
        persistLocal();

        if (activeUserId) {
          const nextCoins = cloudCoinsRef.current + 1;
          const nextStreak =
            currentSeals === 1 ? cloudStreakRef.current + 1 : cloudStreakRef.current;
          cloudCoinsRef.current = nextCoins;
          cloudStreakRef.current = nextStreak;
          setCloudCoins(nextCoins);
          setCloudStreak(nextStreak);

          const dateKey = localDateKey(0);
          void upsertDailyStudy(activeUserId, dateKey, {
            active_seconds: currentSeals * TARGET_SECONDS,
            status: 'studied_hour',
            coins_earned_today: currentSeals,
          });
          void updateProfileRewards(activeUserId, {
            napkin_coins: nextCoins,
            current_streak: nextStreak,
            last_check_in_date: dateKey,
          });
          void appendRewardEvent(activeUserId, {
            event_type: 'hour_coin',
            coin_delta: 1,
            reference_date: dateKey,
            metadata: { hour_index: currentSeals },
          });
        }
        return;
      }

      setElapsedSec(currentSec);
      tickCount += 1;
      if (tickCount % 5 === 0) {
        persistLocal();
      }
      if (tickCount % 30 === 0) {
        persistCloud();
      }
    }, 1000);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
      persistLocal();
      persistCloud();
      events.forEach((ev) => window.removeEventListener(ev, markActive));
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('beforeunload', handleUnload);
    };
  }, []);

  return {
    elapsedSec,
    sealsEarned,
    isActive,
    mounted,
    userId,
    cloudStreak,
    cloudCoins,
    cloudRank,
    cloudThemeId,
    cloudRecentDays,
  };
}

function LiveNapkinRing({
  elapsedSec,
  sealsEarned,
  isActive,
}: {
  elapsedSec: number;
  sealsEarned: number;
  isActive: boolean;
}) {
  const size = 96;
  const center = size / 2;
  const radius = 39;
  const strokeWidth = 4.5;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.max(0, Math.min(1, elapsedSec / TARGET_SECONDS));
  const dashOffset = circumference * (1 - progress);

  return (
    <div
      className="relative shrink-0 select-none"
      style={{ width: size, height: size }}
      aria-label={`Today's active study streak ring: ${formatClock(elapsedSec)} of 60 minutes`}
      title={`${formatClock(elapsedSec)} / 60:00 active study (${isActive ? 'counting live' : 'paused while idle'})`}
    >
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="w-full h-full overflow-visible"
        aria-hidden="true"
      >
        {/* Warm soft medallion center */}
        <circle cx={center} cy={center} r={radius - 5} fill="#FFFDF6" />

        {/* 4 delicate Antique Gold quarter-hour ticks (0 / 15m / 30m / 45m) */}
        {[0, 90, 180, 270].map((deg) => {
          const rad = ((deg - 90) * Math.PI) / 180;
          const x1 = center + Math.cos(rad) * (radius + 6);
          const y1 = center + Math.sin(rad) * (radius + 6);
          const x2 = center + Math.cos(rad) * (radius + 9.5);
          const y2 = center + Math.sin(rad) * (radius + 9.5);
          return (
            <line
              key={deg}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#C99A4E"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          );
        })}

        {/* Subtle circular track */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="rgba(29,43,58,0.12)"
          strokeWidth={strokeWidth}
        />

        {/* Real-time 0 -> 60 min active study arc */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={sealsEarned > 0 && elapsedSec === 0 ? '#C99A4E' : '#344E4C'}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          transform={`rotate(-90 ${center} ${center})`}
          className="transition-[stroke-dashoffset,stroke] duration-700 ease-out"
        />
      </svg>

      {/* Reward 1 Logo: Real draped napkin on gold bar (separate from Napkin Coin!) */}
      <img
        src="/brand/codenapkin-streak-napkin.png?v=3"
        alt="Daily Napkin Streak emblem"
        width={58}
        height={58}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[58px] h-[58px] object-contain"
      />
    </div>
  );
}

function OwlEvolutionPair() {
  return (
    <div className="w-full py-2 flex items-center justify-center gap-3">
      <div className="flex flex-col items-center">
        <div className="w-[88px] h-[88px] xl:w-[96px] xl:h-[96px] flex items-center justify-center">
          <img
            src="/brand/owl-evo-1.png"
            alt="CodeNapkin Owl Lvl 01"
            width={96}
            height={96}
            className="w-full h-full object-contain select-none"
          />
        </div>
        <span className="mt-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#6E777F]">
          Lvl 01
        </span>
      </div>

      <ArrowRight className="w-4 h-4 text-[#1D2B3A]/40 -mt-5 shrink-0" />

      <div className="flex flex-col items-center">
        <div className="w-[88px] h-[88px] xl:w-[96px] xl:h-[96px] flex items-center justify-center">
          <img
            src="/brand/owl-evo-2.png"
            alt="CodeNapkin Owl Lvl 02"
            width={96}
            height={96}
            className="w-full h-full object-contain select-none"
          />
        </div>
        <span className="mt-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#B48536] font-semibold">
          Lvl 02
        </span>
      </div>
    </div>
  );
}

type DayState = 'done' | 'missed' | 'coin' | 'today';

function DayDot({
  label,
  state,
  todayMins,
  coinTicked = false,
  onToggleCoin,
}: {
  label: string;
  state: DayState;
  todayMins: number;
  coinTicked?: boolean;
  onToggleCoin?: () => void;
}) {
  const isToday = state === 'today';
  return (
    <div className="flex flex-col items-center gap-1.5">
      <span
        className={`font-mono text-[9px] tracking-[0.06em] ${
          isToday ? 'text-[#1D2B3A] font-bold' : 'text-[#6E777F]'
        }`}
      >
        {label}
      </span>

      {state === 'done' ? (
        <div
          title="1+ hr studied — Napkin Streak logo earned"
          className="w-7 h-7 rounded-full bg-[#FFFDF6] border-[2.5px] border-[#344E4C] flex items-center justify-center shrink-0"
        >
          <img
            src="/brand/codenapkin-streak-napkin.png?v=3"
            alt="Napkin Streak logo earned"
            width={20}
            height={20}
            className="w-5 h-5 object-contain [filter:drop-shadow(0_0_0.5px_rgba(29,43,58,0.55))]"
          />
        </div>
      ) : state === 'missed' ? (
        <div
          title="Missed day — didn't study"
          className="w-7 h-7 rounded-full bg-[#C65C3E]/12 border border-[#C65C3E]/70 flex items-center justify-center shrink-0"
        >
          <X className="w-3.5 h-3.5 text-[#C65C3E]" strokeWidth={2.5} />
        </div>
      ) : state === 'coin' ? (
        <button
          type="button"
          onClick={onToggleCoin}
          aria-pressed={coinTicked}
          aria-label={
            coinTicked
              ? 'Streak restored with Napkin Coin (click to show coin)'
              : 'Napkin Coin used (click to show tick)'
          }
          title={
            coinTicked
              ? 'Streak saved with Napkin Coin — click to show coin logo'
              : 'Napkin Coin used — click to show tick'
          }
          className={`w-7 h-7 rounded-full overflow-hidden flex items-center justify-center shrink-0 cursor-pointer transition-all duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#344E4C] ${
            coinTicked
              ? 'bg-[#344E4C] border border-[#344E4C]'
              : 'bg-transparent border border-[#C99A4E]/80 hover:ring-2 hover:ring-[#C99A4E]/35'
          }`}
        >
          {coinTicked ? (
            <Check className="w-3.5 h-3.5 text-[#FFFDF6]" strokeWidth={2.5} />
          ) : (
            <img
              src="/brand/codenapkin-wax-seal.png?v=3"
              alt="Napkin Coin used"
              width={28}
              height={28}
              className="w-full h-full object-contain scale-[1.13]"
            />
          )}
        </button>
      ) : (
        <div
          title={`Today — ${todayMins} / 60 min active study`}
          className="w-7 h-7 rounded-full border border-dashed border-[#344E4C] bg-[#FFFDF6] flex items-center justify-center shrink-0"
        >
          <span className="font-mono text-[8.5px] tabular-nums font-bold text-[#344E4C]">
            {todayMins}m
          </span>
        </div>
      )}
    </div>
  );
}

const NAPKIN_THEMES: Array<{
  id: NapkinThemeId;
  name: string;
  bg: string;
  headerBg: string;
  border: string;
  text: string;
  muted: string;
  accent: string;
  codeBg: string;
}> = [
  {
    id: 'cream-dot',
    name: 'Cream Dot',
    bg: '#FFFDF6',
    headerBg: '#F6F1E6',
    border: 'rgba(29,43,58,0.25)',
    text: '#1D2B3A',
    muted: '#6E777F',
    accent: '#344E4C',
    codeBg: '#F6F1E6',
  },
  {
    id: 'warm-graph',
    name: 'Warm Graph',
    bg: '#F8F3E7',
    headerBg: '#EFE7D4',
    border: 'rgba(29,43,58,0.25)',
    text: '#1D2B3A',
    muted: '#6E6658',
    accent: '#9A6D24',
    codeBg: '#EFE7D4',
  },
  {
    id: 'midnight',
    name: 'Midnight',
    bg: '#181D24',
    headerBg: '#12161C',
    border: '#2F3845',
    text: '#F3EFE4',
    muted: '#8E9BAA',
    accent: '#C99A4E',
    codeBg: '#1F2630',
  },
  {
    id: 'blueprint',
    name: 'Blueprint',
    bg: '#203E56',
    headerBg: '#183044',
    border: '#3A5E7A',
    text: '#F2F6FA',
    muted: '#9FBAD0',
    accent: '#E8C884',
    codeBg: '#193247',
  },
  {
    id: 'sage-linen',
    name: 'Sage Linen',
    bg: '#E8EEE8',
    headerBg: '#DCE5DC',
    border: 'rgba(52,78,76,0.34)',
    text: '#1E2E2B',
    muted: '#536A65',
    accent: '#344E4C',
    codeBg: '#DCE5DC',
  },
];

const WEEK_DAYS: { label: string; state: DayState }[] = [
  { label: 'M', state: 'done' },
  { label: 'T', state: 'done' },
  { label: 'W', state: 'missed' },
  { label: 'T', state: 'coin' },
  { label: 'F', state: 'done' },
  { label: 'S', state: 'done' },
  { label: 'S', state: 'today' },
];

export function RewardsSection() {
  const {
    elapsedSec,
    sealsEarned,
    isActive,
    mounted,
    userId,
    cloudStreak,
    cloudCoins,
    cloudRank,
    cloudThemeId,
    cloudRecentDays,
  } = useActiveNapkinTimer();
  const [coinTicked, setCoinTicked] = useState(false);
  const [activeThemeIdx, setActiveThemeIdx] = useState(2); // Default preview: Midnight (pops crisply on cream!)
  const sectionRef = useRef<HTMLElement | null>(null);
  const topThreadRef = useRef<ElasticThreadHandle | null>(null);
  const bottomThreadRef = useRef<ElasticThreadHandle | null>(null);
  const vThreadRefs = useRef<Array<ElasticThreadHandle | null>>([]);
  const hThreadRefs = useRef<Array<ElasticThreadHandle | null>>([]);
  const ripplePlayedRef = useRef(false);

  // One-time gentle staggered pluck ripple when #rewards scrolls into view
  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec || ripplePlayedRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timers: number[] = [];
    const io = new IntersectionObserver(
      (entries) => {
        if (ripplePlayedRef.current) return;
        if (!entries.some((e) => e.isIntersecting)) return;
        ripplePlayedRef.current = true;
        io.disconnect();

        timers.push(window.setTimeout(() => topThreadRef.current?.pluck(0.62, 185, 5), 0));
        const vPeaks = [0.35, 0.52, 0.44, 0.64, 0.38];
        const vDirs = [1, -1, 1, -1, 1];
        for (let i = 0; i < 5; i++) {
          timers.push(
            window.setTimeout(() => {
              vThreadRefs.current[i]?.pluck(vPeaks[i], vDirs[i] * 210, vDirs[i] * 6);
            }, 60 + i * 75)
          );
        }
        for (let i = 0; i < 4; i++) {
          timers.push(
            window.setTimeout(() => {
              hThreadRefs.current[i]?.pluck(0.32 + i * 0.12, i % 2 === 0 ? -180 : 180, i % 2 === 0 ? -5 : 5);
            }, i * 80)
          );
        }
        timers.push(window.setTimeout(() => bottomThreadRef.current?.pluck(0.38, -185, -5), 340));
      },
      { threshold: 0.2 }
    );
    io.observe(sec);
    return () => {
      io.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    if (!cloudThemeId) return;
    const found = NAPKIN_THEMES.findIndex((theme) => theme.id === cloudThemeId);
    if (found >= 0) setActiveThemeIdx(found);
  }, [cloudThemeId]);

  const activeTheme = NAPKIN_THEMES[activeThemeIdx];
  const isTodayDone = sealsEarned > 0;
  const todayMins = Math.floor(elapsedSec / 60);
  const streakCount =
    cloudStreak !== null ? cloudStreak : 14 + (isTodayDone ? 1 : 0);
  const totalSeals = cloudCoins !== null ? cloudCoins : 14 + sealsEarned;
  const rankNumber =
    cloudRank !== null ? cloudRank : Math.max(1, 14 - Math.floor(sealsEarned / 2));

  const dayLetters = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const displayedWeek: { label: string; state: DayState }[] =
    cloudRecentDays && cloudRecentDays.length > 0
      ? Array.from({ length: 7 }, (_, i) => {
          const offset = i - 6;
          const dateStr = localDateKey(offset);
          const dt = new Date();
          dt.setDate(dt.getDate() + offset);
          const label = dayLetters[dt.getDay()];
          if (offset === 0) return { label, state: isTodayDone ? 'done' : 'today' };
          const row = cloudRecentDays.find((r) => r.study_date === dateStr);
          if (!row) return { label, state: 'missed' };
          if (row.status === 'studied_hour') return { label, state: 'done' };
          if (row.status === 'coin_restored') return { label, state: 'coin' };
          return { label, state: 'missed' };
        })
      : WEEK_DAYS;

  const handleSelectTheme = (idx: number) => {
    setActiveThemeIdx(idx);
    if (userId) {
      const themeId = NAPKIN_THEMES[idx].id;
      void updateProfileRewards(userId, {
        active_compiler_theme: themeId,
        active_practice_theme: themeId,
      });
    }
  };
  return (
    <section
      ref={sectionRef}
      id="rewards"
      aria-label="CodeNapkin rewards: Napkin Streak, Napkin Coin, Napkin Themes, and NappedOwl"
      className="relative w-full cb-rewards-ledger-bg border-t border-[#411E04]/10 text-[#1D2B3A]"
    >
      {/* Ultra-subtle tactile archival parchment grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 cb-paper-grain opacity-[0.055]"
      />
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-16 sm:py-20 lg:py-24">
        <div className="relative">
          {/* Desktop top horizontal taut thread framing the 4-column reward sheet */}
          <div className="hidden lg:block lg:pl-[120px]">
            <ElasticThread
              ref={topThreadRef}
              orientation="horizontal"
              color="rgba(29,43,58,0.22)"
              strokeWidth={1}
              maxDeflection={20}
              className="z-20"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[120px_1fr_1fr_1fr_1fr] items-stretch">
            {/* Left editorial gutter kicker */}
            <div className="md:col-span-2 lg:col-span-1 flex lg:flex-col items-center lg:items-start justify-between pb-8 lg:pb-0 lg:pt-8 lg:pr-4">
              <div className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#6E777F]">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#344E4C]" />
                <span>Rewards</span>
              </div>
            </div>

            {/* 01 — NAPKIN STREAK (Real Draped Napkin + Live 0 -> 60m Ring) */}
            <div className="relative group py-10 md:px-6 lg:py-10 lg:px-6 lg:min-h-[580px] flex flex-col justify-between gap-12 transition-colors duration-300 hover:bg-[#FFFDF6]/55">
              <ElasticThread
                ref={(el) => {
                  hThreadRefs.current[0] = el;
                }}
                orientation="horizontal"
                color="rgba(29,43,58,0.22)"
                className="lg:hidden !absolute left-0 right-0 top-0 z-20"
              />
              <ElasticThread
                ref={(el) => {
                  vThreadRefs.current[0] = el;
                }}
                orientation="vertical"
                color="rgba(29,43,58,0.22)"
                className="hidden lg:block !absolute left-0 top-0 bottom-0 z-20"
              />
            <div>
              <div className="font-sans font-bold tabular-nums text-[88px] sm:text-[108px] lg:text-[116px] xl:text-[128px] leading-[0.88] tracking-[-0.055em] text-[#1D2B3A] transition-colors duration-300 group-hover:text-[#344E4C]">
                01
              </div>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E777F]">
                Napkin Streak
              </p>
            </div>

            <div className="space-y-5 py-2">
              <div className="flex items-center gap-3.5">
                <LiveNapkinRing
                  elapsedSec={elapsedSec}
                  sealsEarned={sealsEarned}
                  isActive={isActive}
                />

                <div className="min-w-0">
                  <div className="font-sans font-bold tabular-nums text-[44px] leading-[0.9] tracking-[-0.04em] text-[#1D2B3A]">
                    {streakCount}
                  </div>
                  <p className="mt-1.5 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#344E4C]">
                    Napkin Streak
                  </p>
                  <div className="mt-1 flex items-center gap-1.5 font-mono text-[9.5px] tabular-nums text-[#1D2B3A]">
                    <span
                      className={`inline-block w-1.5 h-1.5 rounded-full transition-colors ${
                        isActive ? 'bg-[#344E4C] animate-pulse' : 'bg-[#6E777F]/50'
                      }`}
                    />
                    <span>
                      {mounted ? formatClock(elapsedSec) : '00:00'}
                      <span className="text-[#6E777F]"> / 60m</span>
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-[#B48536] font-semibold">
                    {isActive ? 'Counting Live' : 'Paused'}
                  </p>
                </div>
              </div>

              {/* Familiar M–S 4-state row: Napkin (≥1h), Red X (missed), Clickable Coin (↔ tick), Minutes (<1h) */}
              <div className="flex items-center justify-between gap-1">
                {displayedWeek.map((d, i) => (
                  <DayDot
                    key={i}
                    label={d.label}
                    state={d.state === 'today' && isTodayDone ? 'done' : d.state}
                    todayMins={todayMins}
                    coinTicked={d.state === 'coin' ? coinTicked : false}
                    onToggleCoin={
                      d.state === 'coin' ? () => setCoinTicked((prev) => !prev) : undefined
                    }
                  />
                ))}
              </div>
            </div>

            <ul className="space-y-1.5 font-sans text-[14.5px] sm:text-[15px] leading-[1.45] tracking-[0.01em] uppercase text-[#1D2B3A]">
              <li>Streak Counted In Napkins</li>
              <li>1 Hr Active Study = 1 Napkin</li>
              <li>0 → 60 Min Live Ring</li>
              <li>15-Day Extra Napkin Skip</li>
            </ul>
          </div>

          {/* 02 — NAPKIN COIN */}
          <div className="relative group py-10 md:px-6 lg:py-10 lg:px-6 lg:min-h-[580px] flex flex-col justify-between gap-12 transition-colors duration-300 hover:bg-[#FFFDF6]/55">
            <ElasticThread
              ref={(el) => {
                hThreadRefs.current[1] = el;
              }}
              orientation="horizontal"
              color="rgba(29,43,58,0.22)"
              className="lg:hidden !absolute left-0 right-0 top-0 z-20"
            />
            <ElasticThread
              ref={(el) => {
                vThreadRefs.current[1] = el;
              }}
              orientation="vertical"
              color="rgba(29,43,58,0.22)"
              className="hidden md:block !absolute left-0 top-0 bottom-0 z-20"
            />
            <div>
              <div className="font-sans font-bold tabular-nums text-[88px] sm:text-[108px] lg:text-[116px] xl:text-[128px] leading-[0.88] tracking-[-0.055em] text-[#1D2B3A] transition-colors duration-300 group-hover:text-[#344E4C]">
                02
              </div>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E777F]">
                Napkin Coin
              </p>
            </div>

            {/* Hero standalone Napkin Coin visual */}
            <div className="flex flex-col items-center space-y-3 py-2">
              <div className="relative flex items-center justify-center">
                <img
                  src="/brand/codenapkin-wax-seal.png?v=3"
                  alt="CodeNapkin Coin"
                  width={104}
                  height={104}
                  className="w-[100px] h-[100px] xl:w-[108px] xl:h-[108px] object-contain select-none"
                />
              </div>
              <div className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.12em]">
                <span className="text-[#344E4C] font-semibold">{totalSeals} Coins</span>
                <span className="text-[#6E777F]">·</span>
                <span className="text-[#B48536] font-semibold">Rank #{rankNumber}</span>
              </div>
              <p className="font-mono text-[8.5px] uppercase tracking-[0.08em] text-[#6E777F] text-center">
                1 Hr → Coin → Reach → Likes
              </p>
              <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-[#B48536] font-semibold text-center">
                Restore Streak · Max {MAX_COIN_RESTORE_DAYS} Days
              </p>
            </div>

            <ul className="space-y-1.5 font-sans text-[14.5px] sm:text-[15px] leading-[1.45] tracking-[0.01em] uppercase text-[#1D2B3A]">
              <li>1 Hr Study = +1 Napkin Coin</li>
              <li>Collect Coins To Rank Up</li>
              <li>Higher Rank = More Reach</li>
              <li>Student Likes = +Bonus Coins</li>
              <li>Restore Streak (Max {MAX_COIN_RESTORE_DAYS} Days)</li>
            </ul>
          </div>

          {/* 03 — NAPKIN THEMES (Unlocked by 3 questions/day for 5 days on Practice/Compiler) */}
          <div className="relative group py-10 md:px-6 lg:py-10 lg:px-6 lg:min-h-[580px] flex flex-col justify-between gap-12 transition-colors duration-300 hover:bg-[#FFFDF6]/55">
            <ElasticThread
              ref={(el) => {
                hThreadRefs.current[2] = el;
              }}
              orientation="horizontal"
              color="rgba(29,43,58,0.22)"
              className="lg:hidden !absolute left-0 right-0 top-0 z-20"
            />
            <ElasticThread
              ref={(el) => {
                vThreadRefs.current[2] = el;
              }}
              orientation="vertical"
              color="rgba(29,43,58,0.22)"
              className="hidden lg:block !absolute left-0 top-0 bottom-0 z-20"
            />
            <div>
              <div className="font-sans font-bold tabular-nums text-[88px] sm:text-[108px] lg:text-[116px] xl:text-[128px] leading-[0.88] tracking-[-0.055em] text-[#1D2B3A] transition-colors duration-300 group-hover:text-[#344E4C]">
                03
              </div>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E777F]">
                Napkin Themes
              </p>
            </div>

            {/* Interactive 5 Napkin Theme swatches + live Compiler & Practice preview card */}
            <div className="space-y-3.5 py-2">
              <div className="space-y-2">
                <div className="flex items-center gap-2" role="radiogroup" aria-label="Preview Napkin Themes">
                  {NAPKIN_THEMES.map((theme, idx) => {
                    const selected = idx === activeThemeIdx;
                    return (
                      <button
                        key={theme.name}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        aria-label={`Preview ${theme.name} theme`}
                        title={`${theme.name} theme`}
                        onClick={() => handleSelectTheme(idx)}
                        style={{
                          backgroundColor: theme.bg,
                          borderColor: selected ? '#344E4C' : theme.border,
                        }}
                        className={`w-8 h-8 border shrink-0 cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none ${
                          selected ? 'ring-2 ring-offset-1 ring-[#344E4C]/70 ring-offset-[#FFFDF6]' : ''
                        }`}
                      />
                    );
                  })}
                </div>
                <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#6E777F]">
                  {activeTheme.name} · 3 Q × 5 Days
                </p>
              </div>

              {/* Miniature Compiler & Practice live theme preview */}
              <div
                style={{
                  backgroundColor: activeTheme.bg,
                  borderColor: activeTheme.border,
                  color: activeTheme.text,
                }}
                className="border transition-colors duration-300"
              >
                <div
                  style={{
                    backgroundColor: activeTheme.headerBg,
                    borderBottomColor: activeTheme.border,
                  }}
                  className="px-3 py-1.5 border-b flex items-center justify-between font-mono text-[7.5px] uppercase tracking-[0.12em]"
                >
                  <span style={{ color: activeTheme.accent }} className="font-semibold">
                    Compiler · Practice
                  </span>
                  <span style={{ color: activeTheme.muted }}>5 / 5 Days</span>
                </div>

                <div className="px-3 py-2.5 space-y-2">
                  <div
                    style={{
                      backgroundColor: activeTheme.codeBg,
                      borderColor: activeTheme.border,
                    }}
                    className="border px-2.5 py-1.5 font-mono text-[9.5px] leading-snug truncate"
                  >
                    <span style={{ color: activeTheme.accent }}>print</span>
                    <span style={{ color: activeTheme.text }}>(&quot;Day 5 done!&quot;)</span>
                  </div>

                  <div className="flex items-center justify-between font-mono text-[7.5px] uppercase tracking-[0.1em]">
                    <div className="flex items-center gap-1" aria-label="5-day practice streak complete">
                      {[1, 2, 3, 4, 5].map((day) => (
                        <span
                          key={day}
                          style={{ backgroundColor: activeTheme.accent }}
                          className="inline-block w-2 h-2 rounded-full"
                        />
                      ))}
                    </div>
                    <span style={{ color: activeTheme.muted }}>3 Q / Day ✓</span>
                  </div>
                </div>
              </div>
            </div>

            <ul className="space-y-1.5 font-sans text-[14.5px] sm:text-[15px] leading-[1.45] tracking-[0.01em] uppercase text-[#1D2B3A]">
              <li>3 Questions / Day × 5 Days</li>
              <li>Practice Or Run On Compiler</li>
              <li>Unlocks Compiler Themes</li>
              <li>Unlocks Practice Themes</li>
            </ul>
          </div>

          {/* 04 — NAPPEDOWL (Owl Evolution) */}
          <div className="relative group py-10 md:px-6 lg:py-10 lg:px-6 lg:min-h-[580px] flex flex-col justify-between gap-12 transition-colors duration-300 hover:bg-[#FFFDF6]/55">
            <ElasticThread
              ref={(el) => {
                hThreadRefs.current[3] = el;
              }}
              orientation="horizontal"
              color="rgba(29,43,58,0.22)"
              className="lg:hidden !absolute left-0 right-0 top-0 z-20"
            />
            <ElasticThread
              ref={(el) => {
                vThreadRefs.current[3] = el;
              }}
              orientation="vertical"
              color="rgba(29,43,58,0.22)"
              className="hidden md:block !absolute left-0 top-0 bottom-0 z-20"
            />
            <ElasticThread
              ref={(el) => {
                vThreadRefs.current[4] = el;
              }}
              orientation="vertical"
              color="rgba(29,43,58,0.22)"
              className="hidden lg:block !absolute right-0 top-0 bottom-0 z-20"
            />
            <div>
              <div className="font-sans font-bold tabular-nums text-[88px] sm:text-[108px] lg:text-[116px] xl:text-[128px] leading-[0.88] tracking-[-0.055em] text-[#1D2B3A] transition-colors duration-300 group-hover:text-[#344E4C]">
                04
              </div>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E777F]">
                NappedOwl
              </p>
            </div>

            {/* Static Lvl 01 → Lvl 02 owl evolution showcase */}
            <OwlEvolutionPair />

            <ul className="space-y-1.5 font-sans text-[14.5px] sm:text-[15px] leading-[1.45] tracking-[0.01em] uppercase text-[#1D2B3A]">
              <li>20-Day Streak = New Owl</li>
            </ul>
          </div>
          </div>

          {/* Closing bottom horizontal taut thread */}
          <div className="lg:pl-[120px]">
            <ElasticThread
              ref={bottomThreadRef}
              orientation="horizontal"
              color="rgba(29,43,58,0.22)"
              strokeWidth={1}
              maxDeflection={20}
              className="z-20"
            />
          </div>

          <div className="mt-4 lg:ml-[120px] flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#6E777F]">
            <span>Pull a rule, let it go</span>
            <span className="hidden sm:inline">04 rewards · held taut</span>
          </div>
        </div>
      </div>
    </section>
  );
}
