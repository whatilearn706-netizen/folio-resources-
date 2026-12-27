'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

export interface FlightStop {
  id: string;
  label: string;
}

interface OwlBranchFlightProps {
  stops: FlightStop[];
  triggerNonce: number;
  autoPlay?: boolean;
  onOwlAwayChange: (away: boolean) => void;
  onActiveStopChange: (stopId: string | null) => void;
}

interface ActorState {
  x: number;
  y: number;
  scale: number;
  rotate: number;
  durationMs: number;
}

interface LeafParticle {
  id: number;
  x: number;
  y: number;
}

function getLogoOwlCenter(): { x: number; y: number } {
  const el = document.getElementById('cn-hero-brandmark');
  if (!el) return { x: 96, y: 44 };
  const r = el.getBoundingClientRect();
  return {
    x: r.left + r.width * (247.25 / 1270),
    y: r.top + r.height * (135 / 349),
  };
}

function BranchOwlSvg() {
  return (
    <svg
      viewBox="0 0 160 128"
      className="w-[104px] h-[84px] drop-shadow-[0_12px_20px_rgba(29,43,58,0.22)] select-none"
      aria-hidden="true"
    >
      {/* Motion speed lines */}
      <path
        d="M14 96 Q28 90 42 88"
        fill="none"
        stroke="#2E4054"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.45"
      />
      <path
        d="M18 104 Q32 98 46 95"
        fill="none"
        stroke="#2E4054"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.3"
      />

      {/* Left Wing (flapping) */}
      <g className="bf-wing-l">
        <path
          d="M60 64 C42 48, 22 30, 8 18 C14 38, 12 52, 22 58 C18 66, 26 76, 36 74 C36 82, 46 86, 56 80 Z"
          fill="#FFFDF6"
          stroke="#1D2B3A"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M24 34 C30 42, 36 46, 44 48 M28 52 C34 56, 40 58, 48 60 M36 66 C42 68, 48 68, 54 67"
          fill="none"
          stroke="#4F6B88"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>

      {/* Right Wing (flapping) */}
      <g className="bf-wing-r">
        <path
          d="M100 64 C118 48, 138 30, 152 18 C146 38, 148 52, 138 58 C142 66, 134 76, 124 74 C124 82, 114 86, 104 80 Z"
          fill="#FFFDF6"
          stroke="#1D2B3A"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M136 34 C130 42, 124 46, 116 48 M132 52 C126 56, 120 58, 112 60 M124 66 C118 68, 112 68, 106 67"
          fill="none"
          stroke="#4F6B88"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>

      {/* Owl Body */}
      <path
        d="M55 44 C55 24, 66 20, 80 20 C94 20, 105 24, 105 44 C105 70, 96 90, 80 90 C64 90, 55 70, 55 44 Z"
        fill="#FFFDF6"
        stroke="#1D2B3A"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Ear Tufts */}
      <path
        d="M60 28 L54 14 L69 22 M100 28 L106 14 L91 22"
        fill="#FFFDF6"
        stroke="#1D2B3A"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Soft slate-blue feathered belly strokes */}
      <path
        d="M68 69 Q73 74 78 69 M82 69 Q87 74 92 69 M75 78 Q80 83 85 78"
        fill="none"
        stroke="#4F6B88"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Face Mask */}
      <path
        d="M80 39 C71 29, 59 34, 60 46 C61 55, 70 59, 80 55 C90 59, 99 55, 100 46 C101 34, 89 29, 80 39 Z"
        fill="#F5ECD8"
        stroke="#1D2B3A"
        strokeWidth="2.2"
      />
      {/* Happy curved eyes */}
      <path
        d="M66 46 Q71 39 76 46"
        fill="none"
        stroke="#1D2B3A"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M84 46 Q89 39 94 46"
        fill="none"
        stroke="#1D2B3A"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Beak */}
      <path
        d="M76.5 49 L83.5 49 L80 56.5 Z"
        fill="#D9822B"
        stroke="#1D2B3A"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Leafy Branch Held in Talons */}
      <g>
        <path
          d="M36 99 Q80 94 128 96"
          fill="none"
          stroke="#5C3A21"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        {/* Little twig fork + leaves */}
        <path
          d="M110 96 L124 88"
          fill="none"
          stroke="#5C3A21"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M124 88 C130 80, 140 80, 142 86 C136 91, 128 92, 124 88 Z"
          fill="#6FA3A0"
          stroke="#1D2B3A"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M118 98 C122 106, 130 109, 135 104 C132 97, 125 96, 118 98 Z"
          fill="#8BB8B5"
          stroke="#1D2B3A"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M44 98 C38 92, 30 92, 26 98 C32 103, 39 103, 44 98 Z"
          fill="#6FA3A0"
          stroke="#1D2B3A"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </g>

      {/* Owl Talons gripping branch */}
      <g fill="#D9822B" stroke="#1D2B3A" strokeWidth="1.8">
        <rect x="65" y="88" width="5.5" height="12" rx="2.75" />
        <rect x="71" y="88" width="5.5" height="12" rx="2.75" />
        <rect x="83.5" y="88" width="5.5" height="12" rx="2.75" />
        <rect x="89.5" y="88" width="5.5" height="12" rx="2.75" />
      </g>

      {/* Little joy sparkles near top-right */}
      <path
        d="M112 20 L122 12 M118 28 L130 24"
        fill="none"
        stroke="#4F6B88"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function OwlBranchFlight({
  stops,
  triggerNonce,
  autoPlay = true,
  onOwlAwayChange,
  onActiveStopChange,
}: OwlBranchFlightProps) {
  const [flying, setFlying] = useState(false);
  const [actor, setActor] = useState<ActorState>({
    x: 96,
    y: 44,
    scale: 0.34,
    rotate: 0,
    durationMs: 0,
  });
  const [label, setLabel] = useState<string>('');
  const [leaves, setLeaves] = useState<LeafParticle[]>([]);

  const timersRef = useRef<number[]>([]);
  const leafIdRef = useRef(0);
  const hasAutoPlayedRef = useRef(false);
  const lastNonceRef = useRef(triggerNonce);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const spawnLeaf = useCallback((x: number, y: number) => {
    const id = ++leafIdRef.current;
    setLeaves((prev) => [...prev.slice(-8), { id, x, y }]);
    schedule(() => {
      setLeaves((prev) => prev.filter((l) => l.id !== id));
    }, 1150);
  }, [schedule]);

  const landNow = useCallback(() => {
    clearAllTimers();
    const home = getLogoOwlCenter();
    onActiveStopChange(null);
    setLabel('Returning home');
    setActor({
      x: home.x,
      y: home.y,
      scale: 0.3,
      rotate: -8,
      durationMs: 680,
    });
    schedule(() => {
      setFlying(false);
      onOwlAwayChange(false);
      setLabel('');
      setLeaves([]);
    }, 700);
  }, [clearAllTimers, onActiveStopChange, onOwlAwayChange, schedule]);

  const startFlight = useCallback(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    clearAllTimers();
    const origin = getLogoOwlCenter();
    setFlying(true);
    onOwlAwayChange(true);
    onActiveStopChange(null);
    setLabel('Taking off…');

    // Start right on top of the logo "O" slot
    setActor({
      x: origin.x,
      y: origin.y,
      scale: 0.36,
      rotate: 0,
      durationMs: 0,
    });

    const stepMs = 760;
    let elapsed = 80;

    // Lift off cleanly from logo
    schedule(() => {
      setActor({
        x: origin.x + 120,
        y: origin.y + 42,
        scale: 0.88,
        rotate: 10,
        durationMs: 520,
      });
      spawnLeaf(origin.x + 28, origin.y + 18);
    }, elapsed);
    elapsed += 560;

    // Visit every language badge one by one
    stops.forEach((stop, idx) => {
      schedule(() => {
        const el = document.querySelector<HTMLElement>(
          `[data-owl-lang="${stop.id}"]`
        );
        if (!el) return;
        const r = el.getBoundingClientRect();
        const tx = r.left + r.width / 2;
        const ty = r.top - 42;
        onActiveStopChange(stop.id);
        setLabel(`${idx + 1} / ${stops.length} · ${stop.label}`);
        setActor((prev) => ({
          x: tx,
          y: ty,
          scale: 0.82,
          rotate: tx >= prev.x ? 7 : -7,
          durationMs: 620,
        }));
        spawnLeaf(tx - 16, ty + 28);
      }, elapsed);
      elapsed += stepMs;
    });

    // Fly gracefully back into the top-left logo "O" slot
    schedule(() => {
      const home = getLogoOwlCenter();
      onActiveStopChange(null);
      setLabel('Flying back home…');
      setActor({
        x: home.x,
        y: home.y,
        scale: 0.32,
        rotate: -12,
        durationMs: 920,
      });
      spawnLeaf(home.x + 60, home.y + 44);
    }, elapsed);
    elapsed += 950;

    // Replace "O" back with the real blinking owl
    schedule(() => {
      setFlying(false);
      onOwlAwayChange(false);
      setLabel('');
      setLeaves([]);
    }, elapsed);
  }, [clearAllTimers, onActiveStopChange, onOwlAwayChange, schedule, spawnLeaf, stops]);

  // Auto-play once gently after load
  useEffect(() => {
    if (!autoPlay || hasAutoPlayedRef.current) return;
    hasAutoPlayedRef.current = true;
    const t = window.setTimeout(() => {
      startFlight();
    }, 1150);
    return () => window.clearTimeout(t);
  }, [autoPlay, startFlight]);

  // Manual replay trigger
  useEffect(() => {
    if (triggerNonce === lastNonceRef.current) return;
    lastNonceRef.current = triggerNonce;
    if (triggerNonce > 0) startFlight();
  }, [startFlight, triggerNonce]);

  useEffect(() => {
    return () => clearAllTimers();
  }, [clearAllTimers]);

  if (!flying && leaves.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
    >
      {/* Drifting leaves dropped along flight path */}
      {leaves.map((leaf) => (
        <span
          key={leaf.id}
          style={{ left: leaf.x, top: leaf.y }}
          className="bf-leaf-drift fixed w-3.5 h-2 rounded-full bg-[#6FA3A0]/80 border border-[#1D2B3A]/40"
        />
      ))}

      {/* Flying Owl Actor holding leafy branch */}
      {flying && (
        <div
          style={{
            transform: `translate3d(${actor.x - 52}px, ${actor.y - 42}px, 0) scale(${actor.scale}) rotate(${actor.rotate}deg)`,
            transition: `transform ${actor.durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`,
          }}
          className="fixed top-0 left-0 will-change-transform"
        >
          <BranchOwlSvg />
        </div>
      )}

      {/* Minimal bottom-right flight indicator & Land button */}
      {flying && label && (
        <div className="pointer-events-auto fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#1D2B3A]/95 text-[#FFFDF6] px-4 py-2 text-[11px] font-mono shadow-[0_12px_28px_rgba(29,43,58,0.28)]">
          <span className="h-2 w-2 rounded-full bg-[#6FA3A0]" />
          <span>{label}</span>
          <button
            type="button"
            onClick={landNow}
            aria-label="Send owl back to logo"
            className="ml-1 inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/20 px-2 py-0.5 text-[10px] transition-colors cursor-pointer"
          >
            <X className="w-3 h-3" />
            <span>Land</span>
          </button>
        </div>
      )}
    </div>
  );
}
