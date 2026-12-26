'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  X,
} from 'lucide-react';

interface TourStep {
  id: string;
  tag: string;
  title: string;
  body: string;
  targetId: string | null;
  cta?: { label: string; href: string };
}

const STEPS: TourStep[] = [
  {
    id: 'grab',
    tag: 'Welcome to CodeNapkin',
    title: 'Taking the Napkin for a Spin',
    body: 'I’ll fly through the page and show you how CodeNapkin takes you from your very first line of code to real engineering.',
    targetId: 'tracks',
  },
  {
    id: 'tracks',
    tag: '01 · Three-Stage Path',
    title: 'From Scratch to Skills',
    body: 'Start in Beginner, grow into Intermediate, and graduate to Mastery — one calm, distraction-free path with zero guesswork.',
    targetId: 'tracks',
  },
  {
    id: 'categories',
    tag: '02 · 11 Curated Tracks',
    title: 'No Random Playlists',
    body: 'Java, Python, Web Dev, JavaScript, SQL, MySQL, React, Excel, C++ & C — structured chapters ordered by hand so every concept clicks.',
    targetId: 'categories',
  },
  {
    id: 'practice',
    tag: '03 · Zero-Setup Studio',
    title: 'Watch, Read & Run Together',
    body: 'Guided video clips, clear notes, practice labs, and an in-browser compiler live side-by-side — no local installs needed.',
    targetId: 'practice',
    cta: { label: 'Open Studio', href: '/beginner' },
  },
];

interface ActorPos {
  x: number;
  y: number;
  scale: number;
  rotate: number;
}

function getLogoOrigin(): { owlX: number; owlY: number; napkinX: number; napkinY: number } {
  if (typeof window === 'undefined') {
    return { owlX: 56, owlY: 34, napkinX: 220, napkinY: 34 };
  }
  const el = document.getElementById('cn-hero-brandmark');
  if (!el) {
    return { owlX: 56, owlY: 34, napkinX: 220, napkinY: 34 };
  }
  const r = el.getBoundingClientRect();
  return {
    owlX: r.left + r.width * 0.175,
    owlY: r.top + r.height * 0.48,
    napkinX: r.left + r.width * 0.92,
    napkinY: r.top + r.height * 0.52,
  };
}

function getCenterStagePos(): ActorPos {
  if (typeof window === 'undefined') {
    return { x: 400, y: 180, scale: 1, rotate: 0 };
  }
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const isMobile = vw < 640;
  return {
    x: vw / 2,
    y: isMobile ? Math.max(150, vh * 0.24) : Math.max(255, vh * 0.34),
    scale: isMobile ? 0.88 : 1,
    rotate: 0,
  };
}

