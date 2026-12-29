'use client';

import React, { useEffect, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';

const TARGET_SECONDS = 3600; // 1 full hour of active study = +1 Napkin Wax Seal
const MAX_SEAL_RESTORE_DAYS = 3; // Napkin Wax Seal can restore a missed streak for up to 3 days max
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

    const persist = () => {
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
        persist();
      }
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
    window.addEventListener('beforeunload', persist);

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
        persist();
        return;
      }

      setElapsedSec(currentSec);
      tickCount += 1;
      if (tickCount % 5 === 0) {
        persist();
      }
    }, 1000);

    return () => {
      window.clearInterval(interval);
      persist();
      events.forEach((ev) => window.removeEventListener(ev, markActive));
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('beforeunload', persist);
    };
  }, []);

  return { elapsedSec, sealsEarned, isActive, mounted };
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

      {/* Reward 1 Logo: Real draped napkin on gold bar (separate from Wax Seal!) */}
      <img
        src="/brand/codenapkin-streak-napkin.png"
        alt="Daily Napkin Streak emblem"
        width={58}
        height={58}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[58px] h-[58px] object-contain"
      />
    </div>
  );
}

function MiniOwl({ level }: { level: 1 | 3 | 6 }) {
  return (
    <div className="relative inline-flex flex-col items-center">
      <div
        className={`relative w-[62px] h-[62px] xl:w-[70px] xl:h-[70px] flex items-center justify-center ${
          level === 6
            ? 'rounded-full bg-[#C99A4E]/18 ring-1 ring-[#C99A4E]/55'
            : ''
        }`}
      >
        <img
          src="/brand/codenapkin-owl-note.png"
          srcSet="/brand/codenapkin-owl-note.png 1x, /brand/codenapkin-owl-note@2x.png 2x, /brand/codenapkin-owl-note@3x.png 3x"
          alt={`CodeNapkin Owl Level ${level}`}
          width={70}
          height={70}
          className="w-[58px] h-[58px] xl:w-[66px] xl:h-[66px] object-contain select-none"
        />

        {(level === 3 || level === 6) && (
          <svg
            viewBox="0 0 100 100"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full"
          >
            {/* Round reading glasses */}
            <circle
              cx="38"
              cy="32"
              r="8.2"
              fill="none"
              stroke={level === 6 ? '#C99A4E' : '#1D2B3A'}
              strokeWidth="2.4"
            />
            <circle
              cx="61.5"
              cy="32"
              r="8.2"
              fill="none"
              stroke={level === 6 ? '#C99A4E' : '#1D2B3A'}
              strokeWidth="2.4"
            />
            <line
              x1="46.2"
              y1="32"
              x2="53.3"
              y2="32"
              stroke={level === 6 ? '#C99A4E' : '#1D2B3A'}
              strokeWidth="2.4"
            />

            {/* Minimal gold scholar crown on Level 6 */}
            {level === 6 && (
              <path
                d="M38 14 L35 3 L45 9 L50 1 L55 9 L65 3 L62 14 Z"
                fill="#C99A4E"
                stroke="#1D2B3A"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            )}
          </svg>
        )}
      </div>
      <span
        className={`mt-2 font-mono text-[9.5px] uppercase tracking-[0.14em] ${
          level === 6
            ? 'text-[#B48536] font-semibold'
            : level === 3
              ? 'text-[#344E4C] font-medium'
              : 'text-[#6E777F]'
        }`}
      >
        Lvl 0{level}
      </span>
    </div>
  );
}

