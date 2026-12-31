'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Loader2, X } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';

export function GoogleGlyph({ className = 'w-5 h-5 shrink-0' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.96H1.28v3.09A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.28V6.63H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.37l4-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.43-3.43C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.63l4 3.09C6.23 6.87 8.88 4.76 12 4.76Z"
      />
    </svg>
  );
}

interface LoginShowcaseProps {
  mode?: 'modal' | 'page';
  isLoading: boolean;
  authError: string | null;
  onGoogleSignIn: () => void;
  onClose?: () => void;
}

/**
 * Interactive 2-column Welcome / Login Showcase inspired by pin/1135962706052691698:
 *  - Soft atmospheric cloud-sky backdrop framing a crisp rounded white split card
 *  - Left inset sky panel featuring the real CodeNapkin owl mascot with live
 *    requestAnimationFrame cursor tracking (3D head/body tilt + masked pupil
 *    tracking across the full card + periodic blink + happy button-hover bounce)
 *  - Right clean white panel wired strictly to CodeNapkin's real Google OAuth
 */
export function LoginShowcase({
  mode = 'modal',
  isLoading,
  authError,
  onGoogleSignIn,
  onClose,
}: LoginShowcaseProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const mascotRef = useRef<HTMLDivElement | null>(null);
  const leftPupilRef = useRef<HTMLDivElement | null>(null);
  const rightPupilRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef({ nx: 0, ny: 0 });
  const currentRef = useRef({ nx: 0, ny: 0 });

  const [isBlinking, setIsBlinking] = useState(false);
  const [isCtaHovered, setIsCtaHovered] = useState(false);
  const [isGreeting, setIsGreeting] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Gentle greeting wave / bounce settles after entrance
  useEffect(() => {
    const t = window.setTimeout(() => setIsGreeting(false), 1600);
    return () => window.clearTimeout(t);
  }, []);

  // Natural blinking loop (every ~3.2s)
  useEffect(() => {
    if (reducedMotion) return;
    let blinkTimeout: number | null = null;
    const interval = window.setInterval(() => {
      setIsBlinking(true);
      blinkTimeout = window.setTimeout(() => setIsBlinking(false), 170);
    }, 3200);
    return () => {
      window.clearInterval(interval);
      if (blinkTimeout !== null) window.clearTimeout(blinkTimeout);
    };
  }, [reducedMotion]);

  // Smooth 60fps pointer tracking across the entire viewport / card
  useEffect(() => {
    if (reducedMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      const host = mascotRef.current || cardRef.current;
      if (!host) return;
      const rect = host.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.36;
      const dx = (e.clientX - cx) / Math.max(220, rect.width * 0.9);
      const dy = (e.clientY - cy) / Math.max(200, rect.height * 0.9);
      targetRef.current.nx = Math.max(-1, Math.min(1, dx));
      targetRef.current.ny = Math.max(-1, Math.min(1, dy));
    };

    const handlePointerLeave = () => {
      targetRef.current.nx = 0;
      targetRef.current.ny = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    let rafId = 0;
    const tick = () => {
      const cur = currentRef.current;
      const tgt = targetRef.current;
      cur.nx += (tgt.nx - cur.nx) * 0.1;
      cur.ny += (tgt.ny - cur.ny) * 0.1;

      if (mascotRef.current) {
        const tx = cur.nx * 8;
        const ty = cur.ny * 5;
        const rotY = cur.nx * 14;
        const rotX = -cur.ny * 10;
        const rotZ = cur.nx * 3.5;
        mascotRef.current.style.transform = `perspective(720px) translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg)`;
      }

      const px = cur.nx * 6.5;
      const py = cur.ny * 5.5;
      const pupilTransform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0)`;
      if (leftPupilRef.current) leftPupilRef.current.style.transform = pupilTransform;
      if (rightPupilRef.current) rightPupilRef.current.style.transform = pupilTransform;

      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const cardContent = (
    <div
      ref={cardRef}
      style={{
        animation: reducedMotion ? undefined : 'cn-login-card-in 520ms cubic-bezier(0.22, 1, 0.36, 1) both',
      }}
      className="relative z-10 w-full max-w-[900px] rounded-[24px] bg-white p-3 sm:p-3.5 shadow-[0_32px_90px_-24px_rgba(29,43,58,0.28),0_2px_10px_rgba(29,43,58,0.06)] grid grid-cols-1 md:grid-cols-12 overflow-hidden"
    >
      {/* Close / Back trigger */}
      {mode === 'modal' && onClose ? (
        <button
          type="button"
          aria-label="Close login dialog"
          onClick={onClose}
          className="absolute top-5 right-5 z-30 w-8 h-8 rounded-full bg-[#F3F5F8] hover:bg-[#E4E8EE] text-[#5B6470] hover:text-[#111827] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      ) : null}

      {/* LEFT: Atmospheric Sky Panel + Interactive Cursor-Tracking Owl */}
      <div className="md:col-span-6 relative min-h-[290px] sm:min-h-[360px] md:min-h-[500px] rounded-[18px] overflow-hidden select-none flex flex-col justify-between p-6 sm:p-7 bg-gradient-to-b from-[#69B1E4] via-[#A9D5F3] to-[#DCEEFB]">
        {/* Soft drifting clouds */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-6 -left-10 w-48 h-20 rounded-full bg-white/75 blur-xl ${
            reducedMotion ? '' : 'cn-cloud-slow'
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-14 -right-12 w-56 h-24 rounded-full bg-white/70 blur-xl ${
            reducedMotion ? '' : 'cn-cloud-reverse'
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute top-32 left-6 w-32 h-12 rounded-full bg-white/55 blur-lg ${
            reducedMotion ? '' : 'cn-cloud-slow'
          }`}
        />

        {/* Soft rolling meadow hill silhouette (mirrors the outdoor reference vignette) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-14 -left-12 -right-12 h-40 rounded-[50%] bg-gradient-to-t from-[#5A7B3B] via-[#7C9F52] to-[#9ABB6A]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -right-16 w-[85%] h-36 rounded-[50%] bg-gradient-to-t from-[#496730] to-[#74954D]/90"
        />

        {/* Subtle bottom scrim so bold white typography stays ultra-legible */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/45 via-black/15 to-transparent"
        />

        {/* Tiny floating status chip echoing the friendly playful tone */}
        <div className="relative z-10 flex items-center gap-2 self-start rounded-full bg-white/80 backdrop-blur-sm border border-white/90 px-3 py-1 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#344E4C]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#1D2B3A]">
            {isCtaHovered ? 'Ready when you are!' : isGreeting ? 'Hey there, builder!' : 'CodeNapkin Studio'}
          </span>
        </div>

        {/* Center Interactive Owl Mascot */}
        <div className="relative z-10 flex-1 flex items-center justify-center -mb-6 sm:-mb-8 pt-2">
          <div
            ref={mascotRef}
            className={`relative w-[220px] h-[220px] sm:w-[270px] sm:h-[270px] will-change-transform transition-transform duration-150 ease-out ${
              isCtaHovered && !reducedMotion
                ? 'scale-[1.06]'
                : isGreeting && !reducedMotion
                  ? 'cn-owl-greet'
                  : !reducedMotion
                    ? 'cn-owl-idle'
                    : ''
            }`}
          >
            {/* Soft ground contact shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 w-[56%] h-5 rounded-full bg-[#213314]/35 blur-md"
            />

            {/* Real CodeNapkin Owl Artwork */}
            <img
              src="/brand/codenapkin-owl-favicon.png"
              alt="CodeNapkin Owl mascot tracking your cursor"
              draggable={false}
              className="relative z-10 w-full h-full object-contain drop-shadow-[0_18px_28px_rgba(29,43,58,0.22)]"
            />

            {/* Interactive Cursor-Tracking Eye Overlay (aligned precisely to measured iris centers: 38.0% / 61.6%, y: 30.9%) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20"
            >
              {/* Left Eye Pocket */}
              <div
                style={{
                  left: '38.0%',
                  top: '31.7%',
                  width: '13.5%',
                  height: '13.5%',
                  transform: `translate(-50%, -50%) scaleY(${isBlinking ? 0.1 : 1})`,
                  transition: 'transform 110ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="absolute rounded-full bg-[#25747E] flex items-center justify-center overflow-hidden shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]"
              >
                <div
                  ref={leftPupilRef}
                  className="relative w-[62%] h-[62%] rounded-full bg-[#0F1E2A] will-change-transform"
                >
                  <span className="absolute top-[16%] left-[18%] w-[34%] h-[34%] rounded-full bg-white" />
                  <span className="absolute bottom-[18%] right-[16%] w-[16%] h-[16%] rounded-full bg-white/85" />
                </div>
              </div>

              {/* Right Eye Pocket */}
              <div
                style={{
                  left: '61.6%',
                  top: '31.7%',
                  width: '13.5%',
                  height: '13.5%',
                  transform: `translate(-50%, -50%) scaleY(${isBlinking ? 0.1 : 1})`,
                  transition: 'transform 110ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="absolute rounded-full bg-[#25747E] flex items-center justify-center overflow-hidden shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]"
              >
                <div
                  ref={rightPupilRef}
                  className="relative w-[62%] h-[62%] rounded-full bg-[#0F1E2A] will-change-transform"
                >
                  <span className="absolute top-[16%] left-[18%] w-[34%] h-[34%] rounded-full bg-white" />
                  <span className="absolute bottom-[18%] right-[16%] w-[16%] h-[16%] rounded-full bg-white/85" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom-left bold stacked white display copy matching reference */}
        <div className="relative z-20 pointer-events-none">
          <p className="font-sans font-extrabold uppercase text-[28px] sm:text-[34px] leading-[0.94] tracking-[-0.03em] text-white drop-shadow-[0_4px_14px_rgba(0,0,0,0.28)]">
            EXPLORE.
          </p>
          <p className="font-sans font-extrabold uppercase text-[28px] sm:text-[34px] leading-[0.94] tracking-[-0.03em] text-white drop-shadow-[0_4px_14px_rgba(0,0,0,0.28)]">
            LEARN. GROW.
          </p>
        </div>
      </div>

      {/* RIGHT: Crisp Clean Light Login Surface */}
      <div className="md:col-span-6 flex flex-col justify-between px-6 py-8 sm:px-10 sm:py-10 bg-white">
        <div className="flex items-center justify-center">
          <div className="flex flex-col items-center">
            <BrandMark className="h-9 sm:h-10 w-auto shrink-0" />
            <span className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#7A848C]">
              Built by Kollabrix
            </span>
          </div>
        </div>

        <div className="w-full max-w-[330px] mx-auto my-8 space-y-6 text-center">
          <div className="space-y-2">
            <h2
              id="codexbase-login-title"
              className="font-sans font-black uppercase text-[32px] sm:text-[36px] leading-[0.98] tracking-[-0.035em] text-[#111317]"
            >
              WELCOME BACK
            </h2>
            <p className="text-[13.5px] leading-[1.6] text-[#6B7280]">
              Sign in with your Google account to sync track progress, streaks, and notebook snippets.
            </p>
          </div>

          {authError && (
            <div
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700 leading-relaxed text-left"
            >
              {authError}
            </div>
          )}

          <div className="space-y-3">
            {/* Primary dark button matching reference CTA weight */}
            <button
              type="button"
              disabled={isLoading}
              onClick={onGoogleSignIn}
              onMouseEnter={() => setIsCtaHovered(true)}
              onMouseLeave={() => setIsCtaHovered(false)}
              className="group w-full min-h-[48px] rounded-xl bg-[#0F1318] hover:bg-[#1D2B3A] disabled:opacity-70 text-white font-semibold text-sm px-5 py-3 flex items-center justify-center gap-3 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer shadow-[0_12px_26px_-10px_rgba(15,19,24,0.45)]"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Connecting to Google...</span>
                </>
              ) : (
                <>
                  <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0">
                    <GoogleGlyph className="w-4 h-4" />
                  </span>
                  <span>Continue with Google</span>
                </>
              )}
            </button>

            {mode === 'modal' && onClose ? (
              <button
                type="button"
                disabled={isLoading}
                onClick={onClose}
                className="w-full min-h-[44px] rounded-xl border border-[#E5E7EB] hover:border-[#1D2B3A]/35 bg-white hover:bg-[#F9FAFB] text-[#374151] font-medium text-[13px] px-5 py-2.5 transition-colors cursor-pointer"
              >
                Continue as guest
              </button>
            ) : (
              <Link
                href="/"
                className="w-full min-h-[44px] rounded-xl border border-[#E5E7EB] hover:border-[#1D2B3A]/35 bg-white hover:bg-[#F9FAFB] text-[#374151] font-medium text-[13px] px-5 py-2.5 inline-flex items-center justify-center gap-2 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Home</span>
              </Link>
            )}
          </div>

          <p className="text-[11px] font-mono tracking-[0.04em] text-[#9CA3AF]">
            Zero-friction free login · No password needed
          </p>
        </div>

        <p className="text-center text-[11px] font-mono text-[#9CA3AF]">
          Secured by CodeNapkin Auth
        </p>
      </div>

      {/* Scoped keyframes for cloud drift, greeting wave, and modal entrance */}
      <style>{`
        @keyframes cn-login-card-in {
          from { opacity: 0; transform: translate3d(0, 18px, 0) scale(0.97); }
          to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
        }
        @keyframes cn-cloud-drift-a {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(26px, -4px, 0); }
        }
        @keyframes cn-cloud-drift-b {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(-24px, 5px, 0); }
        }
        @keyframes cn-owl-idle {
          0%, 100% { margin-top: 0px; }
          50% { margin-top: -6px; }
        }
        @keyframes cn-owl-greet {
          0% { transform: scale(0.88) translate3d(0, 18px, 0) rotate(-4deg); opacity: 0; }
          42% { transform: scale(1.04) translate3d(0, -6px, 0) rotate(5deg); opacity: 1; }
          66% { transform: scale(1.01) translate3d(0, 0, 0) rotate(-4deg); opacity: 1; }
          84% { transform: scale(1.02) translate3d(0, -2px, 0) rotate(2deg); opacity: 1; }
          100% { transform: scale(1) translate3d(0, 0, 0) rotate(0deg); opacity: 1; }
        }
        .cn-cloud-slow { animation: cn-cloud-drift-a 14s ease-in-out infinite; }
        .cn-cloud-reverse { animation: cn-cloud-drift-b 18s ease-in-out infinite; }
        .cn-owl-idle { animation: cn-owl-idle 3.6s ease-in-out infinite; }
        .cn-owl-greet { animation: cn-owl-greet 1.4s cubic-bezier(0.22, 1, 0.36, 1) both; }
        @media (prefers-reduced-motion: reduce) {
          .cn-cloud-slow, .cn-cloud-reverse, .cn-owl-idle, .cn-owl-greet { animation: none !important; }
        }
      `}</style>
    </div>
  );

  if (mode === 'page') {
    return (
      <main className="relative min-h-[100dvh] w-full flex items-center justify-center p-4 sm:p-8 overflow-hidden bg-gradient-to-b from-[#92C8EC] via-[#CFE7F8] to-[#F3F8FD]">
        {/* Full-bleed atmospheric cloud backdrop matching the Pinterest reference */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-[8%] w-[42vw] h-64 rounded-full bg-white/55 blur-3xl cn-cloud-slow"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[18%] -right-24 w-[48vw] h-72 rounded-full bg-white/60 blur-3xl cn-cloud-reverse"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-[20%] w-[55vw] h-64 rounded-full bg-white/70 blur-3xl cn-cloud-slow"
        />
        {cardContent}
      </main>
    );
  }

  return cardContent;
}