export function OwlStoryTour() {
  const [active, setActive] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [phase, setPhase] = useState<'idle' | 'launch' | 'grab' | 'show' | 'return'>('idle');
  const [isPaused, setIsPaused] = useState(false);
  const [pos, setPos] = useState<ActorPos>({ x: 56, y: 34, scale: 0.36, rotate: 0 });
  const [bannerOpen, setBannerOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const closeTour = useCallback(() => {
    clearTimers();
    setBannerOpen(false);
    setIsPaused(false);
    const home = () => {
      const origin = getLogoOrigin();
      setPhase('return');
      setPos({ x: origin.owlX, y: origin.owlY, scale: 0.36, rotate: -6 });
      schedule(() => {
        setActive(false);
        setPhase('idle');
        setStepIdx(0);
      }, reducedMotion ? 100 : 750);
    };

    if (typeof window !== 'undefined' && window.scrollY > 120) {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      schedule(home, reducedMotion ? 40 : 420);
    } else {
      home();
    }
  }, [clearTimers, reducedMotion, schedule]);

  const focusSection = useCallback(
    (targetId: string | null) => {
      if (!targetId || typeof window === 'undefined') return;
      const el = document.getElementById(targetId);
      if (!el) return;
      const block: ScrollLogicalPosition = targetId === 'tracks' ? 'start' : 'center';
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block });
    },
    [reducedMotion]
  );

  const goToStep = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(STEPS.length - 1, index));
      setStepIdx(clamped);
      const step = STEPS[clamped];
      setPhase('show');
      setBannerOpen(true);
      focusSection(step.targetId);

      const center = getCenterStagePos();
      const horizontalDrift = clamped === 1 ? -18 : clamped === 2 ? 18 : 0;
      const tilt = clamped === 1 ? -2.5 : clamped === 2 ? 2.5 : 0;
      setPos({
        x: center.x + horizontalDrift,
        y: center.y,
        scale: center.scale,
        rotate: tilt,
      });
    },
    [focusSection]
  );

  const startTour = useCallback(() => {
    clearTimers();
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(prefersReduced);

    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    }

    const origin = getLogoOrigin();
    setActive(true);
    setIsPaused(false);
    setBannerOpen(false);
    setStepIdx(0);
    setPhase('launch');
    setPos({ x: origin.owlX, y: origin.owlY, scale: 0.36, rotate: 0 });

    if (prefersReduced) {
      schedule(() => goToStep(0), 60);
      return;
    }

    // Beat 1: Lift out of the O and swoop across DE NAPKIN to snatch the napkin
    schedule(() => {
      setPhase('grab');
      setPos({
        x: origin.napkinX,
        y: origin.napkinY + 12,
        scale: 0.72,
        rotate: 8,
      });
    }, 80);

    // Beat 2: Unfurl the napkin banner & begin story at top hero
    schedule(() => {
      goToStep(0);
    }, 980);
  }, [clearTimers, goToStep, schedule]);

  // Auto-advance between beats when playing
  useEffect(() => {
    if (!active || phase !== 'show' || isPaused) return;
    const delay = stepIdx === 0 ? 3600 : stepIdx === STEPS.length - 1 ? 5200 : 4200;
    const id = window.setTimeout(() => {
      if (stepIdx < STEPS.length - 1) {
        goToStep(stepIdx + 1);
      } else {
        closeTour();
      }
    }, delay);
    return () => window.clearTimeout(id);
  }, [active, closeTour, goToStep, isPaused, phase, stepIdx]);

  // Keyboard shortcuts (Esc to close, Arrows to step)
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeTour();
      } else if (e.key === 'ArrowRight') {
        setIsPaused(true);
        if (stepIdx < STEPS.length - 1) goToStep(stepIdx + 1);
      } else if (e.key === 'ArrowLeft') {
        setIsPaused(true);
        if (stepIdx > 0) goToStep(stepIdx - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, closeTour, goToStep, stepIdx]);

  // Re-center gently on viewport resize
  useEffect(() => {
    if (!active || phase !== 'show') return;
    const onResize = () => {
      const center = getCenterStagePos();
      setPos((p) => ({ ...p, x: center.x, y: center.y, scale: center.scale }));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [active, phase]);

  // Global event listener triggered by the subtle Home pill button
  useEffect(() => {
    const onStart = () => startTour();
    window.addEventListener('codenapkin-start-owl-tour', onStart);
    return () => {
      window.removeEventListener('codenapkin-start-owl-tour', onStart);
      clearTimers();
    };
  }, [clearTimers, startTour]);

  if (!active) return null;

  const step = STEPS[stepIdx];
  const isAirborne = phase === 'launch' || phase === 'grab' || phase === 'show' || phase === 'return';

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="CodeNapkin guided owl tour"
      className="fixed inset-0 z-50 pointer-events-none"
    >
      {/* Very soft spotlight scrim so the flying owl & napkin pop cleanly without hiding the site */}
      <div
        aria-hidden="true"
        className="fixed inset-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(ellipse 68% 55% at 50% 34%, rgba(255,253,246,0.06) 0%, rgba(4,4,6,0.34) 100%)',
          opacity: phase === 'return' ? 0 : 1,
        }}
      />

      {/* Flying Owl + Unfurling Stitched Cream Linen Napkin */}
      <div
        className={`fixed top-0 left-0 pointer-events-auto ${isAirborne ? 'cn-owl-airborne' : ''}`}
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -44px) scale(${pos.scale}) rotate(${pos.rotate}deg)`,
          transition: reducedMotion
            ? 'opacity 0.25s ease'
            : 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease',
          willChange: 'transform',
        }}
      >
        <div className="flex flex-col items-center">
          {/* CodeNapkin Horned Teal-Eyed Owl (wings flap softly while flying!) */}
          <svg
            viewBox="0 0 150 130"
            className="w-[104px] h-[90px] drop-shadow-[0_12px_26px_rgba(0,0,0,0.42)] overflow-visible"
            aria-hidden="true"
          >
            {/* Left wing */}
            <path
              className="cn-owl-wing-l"
              d="M 48 54 C 20 44, 2 56, 7 80 C 18 75, 32 76, 44 80 Z"
              fill="#2C3848"
              stroke="#13212E"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path
              className="cn-owl-wing-l"
              d="M 24 62 C 20 67, 17 72, 16 76"
              fill="none"
              stroke="#2F8A8B"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {/* Right wing */}
            <path
              className="cn-owl-wing-r"
              d="M 102 54 C 130 44, 148 56, 143 80 C 132 75, 118 76, 106 80 Z"
              fill="#2C3848"
              stroke="#13212E"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path
              className="cn-owl-wing-r"
              d="M 126 62 C 130 67, 133 72, 134 76"
              fill="none"
              stroke="#2F8A8B"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {/* Ear tufts & torso */}
            <path
              d="M 58 26 C 53 19, 48 14, 44 13 C 45 20, 47 28, 50 35 C 43 46, 40 62, 42 78 C 44 96, 57 108, 75 108 C 93 108, 106 96, 108 78 C 110 62, 107 46, 100 35 C 103 28, 105 20, 106 13 C 102 14, 97 19, 92 26 C 86 24, 80 23, 75 23 C 70 23, 64 24, 58 26 Z"
              fill="#2C3848"
              stroke="#13212E"
              strokeWidth="3.6"
              strokeLinejoin="round"
            />
            {/* Cream scalloped chest */}
            <path
              d="M 75 59 C 91 59, 101 71, 100 86 C 99 97, 88 103, 75 103 C 62 103, 51 97, 50 86 C 49 71, 59 59, 75 59 Z"
              fill="#FAF0DC"
              stroke="#1E2E38"
              strokeWidth="2.2"
            />
            <path
              d="M 62 79 Q 67 83 72 79 M 78 79 Q 83 83 88 79 M 69 91 Q 75 95 81 91"
              fill="none"
              stroke="#8E7B63"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {/* Heart facial disc */}
            <path
              d="M 75 37 C 85 27, 103 29, 104 45 C 105 59, 91 67, 75 66 C 59 67, 45 59, 46 45 C 47 29, 65 27, 75 37 Z"
              fill="#FCF8EC"
              stroke="#1E2E38"
              strokeWidth="2.6"
            />
            {/* Teal forehead dashes */}
            <path d="M 66 29 L 68 34 M 75 27 L 75 33 M 84 29 L 82 34" stroke="#2F8A8B" strokeWidth="1.6" strokeLinecap="round" />
            {/* Expressive teal eyes */}
            <circle cx="61" cy="47" r="10.8" fill="#FCF8EC" stroke="#1E2E38" strokeWidth="2.5" />
            <circle cx="61" cy="47" r="7" fill="#2F8A8B" stroke="#1E2E38" strokeWidth="1.6" />
            <circle cx="61" cy="47" r="3.9" fill="#131E29" />
            <circle cx="58.5" cy="44.6" r="1.9" fill="#FFFFFF" />
            <circle cx="89" cy="47" r="10.8" fill="#FCF8EC" stroke="#1E2E38" strokeWidth="2.5" />
            <circle cx="89" cy="47" r="7" fill="#2F8A8B" stroke="#1E2E38" strokeWidth="1.6" />
            <circle cx="89" cy="47" r="3.9" fill="#131E29" />
            <circle cx="86.5" cy="44.6" r="1.9" fill="#FFFFFF" />
            {/* Amber beak */}
            <path d="M 70 53 L 80 53 L 75 62 Z" fill="#D88028" stroke="#13212E" strokeWidth="2" strokeLinejoin="round" />
            {/* Amber talons gripping the top edge of the napkin */}
            <rect x="57" y="102" width="7" height="12" rx="3.5" fill="#D88028" stroke="#13212E" strokeWidth="1.8" />
            <rect x="64" y="103" width="7" height="12" rx="3.5" fill="#D88028" stroke="#13212E" strokeWidth="1.8" />
            <rect x="79" y="103" width="7" height="12" rx="3.5" fill="#D88028" stroke="#13212E" strokeWidth="1.8" />
            <rect x="86" y="102" width="7" height="12" rx="3.5" fill="#D88028" stroke="#13212E" strokeWidth="1.8" />
          </svg>

          {/* Carried Stitched Cream Linen Napkin Message Card */}
          <div
            className="cn-napkin-carry relative -mt-2.5 w-[min(360px,88vw)] rounded-2xl px-6 py-5 text-center shadow-[0_24px_60px_rgba(0,0,0,0.46)]"
            style={{
              background: 'linear-gradient(155deg, #FFFDF7 0%, #F8EBD2 58%, #EED9B3 100%)',
              border: '2px solid #B59163',
              opacity: bannerOpen ? 1 : 0,
              transform: bannerOpen ? 'scale(1) translateY(0)' : 'scale(0.65) translateY(-16px)',
              transformOrigin: 'top center',
              transition: reducedMotion
                ? 'opacity 0.25s ease'
                : 'opacity 0.4s ease, transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {/* Inner dashed stitched hem echoing the CodeNapkin linen napkin */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[6px] rounded-xl"
              style={{ border: '1.3px dashed rgba(150, 114, 68, 0.62)' }}
            />
            <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#8A5F2E]">
              {step.tag}
            </p>
            <h3 className="mt-1 font-display-serif text-xl sm:text-2xl text-[#2C3848] leading-tight">
              {step.title}
            </h3>
            <p className="mt-2 text-xs sm:text-[13.5px] text-[#5B3D1F] leading-relaxed">
              {step.body}
            </p>
            {step.cta && (
              <div className="mt-4 relative z-10">
                <Link
                  href={step.cta.href}
                  onClick={closeTour}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#2C3848] hover:bg-[#1E2733] text-[#FFFDF6] px-4 py-2 text-xs font-semibold transition-colors shadow-sm"
                >
                  <span>{step.cta.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sleek Bottom Floating Tour Controller */}
      <div className="fixed bottom-5 inset-x-0 flex justify-center px-4 pointer-events-none">
        <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-[#2C3848]/95 backdrop-blur-md border border-[#FFFDF6]/20 px-3 py-1.5 shadow-[0_14px_38px_rgba(0,0,0,0.45)] text-[#FFFDF6]">
          <button
            type="button"
            disabled={stepIdx === 0}
            onClick={() => {
              setIsPaused(true);
              goToStep(stepIdx - 1);
            }}
            aria-label="Previous step"
            className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/10 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1.5 px-1">
            {STEPS.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Go to ${s.title}`}
                onClick={() => {
                  setIsPaused(true);
                  goToStep(i);
                }}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  i === stepIdx ? 'w-5 bg-[#F6E4C0]' : 'w-2 bg-white/35 hover:bg-white/60'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setIsPaused(true);
              if (stepIdx < STEPS.length - 1) {
                goToStep(stepIdx + 1);
              } else {
                closeTour();
              }
            }}
            aria-label={stepIdx < STEPS.length - 1 ? 'Next step' : 'Finish tour'}
            className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/10 cursor-pointer transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <span className="h-4 w-px bg-white/20 mx-0.5" aria-hidden="true" />

          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? 'Resume auto-play' : 'Pause auto-play'}
            className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/10 cursor-pointer transition-colors"
          >
            {isPaused ? <Play className="w-3.5 h-3.5 fill-current" /> : <Pause className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={closeTour}
            aria-label="Close tour"
            className="inline-flex items-center gap-1 px-2.5 h-7 rounded-full text-[11px] font-medium hover:bg-white/10 cursor-pointer transition-colors"
          >
            <X className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Close</span>
          </button>
        </div>
      </div>
    </div>
  );
}