function DayDot({
  label,
  state,
  todayMins,
}: {
  label: string;
  state: 'done' | 'skip' | 'today';
  todayMins: number;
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
          title="1 Napkin Earned (1 hr active study)"
          className="w-7 h-7 rounded-full bg-[#344E4C] flex items-center justify-center shrink-0"
        >
          <Check className="w-3.5 h-3.5 text-[#FFFDF6]" strokeWidth={2.5} />
        </div>
      ) : state === 'skip' ? (
        <div
          title="Extra Napkin (Streak Skip)"
          className="w-7 h-7 rounded-full bg-[#C99A4E]/22 border border-[#C99A4E] flex items-center justify-center shrink-0"
        >
          <img
            src="/brand/codenapkin-streak-napkin.png"
            alt="Extra Napkin Skip"
            width={18}
            height={18}
            className="w-[18px] h-[18px] object-contain"
          />
        </div>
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

const MINI_PAPERS = [
  { name: 'Cream Dot', bg: '#FFFDF6', border: 'rgba(29,43,58,0.2)' },
  { name: 'Warm Graph', bg: '#F8F3E7', border: 'rgba(29,43,58,0.2)' },
  { name: 'Midnight', bg: '#181D24', border: '#181D24' },
  { name: 'Blueprint', bg: '#203E56', border: '#203E56' },
  { name: 'Sage Linen', bg: '#E8EEE8', border: 'rgba(52,78,76,0.28)' },
];

const WEEK_DAYS: { label: string; state: 'done' | 'skip' | 'today' }[] = [
  { label: 'M', state: 'done' },
  { label: 'T', state: 'done' },
  { label: 'W', state: 'done' },
  { label: 'T', state: 'skip' },
  { label: 'F', state: 'done' },
  { label: 'S', state: 'done' },
  { label: 'S', state: 'today' },
];

export function RewardsSection() {
  const { elapsedSec, sealsEarned, isActive, mounted } = useActiveNapkinTimer();
  const isTodayDone = sealsEarned > 0;
  const todayMins = Math.floor(elapsedSec / 60);
  const streakCount = 14 + (isTodayDone ? 1 : 0);
  const totalSeals = 14 + sealsEarned;
  const rankNumber = Math.max(1, 14 - Math.floor(sealsEarned / 2));
  return (
    <section
      id="rewards"
      aria-label="CodeNapkin rewards: Owl Evolution, Napkin Streak, Napkin Wax Seal, and Skins & Proof"
      className="relative w-full bg-[#FFFDF6] text-[#1D2B3A]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[120px_1fr_1fr_1fr_1fr] items-stretch">
          {/* Left editorial gutter kicker */}
          <div className="md:col-span-2 lg:col-span-1 flex lg:flex-col items-center lg:items-start justify-between pb-8 lg:pb-0 lg:pt-3 lg:pr-4">
            <div className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#6E777F]">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#344E4C]" />
              <span>Rewards</span>
            </div>
            <span className="lg:hidden font-mono text-[10px] tracking-[0.2em] text-[#6E777F]">
              I · II · III · IV
            </span>
          </div>

          {/* 01 — OWL EVOLUTION */}
          <div className="group border-t lg:border-t-0 lg:border-l border-[#1D2B3A]/20 py-10 md:px-6 lg:py-0 lg:px-6 lg:min-h-[580px] flex flex-col justify-between gap-12 transition-colors duration-300 hover:bg-[#F6F1E6]/42">
            <div>
              <div className="font-sans font-bold tabular-nums text-[88px] sm:text-[108px] lg:text-[116px] xl:text-[128px] leading-[0.88] tracking-[-0.055em] text-[#1D2B3A] transition-colors duration-300 group-hover:text-[#344E4C]">
                01
              </div>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E777F]">
                Owl Evolution
              </p>
            </div>

            {/* Live miniature Owl Evolution trio */}
            <div className="space-y-2.5 py-2">
              <div className="flex items-center justify-between gap-1.5">
                <MiniOwl level={1} />
                <ArrowRight className="w-3.5 h-3.5 text-[#1D2B3A]/30 -mt-5 shrink-0" />
                <MiniOwl level={3} />
                <ArrowRight className="w-3.5 h-3.5 text-[#1D2B3A]/30 -mt-5 shrink-0" />
                <MiniOwl level={6} />
              </div>
              <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#6E777F] text-center">
                Every 20-Day Streak · +1 Tier
              </p>
              <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-[#B48536] font-semibold text-center">
                Shown On Logo &amp; Dashboard
              </p>
            </div>

            <ul className="space-y-1.5 font-sans text-[14.5px] sm:text-[15px] leading-[1.45] tracking-[0.01em] uppercase text-[#1D2B3A]">
              <li>20-Day Streak = New Owl</li>
              <li>Upgraded Owl On Your Logo</li>
              <li>Shown On Your Dashboard</li>
              <li>6 Owl Transformations</li>
              <li>Master Halo &amp; Gold Trim</li>
            </ul>
          </div>

          {/* 02 — NAPKIN STREAK (Logo 2 — Real Draped Napkin + Live 0 -> 60m Ring) */}
          <div className="group border-t md:border-l lg:border-t-0 border-[#1D2B3A]/20 py-10 md:px-6 lg:py-0 lg:px-6 lg:min-h-[580px] flex flex-col justify-between gap-12 transition-colors duration-300 hover:bg-[#F6F1E6]/42">
            <div>
              <div className="font-sans font-bold tabular-nums text-[88px] sm:text-[108px] lg:text-[116px] xl:text-[128px] leading-[0.88] tracking-[-0.055em] text-[#1D2B3A] transition-colors duration-300 group-hover:text-[#344E4C]">
                02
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

              {/* Familiar M–S check row */}
              <div className="flex items-center justify-between gap-1">
                {WEEK_DAYS.map((d, i) => (
                  <DayDot
                    key={i}
                    label={d.label}
                    state={d.state === 'today' && isTodayDone ? 'done' : d.state}
                    todayMins={todayMins}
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

          {/* 03 — NAPKIN WAX SEAL (Dedicated Standalone Section matching 01 style!) */}
          <div className="group border-t lg:border-t-0 lg:border-l border-[#1D2B3A]/20 py-10 md:px-6 lg:py-0 lg:px-6 lg:min-h-[580px] flex flex-col justify-between gap-12 transition-colors duration-300 hover:bg-[#F6F1E6]/42">
            <div>
              <div className="font-sans font-bold tabular-nums text-[88px] sm:text-[108px] lg:text-[116px] xl:text-[128px] leading-[0.88] tracking-[-0.055em] text-[#1D2B3A] transition-colors duration-300 group-hover:text-[#344E4C]">
                03
              </div>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E777F]">
                Napkin Wax Seal
              </p>
            </div>

            {/* Hero standalone Wax Seal visual matching 01 Owl Evolution balance */}
            <div className="flex flex-col items-center space-y-3 py-2">
              <div className="relative flex items-center justify-center">
                <img
                  src="/brand/codenapkin-wax-seal.png"
                  alt="CodeNapkin Wax Seal"
                  width={104}
                  height={104}
                  className="w-[100px] h-[100px] xl:w-[108px] xl:h-[108px] object-contain select-none"
                />
              </div>
              <div className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.12em]">
                <span className="text-[#344E4C] font-semibold">{totalSeals} Seals</span>
                <span className="text-[#6E777F]">·</span>
                <span className="text-[#B48536] font-semibold">Rank #{rankNumber}</span>
              </div>
              <p className="font-mono text-[8.5px] uppercase tracking-[0.08em] text-[#6E777F] text-center">
                1 Hr → Seal → Reach → Likes
              </p>
              <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-[#B48536] font-semibold text-center">
                Restore Streak · Max {MAX_SEAL_RESTORE_DAYS} Days
              </p>
            </div>

            <ul className="space-y-1.5 font-sans text-[14.5px] sm:text-[15px] leading-[1.45] tracking-[0.01em] uppercase text-[#1D2B3A]">
              <li>1 Hr Study = +1 Wax Seal</li>
              <li>Collect Seals To Rank Up</li>
              <li>Higher Rank = More Reach</li>
              <li>Student Likes = +Bonus Seals</li>
              <li>Restore Streak (Max {MAX_SEAL_RESTORE_DAYS} Days)</li>
            </ul>
          </div>

          {/* 04 — SKINS & PROOF */}
          <div className="group border-t md:border-l lg:border-t-0 lg:border-r border-[#1D2B3A]/20 py-10 md:px-6 lg:py-0 lg:px-6 lg:min-h-[580px] flex flex-col justify-between gap-12 transition-colors duration-300 hover:bg-[#F6F1E6]/42">
            <div>
              <div className="flex items-start justify-between">
                <div className="font-sans font-bold tabular-nums text-[88px] sm:text-[108px] lg:text-[116px] xl:text-[128px] leading-[0.88] tracking-[-0.055em] text-[#1D2B3A] transition-colors duration-300 group-hover:text-[#344E4C]">
                  04
                </div>
                <span className="hidden lg:inline font-mono text-[9.5px] tracking-[0.2em] text-[#6E777F] pt-3">
                  I&nbsp;II&nbsp;III&nbsp;IV
                </span>
              </div>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E777F]">
                Skins &amp; Proof
              </p>
            </div>

            {/* Live miniature Paper Skins & Certificate preview */}
            <div className="space-y-4 py-2">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  {MINI_PAPERS.map((p) => (
                    <div
                      key={p.name}
                      title={p.name}
                      style={{
                        backgroundColor: p.bg,
                        borderColor: p.border,
                      }}
                      className="w-8 h-8 border shrink-0 transition-transform duration-200 hover:-translate-y-0.5"
                    />
                  ))}
                </div>
                <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#6E777F]">
                  5 Paper Skins · 4 Fabrics
                </p>
              </div>

              <div className="border border-[#1D2B3A]/85 bg-[#FFFDF6] p-1">
                <div className="border border-[#1D2B3A]/20 px-3 py-2.5 flex items-center justify-between gap-2.5">
                  <div className="min-w-0">
                    <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-[#344E4C] font-semibold">
                      CodeNapkin · Complete
                    </p>
                    <p className="mt-1 font-display-serif text-[16px] leading-tight text-[#1D2B3A] truncate">
                      Java Foundations
                    </p>
                    <p className="mt-0.5 font-mono text-[8px] text-[#6E777F]">
                      14 Chapters · 14 Napkins
                    </p>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#344E4C] flex items-center justify-center shrink-0 ring-1 ring-inset ring-[#E8C884]/70">
                    <img
                      src="/brand/codenapkin-owl-note.png"
                      alt="CodeNapkin Seal"
                      width={22}
                      height={22}
                      className="w-5 h-5 object-contain select-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <ul className="space-y-1.5 font-sans text-[14.5px] sm:text-[15px] leading-[1.45] tracking-[0.01em] uppercase text-[#1D2B3A]">
                <li>5 Notebook Paper Skins</li>
                <li>4 Stitched Napkin Fabrics</li>
                <li>Signed Track Certificate</li>
                <li>LinkedIn / GitHub Share Card</li>
              </ul>

              <Link
                href="/beginner"
                className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#344E4C] hover:text-[#1D2B3A] transition-colors pt-1"
              >
                <span>Start earning napkins</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
